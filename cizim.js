'use strict';
// Explanatory drawings: the setting previews and the 3D parts in the viewer.
const Cizim = (() => {
  const { t } = Dil;
  const K = Kalip;
  const HOT = '#d4541f',
    WOOD = '#f3e3c3',
    FRAME = '#2f7d71',
    PLATE = '#a9d6cb';
  const r = (n) => +n.toFixed(2);
  const shape = (rings, fill, extra = '') =>
    '<path fill="' + fill + '" fill-rule="evenodd" ' + extra + ' d="' + K.pack(rings) + '"/>';
  const line = (a, b, extra = '') =>
    '<path fill="none" stroke="' + HOT + '" ' + extra + ' d="M' + a.map(r) + 'L' + b.map(r) + '"/>';
  const text = ([x, y], label, anchor = 'middle', cls = 'mark') =>
    '<text class="' + cls + '" x="' + r(x) + '" y="' + r(y) + '" text-anchor="' + anchor + '">' + label + '</text>';
  const rect = ([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]];
  const mm = (n) => K.number(n, 2) + ' mm';
  // Dimension line. Short spans get their arrow heads from outside.
  function span(a, b, size = 5) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
      u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len],
      outside = len < size * 2.6 ? -1 : 1;
    const move = ([x, y], m, n) => [x + u[0] * m - u[1] * n, y + u[1] * m + u[0] * n];
    const head = (p, s) => [p, move(p, s * size, size * 0.45), move(p, s * size, -size * 0.45)];
    const tail = outside < 0 ? size * 2 : 0;
    return (
      line(move(a, -tail, 0), move(b, tail, 0), 'stroke-width="' + r(size * 0.3) + '"') +
      shape([head(a, outside), head(b, -outside)], HOT)
    );
  }

  // Bed, frame and stencil from above. Gaps are widened so that every part stays visible.
  function plan(d, { box, hot, wide, tall }) {
    const bed = [16, 12, 236, 162],
      free = [32, 28, 220, 146],
      wall = 9,
      [gx, gy] = d.grow,
      size = [208.5 + 2 * gx, 106.5 + 2 * gy],
      f = Math.min((free[2] - free[0] - 2 * wall) / size[0], (free[3] - free[1] - 2 * wall) / size[1]),
      [w, high] = size.map((v) => v * f + 2 * wall),
      outer = [126 - w / 2, 87 - high / 2, 126 + w / 2, 87 + high / 2],
      at = ([x, y]) => [outer[0] + wall + (x + gx + 0.25) * f, outer[1] + wall + (y + gy + 0.25) * f];
    const place = (ring) => ring.map(at),
      e = d.extent,
      boxes = {
        bed,
        free,
        frame: outer,
        plate: [...at([-gx, -gy]), ...at([208 + gx, 106 + gy])],
        art: [...at([e[0], e[1]]), ...at([e[2], e[3]])],
      };
    const b = boxes[box],
      [ox, oy] = at([0, 0]);
    let out =
      shape([rect(bed)], hot === 'bed' ? '#f8d9c8' : '#e3eae9', 'stroke="#aebfbd"') +
      (hot === 'margin' ? shape([rect(bed), rect(free)], HOT, 'opacity=".5"') : '') +
      '<path fill="none" stroke="#8fa3a1" stroke-dasharray="4 3" d="' + K.pack([rect(free)]) + '"/>' +
      shape(K.frame(wall / f, d.grow).map(place), hot === 'frame' ? HOT : FRAME) +
      shape([place(d.outline)], hot === 'plate' ? '#f8d9c8' : '#fffbf3', 'stroke="' + (hot === 'plate' ? HOT : '#a9bab8') + '"') +
      '<g transform="translate(' + r(ox) + ' ' + r(oy) + ') scale(' + r(f * 100) / 100 + ')">' + K.art(d.layers) + '</g>';
    if (hot === 'art')
      out += '<path fill="none" stroke="' + HOT + '" stroke-width="1.6" stroke-dasharray="5 3" d="' + K.pack([rect(b)]) + '"/>';
    if (hot === 'edgeX' || hot === 'edgeY') {
      const across = hot === 'edgeX',
        [a, b1, c, e1] = boxes.plate,
        // The edge belongs to the template, so edited wording does not move it.
        [ex, ey] = d.edge.map((v) => (v / d.k) * f),
        bands = across
          ? [[a, b1, a + ex, e1], [c - ex, b1, c, e1]]
          : [[a, b1, c, b1 + ey], [a, e1 - ey, c, e1]];
      out +=
        shape(bands.map(rect), HOT, 'opacity=".5"') +
        (across ? span([c - ex, 87], [c, 87], 4) : span([126, e1 - ey], [126, e1], 4)) +
        text(across ? [244, 92] : [126, 178], '2 × ' + K.number(d.edge[across ? 0 : 1]) + ' mm', across ? 'start' : 'middle');
    }
    const guide = 'stroke-width=".8" stroke-dasharray="2 2"';
    if (wide)
      out +=
        line([b[0], b[3]], [b[0], 182], guide) +
        line([b[2], b[3]], [b[2], 182], guide) +
        span([b[0], 177], [b[2], 177], 6) +
        text([(b[0] + b[2]) / 2, 197], wide);
    if (tall)
      out +=
        line([b[2], b[1]], [255, b[1]], guide) +
        line([b[2], b[3]], [255, b[3]], guide) +
        span([250, b[1]], [250, b[3]], 6) +
        text([260, (b[1] + b[3]) / 2 + 5], tall, 'start');
    if (hot === 'margin') out += span([free[2], 87], [bed[2], 87], 5) + text([244, 92], mm(d.s.margin), 'start');
    const right = tall || hot === 'margin' || hot === 'edgeX';
    return '<svg viewBox="' + (right ? 0 : -39) + ' 6 330 ' + (wide || hot === 'edgeY' ? 198 : 164) + '">' + out + '</svg>';
  }

  // Cut through the frame and the stencil inside it, drawn to scale.
  function section(d, hot) {
    const { frameHeight, frameWall, plate } = d.s,
      f = Math.min(13, 58 / frameHeight, 116 / frameWall),
      ground = 112,
      x0 = 84,
      x1 = x0 + frameWall * f,
      p0 = x1 + Math.max(2.5, 0.25 * f),
      p1 = 250,
      hole = [p0 + (p1 - p0) * 0.38, p0 + (p1 - p0) * 0.66],
      high = ground - frameHeight * f,
      top = ground - plate * f,
      back = ([x, y]) => [x + 34, y - 24];
    // Front face, top face and right side of a bar.
    const bar = (a, b, y, bottom, face, light, dark) =>
      shape([[[a, y], [b, y], back([b, y]), back([a, y])]], light) +
      shape([[[b, y], [b, bottom], back([b, bottom]), back([b, y])]], dark) +
      shape([rect([a, y, b, bottom])], face);
    const onFrame = hot !== 'plate';
    let out =
      bar(14, 262, ground, ground + 20, '#e4cc9c', WOOD, '#cfb580') +
      shape([[[hole[0], ground], [hole[1], ground], back([hole[1], ground]), back([hole[0], ground])]], d.s.colors[5] || HOT) +
      bar(p0, hole[0], top, ground, onFrame ? '#7fbcae' : HOT, onFrame ? PLATE : '#f3b092', '#5b9c8e') +
      bar(hole[1], p1, top, ground, onFrame ? '#7fbcae' : HOT, onFrame ? PLATE : '#f3b092', '#5b9c8e');
    out += bar(x0, x1, high, ground, onFrame ? HOT : '#1f5f55', onFrame ? '#f3b092' : FRAME, onFrame ? '#b3451a' : '#174a43');
    const guide = 'stroke-width=".8" stroke-dasharray="2 2"';
    if (hot === 'height')
      out +=
        line([x0, high], [66, high], guide) +
        line([x0, ground], [66, ground], guide) +
        span([70, high], [70, ground], 5) +
        text([60, (high + ground) / 2 + 5], mm(frameHeight), 'end');
    if (hot === 'wall')
      out +=
        line([x0, ground], [x0, 148], guide) +
        line([x1, ground], [x1, 148], guide) +
        span([x0, 143], [x1, 143], 5) +
        text([(x0 + x1) / 2, 165], mm(frameWall));
    if (hot === 'plate')
      out +=
        line([p1, top], [308, top], guide) +
        line([p1, ground], [308, ground], guide) +
        span([304, top], [304, ground], 5) +
        text([328, ground + 29], mm(plate), 'end');
    out +=
      text([(x0 + x1) / 2 + 34, high - 32], t('çerçeve', 'frame'), 'middle', 'part') +
      text([(hole[1] + p1) / 2 + 26, top - 32], t('şablon', 'stencil'), 'middle', 'part') +
      text([hot === 'wall' ? 256 : 138, ground + 14], t('boyanacak yüzey', 'surface to paint'), hot === 'wall' ? 'end' : 'middle', 'part');
    const sky = Math.min(high, top) - 48;
    return '<svg viewBox="0 ' + r(sky) + ' 330 ' + r((hot === 'wall' ? 172 : 144) - sky) + '">' + out + '</svg>';
  }

  // Title, one sentence and a drawing for every print setting.
  const tips = {
    printer: (d) => [
      t('Tabla profili', 'Bed profile'),
      t('Yazıcının baskı yaptığı yüzey. Listede yoksa En ve Boy değerlerini kendin yaz.', 'The surface your printer prints on. If yours is not listed, type its width and depth.'),
      plan(d, { box: 'bed', hot: 'bed', wide: mm(d.s.bedX), tall: mm(d.s.bedY) }),
    ],
    bedX: (d) => [
      t('Tabla eni', 'Bed width'),
      t('Baskı tablasının soldan sağa ölçüsü.', 'The print bed from left to right.'),
      plan(d, { box: 'bed', hot: 'bed', wide: mm(d.s.bedX) }),
    ],
    bedY: (d) => [
      t('Tabla boyu', 'Bed depth'),
      t('Baskı tablasının önden arkaya ölçüsü.', 'The print bed from front to back.'),
      plan(d, { box: 'bed', hot: 'bed', tall: mm(d.s.bedY) }),
    ],
    margin: (d) => [
      t('Kenar payı', 'Margin'),
      t('Tablanın dört kenarında boş bırakılan şerit. Çerçeve kesikli çizginin içinde kalmalı.', 'The empty strip along all four edges of the bed. The frame has to stay inside the dashed line.'),
      plan(d, { hot: 'margin' }),
    ],
    plate: (d) => [
      t('Şablon kalınlığı', 'Stencil thickness'),
      t('Numaralı boyama plakalarının kalınlığı. Çerçeveyi değiştirmez.', 'The thickness of the numbered stencils. It does not change the frame.'),
      section(d, 'plate'),
    ],
    fitBed: (d) => [
      t('Tablaya sığdır', 'Fit to bed'),
      t('Desen enini, çerçevenin kenar paylarının arasına sığdığı en büyük değere getirir.', 'Sets the largest design width whose frame still fits between the margins.'),
      plan(d, { box: 'free', hot: 'frame', wide: t('en fazla ', 'up to ') + mm(Math.max(0, d.s.bedX - 2 * d.s.margin)) }),
    ],
    edgeX: (d) => [
      t('Sağ ve sol kenar', 'Left and right edge'),
      t('Desenin yanlarında kalan boş plastik. Plaka ve çerçeve birlikte genişler.', 'The blank plastic beside the design. The stencil and the frame grow together.'),
      plan(d, { hot: 'edgeX' }),
    ],
    edgeY: (d) => [
      t('Üst ve alt kenar', 'Top and bottom edge'),
      t('Desenin üstünde ve altında kalan boş plastik. Plaka ve çerçeve birlikte büyür.', 'The blank plastic above and below the design. The stencil and the frame grow together.'),
      plan(d, { hot: 'edgeY' }),
    ],
    frameHeight: (d) => [
      t('Çerçeve yüksekliği', 'Frame height'),
      t('Çerçevenin yüzeyden yukarı ölçüsü. Şablondan yüksek olması plakanın kaymasını zorlaştırır.', 'How far the frame rises above the surface. A frame taller than the stencil helps keep it in place.'),
      section(d, 'height'),
    ],
    frameWall: (d) => [
      t('Duvar genişliği', 'Wall width'),
      t('Çerçeveyi oluşturan şeridin genişliği. Dışa doğru büyür, şablonun oturduğu boşluk değişmez.', 'The width of the strip that forms the frame. It grows outward and the opening stays the same.'),
      section(d, 'wall'),
    ],
    art: (d) => [
      t('Desen', 'Design'),
      t('Boyanacak resmin ölçüsü.', 'The size of the picture you will paint.'),
      plan(d, { box: 'art', hot: 'art', wide: K.number(d.art[0]) + ' mm', tall: K.number(d.art[1]) + ' mm' }),
    ],
    size: (d) => [
      t('Şablon', 'Stencil'),
      t('Numaralı plakaların dış ölçüsü. Hepsi aynı boydadır ve çerçevenin içine oturur.', 'The outer size of the numbered stencils. They are all the same size and sit inside the frame.'),
      plan(d, { box: 'plate', hot: 'plate', wide: K.number(d.size[0]) + ' mm', tall: K.number(d.size[1]) + ' mm' }),
    ],
    rim: (d) => [
      t('Çerçeve', 'Frame'),
      t('Tablaya sığması gereken en büyük parça. Eni: ', 'The largest part, it has to fit on the bed. Width: ') +
        [
          [t('desen', 'design'), d.size[0] - 2 * d.edge[0]],
          [t('plaka kenarları', 'stencil edges'), 2 * d.edge[0]],
          [t('boşluk', 'clearance'), 0.5 * d.k],
          [t('duvarlar', 'walls'), 2 * d.s.frameWall],
        ]
          .map(([name, v]) => K.number(v) + ' ' + name)
          .join(' + ') +
        ' = ' + K.number(d.frame[0]) + ' mm.',
      plan(d, { box: 'frame', hot: 'frame', wide: K.number(d.frame[0]) + ' mm', tall: K.number(d.frame[1]) + ' mm' }),
    ],
  };
  const tip = (key, d) => {
    const [title, note, svg] = tips[key](d);
    return svg.replace('<svg ', '<svg aria-hidden="true" ') + '<b>' + title + '</b><p>' + note + '</p>';
  };

  // Orthographic projection around the middle of the plate. Walls facing away are skipped.
  function camera(angle, tilt, f = 1) {
    const c = Math.cos(angle) * f,
      s = Math.sin(angle) * f,
      u = Math.cos(tilt),
      v = Math.sin(tilt) * f;
    const point = ([x, y], z = 0) => {
      x -= 104;
      y -= 53;
      return [104 + x * c - y * s, 53 + u * (x * s + y * c) - v * z];
    };
    const flat = (rings, z) => rings.map((ring) => ring.map((p) => point(p, z)));
    const walls = (rings, h, inner) =>
      rings.flatMap((ring) => {
        const turn = Math.sign(K.signed(ring)) * (inner ? -1 : 1);
        return ring.flatMap((a, i) => {
          const b = ring[(i + 1) % ring.length];
          return ((b[1] - a[1]) * s - (b[0] - a[0]) * c) * turn > 0
            ? [[point(a), point(b), point(b, h), point(a, h)]]
            : [];
        });
      });
    const matrix = [c, u * s, -s, u * c, 104 - 104 * c + 53 * s, 53 - u * (104 * s + 53 * c)];
    return { point, flat, walls, matrix: 'matrix(' + matrix.map((n) => +n.toFixed(5)).join(' ') + ')' };
  }
  const scene = (label, body) =>
    '<svg viewBox="0 0 208 106" style="overflow:visible" role="img" aria-label="' + label + '">' + body + '</svg>';
  const stencil = (cam, d, p) => {
    const rings = K.platePath(p),
      h = d.s.plate / d.k;
    return (
      shape(cam.flat(rings, 0), '#18443f') +
      shape(cam.walls(rings.slice(1), h, true), '#307168') +
      shape(cam.flat(rings, h), '#69b8aa') +
      shape(cam.walls(rings.slice(0, 1), h), '#307168') +
      shape(cam.flat(p.code, h), '#37776f')
    );
  };
  const model = (d, p, angle, tilt) =>
    scene(t('Şablonun üç boyutlu görünümü', '3D stencil preview'), stencil(camera(angle, tilt, Math.min(1, 220 / (208 + 2 * d.grow[0]), 118 / (106 + 2 * d.grow[1]))), d, p));

  // The frame on the painted surface, with the selected stencil in place.
  // Labels are drawn when a text size is given.
  function frame(d, p, steps, angle, tilt, size) {
    const cam = camera(angle, tilt, 0.88 * Math.min(1, (262 * d.k) / d.frame[0], (150 * d.k) / d.frame[1])),
      { point } = cam,
      h = d.s.frameHeight / d.k,
      wall = d.s.frameWall / d.k,
      [outer, inner] = d.rim,
      [[right, top], , [left, bottom]] = outer;
    const grooves = [
      rect([left, 52.55, left + wall, 53.45]),
      rect([right - wall, 52.55, right, 53.45]),
      rect([103.55, top, 104.45, top + wall]),
      rect([103.55, bottom - wall, 104.45, bottom]),
    ];
    let out =
      shape(cam.flat([inner], 0), '#fffbf3') +
      '<g transform="' + cam.matrix + '">' + steps + '</g>' +
      shape(cam.walls([inner], h, true), '#1f5f55') +
      (p ? stencil(cam, d, p) : '') +
      shape(cam.flat(d.rim, h), FRAME, 'stroke="#5aa899" stroke-width=".25"') +
      shape(cam.flat(grooves, h), '#1f5f55') +
      shape(cam.walls([outer], h), '#174a43');
    if (size) {
      // Dimensions follow the two sides closest to the viewer.
      const near = (a, b) => (point(a)[1] > point(b)[1] ? 1 : -1),
        ny = near([104, bottom], [104, top]),
        nx = near([right, 53], [left, 53]),
        y = ny > 0 ? bottom : top,
        x = nx > 0 ? right : left;
      const side = (a, b, dir, label) => {
        const away = (q, m) => point([q[0] + dir[0] * m, q[1] + dir[1] * m]),
          mid = away([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 7);
        const [ex, ey] = [mid[0] - 104, mid[1] - 53],
          flatSide = Math.abs(ex) < Math.abs(ey) * 1.4;
        return (
          line(away(a, 1), away(a, 9), 'stroke-width=".3"') +
          line(away(b, 1), away(b, 9), 'stroke-width=".3"') +
          span(away(a, 7), away(b, 7), 2) +
          text(
            flatSide ? [mid[0], mid[1] + 2 + size] : [mid[0] + Math.sign(ex) * 3, mid[1] + size * 0.7],
            label,
            flatSide ? 'middle' : ex > 0 ? 'start' : 'end',
            'dim',
          )
        );
      };
      const wx = 104 - nx * 48,
        w0 = point([wx, y], h),
        w1 = point([wx, y - ny * wall], h),
        w2 = point([wx, y - ny * (wall + 9)], h);
      out +=
        side([left, y], [right, y], [0, ny], K.number(d.frame[0]) + ' mm') +
        side([x, top], [x, bottom], [nx, 0], K.number(d.frame[1]) + ' mm');
      const plaque = (q, label) =>
        '<g class="plaque"><rect x="' + r(q[0] - label.length * size * 0.31 - size / 2) + '" y="' + r(q[1] - size) + '" width="' + r(label.length * size * 0.62 + size) + '" height="' + r(size * 1.8) + '" rx="' + r(size * 0.4) + '"/>' +
        text([q[0], q[1] + size * 0.33], label, 'middle', 'dim') + '</g>';
      out +=
        line(w1, w2, 'stroke-width=".4"') +
        line(w0, w1, 'stroke-width="1.1"') +
        plaque(w2, t('duvar ', 'wall ') + mm(d.s.frameWall));
      const hx = 104 + nx * 40,
        h0 = point([hx, y]),
        h1 = point([hx, y], h),
        h2 = point([hx, y - ny * (wall + 9)], h);
      out +=
        line(h1, h2, 'stroke-width=".4"') +
        line(h0, h1, 'stroke-width="1.1"') +
        plaque(h2, t('yükseklik ', 'height ') + mm(d.s.frameHeight));
    }
    return scene(t('Çerçevenin üç boyutlu görünümü', '3D frame preview'), '<g font-size="' + r(size || 4) + '">' + out + '</g>');
  }
  return { tip, model, frame };
})();
