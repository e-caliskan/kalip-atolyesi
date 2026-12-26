# Kalıp • Şablon Atölyesi / Stencil Studio

**[Türkçe](#türkçe)** · **[English](#english)**

### ▶ [e-caliskan.github.io/kalip-atolyesi](https://e-caliskan.github.io/kalip-atolyesi/)

Kişiselleştirilebilir 12 anı sandığı deseni ve 3B yazıcıda basılabilen boyama şablonları.<br>
*12 customizable keepsake box designs and 3D-printable painting stencils.*

---

## Türkçe

Bir desen seç, yazılarını ve renklerini değiştir, baskı setini ZIP olarak indir. Tüm hesaplamalar tarayıcıda çalışır. Kurulum, hesap, PHP veya veritabanı gerekmez.

**Uygulamayı aç: <https://e-caliskan.github.io/kalip-atolyesi/>**

### Özellikler

- 12 hazır desen, iki satır düzenlenebilir yazı ve sekiz yazı tipi
- Tek renk ve ekonomik plaka setleri, oynatılabilen boyama sırası
- Desen, Şablon, 3B ve Çerçeve görünümleri
- Ayarlanabilir desen eni, plaka kenarı, şablon kalınlığı ve çerçeve
- STL dosyaları, boyama rehberi ve proje kaydı içeren ZIP çıktısı, ayrıca SVG
- Türkçe ve İngilizce arayüz

### Şablonlar

| Şablon | Renk | Tek renk seti | Ekonomik set |
|---|---:|---:|---:|
| Uykucu Ayı | 9 | 12 plaka | 7 plaka |
| Kapadokya | 11 | 13 plaka | 4 plaka |
| Gökkuşağı | 9 | 11 plaka | 4 plaka |
| Yelkenli | 8 | 10 plaka | 4 plaka |
| Uçak | 5 | 7 plaka | 5 plaka |
| Roket | 6 | 8 plaka | 5 plaka |
| Uyuyan Tilki | 10 | 14 plaka | 5 plaka |
| Sevgi Dolu Filler | 11 | 13 plaka | 4 plaka |
| Taçlı Aslan | 7 | 11 plaka | 5 plaka |
| Sallanan At | 7 | 9 plaka | 4 plaka |
| Bebek Ayakları | 4 | 5 plaka | 3 plaka |
| Lale ve Güvercin | 7 | 11 plaka | 4 plaka |

### İlk tasarım

1. **Şablonu seç.** Tasarım sekmesindeki şablon kartına veya Değiştir düğmesine bas. Şablon değiştirdiğinde yazıların, yazı tipin ve baskı ayarların korunur, desen eni yeni şablona göre ölçeklenir. Her şablonun renkleri ayrı saklanır.
2. **Yazıları düzenle.** Ekleri ve kesme işaretini metne dahil et. Örneğin üst satıra “Ece'nin”, alt satıra “İlk Yılım” yaz. Özgün çizim seçiliyken değişmemiş satırlar orijinal vektörleri kullanır, düzenlenen satır Nunito ile üretilir. İki satırı eşleştirmek için yazı tiplerinden birini seç. Uzun metinlerde okunurluk uyarısı çıkar.
3. **Renkleri belirle.** Aynı kalemle boyanan alanlar birlikte değişir. Ekrandaki renklerle kalemlerin kapakta verdiği sonuç farklı olabilir.
4. **Ölçüyü ayarla.** Gerçek boyutu ve çerçeve dahil tabla kontrolünü Baskı sekmesinden oku. Tablaya sığdır düğmesi, 160–340 mm aralığında baskı alanına sığan en büyük tam milimetre değerini seçer.
5. **Plaka setini seç.** Tek renk setinde her plaka tek kalemle boyanır. Ekonomik set aynı kalemleri daha az plakada toplar. Setlerden yalnız birini kullan.
6. **Baskı setini indir.** ZIP'teki `Boyama-Rehberi.html` dosyasını tarayıcıda aç. İlk sayfayı gerçek ölçekte yazdırmak için belirtilen yatay kağıt boyutunu, %100 ölçeği ve 9 mm kenar payını seç, sonra 50 mm çizgiyi ölç.

Son ayarlar, depolama izni varsa aynı tarayıcıda saklanır. Tasarımı başka cihaza taşımak için üst çubukta şablonun adını taşıyan menüden **Projeyi kaydet · JSON** ve **Proje aç** seçeneklerini kullan. ZIP'teki `Proje.json` da aynı işlevi görür. Önceki sürümde kaydedilen Kapadokya projeleri açılmaya devam eder.

### Baskı

Varsayılan profilde tabla 220 × 220 mm, kenar payı her yanda 3 mm. Desenin eni şablona göre 182–196 mm, şablon 208 × 106 mm ve çerçeve 214 × 112 × 1,2 mm.

| Ayar | Değer |
|---|---|
| Nozül | 0,4 mm |
| Katman yüksekliği | 0,20 mm, ilk katman dahil |
| Dolgu | %100 |
| Destek, etek ve kenarlık | Kapalı |
| Yerleşim | Düz, numaralar yukarı bakar, her parça ayrı basılır |

1. Önce Baskı sekmesindeki sabit boyutlu deneme setini bas. A harfinin iki geçişini, marker ucunu ve çerçeve boşluğunu dene. Deneme seti kendi ayarlarına göre değişmez.
2. STL dosyalarını milimetre biriminde aç. Dilimleyicide özellikle ince köprüleri kontrol et.
3. Kesik köşe sol üstte olacak şekilde çerçeveyi bantla. Bir defada yalnız bir plakayı sola ve aşağıya yasla.
4. Mürekkep yüzeyde dağılabiliyorsa önce görünmeyen bir yerde dene. Numaraları ve sağdaki tutma çentiğini boyama. Sonraki plakayı boya kuruyunca yerleştir.

**Plaka kenarı**, desenin çevresinde kalan boş plastiktir. Sağ-sol ve üst-alt kenar ayrı ayarlanır, en fazla 40 mm olur. Alt sınır şablona göre değişir. Alanı boşaltırsan standart kenara döner.

**Çerçeve** yüksekliği 1–10 mm, duvar genişliği 1,5–20 mm arasındadır. Yükseklik 0,2 mm'lik katmanlara yuvarlanır, duvar dışa doğru genişler.

> [!IMPORTANT]
> Desen enini veya plaka kenarını değiştirirsen plakaları ve çerçeveyi birlikte yeniden bas.

> [!NOTE]
> 3B görünüm geometrik önizlemedir. Fiziksel baskı ve boya testi yapılmadı. PLA tahmini, model hacmi ve 1,24 g/cm³ yoğunluk üzerinden hesaplanır.

### Dil seçimi

Tarayıcının dili Türkçeyse arayüz Türkçe, diğer durumlarda İngilizce açılır. Üst çubuktaki **TR / EN** menüsünden dili değiştirebilirsin. Dil değişince tasarımın korunur. Boyama rehberi ve dosya adları seçtiğin dile göre hazırlanır.

### Yerel kullanım

```sh
git clone https://github.com/e-caliskan/kalip-atolyesi.git
```

`index.html` dosyasını Chrome veya Edge ile aç. Derleme, paket kurulumu veya internet bağlantısı gerekmez. İstersen klasörü WAMP gibi bir yerel sunucunun `www` dizinine koyup `http://localhost/kalip-atolyesi/` adresinden açabilirsin.

### Geliştirme

| Dosya | İşlev |
|---|---|
| `index.html`, `stil.css` | İki dilli düzenleyici ve dar ekran yerleşimi |
| `dil.js` | Dil algılama, dil tercihi ve arayüz çevirileri |
| `sablonlar.js` | Şablon kaydı ve biçim denetimi |
| `sablonlar/` | Her şablonun renkleri, yazı alanları, konturları ve plaka grupları |
| `assets/plaka.js` | Ortak plaka dış sınırı, çerçeve boşluğu ve deneme modelleri |
| `assets/harfler.js`, `assets/stiller.js` | Sekiz yazı tipinin iki geçişli vektör harf kesitleri |
| `motor.js` | Metin sığdırma, ölçü denetimi, plaka grupları, çerçeve, SVG ve ikili STL üretimi |
| `cizim.js` | Ayar çizimleri, plaka ve çerçevenin üç boyutlu görünümü |
| `cikti.js` | ZIP, boyama rehberi, tekil çıktı ve proje kaydı |
| `atolye.js` | Önizlemeler, yakınlaştırma, sürükleme, geri al ve yerel kayıt |
| `araclar/` | Görselden şablon üreten Node aracı ve tarifler |
| `lib/` | Earcut 2.2.4 ve fflate 0.8.2 |

Bütün şablonların köprülerini, kenar paylarını ve STL bütünlüğünü sınamak için Node ile:

```sh
node kontrol.cjs
node kontrol.cjs lale
```

İkinci komut yalnız adı verilen şablonu sınar. Uygulamanın kendisi için Node gerekmez.

**Yeni şablon eklemek** için düz renkli bir PNG ve kısa bir tarif dosyası yeterli. Adımlar [araclar/OKU.md](araclar/OKU.md) dosyasında. Arayüzden görsel yükleyip şablon oluşturma özelliği yoktur ve yazı alanlarının dışındaki şekiller serbestçe taşınamaz.

### Üçüncü taraf lisansları

Kitaplıkların lisansları [`lib`](lib), yazı tiplerinin OFL metinleri [`assets`](assets) klasöründedir. Atölye Serif, Source Serif 4 Regular çizimlerinden, Atölye Italic ve Atölye Bold ise Source Sans 3 Italic ve Bold çizimlerinden üretildi.

[↑ Başa dön](#kalıp--şablon-atölyesi--stencil-studio)

---

## English

Pick a design, change the text and colors, and download the print kit as a ZIP. All calculations run in your browser. There is nothing to install, and no account, PHP or database is needed.

**Open the app: <https://e-caliskan.github.io/kalip-atolyesi/>**

### Features

- 12 ready-made designs, two editable lines of text and eight fonts
- Single color and economy stencil sets, with a playable paint order
- Design, Stencil, 3D and Frame views
- Adjustable design width, stencil edge, stencil thickness and frame
- ZIP export with STL files, a painting guide and the project file, plus SVG export
- Turkish and English interface

### Templates

| Template | Colors | Single color set | Economy set |
|---|---:|---:|---:|
| Sleepy Bear | 9 | 12 stencils | 7 stencils |
| Cappadocia | 11 | 13 stencils | 4 stencils |
| Rainbow | 9 | 11 stencils | 4 stencils |
| Sailboat | 8 | 10 stencils | 4 stencils |
| Airplane | 5 | 7 stencils | 5 stencils |
| Rocket | 6 | 8 stencils | 5 stencils |
| Sleeping Fox | 10 | 14 stencils | 5 stencils |
| Loving Elephants | 11 | 13 stencils | 4 stencils |
| Crowned Lion | 7 | 11 stencils | 5 stencils |
| Rocking Horse | 7 | 9 stencils | 4 stencils |
| Baby Feet | 4 | 5 stencils | 3 stencils |
| Tulips and Doves | 7 | 11 stencils | 4 stencils |

### Your first design

1. **Choose a template.** Click the template card or the Change button in the Design tab. Your text, font and print settings are kept when you switch, and the design width is scaled to the new template. Each template remembers its own colors.
2. **Edit the text.** The two lines are independent. With Original artwork selected, unchanged lines use the original vectors and edited lines are drawn in Nunito. Pick one of the fonts to make both lines match. The Turkish alphabet, English letters, digits and common punctuation are supported. Long text triggers a readability warning.
3. **Set the colors.** Areas painted with the same marker change together. Markers may look different on the box lid than on screen.
4. **Set the size.** The Print tab shows the actual dimensions and checks that everything, including the frame, fits the bed. Fit to bed picks the largest whole-millimeter width between 160 and 340 mm that fits the printable area.
5. **Choose a stencil set.** In the single color set, each stencil is painted with one marker. The economy set uses the same markers on fewer stencils. Use only one of the two sets.
6. **Download the print kit.** Open `Painting-Guide.html` from the ZIP in your browser. To print the first page at actual size, select the landscape paper size it specifies, 100% scale and 9 mm margins, then measure the 50 mm line.

If storage is allowed, your latest settings are kept in the same browser. To move a design to another device, use **Save project · JSON** and **Open project** in the top bar menu that shows the template name. `Project.json` in the ZIP works the same way. Cappadocia projects saved in the earlier version still open.

### Printing

The default profile is a 220 × 220 mm bed with a 3 mm margin on each side. Designs are 182–196 mm wide depending on the template, stencils are 208 × 106 mm and the frame is 214 × 112 × 1.2 mm.

| Setting | Value |
|---|---|
| Nozzle | 0.4 mm |
| Layer height | 0.20 mm, including the first layer |
| Infill | 100% |
| Supports, skirt and brim | Off |
| Placement | Flat, numbers facing up, each part printed separately |

1. Print the small fixed-size test kit from the Print tab first. Use it to try the two passes of the letter A, your marker tip and the frame clearance. The test kit does not change with your settings.
2. Open the STL files in millimeters. Check the thin bridges carefully in your slicer.
3. Tape the frame down with the cut corner at the top left. Place one stencil at a time, pushed to the left and down.
4. If the ink might bleed on your surface, test it on a hidden spot first. Do not paint the numbers or the grip notch on the right. Let the paint dry before placing the next stencil.

The **stencil edge** is the blank plastic around the design. Left/right and top/bottom are set separately, up to 40 mm. The minimum depends on the template. Clear a field to return to the standard edge.

The **frame** can be 1–10 mm high with walls 1.5–20 mm wide. The height is rounded to 0.2 mm layers, and the wall grows outward.

> [!IMPORTANT]
> If you change the design width or the stencil edge, print the stencils and the frame again as a set.

> [!NOTE]
> The 3D view is a geometric preview. No physical print or paint tests have been done. The PLA estimate is based on model volume and a density of 1.24 g/cm³.

### Language

The interface opens in Turkish if your browser is set to Turkish, and in English otherwise. You can switch from the **TR / EN** menu in the top bar without losing your design. The painting guide and file names follow the selected language.

### Running locally

```sh
git clone https://github.com/e-caliskan/kalip-atolyesi.git
```

Open `index.html` in Chrome or Edge. No build step, package installation or internet connection is needed. You can also serve the folder from any local web server.

### Development

| File | Purpose |
|---|---|
| `index.html`, `stil.css` | Bilingual editor and narrow-screen layout |
| `dil.js` | Language detection, preference and interface translations |
| `sablonlar.js` | Template registry and format checks |
| `sablonlar/` | Colors, text areas, outlines and stencil groups for each template |
| `assets/plaka.js` | Shared stencil outline, frame clearance and test models |
| `assets/harfler.js`, `assets/stiller.js` | Two-pass vector letter outlines for the eight fonts |
| `motor.js` | Text fitting, dimension checks, stencil groups, frame, SVG and binary STL generation |
| `cizim.js` | Setting illustrations and the 3D view of stencils and frame |
| `cikti.js` | ZIP, painting guide, single-file exports and project files |
| `atolye.js` | Previews, zoom, panning, undo and local storage |
| `araclar/` | Node tool that builds templates from images, with its recipes |
| `lib/` | Earcut 2.2.4 and fflate 0.8.2 |

To check the bridges, margins and STL integrity of every template with Node:

```sh
node kontrol.cjs
node kontrol.cjs lale
```

The second command checks only the named template. The app itself does not need Node.

**To add a template**, you need a flat-color PNG and a short recipe file. The steps are in [araclar/OKU.md](araclar/OKU.md) (in Turkish). Templates cannot be created by uploading an image in the app, and shapes outside the text areas cannot be moved freely.

### Third-party licenses

Library licenses are in [`lib`](lib), and the OFL texts for the fonts are in [`assets`](assets). Atölye Serif is derived from Source Serif 4 Regular; Atölye Italic and Atölye Bold are derived from Source Sans 3 Italic and Bold.

[↑ Back to top](#kalıp--şablon-atölyesi--stencil-studio)
