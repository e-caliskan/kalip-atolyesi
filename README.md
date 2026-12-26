# Kalıp • Şablon atölyesi

Kişiselleştirilebilir 12 anı sandığı deseni ve 3B yazıcıda basılabilen boyama şablonları. Tüm hesaplamalar tarayıcıda çalışır. PHP, veritabanı, paket kurulumu ve internet bağlantısı gerekmez.

## Yerel kullanım

1. ZIP'i klasör yapısını koruyarak aç. `kalip-atolyesi/index.html` dosyasını Chrome veya Edge ile açabilirsin.
2. WAMP kullanıyorsan `kalip-atolyesi` klasörünü mevcut `www` dizinine koy. Projeyi `http://localhost/kalip-atolyesi/` adresinden aç. Aynı isimle bir klasör varsa yeni bir ad seç. Luma klasöründen bağımsızdır.
3. Geliştirmeye devam etmek için bu klasörü editöründe ya da Codex'te proje olarak aç. Arayüzü değiştirdiğinde sayfayı yenile. GitHub'a veya başka bir sunucuya yüklemek gerekmez.

## Dil seçimi

İlk açılışta tarayıcının bildirdiği dil Türkçeyse arayüz Türkçe açılır. Diğer dillerde veya dil bilgisi okunamadığında İngilizce açılır. Üst çubuktaki **TR / EN** menüsünden Türkçe, English veya Otomatik seçebilirsin. Elle seçtiğin dil, depolama izni varsa bu tarayıcıda saklanır. Otomatik seçimi bu tercihi temizler.

Dil değiştirdiğinde tasarım yazıları, seçili stil, renkler, ölçüler ve geri alma geçmişi korunur. Boyama rehberi, deneme seti açıklamaları ve dosya adları seçtiğin dile göre hazırlanır. Proje JSON biçimi iki dilde de aynıdır.

## İlk tasarım

- Tasarım sekmesinin başındaki şablon kartına veya Değiştir düğmesine basıp 12 desenden birini seç. Önizlemeler kendi yazılarınla gösterilir. Şablon değiştirdiğinde yazıların, yazı tipin ve baskı ayarların korunur, desen eni yeni şablona göre ölçeklenir. Her şablonun renkleri ayrı saklanır. Geri al düğmesi önceki şablona döner.
- İki satırı bağımsız düzenle. Ekleri ve kesme işaretini metne dahil et. Örneğin üst satıra “Ece'nin”, alt satıra “İlk Yılım” yaz.
- Özgün çizim seçiliyken değişmemiş satırlar orijinal vektörleri kullanır. Düzenlenen satır Nunito ile üretilir. Her iki satırı eşleştirmek için sekiz yazı tipinden birini seç. Nunito ve Montserrat seçeneklerine Atölye Serif, Atölye Italic, Atölye Bold, DM Sans Bold Italic, JetBrains Mono ve Inter SemiBold eklendi. Türk alfabesi, İngilizce harfler, rakamlar ve yaygın noktalama işaretleri desteklenir. Uzun metinlerde okunurluk için uyarı verilir.
- Renkler sekmesindeki alanlar ortak kalemlerle boyanır. Örneğin Kapadokya şablonunda üst yazı ile kaya pencereleri aynı renktir. Ekrandaki renklerle kalemlerin kapakta verdiği sonuç farklı olabilir.
- Tasarımda nominal eni seç. Gerçek boyutu ve çerçeve dahil tabla kontrolünü Baskı bölümünden oku. Tablaya sığdır düğmesi 160–340 mm aralığı içinde, seçili kenar payıyla baskı alanına sığan en büyük tam milimetre değerini seçer.
- Tek renk setinde her plaka tek kalemle boyanır. Ekonomik set aynı kalemleri daha az plakada toplar. Kapadokya için bu sayılar 13 ve 4 plakadır, öteki şablonların sayıları seçim ekranında yazar. Setlerden yalnız birini seç. Plakaların sırasını oynat düğmesiyle izle. Bir plakayı tek başına incelemek için Şablon veya 3B görünümünü, çerçeveyle birlikte görmek için Çerçeve görünümünü kullan. Desen görünümü seçilen aşamaya kadarki renkleri gösterir.
- Baskı setini indir ile ZIP oluştur. ZIP'teki Boyama-Rehberi.html dosyasını tarayıcıda aç. İlk sayfayı gerçek ölçekte yazdırmak için belirtilen yatay kağıt boyutunu, %100 ölçeği ve 9 mm kenar payını seç. 50 mm çizgiyi ölç. PDF için yazdırma ekranında PDF olarak kaydet seçeneğini kullan.
- Son ayarlar, depolama izni varsa aynı tarayıcıda saklanır. Üst çubukta şablonun adını taşıyan menüden JSON kaydet ve başka cihazda Proje aç ile yükle. ZIP'teki Proje.json da aynı işlevi görür.

## Baskı

Varsayılan profilde tabla 220 × 220 mm, kenar payı her yanda 3 mm. Desenin eni şablona göre 182–196 mm, şablon 208 × 106 mm ve çerçeve 214 × 112 × 1,2 mm. Şablon enini değiştirirsen çerçeveyi de yeni setle birlikte yeniden bas.

Plaka kenarı, desenin çevresinde kalan boş plastiktir. Baskı sekmesinden sağ-sol ve üst-alt kenarı ayrı ayarla, en fazla 40 mm. Alt sınır şablona göre değişir, desenin kenara, tutma çentiğine ve plaka numarasına yaklaşmasını önler. Standart kenar desen eniyle ölçeklenir, senin yazdığın değer sabit kalır. Alanı boşaltırsan standart kenara döner. Kenarı değiştirince plakaları ve çerçeveyi birlikte yeniden bas.

Baskı sekmesindeki Çerçeve bölümünden yüksekliği 1–10 mm, duvar genişliğini 1,5–20 mm arasında ayarla. Yükseklik 0,2 mm'lik katmanlara yuvarlanır. Duvar dışa doğru genişler ve desen enini değiştirdiğinde aynı genişlikte kalır. Çerçeve tabladan taşarsa uygulama uygun desen enini ve duvar genişliğini yazar.

Baskı sekmesinde bir ayarın üzerine gelince neresi olduğunu gösteren ölçülü bir çizim açılır. Dokunmatik ekranda ayarın yanındaki bilgi simgesine dokun. Sağdaki Çerçeve görünümü, çerçeveyi yazdığın değerlerle anında çizer. Boyama sırasından bir plaka seçersen çerçevenin içine yerleşmiş halini görürsün.

PLA tahmini model hacmi ve 1,24 g/cm³ yoğunluk üzerinden hesaplanır.

1. Önce Baskı sekmesindeki sabit boyutlu küçük deneme setini bas. A harfinin iki geçişini, marker ucunu ve çerçeve boşluğunu dene. Deneme seti yeni metne, kalınlığa veya çerçeve ayarlarına göre değişmez.
2. STL dosyaları milimetre birimindedir. 0,4 mm nozül, 0,20 mm ilk ve sonraki katmanlar, %100 dolgu ile düz bas. Destek, etek ve kenarlık kapalı olsun. Numaralar yukarı bakar. Her parçayı ayrı bas. Dilimleyicide özellikle ince köprüleri kontrol et.
3. Kesik köşe sol üstte olacak şekilde çerçeveyi bantla. Bir defada yalnız bir plakayı sola ve aşağıya yasla. Mürekkep yüzeyde dağılabiliyorsa önce görünmeyen bir yerde dene. Numaraları ve sağdaki tutma çentiğini boyama. Sonraki plakayı boya kuruyunca yerleştir.

## Kod düzeni

| Dosya | İşlev |
|---|---|
| index.html ve stil.css | İki dilli düzenleyici ve dar ekran yerleşimi |
| dil.js | Otomatik dil algılama, dil tercihi ve arayüz çevirileri |
| sablonlar.js | Şablon kaydı ve biçim denetimi |
| sablonlar | Her şablon için renkler, yazı alanları, milimetre cinsinden konturlar ve plaka grupları |
| assets/plaka.js | Bütün şablonların ortak plaka dış sınırı, çerçeve boşluğu ve deneme modelleri |
| assets/harfler.js ve assets/stiller.js | Sekiz yazı tipinin iki geçişli vektör harf kesitleri |
| motor.js | Metnin alana sığdırılması, ölçü denetimi, renk ve plaka grupları, çerçeve, SVG ve ikili STL üretimi |
| cizim.js | Ayarların açıklama çizimleri, plaka ve çerçevenin üç boyutlu görünümü |
| cikti.js | ZIP, renk rehberi, tekil çıktı ve proje kaydı |
| atolye.js | Önizlemeler, yakınlaştırma, sürükleme, geri al ve yerel kayıt |
| araclar | Görselden şablon üreten Node aracı, tarifler ve [şablon ekleme kılavuzu](araclar/OKU.md) |
| lib | Yerel Earcut 2.2.4 ve fflate 0.8.2 dosyaları ve lisansları |

Atölye Serif, Source Serif 4 Regular çizimlerinden üretildi. Atölye Italic ve Atölye Bold için Source Sans 3 Italic ve Bold kullanıldı. Harfler şablon için düzenlenip vektörlere dönüştürüldü. Bilgisayara yazı tipi kurmak gerekmez.

Kullanım için gereken tüm dosyalar bu klasörde. Bağımlılıkların lisansları lib, yazı tiplerinin OFL metinleri assets altında bulunur. İsteğe bağlı olarak `node kontrol.cjs` komutuyla bütün şablonların köprülerini, kenar paylarını, iki setin ve örnek Türkçe yazıların STL bütünlüğünü sınayabilirsin. Tek şablon için `node kontrol.cjs lale` gibi adını ekle. Uygulamanın kendisi için Node gerekmez.

## Mevcut kapsam

Uygulamada 12 hazır şablon var. Renk grupları ve yazı alanları her tasarım için ayrı belirlendi. Yazı alanlarının dışında kalan şekiller serbestçe taşınamaz.

Yeni şablon eklemek için düz renkli bir PNG ve kısa bir tarif dosyası yeterli. `araclar/sablon-uret.cjs` renkleri ayırır, konturları çıkarır, kopuk adaları ve dar plastik bağlantıları düzeltir. Adımlar [araclar/OKU.md](araclar/OKU.md) dosyasında. Bu işlem geliştirici tarafında yapılır, arayüzden görsel yükleyip şablon oluşturma özelliği bulunmaz.

Önceki sürümde kaydedilen Kapadokya projeleri ve JSON dosyaları açılmaya devam eder.

Renkli SVG, baskı rehberi ve STL dosyaları proje ayarlarından tekrar üretilir. Şablon SVG'lerinin koyu bölgesi malzemeyi temsil eder. STL üzerindeki sığ numaralar SVG kesiminde yer almaz. 3B görünüm geometrik önizlemedir. Fiziksel baskı ve boya testi yapılmadı.

İnternete açmadan önce başlangıç yazısının çocuğun adını içerdiğini ve özgün harflerin şablon vektörlerinde bulunduğunu dikkate al.
