'use strict';
// Browser-only exports. The guides are printable HTML with no remote resources.
const Cikti = (() => {
  const K = Kalip;
  const { t } = Dil;
  const save = (name, data, type = 'application/octet-stream') => {
    const link = document.createElement('a'),
      url = URL.createObjectURL(new Blob([data], { type }));
    link.download = name;
    link.href = url;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  };
  const sizes = (arr) => arr.map((n) => K.number(n)).join(' × ') + ' mm';
  const str = fflate.strToU8;
  const json = ({ theme, ...settings }) => JSON.stringify({ version: 1, theme, settings }, null, 2);
  const title = (s) => t(...K.theme(s).name);
  // File names stay ASCII so the kit opens cleanly on every system.
  const fileName = (s) =>
    title(s)
      .replaceAll('ı', 'i')
      .normalize('NFD')
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
  const model = (d) => K.svg(K.art(d.layers), d.k);
  const all = (files) => fflate.zipSync(files, { level: 5 });
  function printable(d) {
    const wide = d.frame[0] > 272,
      // Very wide frame walls are trimmed so the design still prints at actual size.
      margin = [
        Math.min(d.frame[0], wide ? 400 : 272) / d.k / 2 - 104,
        Math.min(d.frame[1], wide ? 235 : 150) / d.k / 2 - 53,
      ];
    return (
      '<!doctype html><html lang="' +
      Dil.language() +
      '"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kalıp • ' +
      t('Boyama rehberi', 'Painting guide') +
      '</title><style>' +
      'body{color:#143b3b;font:16px/1.5 system-ui,sans-serif;margin:0 auto;max-width:1000px;padding:22px}svg{display:block;margin:0 auto;max-width:100%;height:auto}h1{font-size:24px}h2{font-size:18px}small{font-size:14px}p{margin:7px 0}b{font-weight:650}.ref{break-after:page}.ref svg{outline:1px solid #a6b4b4}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.step{padding:14px;break-inside:avoid;border:1px solid #c1d4ce;border-radius:10px}.step svg{width:100%;border:1px solid #e3eae8}h2{margin:0 0 8px}i{display:inline-block;width:1em;height:1em;vertical-align:middle;border-radius:4px;margin-right:7px;print-color-adjust:exact;-webkit-print-color-adjust:exact}.line{border-top:1px solid;width:50mm;margin:13px 0 0}.instructions{margin:18px 0 12px}@media(max-width:600px){.grid{display:block}.step{margin-bottom:8px}}' +
      '@page{size:' +
      (wide ? 'A3' : 'A4') +
      ' landscape;margin:9mm}@media print{body{max-width:none;margin:0;padding:0;font-size:10pt}.ref svg{max-width:none}.grid{display:block}.step{display:inline-block;width:30%;margin:0 1% 3mm;box-sizing:border-box;vertical-align:top;padding:3mm;font-size:9pt}h1{margin:0 0 2mm;font-size:14pt}h2{font-size:11pt}.instructions{margin-top:2mm}.step p{margin:1mm 0}.step:nth-child(6n+1){break-before:page}}</style>' +
      '<section class="ref"><h1>' +
      title(d.s) +
      t(' • Gerçek boyut</h1><p>Çerçeve ', ' • Actual size</h1><p>Frame ') +
      sizes(d.frame) +
      t(' · Desen ', ' · Design ') +
      sizes(d.art) +
      ' · ' +
      (wide ? 'A3' : 'A4') +
      t(
        ' yatay, %100, üst ve alt bilgileri kapat.</p>',
        ' landscape, 100% scale. Turn off headers and footers.</p>',
      ) +
      K.svg(K.art(d.layers), d.k, margin) +
      t(
        '<div class="line"></div><small>50 mm kontrol çizgisi</small></section>',
        '<div class="line"></div><small>50 mm reference line</small></section>',
      ) +
      t('<h1>Boyama sırası • ', '<h1>Paint order • ') +
      d.plates.length +
      t(
        ' şablon</h1><div class="instructions"><p>Tek tek, yatay, numara üstte. PLA, 0,4 mm nozül, 0,20 mm katman, %100 dolgu. Destek, etek ve kenarlık kapalı. Çerçeveyi bir kez bas. Şablonlar ',
        ' stencils</h1><div class="instructions"><p>Print one part at a time, flat with the numbers facing up. Use PLA, a 0.4 mm nozzle, 0.20 mm layers and 100% infill. Disable supports, skirt and brim. Print the frame once. Stencil size ',
      ) +
      sizes(d.size) +
      t(', kalınlık ', ', thickness ') +
      K.number(d.s.plate) +
      t(
        ' mm.</p><p>Kesik köşe sol üstte olacak şekilde çerçeveyi bantla. Her plakayı aynı sol ve alt kenara daya. Sadece renkli açıklıkları boya. Sağ çentikten kaldırıp kurumasını bekle. Harflerin eksik yerlerini sonraki şablon tamamlar. Önce benzer bir yüzeyde 0,5–1 mm uçla dene.</p></div><div class="grid">',
        ' mm.</p><p>Tape down the frame with its clipped corner at the top left. Align every stencil against the left and bottom edges. Paint only the colored openings. Lift the stencil using the notch on the right and let the ink dry. The next pass completes the letters. Test a 0.5–1 mm marker tip on a similar surface first.</p></div><div class="grid">',
      ) +
      d.plates
        .map(
          (p) =>
            '<section class="step"><h2>' +
            p.name +
            ' · ' +
            p.label +
            '</h2>' +
            K.svg(K.path([p.outline], '#f3f6f6') + K.path(p.code, '#435958') + K.art(p.steps), 1, p.grow) +
            p.steps
              .map(
                (l) =>
                  '<p><i style="background:' + l.color + '"></i>' + l.label + ' · ' + l.color + '</p>',
              )
              .join('') +
            '</section>',
        )
        .join('') +
      '</div></html>'
    );
  }
  function archive(d) {
    if (d.errors.length) throw Error(d.errors[0]);
    const files = {
      [t('STL/00-Cerceve.stl', 'STL/00-Frame.stl')]: K.frameSTL(d),
      [t('SVG/00-Cerceve.svg', 'SVG/00-Frame.svg')]: str(
        K.svg(K.path(d.rim, '#163d3c'), d.k, [d.frame[0] / d.k / 2 - 104, d.frame[1] / d.k / 2 - 53]),
      ),
      [fileName(d.s) + '.svg']: str(model(d)),
      [t('Boyama-Rehberi.html', 'Painting-Guide.html')]: str(printable(d)),
      [t('Proje.json', 'Project.json')]: str(json(d.s)),
    };
    for (const p of d.plates) {
      files['STL/' + p.name + '.stl'] = K.plateSTL(p, d.k, d.s.plate);
      files['SVG/' + p.name + '.svg'] = str(K.stencil(p, d.k));
    }
    return all(files);
  }
  function test() {
    const files = Object.fromEntries(
      Object.entries(PLAKA.test).map(([name, data]) => [
        t(name, name.replace('Cerceve', 'Frame').replace('Harf', 'Letter')),
        K.to64(data),
      ]),
    );
    files[t('DENE.txt', 'TEST.txt')] = str(
      t(
        'Bu sabit boyutlu deneme seti A harfi, ince çizgi ve pencere içindir. 0,4 mm nozül ve 0,20 mm katmanla parçaları ayrı ayrı düz bas. T0 çerçeveyi geçici olarak sabitle. T1 ile boya. Kuruduktan sonra T2 ile A harfini tamamla. T1 ve T2 üzerindeki numaralar yukarı bakmalı. Asıl deseni boyamadan önce mürekkebin yayılmadığını kontrol et.',
        'This fixed-size kit tests the letter A, a fine line and a window. Print each part flat and separately with a 0.4 mm nozzle and 0.20 mm layers. Temporarily secure frame T0. Paint with T1. Once dry, complete the A with T2. Keep the numbers on T1 and T2 facing up. Check for ink bleeding before painting the full design.',
      ),
    );
    return all(files);
  }
  return { save, archive, json, title, fileName, sizes, model, test, printable };
})();
