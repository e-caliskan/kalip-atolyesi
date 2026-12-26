'use strict';
(() => {
  const { t } = Dil;
  const K = Kalip,
    C = Cikti,
    $ = (id) => document.getElementById(id),
    all = (q) => [...document.querySelectorAll(q)];
  const paths = {
    folder: 'M3 7V5Q3 4 5 4h5l2 3h8q1 0 1 2v9q0 2-2 2H5q-2 0-2-2ZM3 9h18',
    chev: 'm6 9 6 6 6-6',
    undo: 'M9 5 3 11l6 6M4 11h11a6 6 0 0 1 6 6v2',
    redo: 'm15 5 6 6-6 6m5-6H9a6 6 0 0 0-6 6v2',
    help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 1.5V14m0 3h.01',
    file: 'M14 2H6a2 2 0 0 0-2 2v16q0 2 2 2h12q2 0 2-2V8ZM14 2v6h6M9 13l-2 2 2 2m6-4 2 2-2 2',
    download: 'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
    sliders:
      'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h6m4 0h8M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0m7 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0m-5 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    palette:
      'M12 22a10 10 0 1 1 10-10c0 2-1.5 3-3.5 3H16c-4 0 1 7-4 7ZM7 11a.8.8 0 1 1-1.6 0A.8.8 0 1 1 7 11m3-4a.8.8 0 1 1-1.6 0A.8.8 0 1 1 10 7m5 0a.8.8 0 1 1-1.6 0A.8.8 0 1 1 15 7m3 4a.8.8 0 1 1-1.6 0A.8.8 0 1 1 18 11',
    printer: 'M6 8V3h12v5M6 17H4q-2 0-2-2v-5q0-2 2-2h16q2 0 2 2v5q0 2-2 2h-2M6 14h12v7H6Zm12-3h.1',
    reset: 'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6',
    link: 'M9 8H7a4 4 0 0 0 0 8h2m6 0h2a4 4 0 0 0 0-8h-2M8 12h8',
    fit: 'M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4',
    flask: 'M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
    ruler: 'M3 15 15 3l6 6L9 21Zm3-3 3 3m0-6 2 2m1-5 3 3',
    grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    image:
      'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-5 5 6M10 8a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 1 1 2.8 0',
    layers: 'm2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
    frame: 'M4 7 7 4h13v16H4ZM8 9l1-1h7v8H8Z',
    info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10h.01',
    cube: 'm12 2 9 5v10l-9 5-9-5V7Zm0 20V12M3 7l9 5 9-5',
    minus: 'M5 12h14',
    plus: 'M5 12h14M12 5v14',
    play: 'M7 4v16l13-8Z',
    pause: 'M8 5v14M16 5v14',
    x: 'M5 5l14 14M5 19 19 5',
    check: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7.5 12l3 3 6-6',
    alert: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 7v6m0 4h.1',
    move: 'M2 12h20m-20 0 3-3m-3 3 3 3m17-3-3-3m3 3-3 3M12 2v20m0-20-3 3m3-3 3 3m-3 17-3-3m3 3 3-3',
    save: 'M4 4h12l5 5v11H4ZM8 4v6h8V4M8 20v-6h9v6',
    guide: 'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v15',
  };
  const icon = (n) =>
    '<i data-icon="' +
    n +
    '"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[n] +
    '"/></svg></i>';
  all('i[data-icon]').forEach(
    (el) => (el.innerHTML = icon(el.dataset.icon).replace(/^<i[^>]*>|<\/i>$/g, '')),
  );
  for (const font of K.fonts) $('font').add(new Option(font, font));
  const firstTemplate = 'kapadokya';
  const colorNames = () => K.theme(s).inks.map((k) => t(...k.name));
  const copy = (o) => JSON.parse(JSON.stringify(o)),
    storageKey = 'kalip.proje.v1',
    colorsKey = 'kalip.renkler.v1',
    // Projects saved before templates were selectable.
    oldStorageKey = 'kalip.kapadokya.v1';
  function readFile(str) {
    const item = JSON.parse(str);
    if (item?.version !== 1 || typeof item.theme !== 'string')
      throw Error(t('Dosya Kalıp projesi değil.', 'Invalid Kalıp project file.'));
    const T = Sablonlar.get(item.theme);
    if (!T)
      throw Error(
        t('Bu projenin şablonu kurulu değil: ', 'The template of this project is not installed: ') +
          item.theme.slice(0, 40),
      );
    const q = item.settings;
    if (
      !q ||
      ![q.top, q.bottom].every((t) => typeof t === 'string' && t.length <= 32) ||
      (q.font !== 'Özgün' && !K.fonts.includes(q.font)) ||
      !['eco', 'single'].includes(q.set) ||
      ![0.4, 0.6, 0.8, 1].includes(q.plate) ||
      !Array.isArray(q.colors) ||
      q.colors.length !== T.inks.length ||
      !q.colors.every((v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v))
    )
      throw Error(t('Proje ayarları geçersiz.', 'Invalid project settings.'));
    for (const key of ['width', 'bedX', 'bedY', 'margin'])
      if (!Number.isInteger(q[key]) || q[key] < +$(key).min || q[key] > +$(key).max)
        throw Error(t('Ölçü aralık dışında.', 'Dimension out of range.'));
    // Projects saved before the frame settings had a 1.2 mm frame whose wall scaled with the design.
    const frame = {
      frameHeight: q.frameHeight ?? 1.2,
      frameWall: q.frameWall ?? Math.floor((275 * q.width) / T.width) / 100,
    };
    for (const [key, v] of Object.entries(frame))
      if (!Number.isFinite(v) || v < +$(key).min || v > +$(key).max)
        throw Error(t('Çerçeve ölçüsü aralık dışında.', 'Frame dimension out of range.'));
    for (const key of ['edgeX', 'edgeY']) {
      frame[key] = q[key] ?? null;
      if (frame[key] !== null && !(Number.isFinite(frame[key]) && frame[key] > 0 && frame[key] <= +$(key).max))
        throw Error(t('Plaka kenarı aralık dışında.', 'Stencil edge out of range.'));
    }
    return Object.fromEntries(
      Object.keys(K.defaults(T.id)).map((key) => [key, key === 'theme' ? T.id : (key in frame ? frame[key] : q[key])]),
    );
  }
  let s = K.defaults(firstTemplate),
    d,
    view = 'result',
    selected = -1,
    zoom = 1,
    dx = 0,
    dy = 0,
    angle = -0.18,
    tilt = 0.84,
    ruler = true,
    timer = 0,
    notifyId = 0;
  let undo = [],
    redo = [],
    lastKey = '',
    lastTime = 0;
  try {
    const saved = localStorage.getItem(storageKey) || localStorage.getItem(oldStorageKey);
    if (saved) s = readFile(saved);
  } catch {}
  // Colours chosen for each template, so browsing the gallery does not lose them.
  let palettes = {};
  try {
    const saved = JSON.parse(localStorage.getItem(colorsKey));
    for (const T of Sablonlar.list) {
      const c = saved?.[T.id];
      if (Array.isArray(c) && c.length === T.inks.length && c.every((v) => /^#[0-9a-f]{6}$/i.test(v)))
        palettes[T.id] = c;
    }
  } catch {}
  const colorInput = (name, i) =>
    '<input type="color" data-color="' + i + '" aria-label="' + name + '" title="' + name + '">';
  let labelled = '';
  function paintLabels() {
    labelled = s.theme;
    const names = colorNames(),
      { text } = K.theme(s);
    $('topColor').dataset.color = text.top.ink;
    $('bottomColor').dataset.color = text.bottom.ink;
    $('swatches').innerHTML = names.map(colorInput).join('');
    $('paintTools').innerHTML = names
      .map(
        (n, i) =>
          '<div class="colorRow">' +
          colorInput(n, i) +
          '<span>' +
          n +
          '</span><code id="hex' +
          i +
          '"></code></div>',
      )
      .join('');
  }
  paintLabels();
  function notify(msg) {
    $('toast').textContent = msg;
    $('toast').hidden = false;
    clearTimeout(notifyId);
    notifyId = setTimeout(() => ($('toast').hidden = true), 3900);
  }
  function stop() {
    clearInterval(timer);
    timer = 0;
    $('play').innerHTML = icon('play');
    $('play').title = t('Boyama sırasını oynat', 'Play paint order');
    $('play').setAttribute('aria-label', $('play').title);
  }
  function commit(patch, key = '') {
    const next = { ...s, ...patch };
    if (C.json(s) === C.json(next)) return;
    stop();
    if (!key || key !== lastKey || Date.now() - lastTime > 700) {
      undo.push(copy(s));
      if (undo.length > 70) undo.shift();
    }
    lastTime = Date.now();
    lastKey = key;
    redo = [];
    s = next;
    if (patch.theme || patch.set || patch.top !== undefined || patch.bottom !== undefined || patch.font !== undefined) {
      selected = -1;
      view = 'result';
    }
    render();
  }
  function historyMove(from, to) {
    if (!from.length) return;
    stop();
    to.push(copy(s));
    s = from.pop();
    lastKey = '';
    selected = -1;
    if (view !== 'frame') view = 'result';
    render();
  }
  $('undo').onclick = () => historyMove(undo, redo);
  $('redo').onclick = () => historyMove(redo, undo);
  document.addEventListener('keydown', (e) => {
    if ($('modal').open || ['INPUT', 'SELECT'].includes(e.target.tagName)) return;
    if (e.ctrlKey || e.metaKey) {
      if (e.key.toLowerCase() === 'z') {
        e.preventDefault();
        $(e.shiftKey ? 'redo' : 'undo').click();
      }
      if (e.key.toLowerCase() === 'y') {
        e.preventDefault();
        $('redo').click();
      }
      if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveProject();
      }
    }
  });
  function tab(n) {
    for (const key of ['design', 'colors', 'print']) $(key).hidden = key !== n;
    all('nav button').forEach((el) => {
      el.classList.toggle('active', el.dataset.tab === n);
      el.setAttribute('aria-pressed', el.dataset.tab === n);
    });
    document.querySelector('.settings').scrollTop = 0;
  }
  all('[data-tab]').forEach((el) => (el.onclick = () => tab(el.dataset.tab)));
  all('[data-reset]').forEach(
    (b) =>
      (b.onclick = () => {
        const keys = {
          text: ['top', 'bottom', 'font'],
          size: ['width'],
          colors: ['colors'],
          print: ['plate', 'bedX', 'bedY', 'margin', 'edgeX', 'edgeY', 'frameHeight', 'frameWall'],
        }[b.dataset.reset];
        const base = K.defaults(s.theme);
        commit(Object.fromEntries(keys.map((k) => [k, base[k]])));
      }),
  );
  document.querySelector('.settings').addEventListener('input', ({ target }) => {
    if (!target.matches('[data-color]')) return;
    const colors = s.colors.slice();
    colors[+target.dataset.color] = target.value.toUpperCase();
    commit({ colors }, 'color' + target.dataset.color);
  });
  for (const key of ['top', 'bottom']) $(key).oninput = () => commit({ [key]: $(key).value }, key);
  // The frame height follows the 0.20 mm print layers.
  const grid = { frameHeight: 0.2, frameWall: 0.05, edgeX: 0.1, edgeY: 0.1 };
  // An empty edge stands for the one drawn in the template and is shown with its actual size.
  const shown = (key) => s[key] === null || key.startsWith('edge') ? +d.edge[key === 'edgeX' ? 0 : 1].toFixed(1) : s[key];
  for (const key of ['width', 'bedX', 'bedY', 'margin', 'edgeX', 'edgeY', 'frameHeight', 'frameWall']) {
    const el = $(key),
      unit = grid[key] || 1;
    el.onchange = () => {
      const typed = +(Math.round(+el.value / unit) * unit).toFixed(2),
        n = Math.min(+el.max, Math.max(+el.min, typed));
      if (el.value === '') {
        if (key.startsWith('edge')) commit({ [key]: null }, key);
      } else if (n !== shown(key)) commit({ [key]: n }, key);
      el.value = shown(key);
    };
    // Apply every complete value while typing, so the viewer follows along.
    el.oninput = () => {
      const n = +(Math.round(+el.value / unit) * unit).toFixed(2);
      if (el.value !== '' && +el.value >= +el.min && +el.value <= +el.max) commit({ [key]: n }, key);
    };
    el.onkeydown = (e) => {
      if (e.key === 'Enter') el.blur();
    };
  }
  for (const key of ['edgeX', 'edgeY', 'frameHeight', 'frameWall'])
    $(key).onfocus = () => {
      if (view !== 'frame') setView('frame');
    };
  $('scale').oninput = (e) => commit({ width: +e.target.value }, 'width');
  $('printer').onchange = (e) => {
    const n = +e.target.value;
    if (n) commit({ bedX: n, bedY: n });
    else $('bedX').select();
  };
  $('font').onchange = (e) => commit({ font: e.target.value });
  $('plate').onchange = (e) => commit({ plate: +e.target.value });
  $('fitBed').onclick = () => {
    if (d.maxW < K.limits.min) {
      notify(d.errors.at(-1));
      return;
    }
    commit({ width: d.maxW });
    notify(
      t('Desen genişliği ' + d.maxW + ' mm olarak ayarlandı.', 'Design width set to ' + d.maxW + ' mm.'),
    );
  };
  all('[data-set]').forEach((b) => (b.onclick = () => commit({ set: b.dataset.set })));
  // A number field keeps the text being typed until it loses focus.
  const typing = (key) => $(key).type === 'number' && $(key) === document.activeElement;
  function render() {
    d = K.project(s);
    palettes[s.theme] = s.colors.slice();
    try {
      localStorage.setItem(storageKey, C.json(s));
      localStorage.setItem(colorsKey, JSON.stringify(palettes));
    } catch {}
    if (labelled !== s.theme) paintLabels();
    for (const update of helpNames) update();
    $('projectName').textContent = $('templateName').textContent = C.title(s);
    $('templateThumb').innerHTML = thumb(d.layers);
    $('templateNote').textContent = templateNote(K.theme(s));
    $('undo').disabled = !undo.length;
    $('redo').disabled = !redo.length;
    d.minEdge.forEach((v, i) => ($(['edgeX', 'edgeY'][i]).min = Math.ceil(v * 10 - 1e-6) / 10));
    for (const key of ['top', 'bottom', 'font', 'width', 'bedX', 'bedY', 'margin', 'edgeX', 'edgeY', 'frameHeight', 'frameWall'])
      if ($(key).value !== String(shown(key)) && !typing(key)) $(key).value = shown(key);
    $('printer').value = s.bedX === s.bedY && [220, 256, 300].includes(s.bedX) ? s.bedX : 0;
    $('plate').selectedIndex = [0.4, 0.6, 0.8, 1].indexOf(s.plate);
    $('height').value = K.number(d.art[1]);
    $('scale').value = s.width;
    $('scale').style.setProperty('--value', ((s.width - 160) / 180) * 100 + '%');
    const changed = s.font === 'Özgün' && ['top', 'bottom'].some((key) => !K.original(s, key));
    $('typeNote').hidden = !changed;
    $('typeNote').textContent = t(
      'Özgün yazı çizimden geliyor. Düzenlediğin satır için Nunito kullanıldı.',
      'The original lettering is part of the artwork. Edited lines use Nunito.',
    );
    all('[data-color]').forEach((b) => {
      const c = s.colors[b.dataset.color];
      if (b.value.toUpperCase() !== c.toUpperCase()) b.value = c;
    });
    s.colors.forEach((c, i) => ($('hex' + i).textContent = c));
    const summary = (key, t, help) =>
      '<div class="spec"' + (help ? ' data-help="' + help + '"' : '') + '><span>' + key + '</span><b>' + t + '</b></div>';
    $('spec').innerHTML =
      summary(t('Desen', 'Design'), C.sizes(d.art), 'art') +
      summary(t('Şablon', 'Stencil'), C.sizes(d.size), 'size') +
      summary(t('Çerçeve', 'Frame'), C.sizes(d.frame), 'rim') +
      summary(t('Tahmini PLA', 'Estimated PLA'), K.number(d.mass) + ' g');
    $('status').classList.toggle('alert', !d.fit);
    $('status').innerHTML =
      icon(d.fit ? 'check' : 'alert') +
      '<div>' +
      (d.fit ? t('Tablaya sığıyor', 'Fits on bed') : t('Tablaya sığmıyor', 'Exceeds bed size')) +
      '<span>' +
      ($('printer').value === '220' ? 'K1C · ' : '') +
      s.bedX +
      ' × ' +
      s.bedY +
      ' mm · ' +
      s.margin +
      t(' mm pay', ' mm margin') +
      '</span></div>' +
      icon('chev');
    $('frame').disabled = !d.fit;
    $('warning').textContent = d.errors[0] || d.notes[0] || '';
    $('warning').hidden = !$('warning').textContent;
    $('stepCount').textContent = d.plates.length + t(' şablon', ' stencils');
    all('[data-set]').forEach((b) => {
      b.classList.toggle('on', b.dataset.set === s.set);
      b.setAttribute('aria-pressed', b.dataset.set === s.set);
    });
    $('steps').innerHTML =
      '<button class="step" data-index="-1"><span class="strip all"><svg viewBox="0 0 208 106">' +
      K.art(d.layers) +
      '</svg></span>' +
      t('Tümü', 'All') +
      '</button>' +
      d.plates
        .map(
          (p, i) =>
            '<button class="step" data-index="' +
            i +
            '" title="' +
            p.label +
            '" aria-label="' +
            p.name +
            ' ' +
            p.label +
            '"><span class="strip">' +
            p.steps.map((l) => '<span style="background:' + l.color + '"></span>').join('') +
            '</span>' +
            p.name +
            '</button>',
        )
        .join('');
    draw();
    if (tipFor) showTip(tipFor);
  }
  function setView(name) {
    stop();
    view = name;
    if (['plate', 'model'].includes(name) && selected === -1) selected = 0;
    if (name === 'result') selected = -1;
    home();
    draw();
  }
  all('[data-view]').forEach((b) => (b.onclick = () => setView(b.dataset.view)));
  $('steps').onclick = (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    stop();
    selected = +btn.dataset.index;
    if (selected < 0 && view !== 'frame') view = 'result';
    draw();
  };
  function stepTo(i) {
    selected = i;
    draw();
    const step = $('steps').children[i + 1];
    $('steps').scrollLeft =
      step.offsetLeft - $('steps').offsetLeft - ($('steps').clientWidth - step.clientWidth) / 2;
  }
  $('play').onclick = () => {
    if (timer) {
      stop();
      return;
    }
    view = 'result';
    home();
    timer = setInterval(() => {
      if (selected === d.plates.length - 1) {
        stop();
        stepTo(-1);
      } else stepTo(selected + 1);
    }, 1250);
    $('play').innerHTML = icon('pause');
    $('play').title = t('Duraklat', 'Pause');
    $('play').setAttribute('aria-label', t('Duraklat', 'Pause'));
    stepTo(0);
  };
  const colorCount = (n) => n + t(' renk', n === 1 ? ' color' : ' colors');
  function draw() {
    all('[data-view]').forEach((b) => {
      b.classList.toggle('on', b.dataset.view === view);
      b.setAttribute('aria-pressed', b.dataset.view === view);
    });
    all('.step').forEach((b) => {
      b.classList.toggle('on', +b.dataset.index === selected);
      b.setAttribute('aria-pressed', +b.dataset.index === selected);
    });
    const p = d.plates[selected],
      isArt = view === 'result',
      isFrame = view === 'frame';
    $('info').innerHTML = p
      ? '<b>' +
        p.name +
        ' · ' +
        p.label +
        '</b><span class="bullet">·</span><span>' +
        (isArt ? t('Birikimli görünüm', 'Cumulative view') : colorCount(p.steps.length)) +
        '</span><button class="textBtn" id="one">' +
        icon('download') +
        t(' STL indir', ' Download STL') +
        '</button>'
      : isFrame
        ? '<b>00 · ' +
          t('Çerçeve', 'Frame') +
          '</b><span class="bullet">·</span><span>' +
          C.sizes(d.frame) +
          '</span>' +
          (d.fit
            ? '<button class="textBtn" id="oneFrame">' + icon('download') + t(' STL indir', ' Download STL') + '</button>'
            : '')
      : icon('palette') +
        colorCount(new Set(s.colors).size) +
        '<span class="bullet">·</span>' +
        d.plates.length +
        t(' şablon', ' stencils') +
        '<span class="bullet">·</span>' +
        t('1 çerçeve', '1 frame') +
        '<span class="bullet">·</span>≈ ' +
        Math.round(d.mass) +
        ' g PLA';
    if ($('oneFrame')) $('oneFrame').onclick = () => $('frame').click();
    if (p) $('one').onclick = () => attempt(() => C.save(p.name + '.stl', K.plateSTL(p, d.k, s.plate)));
    $('paper').className = isArt ? '' : { plate: 'stencil', model: 'model', frame: 'framed' }[view];
    if (isArt) {
      const steps = p ? d.plates.slice(0, selected + 1).flatMap((a) => a.steps) : d.layers;
      $('paper').innerHTML =
        '<svg viewBox="0 0 208 106" role="img" aria-label="' +
        t('Renkli kapak tasarımı', 'Full-color lid design') +
        '">' +
        K.art(steps) +
        '</svg>';
    } else if (view === 'plate') {
      $('paper').innerHTML =
        '<svg viewBox="' + [-d.grow[0], -d.grow[1], ...plateSize()].join(' ') + '" role="img" aria-label="' +
        t('Şablon açıklıkları', 'Stencil openings') +
        '">' +
        K.path(K.platePath(p), '#344d53') +
        K.path(p.code, '#a6b9bc') +
        K.art(p.steps) +
        '</svg>';
    } else drawSolid();
    $('hint').innerHTML =
      isFrame
        ? icon('frame') + t('Sürükleyerek döndür · Tekerlekle yakınlaştır', 'Drag to rotate · Scroll to zoom')
        : view === 'model'
        ? icon('cube') +
          t('Sürükleyerek döndür · ', 'Drag to rotate · ') +
          K.number(s.plate) +
          t(' mm kalınlık', ' mm thick')
        : view === 'plate'
          ? icon('layers') + t('Yalnızca renkli açıklıkları boya', 'Paint only the colored openings')
          : icon('move') +
            t('Sürükleyerek taşı · Tekerlekle yakınlaştır', 'Drag to pan · Scroll to zoom');
    $('hint').hidden = !$('warning').hidden;
    const size = isArt ? d.art : d.size;
    $('dimX').textContent = (isArt ? '≈ ' + s.width : K.number(size[0])) + ' mm';
    $('dimY').textContent = K.number(size[1]) + ' mm';
    position();
  }
  const plateSize = () => [208 + 2 * d.grow[0], 106 + 2 * d.grow[1]];
  const solid = () => view === 'model' || view === 'frame';
  // The painted surface under the frame only changes with the design, not while rotating.
  let surface = [];
  function drawSolid() {
    const p = d.plates[selected];
    if (view === 'model') {
      $('paper').innerHTML = Cizim.model(d, p, angle, tilt);
      return;
    }
    if (surface[0] !== d || surface[1] !== selected)
      surface = [d, selected, K.art(p ? d.plates.slice(0, selected + 1).flatMap((a) => a.steps) : d.layers)];
    // Labels keep a readable size on small screens.
    position();
    const size = Math.max(4.1, (10 * 208) / $('scene').clientWidth);
    $('paper').innerHTML = Cizim.frame(d, p, surface[2], angle, tilt, ruler && size);
  }
  const vp = $('viewport');
  function position() {
    const model = solid(),
      [wide, tall] = view === 'plate' ? plateSize() : [208, 106];
    $('scene').style.aspectRatio = wide + '/' + tall;
    const mobile = window.innerWidth <= 650,
      extra = mobile ? 68 : vp.clientWidth < 730 ? 112 : 156;
    const w = Math.min(
      (vp.clientWidth - extra) * 0.99,
      ((vp.clientHeight - (mobile ? 42 : 80)) * wide) / tall,
      1190,
    );
    $('scene').style.width = Math.max(100, w) * (model ? 0.89 : 1) + 'px';
    $('scene').style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + zoom + ')';
    $('pct').textContent = zoom.toLocaleString(Dil.language(), { style: 'percent' });
    for (const id of ['dimX', 'dimY']) $(id).hidden = !ruler || model || zoom > 1.15;
    $('ruler').disabled = view === 'model';
  }
  new ResizeObserver(() => (view === 'frame' ? drawSolid() : position())).observe(vp);
  function home() {
    zoom = 1;
    dx = dy = 0;
    angle = -0.18;
    tilt = 0.84;
    if (solid()) drawSolid();
    position();
  }
  function changeZoom(f) {
    const newZ = Math.max(0.55, Math.min(3.5, zoom * f));
    dx *= newZ / zoom;
    dy *= newZ / zoom;
    zoom = newZ;
    position();
  }
  $('less').onclick = () => changeZoom(1 / 1.15);
  $('more').onclick = () => changeZoom(1.15);
  $('fit').onclick = $('pct').onclick = home;
  $('grid').onclick = () => {
    const on = $('stage').classList.toggle('dotted');
    $('grid').classList.toggle('on', on);
  };
  $('ruler').onclick = () => {
    ruler = !ruler;
    $('ruler').classList.toggle('on', ruler);
    if (view === 'frame') drawSolid();
    position();
  };
  vp.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      changeZoom(Math.exp(-0.0018 * e.deltaY));
    },
    { passive: false },
  );
  let drag = null;
  vp.onpointerdown = (e) => {
    if (!e.isPrimary) return;
    vp.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, dx, dy, angle, tilt];
  };
  vp.onpointermove = (e) => {
    if (!drag || !e.isPrimary) return;
    const [x, y, m, n, a, b] = drag;
    if (solid()) {
      angle = a + (e.clientX - x) * 0.008;
      tilt = Math.min(1.47, Math.max(0.12, b + (e.clientY - y) * 0.01));
      drawSolid();
    } else {
      const bound = (v, m) => Math.max(-m, Math.min(m, v));
      dx = bound(m + e.clientX - x, vp.clientWidth * zoom * 0.43);
      dy = bound(n + e.clientY - y, vp.clientHeight * zoom * 0.43);
      position();
    }
  };
  vp.onlostpointercapture = () => (drag = null);
  vp.ondblclick = home;
  // Setting previews. The mouse opens them over the field, touch and keyboard use the small button.
  let tipFor = null,
    tipDelay = 0,
    muted = null,
    pressed = null;
  const helpNames = [];
  for (const el of all('[data-help]')) {
    const label = el.querySelector('label');
    if (!label) continue;
    const row = document.createElement('div'),
      b = document.createElement('button');
    row.className = 'labelRow';
    b.className = 'helpBtn';
    b.innerHTML = icon('info');
    b.setAttribute('aria-describedby', 'tip');
    label.before(row);
    row.append(label, b);
    helpNames.push(() => b.setAttribute('aria-label', label.textContent + t(' nedir?', ', what is this?')));
  }
  function showTip(el) {
    clearTimeout(tipDelay);
    // The dimension rows are rebuilt on every change.
    if (!el.isConnected) el = document.querySelector('[data-help="' + el.dataset.help + '"]');
    tipFor = el;
    $('tip').innerHTML = Cizim.tip(el.dataset.help, d);
    $('tip').hidden = false;
    const at = el.getBoundingClientRect(),
      box = $('tip').getBoundingClientRect(),
      side = document.querySelector('.settings').getBoundingClientRect().right + 12,
      wide = document.documentElement.clientWidth,
      beside = side + box.width + 12 <= wide,
      clamp = (v, max) => Math.max(12, Math.min(v, max - 12));
    const below = at.bottom + 10 + box.height <= innerHeight - 12 || at.top < box.height + 22;
    $('tip').classList.toggle('beside', beside);
    $('tip').style.left = (beside ? side : clamp(at.left + at.width / 2 - box.width / 2, wide - box.width)) + 'px';
    const top = beside
      ? clamp(at.top + at.height / 2 - box.height / 2, innerHeight - box.height)
      : below
        ? at.bottom + 10
        : at.top - box.height - 10;
    $('tip').style.top = top + 'px';
    $('tip').style.setProperty('--arrow', at.top + at.height / 2 - top + 'px');
  }
  function hideTip() {
    clearTimeout(tipDelay);
    tipFor = null;
    $('tip').hidden = true;
  }
  const helpOf = (e) => e.target.closest?.('[data-help]');
  const settings = document.querySelector('.settings');
  settings.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const el = helpOf(e);
    if (el === muted && el) return;
    muted = null;
    if (el === tipFor && el) return;
    clearTimeout(tipDelay);
    if (!el) hideTip();
    else if (tipFor) showTip(el);
    else tipDelay = setTimeout(showTip, 300, el);
  });
  settings.addEventListener('pointerleave', (e) => {
    muted = null;
    if (e.pointerType !== 'touch') hideTip();
  });
  const follow = () => {
    if (!tipFor) return;
    const at = tipFor.getBoundingClientRect();
    if (at.bottom < 0 || at.top > innerHeight) hideTip();
    else showTip(tipFor);
  };
  settings.addEventListener('scroll', follow);
  addEventListener('scroll', follow);
  addEventListener('resize', follow);
  document.addEventListener('pointerdown', (e) => {
    const el = helpOf(e);
    pressed = tipFor;
    // On touch screens the preview stays open while its own field is edited.
    if (el && el === tipFor && e.pointerType === 'touch') return;
    muted = el;
    hideTip();
  });
  settings.addEventListener('click', (e) => {
    const el = helpOf(e);
    if (!el || !e.target.closest('.helpBtn, .spec')) return;
    if (pressed === el) hideTip();
    else showTip(el);
    pressed = null;
  });
  settings.addEventListener('focusin', (e) => {
    if (e.target.matches('.helpBtn:focus-visible')) showTip(helpOf(e));
  });
  settings.addEventListener('focusout', (e) => {
    const next = e.relatedTarget?.closest('[data-help]');
    if (e.target.matches('.helpBtn') && next !== helpOf(e)) hideTip();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideTip();
  });
  function modal(title, body, wide = false) {
    stop();
    $('modal').classList.toggle('wide', wide);
    $('title').textContent = title;
    $('inside').innerHTML = body;
    if (!$('modal').open) $('modal').showModal();
  }
  const close = () => $('modal').close();
  $('close').onclick = close;
  $('modal').onclick = (e) => {
    if (e.target !== $('modal')) return;
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  };
  function btn(id, ic, label, cls = 'outline') {
    return '<button id="' + id + '" class="btn full ' + cls + '">' + icon(ic) + label + '</button>';
  }
  const thumb = (layers) => '<svg viewBox="0 0 208 106" aria-hidden="true">' + K.art(layers) + '</svg>';
  const templateNote = (T) =>
    colorCount(T.inks.length) + ' · ' + T.eco.length + '–' + T.layers.length + t(' plaka', ' stencils');
  function gallery() {
    // Every card previews the current wording, so the choice is made on the real result.
    const card = (T, i) => {
      const active = T.id === s.theme,
        next = active ? s : K.switchTheme(s, T.id, palettes[T.id]);
      return (
        '<button class="template" data-template="' +
        T.id +
        '" aria-pressed="' +
        active +
        '"><span class="thumb">' +
        thumb(K.project(next).layers) +
        '</span><span class="templateInfo"><b><em>' +
        ('0' + (i + 1)).slice(-2) +
        '</em>' +
        t(...T.name) +
        '</b><small>' +
        templateNote(T) +
        '</small></span>' +
        (active ? icon('check') : '') +
        '</button>'
      );
    };
    modal(
      t('Şablon seç', 'Choose a template'),
      '<p>' +
        t(
          'Yazıların, ölçün ve baskı ayarların korunur. Her şablonun renkleri ayrı saklanır.',
          'Your text, size and print settings are kept. Colors are stored separately for each template.',
        ) +
        '</p><div class="templates">' +
        Sablonlar.list.map(card).join('') +
        '</div>',
      true,
    );
    const active = document.querySelector('.template[aria-pressed="true"]');
    active.focus({ preventScroll: true });
    active.scrollIntoView({ block: 'nearest' });
  }
  $('inside').addEventListener('click', ({ target }) => {
    const id = target.closest('[data-template]')?.dataset.template;
    if (!id) return;
    close();
    if (id === s.theme) return;
    commit(K.switchTheme(s, id, palettes[id]));
    home();
    notify(C.title(s) + t(' şablonu seçildi.', ' template selected.'));
  });
  $('template').onclick = $('allTemplates').onclick = gallery;
  const saveProject = () => C.save(C.fileName(s) + '.json', C.json(s), 'application/json');
  function projectMenu() {
    modal(
      C.title(s),
      btn('changeTemplate', 'grid', t('Şablon değiştir', 'Change template')) +
        btn('saveProject', 'save', t('Projeyi kaydet · JSON', 'Save project · JSON')) +
        btn('openProject', 'folder', t('Proje aç', 'Open project')) +
        btn('vector', 'file', t('Renkli SVG indir', 'Download color SVG')) +
        btn('helpMenu', 'guide', t('Kullanım rehberi', 'User guide')) +
        btn('resetAll', 'reset', t('Başlangıç tasarımına dön', 'Restore original design'), 'plain'),
    );
    $('changeTemplate').onclick = gallery;
    $('saveProject').onclick = () => {
      saveProject();
      close();
    };
    $('openProject').onclick = () => {
      close();
      $('openfile').click();
    };
    $('vector').onclick = () => {
      close();
      $('svg').click();
    };
    $('helpMenu').onclick = help;
    $('resetAll').onclick = () => {
      commit(K.defaults(s.theme));
      tab('design');
      home();
      close();
      notify(
        t(
          'Özgün tasarım yüklendi. Geri alabilirsin.',
          'Original design restored. You can undo this change.',
        ),
      );
    };
  }
  $('projectBtn').onclick = projectMenu;
  $('openfile').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      if (f.size > 30000) throw Error();
      commit(readFile(await f.text()));
      home();
      notify(t('Proje açıldı.', 'Project opened.'));
    } catch (e) {
      notify(
        e instanceof SyntaxError || !e.message
          ? t('Geçerli bir Kalıp proje dosyası seç.', 'Choose a valid Kalıp project file.')
          : e.message,
      );
    } finally {
      e.target.value = '';
    }
  };
  function help() {
    modal(
      t('Kalıp nasıl kullanılır?', 'How to use Kalıp'),
      t(
        '<p>Tasarım sekmesinden bir şablon seç. Şablonu değiştirdiğinde yazıların, ölçün ve baskı ayarların korunur. Her iki yazıyı da istediğin gibi düzenle. İsim ekini ve kesme işaretini üst satıra kendin yaz. Türkçe harfler desteklenir.</p>' +
          '<h3>Önce boyutu kontrol et</h3><p>Genişlik yaklaşık desen boyutudur. Kesin ölçüyü Baskı sekmesinde görebilirsin. Çerçeve daha büyüktür. Baskı sekmesinde tabla ölçüsünü ve kenar payını kontrol et. Çerçevenin yüksekliğini ve duvar genişliğini de buradan ayarla. Bir ayarın üzerine gelince veya yanındaki bilgi simgesine dokununca neresi olduğunu gösteren çizim açılır. Küçük deneme setiyle marker ucunu test et.</p>' +
          '<h3>Setini seç</h3><p><strong>Tek renk</strong> modunda her şablonla bir kalem kullan. <strong>Ekonomik</strong> modda farklı bölgeleri aynı plakada boya. Şeritler boya sırasını, oynat düğmesi birleşen deseni gösterir.</p>' +
          '<h3>Boyamaya başla</h3><p>00 çerçevesini bantla. Numaralar üstte ve kesik köşe sol üstte kalsın. Her şablonu sola ve aşağıya daya. Boya kuruyunca sıradaki plakaya geç. Harflerin eksik yerlerini ikinci geçiş tamamlar.</p>' +
          '<p>Ayarların bu tarayıcıda saklanır. Başka cihazda devam etmek için üstteki şablon adına dokunup projeni kaydet. Dosyalar cihazında üretilir.</p>',
        '<p>Choose a template in the Design tab. Your text, size and print settings are kept when you switch. Edit both lines as you like. Include any apostrophes and suffixes in the top line. All fonts support Turkish letters.</p>' +
          '<h3>Check the size</h3><p>Width is approximate. Open Print for exact dimensions. The frame is larger than the design. Check your bed size and margin. You can also set the frame height and wall width there. Point at a setting or tap its info icon to see a drawing of what it changes. Then try your marker with the test kit.</p>' +
          '<h3>Choose a kit</h3><p>Use one marker per stencil in <strong>Single color</strong> mode. In <strong>Economy</strong> mode, paint different areas of one stencil in different colors. The strips show the order. Press play to preview each step.</p>' +
          '<h3>Start painting</h3><p>Tape down frame 00. Keep the numbers facing up and the clipped corner at the top left. Align each stencil against the left and bottom edges. Let the ink dry between steps. The second pass fills in the remaining parts of the letters.</p>' +
          '<p>Your settings are saved in this browser. To continue on another device, select the template name at the top and save your project. All files are generated locally.</p>',
      ) + btn('trialHelp', 'flask', t('Deneme seti indir · 2,3 g', 'Download test kit · 2.3 g')),
    );
    $('trialHelp').onclick = () => {
      $('trial').click();
      close();
    };
  }
  $('help').onclick = help;
  function attempt(fn, needFit = true) {
    if (needFit ? d.errors.length : !d.validDesign) {
      notify(d.errors[0]);
      return;
    }
    try {
      fn();
    } catch (e) {
      notify(e.message || t('Dosya oluşturulamadı.', 'Unable to create the file.'));
    }
  }
  $('svg').onclick = () =>
    attempt(
      () => C.save(C.fileName(s) + '.svg', C.model(d), 'image/svg+xml;charset=utf-8'),
      false,
    );
  $('frame').onclick = () => C.save(t('00-Cerceve.stl', '00-Frame.stl'), K.frameSTL(d));
  $('trial').onclick = () =>
    C.save(t('Kalip-Deneme.zip', 'Kalip-Test.zip'), C.test(), 'application/zip');
  $('export').onclick = () => {
    const line = (name, info) => '<div class="spec"><span>' + name + '</span><b>' + info + '</b></div>';
    modal(
      t('Baskı setini indir', 'Download print kit'),
      '<svg class="sample" viewBox="0 0 208 106">' +
        K.art(d.layers) +
        '</svg>' +
        line(
          t('Seçili set', 'Selected kit'),
          (s.set === 'eco' ? t('Ekonomik', 'Economy') : t('Tek renk', 'Single color')) +
            ' · ' +
            d.plates.length +
            t(' şablon', ' stencils'),
        ) +
        line(t('Çerçeve', 'Frame'), C.sizes(d.frame)) +
        line(t('Her şablon', 'Each stencil'), C.sizes(d.size) + ' · ' + K.number(s.plate) + ' mm') +
        line(t('PLA tahmini', 'Estimated PLA'), '≈ ' + K.number(d.mass) + ' g') +
        t(
          '<div class="note">ZIP içinde çerçeve, numaralı STL ve SVG dosyaları, proje ayarları ve yazdırılabilir renk rehberi bulunur.</div>',
          '<div class="note">The ZIP includes the frame, numbered STL and SVG files, project settings and a printable painting guide.</div>',
        ) +
        (d.errors.length
          ? '<p id="problem" class="error"></p>' +
            btn('fix', 'sliders', t('Ayarları düzenle', 'Edit settings'), 'primary')
          : btn('build', 'download', t('ZIP indir', 'Download ZIP'), 'primary')) +
        btn(
          'guide',
          'guide',
          t('Boyama rehberi indir · HTML', 'Download painting guide · HTML'),
          'plain',
        ),
    );
    if (d.errors.length) {
      $('problem').textContent = d.errors.join(' ');
      $('fix').onclick = () => {
        close();
        tab(d.fit ? 'design' : 'print');
        if (window.innerWidth <= 900) $('tabs').scrollIntoView({ block: 'center' });
      };
      $('guide').disabled = true;
    } else
      $('build').onclick = () => {
        $('build').disabled = true;
        $('build').textContent = t('Hazırlanıyor…', 'Preparing…');
        setTimeout(() => {
          try {
            const file = C.archive(d);
            C.save(
              C.fileName(s) + '-' + d.plates.length + t('-Sablon.zip', '-Stencils.zip'),
              file,
              'application/zip',
            );
            close();
            notify(
              t(
                'Baskı seti hazır. ZIP dosyasından rehberi açabilirsin.',
                'Print kit ready. Open the guide inside the ZIP file.',
              ),
            );
          } catch (e) {
            close();
            notify(e.message);
          }
        }, 40);
      };
    $('guide').onclick = () =>
      C.save(t('Boyama-Rehberi.html', 'Painting-Guide.html'), C.printable(d), 'text/html;charset=utf-8');
  };
  Dil.bindPage(() => {
    stop();
    $('toast').hidden = true;
    paintLabels();
    render();
  });
  render();
})();
