// Kaynak paketi için bağımlılıksız, isteğe bağlı Node testi.
//   node kontrol.cjs            tüm şablonlar
//   node kontrol.cjs roket      yalnızca bir şablon
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
global.earcut = require('./lib/earcut.min.js');
global.fflate = require('./lib/fflate.js');
// Tarayıcının yüklediği dosyalar aynı sırayla okunur. Yeni şablon için burada değişiklik gerekmez.
const scripts = [...fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((name) => !name.startsWith('lib/') && name !== 'atolye.js');
for (const name of scripts)
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, name), 'utf8'), { filename: name });
function verifySTL(data, dimensions) {
  const v = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const count = v.getUint32(80, true);
  assert.equal(count * 50 + 84, data.length);
  const hi = [0, 0, 0],
    lo = [Infinity, Infinity, Infinity],
    edges = new Map();
  for (let p = 84; p < data.length; p += 50) {
    const vertices = [0, 1, 2].map((i) =>
      [0, 1, 2]
        .map((j) => {
          const x = v.getFloat32(p + 12 + 12 * i + j * 4, true);
          assert(Number.isFinite(x));
          hi[j] = Math.max(x, hi[j]);
          lo[j] = Math.min(x, lo[j]);
          return x;
        })
        .join(','),
    );
    for (let j = 0; j < 3; j++) {
      const a = vertices[j],
        b = vertices[(j + 1) % 3];
      assert.notEqual(a, b);
      const key = a < b ? a + ';' + b : b + ';' + a;
      const e = edges.get(key) || [0, 0];
      e[0]++;
      e[1] += a < b ? 1 : -1;
      edges.set(key, e);
    }
  }
  for (const [count, balance] of edges.values())
    assert(count === 2 && balance === 0, 'Açık veya ters kenar');
  dimensions.forEach((v, i) => assert(Math.abs(hi[i] - lo[i] - v) < 0.002));
}
assert.equal(Dil.detect({ language: 'tr-TR' }), 'tr');
assert.equal(Dil.detect({ languages: ['tr'] }), 'tr');
assert.equal(Dil.detect({ language: 'de-DE', languages: ['de-DE', 'tr'] }), 'en');
assert.equal(Dil.detect({}), 'en');
assert.equal(Dil.detect(undefined), 'en');
Dil.select('tr');

// Baskı kuralları. Ölçüler 1:1 ölçekte milimetredir.
const RULE = { bridge: 1, text: 0.8, edge: 3, marks: 0.6, area: 0.6 };
const box = (r) => {
  const x = r.map((p) => p[0]),
    y = r.map((p) => p[1]);
  return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)];
};
const toSegment = ([x, y], [a, b], [c, d]) => {
  const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)));
  return Math.hypot(x - a - t * (c - a), y - b - t * (d - b));
};
// İki kontur arasındaki uzaklık. Sınırdan uzak olanlar ayrıntılı ölçülmez.
function gap(p, q, limit) {
  const a = box(p),
    b = box(q);
  if (Math.max(a[0] - b[2], b[0] - a[2], a[1] - b[3], b[1] - a[3]) > limit) return Infinity;
  let m = Infinity;
  for (const [u, v] of [
    [p, q],
    [q, p],
  ])
    for (const pt of u) v.forEach((e, i) => (m = Math.min(m, toSegment(pt, e, v[(i + 1) % v.length]))));
  return m;
}
const contains = (ring, [x, y]) => {
  let hit = false;
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) hit = !hit;
  });
  return hit;
};
const area = (r) =>
  Math.abs(r.reduce((m, [x, y], i) => m + x * r[(i + 1) % r.length][1] - y * r[(i + 1) % r.length][0], 0)) / 2;
function verifyPlate(where, p, bridge) {
  p.holes.forEach((r, i) => {
    const at = where + ' ' + p.name + ' [' + r[0].map((v) => v.toFixed(1)) + ']';
    assert(area(r) > RULE.area, at + ' açıklığı çok küçük');
    assert(gap(r, p.outline, RULE.edge) >= RULE.edge, at + ' plaka kenarına çok yakın');
    for (const m of p.code) assert(gap(r, m, RULE.marks) >= RULE.marks, at + ' plaka numarasına değiyor');
    p.holes.forEach((q, j) => {
      if (i === j) return;
      assert(!contains(q, r[0]), at + ' başka bir açıklığın içinde ada bırakıyor');
      if (j > i) {
        const g = gap(r, q, bridge);
        assert(g >= bridge, at + ' ile komşusu arasında ' + g.toFixed(2) + ' mm plastik kalıyor');
      }
    });
  });
}

let count = 0;
const only = process.argv[2],
  tested = Sablonlar.list.filter((T) => !only || T.id === only);
assert(tested.length, 'Şablon bulunamadı: ' + only);
const pages = scripts.filter((name) => name.startsWith('sablonlar/'));
assert.equal(pages.length, Sablonlar.list.length);
assert.equal(
  fs.readdirSync(path.join(__dirname, 'sablonlar')).filter((name) => name.endsWith('.js')).length,
  pages.length,
  'sablonlar klasöründeki her dosya index.html içinde bulunmalı',
);
for (const T of tested) {
  const base = Kalip.defaults(T.id);
  for (const settings of [
    {},
    { set: 'eco' },
    { top: 'Öykü’nün', bottom: 'İlk Yılım', font: 'Nunito', plate: 0.4, width: Math.round(T.width * 0.9), frameWall: 5, frameHeight: 2 },
    { top: 'Çağrı’nın', font: 'Montserrat', width: Math.round(T.width * 1.3), plate: 0.8, bedX: 300, bedY: 300, set: 'eco' },
  ]) {
    const d = Kalip.project({ ...base, ...settings });
    assert.deepEqual(d.errors, [], T.id);
    assert.equal(d.plates.length, settings.set === 'eco' ? T.eco.length : T.layers.length);
    if (!settings.top) d.plates.forEach((p) => verifyPlate(T.id, p, RULE.bridge));
    const z = fflate.unzipSync(Cikti.archive(d));
    const { theme, ...rest } = d.s;
    const saved = JSON.parse(fflate.strFromU8(z['Proje.json']));
    assert.equal(saved.theme, T.id);
    assert.deepEqual(saved.settings, rest);
    assert(z[Cikti.fileName(d.s) + '.svg'], T.id + ' renkli SVG eksik');
    verifySTL(z['STL/00-Cerceve.stl'], d.frame);
    count++;
    for (const p of d.plates) {
      verifySTL(z['STL/' + p.name + '.stl'], [...d.size, d.s.plate]);
      count++;
    }
  }
  // Yeni yazı aynı plakadaki süslere değmemeli.
  for (const set of ['single', 'eco'])
    for (const [top, bottom] of [
      ['Ece’nin', 'Kutusu'],
      ['Muhammed Çınar’ın', 'Doğum Günü Hatırası'],
    ]) {
      const d = Kalip.project({ ...base, top, bottom, set });
      for (const p of d.plates) {
        const art = p.steps.flatMap((l) => T.layers[l.id].rings);
        const text = p.steps.flatMap((l) => l.rings.filter((r) => !T.layers[l.id].rings.includes(r)));
        for (const a of art)
          for (const b of text)
            assert(
              gap(a, b, RULE.text) >= RULE.text && !contains(a, b[0]) && !contains(b, a[0]),
              T.id + ' ' + set + ' ' + p.name + ' “' + top + ' / ' + bottom + '” yazısı süse değiyor',
            );
      }
    }
  assert(!Kalip.project({ ...base, width: T.width + 1 }).fit);
}
// Plaka kenarı. Alt sınır, üst sınır ve karışık değerlerde plakalar basılabilir kalır.
for (const T of tested) {
  const base = { ...Kalip.defaults(T.id), bedX: 600, bedY: 600 },
    std = Kalip.project(base);
  for (const [edgeX, edgeY] of [[0.1, 0.1], [0.1, 40], [40, 0.1], [40, 40], [10, 8], [null, 12]])
    for (const extra of [{}, { set: 'eco', top: 'Ece’nin', bottom: 'Doğum Günü Hatırası' }]) {
      const d = Kalip.project({ ...base, ...extra, edgeX, edgeY });
      assert(d.edge.every((v, i) => v >= d.minEdge[i] - 1e-9));
      if (edgeX === null) assert.equal(d.size[0], std.size[0]);
      if (edgeX === 10) assert(Math.abs(d.edge[0] - Math.max(10, d.minEdge[0])) < 1e-9);
      assert(Math.abs(d.size[0] - std.size[0] - 2 * (d.edge[0] - std.edge[0])) < 1e-6);
      d.plates.forEach((p) => {
        if (!extra.top) verifyPlate(T.id + ' kenar ' + edgeX + '/' + edgeY, p, RULE.bridge);
        else for (const r of p.holes) assert(gap(r, p.outline, 2) >= 2 && p.code.every((m) => gap(r, m, 0.6) >= 0.6), T.id + ' yazısı kenara yakın');
      });
      verifySTL(Kalip.plateSTL(d.plates[0], d.k, d.s.plate), [...d.size, d.s.plate]);
      verifySTL(Kalip.frameSTL(d), d.frame);
      for (const key of ['edgeX', 'edgeY', 'rim', 'size']) assert.doesNotMatch(Cizim.tip(key, d), /NaN|undefined|Infinity/);
      count += 2;
    }
  for (const e of [4, 9, 25]) {
    const s = { ...Kalip.defaults(T.id), edgeX: e, edgeY: e, bedX: 300, bedY: 300 },
      w = Kalip.project(s).maxW;
    assert(Kalip.project({ ...s, width: w }).fit && !Kalip.project({ ...s, width: w + 1 }).fit, T.id + ' en geniş ' + w);
  }
}
// Çerçeve ayarları. Duvar her kenarda istenen genişlikte kalır, iç boşluk değişmez.
for (const [width, frameWall, frameHeight] of [[196, 2.75, 1.2], [160, 1.5, 1], [196, 2.75, 3], [170, 8, 2.4], [340, 20, 10]]) {
  const d = Kalip.project({ ...Kalip.defaults('kapadokya'), width, frameWall, frameHeight, bedX: 600, bedY: 600 });
  const near = (a, b, what) => assert(Math.abs(a - b) < 0.01, what + ': ' + a + ' ≠ ' + b);
  assert(d.fit);
  near(d.frame[0], 208.5 * d.k + 2 * frameWall, 'çerçeve eni');
  near(d.frame[1], 106.5 * d.k + 2 * frameWall, 'çerçeve boyu');
  const [outer, inner] = d.rim;
  assert.deepEqual(inner, PLAKA.pocket);
  inner.forEach((a, i) => {
    const b = inner[(i + 1) % 5];
    near(toSegment([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], outer[i], outer[(i + 1) % 5]) * d.k, frameWall, 'duvar');
  });
  // Açıklama çizimleri ve çerçeve görünümü uç ölçülerde de bozulmaz.
  for (const key of ['printer', 'bedX', 'bedY', 'margin', 'plate', 'fitBed', 'frameHeight', 'frameWall', 'art', 'size', 'rim'])
    assert.doesNotMatch(Cizim.tip(key, d), /NaN|undefined|Infinity/, key);
  for (const p of [undefined, d.plates[0]])
    for (const [angle, tilt] of [[-0.18, 0.84], [0, 0.12], [Math.PI / 2, 1.47], [4, 0.5]])
      assert.doesNotMatch(Cizim.frame(d, p, '', angle, tilt, 4), /NaN|undefined|Infinity/);
  const stl = Kalip.frameSTL(d);
  verifySTL(stl, d.frame);
  // Yüzeyler dışa bakıyorsa hacim artıdır. Dört orta çizgi 0,4 mm derindir.
  const v = new DataView(stl.buffer);
  let volume = 0;
  for (let p = 84; p < stl.length; p += 50) {
    const [a, b, c] = [0, 1, 2].map((i) => [0, 4, 8].map((j) => v.getFloat32(p + 12 + 12 * i + j, true)));
    volume +=
      (a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6;
  }
  const flat = (area(outer) - area(inner)) * d.k ** 2;
  assert(Math.abs(volume - flat * frameHeight + 4 * 0.4 * 0.9 * d.k * frameWall) < 0.05, 'çerçeve hacmi');
  count++;
}
// Tablaya sığmayan duvar için verilen iki öneri de işe yarar.
const thick = { ...Kalip.defaults('kapadokya'), frameWall: 8 };
const advice = Kalip.project(thick);
assert(!advice.fit);
assert.match(advice.errors[0], /En fazla 186 mm desen eni veya 2,75 mm duvar genişliği seç/);
assert.equal(Cikti.sizes([189.72, 90.46, 1.2]), '189,7 × 90,5 × 1,2 mm');
const said = (s) => Kalip.project({ ...thick, ...s }).errors[0];
assert.match(said({ width: 160, frameWall: 20, bedX: 200 }), /En fazla 11,85 mm duvar genişliği seç/);
assert.match(said({ width: 340, frameWall: 20, bedX: 200 }), /Desen enini ve çerçeve duvarını küçült/);
assert.match(said({ width: 160, bedX: 170 }), /Daha geniş bir tabla seç/);
assert(Kalip.project({ ...thick, width: 186 }).fit && !Kalip.project({ ...thick, width: 187 }).fit);
assert(Kalip.project({ ...thick, frameWall: 2.75 }).fit && !Kalip.project({ ...thick, frameWall: 2.8 }).fit);
if (only) {
  console.log(only + ': ' + count + ' STL doğrulandı.');
  process.exit();
}

// Şablon değişince yazı, baskı ayarı ve plaka ölçeği korunur.
const edited = { ...Kalip.defaults('kapadokya'), top: 'Ece’nin', plate: 0.8, set: 'eco' };
for (const T of Sablonlar.list) {
  const next = Kalip.switchTheme(edited, T.id);
  assert.deepEqual([next.top, next.bottom, next.plate, next.set], ['Ece’nin', T.text.bottom.value, 0.8, 'eco']);
  assert.equal(next.colors.length, T.inks.length);
  assert(Kalip.project(next).fit, T.id);
  assert.equal(Kalip.switchTheme(next, 'kapadokya').width, edited.width);
}
assert.throws(() => Sablonlar.add({ ...Sablonlar.list[0] }), /zaten kayıtlı/);
assert.throws(() => Sablonlar.add({ ...Sablonlar.list[0], id: 'deneme', eco: [] }), /eco/);

const defaults = Kalip.defaults('kapadokya');
assert(!Kalip.project({ ...defaults, width: 197 }).fit);
assert(!!Kalip.project({ ...defaults, top: '' }).errors.length);
for (const font of Kalip.fonts) {
  const s = { ...defaults, top: 'İIıiĞğÇç', bottom: 'ŞşÖöÜü', font };
  for (const char of Object.keys(HARFLER.Nunito)) {
    assert(HARFLER[font][char]?.[1].length, font + ' ' + char);
  }
  const tr = Kalip.project(s);
  assert.deepEqual(tr.errors, []);
  assert.equal(Kalip.number(0.6), '0,6');
  Dil.select('en');
  const en = Kalip.project(s);
  assert.equal(Kalip.number(0.6), '0.6');
  assert.deepEqual(en.errors, []);
  assert.equal(Cikti.model(en), Cikti.model(tr));
  assert.equal(Cikti.model(en), Cikti.model(Kalip.project({ ...s, top: s.top.normalize('NFD') })));
  for (const set of ['eco', 'single']) {
    const d = Kalip.project({ ...s, set });
    for (const p of d.plates.filter((p) => p.steps.some((step) => step.id >= 9))) {
      verifySTL(Kalip.plateSTL(p, d.k, s.plate), [...d.size, s.plate]);
      count++;
    }
  }
  Dil.select('tr');
}
Dil.select('en');
const sample = Kalip.project({ ...defaults, font: 'Atölye Serif', set: 'eco' });
const zip = fflate.unzipSync(Cikti.archive(sample));
const project = JSON.parse(fflate.strFromU8(zip['Project.json']));
assert.deepEqual({ theme: project.theme, ...project.settings }, sample.s);
assert.match(fflate.strFromU8(zip['Painting-Guide.html']), /lang="en".*Paint order.*Finishing touches/s);
assert(fflate.unzipSync(Cikti.test())['TEST.txt']);
assert.match(Kalip.project({ ...defaults, top: '' }).errors[0], /Top line/);
assert.equal(Kalip.project({ ...defaults, width: 197 }).validDesign, true);
assert.equal(Kalip.project({ ...defaults, top: '?' }).validDesign, false);
console.log(Sablonlar.list.length + ' şablon, ' + count + ' STL ve proje ayarları doğrulandı.');
