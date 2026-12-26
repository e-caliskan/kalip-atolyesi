// Kaynak paketi için bağımlılıksız, isteğe bağlı Node testi.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
global.earcut = require('./lib/earcut.min.js');
global.fflate = require('./lib/fflate.js');
for (const name of [
  'dil.js',
  'assets/harfler.js',
  'assets/stiller.js',
  'assets/kapadokya.js',
  'motor.js',
  'cikti.js',
]) {
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, name), 'utf8'), { filename: name });
}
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
let count = 0;
for (const settings of [
  {},
  { set: 'eco' },
  { top: 'Öykü’nün', bottom: 'İlk Yılım', font: 'Nunito', plate: 0.4, width: 176 },
  { top: 'Çağrı’nın', font: 'Montserrat', width: 255, plate: 0.8, bedX: 300, bedY: 300, set: 'eco' },
]) {
  const d = Kalip.project({ ...Kalip.defaults, ...settings });
  assert.equal(d.errors.length, 0);
  assert.equal(d.plates.length, settings.set === 'eco' ? 4 : 13);
  const z = fflate.unzipSync(Cikti.archive(d));
  assert.deepEqual(JSON.parse(fflate.strFromU8(z['Proje.json'])).settings, d.s);
  verifySTL(z['STL/00-Cerceve.stl'], [...d.frame, 1.2]);
  count++;
  for (const p of d.plates) {
    verifySTL(z['STL/' + p.name + '.stl'], [...d.size, d.s.plate]);
    count++;
  }
}
assert(!Kalip.project({ ...Kalip.defaults, width: 197 }).fit);
assert(!!Kalip.project({ ...Kalip.defaults, top: '' }).errors.length);
for (const font of Kalip.fonts) {
  const s = { ...Kalip.defaults, top: 'İIıiĞğÇç', bottom: 'ŞşÖöÜü', font };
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
const sample = Kalip.project({ ...Kalip.defaults, font: 'Atölye Serif', set: 'eco' });
const zip = fflate.unzipSync(Cikti.archive(sample));
assert.deepEqual(JSON.parse(fflate.strFromU8(zip['Project.json'])).settings, sample.s);
assert.match(fflate.strFromU8(zip['Painting-Guide.html']), /lang="en".*Paint order.*Finishing touches/s);
assert(fflate.unzipSync(Cikti.test())['TEST.txt']);
assert.match(Kalip.project({ ...Kalip.defaults, top: '' }).errors[0], /Top line/);
assert.equal(Kalip.project({ ...Kalip.defaults, width: 197 }).validDesign, true);
assert.equal(Kalip.project({ ...Kalip.defaults, top: '?' }).validDesign, false);
console.log(count + ' STL ve proje ayarları doğrulandı.');
