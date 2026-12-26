'use strict';
// Düz renkli bir görselden baskıya uygun şablon dosyası üretir.
//   node araclar/sablon-uret.cjs <tarif adı> [kaynak görsel klasörü]
// Tarif biçimi ve adımlar için araclar/OKU.md dosyasına bak.
const fs = require('node:fs');
const path = require('node:path');
const G = require('./izgara.cjs');

const S = 16, // mm başına hücre
  W = 208 * S,
  H = 106 * S,
  N = W * H;
const AREA = [6, 5, 202, 101]; // Desenin plakada kaplayabileceği alan (mm)
const RULE = {
  bridge: 1.25, // aynı plakadaki iki açıklık arasında kalan en dar plastik
  under: 1.25, // bunun iki katından ince koyu ayrıntıların altı da boyanır
  trap: 0.35, // açık rengin sonraki rengin altına taşma payı
  seam: 0.25, // iki geçişli parçalarda kesim çizgisinin her yanındaki bindirme
  opening: 0.25, // bunun iki katından ince boya çizgileri silinir
  speck: 0.9, // mm², daha küçük lekeler komşu renge katılır
  minArea: 1.4, // mm², daha küçük açıklık üretilmez
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const luminance = (c) => {
  const [r, g, b] = hex(c).map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const inside = (x, y, poly) => {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [a, b] = poly[i],
      [c, d] = poly[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) hit = !hit;
  }
  return hit;
};
const segment = (x, y, [a, b], [c, d]) => {
  const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2 || 1)));
  return Math.hypot(x - a - t * (c - a), y - b - t * (d - b));
};

// 1. Pikselleri renklere ayırır. Kenar pikselleri iki komşu renk arasında orantılanır.
function coverage(img, recipe, inks) {
  const [x0, y0, x1, y1] = recipe.crop || [0, 0, img.w, img.h],
    w = x1 - x0,
    h = y1 - y0;
  const src = [[hex(recipe.background), 0]];
  inks.forEach((k, i) => [k.color, ...(k.match || [])].forEach((c) => src.push([hex(c), i + 1])));
  const px = (x, y) => {
    if ((recipe.erase || []).some(([a, b, c, d]) => x >= a && x < c && y >= b && y < d)) return src[0][0];
    const i = ((y + y0) * img.w + x + x0) * 3;
    return [img.rgb[i], img.rgb[i + 1], img.rgb[i + 2]];
  };
  const rgb = Array.from({ length: w * h }, (_, i) => px(i % w, (i / w) | 0)),
    near = new Uint8Array(w * h),
    pure = new Uint8Array(w * h);
  rgb.forEach((c, i) => {
    let best = Infinity;
    src.forEach(([q], j) => {
      const d = Math.hypot(c[0] - q[0], c[1] - q[1], c[2] - q[2]);
      if (d < best) [best, near[i]] = [d, j];
    });
    pure[i] = best < 30 ? 1 : 0;
  });
  // Yalnız kalan "saf" pikseller çoğunlukla iki rengin karışımıdır.
  const solid = pure.map((v, i) => {
    if (!v) return 0;
    const x = i % w,
      y = (i / w) | 0;
    let n = 0;
    for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const u = x + a,
        t = y + b;
      if (u < 0 || t < 0 || u >= w || t >= h || src[near[t * w + u]][1] === src[near[i]][1]) n++;
    }
    return n >= 4 ? 1 : 0;
  });
  const cov = Array.from({ length: inks.length + 1 }, () => new Float32Array(w * h));
  for (let i = 0; i < w * h; i++) {
    if (solid[i]) {
      cov[src[near[i]][1]][i] = 1;
      continue;
    }
    const x = i % w,
      y = (i / w) | 0,
      seen = new Set();
    for (let r = 2; r < 7 && !seen.size; r += 2)
      for (let b = Math.max(0, y - r); b <= Math.min(h - 1, y + r); b++)
        for (let a = Math.max(0, x - r); a <= Math.min(w - 1, x + r); a++)
          if (solid[b * w + a]) seen.add(near[b * w + a]);
    const set = seen.size ? [...seen] : [near[i]],
      c = rgb[i];
    let best = Infinity,
      pick = [set[0], set[0], 1];
    for (const a of set)
      for (const b of set) {
        if (b < a) continue;
        const p = src[a][0],
          q = src[b][0],
          d = p.map((v, k) => v - q[k]),
          len = d.reduce((m, v) => m + v * v, 0);
        const t = len ? Math.max(0, Math.min(1, d.reduce((m, v, k) => m + v * (c[k] - q[k]), 0) / len)) : 1;
        const e = Math.hypot(...c.map((v, k) => v - q[k] - t * d[k])) + (a === b ? 0 : 2);
        if (e < best) [best, pick] = [e, [a, b, t]];
      }
    cov[src[pick[0]][1]][i] += pick[2];
    cov[src[pick[1]][1]][i] += 1 - pick[2];
  }
  return { cov, w, h };
}

// 2. Örtme oranlarını plaka ızgarasına taşır. 0 boş yüzey, i+1 i. renktir.
function partition({ cov, w, h }, recipe, place) {
  const L = new Uint8Array(N),
    bw = (t) => [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6];
  // Çevresi tek renk olan pikseller için ağırlıklı hesap gerekmez.
  const flat = new Uint8Array(w * h).fill(255);
  for (let y = 1; y < h - 2; y++)
    for (let x = 1; x < w - 2; x++) {
      const k = cov.findIndex((c) => c[y * w + x] === 1);
      let same = k >= 0;
      for (let j = -1; same && j < 3; j++)
        for (let i = -1; same && i < 3; i++) same = cov[k][(y + j) * w + x + i] === 1;
      if (same) flat[y * w + x] = k;
    }
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const [u, v] = place.toSource((x + 0.5) / S, (y + 0.5) / S),
        a = Math.floor(u - 0.5),
        b = Math.floor(v - 0.5);
      if (u < 0 || v < 0 || u >= w || v >= h) continue;
      if (a >= 0 && b >= 0 && flat[b * w + a] !== 255) {
        L[y * W + x] = flat[b * w + a];
        continue;
      }
      const wx = bw(u - 0.5 - a),
        wy = bw(v - 0.5 - b),
        at = [];
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 4; i++) {
          const p = Math.max(0, Math.min(w - 1, a - 1 + i)),
            q = Math.max(0, Math.min(h - 1, b - 1 + j));
          at.push([q * w + p, wx[i] * wy[j]]);
        }
      let best = -1;
      for (let k = 0; k < cov.length; k++) {
        let s = 0;
        for (const [i, m] of at) s += cov[k][i] * m;
        if (s > best) [best, L[y * W + x]] = [s, k];
      }
    }
  return L;
}

// Birbirine değen harfleri ayırır: dikdörtgenin üstünden altına en açık renkli yolu izler.
function hairline(img, recipe, [x0, y0, x1, y1]) {
  const [cx, cy] = recipe.crop || [0, 0],
    w = x1 - x0,
    dark = (x, y) => {
      const i = ((y + cy) * img.w + x + cx) * 3;
      return 765 - img.rgb[i] - img.rgb[i + 1] - img.rgb[i + 2];
    };
  let cost = Array.from({ length: w }, (_, i) => dark(x0 + i, y0));
  const from = [];
  for (let y = y0 + 1; y < y1; y++) {
    const back = [];
    cost = cost.map((_, i) => {
      let b = i;
      for (const j of [i - 1, i + 1]) if (cost[j] + 12 < cost[b]) b = j;
      back.push(b);
      return cost[b] + (b === i ? 0 : 12) + dark(x0 + i, y);
    });
    from.push(back);
  }
  let i = cost.indexOf(Math.min(...cost));
  const line = [[x0 + i + 0.5, y1 - 0.5]];
  for (let y = y1 - 2; y >= y0; y--) {
    i = from[y - y0][i];
    line.push([x0 + i + 0.5, y + 0.5]);
  }
  return { line, width: 1.7, ink: null };
}

// Tarifteki elle düzeltmeler: alan boyama ve boş çizgi çekme. Koordinatlar kaynak pikselidir.
function fix(L, img, recipe, inks, place) {
  const index = (key) => {
    if (key === null) return 0;
    const i = inks.findIndex((k) => k.key === key);
    if (i < 0) throw Error('Tarifte olmayan renk: ' + key);
    return i + 1;
  };
  for (const f of [...(recipe.fixes || []), ...(recipe.splits || []).map((r) => hairline(img, recipe, r))]) {
    const to = index(f.ink),
      only = f.only === undefined ? null : [].concat(f.only).map(index),
      pts = f.area || f.line,
      pad = f.line ? f.width : 0;
    const [a, b] = place.toPlate(Math.min(...pts.map((p) => p[0])) - pad, Math.min(...pts.map((p) => p[1])) - pad),
      [c, d] = place.toPlate(Math.max(...pts.map((p) => p[0])) + pad, Math.max(...pts.map((p) => p[1])) + pad);
    for (let y = Math.max(0, Math.floor(b * S)); y < Math.min(H, d * S + 1); y++)
      for (let x = Math.max(0, Math.floor(a * S)); x < Math.min(W, c * S + 1); x++) {
        const [u, v] = place.toSource((x + 0.5) / S, (y + 0.5) / S);
        if (only && !only.includes(L[y * W + x])) continue;
        const hit = f.area
          ? inside(u, v, pts)
          : pts.some((p, i) => i && segment(u, v, pts[i - 1], p) <= f.width / 2);
        if (hit) L[y * W + x] = to;
      }
  }
}
function despeckle(L, count) {
  for (let k = 0; k <= count; k++) {
    const m = L.map((v) => (v === k ? 1 : 0)),
      { id, list } = G.label(m, W, H, true);
    const small = new Set(list.filter((c) => c.n < RULE.speck * S * S).map((c) => c.id));
    if (!small.size) continue;
    const votes = new Map();
    for (let i = W; i < N - W; i++) {
      if (!small.has(id[i])) continue;
      const v = votes.get(id[i]) || new Map();
      votes.set(id[i], v);
      for (const j of [i - 1, i + 1, i - W, i + W]) if (id[j] !== id[i]) v.set(L[j], (v.get(L[j]) || 0) + 1);
    }
    const to = new Map([...votes].map(([c, v]) => [c, [...v].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0]));
    for (let i = 0; i < N; i++) if (small.has(id[i])) L[i] = to.get(id[i]) ?? 0;
  }
}

// Adaları (delikleri) kesecek en az sayıda dikey çizgi.
function stab(holes) {
  const cuts = [];
  for (const [a, b] of holes
    .map((h) => [h.x0 + (h.x1 - h.x0) * 0.3, h.x1 - (h.x1 - h.x0) * 0.3])
    .sort((p, q) => p[1] - q[1]))
    if (!cuts.length || cuts.at(-1)[1] < a) cuts.push([a, b]);
    else cuts[cuts.length - 1] = [Math.max(a, cuts.at(-1)[0]), cuts.at(-1)[1]];
  return cuts.map(([a, b]) => (a + b) / 2);
}

// 3. Bir rengi tek parça plastik bırakan bir veya iki geçişe böler.
function passes(L, k, ink, recipe, place, log) {
  // Hesap yalnızca rengin çevresinde yapılır.
  const pad = Math.ceil((RULE.trap + RULE.under) * S) + 3;
  let [x0, y0, x1, y1] = [W, H, 0, 0];
  for (let i = 0; i < N; i++) {
    if (L[i] !== k) continue;
    const x = i % W;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y0 === H) y0 = (i / W) | 0;
    y1 = (i / W) | 0;
  }
  if (x1 < x0) throw Error(ink.key + ' rengi görselde bulunamadı.');
  const win = G.crop(L, W, H, [Math.max(0, x0 - pad), Math.max(0, y0 - pad), Math.min(W, x1 + pad), Math.min(H, y1 + pad)]),
    n = win.m.length,
    dist = G.distance(G.select(n, (i) => win.m[i] === k), win.w, win.h);
  let Q = G.select(n, (i) => win.m[i] === k || (win.m[i] > k && dist[i] <= RULE.trap * S));
  const reach = G.distance(Q, win.w, win.h),
    core = G.distance(
      G.select(n, (i) => reach[i] > RULE.under * S),
      win.w,
      win.h,
    );
  Q = G.select(n, (i) => Q[i] || (win.m[i] > k && core[i] > RULE.under * S));
  // Tümüyle sonraki renklerle kapanan delikler boyanır. Koyu ayrıntı üstte kalır.
  const voids = G.label(G.invert(Q), win.w, win.h, true),
    later = new Int32Array(voids.list.length + 1);
  for (let i = 0; i < n; i++) if (voids.id[i] && win.m[i] > k) later[voids.id[i]]++;
  const fill = new Set(voids.list.filter((c) => !c.edge && later[c.id] >= c.n * 0.97).map((c) => c.id));
  Q = G.select(n, (i) => Q[i] || fill.has(voids.id[i]));
  Q = G.open(Q, win.w, win.h, RULE.opening * S);
  const P = new Uint8Array(N);
  for (let y = 0; y < win.h; y++) P.set(Q.subarray(y * win.w, (y + 1) * win.w), (y + win.y) * W + win.x);

  const { id, list } = G.label(P, W, H);
  const slots = Object.entries(recipe.text).filter(([, t]) => t.ink === ink.key);
  const parts = list
    .filter((c) => c.n >= RULE.minArea * S * S)
    .map((c) => {
      const [u, v] = place.toSource(c.sx / c.n / S, c.sy / c.n / S),
        slot = slots.find(([, t]) => u >= t.area[0] && u <= t.area[2] && v >= t.area[1] && v <= t.area[3])?.[0],
        box = [Math.max(0, c.x0 - 2), Math.max(0, c.y0 - 2), Math.min(W, c.x1 + 3), Math.min(H, c.y1 + 3)],
        m = G.crop(P, W, H, box);
      m.m = m.m.map((_, i) => (id[(m.y + ((i / m.w) | 0)) * W + m.x + (i % m.w)] === c.id ? 1 : 0));
      const holes = G.label(G.invert(m.m), m.w, m.h, true)
        .list.filter((q) => !q.edge && q.n > 0.12 * S * S)
        .map((q) => ({ x0: q.x0 + m.x, x1: q.x1 + m.x, n: q.n }));
      const manual = (recipe.cuts || []).find(({ ink: key, at: [a, b] }) => {
        const [p, q] = place.toPlate(a, b);
        return key === ink.key && id[Math.floor(q * S) * W + Math.floor(p * S)] === c.id;
      });
      let cuts = stab(holes);
      if (slot && cuts.length !== 1) cuts = [holes.length ? cuts[0] : (c.x0 + c.x1) / 2];
      if (manual) cuts = manual.x.map((x) => place.toPlate(x, 0)[0] * S);
      if (slot) {
        const [p, q] = [c.x0, c.x1].map((x) => Math.round(place.toSource(x / S, 0)[0]));
        log.push(`   ${slot} harf x ${p}–${q} delik ${holes.length}`);
        if (c.x1 - c.x0 > 30 * S) log.push('   ! birleşik harf olabilir, splits ile ayır');
      }
      return { c, slot, box: m, cuts, bit: 0, id: c.id };
    });
  const two = ink.passes === 2 || parts.some((p) => p.cuts.length);
  // Bir hücrenin parça içindeki geçişi. Kesim çizgisinde iki geçiş de boyar.
  const strip = (p, x) => p.cuts.filter((c) => c <= x).length % 2;
  if (two) {
    // Birbirine yakın parçaları farklı geçişlere dağıt. Harfler sabit kalır.
    const B = RULE.bridge * S,
      near = new Map();
    for (const p of parts) {
      const pad = Math.ceil(B),
        box = [
          Math.max(0, p.box.x - pad),
          Math.max(0, p.box.y - pad),
          Math.min(W, p.box.x + p.box.w + pad),
          Math.min(H, p.box.y + p.box.h + pad),
        ],
        all = G.crop(P, W, H, box);
      for (const s of [0, 1]) {
        const own = all.m.map((_, i) => {
          const x = (i % all.w) + all.x;
          return id[(((i / all.w) | 0) + all.y) * W + x] === p.id && strip(p, x) === s ? 1 : 0;
        });
        if (!own.includes(1)) continue;
        const d = G.distance(own, all.w, all.h);
        for (let i = 0; i < d.length; i++) {
          if (d[i] >= B || !all.m[i]) continue;
          const x = (i % all.w) + all.x,
            q = id[(((i / all.w) | 0) + all.y) * W + x];
          if (q === p.id) continue;
          const other = parts.find((o) => o.id === q);
          if (!other) continue;
          const key = [p.id, s, q, strip(other, x)].join();
          near.set(key, (near.get(key) || 0) + 1);
        }
      }
    }
    const edges = [...near].map(([key, n]) => {
      const [a, s, b, t] = key.split(',').map(Number);
      return [parts.find((p) => p.id === a), s, parts.find((p) => p.id === b), t, n];
    });
    const cost = () => edges.reduce((m, [a, s, b, t, n]) => m + ((a.bit + s + b.bit + t) % 2 ? 0 : n), 0);
    const free = parts.filter((p) => !p.slot);
    let best = [cost(), parts.map(() => 0)];
    for (let round = 0; round < 60 && best[0]; round++) {
      free.forEach((p, i) => (p.bit = round ? (Math.imul(round * 7919 + i * 104729, 2654435761) >>> 16) & 1 : 0));
      for (let moved = true; moved; ) {
        moved = false;
        for (const p of free) {
          const c = cost();
          p.bit ^= 1;
          if (cost() < c) moved = true;
          else p.bit ^= 1;
        }
      }
      if (cost() < best[0]) best = [cost(), parts.map((p) => p.bit)];
    }
    parts.forEach((p, i) => (p.bit = best[1][i]));
  }
  const out = Array.from({ length: two ? 2 : 1 }, () => ({ art: new Uint8Array(N), text: {} }));
  for (const p of parts)
    for (let y = 0; y < p.box.h; y++)
      for (let x = 0; x < p.box.w; x++) {
        if (!p.box.m[y * p.box.w + x]) continue;
        const X = x + p.box.x,
          i = (y + p.box.y) * W + X;
        for (const e of [-1, 1]) {
          const pass = two ? (strip(p, X + e * RULE.seam * S) + p.bit) % 2 : 0;
          const to = p.slot ? (out[pass].text[p.slot] ||= new Uint8Array(N)) : out[pass].art;
          to[i] = 1;
        }
      }
  const drop = out.flatMap((o) => widen(o, log)),
    painted = (i) => out.some((o) => o.art[i] || Object.values(o.text).some((m) => m[i]));
  for (const i of drop) if (L[i] === k && !painted(i)) L[i] = neighbour(L, i, k);
  return out;
}

// 4. Aynı plakadaki açıklıklar arasında en az köprü payı bırakır.
function widen(pass, log) {
  const masks = [pass.art, ...Object.values(pass.text)],
    all = new Uint8Array(N);
  for (const m of masks) for (let i = 0; i < N; i++) if (m[i]) all[i] = 1;
  const { id, list } = G.label(all, W, H),
    B = RULE.bridge * S,
    pad = Math.ceil(B) + 2,
    drop = [];
  let deepest = 0;
  for (const c of list) {
    const box = [Math.max(0, c.x0 - pad), Math.max(0, c.y0 - pad), Math.min(W, c.x1 + pad), Math.min(H, c.y1 + pad)],
      win = G.crop(all, W, H, box),
      cell = (i) => (((i / win.w) | 0) + win.y) * W + (i % win.w) + win.x,
      others = win.m.map((v, i) => (v && id[cell(i)] !== c.id ? 1 : 0));
    if (!others.includes(1)) continue;
    const own = win.m.map((v, i) => (v && id[cell(i)] === c.id ? 1 : 0)),
      d = G.distance(others, win.w, win.h),
      e = G.distance(G.invert(own), win.w, win.h);
    for (let i = 0; i < own.length; i++)
      if (own[i] && e[i] - 1 + d[i] < B) {
        drop.push(cell(i));
        deepest = Math.max(deepest, e[i]);
      }
  }
  for (const i of drop) for (const m of masks) m[i] = 0;
  if (deepest / S > 0.45) log.push(`   ! köprü için kenardan ${(deepest / S).toFixed(2)} mm kırpıldı`);
  return drop;
}
// Açılan pay en yakın koyu renge veya boş yüzeye geçer.
function neighbour(L, i, k) {
  for (let r = 1; r < S; r++)
    for (let a = -r; a <= r; a++)
      for (const j of [i + a * W - r, i + a * W + r, i + a - r * W, i + a + r * W])
        if (j >= 0 && j < N && L[j] !== k) return L[j] > k ? L[j] : 0;
  return 0;
}

// 5. Maskeyi milimetre cinsinden kapalı konturlara çevirir.
function rings(mask, log) {
  const { list } = G.label(mask, W, H);
  if (!list.length) return [];
  const box = [
      Math.min(...list.map((c) => c.x0)),
      Math.min(...list.map((c) => c.y0)),
      Math.max(...list.map((c) => c.x1)) + 1,
      Math.max(...list.map((c) => c.y1)) + 1,
    ],
    c = G.crop(mask, W, H, box),
    out = [];
  for (const loop of G.contours(c.m, c.w, c.h, 1.6)) {
    const mm = G.simplify(loop, 0.35).map(([x, y]) => [
      +((x + c.x + 0.5) / S).toFixed(3),
      +((y + c.y + 0.5) / S).toFixed(3),
    ]);
    const a = G.area(mm);
    if (a > 0) {
      if (a > 0.12) log.push(`   ! ada kaldı: ${mm[0]} (${a.toFixed(2)} mm²)`);
    } else if (-a >= RULE.minArea * 0.6) out.push(mm);
  }
  return out.sort((p, q) => Math.min(...p.map((v) => v[0])) - Math.min(...q.map((v) => v[0])));
}

// 6. Katmanları en az sayıda ekonomik plakada toplar. Üstte kalan renk sonraki plakaya düşer.
function economy(layers, slots) {
  const r = 4,
    w = W / r,
    h = H / r,
    n = layers.length;
  const raster = (list) => {
    const m = new Uint8Array(w * h);
    for (const ring of list) {
      const xs = ring.map((p) => p[0]),
        ys = ring.map((p) => p[1]),
        q = S / r;
      for (let y = Math.floor(Math.min(...ys) * q); y <= Math.max(...ys) * q; y++)
        for (let x = Math.floor(Math.min(...xs) * q); x <= Math.max(...xs) * q; x++)
          if (inside((x + 0.5) / q, (y + 0.5) / q, ring)) m[y * w + x] = 1;
    }
    return m;
  };
  const drawn = layers.map((l) => raster([...l.rings, ...(l.text || []).flatMap((t) => t.rings)]));
  // Yazı sonradan değişebilir. Bu yüzden harflerin değil yazı alanının tümü korunur.
  const guard = layers.map((l) =>
    raster([
      ...l.rings,
      ...(l.text || []).map(({ slot }) => {
        const { box, angle = 0 } = slots[slot],
          c = Math.cos((angle * Math.PI) / 180),
          s = Math.sin((angle * Math.PI) / 180);
        return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
          const x = (a * box[2]) / 2,
            y = (b * box[3]) / 2;
          return [box[0] + x * c - y * s, box[1] + x * s + y * c];
        });
      }),
    ]),
  );
  const far = guard.map((m, i) => G.distance(m.map((v, j) => v || drawn[i][j]), w, h));
  const gap = (i, j) => {
    let d = Infinity;
    for (let c = 0; c < w * h; c++) if ((guard[j][c] || drawn[j][c]) && far[i][c] < d) d = far[i][c];
    return (d * r) / S;
  };
  const clash = layers.map((_, i) => layers.map((_, j) => i !== j && gap(i, j) < RULE.bridge + 0.15)),
    over = layers.map((a, i) =>
      layers.map((b, j) => i < j && a.ink !== b.ink && drawn[i].some((v, c) => v && drawn[j][c])),
    );
  let best = null,
    seed = 1;
  const rnd = () => ((seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff);
  for (let round = 0; round < 6000; round++) {
    const group = [],
      plates = [];
    for (let j = 0; j < n; j++) {
      let from = 0;
      for (let i = 0; i < j; i++) if (over[i][j]) from = Math.max(from, group[i] + 1);
      const ok = [];
      for (let g = from; g < plates.length; g++) if (!plates[g].some((i) => clash[i][j])) ok.push(g);
      let g = ok.length ? ok[round ? Math.floor(rnd() * ok.length) : 0] : Math.max(plates.length, from);
      if (round && ok.length && rnd() < 0.08) g = plates.length;
      while (plates.length <= g) plates.push([]);
      plates[g].push(j);
      group[j] = g;
    }
    if (plates.some((p) => !p.length)) continue;
    const score = plates.length * 100 + Math.max(...plates.map((p) => p.length));
    if (!best || score < best.score) best = { score, plates };
  }
  return best.plates;
}

function build(recipe, dir, log = []) {
  const inks = recipe.inks.slice().sort((a, b) => luminance(b.color) - luminance(a.color));
  const img = G.readPNG(fs.readFileSync(path.join(dir, recipe.image)));
  const cov = coverage(img, recipe, inks);
  // Boyalı bölgeyi plakanın kullanılabilir alanına ortalar.
  let [x0, y0, x1, y1] = [cov.w, cov.h, 0, 0];
  for (let i = 0; i < cov.w * cov.h; i++)
    if (cov.cov[0][i] < 0.4) {
      x0 = Math.min(x0, i % cov.w);
      x1 = Math.max(x1, (i % cov.w) + 1);
      y0 = Math.min(y0, (i / cov.w) | 0);
      y1 = Math.max(y1, ((i / cov.w) | 0) + 1);
    }
  const [ax, ay, bx, by] = recipe.fit || AREA,
    m = Math.min((bx - ax) / (x1 - x0), (by - ay) / (y1 - y0)),
    ox = (ax + bx) / 2 - ((x0 + x1) / 2) * m,
    oy = (ay + by) / 2 - ((y0 + y1) / 2) * m,
    place = { toSource: (x, y) => [(x - ox) / m, (y - oy) / m], toPlate: (u, v) => [u * m + ox, v * m + oy] };
  log.push(`${recipe.id}: ${m.toFixed(4)} mm/px, desen ${((x1 - x0) * m).toFixed(1)} × ${((y1 - y0) * m).toFixed(1)} mm`);
  const L = partition(cov, recipe, place);
  fix(L, img, recipe, inks, place);
  despeckle(L, inks.length);

  const layers = [];
  inks.forEach((ink, i) => {
    const before = log.length,
      split = passes(L, i + 1, ink, recipe, place, log);
    split.forEach((p, j) => {
      const layer = {
        ink: i,
        name: ink.name.map((n) => n + (split.length > 1 ? ' ' + (j + 1) : '')),
        rings: rings(p.art, log),
      };
      const text = Object.entries(p.text).map(([slot, mask]) => ({ slot, pass: j, rings: rings(mask, log) }));
      if (text.length) layer.text = text;
      if (layer.rings.length || text.length) layers.push(layer);
      else log.push(`   ! ${ink.key} rengi hiç açıklık üretmedi`);
    });
    log.splice(before, 0, `  ${ink.key}: ${split.length} geçiş`);
  });

  const text = {};
  for (const [slot, t] of Object.entries(recipe.text)) {
    const angle = t.angle || 0,
      c = Math.cos((-angle * Math.PI) / 180),
      s = Math.sin((-angle * Math.PI) / 180),
      all = layers.flatMap((l) => (l.text || []).filter((q) => q.slot === slot).flatMap((q) => q.rings));
    if (!all.length) throw Error(slot + ' yazısı alanda bulunamadı. text.' + slot + '.area değerini kontrol et.');
    const turn = all.map((r) => r.map(([x, y]) => [x * c - y * s, x * s + y * c])),
      span = (list) => {
        const p = list.flat();
        return [0, 1].flatMap((k) => [Math.min(...p.map((v) => v[k])), Math.max(...p.map((v) => v[k]))]);
      },
      [a, b, d, e] = span(turn),
      // İlk harfin yüksekliği, yeni yazılacak metnin büyük harf sınırıdır.
      first = turn.filter((r) => Math.min(...r.map((v) => v[0])) < a + (b - a) * 0.06),
      [, , capA, capB] = span(first),
      cx = (a + b) / 2,
      cy = (d + e) / 2,
      r = (v) => +v.toFixed(2);
    text[slot] = {
      value: t.value,
      ink: inks.findIndex((k) => k.key === t.ink),
      box: [r(cx * c + cy * s), r(-cx * s + cy * c), r(b - a), r(e - d)],
      cap: r(Math.min(capB - capA, (e - d) * 0.9)),
      ...(angle ? { angle } : {}),
    };
  }
  const points = layers.flatMap((l) => [...l.rings, ...(l.text || []).flatMap((t) => t.rings)]).flat(),
    width = Math.round(Math.max(...points.map((p) => p[0])) - Math.min(...points.map((p) => p[0])));
  const eco = economy(layers, text).map((list) => ({ layers: list }));
  log.push('  ekonomik: ' + eco.map((g) => g.layers.map((l) => layers[l].name[0]).join(' + ')).join(' | '));
  return { id: recipe.id, name: recipe.name, width, inks: inks.map(({ name, color }) => ({ name, color })), text, layers, eco };
}

function write(theme, file) {
  const body = Object.entries(theme)
    .map(([key, v]) =>
      ['inks', 'layers', 'eco'].includes(key)
        ? `  ${key}: [\n${v.map((q) => '    ' + JSON.stringify(q) + ',').join('\n')}\n  ],`
        : `  ${key}: ${JSON.stringify(v)},`,
    )
    .join('\n');
  fs.writeFileSync(file, `/* araclar/sablon-uret.cjs ile üretildi. */\nSablonlar.add({\n${body}\n});\n`);
}

if (require.main === module) {
  const [, , id, dir = path.join(__dirname, 'kaynak')] = process.argv;
  const list = fs.readdirSync(path.join(__dirname, 'tarifler')).map((f) => f.replace(/\.cjs$/, ''));
  if (!id || (id !== 'hepsi' && !list.includes(id))) {
    console.log('Kullanım: node araclar/sablon-uret.cjs <tarif|hepsi> [kaynak klasörü]\nTarifler: ' + list.join(', '));
    process.exit(1);
  }
  for (const name of id === 'hepsi' ? list : [id]) {
    const log = [],
      theme = build(require('./tarifler/' + name + '.cjs'), dir, log);
    write(theme, path.join(__dirname, '..', 'sablonlar', name + '.js'));
    console.log(log.join('\n'));
  }
}
module.exports = { build };
