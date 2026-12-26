'use strict';
// Şablon üretiminde kullanılan ızgara (raster) işlemleri. Bağımlılık yoktur.
// Maske: Uint8Array, 1 = dolu. Uzunluklar aksi yazılmadıkça hücre cinsindendir.
const zlib = require('node:zlib');

// 8 bit RGB veya RGBA, geçmesiz (non-interlaced) PNG okur.
function readPNG(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw Error('PNG dosyası değil. Görseli PNG olarak kaydet.');
  let p = 8,
    head;
  const parts = [];
  while (p < buf.length) {
    const n = buf.readUInt32BE(p),
      type = buf.toString('latin1', p + 4, p + 8),
      body = buf.subarray(p + 8, p + 8 + n);
    if (type === 'IHDR') head = body;
    if (type === 'IDAT') parts.push(body);
    p += 12 + n;
  }
  const w = head.readUInt32BE(0),
    h = head.readUInt32BE(4),
    ch = { 2: 3, 6: 4 }[head[9]];
  if (head[8] !== 8 || !ch || head[12]) throw Error('Yalnızca 8 bit RGB/RGBA PNG desteklenir.');
  const raw = zlib.inflateSync(Buffer.concat(parts)),
    line = w * ch,
    px = new Uint8Array(line * h);
  for (let y = 0; y < h; y++) {
    const filter = raw[y * (line + 1)];
    for (let i = 0; i < line; i++) {
      const a = i >= ch ? px[y * line + i - ch] : 0,
        b = y ? px[(y - 1) * line + i] : 0,
        c = y && i >= ch ? px[(y - 1) * line + i - ch] : 0;
      let add = 0;
      if (filter === 1) add = a;
      else if (filter === 2) add = b;
      else if (filter === 3) add = (a + b) >> 1;
      else if (filter === 4) {
        const q = a + b - c,
          da = Math.abs(q - a),
          db = Math.abs(q - b),
          dc = Math.abs(q - c);
        add = da <= db && da <= dc ? a : db <= dc ? b : c;
      }
      px[y * line + i] = raw[y * (line + 1) + 1 + i] + add;
    }
  }
  if (ch === 3) return { w, h, rgb: px };
  const rgb = new Uint8Array(w * h * 3);
  for (let i = 0; i < w * h; i++)
    for (let c = 0; c < 3; c++) {
      const t = px[i * 4 + 3] / 255;
      rgb[i * 3 + c] = Math.round(px[i * 4 + c] * t + 255 * (1 - t));
    }
  return { w, h, rgb };
}

// Her hücrenin en yakın dolu hücreye Öklid uzaklığı (Felzenszwalb–Huttenlocher).
function distance(mask, w, h) {
  const INF = 1e6,
    out = new Float32Array(w * h),
    n = Math.max(w, h),
    f = new Float64Array(n),
    v = new Int32Array(n),
    z = new Float64Array(n + 1);
  const col = new Float32Array(w * h);
  for (let x = 0; x < w; x++) {
    let d = INF;
    for (let y = 0; y < h; y++) {
      d = mask[y * w + x] ? 0 : d + 1;
      col[y * w + x] = d;
    }
    d = INF;
    for (let y = h - 1; y >= 0; y--) {
      d = mask[y * w + x] ? 0 : d + 1;
      if (d < col[y * w + x]) col[y * w + x] = d;
    }
  }
  for (let y = 0; y < h; y++) {
    let k = -1;
    for (let x = 0; x < w; x++) {
      const c = col[y * w + x];
      if (c >= INF) continue;
      f[x] = c * c;
      let s = -Infinity;
      while (k >= 0) {
        s = (f[x] + x * x - (f[v[k]] + v[k] * v[k])) / (2 * (x - v[k]));
        if (s > z[k]) break;
        k--;
      }
      if (k < 0) s = -Infinity;
      v[++k] = x;
      z[k] = s;
      z[k + 1] = Infinity;
    }
    if (k < 0) {
      out.fill(INF, y * w, (y + 1) * w);
      continue;
    }
    let j = 0;
    for (let x = 0; x < w; x++) {
      while (z[j + 1] < x) j++;
      out[y * w + x] = Math.sqrt((x - v[j]) ** 2 + f[v[j]]);
    }
  }
  return out;
}
function select(n, test) {
  const out = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (test(i)) out[i] = 1;
  return out;
}
const invert = (m) => select(m.length, (i) => !m[i]);
// 2r değerinden ince çıkıntıları siler.
function open(m, w, h, r) {
  const inner = distance(invert(m), w, h),
    outer = distance(
      select(m.length, (i) => inner[i] > r),
      w,
      h,
    );
  return select(m.length, (i) => m[i] && outer[i] <= r);
}

// Bağlı bileşenler. Dolu bölgede 4, boş bölgede 8 komşuluk kullanılır.
function label(mask, w, h, eight = false) {
  const id = new Int32Array(w * h),
    list = [],
    stack = [];
  for (let s = 0; s < w * h; s++) {
    if (!mask[s] || id[s]) continue;
    const c = { id: list.length + 1, n: 0, sx: 0, sy: 0, x0: w, y0: h, x1: 0, y1: 0, edge: false, cell: s };
    list.push(c);
    id[s] = c.id;
    stack.push(s);
    while (stack.length) {
      const i = stack.pop(),
        x = i % w,
        y = (i / w) | 0;
      c.n++;
      c.sx += x;
      c.sy += y;
      if (x < c.x0) c.x0 = x;
      if (x > c.x1) c.x1 = x;
      if (y < c.y0) c.y0 = y;
      if (y > c.y1) c.y1 = y;
      if (!x || !y || x === w - 1 || y === h - 1) c.edge = true;
      for (let dy = -1; dy < 2; dy++)
        for (let dx = -1; dx < 2; dx++) {
          if ((!dx && !dy) || (!eight && dx && dy)) continue;
          const u = x + dx,
            t = y + dy;
          if (u < 0 || t < 0 || u >= w || t >= h) continue;
          const j = t * w + u;
          if (mask[j] && !id[j]) {
            id[j] = c.id;
            stack.push(j);
          }
        }
    }
  }
  return { id, list };
}

function crop(m, w, h, [x0, y0, x1, y1]) {
  const cw = x1 - x0,
    ch = y1 - y0,
    out = new Uint8Array(cw * ch);
  for (let y = 0; y < ch; y++) out.set(m.subarray((y + y0) * w + x0, (y + y0) * w + x1), y * cw);
  return { m: out, w: cw, h: ch, x: x0, y: y0 };
}

// Yumuşatılmış maskenin 0,5 eş eğrisi. Nokta koordinatları hücre merkezine göredir.
function contours(mask, w, h, sigma) {
  const pad = Math.ceil(sigma * 3) + 2,
    W = w + 2 * pad,
    H = h + 2 * pad,
    r = Math.ceil(sigma * 3),
    ker = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-((i - r) ** 2) / (2 * sigma * sigma))),
    sum = ker.reduce((a, b) => a + b);
  let a = new Float32Array(W * H),
    b = new Float32Array(W * H);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) a[(y + pad) * W + x + pad] = mask[y * w + x];
  for (const step of [1, W]) {
    b.fill(0);
    for (let y = step === 1 ? 0 : r; y < H - (step === 1 ? 0 : r); y++)
      for (let x = step === 1 ? r : 0; x < W - (step === 1 ? r : 0); x++) {
        const i = y * W + x;
        let s = 0;
        for (let k = -r; k <= r; k++) s += a[i + k * step] * ker[k + r];
        b[i] = s / sum;
      }
    [a, b] = [b, a];
  }
  // Kenar kimliği: yatay kenar 2i, dikey kenar 2i+1.
  const next = new Map(),
    at = (e) => {
      const i = e >> 1,
        x = i % W,
        y = (i / W) | 0,
        j = e & 1 ? i + W : i + 1,
        t = (0.5 - a[i]) / (a[j] - a[i]);
      return e & 1 ? [x - pad, y - pad + t] : [x - pad + t, y - pad];
    };
  for (let y = 0; y < H - 1; y++)
    for (let x = 0; x < W - 1; x++) {
      const i = y * W + x,
        code =
          (a[i] > 0.5 ? 8 : 0) | (a[i + 1] > 0.5 ? 4 : 0) | (a[i + W + 1] > 0.5 ? 2 : 0) | (a[i + W] > 0.5 ? 1 : 0);
      if (!code || code === 15) continue;
      const T = 2 * i,
        R = 2 * (i + 1) + 1,
        B = 2 * (i + W),
        L = 2 * i + 1;
      // Dolu bölge her zaman aynı tarafta kalır. Çapraz durumlarda dolular ayrılır.
      const segs = {
        1: [[B, L]],
        2: [[R, B]],
        3: [[R, L]],
        4: [[T, R]],
        5: [
          [T, R],
          [B, L],
        ],
        6: [[T, B]],
        7: [[T, L]],
        8: [[L, T]],
        9: [[B, T]],
        10: [
          [L, T],
          [R, B],
        ],
        11: [[R, T]],
        12: [[L, R]],
        13: [[B, R]],
        14: [[L, B]],
      }[code];
      for (const [p, q] of segs) next.set(p, q);
    }
  const loops = [];
  while (next.size) {
    const start = next.keys().next().value,
      loop = [];
    let e = start;
    do {
      loop.push(at(e));
      const n = next.get(e);
      next.delete(e);
      e = n;
    } while (e !== start && e !== undefined);
    loops.push(loop);
  }
  return loops;
}

// Kapalı eğriyi Douglas–Peucker ile sadeleştirir.
function simplify(loop, tol) {
  const n = loop.length;
  if (n < 8) return loop;
  let far = 0,
    best = -1;
  for (let i = 1; i < n; i++) {
    const d = (loop[i][0] - loop[0][0]) ** 2 + (loop[i][1] - loop[0][1]) ** 2;
    if (d > best) [best, far] = [d, i];
  }
  const keep = new Uint8Array(n + 1),
    pt = (i) => loop[i % n],
    stack = [
      [0, far],
      [far, n],
    ];
  keep[0] = keep[far] = 1;
  while (stack.length) {
    const [a, b] = stack.pop(),
      [ax, ay] = pt(a),
      [bx, by] = pt(b),
      len = Math.hypot(bx - ax, by - ay) || 1e-9;
    let m = -1,
      dm = tol;
    for (let i = a + 1; i < b; i++) {
      const [x, y] = pt(i),
        d = Math.abs((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / len;
      if (d > dm) [dm, m] = [d, i];
    }
    if (m > 0) {
      keep[m] = 1;
      stack.push([a, m], [m, b]);
    }
  }
  return loop.filter((_, i) => keep[i]);
}

const area = (r) => {
  let a = 0;
  for (let i = 0; i < r.length; i++) {
    const [x, y] = r[i],
      [u, v] = r[(i + 1) % r.length];
    a += x * v - u * y;
  }
  return a / 2;
};

module.exports = { readPNG, distance, select, invert, open, label, crop, contours, simplify, area };
