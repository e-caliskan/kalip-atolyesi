# Kalıp • Kapadokya şablon atölyesi

Kişiselleştirilebilir anı sandığı desenleri ve 3B yazıcıda basılabilen boyama şablonları. Tüm hesaplamalar tarayıcıda çalışır. PHP, veritabanı, paket kurulumu ve internet bağlantısı gerekmez.

## Yerel kullanım

1. ZIP'i klasör yapısını koruyarak aç. `kalip-atolyesi/index.html` dosyasını Chrome veya Edge ile açabilirsin.
2. WAMP kullanıyorsan `kalip-atolyesi` klasörünü mevcut `www` dizinine koy. Projeyi `http://localhost/kalip-atolyesi/` adresinden aç. Aynı isimle bir klasör varsa yeni bir ad seç. Luma klasöründen bağımsızdır.
3. Geliştirmeye devam etmek için bu klasörü editöründe ya da Codex'te proje olarak aç. Arayüzü değiştirdiğinde sayfayı yenile. GitHub'a veya başka bir sunucuya yüklemek gerekmez.

## Dil seçimi

İlk açılışta tarayıcının bildirdiği dil Türkçeyse arayüz Türkçe açılır. Diğer dillerde veya dil bilgisi okunamadığında İngilizce açılır. Üst çubuktaki **TR / EN** menüsünden Türkçe, English veya Otomatik seçebilirsin. Elle seçtiğin dil, depolama izni varsa bu tarayıcıda saklanır. Otomatik seçimi bu tercihi temizler.

Dil değiştirdiğinde tasarım yazıları, seçili stil, renkler, ölçüler ve geri alma geçmişi korunur. Boyama rehberi, deneme seti açıklamaları ve dosya adları seçtiğin dile göre hazırlanır. Proje JSON biçimi iki dilde de aynıdır.

## İlk tasarım

- İki satırı bağımsız düzenle. Ekleri ve kesme işaretini metne dahil et. Örneğin üst satıra “Ece'nin”, alt satıra “İlk Yılım” yaz.
- Özgün çizim seçiliyken değişmemiş satırlar orijinal vektörleri kullanır. Düzenlenen satır Nunito ile üretilir. Her iki satırı eşleştirmek için sekiz yazı tipinden birini seç. Nunito ve Montserrat seçeneklerine Atölye Serif, Atölye Italic, Atölye Bold, DM Sans Bold Italic, JetBrains Mono ve Inter SemiBold eklendi. Türk alfabesi, İngilizce harfler, rakamlar ve yaygın noktalama işaretleri desteklenir. Uzun metinlerde okunurluk için uyarı verilir.
- Renkler sekmesindeki alanlar ortak kalemlerle boyanır. Örneğin üst yazı ile kaya pencereleri aynı renktir. Ekrandaki renklerle kalemlerin kapakta verdiği sonuç farklı olabilir.
- Tasarımda nominal eni seç. Gerçek boyutu ve çerçeve dahil tabla kontrolünü Baskı bölümünden oku. Tablaya sığdır düğmesi 160–340 mm aralığı içinde, seçili kenar payıyla baskı alanına sığan en büyük tam milimetre değerini seçer.
- Tek renk seti 13 plakada 11 kalem, Ekonomik set 4 plakada yine 11 kalem kullanır. Yalnız birini seç. Plakaların sırasını oynat düğmesiyle izle. Bir plakayı tek başına incelemek için Şablon veya 3B görünümünü kullan. Desen görünümü seçilen aşamaya kadarki renkleri gösterir.
- Baskı setini indir ile ZIP oluştur. ZIP'teki Boyama-Rehberi.html dosyasını tarayıcıda aç. İlk sayfayı gerçek ölçekte yazdırmak için belirtilen yatay kağıt boyutunu, %100 ölçeği ve 9 mm kenar payını seç. 50 mm çizgiyi ölç. PDF için yazdırma ekranında PDF olarak kaydet seçeneğini kullan.
- Son ayarlar, depolama izni varsa aynı tarayıcıda saklanır. Kapadokya menüsünden JSON kaydet ve başka cihazda Proje aç ile yükle. ZIP'teki Proje.json da aynı işlevi görür.

## Baskı

Varsayılan profilde tabla 220 × 220 mm, kenar payı her yanda 3 mm. Desen yaklaşık 196 × 93 mm, şablon 208 × 106 mm ve çerçeve 214 × 112 mm. Şablon enini değiştirirsen çerçeveyi de yeni setle birlikte yeniden bas. PLA tahmini model hacmi ve 1,24 g/cm³ yoğunluk üzerinden hesaplanır.

1. Önce Baskı sekmesindeki sabit boyutlu küçük deneme setini bas. A harfinin iki geçişini, marker ucunu ve çerçeve boşluğunu dene. Deneme seti yeni metne veya kalınlığa göre değişmez.
2. STL dosyaları milimetre birimindedir. 0,4 mm nozül, 0,20 mm ilk ve sonraki katmanlar, %100 dolgu ile düz bas. Destek, etek ve kenarlık kapalı olsun. Numaralar yukarı bakar. Her parçayı ayrı bas. Dilimleyicide özellikle ince köprüleri kontrol et.
3. Kesik köşe sol üstte olacak şekilde çerçeveyi bantla. Bir defada yalnız bir plakayı sola ve aşağıya yasla. Mürekkep yüzeyde dağılabiliyorsa önce görünmeyen bir yerde dene. Numaraları ve sağdaki tutma çentiğini boyama. Sonraki plakayı boya kuruyunca yerleştir.

## Kod düzeni

| Dosya | İşlev |
|---|---|
| index.html ve stil.css | İki dilli düzenleyici ve dar ekran yerleşimi |
| dil.js | Otomatik dil algılama, dil tercihi ve arayüz çevirileri |
| assets/kapadokya.js | Kaynak SVG'nin milimetre cinsinden 13 renk konturu, plaka dış sınırı, çerçeve ve deneme modelleri |
| assets/harfler.js ve assets/stiller.js | Sekiz yazı tipinin iki geçişli vektör harf kesitleri |
| motor.js | Metnin alana sığdırılması, ölçü denetimi, renk ve plaka grupları, SVG ve ikili STL üretimi |
| cikti.js | ZIP, renk rehberi, tekil çıktı ve proje kaydı |
| atolye.js | Önizlemeler, yakınlaştırma, sürükleme, geri al ve yerel kayıt |
| lib | Yerel Earcut 2.2.4 ve fflate 0.8.2 dosyaları ve lisansları |

Atölye Serif, Source Serif 4 Regular çizimlerinden üretildi. Atölye Italic ve Atölye Bold için Source Sans 3 Italic ve Bold kullanıldı. Harfler şablon için düzenlenip vektörlere dönüştürüldü. Bilgisayara yazı tipi kurmak gerekmez.

Kullanım için gereken tüm dosyalar bu klasörde. Bağımlılıkların lisansları lib, yazı tiplerinin OFL metinleri assets altında bulunur. İsteğe bağlı olarak `node kontrol.cjs` komutuyla iki setin ve örnek Türkçe yazıların STL bütünlüğünü sınayabilirsin. Uygulamanın kendisi için Node gerekmez.

## Mevcut kapsam

Bu sürüm Kapadokya temasına özeldir. Şablonların renk grupları ve yazı alanları bu tasarıma göre belirlendi. Yazı alanlarının dışında kalan şekiller serbestçe taşınamaz. Herhangi bir fotoğrafı veya başka bir SVG'yi yükleyip otomatik şablon oluşturma özelliği bulunmaz. Yeni temalara geçerken tema verisine yazı alanlarını, geçiş gruplarını ve korunacak süsleri de ekle. Genel görsel içe aktarma için renkleri azaltma, kontur çıkarma, kopuk adaları ve dar plastik bağlantıları kontrol etme işlemleri ayrıca gerekir.

Renkli SVG, baskı rehberi ve STL dosyaları proje ayarlarından tekrar üretilir. Şablon SVG'lerinin koyu bölgesi malzemeyi temsil eder. STL üzerindeki sığ numaralar SVG kesiminde yer almaz. 3B görünüm geometrik önizlemedir. Fiziksel baskı ve boya testi yapılmadı.

İnternete açmadan önce başlangıç yazısının çocuğun adını içerdiğini ve özgün harflerin tema vektörlerinde bulunduğunu dikkate al.
