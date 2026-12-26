# Yeni şablon ekleme

Uygulama şablonları `sablonlar` klasöründeki veri dosyalarından okur. Yeni bir şablon için `motor.js`, `atolye.js` veya `cikti.js` dosyalarını değiştirmek gerekmez.

## Görselden üretme

1. Görseli PNG olarak `araclar/kaynak` klasörüne koy. 8 bit RGB veya RGBA PNG kullan. Klasör git'e eklenmez.
2. `araclar/tarifler` içine şablonun adıyla bir tarif yaz. En kısa örnek `bebek-ayaklari.cjs`, elle düzeltmeli örnek `lale.cjs` dosyasıdır.
3. Şablonu üret:

   ```
   node araclar/sablon-uret.cjs sablon-adi
   ```

   Sonuç `sablonlar/sablon-adi.js` dosyasına yazılır. Bir şablon yaklaşık 11 saniye sürer. Tüm şablonları yeniden üretmek için ad yerine `hepsi` yaz. Üretilen dosyayı elle düzenleme, tarifi değiştirip yeniden üret.
4. `index.html` içinde öteki şablonların yanına bir satır ekle. Satırların sırası seçim ekranındaki sıradır.

   ```html
   <script src="sablonlar/sablon-adi.js"></script>
   ```

5. Denetimi çalıştır ve seçim ekranında sonuca bak:

   ```
   node kontrol.cjs sablon-adi
   ```

### Uygun görsel

Düz renkli, gölgesiz ve geçişsiz bir çizim seç. Renkler ve zemin birbirinden belirgin biçimde ayrılsın. En az 1000 piksel genişlik iyi sonuç verir. Fotoğraf ve sulu boya gibi görseller bu yönteme uymaz. Yatay oran 196 × 96 mm alanı en iyi doldurur. Desen eni 160 mm'nin altında kalırsa şablon kabul edilmez.

### Tarif alanları

Tarifteki bütün koordinatlar pikseldir ve `crop` alanının sol üst köşesinden başlar. Yalnız `fit` milimetredir.

| Alan | Anlamı |
|---|---|
| id | Küçük harf, rakam ve tire. Dosya adıyla aynı olmalı |
| name | `[Türkçe, İngilizce]` |
| image | `araclar/kaynak` içindeki dosya |
| crop | Görselde kullanılacak `[x0, y0, x1, y1]` bölgesi. Yazılmazsa tamamı |
| erase | Zemin sayılacak dikdörtgenler. Sayfa numarası gibi fazlalıklar için |
| background | Zemin rengi |
| inks | Boya kalemleri. `key` tarif içindeki ad, `color` renk, `name` iki dilde görünen ad. Aynı kaleme katılacak yakın renkler `match` listesine yazılır. `passes: 2` rengi her durumda iki plakaya böler |
| text | `top` ve `bottom` satırları. `value` görseldeki yazı, `ink` rengi, `area` yazıyı çevreleyen dikdörtgen, `angle` eğimi. Sağa doğru yükselen yazıda açı eksidir |
| fixes | Elle düzeltme. `area` bir çokgeni, `line` ile `width` bir çizgiyi `ink` rengine boyar. `ink: null` boş bırakır. `only` işlemi yalnız sayılan renklere uygular |
| splits | Birbirine değen iki harfin sınırını içeren dar dikdörtgenler. Üreteç en açık renkli yolu izleyip ayırır |
| cuts | Uzun plastik dilleri olan bir parçayı verilen `x` değerlerinden kesip iki plakaya dağıtır. `at` parçanın içinde bir noktadır |
| fit | Desenin yerleşeceği `[x0, y0, x1, y1]` alanı, mm. Yazılmazsa `[6, 5, 202, 101]` |

Renklerin sırası önemli değildir. Üreteç kalemleri açıktan koyuya sıralar, açık rengi koyunun altına 0,35 mm taşırır, ortası düşecek şekilleri iki geçişe böler ve plakaları ekonomik sette birleştirir.

### Üretecin uyarıları

Ünlemle başlayan satırlara bak.

| Uyarı | Yapılacak |
|---|---|
| birleşik harf olabilir | Satırdaki x aralığında değen harfler için `splits` ekle |
| ada kaldı | Parçanın ortası plakadan düşer. `cuts` ekle veya `fixes` ile ayrıntıyı sadeleştir |
| köprü için kenardan … kırpıldı | İki açıklık birbirine çok yakın. Sonuçta gözle görülür bir boşluk varsa şekilleri `fixes` ile ayır |
| hiç açıklık üretmedi | Rengin bütün parçaları çok küçük. Kalemi çıkar veya rengini `match` ile başka bir kaleme kat |

Her harf kendi satırında görünür. Noktalı harflerde nokta ve gövde ayrı sayılır. Harflerde beklenmeyen bir delik sayısı da çoğunlukla değen harfleri gösterir.

Başlangıç yazısı görseldeki yazıdır. Kullanıcı bir satırı değiştirdiğinde o satır seçilen yazı tipiyle, özgün yazının kapladığı kutunun içine yerleştirilir. Bu nedenle görselde iki satır yazı bulunmalı ve çevresindeki süsler yazıya değmemelidir.

## Veri dosyasını elle hazırlama

Bir vektör çiziminden kendi araçlarınla da dosya hazırlayabilirsin. Uygulamanın beklediği biçim aşağıda. Örnek kısaltılmıştır, tam bir dosya için `sablonlar/bebek-ayaklari.js` dosyasına bak.

```js
Sablonlar.add({
  id: 'sablon-adi',
  name: ['Türkçe ad', 'English name'],
  width: 196, // Desenin plakadaki eni, 160–200 mm
  inks: [{ name: ['Yıldızlar', 'Stars'], color: '#F9B812' }],
  text: {
    // box: [orta x, orta y, en, boy], cap: büyük harf yüksekliği (mm), angle: isteğe bağlı eğim
    top: { value: 'Ece’nin', ink: 0, box: [120, 45, 90, 24], cap: 20 },
    bottom: { value: 'Kutusu', ink: 0, box: [120, 70, 80, 18], cap: 14 },
  },
  // Boyama sırası. rings: [[x, y], …] noktalarından oluşan kapalı konturlar (mm)
  layers: [
    { ink: 0, name: ['Yıldızlar 1', 'Stars 1'], rings: [], text: [{ slot: 'top', pass: 0, rings: [] }] },
  ],
  // Ekonomik set. Her katman numarası bir kez geçer. name isteğe bağlıdır.
  eco: [{ layers: [0] }],
});
```

- Plaka 208 × 106 mm, başlangıç noktası sol üst köşedir. Açıklıklar x 6–202, y 5–101 mm içinde kalmalı ve sol üstteki plaka numarasına değmemelidir.
- Konturların içinde ada olamaz. Ortası dolu kalacak bir şekli iki katmana böl.
- Aynı plakadaki açıklıkların arasında en az 1,2 mm plastik bırak. Denetim 1 mm altını kabul etmez.
- `top` ve `bottom` için `pass: 0` ve `pass: 1` parçalarının ikisi de birer kez bulunmalıdır. Harflerin sol yarısı 0, sağ yarısı 1 geçişindedir.

Eksik veya hatalı alanlar uygulama açılırken tarayıcı konsoluna yazılır. Ölçüler ve köprüler için `node kontrol.cjs sablon-adi` komutunu kullan.
