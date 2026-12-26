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
    assert(gap(r, PLAKA.outline, RULE.edge) >= RULE.edge, at + ' plaka kenarına çok yakın');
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
    { top: 'Öykü’nün', bottom: 'İlk Yılım', font: 'Nunito', plate: 0.4, width: Math.round(T.width * 0.9) },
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
    verifySTL(z['STL/00-Cerceve.stl'], [...d.frame, 1.2]);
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
