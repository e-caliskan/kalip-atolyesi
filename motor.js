'use strict';
// Millimetre-based geometry. The viewBox is constant, the printed scale is shared.
const Kalip = (() => {
  const { t } = Dil;
  const fonts = Object.keys(HARFLER);
  const limits = { min: 160, max: 340, wall: 1.5 };
  const theme = (s) => Sablonlar.get(s.theme);
  const defaults = (id) => {
    const T = Sablonlar.get(id);
    return {
      theme: id,
      top: T.text.top.value,
      bottom: T.text.bottom.value,
      font: 'Özgün',
      colors: T.inks.map((k) => k.color),
      width: T.width,
      plate: 0.6,
      bedX: 220,
      bedY: 220,
      margin: 3,
      frameHeight: 1.2,
      frameWall: 2.75,
      set: 'single',
    };
  };
  const plain = (text) => text.trim().replaceAll("'", '’');
  // The supplied lettering is only valid for the exact wording it was drawn for.
  const original = (s, slot) => s.font === 'Özgün' && plain(s[slot]) === theme(s).text[slot].value;
  // The pocket scales with the design, the wall around it keeps its real width.
  const pocket = [208.5, 106.5];
  const room = (s) => [s.bedX - 2 * s.margin, s.bedY - 2 * s.margin];
  const maxWall = (s, k) =>
    Math.floor(Math.min(...room(s).map((v, i) => (v - pocket[i] * k) / 2)) * 20 + 1e-6) / 20;
  const fits = (s, k) => room(s).every((v, i) => pocket[i] * k + 2 * s.frameWall <= v + 1e-6);
  const maxWidth = (s) =>
    Math.min(
      limits.max,
      Math.floor(
        Math.min(...room(s).map((v, i) => (v - 2 * s.frameWall) / pocket[i])) * theme(s).width + 1e-7,
      ),
    );
  // Keep the wording, print settings and physical plate size when the template changes.
  function switchTheme(s, id, colors) {
    const from = theme(s),
      base = defaults(id),
      next = { ...s, theme: id, colors: colors || base.colors };
    for (const slot of ['top', 'bottom']) if (plain(s[slot]) === from.text[slot].value) next[slot] = base[slot];
    const scale = s.width / from.width,
      width = Math.min(limits.max, Math.max(limits.min, Math.round(scale * base.width)));
    next.width = fits(s, scale) ? Math.max(limits.min, Math.min(width, maxWidth(next))) : width;
    return next;
  }
  const number = (n, digits = 1) => Number(n.toFixed(digits)).toLocaleString(t('tr-TR', 'en-US'));
  const to64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const pack = (p) =>
    p.map((r) => 'M' + r.map((v) => v.map((t) => +t.toFixed(4)).join(' ')).join('L') + 'Z').join('');
  function bounds(rr) {
    let a = Infinity,
      b = Infinity,
      c = -Infinity,
      d = -Infinity;
    for (const r of rr)
      for (const [x, y] of r) {
        a = Math.min(x, a);
        b = Math.min(y, b);
        c = Math.max(x, c);
        d = Math.max(y, d);
      }
    return [a, b, c, d];
  }
  function row(value, slot, area, font, errors, notes, k) {
    const glyphs = HARFLER[font],
      line = value.normalize('NFC').trim().replace(/\s+/g, ' ');
    const token = slot === 'top' ? t('Üst satır', 'Top line') : t('Alt satır', 'Bottom line');
    const outputs = [[], []];
    if (!line) {
      errors.push(token + t(' boş kalamaz.', ' cannot be empty.'));
      return outputs;
    }
    const missing = [...new Set([...line].filter((c) => c !== ' ' && !Object.hasOwn(glyphs, c)))];
    if (missing.length) {
      errors.push(
        token +
          t(' için desteklenmeyen karakterler ', ' has unsupported characters — ') +
          missing.join(' '),
      );
      return outputs;
    }
    let x = 0,
      j = 0;
    for (const ch of line) {
      if (ch === ' ') {
        x += 0.33;
        continue;
      }
      const [w, left, right] = glyphs[ch];
      for (const [z, p] of [
        [j % 2, left],
        [1 - (j % 2), right],
      ])
        for (const r of p) outputs[z].push(r.map(([u, v]) => [u + x, v]));
      x += w + 0.14;
      j++;
    }
    const [l, top, r, b] = bounds(outputs.flat());
    const [cx, cy, w, h] = area.box,
      turn = ((area.angle || 0) * Math.PI) / 180,
      co = Math.cos(turn),
      si = Math.sin(turn);
    const size = Math.min(area.cap, w / (r - l), h / (b - top));
    if (size * k < 7.8)
      errors.push(
        token +
          t(
            ' çok sıkışık. Metni kısalt veya desen enini artır.',
            ' is too crowded. Shorten the text or increase the design width.',
          ),
      );
    else if (size * k < 11)
      notes.push(token + t(' için 0,5 mm uçla deneme yap.', ' — test with a 0.5 mm tip.'));
    return outputs.map((pass) =>
      pass.map((loop) =>
        loop.map(([u, v]) => {
          const x = (u - (l + r) / 2) * size,
            y = (v - (top + b) / 2) * size;
          return [cx + x * co - y * si, cy + x * si + y * co];
        }),
      ),
    );
  }
  // 7-segment markings are recessed 0.2 mm. No numbers transfer to the lid.
  function marks(id) {
    const alphabet = {
      0: 'abcdef',
      1: 'bc',
      2: 'abdeg',
      3: 'abcdg',
      4: 'bcfg',
      5: 'acdfg',
      6: 'acdefg',
      7: 'abc',
      8: 'abcdefg',
      9: 'abcdfg',
      E: 'adefg',
    };
    const coords = {
      a: [0.55, 0, 2.9, 0.8],
      b: [3.14, 0.97, 3.94, 3.06],
      c: [3.14, 3.94, 3.94, 6.03],
      d: [0.55, 6.2, 2.9, 7],
      e: [-0.5, 3.94, 0.3, 6.03],
      f: [-0.5, 0.97, 0.3, 3.06],
      g: [0.55, 3.1, 2.9, 3.9],
    };
    return [...id].flatMap((ch, i) =>
      [...alphabet[ch]].map((q) => {
        const [x, y, u, v] = coords[q],
          a = 10 + 6 * i,
          b = 4;
        return [
          [a + x, b + y],
          [a + u, b + y],
          [a + u, b + v],
          [a + x, b + v],
        ];
      }),
    );
  }
  function project(s) {
    const T = theme(s),
      k = s.width / T.width,
      errors = [],
      notes = [];
    const custom = {};
    for (const slot of ['top', 'bottom'])
      if (!original(s, slot))
        custom[slot] = row(
          s[slot],
          slot,
          T.text[slot],
          s.font === 'Özgün' ? 'Nunito' : s.font,
          errors,
          notes,
          k,
        );
    // Decorations that share a text colour stay in place when the wording changes.
    const layers = T.layers.map((l, i) => ({
      rings: l.rings.concat(
        ...(l.text || []).map(({ slot, pass, rings }) => (custom[slot] ? custom[slot][pass] : rings)),
      ),
      color: s.colors[l.ink],
      label: t(...l.name),
      id: i,
    }));
    const groups = s.set === 'eco' ? T.eco : layers.map((_, i) => ({ layers: [i] }));
    const plates = groups.map((group, i) => {
      const name = s.set === 'eco' ? 'E' + (i + 1) : ('0' + (i + 1)).slice(-2);
      const steps = group.layers.map((l) => layers[l]);
      return {
        name,
        steps,
        holes: steps.flatMap((l) => l.rings),
        code: marks(name),
        label: group.name ? t(...group.name) : steps.map((l) => l.label).join(' + '),
      };
    });
    const [x, y, r, b] = bounds(layers.flatMap((l) => l.rings));
    const fit = fits(s, k),
      maxW = maxWidth(s);
    const validDesign = !errors.length;
    if (!fit) {
      const wall = maxWall(s, k),
        ways = [];
      if (maxW >= limits.min) ways.push(maxW + t(' mm desen eni', ' mm design width'));
      if (wall >= limits.wall)
        ways.push(number(wall, 2) + t(' mm duvar genişliği', ' mm frame wall'));
      errors.push(
        t('Çerçeve tabla sınırını aşıyor. ', 'The frame exceeds the print bed. ') +
          (ways.length
            ? t('En fazla ', 'Use at most ') + ways.join(t(' veya ', ' or ')) + t(' seç.', '.')
            : maxWidth({ ...s, frameWall: limits.wall }) >= limits.min
              ? t('Desen enini ve çerçeve duvarını küçült.', 'Reduce both the design width and the frame wall.')
              : t('Daha geniş bir tabla seç.', 'Choose a larger bed.')),
      );
    }
    if (k < 0.94)
      notes.push(
        t(
          'Ölçek küçüldü. İnce köprüleri dilimleyicide kontrol et.',
          'At this scale, check thin bridges in your slicer.',
        ),
      );
    const area = (q) => Math.abs(signed(q));
    const volume = plates.reduce(
      (a, p) =>
        a +
        s.plate * (area(PLAKA.outline) - p.holes.reduce((m, r) => m + area(r), 0)) -
        0.2 * p.code.reduce((m, r) => m + area(r), 0),
      0,
    );
    const rim = frame(s.frameWall / k);
    const mass = (volume + s.frameHeight * (area(rim[0]) - area(rim[1]))) * k * k * 0.00124;
    return {
      s,
      k,
      fit,
      validDesign,
      errors,
      notes,
      layers,
      plates,
      maxW,
      art: [(r - x) * k, (b - y) * k],
      rim,
      extent: [x, y, r, b],
      frame: [...pocket.map((v) => v * k + 2 * s.frameWall), s.frameHeight],
      size: [208 * k, 106 * k],
      mass,
    };
  }
  function signed(p) {
    let a = 0;
    for (let i = 0; i < p.length; i++) {
      const [x, y] = p[i],
        [u, v] = p[(i + 1) % p.length];
      a += x * v - u * y;
    }
    return a / 2;
  }
  const round = (t) => +t.toFixed(4);
  const path = (rr, c) => '<path fill="' + c + '" fill-rule="evenodd" d="' + pack(rr) + '"/>';
  const art = (layers) => layers.map((l) => path(l.rings, l.color)).join('');
  // Margin around the plate, in plate units.
  function svg(body, k = 1, margin = 0) {
    const w = 208 + 2 * margin,
      h = 106 + 2 * margin;
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" width="' +
      round(w * k) +
      'mm" height="' +
      round(h * k) +
      'mm" viewBox="' +
      [-margin, -margin, w, h].map(round).join(' ') +
      '">' +
      body +
      '</svg>'
    );
  }
  const platePath = (p) => [PLAKA.outline, ...p.holes];
  const stencil = (p, k) => svg(path(platePath(p), '#142d35'), k);
  // Outer and inner outline of the frame in plate units. The clipped corner gets the same wall.
  function frame(wall) {
    const inner = PLAKA.pocket,
      [[right, top], , [left, bottom], [, cut]] = inner,
      c = cut - wall * (Math.SQRT2 - 1);
    return [
      [
        [right + wall, top - wall],
        [right + wall, bottom + wall],
        [left - wall, bottom + wall],
        [left - wall, c],
        [c, top - wall],
      ],
      inner,
    ];
  }
  // A flat ring with a shallow centring groove in the middle of each straight side.
  function frameSTL({ k, s, rim }) {
    const [[right, top], , [left, bottom]] = rim[0],
      place = ([x, y]) => [(x - left) * k, (bottom - y) * k],
      high = s.frameHeight,
      low = high - 0.4,
      mesh = [],
      stops = [];
    rim[0].forEach((p, i) => {
      const q = rim[0][(i + 1) % 5],
        r = rim[1][i];
      stops.push({ out: place(p), in: place(r), groove: false });
      if (i === 3) return;
      const axis = p[0] === q[0] ? 1 : 0,
        step = Math.sign(q[axis] - p[axis]) * 0.45;
      for (const side of [-1, 1]) {
        const at = (corner) => place(corner.map((v, j) => (j === axis ? [104, 53][axis] + side * step : v)));
        stops.push({ out: at(p), in: at(r), groove: side < 0 });
      }
    });
    const quad = (a, b, c, d) => mesh.push([a, b, c], [a, c, d]);
    stops.forEach((a, i) => {
      const b = stops[(i + 1) % stops.length],
        before = stops.at(i - 1).groove,
        z = a.groove ? low : high;
      quad([...a.out, 0], [...b.out, 0], [...b.in, 0], [...a.in, 0]);
      quad([...a.in, z], [...b.in, z], [...b.out, z], [...a.out, z]);
      for (const [from, to] of a.groove ? [[0, low]] : [[0, low], [low, high]]) {
        quad([...b.out, from], [...a.out, from], [...a.out, to], [...b.out, to]);
        quad([...a.in, from], [...b.in, from], [...b.in, to], [...a.in, to]);
      }
      if (a.groove === before) return;
      const [p, q] = a.groove ? [a.in, a.out] : [a.out, a.in];
      quad([...p, low], [...q, low], [...q, high], [...p, high]);
    });
    return binary(mesh);
  }
  function flatFace(loops) {
    const pts = loops.flat(),
      starts = [];
    let count = 0;
    for (const r of loops) {
      if (count) starts.push(count);
      count += r.length;
    }
    // Rotation avoids coincident horizontal runs in repeated characters.
    for (const rad of [0, 0.1732, 0.85031, 1.973, 0.003436, 2.4567, 0.61382]) {
      const co = Math.cos(rad),
        si = Math.sin(rad);
      const xy = pts.flatMap(([x, y]) => [co * x - si * y, si * x + co * y]);
      const index = earcut(xy, starts, 2);
      if (
        index.length !== 3 * (count - 2 + 2 * starts.length) ||
        earcut.deviation(xy, starts, 2, index) > 1e-7
      )
        continue;
      const list = [];
      for (let i = 0; i < index.length; i += 3) {
        const a = pts[index[i]],
          b = pts[index[i + 1]],
          c = pts[index[i + 2]];
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 1e-9) break;
        list.push([a, b, c]);
      }
      if (list.length * 3 === index.length) return list;
    }
    throw Error(
      t(
        'Kontur üçgenlenemedi. Başka bir yazı tipi veya daha kısa metin dene.',
        'Could not triangulate the outline. Try another font or shorter text.',
      ),
    );
  }
  function plateSTL(p, k, h) {
    const mesh = [];
    const orient = (r, i) => {
      // A deterministic sub-micron shift avoids long chains of collinear cut vertices.
      const q = r.map(([x, y], j) => {
        const t = (i + 1) * 283.89 + (j + 1) * 73.25 + x * 0.33 + y * 0.056;
        return [
          Math.fround(x * k + (i ? Math.cos(t) * 0.0006 : 0)),
          Math.fround((106 - y) * k + (i ? Math.sin(t) * 0.0006 : 0)),
        ];
      });
      return signed(q) > 0 === (i === 0) ? q : q.reverse();
    };
    const rings = platePath(p).map(orient),
      marks = p.code.map((r) => orient(r, 1));
    const face = (paths, z, reverse) => {
      for (const tri of flatFace(paths)) {
        const v = tri.map((pt) => [...pt, z]);
        mesh.push(reverse ? v.reverse() : v);
      }
    };
    const walls = (ring, low, high) =>
      ring.forEach((a, i) => {
        const b = ring[(i + 1) % ring.length],
          v = [...a, low],
          w = [...b, low],
          u = [...a, high],
          t = [...b, high];
        mesh.push([v, w, t], [v, t, u]);
      });
    face(rings, 0, true);
    face(rings.concat(marks), h, false);
    rings.forEach((r) => walls(r, 0, h));
    for (const r of marks) {
      walls(r, h - 0.2, h);
      face([r.slice().reverse()], h - 0.2, false);
    }
    return binary(mesh);
  }
  function binary(mesh) {
    const out = new Uint8Array(84 + 50 * mesh.length),
      dv = new DataView(out.buffer);
    dv.setUint32(80, mesh.length, true);
    let pos = 84;
    const put = (t) => {
      dv.setFloat32(pos, t, true);
      pos += 4;
    };
    for (const [a, b, c] of mesh) {
      const [u, v, w] = b.map((n, i) => n - a[i]),
        [x, y, z] = c.map((n, i) => n - a[i]);
      const normal = [v * z - w * y, w * x - u * z, u * y - v * x],
        n = Math.hypot(...normal);
      if (n < 1e-10) throw Error(t('Sıfır alanlı yüzey bulundu.', 'Found a face with zero area.'));
      normal.forEach((t) => put(t / n));
      a.forEach(put);
      b.forEach(put);
      c.forEach(put);
      pos += 2;
    }
    return out;
  }
  return {
    limits,
    theme,
    defaults,
    original,
    switchTheme,
    fonts,
    project,
    number,
    pack,
    path,
    svg,
    art,
    platePath,
    frame,
    signed,
    stencil,
    frameSTL,
    plateSTL,
    to64,
  };
})();
