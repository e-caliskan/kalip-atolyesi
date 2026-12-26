'use strict';
// Şablon kaydı. sablonlar klasöründeki her dosya kendini Sablonlar.add ile ekler.
// index.html içindeki script sırası, seçim ekranındaki sıradır. Biçim: araclar/OKU.md
const Sablonlar = (() => {
  const list = [],
    slots = ['top', 'bottom'];
  function check(T) {
    const need = (ok, what) => {
      if (!ok) throw Error('Şablon ' + (T.id || '?') + ': ' + what);
    };
    const pair = (n) => Array.isArray(n) && n.length === 2 && n.every((v) => typeof v === 'string' && v);
    need(/^[a-z0-9-]+$/.test(T.id || ''), 'id küçük harf, rakam ve tireden oluşmalı');
    need(!get(T.id), 'bu id zaten kayıtlı');
    need(pair(T.name), 'name [Türkçe, İngilizce] olmalı');
    need(T.width >= 160 && T.width <= 200, 'width 160–200 mm arasında olmalı');
    need(
      T.inks.every((k) => pair(k.name) && /^#[0-9a-f]{6}$/i.test(k.color)),
      'inks içinde ad veya renk hatalı',
    );
    for (const slot of slots) {
      const q = T.text[slot];
      need(q && q.value && T.inks[q.ink] && q.box.length === 4 && q.cap > 0, slot + ' yazı alanı eksik');
      const passes = T.layers.flatMap((l) => (l.text || []).filter((p) => p.slot === slot).map((p) => p.pass));
      need(passes.sort().join() === '0,1', slot + ' yazısı iki geçişte birer kez bulunmalı');
    }
    need(
      T.layers.every((l) => T.inks[l.ink] && pair(l.name) && (l.rings.length || l.text)),
      'layers içinde renk, ad veya kontur eksik',
    );
    need(
      T.eco
        .flatMap((g) => g.layers)
        .sort((a, b) => a - b)
        .join() === T.layers.map((_, i) => i).join(),
      'eco her katmanı bir kez içermeli',
    );
  }
  const get = (id) => list.find((T) => T.id === id);
  function add(T) {
    check(T);
    list.push(T);
  }
  return { add, get, list };
})();
