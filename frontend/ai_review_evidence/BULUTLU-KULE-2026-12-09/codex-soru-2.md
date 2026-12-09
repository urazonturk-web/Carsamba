# Bulutlu kule — afet atölyesi (2026-12-09)

## Kullanıcının isteği (aynen)
"şimdi biz sadece bir kule üzerinde oluşan buluta odaklanalım. şimdi oyunda yer yer bir kolonun üzerinde bir bulut belirsin ve o kuleye atlayınca ya yanımıza yıldırım düşsün ya kar yağsın ya çok büyük bir rüzgar olsun gibi doğal afetler olsun hatta deprem bile olabilir. bu fikri bu doğrultuda geliştirmeye çalışın diğer editörlerle de paylaş ve değerlendirme yapıp bana rapor sunun"

## Oyun (koddan)
- Byzantion: İstanbul çatılarında pijamalı, bıyıklı, huysuz Amca. Basılı tut, bırak, zıpla. Kuleden kuleye geçilir; düşünce terlik ekrana çarpıp camı çatlatır, sonuç kartı gelir.
- Her zıplamada gaz sesi ve iz. Kargalar, martılar, pijama gece modu.
- Mevcut olaylar: sis (src/game/fener.ts, "Sis bastı!"), tavla zarı (src/game/kurukafa.ts, 5 zıplama boyunca kuleler ±%20; "Geniş kuleler!/Dar kuleler!" bandı), yağmur ve kar (yagmur.ts, kis.ts, WeatherLayer.tsx, semsiye.ts), ortam olayları (AmbientEvents.tsx).
- Daha önce "yağmurlu kule" için senaryo atölyesi yapıldı: ai_review_evidence/YAGMURLU-KULE-SENARYO-2026-12-09/SENARYOLAR.md. Oradakini tekrarlama, üstüne kur.
- Ton: kuru, absürt, yetişkin mizahı. Çocuksu, duygusal değil. Amca'nın kısa, kuru cümleleri (src/game/copy.ts).

## Sınırlar
- Fizik, zıplama, iniş, çarpışma, kamera, kule üretimi, puan ve zorluk değişiklikleri kullanıcı onayı ister. Her öneride "[ONAY İSTER: …]" ile işaretle ve mümkünse yalnız görsel/sesli bir alternatifini de yaz.
- Oyun haksız olmamalı: oyuncu hiçbir zaman sebebini göremediği bir şeyle düşmemeli. Bulut önceden görünür, oyuncu o kuleye atlayıp atlamamayı seçebilmeli mi? Bunu tartış.
- Her arka plan ve hava görseli kar/kış/sonbahar/yağmur mevsimleriyle uyumlu olmalı.
- Sunucu yok. Dinî motif, Arapça ünlem, gerçek kişi/marka adı, siyaset yok. Deprem gerçek bir travma konusu: hafife alan, can kaybı ima eden bir şey yazma; nasıl ele alınacağını ayrıca değerlendir.
- Uydurma istatistik yok; gerçek oyun örneği verirken emin değilsen [T] yaz.

# 2. tur görevi
Klasördeki BRIF.md ve bütün tur1-*.md dosyalarını oku. Kendi rolünle:
A) Her afet (yıldırım, kar, rüzgar, deprem ve önerilen diğerleri) için: en iyi sürüm hangisi, hangi uzmanınki, neden. Zayıf ya da haksız bulduklarını açıkça söyle.
B) Ortak çatı: bulut nasıl görünür, nasıl haber verir, ne sıklıkla çıkar, oyuncu kaçınabilir mi, ödülü ne. Tek önerin olsun.
C) Riskler: haksız düşüş, okunabilirlik, performans, deprem hassasiyeti, onay gerektirenler.
D) İlk 3 afeti sırala (5-3-1) ve 1 günlük ilk deneme önerini yaz.
Çıktı: tur2-<rolün>.md. Kod değiştirme.

=== tur1-codex.md ===
# Bulutlu kule — bağımsız ikinci görüş

**İlk denemem Lodos.** Oyuncu rüzgârı kalkmadan okur. İnişte bir anlığına bütün çatı rüzgâra teslim olur. Amca aynı tempoda yoluna devam eder. Yağmurlu kule atölyesindeki fotoğraf, poz verme ve zaman tutturma fikirlerinin üzerine tek bir kural eklerim. **Bulut, ancak altındaki kuleye gerçekten inince patlar.** [Önceki senaryolar](/Users/bekirurazonturk/Projeler/Carsamba/frontend/ai_review_evidence/YAGMURLU-KULE-SENARYO-2026-12-09/SENARYOLAR.md)

## Bulutu okumak ve kuleyi pas geçmek

Bulut tek çatının üstünde, çatıya bağlıymış gibi ağır ağır salınır. Önceki kuleden, oyuncu basılı tutmaya başlamadan görünür. Şekli ve hareketi olayı haber verir. Çatı kenarı, iniş çizgisi ve sıradaki hedef açık kalır. Bulutun içindeki işaret sessizde de okunur.

**Pas geçmek, ancak ilerideki temiz bir çatı mevcut zıplamayla görünür ve rahatça erişilebilirse gerçek bir seçim.** Kod çoklu kule geçişini destekliyor. Her dizilimde güvenli bir alternatif olduğunu varsaymam. Zorunlu kuleye denk gelen bulut yalnız görsel ve sesli çalışır. **[ONAY İSTER: Her bulutlu kuleye temiz bir alternatif sağlamak için kule üretimini, mesafeyi veya zorluğu değiştirmek.]** [İniş ve çoklu kule geçişi](/Users/bekirurazonturk/Projeler/Carsamba/frontend/app/index.tsx:4278)

Kar manzarasında koyu bulut kenarı, karsız kışta buz grisi, sonbaharda kül tonu, yağmurda açık renkli iç işaret kullanırım. Afet çatının çevresinde kalır. Böylece yağmurda kar kısa süreli yerel bir sağanak gibi, karda ise arka plandaki yağıştan daha iri taneli görünür.

## Afetler

Süreler ayak çatıya değdiğinde başlar. Oyuncu hemen yeniden zıplayabilir. Kalan animasyon bulutlu çatıda tamamlanır.

| Olay | Önceden görülen işaret | İnişten sonraki an | Amca ve ödül |
|---|---|---|---|
| **Yıldırım** | Bulutun içinde tek çatallı çizgi. | **0 sn** Çatının yan cephesindeki olukta kısa bir parıltı. **1 sn** Yıldırım oluğa vurur, tek tok ses gelir. **2 sn** Son kıvılcım sönüp bıyık yavaşça iner. | “Fatura bana gelmesin.” Görsel ödül, bir sonraki kalkışa kadar bıyığın tek ucunun havada kalması. |
| **Kar sağanağı** | Bulutun altında asılı duran üç iri kar tanesi. | **0 sn** Taneler saçağın üstünde yoğunlaşır. **1 sn** Çatı arkasındaki uydu çanağı karla dolar. **2 sn** Kar tabakası tek parça kayar. Çanak yukarı bakmaya devam eder. | “Yayın gitti.” Görsel ödül, Amca’nın omzuna konan son iri tanenin ilk kalkışta silkelenmesi. |
| **Lodos** | Yassı bulutun saçakları ve antene bağlı bez aynı yöne uzanır. | **0 sn** Bez gerilir, uğultu yükselir. **1 sn** Pijama kumaşı ve bıyık aynı yana açılır. **2 sn** Rüzgâr kesilir. Bez düşer, bıyığın bir ucu hâlâ aynı yöne bakar. | “Kapıyı çek.” Görsel ödül, ters yatmış bıyığın sonraki inişte düzelmesi. |
| **Dolu** | Bulutun içinde yukarı aşağı seken yuvarlak taneler. | **0 sn** İlk tane saçaktaki tenekeye vurur. **1 sn** Üç düzensiz metal vuruşu gelir. **2 sn** Son tane dönerek susar. | “Aidata yazarlar.” Ödül, son tanenin tenekeden çıkardığı kısa çınlama. |

Bu dört sahnenin oyun içi karşılığı, bulutlu çatıya inince açılan kısa bir karşılaşma. Lodos ileride zıplamayı etkilesin istenirse **[ONAY İSTER: Önceden yönü gösterilen rüzgârın sonraki atlayışın yatay hızını ve zorluğunu değiştirmesi.]** İlk tercih, tablodaki kumaş, bez ve ses tepkisi.

### Deprem

Depremi bulut havuzundan ayrı tutarım. Bulut ile sarsıntı arasında bağ kurmak yanıltıcı olur. Ayrı bir sahne olarak ele alınırsa **0 sn** asılı bir metal halka hafifçe titrer ve “Sarsıntı” yazısı belirir. **1 sn** ortam sesi azalır. **2 sn** halka durulur. Amca’nın cümlesi düz kalır. “Sarsıntı oldu.” Ödül ve espri yok. Bulut havuzundaki sıklığı sıfır.

## Sıklık ve bir günlük deneme

Başlangıç ayarı olarak ilk bulutu **en erken 8. kulede**, sonrakini **en az 12 kule sonra** gösteririm. Koşu başına en çok iki bulut. Aynı afet peş peşe gelmesin. Sis, zar etkisi veya durak bildirimiyle üst üste gelen aday ertelensin. Seçim cihazda yapılabilir. Bu sayılar deneme ayarı.

Bir günlüğüne **yalnız Lodos**. Sabah mevcut bir çatıya bulut, bez, kumaş tepkisi ve kısa uğultu yerleştirilir. Öğleden sonra iPhone’da aynı bölüm bulutlu ve bulutsuz oynanır. Oyuncuya önceden açıklama yapmadan şu üç şeye bakarım. **Rüzgârı kalkmadan tanıyor mu?** **İner inmez bir sonraki atlayışı rahat yapıyor mu?** **Temiz çatı ulaşılabilirken bulutlu olanı meraktan seçiyor mu?** İlk ikisi çalışıp üçüncüsü çıkmazsa önce sahnenin sesini ve Amca’nın tepkisini güçlendiririm.

=== tur1-gorsel.md ===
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
=== tur1-oynanis.md ===
# Bulutlu kule: oynanış ve game feel (tur 1, oynanış editörü)

Kod okundu, değiştirilmedi: kurukafa.ts, fener.ts, yagmur.ts, kis.ts, WeatherLayer.tsx, app/index.tsx (onLanding, kurukafa görünürlüğü, fener tetiği, roofWx/bgVariant).
Yağmurlu kule senaryoları tekrar edilmedi. Yıldırım, "Şimşekli Fotoğrafçı" ile birleşebilir (aşağıda).

## 1. Temel kural seti (bütün afetler için ortak)

**Hangi kulede:**
- Zar gibi tohumdan ayrı bir karma ile seçilir (skullHash benzeri, farklı tuz). Kule dizisi ve RNG akışı değişmez.
- 8. kuleden itibaren. Durak kulesi ve bir önceki kule olmaz. Köprü kulesi olmaz.
- Sis bölümünde (17–20) olmaz. Sis zaten bir "olay"; ikisi üst üste binerse ikisi de okunmaz.
- Zar boşluğuna 2 kuleden yakın olmaz. Zar etkisi sürerken (effectLeft > 0) bulut çıkmaz. Kurukafadaki "biri bitmeden öteki çıkmasın" kuralının aynısı.
- İki bulut arası en az 10 kule. Bir durak arasında (15 kule) en çok 1 bulut. Yaklaşık 15–20 kulede bir.
- Tohumla sabit: aynı haritada herkes aynı kulede aynı afeti görür. Yarışta adil kalır.

**Kaç kule önce görünür:**
- 2 kule önce. Kurukafa tanıtımı da "landedId + 2" penceresini kullanıyor; kamera bunu zaten gösteriyor.
- 2 kule kala: gri bir bulut, türü belirsiz. Merak yaratır.
- 1 kule kala: bulut türünü ele verir. Kıvılcım çakar (yıldırım), kar tanesi döker (kar), yanlamasına uzar ve çamaşırları savurur (rüzgar).
- İlk karşılaşmada bir kez kural bandı: "Bulutlu çatı!" / "İnersen başına bir şey gelir." (≤6 kelime kuralı korunur.)

**Oyuncu kaçınabilir mi:**
- Evet. Oyunda zaten çoklu kule zıplaması var (towersCrossed). Bulutlu kuleyi uzun şarjla atlayıp geçmek mümkün.
- Bu iyi bir ikilem: atlamak riskli (uzun mesafe), inmek güvenli ama afeti yaşatır.
- Varsayılan sürümde afet zararsız. O zaman kaçınmanın bir anlamı yok; oyuncu buluta merakla iner. Bu da istenen şey.
- Onaylı (fizik etkili) sürümde kaçınma gerçek bir seçim olur. O yüzden fizik etkisi varsa bulut mutlaka 1 kule önceden türünü göstermeli.

**İnince ne olur:**
- Afet yalnızca Amca çatıya **indikten sonra** başlar. Uçuş sırasında asla başlamaz.
- Oyunda süre baskısı yok. Oyuncu afeti çatıda bekleyerek izleyebilir. Hiçbir afet oyuncuyu çatıdan düşürmez.
- Afet ~2,5 sn sürer. Oyuncu bu sırada basmaya başlarsa afet kısalır ama iptal olmaz; şarj ve fizik etkilenmez.
- Bulut afetten sonra incelip dağılır. Aynı kulede ikinci kez tetiklenmez.

**Varsayılan ödül:** puan yok. Koşu sonu kartında küçük bir satır: "Bugün başına gelen: yıldırım." Rozetler aşağıda; puan eklenirse onay ister.

## 2. Afetler

### 2.1 Yıldırım
**Saniye saniye:**
- 0,0 — Amca iner. Bulut tam üstte, kararır, alt kenarı titrer. Bıyığın uçları hafifçe kalkar.
- 0,6 — Kısa bir statik çıtırtı sesi. Kedi (varsa) kulaklarını yatırır.
- 1,2 — Şimşek Amca'ya değil, çatıdaki TV antenine düşer. Beyaz flaş en çok 120 ms, sıcak tonlu.
- 1,3 — Amca'nın bıyığı diken diken, terliğinden ince bir duman. Amca: "Hah. Kablo yine."
- 1,6 — Gök gürültüsü. Yakın kargalar havalanır (mevcut kargaKacir).
- 2,5 — Bulut boşalmış, incelir, gider. Bıyık 2 zıplama boyunca kabarık kalır.

**Oyuna etkisi:** varsayılan yalnız görsel ve ses.
- [ONAY İSTER: "statik şarj": sonraki tek zıplamada şarj çubuğu %10 hızlı dolar. Zorluk değişir.]
- Görsel alternatif: sonraki zıplamada gaz izi mavi kıvılcımlı olur. Fizik aynı.

**Haksızlık riski:** flaş sıradaki çatıyı kapatırsa oyuncu kör zıplar.
- Önlem: flaş ≤120 ms. Oyuncu flaş anında basılı tutuyorsa flaş %50'ye iner. Flaş sırasında bırakılırsa fizik zaten değişmez.
- Işığa duyarlı oyuncu için ayarlar menüsündeki "azaltılmış hareket" (varsa) flaşı kapatır.

**Ödül:** rozet "Çarpılmadım" (ilk yıldırım). [ONAY İSTER: +2 puan.]
- Şimşek anında Amca havadaysa ayrı rozet "Havada yakalandı". Bu, yağmurlu kuledeki "Şimşekli Fotoğrafçı" kartıyla birleşebilir: aynı an, aynı tetik.

**Çakışma:**
- Gerçek hava yağmurluysa yıldırım ağırlığı artar. Kar yağarken de olur (kar şimşeği gerçek bir olay). Mevsimden bağımsız; arka plan değişmez, yalnız bulut ve flaş.
- Gece: flaş gece daha etkili. Pijama gece modunda flaş yine ≤120 ms.
- Zar ve sis ile 1. bölümdeki aralık kuralı yeterli.

**Kod maliyeti:** 1,5 gün (yerleşim karması + bulut 2 kare + flaş + ses + bıyık katmanı).

### 2.2 Kar (yazın dolu)
**Saniye saniye:**
- 0,0 — Amca iner. Bulut bir kez "pof" diye sarsılır.
- 0,3 — Yalnız bu çatının üstüne lapa lapa kar boşalır. Yan çatılar kuru.
- 0,3–2,0 — Mevcut KARLI AMCA birikimi hızlandırılmış oynar: A → B → C → D kademesi 1,7 sn'de dolar. Burun kızarır, nefes buharı çıkar.
- 2,0 — Amca kar şapkasıyla bir heykel gibi durur. "Tamam. Anladık."
- Kalkışta mevcut silkelenme (×0,35) çalışır. İlk zıplamada kar topağı arkada kalır.

**Mevsim kuralı:**
- Kış ve kar havası: kar.
- Sonbahar ve yağmur: sulu sepken, gri ve yarı saydam.
- İlkbahar ve yaz: dolu. Amca başını mevcut kıyafetle korur; dolu çatıda sekip tıkırdar.
- Arka plan değişmez; yalnız bu kulenin çatısı karlı ya da ıslak çizilir. Çatı kar/yağmur sürümleri zaten var (roofWx).

**Oyuna etkisi:** varsayılan yalnız görsel.
- [ONAY İSTER: buzlu çatı: iniş yüzeyinin kenar payı 1 zıplama için %10 dar. Önermiyorum; kayma hissi haksız gelir.]
- [ONAY İSTER: tersine, "kar saçağı": sonraki iniş yüzeyi 1 zıplama %10 geniş. Ödül olarak çalışır.]
- Görsel alternatif: sonraki 3 inişte ayak izi karda kalır.

**Haksızlık riski:** kar parçacıkları sıradaki kulenin kenarını örterse.
- Önlem: kar yalnız bu çatının genişliğinde düşer, sıradaki kuleye taşmaz. Parçacık sayısı mevcut SNOW listesinin yarısını geçmez.

**Ödül:** rozet "Kardan Amca" (D kademesine ulaşınca). Puan yok.

**Çakışma:** zaten kar yağıyorsa Amca D kademesindeyse ek birikim görünmez. O zaman bulut kar yerine dolu döker. Zar ile yok.

**Kod maliyeti:** 1 gün. Birikim, burun, buhar, silkelenme hazır; yalnız tetik ve yerel parçacık.

### 2.3 Rüzgar (bulut fırtınası)
**Saniye saniye:**
- 0,0 — Amca iner. Bulut yatay uzar.
- 0,4 — Çatıdaki çamaşırlar yatay olur. Mevcut GUST çizgileri yalnız bu kule çevresinde sıklaşır.
- 0,8 — Amca'nın kasketi ya da beresi uçar, sıradaki çatıya düşer. Amca bir eliyle başını tutar.
- 1,5 — Pijama paçaları dalgalanır, kedi pervaza yapışır.
- 2,5 — Rüzgar diner. Kasket sıradaki çatıda bekler; inince kendiliğinden geri takılır.

**Oyuna etkisi:** varsayılan yalnız görsel.
- [ONAY İSTER: sonraki tek zıplamada yatay hız rüzgar yönünde ±%8. Fizik değişir.]
- Bu sürüm seçilirse şart: rüzgar yönü ve gücü zıplamadan önce sabit. Ok, çamaşır açısı ve gaz izinin eğimi ile görünür. Uçuş ortasında değişmez.
- Görsel alternatif: kasket sıradaki çatıya düşer, oyuncunun "kasketi geri al" küçük hedefi olur. Fizik yok.

**Haksızlık riski:** en yüksek afet bu. Fizikli sürümde oyuncu kendi şarjının mı rüzgarın mı suçlu olduğunu ayırt edemez.
- Önlem: fizikli sürümde zıplama yayında silik bir "rüzgar izi" çizgisi. Yine de fizikli sürümü önermiyorum.

**Ödül:** rozet "Kasket kurtarıldı" (sıradaki çatıya inince). Puan yok.

**Çakışma:** gerçek hava lodos ya da poyrazsa bulut rüzgarı aynı yönde eser; ters esmesi kafa karıştırır. Yağmur kıyafetindeki kasket, kış beresi ve gece külahı için ayrı "uçan şapka" karesi gerekir (3 PNG).

**Kod maliyeti:** görsel 1,5 gün. Fizikli sürüm +1,5 gün ve test.

### 2.4 Deprem (ayrı değerlendirme)
**Önerim: bu sürümde koyma.**
- İstanbul'da oynayan herkes için gerçek bir korku. Komik bir sallantı bile hafife alma gibi okunabilir.
- Bulut deprem yapmaz. Mantık kopar; diğer afetlerin "bulut → hava" çizgisini bozar.
- Kulelerin sallanması iniş yüzeyini oynatır. Bu, oyunun en hassas kısmına (iniş) dokunur.

**Mutlaka istenirse en yumuşak hâli:**
- 0,0 — Amca iner. Bulutta değil, çatıdaki çay bardağında hafif bir titreme. Kaşık şıngırdar.
- 0,5 — Kedi tüylerini kabartır, Amca durur, dinler.
- 1,2 — Titreme geçer. Amca: "Geçti." Başka söz yok, şaka yok.
- Kule, kamera, ekran sarsılmaz. Çatlak, yıkıntı, düşen nesne, kaçışan insan yok.
- [ONAY İSTER: her türlü kamera sarsıntısı. Önermiyorum.]
- Ödül, rozet, puan yok. Bir "başarı" yapmak konuyu oyunlaştırır.
- Ayarlarda kapatılabilir olmalı.

**Kod maliyeti:** 0,5 gün. Ama asıl maliyet itibar riski.

### 2.5 Yeni: Kesinti (yalnız gece)
**Saniye saniye:**
- 0,0 — Gece, Amca iner. Bulut uzaktaki trafo direğine küçük bir şimşek atar.
- 0,3 — Mahalle pencerelerinin ışıkları sırayla, soldan sağa söner. Sıradaki kulenin kenar ışığı (SIS_KENAR) yanık kalır.
- 1,0 — Karanlıkta bir pencerede mum yanar. Bir teyze sesi: "Yine mi?"
- 2,5 — Işıklar sağdan sola geri gelir. Bir televizyonun sesi tam ortasından devam eder.

**Oyuna etkisi:** yalnız görsel. Kuleler ve sıradaki çatı kararmaz; yalnız arka plan pencereleri söner.
- [ONAY İSTER: ışıklar gelene kadar sis gibi fener ışığı: kule kararır, basılı tutunca yüz aydınlatır. Sis mekaniğinin tekrarı olur; önermiyorum.]

**Haksızlık riski:** düşük. Önlem: kuleler ve sıradaki çatının kenar ışığı asla sönmez.

**Ödül:** rozet "Mum ışığında" (kesintide zıplarsa). Puan yok.

**Çakışma:** sis bölümüyle aynı his; sis 17–20 dışında zaten. Gece modu (NIGHT_STOP) dışında çıkmaz. Mevsimden bağımsız; pencere ışığı her mevsim sürümünde aynı.

**Kod maliyeti:** 1,5 gün (pencere ışığı maskesi arka plan sürümlerinin hepsinde gerekir: kar, kış, sonbahar, yağmur, normal).

### 2.6 Yeni: Sağanak oluğu
**Saniye saniye:**
- 0,0 — Amca iner. Bulut tek bir kova gibi devrilir.
- 0,2 — Su Amca'ya değil, çatının oluğuna dolar. Oluk taşar, aşağıdaki sokakta bir şemsiye açılır.
- 1,0 — Amca yağmur kıyafetindeyse mont damlar. Değilse pijama ıslanır, kedi kuru bir köşeye çekilir.
- 2,0 — Oluk "glup" diye boşalır. Amca: "Belediye bunu da yapmaz."

**Oyuna etkisi:** yalnız görsel.

**Haksızlık riski:** yok. Yağmur parçacıkları yalnız bu çatıda.

**Ödül:** yok, yalnız gag.

**Çakışma:** yağmurlu kule senaryolarına (Hamsi Leğeni) çok yakın. İkisinden biri seçilmeli. Bu yüzden listede en zayıf aday.

**Kod maliyeti:** 1 gün.

## 3. Özet tablo

| Afet | Fizik/zorluk | Haksızlık riski | Ödül (onaysız) | Maliyet |
|---|---|---|---|---|
| Yıldırım | Yok (onaylı: %10 hızlı şarj) | Düşük, flaş sınırlı | Rozet | 1,5 gün |
| Kar / dolu | Yok (onaylı: geniş saçak) | Düşük | Rozet | 1 gün |
| Rüzgar | Yok (onaylı: ±%8 hız) | Fizikli sürümde yüksek | Rozet | 1,5 (+1,5) gün |
| Deprem | Asla | İtibar riski | Yok | 0,5 gün |
| Kesinti (gece) | Yok | Düşük | Rozet | 1,5 gün |
| Sağanak oluğu | Yok | Yok | Yok | 1 gün |

Bütün sürüm (yıldırım + kar + rüzgar, görsel) yaklaşık 4 gün.

## 4. Favorim: Yıldırım
- Net bir an var: bekle, say, çak. Game feel açısından en güçlü vuruş.
- Fizik değiştirmeden heyecan veriyor.
- "Şimşekli Fotoğrafçı" (yağmurlu kule 1. sırası) ile aynı tetik. İkisi tek sistem olur.
- Bulutun neden o kulede olduğu açık: bulut + anten.

## 5. Bir günlük deneme
- Yalnız yıldırım, yalnız görsel ve ses. Bayrak: EXPO_PUBLIC_BULUT=1 paketinde açık, diğerinde kapalı (VAR denemesindeki gibi).
- Yerleşim: kurukafa karmasının kopyası, yeni tuz, 1. bölümdeki aralık kuralları.
- Görsel: bulut 2 kare (gri, kararmış), anten, flaş için beyaz tam ekran katman (≤120 ms). Bıyık kabarması için mevcut pozun üstüne tek katman.
- Ses: çıtırtı ve gök gürültüsü.
- Puan, rozet, fizik yok.
- Ölçülecek: oyuncu buluta bilerek iniyor mu, yoksa atlayıp geçiyor mu? Flaş sonrası ilk zıplamada düşüş oranı normalden yüksek mi? Yüksekse flaş kısaltılır.
=== tur1-ses.md ===
# Tur 1 — Ses ve haptik (ses tasarımcısı)

Kaynak: BRIF.md, src/game/sfx.ts, mahalleSes.ts, amcaSesi.ts, assets/sounds/, app/index.tsx içindeki Haptics çağrıları. Kod değişmedi.

## Bugünkü durum (koddan)
- Sesler: charge, land, multi, record, fall, terlik, tam_1..8 (ödül merdiveni), 6 gaz kaydı (Pixabay, aPebble), kapalı mahalle sesleri.
- Gaz her zıplamada çalıyor (0,55–0,6). Tam isabette 80 ms sonra nota biniyor. Ortam zaten dolu.
- `playsInSilentMode: false`. Telefon sessizdeyse hiç ses yok. Haptik ise sürüyor.
- Oyun içi ses düğmesi haptiği kapatmıyor. Haptik ayrı bir kanal gibi davranıyor.
- Haptik bugün: iskele = Success, durak = Medium, ölüm/terlik = Heavy, bazı uyarılar = Warning. Ağır olanlar zaten "kötü olay" anlamı taşıyor.
- Ders: mahalle sesleri "takılma" ve "zamanlama" yüzünden kapatıldı. 14 ek oynatıcı yükü hissedildi. Afet sesleri bu hatayı tekrarlamamalı.
- Amca'nın konuşan sesi yok. Yazılı diyaloglar da reddedildi. Sesli tepki ancak sözsüz olabilir.

## Genel kurallar
1. Ses asla tek uyarı değil. Oyuncuların bir kısmı sessizde oynuyor. Bulut önce gözle okunmalı; ses ve haptik süs.
2. Uzaktan haber sesi bulut ekrana girdiğinde bir kez çalar. Döngü yok. Seviye vapur düdüğü kadar kısık (≈0,12–0,15).
3. Afet anı = bulutlu kuleye iniş. Sıra: land → 120–200 ms sonra afet sesi. Tam isabet notası korunur; afet onu bastırmaz, arkasından gelir.
4. Aynı anda en fazla: gaz + bir iniş/ödül sesi + bir afet sesi. Afet penceresinde gaz sesi bir kademe kısılır (oynatıcı volume ×0,6). Bus yok; düz volume ayarı yeter.
5. Yeni dosya sayısı az: afet başına 1–2 dosya, POOL=1. Toplam en fazla 8 yeni oynatıcı. Mono, 22,05 kHz, tepe −1 dB, kısa (≤2,5 sn).
6. Haptik seyrek ve kısa. Uzun titreşim yok. Heavy yalnız ölüm/terlikte kalsın ki afet onunla karışmasın.

## Bulut: uzaktan haber
- Yıldırım bulutu: çok uzak, alçak bir gürleme (1,2 sn, yumuşak bitiş). Şimşek yok, sadece "orada bir şey var".
- Kar bulutu: ses yok. Kar sessizdir; sessizliğin kendisi işaret. İstenirse ince bir rüzgar fısıltısı (0,08).
- Rüzgar bulutu: 1,5 sn kabaran uğultu, sonra söner.
- Haptik: bulut koşuda ilk kez göründüğünde tek Light tık. Sonrakilerde yok. Yoksa her bulut telefonu dürter.
- Sessiz modda: yalnız o ilk Light tık kalır. Yeter.

## Yıldırım
- Uyarı: inişten önce bulutun içinde yanıp sönen ışık (görsel). Ses yok.
- An: önce şimşek görüntüsü. Yıldırım "yanımıza" düşüyorsa çatırtı neredeyse anında gelir (0–80 ms). Bu gerçekçi: yakın düşüşte gecikme yok.
- Ardından 0,4–0,8 sn sonra uzun gürleme kuyruğu. Oyunda gerçek gecikme (km başına ≈3 sn) çok uzun; sıkıştırılmış hâli yeter.
- Komik ayar: çatırtıdan sonra kısa bir sessizlik (≈250 ms), sonra gaz sesinin tek bir kısık "pıt"ı. Amca'nın korkusu kendi sesiyle söylenir. Kelime yok.
- Haptik: çatırtıda Rigid (ya da Medium) + 120 ms sonra Light. İki darbe, bitti. Heavy değil.
- Dosyalar: `yildirim-catirti.wav` (0,4 sn), `gok-gurultu.wav` (2,2 sn). İkisi de kodla sentezlenebilir (gürültü patlaması + süzgeçli uzun gürültü + yankı).
- Erişilebilirlik: şimşek parlaması ekranı tümden beyazlatmasın; ışığa duyarlı oyuncular için kısa ve kısmi olsun. Bu görsel ekibin işi ama sesle birlikte zamanlanıyor.

## Kar
- An: dünya susar. Gaz ve iniş sesleri 2–3 zıplama boyunca alçak geçiren süzgeçten geçmiş gibi duyulur. expo-audio'da canlı süzgeç yok [T]; bu yüzden `land-kar.wav` adında boğuk bir "kırt" (kar çiğneme) ve gaz volume ×0,6 ile taklit edilir.
- Komik ayar: gaz sesi karda yine çalar ama ardından çok kısık bir "fşş" buhar sesi. Soğukta gaz da buhar çıkarır.
- Haptik: inişte Soft. Kar yumuşak düşer; titreşim de yumuşak.
- Dosyalar: `kar-inis.wav` (0,3 sn), `buhar.wav` (0,4 sn). Sentezlenebilir.
- Mevcut kar havası (kis.ts) ile çakışma: zaten karlı mevsimdeyse kar bulutu yeni bir ses değil, sadece yoğunluk. Ses tekrar etmesin.

## Rüzgar
- An: 1,5 sn uğultu kabarır, iniş sesi uğultunun altında kalır.
- Gaz sesi rüzgarda nasıl değişir: rüzgar süresince her zıplamada gaz normal çalar, 300 ms sonra aynı ses çok kısık (0,2) bir kez daha gelir. "Rüzgar geri getirdi" şakası. Tamamen sesle yapılır; fizik değişmez.
- Alternatif: gaz playbackRate 0,9 ve perde düzeltmesiz; ses uzar, sarkar [T: expo-audio'nun perde seçeneği cihazda doğrulanmalı].
- Rüzgar yatayda itecekse [ONAY İSTER: zıplama/fizik]. Yalnız ses ve görsel alternatifi: pijama paçası ve bıyık savrulur, uğultu çalar, fizik aynı.
- Haptik: uğultunun başında Light, ortasında Light. İki tık "esinti" hissi verir. Sürekli titreşim yok.
- Dosya: `ruzgar-ugultu.wav` (1,6 sn). Sentezlenebilir (süzgeçli gürültü + yavaş dalga).

## Deprem — ses açısından değerlendirme
- Bence ses ve haptikle deprem yapılmamalı. Gerekçe:
  - Gerçek depremi en çok çağrıştıran şeyler tam da ses ve titreşim: alçak gümbürtü, cam/bardak şıngırtısı, uzun titreşim. Oyunun elindeki araçlar bunlar.
  - Uzun ya da artan titreşim, telefonların deprem uyarısına benzeyebilir [T: Android deprem uyarısı sistemi var; desenini doğrulamadım]. Oyuncu bir an gerçek uyarı sanabilir. Bu kabul edilemez.
  - Türkiye'deki oyuncuların önemli bir kısmı için bu ses yakın bir anı. Komedi bunu taşıyamaz.
- Yine de tutulacaksa en yumuşak hâli:
  - Adı "deprem" olmasın. "Kule sallantısı" gibi tek kuleye ait, yerel bir şey olsun.
  - Gümbürtü yok, cam/bardak/avize sesi yok, siren yok, alarm yok.
  - Ses: tek kulenin kiremitleri "tıkır tıkır" (3–4 tahta tık, 0,5 sn). Komik, küçük, mekanik.
  - Haptik: en fazla iki Light tık. Uzun veya artan desen yok. Heavy yok.
  - Amca'nın tepkisi yok; durum hafif tutulur.
- Öneri: deprem yerine aşağıdaki "Dolu"yu koyun.

## Yeni 1: Dolu
- An: kiremitlere ve Amca'nın başına yağan sert tıkırtı. 1 sn, sık tıklar, sonra seyrekleşir.
- Komik ayar: bir tık diğerlerinden yüksek ve "tonk" sesli; Amca'nın kafasına düşen. Terlik sesiyle karışmasın diye daha ince.
- Haptik: 3 hızlı Light tık (60–80 ms arayla). Ritmik, kısa, oyuncak gibi.
- Dosya: `dolu.wav` (1,1 sn). Sentezlenebilir (rastgele kısa tıklar, tahta/kiremit rengi).
- Sessiz modda: 3 Light tık tek başına bile "dolu" diye okunuyor. Haptik açısından en iyi afet bu.

## Yeni 2: Boğaz hortumu (su hortumu)
- An: uzakta dönerek gelen ıslık + uğultu. Doğrudan kuleye değmez, arkadan geçer.
- Ses: 2 sn, sesi soldan sağa geçen bir uğultu hissi. expo-audio'da kanal kaydırma yok [T]; geçiş dosyanın içine stereo olarak yazılabilir (bu tek stereo dosya olur).
- Haptik: Light → Medium → Light. Yaklaşıp uzaklaşma.
- Fizik etkisi istenirse [ONAY İSTER: fizik]. Ses/görsel hâli: hortum geçer, Amca'nın pijama üstü havalanır, iniş aynı.
- Rüzgar'a çok yakın. İkisinden biri yeter; ben Dolu'yu tercih ederim.

## Amca'nın sesli tepkisi
- Kelime yok. Yazılı ve sesli diyaloglar reddedildi; tekrar denemek riskli.
- Sözsüz tek ses: kısa bir "hıh" ya da burun çekme. Yerel TTS (iiih/hooyt'ta kullanılan yol) ile üretilebilir. Ama o sesler "takılma" ile birlikte reddedildi.
- Benim önerim: Amca'nın tepkisi zaten var olan sesle verilsin: gaz sesi. Yıldırımda kısa korkmuş "pıt", karda buharlı gaz, rüzgarda geri gelen gaz. Yeni ses kimliği gerekmez, karakter tutarlı kalır.
- Sözsüz insan sesi ayrı bayrakla, varsayılan kapalı gelsin.

## Karışım tablosu (kısa)
| Olay | Ses düzeyi | Gecikme | Gaz etkisi | Haptik |
|---|---|---|---|---|
| Bulut görünür | 0,12 | 0 | yok | ilk kez Light |
| Yıldırım | çatırtı 0,6, gürleme 0,45 | 120 ms / +0,5 sn | sonrasında tek kısık pıt | Rigid + Light |
| Kar | iniş 0,5, buhar 0,25 | 150 ms | 2–3 zıplama ×0,6 | Soft |
| Rüzgar | 0,4 | 120 ms | yankı 0,2, 300 ms | Light ×2 |
| Dolu | 0,45 | 150 ms | yok | Light ×3 |
| Kule sallantısı (deprem yerine) | 0,35 | 150 ms | yok | Light ×2 en fazla |

Ölüm anı her zaman kazanır: afet sesi çalıyorsa terlik çarpmasında durdurulur (stopSfx).

## Yeni sesler nereden
- Öncelik: kodla sentez. Mevcut charge/land/terlik böyle yapıldı; lisans yok, indirme yok. Gök gürültüsü, rüzgar, dolu, kar çiğneme, buhar sentezle iyi sonuç verir.
- İkinci yol: ElevenLabs ses efekti üretimi (tam isabet notaları böyle yapıldı, kullanıcı kabul etti). Üretilmiş sayılır. Kullanım koşulları hesap türüne bağlı [T]; kullanıcı onayı gerekir.
- Üçüncü yol: Pixabay (gaz sesleri gibi) ya da yalnız CC0 lisanslı kayıt. İndirme ve lisans için kullanıcı onayı şart. LICENSE dosyasına eşleme yazılmalı.
- Kullanıcıya önce 2–3 aday dinletilmeli. Gaz sesinde ilk sentez reddedilmişti; komik ağırlığı olan sesler gerçek kayıt istiyor olabilir. Doğa sesleri için sentez yeterli.

## Sessiz modda ne olur
- Telefon sessizde: oyun sesi yok (bugünkü ayar). Haptik devam eder. Bu yüzden her afetin ayırt edici bir haptik deseni var: yıldırım iki sert, kar bir yumuşak, rüzgar iki hafif, dolu üç hızlı.
- Oyun içi ses kapalı: haptik bugün kapanmıyor. Bu afetlerde de öyle kalsın; ayrı "titreşim" ayarı yoksa haptik az ve kısa tutulmalı.
- Sistem haptiği kapalıysa: yalnız görsel kalır. Tasarım buna dayanmalı; bulut ve afet tamamen gözle okunmalı.

## Riskler
- Takılma: ses dosyaları uygulama açılışında değil, ilk bulut ihtimali olan koşuda bir kez yüklenmeli. POOL=1.
- Zamanlama: setTimeout zinciri uzarsa ses görüntüden kayar. Afet sesi görüntünün başladığı karede tetiklenmeli; gecikmeler 200 ms'yi geçmesin (gürleme kuyruğu hariç).
- Tekrar: her afet koşuda nadiren gelmeli. Aynı gürleme üst üste duyulursa şaka söner. Yıldırım için 2 gürleme çeşidi yeter.

## Favorim
Yıldırım. Ses ve haptik açısından en net an: şimşek, çatırtı, kısa sessizlik, Amca'nın korkmuş tek "pıt"ı. Tamamen sentezlenebilir, sessizde iki sert tıkla bile okunur. İkinci tercihim Dolu (haptikte en iyisi). Deprem ses ve titreşimle yapılmamalı.
=== tur1-yazar.md ===
# Tur 1 — Yazar (hikâye/mizah) — Bulutlu kule

## Bulut kim?
Yüzü yok, gözü yok, konuşmaz. Gri, tombul, alçak bir bulut.

**Tek cümle:** Amca kırk yıldır "hava bozacak" diyor; bulut sonunda ona hak verdi ve onun gideceği kuleye kuruluyor.

Yani bulut bir düşman değil, geç kalmış bir onay. Amca da buna sevinmiyor; haklı çıkmak ona da pahalıya geliyor. Bütün şakalar bu tek fikirden çıkar.

## Ortak kurallar (adil olsun diye)
- Bulut bir kule **önceden** görünür. Kule tepesinde gölgesi ve küçük bir simge olur: şimşek, kar tanesi, rüzgâr çizgisi, terlik. Oyuncu ne geleceğini tek bakışta bilir.
- Afet **Amca iner inmez** başlar, havadayken değil. İnişi hiçbir şey bozmaz.
- Kaçmak mümkün: o kuleyi çoklu zıplamayla atlamak. Bedeli yok, ödülü de yok. Mahalle omuz silker.
- Afet Amca'yı düşürmez. Bütün etki görsel ve ses. İtme, kayma gibi fiziğe dokunan her şey ayrıca işaretlendi.
- Ekranda yazı yok. Tek satırlık Amca repliği konuşma balonunda 1,5 sn durur, sonra gider. Menü yok, ayrı ekran yok.
- Bir koşuda en fazla 2 bulut.

---

## 1. Yıldırım
**An:**
- 0,0 sn: Amca iner. Bulut koyulaşır, alttan bir kez yanar.
- 0,4 sn: Amca'nın bıyığı iki yana dikilir (statik).
- 0,6 sn: Yıldırım Amca'yı ıskalar, yanındaki eski TV antenine düşer. Beyaz flaş 100 ms, sıcak renk, sıradaki kuleyi kapatmaz.
- 0,8 sn: Arka plandaki bütün pencerelerde televizyonlar aynı anda mavi ışıkla açılır.
- Sonraki 3 zıplama: bıyık diken diken kalır, zıplama izinde ince kıvılcımlar.

**Amca (biri seçilir):**
- "Iskaladı. Kırk yıldır ıskalıyor."
- "Dedim. Kimse dinlemedi."
- "Bıyık şarj oldu."

**Sonuç kartı:** "Yıldırım ıskaladı. Kenar ıskalamadı."

**Mahalle:** Bütün pencerelerde ekranlar yanar. Bir adam kumandaya bakar, sonra Amca'ya bakar, kumandayı bırakır.

**Onay:** Yok. (Kıvılcım izi yalnız görsel.)

## 2. Kar
**An:**
- 0,0 sn: Amca iner. Bulut yalnız bu kuleye lapa lapa kar bırakır. Yan kulelerde hava aynı.
- 0,5 sn: Çatı beyazlanır. Terlikler karda iki iz bırakır.
- 0,8 sn: Kar bıyığa konar; bıyık bembeyaz. Amca bir an yaşlanmış görünür.
- 1,2 sn: Amca bıyığını silkeler. Kar kediye düşer.

**Amca:**
- "Bıyık ağardı. Zaten ağarıktı."
- "Terlikle kar. Plan buydu."
- "Aralık. Tamam. Kabul."

**Sonuç kartı:** "Terlikle karda yürüdün. Sonra yürümedin."

**Mahalle:** Karşı balkondaki adam kürek alır. Kendi balkonuna bakar; kar yok. Küreği geri koyar.

**Onay:** [ONAY İSTER: karlı çatıda kısa kayma — iniş fiziği] Görsel alternatif: yalnız Amca'nın kollarını açıp dengeye geldiği 0,3 sn'lik animasyon; konumu değişmez.

**Mevsim:** Kış modunda zaten kar var. Kışta bu bulut kar yerine **6. Tek Kulelik Ağustos**'a döner (aşağıda).

## 3. Rüzgâr
**An:**
- 0,0 sn: Amca iner. Bulutun altından yatay çizgiler geçer.
- 0,3 sn: Pijama balon gibi şişer. Amca bir an kocaman görünür.
- 0,6 sn: Yan çatıdaki çamaşır ipi boşalır. Çamaşırlar Amca'ya yapışır: başında yabancı bir kasket, omzunda çiçekli bir kombinezon.
- Sonraki 3 zıplama: Amca bunlarla gider. Üçüncüde rüzgâr geri alır.

**Amca:**
- "Bu benim değil."
- "İade etmiyorum."
- "Rüzgâr kombin yapmış."

**Sonuç kartı:** "Başkasının kombinezonuyla düştün."

**Mahalle:** Teyze pencereden boş mandallarına bakar. Sonra Amca'ya. Pencereyi yavaşça kapatır.

**Onay:** [ONAY İSTER: rüzgârın zıplamayı itmesi — fizik] Görsel alternatif: yalnız çamaşır ve şişen pijama; yörünge aynı kalır. Benim önerim alternatif.

## 4. Deprem — önerim: oyundan çıkarılsın
**Gerekçe:**
- İstanbul'da oynanan bir oyun bu. Oyuncunun önemli bir kısmı depremi yaşadı ya da her gün bekliyor. Bina sallanması, çatlak, toz görseli şakaya dönüşmez; oyuncu oyunu kapatır.
- Oyunun mizahı Amca'nın küçük yenilgilerinden gelir. Deprem küçük bir yenilgi değil; hangi replik yazılırsa yazılsın hafife alır ya da ağırlaştırır. Ortası yok.
- "Deprem" kelimesi oyunda hiç geçmesin.

**Yerine (aynı "her şey titredi" duygusu, binasız): Gök Gürültüsü**
- 0,0 sn: Amca iner. Bulut derin, uzun bir gürültü çıkarır. Kule kıpırdamaz.
- 0,4 sn: Yalnız küçük şeyler titrer: çay bardağı tabağında tıngırdar, saksı bir parmak kayar, kedinin tüyleri kabarır.
- 0,8 sn: Amca'nın gözlüğü burnunun ucuna iner. Amca onu parmağıyla iter.

**Amca:**
- "Bulut homurdandı. Ben de homurdanırım."
- "Sesini alçalt."
- "Benden huysuz çıktı."

**Sonuç kartı:** "Bulut homurdandı, sen düştün. Ayrı konular."

**Mahalle:** Pencerede bir adam çay bardağını tutar, gürültü bitene kadar bırakmaz.

**Onay:** Yok. Ekran sarsıntısı kullanılmaz; yalnız ses ve küçük nesneler.

---

## 5. Yeni: Kayıp Terlik Yağmuru
**Bulutun mantığı:** Şehirde kırk yılda kaybolan bütün tek terlikler bu buluttadır.

**An:**
- 0,0 sn: Amca iner. Buluttan terlikler yağmaya başlar. Tek tek. Hepsi farklı renk.
- 0,5 sn: Amca birini kapar, dener. Olmaz. Bir başkası. Olmaz.
- 1,0 sn: Amca bakar: hepsi sol ayak.
- 1,3 sn: Kedi bir terliği ağzına alır, sahiplenir.
- Terlikler küçük, iniş yüzeyini kapatmaz; çatıda en fazla 4 tane durur.

**Amca:**
- "Hepsi sol."
- "Kırk yılın tekleri."
- "Sağlar nerede, onu söyle."

**Sonuç kartı:** "Eşini bulamadın. Terliğin de."
(Bu satır, koşunun sonunda zaten ekrana çarpan terlikle birlikte okunur.)

**Mahalle:** Pencereler tek tek açılır. Biri kendi kayıp terliğini tanır, süpürge sapıyla çatıdan çekmeye çalışır. Ulaşamaz.

**Onay:** Yok.

## 6. Yeni: Tek Kulelik Ağustos (kış ve yağmur mevsiminde)
**Bulutun mantığı:** Bulut bir kez de olsa Amca'ya "hava bozacak" demediği bir gün borçlu.

**An:**
- 0,0 sn: Amca karlı ya da ıslak şehirde iner. Bulut ikiye açılır.
- 0,3 sn: Yalnız bu kuleye sarı, sıcak ışık düşer. Kar erir, çatı kurur.
- 0,6 sn: Çatıda katlanır bir sandalye belirir. Kedi hemen güneşe yatar.
- 1,2 sn: Amca pijamasına bakar, ilk kez mevsime uygun giyinmiştir.
- Sonraki zıplamada Amca yine soğuğa çıkar; bıyığında bir tane kar tanesi.

**Amca:**
- "Terlik nihayet haklı çıktı."
- "Bir dakikalık ağustos. Yeter."
- "Şikâyet etmeyeceğim. Henüz."

**Sonuç kartı:** "Terliklerin bir kere mevsime uydu."

**Mahalle:** Karlı pencerelerden eller uzanır, sıcağa doğru açılır. Kimse bir şey demez.

**Onay:** Yok.

**Mevsim:** Kar, kış, sonbahar, yağmur sürümlerinin hepsinde çalışır; ışık hep aynı, eriyen şey değişir (kar, yaprak, su birikintisi).

---

## Favorim
**Kayıp Terlik Yağmuru.**
- Oyunun kendi nesnesinden çıkıyor: koşu terlikle bitiyor, bulut da terlik yağdırıyor. Ayrı bir dünya kurmaya gerek yok.
- Şaka tek bakışta anlaşılıyor: Amca dener, olmaz, hepsi sol. Okuma yok.
- Fiziğe dokunmuyor, haksız düşüş yok, onay gerekmiyor.
- Mevsimden bağımsız; her havada yağabilir.

İkinci tercihim **Yıldırım**: ıskalayan yıldırım ve aynı anda açılan televizyonlar, istenen afetler içinde en temiz görsel şaka.

Rolün: bağımsız ikinci görüş (Codex). Yalnız markdown metnini yanıt olarak ver.
