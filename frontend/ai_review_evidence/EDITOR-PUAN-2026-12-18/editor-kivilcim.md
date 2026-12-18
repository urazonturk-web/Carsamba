# Byzantion — Kıvılcım’ın bağımsız editör raporu

**18 Aralık 2026 · Genel puan 7,9/10 · Önceki puan 7,4/10.** Yedi başlık eşit ağırlıklı. Güncel kodu, mağaza görsellerini, simülatör kayıtlarını ve ses ölçümlerini inceledim. Gerçek iPhone’da oynamadım. [İlk tur](../EDITOR-PUAN-2026-12-16/editor-kivilcim.md)

## Oynanış — 8,5/10 · Önceki 8/10

- **Güzel olan.** İlk tek kule tam isabeti artık yazıyla anlaşılıyor. Tam kıvam puanı inişte geliyor. İksir rengi parmak kalkınca sabitleniyor. Yeniden çalıştırdığım iksir testi 11.144 durumda geçti. [Tam isabet kodu](../../app/index.tsx#L2785) · [İniş puanı](../../app/index.tsx#L2625) · [İksir rengi](../../app/index.tsx#L3983) · [İksir testi](../IKSIR-KIVILCIM-2026-12-11/test_iksir_etki.cjs)
- **Olmamış olan.** İlk üç durağın geniş ve yakın kuleleri, dördüncü durakta normal ölçülere dönüyor. Geçişin yeni oyuncuya sert gelip gelmediği **doğrulanmadı**. İlk kez oynayan beş kişide ilk düşülen kuleyi kaydet. Dokunma hissi, günlük hedef, sıralama ve canlı yarış iPhone’da **doğrulanmadı**. [Kule ayarları](../../src/game/config.ts#L296) · [Günlük oyun](../../app/index.tsx#L3173) · [Canlı yarış](../../app/index.tsx#L3506)
- Yeniden çalıştırdığım simülasyonda tam isabet penceresi, iniş penceresinin genelde %30’u, dar kulelerde %44’ü. Gerçek oyuncu oranı **doğrulanmadı**. Fizik, kamera, kule üretimi, skor ve zorluk ayarı kullanıcı onayı ister. [1.200 inişlik ölçüm](../TAM-ISABET-OLCUM-2026-12-18/cikti.txt)

## Görsel — 8,5/10 · Önceki 8,5/10

- **Güzel olan.** Boğaz fonunun önünde kiremitli çatılar kolay seçiliyor. Kar ve sonbahar aynı şehri farklı gösteriyor. Yeni Üsküdar kartında Amca’nın elindeki simit, kartın yazısıyla uyumlu. [Kar](../TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/05-mevsim.png) · [Sonbahar](../TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/05b-mevsim-sonbahar.png) · [Üsküdar karşılaştırması](../KART-USKUDAR-2026-12-18/karsilastir.jpg)
- **Olmamış olan.** Kalın kenarlı, düz dolgulu yıldırım bulutu güncel klipte de manzaranın üstünde ayrı duruyor. İlk turdaki sorun sürüyor. Kenarı incelt, dolguya hafif ton farkı ver. [Güncel klip, 3–6. saniye](../VIDEO-DENEME-2026-12-18/cikti/mafya-polis-yazisiz.mp4)

## Mizah — 8/10 · Önceki 8/10

- **Güzel olan.** Ekrana yapışan para ve ardından gelen polis, düşüşü küçük bir sahneye çeviriyor. Cadı’nın mavi ekranı da hemen anlaşılabiliyor. Lakaplar kısalmış ve karaktere göre değişiyor. Gaz tepkisi kodda Amca’ya ayrılmış. [Mafya klibi, 11–14. saniye](../VIDEO-DENEME-2026-12-18/cikti/mafya-polis-yazisiz.mp4) · [Cadı ekranı](../KARAKTER-SES-2026-12-12/paket/cadi-buyu-ekran.jpg) · [Lakaplar](../../src/game/amcaSesi.ts#L150) · [Gaz koşulu](../../app/index.tsx#L2813)
- **Olmamış olan.** “Sil bu oyunu. Sana göre değil.” hâlâ aktif havuzda. Düşüş şakasını oyuncuya yüklenmeye çeviriyor. “Bu atlayış olmadı.” daha iyi oturur. Polis hâlâ tek kelime söylüyor. “Şimdi tutuklusun.” iki kelimede aynı işi görür. [Oyun sonu havuzu](../../src/game/copy.ts#L14) · [Polis repliği](../../src/game/karakter.ts#L30)

## Karakterler ve satış — 8,5/10 · Önceki 7,5/10

- **Güzel olan.** Dört ücretli karakterin önizlemesi kodda ve simülatör karelerinde var. Cadı’nın mavi ekranını ve Dansçı’nın peruğunu ödeme öncesi görmek, karttaki açıklamaya anlam katıyor. Çay bahşişi menüden ve oyun sonundan kaldırılmış. [Önizleme kodu](../../src/game/KarakterOnizle.tsx#L44) · [Dört önizleme](../ONIZLE-KIVAM-2026-12-17/) · [Bahşiş değişikliği](../../AI_REVIEW.md#L4702)
- **Olmamış olan.** Boş fiyat listesinde “Tekrar dene” var. Liste kısmi gelirse eksik ürünün düğmesi hâlâ `…` olarak kalabilir. Eksik ürünün yanında “Fiyat gelmedi” ve “Tekrar dene” göster. Geri yükleme hatası mesajı ve sahipliği koruyan kod var. 79,99 TL fiyatın mağazadan gelişi, satın alma, geri yükleme ve iade iPhone’da **doğrulanmadı**. [Fiyat ve geri yükleme](../../src/game/KarakterKart.tsx#L21) · [Eksik fiyat düğmesi](../../src/game/KarakterKart.tsx#L95) · [Fiyat kararı](../../GAME_STUDIO.md#L2470)

## Ses — 8/10 · Önceki 7/10

- **Güzel olan.** Oyundaki sekiz tam isabet dosyası seçilen marimba serisiyle birebir eşleşiyor. Seri ilerledikçe nota yükseliyor. Ses düzeyi farkı dengeleme turunda 15,5 LU’dan 8 LU’ya inmiş. [Seri kodu](../../src/game/sfx.ts#L213) · [Marimba kaydı](../../AI_REVIEW.md#L4719) · [Ses ölçümü](../SES-DUZEY-2026-12-16/NOT.md#L23)
- **Olmamış olan.** Yeni rekor dosyası bağlı, kaydedilen simülatör koşusunda rekor dalı tetiklenmemiş. Gündelik ses düzeyinde inişin, marimbanın ve rekorun birbirinden ayrılması **doğrulanmadı**. Temiz bir test kaydında, telefon hoparlöründen beş tam isabet ve bir yeni rekor dinle. [Ses bağlantısı](../../src/game/sfx.ts#L22) · [Rekor ve papağan kaydı](../SES-REKOR-PAPAGAN-2026-12-18/RAPOR.md#L13)

## Mağaza sayfası — 6,5/10 · Önceki 6,5/10

- **Güzel olan.** İlk görsel, İstanbul’u ve zıplamayı tek karede anlatıyor. Yıldırım görseli, çatıdaki tehlikeyi gösteriyor. Türkçe tanıtımda “eşofmanlı” düzeltilmiş. [İlk görsel](../TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/01-tek-dokunus.png) · [Yıldırım görseli](../TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/03-bulut.png) · [Mağaza metni](../PAZARLAMA-2026-12-12/APP-STORE-METIN.md#L12)
- **Olmamış olan.** İksir görselinde yalnız daralma ve gaz izi görünüyor. Karakter görseli dört diyor, beş kişiyi eski test düğmeleriyle gösteriyor. İngilizce metinde “pajamas” kalmış. İksirin iki etkisini temiz oyun kareleriyle göster. Karakter görseline “Dört ek karakter” yaz ve güncel sahneleri kullan. İngilizce metindeki kıyafeti de düzelt. [İksir görseli](../TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/02-iksir.png) · [Karakter görseli](../TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/04-karakterler.png) · [İngilizce metin](../PAZARLAMA-2026-12-12/APP-STORE-METIN.md#L19)

## Teknik — 7,5/10 · Önceki 6,5/10

- **Güzel olan.** Kırpmasız görsel düzeltmesi kodda. Çalıştırdığım kontrol 85 dosyada geçti. Release simülatör kaydında uçuş silueti 29/93’ten 0/105’e düşmüş. Sıkıştırılmış paket Build 39’da 231 MB’tan 150 MB’a inmiş. [Görsel kodu](../../src/game/NoClipImage.tsx#L12) · [Önce ve sonra](../../AI_REVIEW.md#L4904) · [Paket ölçümü](../../AI_REVIEW.md#L4954)
- **Olmamış olan.** `tsc --noEmit` hâlâ `theme.ts` dosyasındaki dört hatayla duruyor. Tipleri düzelt ve kontrolü yeniden geçir. Sekiz testçi ve sıfır çökme kaydı Build 39’a ait. Build 40’ta uçuş, düşüş ve bitiş kartı akıcılığı **doğrulanmadı**. Bir iPhone’da Dansçı ve Mafya arasında geçerek uzun bir oturum kaydet. [Tip hataları](../../src/theme.ts#L116) · [Sürüm kayıtları](../../AI_REVIEW.md#L5001)

## En iyi 3 şey

1. Boğaz ve mevsimler. İstanbul oyun içinde hemen tanınıyor. [Kar ve Boğaz](../TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/05-mevsim.png)
2. Cadı’nın büyü hatası. Düşüş bile karakteri tanıtıyor. [Cadı karesi](../KARAKTER-SES-2026-12-12/paket/cadi-buyu-ekran.jpg)
3. İlk tam isabet yazısı. Sessiz oynayan da doğru inişi görüyor. [İniş kodu](../../app/index.tsx#L2791)

## En acil 3 düzeltme

1. Kısmi fiyat listesini görünür yap. Dört üründe fiyat, satın alma, geri yükleme ve iadeyi iPhone’da Sandbox ile doğrula. [Karakter kartı](../../src/game/KarakterKart.tsx#L29)
2. Build 40’ta Dansçı ve Mafya’yla art arda koşu yap. Uçuş görünürlüğünü ve düşüş anındaki akıcılığı kaydet. [Simülatör karşılaştırması](../../AI_REVIEW.md#L4904)
3. Mağazadaki iksir ve karakter karelerini güncelle. [Mevcut set](../TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/)

## Satışı en çok artırmasını beklediğim 1 şey

- Cadı’nın kartındaki hazır kare döngüsünü 5–7 saniyelik gerçek oyun kaydıyla değiştir. Dönen çalı, zıplama ve mavi ekran aynı kayıtta görünsün. Oyuncu 79,99 TL karşılığında oyunda ne göreceğini anlar. Satışa etkisi **doğrulanmadı**. [Mevcut önizleme](../../src/game/KarakterOnizle.tsx#L44) · [Cadı oyun kaydı](../KARAKTER-SES-2026-12-12/paket/cadi-buyu-ekran.mp4)
