# Tur 1 — Görsel efekt ve sanat yönetimi (Bulutlu kule)

Bakılanlar: BRIF.md, YAGMURLU-KULE-SENARYO/SENARYOLAR.md, WeatherLayer.tsx, SisKatmanlari.tsx, AmbientEvents.tsx, TerlikFirlat.tsx, assets/environment (kolon kapakları, mevsim/master-*.jpg, sis/).
Kod değiştirilmedi.

## 0. Teknik zemin (koddan)
- Projede Skia ve react-native-svg yok. Var olanlar: Reanimated 4, expo-linear-gradient, expo-blur, expo-haptics.
- Mevcut hava katmanı tamamen View + LinearGradient + Reanimated ile çiziliyor (yağmur 154 çizgi, kar 46 tane, rüzgâr 12 çizgi). Aynı yoldan gidilmeli.
- Skia eklemek yeni bağımlılık demek. Gerek yok. Önerimde her şey View/LinearGradient ile çizilir.
- TerlikFirlat.tsx'te hazır bir "sars" dizisi var (40/60/60/80 ms). Sarsıntılar bunu örnek almalı.
- Sis, mevsim başına 3 PNG ile yapılmış (normal/kis/kar/sonbahar/yagmur). Bulut için bu yolu tekrarlamayı önermiyorum: 5 mevsim x N afet = çok görsel.

## 1. Stil kararı: bulut hangi dünyaya ait?
- Arka plan resimsi ve gerçekçi (master-kar.jpg: yumuşak gri gök, gerçekçi bulutlar).
- Kolonlar ve Amca düz renkli, koyu kahve konturlu çizgi film.
- Bulut arka plan stilinde çizilirse gökteki bulutlara karışır, uzaktan okunmaz. En büyük risk bu.
- Karar: bulut kolonun dünyasına ait. Düz dolgu, 2 tonlu gölge, kolonla aynı koyu kahve kontur (yaklaşık 2 pt). Böylece "bu bulut oyunun bir parçası, manzaranın değil" diye okunur.

## 2. Bulutun biçimi ve kuleye oturuşu
- Biçim: tombul, alt kenarı düz bir küme bulut. 4–5 üst üste binen daire + düz taban (View + borderRadius). Taban koyu, tepe açık (LinearGradient).
- Genişlik: kule kapağının 1,2–1,4 katı. Kuleden taşar ama yanındaki kuleye uzanmaz.
- Yükseklik: tabanı çatı yüzeyinin 1,3–1,6 Amca boyu üstünde. Amca'nın zıplama yayına ve iniş yüzeyine asla girmez. [ONAY İSTER: bulut çarpışmaya katılmaz; yalnız görseldir. Bunu kural olarak yazalım.]
- Gölge: çatı kapağına düşen yarı saydam, yumuşak kenarlı koyu bir elips (opaklık 0,18). Bulutu kuleye bağlayan şey budur. İniş yüzeyini kapatmaz, yalnız koyulaştırır.
- İp/bağ yok. Bulut kendi kendine "yerleşmiş" durur, 2,4 sn'de 3 pt yukarı aşağı nefes alır.
- Kule kapağıyla aynı katmanda (world layer) kayar. Ekrana yapışık değil. Sis dünyaya bağlanırken yapılan hatayı tekrarlamayalım.

## 3. Uzaktan okunabilirlik
- Bulut, kulesi ekrana girdiği anda zaten oradadır. Oyuncu en az 1 zıplama önceden görür. Böylece seçim hakkı olur (haksızlık yok).
- Her afetin bulutu silüetinden ayırt edilir; simge kullanmayız. Renk tek başına taşıyıcı olmaz (renk körlüğü):
  - Yıldırım bulutu: en koyu, kurşuni, tepesi sivri yığılı. İçinde 2 sn'de bir sarımsı iç ışık kıpırtısı (opaklık 0,25, bulutun içinde kalır).
  - Kar bulutu: en açık, beyaz-mavi, yuvarlak ve şişkin. Altından tek tük 3–4 tane süzülür.
  - Rüzgâr bulutu: yatay uzamış, mercimek biçimli, bir ucu çekik. Kenarında 2 kısa rüzgâr çizgisi (mevcut GUST çizgisi).
  - Sallantı bulutu (deprem yerine, aşağıya bak): alçak, yassı, koyu; tabanı kuleye daha yakın. Arada bir kendi içinde 2 pt titrer.
- Test: oyun karesi %25 boyuta küçültülüp siyah-beyaz yapılınca dört bulut birbirinden ve arka plan bulutlarından ayrılmalı. Bu, uygulama sonrası kanıt adımı olsun.

## 4. Afetler — anın kareleri

Ortak kural: afet Amca kuleye İNDİKTEN sonra başlar. Havadayken hiçbir şey olmaz. Fizik, kamera, iniş değişmez. Bütün etki 0,6–1,2 sn sürer ve oyuncu sonraki basışa hazır olduğunda biter.

### 4.1 Yıldırım
- K0 (iniş, 0 ms): bulut 2 pt aşağı "eğilir", iç ışık söner. Bir nefes bekleme.
- K1 (120 ms): şimşek bulut tabanından Amca'nın YANINA (çatının kenarına, Amca'dan en az 1 Amca genişliği uzağa) düşer. Hiç Amca'ya değmez.
  - Çizim: 4–5 döndürülmüş ince View parçasından zikzak. Beyaz çekirdek 3 pt, sarımsı hale 8 pt (opaklık 0,4). 3 kare görünür (yaklaşık 50 ms), 150 ms'de söner.
- K1 aynı anda: ekran yıkaması. Tam ekran sıcak krem renk (#fff4d6), opaklık en çok 0,30, 60 ms yükselip 200 ms'de söner. Tek flaş. Çift flaş yok.
- K2 (170 ms): çarpan noktada kiremitten 6–8 kıvılcım/kiremit kırıntısı parçacığı fırlar, yerçekimiyle düşer (450 ms). Küçük, koyu kahve. Bir de 1 karelik kara is lekesi çatıda 3 sn kalır, sonra soluklaşır.
- Amca'nın pozu: bıyığı statikten iki yana diken diken (yeni görsel ya da mevcut kafa görseline üst katman, aşağıya bak). Gözler yarı kapalı, kuru bakış. Kasket varsa hafif havalanır ve geri oturur.
- Ekrana taşan: yok. Bilinçli olarak yok. Terlik camı zaten ekrana taşıyor; ikinci bir "cama çarpan" efekt onun değerini düşürür.
- Sarsıntı: yalnız 3 pt, 120 ms (gök gürültüsü). Haptics: tek orta titreşim.

### 4.2 Kar
- K0: bulut hafifçe şişer (ölçek 1,0→1,06, 200 ms).
- K1: buluttan yoğun ama dar bir kar perdesi iner; yalnız bu kulenin üstüne. 18–24 tane, mevcut SNOW yapısı yerel bir kutuya sıkıştırılmış hâliyle.
- K2 (600 ms): Amca'nın kasketinin/kafasının üstünde küçük bir kar tümseği belirir. Bıyığında beyaz kırağı.
- K3: tümsek Amca'yla birlikte sonraki 2 zıplama boyunca kalır, her zıplamada biraz küçülür, sonra kaybolur. Bu "taşınan" küçük bir gag.
- Ekrana taşan: ekran köşelerinde hafif buğu/kırağı vinyeti (opaklık 0,15), 1,5 sn. Okunabilirliği bozmaz.
- Sarsıntı: yok. Kar sessizdir.

### 4.3 Rüzgâr
- K0: rüzgâr bulutu kuleden yana doğru uzar (scaleX 1→1,25).
- K1: mevcut GUST çizgileri ekranda 2 kat sıklaşır, 900 ms. Yapraklar (sonbaharda) ya da kar (kışta) yatay akar.
- K2: Amca'nın görüntüsü (sprite) gövdesi kımıldamadan 6° rüzgâra doğru eğilir. Kasket uçar, ekranın dışına doğru döne döne gider. Atkı (kışta) bayrak gibi dalgalanır.
- K3: kasket 3 kule sonra bir martının gagasında geri gelir (AmbientEvents martısı yeniden kullanılır). Yoksa kasketsiz devam eder.
- Ekrana taşan: kasket. Ekran kenarından çıkar. Uçan tek bir nesne yeterli.
- [ONAY İSTER: rüzgârın zıplamayı itmesi.] Görsel alternatif: itme yok, yalnız eğilme ve kasket.

### 4.4 Deprem → "Sallantı" olarak önerim
- Gerçek bir travma konusu. Buluttan deprem çıkması mantıksız da duruyor. Bina çatlaması, kiremit yağması, çöken bir şey göstermemeliyiz.
- Önerim: deprem değil, gök gürültüsü sallantısı. Alçak bulut derin bir gürlerse camlar ve eşyalar titrer.
- K0: bulut kendi içinde titrer.
- K1 (iniş + 150 ms): ekran sarsıntısı 4 pt, 300 ms, azalan. Yalnız oyun katmanı; HUD sabit kalır.
- K2: çatıdaki eşyalar sallanır ve hep geri oturur: çanak anten döner, ipteki çamaşırlar sallanır, pencere pervazında bir çay bardağı tabağında şıngırdar.
- Amca'nın pozu: ayakları sabit, kollarını iki yana açmış denge pozu (mevcut "comic-balancer.png" uygun olabilir; kontrol edilmeli). Kuru bir bakış, başka bir şey yok.
- Hiçbir şey kırılmaz, düşmez, çökmez. Kule ve komşu binalar sabittir.
- Kullanıcı "deprem" adında ısrar ederse: adı bantta "Sallantı" kalsın, deprem kelimesi ekranda geçmesin. Bu konuda hikâye editörünün ve kullanıcının kararı gerekir.
- [ONAY İSTER: sarsıntı kamerayı etkiliyor sayılırsa.] Alternatif: yalnız eşyalar sallanır, ekran sabit.

### 4.5 Yeni 1 — Dolu
- Bulut: kar bulutuna benzer ama yeşilimsi gri tabanlı (gerçekte dolu bulutları yeşilimsi görünebilir; [T]).
- K1: 10–14 beyaz bilye düşer, çatıda sekip yuvarlanır (iki küçük sekme, sonra durur).
- K2: Amca terliğini çıkarıp başının üstüne şemsiye gibi tutar. Bir bilye terliğe "tık" diye çarpar.
- Ekrana taşan: tek bir dolu tanesi kameraya doğru büyüyüp camın kenarına "tık" çarpar, çatlak YOK, yalnız küçük bir buğu noktası. Terlik çatlağıyla karışmaması için küçük ve köşede.
- Neden iyi: terlik oyunun simgesi; dolu ona yeni bir iş veriyor.

### 4.6 Yeni 2 — Boğaz hortumu (yalnız arka plan)
- Bulut: kule yerine Boğaz tarafına dönük, alt ucu sivrilmiş koyu bir bulut.
- K1: bulut kuleye inişte, arka planda denizden ince bir hortum yükselir (2–3 üst üste binen yarı saydam koni, döner). Gerçek İstanbul'da görülmüş bir olay [T].
- K2: hortum bir vapurun bacasından dumanı, bir çatıdan bir çamaşırı alıp uzağa taşır. Hepsi arka planda, minik.
- Amca'nın pozu: elini kaşına siper edip bakar.
- Ekrana taşan: yok. Bu afet oyuncuya hiç dokunmaz; manzara gösterisidir. Tehlikesiz, ucuz, sakin bir çeşitlilik.

## 5. Mevsim uyumu
Bulutu kodla çizmenin en büyük kazancı: mevsim sürümü yeni görsel değil, renk tablosudur.

| Mevsim | Bulut gövdesi | Kontur | Ek |
|---|---|---|---|
| Temiz/normal | arka plandan bir ton koyu gri-beyaz | koyu kahve | — |
| Kış | daha soğuk, mavi-gri | koyu kahve | tepede ince beyaz şerit |
| Kar | gövde neredeyse beyaz olacağından taban daha koyu (okunurluk) | koyu kahve | tepede kar şapkası; kar afeti kartları daha yoğun |
| Sonbahar | sıcak gri, hafif mor | koyu kahve | 2–3 yaprak bulutun kenarına takılı; rüzgârda uçar |
| Yağmur | en koyu sürüm; yağmur zaten varken bulutun altında daha sık ve yerel bir perde | koyu kahve | yıldırım bulutu ile diğerleri arasındaki ton farkı korunur |

- Kar mevsiminde "kar afeti" az fark yaratır. Orada kar bulutu bıyıkta buz sarkıtı ve daha büyük tümsekle ayrışsın.
- Yağmur mevsiminde yıldırım flaşı daha da yumuşak (opaklık 0,22), çünkü ekran zaten koyu ve kontrast farkı büyür.
- Gece (pijama) modu: flaş opaklığı yarıya iner. Bulut konturu açık bir ay ışığı kenarıyla okunur.

## 6. Kodla çizilenler / yeni görsel isteyenler
Kodla (View + LinearGradient + Reanimated), yeni görsel yok:
- Bulut gövdesi (5 afet x 5 mevsim, renk tablosuyla).
- Çatıdaki gölge elipsi.
- Şimşek zikzağı (döndürülmüş View parçaları), ekran yıkaması, kıvılcımlar, is lekesi.
- Kar perdesi, dolu bilyeleri, rüzgâr çizgileri (mevcut diziler yeniden kullanılır).
- Hortum konileri, sarsıntı, vinyet/buğu.

Yeni görsel isteyenler (her biri kullanıcı onayı ister):
- Amca bıyık-diken üst katmanı (yıldırım). 1 PNG.
- Amca başında kar tümseği ve bıyık kırağısı. 1–2 PNG.
- Uçan kasket. Mevcut yagmur-kasket.png yeterli olabilir; önce o denensin.
- Terliği başına tutan Amca (dolu). 1 PNG, mevsim sürümleriyle 1–3.
- Çatı eşyaları (anten, çay bardağı) sallantı için. 2 PNG.
- Amca pozları mevsime göre kıyafet değiştiriyor (kis/, yagmur/ klasörleri). Yeni poz eklenirse her mevsim sürümü de gerekir. Bu yüzden önerim: poz yerine mevcut sprite'a üst katman (overlay) eklemek.

## 7. 60 fps riski
- En büyük risk: tam ekran yıkama + parçacıklar + sarsıntı aynı karede. Hepsini tek bir Animated.View kökünde, tek shared value'dan türetmek gerekir.
- Bulut başına 5–6 View. Ekranda en çok 1 bulutlu kule olsun (en fazla 2). Bulut nefesi tek bir döngü değerinden sürülsün (useLoop gibi).
- Parçacık sınırı: aynı anda en çok 24 (kar) / 14 (dolu) / 8 (kıvılcım). Diziler modül düzeyinde hash ile önceden üretilsin (WeatherLayer'daki gibi). React state ile parçacık üretmek yasak.
- Yağmur mevsiminde zaten 154 yağmur çizgisi var. Yerel kar perdesi ve dolu bunun üstüne biner. iPhone SE/eski Android'de ölç; düşüşte yerel perde sayısı yarıya insin.
- expo-blur ile bulut kenarı yumuşatmayın. Blur pahalı ve stil konturla çelişir.
- Sarsıntı transform ile yapılsın, layout değişmesin.

## 8. Işık hassasiyeti (yıldırım flaşı)
- Saniyede 3'ten fazla flaş yok (WCAG 2.3.1 eşiği). Biz tek flaş yapıyoruz; iki yıldırım arası en az 2 sn.
- Flaş beyaz değil sıcak krem, opaklık en çok 0,30 (yağmurda 0,22, gecede 0,15). Doygun kırmızı asla kullanılmaz.
- Ekranın parlak çekirdeği yalnız şimşek çizgisi; tam ekran yalnız soluk bir yıkama.
- Sistem "Hareketi Azalt" açıksa (Reanimated useReducedMotion ya da AccessibilityInfo): flaş yıkaması yok, sarsıntı yok, şimşek çizgisi kalır, ses ve haptik kalır. Şu an kodda bu kontrol yok; eklenmesi gerekir.
- Ayarlarda "Şimşek parlaması" aç/kapa düğmesi önerilir. [ONAY İSTER: ayarlar ekranına yeni satır.]
- Arka arkaya iki yıldırım bulutu üretilmesin (kule üretimine dokunur: [ONAY İSTER]). Görsel alternatif: ikinci yıldırım bulutu "tükenmiş" gibi soluk ve flaşsız oynasın.

## 9. Haksızlık kontrolü (görsel açıdan)
- Bulut kulenin ekrana girdiği ilk karede görünür. Afet inişten sonra başlar. Hiçbir efekt bir sonraki çatıyı ya da iniş yüzeyini 150 ms'den uzun kapatmaz.
- Oyuncu bulutu görüp kuleyi atlayabilmeli mi? Bu oynanış sorusu, ama görsel olarak cevabım: afetler cezasız ve komik olursa oyuncu bulutu aramaya başlar, kaçmaz. Bunu istiyoruz.

## 10. Favorim
Yıldırım. En güçlü okunan an o: koyu bulut, uzaktan seçilir; inişten sonra tek, sıcak, kısa flaş; Amca'nın yanına düşen şimşek ve diken diken bıyık. Tamamen kodla çizilir, tek yeni görsel bıyık üst katmanı. Önceki atölyenin 1. sırasındaki Şimşekli Fotoğrafçı ile aynı bulutu ve aynı flaş kurallarını paylaşır; iki iş tek altyapıyla çıkar.
İkinci tercih: Dolu (terliğe yeni bir iş verir).
Deprem için önerim: "Sallantı"ya dönüştürülsün ya da çıkarılsın.
