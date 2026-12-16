# Görsel editör raporu — Byzantion (2026-12-16)

Alan: sanat yönü, karakterlerin okunması, menü ve kart arayüzü, efektler, mağaza görselleri ve klipler.

Gerçek cihazda oynamadım. Baktıklarım: mağaza görselleri, ham ekranlar, klipler (ffmpeg ile kare çıkardım), karakter dosyaları ve açık simülatörden bir anlık ekran. Kareler: `/private/tmp/claude-501/s/237543251768/scratchpad/editor-gorsel/` (geçici klasör).

Kısaltmalar (hepsi `frontend/ai_review_evidence/` altında):
- `AS` = `TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/`
- `HAM` = `TANITIM-GORSEL-2026-12-15/ham/iphone/`
- `KLIP` = `TANITIM-GORSEL-2026-12-15/klip/`
- `PAKET` = `KARAKTER-SES-2026-12-12/paket/`

---

## 1. Sanat yönü ve tutarlılık — 7/10

**Güzel olan**
- Boğaz arka planı ve çatılar aynı elden çıkmış gibi duruyor. Kiremit çatılar, cumbalar, renkli cepheler, pencerede kedi ve karga var. Oyun ilk bakışta İstanbul diye okunuyor. Kanıt: `AS/01-tek-dokunus.png`, `AS/05-mevsim.png`.
- Hava durumları gerçekten farklı görünüyor. Karda saçaklarda buz sarkıtları ve karlı tepeler var. Sonbaharda sıcak ışık ve uçan yapraklar var. Kanıt: `AS/05-mevsim.png`, `AS/05b-mevsim-sonbahar.png`, `HAM/05b-yagmur.png`.
- Cephe sakinleri de havaya göre değişiyor: karda şallı, çaylı teyze var. Bu, onaylı cumba kararına uyuyor (GAME_STUDIO.md, MEVSIM-MAHALLE-2026-11-24). Teyze yalnız süs, oynanan bir karakter değil.

**Olmamış olan**
- **Bulut ve yıldırım çizimi geri kalan sahneye uymuyor.** Arka plan boyalı ve ayrıntılı. Bulutlar ise kalın çizgili, düz gri vektör şekiller. Üç ayrı bulut görünümü var: dolu koyu gri (`AS/03-bulut.png`), içi boş açık çizgili (`HAM/07-gece-dolunay.png`) ve gri çizgili (`HAM/05b-yagmur.png`). Yıldırım da düz sarı bir zikzak. Kural gereği bu bulut tehlike göstergesi, o yüzden belirgin olmalı.
  - Düzeltme: bulutları tek bir boyalı görünüme çevir. Tehlike durumunu yalnız renk ve koyulukla göster: sakin bulut açık gri, tehlikeli bulut koyu ve içten yanan. Yıldırıma ince bir parlama ve dallanma ekle.
- **Çatıların arkasında soluk, yarı saydam bir kubbe ve bina katmanı var.** Özellikle sol altta kirli bir leke gibi duruyor. Kanıt: `AS/01-tek-dokunus.png` sol alt, `HAM/03b-yildirim-mafya.png` orta alt.
  - Düzeltme: bu katmanı ya tam opak ve net yap ya da kaldır. Hangi katman olduğunu kodda bulamadım, **doğrulanmadı**.
- **"Gece" gece gibi durmuyor.** Gökyüzü gündüz bulutlu havasıyla aynı gri-mavi. Ay da hâlesi olan düz beyaz bir daire. Kanıt: `HAM/07-gece-dolunay.png`. `KLIP/02-fazla-basis-dusus.mp4` biraz daha karanlık ama yine griye kaçıyor.
  - Düzeltme: gece için ayrı bir koyu lacivert gök kullan. Pencerelere sarı ışık ve suya ay yansıması ekle. Mevsimlere yapılan iş geceye de yapılmalı.

## 2. Karakter çizimleri ve küçük boyutta okunma — 8/10

**Güzel olan**
- Beş karakterin siluetleri birbirinden net ayrılıyor: Amca'nın bıyığı ve eşofmanı, Mafya'nın kasketi ve çantası, Cadı'nın sivri şapkası, Korsan'ın üç köşeli şapkası ve papağanı, Dansçı'nın afrosu. Hepsini 60 piksel boya küçültüp karşılaştırdım; yine ayırt ediliyorlar. Kanıt: geçici klasördeki `sprites-kucuk-60px-x4.png`; kaynaklar `assets/characters/{mafya,cadi,korsan,disko}/*-sarj-0.png`.
- Çizgi kalınlığı ve karikatür dili beş karakterde ve polis figüründe aynı (`assets/characters/mafya/mafya-polis.png`).
- Dansçı karlı arka planda sarı kıyafetiyle çok iyi seçiliyor (simülatör anlık ekranı, `sim-simdi.png`).

**Olmamış olan**
- **Cadı gri havada kayboluyor.** Rengi gri, yeşil ve mor; arka plan da gri. Kanıt: `PAKET/cadi-cali-sarj-yakin.jpg` ve geçici klasördeki `sprites-kucuk-60px-x4.png`.
  - Düzeltme: Cadı'ya ince açık bir dış hat ekle, ya da şapka bandını ve çorap çizgilerini daha doygun mor yap.
- **Kamera uzaklaşınca karakter çok küçülüyor.** `KLIP/03-korsan-dusus.mp4` içinde 22–24. kulelerde sahnede sekizden fazla kule görünüyor. Korsan 1080 piksel genişlikte yaklaşık 15–20 piksel kalıyor. Bu yüzden papağan seçilmiyor. Bunun bilinçli bir kamera davranışı mı, kayıt aracından mı geldiğini bilmiyorum, **doğrulanmadı**.
  - Düzeltme: kamera değişikliği kullanıcı onayı istediği için bunu yalnız öneri olarak yazıyorum. Satılık karakterin tanıtıldığı klipler yakın kamerayla yeniden çekilsin.

## 3. Menü ve kart arayüzü — 6/10

**Güzel olan**
- Karakter seçim kartı sade. Her satırda çizim, ad, iki satır açıklama ve tek bir "Seç" düğmesi var. Krem zemin ve tuğla kırmızısı İstanbul havasına uyuyor. Kanıt: `AS/04-karakterler.png`.
- Oyun sonu kartı kartpostal olarak tasarlanmış: pul, "İstanbul'dan selamlar" ve semt ilerlemesi var. Fikir güzel ve paylaşılmaya uygun. Kanıt: `KLIP/02-fazla-basis-dusus.mp4`, son kare.

**Olmamış olan**
- **Mağaza görselinde karakter kartının alt başlığı karanlık şeridin altında kalmış.** Okunmayan yazı "Yalnız görünüş değişir, zıplama ve puan aynı." Satın almadan önce bilinmesi gereken en önemli cümle bu. Kanıt: `AS/04-karakterler.png` üst kısmı.
  - Düzeltme: kartı biraz aşağı kaydır ya da şeridin geçiş bölümünü kısalt.
- **Oyun sonu kartı kalabalık.** Dört farklı yazı tipi kullanılıyor (el yazısı, aralıklı büyük harf, kalın düz yazı, el çizimi yazı). Kartta yedi ayrı bilgi satırı var. Kanıt: `KLIP/02-fazla-basis-dusus.mp4`, son kare.
  - Düzeltme: en fazla iki yazı tipi kullan. Skor, rekor ve tek bir ödül satırı kalsın. Lakap ve kartpostal tek satırda dönüşümlü gösterilsin.
- **Bilgi kutucukları solgun.** "Dar kuleler!" kutusu yarı saydam ve gri zemin üstünde zor okunuyor. Kanıt: `AS/02-iksir.png`.
  - Düzeltme: kutuyu opak yap. Başlık rengi iksir rengiyle eşleşsin: dar için kırmızı, geniş için mavi.
- Ana menünün güncel bir ekran görüntüsünü bulamadım. En yenisi `CIHAZ-BOYUT-2026-11-20/` içinde. Ana menüyü bu yüzden puanlamadım, **doğrulanmadı**.

## 4. Efektler — 7/10

**Güzel olan**
- **Cadı'nın büyü ekranı:** Mavi "BÜYÜ HATASI" ekranı ve "kurbağaya dönüştürülüyor… %13" satırı tek bakışta anlaşılıyor. Çocukça değil ve oyunun en akılda kalan şakası olmaya aday. Kanıt: `PAKET/cadi-buyu-ekran.jpg`.
- **Korsan'ın haritası:** Harita kırık cama yapışıyor, uçarken üstündeki X görünüyor. Kanıt: `KLIP/03-korsan-dusus.mp4`, 9–11. saniyeler.
- **Mafya'nın düşüşü:** Polis büyük ve net çizilmiş. Kelepçe ve düdük ayrıntısı şakayı tamamlıyor. Kanıt: `MAFYA-POLIS-2026-12-16/polis-yakin.jpg`.
- **Amca'nın gazı** yeşil bulutçuklar halinde, uçuş yönünü izliyor. Kanıt: `AS/02-iksir.png`, `HAM/01b-ziplama-amca-gazli.png`.

**Olmamış olan**
- **Polis ekranın yarısını kaplıyor ve boyalı sahnenin üstünde düz bir çıkartma gibi duruyor.** Arkadaki banknot da aynı. Kanıt: `MAFYA-POLIS-2026-12-16/polis-yakin.jpg`.
  - Düzeltme: polisi yaklaşık %20 küçült ve alttan girsin. Banknotlara hafif bir gölge ver; cama yapışmış gibi dursun.
- **Korsan'ın haritası camda küçük kalıyor ve ortası beyaz bir lekeyle kapanıyor.** Kırık camın parlaması X işaretini örtüyor. Kanıt: `KLIP/03-korsan-dusus.mp4`, 10. saniye.
  - Düzeltme: kırık merkezini haritanın X noktasından uzağa al ya da haritayı camın üstüne çiz.
- Dansçı'nın peruk efektine ve papağan animasyonuna yakın bir kare bulamadım. `DISKO-TUR3-2026-12-15/sim-asiri-basis.jpg` 2340×360 boyutunda bir şerit ve çok küçük. Bu ikisi **doğrulanmadı**.

## 5. Mağaza görselleri ve klipler — 5/10

**Güzel olan**
- Görsellerin başlıkları kısa ve düz: "Tek dokunuş. İstanbul çatıları.", "Bulutun altında oyalanma." Her görselde bir mekanik anlatılıyor. Kanıt: `AS/*.png`.
- Sonbahar görseli (`AS/05b-mevsim-sonbahar.png`) setin en sıcak ve en çekici görüntüsü.

**Olmamış olan**
- **`KLIP/02-fazla-basis-dusus.mp4` eski Mafya düşüşünü gösteriyor.** Klipte iki takım elbiseli adam ve "Biz bir şey görmedik." yazısı var. Oyunda artık polis geliyor (`src/game/karakter.ts:30`, `src/game/mafya-polis.ts`). `HAM/06-mafya-dusus-sonbahar.png` de eski hali gösteriyor. Mağazada bu haliyle kullanılırsa oyunla uyuşmaz.
  - Düzeltme: bu klibi ve ham kareyi polisle yeniden çek.
- **Önizleme videosunun hepsi aynı gri bulutlu havada geçiyor ve hep aynı karakter görünüyor.** Video 28 saniye, karakter Mafya. Karakter ekran yüksekliğinin yaklaşık %4'ü kadar. Üst yarı boş gökyüzü. Büyü ekranı, harita, polis ve peruk gibi en satıcı anların hiçbiri yok. Kanıt: `KLIP/onizleme-iphone-6.9-886x1920.mp4`, 3 saniyede bir kare.
  - Düzeltme: önizleme 2–3 saniyelik parçalardan oluşsun: ilk 3 saniyede Cadı'nın büyü ekranı, sonra Korsan haritası, polis, peruk ve kar–sonbahar geçişi. Kamera karaktere yakın olsun.
- **Mağaza görsellerinde Cadı ve Dansçı oyun içinde hiç görünmüyor.** İki oyun görselinde Mafya, iki görselde Amca var; satılık karakterler yalnız liste kartında görünüyor. Oysa satılan şey bu karakterler.
  - Düzeltme: 1–2 görseli Cadı'nın büyü ekranı ve Dansçı'nın peruğu ile değiştir.
- **Korsan klibinde hava bir karede yağmurdan kara atlıyor.** Bu bir kurgu kesimi gibi duruyor. Kanıt: `KLIP/03-korsan-dusus.mp4`, 9–10. saniyeler.
  - Düzeltme: tek havada kesintisiz çek.
- **Oyun sonu kartındaki sayılar birbirini tutmuyor.** Kart "Önceki rekor 24" diyor, oyun içi gösterge ise "REKOR 94". Kartta "Yıldırım 17 kez çarptı" da yazıyor. Bunun kayıt aracından mı geldiği **doğrulanmadı**. Kanıt: `KLIP/02-fazla-basis-dusus.mp4`.
  - Düzeltme: tanıtım kaydını temiz bir rekorla yeniden al.

---

## Genel puan: 6,6/10

Bu puan beş başlığın ortalaması: (7 + 8 + 6 + 7 + 5) / 5.

Oyunun çizimleri ve şakaları satmaya hazır. Mağazadaki vitrin onların gerisinde kalıyor.

## En iyi 3 şey
1. Boyalı Boğaz arka planı ve İstanbul çatıları; mevsimlerle birlikte değişiyor.
2. Karakter siluetleri küçük boyutta bile ayırt ediliyor.
3. Cadı'nın "BÜYÜ HATASI" ekranı: tek bakışta anlaşılan, akılda kalan bir şaka.

## En acil 3 düzeltme
1. Eski Mafya düşüşünü gösteren `KLIP/02` ve `HAM/06` görüntülerini polisle yeniden çek.
2. `AS/04` görselinde gizli kalan "Yalnız görünüş değişir…" satırını görünür yap.
3. Bulutları tek bir boyalı görünüme çevir ve çatıların arkasındaki soluk kubbe katmanını temizle.

## Satışı en çok artıracak 1 şey
Önizleme videosunu satılık karakterlerin şakalarıyla açın. Sıra şöyle olabilir: Cadı'nın büyü ekranı, Korsan haritası, polis, peruk. Kamera karaktere yakın olsun. Şu anki video gri havada tek karakterle zıplamaktan ibaret.
