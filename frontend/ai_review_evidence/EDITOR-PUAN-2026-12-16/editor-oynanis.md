# Oynanış editörü raporu — Byzantion (2026-12-16)

Yöntem: Kodu okudum (`app/index.tsx`, `src/game/*`). Mağaza görsellerine, ham ekranlara ve kliplerden ffmpeg ile çıkardığım karelere baktım. Önceki tur raporunu okudum (`ai_review_evidence/EDITOR-INCELEME-2026-12-08/RAPOR.md`, oynanış 7,3).
**Gerçek cihazda oynamadım. Sesleri dinlemedim.** Elle hissedilen şeyleri (zamanlama, titreşim) koddan çıkardım. Bunları "doğrulanmadı" diye işaretledim.
Hiçbir dosyayı değiştirmedim. Fizik ve zorlukla ilgili her madde yalnız öneridir ve kullanıcı onayı ister.

## Puan tablosu

| Başlık | Puan |
|---|---|
| 1. Tek dokunuş hissi | 8 |
| 2. Şarj okunurluğu | 6 |
| 3. Tam isabet ve seri ödülü | 4,5 |
| 4. Zorluk eğrisi ve ilk dakikalar | 6 |
| 5. İksir ve bulut/yıldırım | 5,5 |
| 6. Tekrar oynatma | 7 |
| 7. Cezaların adaleti | 6,5 |
| 8. Satılık karakterlerin oynanışa etkisi | 8 |
| **Genel (çekirdek döngü ağırlıklı)** | **6,7** |

Genel puanda 1, 2, 3 ve 7. başlıklar iki kat sayıldı. Çünkü oyuncu her 2 saniyede bir bunları yaşıyor.

---

## 1. Tek dokunuş hissi — 8

**Güzel olan**
- Tek kural var: bas, tut, bırak. Menüden sonra ilk ekranda "Basılı tut… bırak, zıpla!" yazıyor (`app/index.tsx:6449`, `ham/iphone/01-ziplama-mafya.png`). Öğrenmek için başka bir şey gerekmiyor.
- İniş sağlam ve dürüst. Ayak tabanları uçuş yolunda süpürülerek kontrol ediliyor (`src/game/landing.ts`). Görünmez kenar ya da aşağıdan yapışma yok. Oyuncu "haksız düştüm" demez.
- İniş tepkisi düşüşün sertliğine göre değişiyor. Kısa zıplamada hafif, uzun düşüşte derin çömelme var (`app/index.tsx:4714-4727`). Kenara inince karakter sallanıyor (`4779-4789`). Bu, "kıl payı" anını gösteriyor.
- Kule arası boşluk, tam güçle gerçekten ulaşılabilir olacak şekilde üretiliyor (`procedural-course.ts`, `reachableGap` ve `reachReserve 0.06`). Ulaşılamayan kule çıkmıyor.

**Olmamış olan**
- Tam şarj 0,45 saniyede doluyor (`config.ts`, `maxChargeDuration`). Kullanışlı basış aralığı çok dar: 0 ile 450 ms arası. Ardından 500 ms'lik "aşırı basış" penceresi açılıyor. Telefonda dokunuş gecikmesiyle bu dar aralık sinir bozucu olabilir. **Doğrulanmadı**, çünkü cihazda oynamadım.
  - *Öneri (onay ister):* Fiziği değiştirmeden, 30 koşuluk bir cihaz kaydıyla basış sürelerinin dağılımını ölçün (`perfKayit.ts` zaten var). Basışların çoğu 150 ms'nin altında toplanıyorsa `maxChargeDuration` için 0,5–0,55 sn denensin.

## 2. Şarj okunurluğu — 6

**Güzel olan**
- Her karakterin 9 karelik şarj pozu var. Amca, Mafya, Cadı, Korsan ve Dansçı'da çömelme oranı aynı (`cadi-pozlar.ts`: boy 1115'ten 773'e iniyor, ~%31). Hangi karakter seçilirse seçilsin şarj aynı biçimde okunuyor.
- Aşırı basış penceresinde karakter titriyor ve geriliyor (`ChargePoses.tsx:147`, `strain`). "Patlamak üzere" anı görünür.
- Sisli bölümde basılı tutarken hedef kulenin kenarı yanıyor (`app/index.tsx:5370-5374`). Bu iyi bir "şarj sırasında bilgi" örneği.

**Olmamış olan**
- Şarj çubuğu kapalı (`app/index.tsx:772`, `SARJ_CUBUK_ON = false`; kullanıcı kararı, `GAME_STUDIO.md:2299`). Şarj yalnız pozdan okunuyor. Oyuncu %40 ile %60 arasındaki farkı pozdan seçemez. Bu yüzden düşüşten ders çıkarmak zorlaşıyor.
- Düşüş nedeni yazısı da kapalı (`ipucu.ts`, `DUSUS_YAZI_ON = false`, kullanıcı 2026-12-05). İlk 5 oyundan sonra oyuncu az mı çok mu bastığını hiçbir yerden göremiyor (`IPUCU_MAX = 5`).
- "Tam kıvam" penceresi 750–950 ms arasında (`app/index.tsx:689-691`). Bu pencere hiçbir yerde gösterilmiyor. Oyuncu bu bonusu kazara bulur.
  - *Öneri:* Çubuk istenmiyorsa, bırakıştan sonra 0,4 saniye ayak altında ince bir "basış izi" gösterilsin: kısa bir yay ve ucunda hedefe göre "az/çok" rengi. Yazı yok, yalnız çizim. Kullanıcının "yazıyı kaldır" kararına uyar.

## 3. Tam isabet ve seri ödülü — 4,5

**Güzel olan**
- Seri sesi her tam isabette bir nota yükseliyor, 5. basamakta sabitleniyor ve ıskalayınca sıfırlanıyor (`sfx.ts:206-209`, `app/index.tsx:2773-2774`). Bugün seçilen yeni çalgı sesiyle bu en güçlü "akış" geri bildirimi olabilir. **Sesi dinlemedim.**
- Tam isabette parçacık patlaması ve hafif titreşim var (`app/index.tsx:4744-4748`, `2775-2777`). İkinci tam isabetten itibaren beden pozu da geliyor (`2747`).

**Olmamış olan**
- **Tam isabet puan vermiyor.** `scorePerfectBonus: 0` (`config.ts`, REFERENCE_TRIAL dalı). Yazı da çıkmıyor: iniş etiketi yalnız birden fazla kule atlanınca gösteriliyor (`app/index.tsx:2778`). Seri, skora ve rekora hiç dokunmuyor. Oyuncu bunun bir hedef olduğunu anlamaz.
- **Tam isabet çok kolay ve dengesiz.** Tolerans merkezden ±22 birim, yani 44 birimlik bir şerit (`config.ts`, `perfectTolerance`). Dar kuleler 38–46 birim geniş. Yani dar kulede neredeyse her iniş tam isabet sayılıyor. Geniş kulede (76–96) bu oran yarı yarıya. Ödül zor anda değil, şans eseri geliyor.
- Puanı asıl taşıyan şey kule atlamak. İki kule atlamak 4 puan, iki ayrı zıplama 2 puan (`app/index.tsx:2615-2618`). Bu iyi bir risk/ödül, ama tam isabetle bağı yok. Oyuncuya iki ayrı ve birbirinden kopuk "ustalık" sinyali veriliyor.
  - *Öneri (skor değişikliği, onay ister):* Tam isabete puan verilmesin, ama seri bir çarpana bağlansın. Örnek: 3'lü seriden sonra sıradaki çoklu atlamaya +1 eklensin. Ya da tolerans kule genişliğine oranlansın (genişliğin %30'u gibi). Böylece dar kuledeki tam isabet de bir şey ifade eder.
  - *Onaysız öneri:* 3. seriden itibaren skorun yanında küçük bir "×3" sayacı gösterilsin. Seri bozulunca sönsün. Puan değişmez, ama seri görünür bir hedef olur.

## 4. Zorluk eğrisi ve ilk dakikalar — 6

**Güzel olan**
- İlk 14 kule yalnız geniş kulelerden oluşuyor, dar kule 29. kuleden önce yok (`config.ts`, `EASY_START`, `noNarrowBeforeId: 29`). Yeni oyuncu ilk dakikada ölmüyor.
- Zorluk her durakta bir basamak artıyor (`stops.ts`, `stopDifficulty`). Durak kulesi geniş bir "nefes molası" oluyor (`procedural-course.ts`, `breath`). Ritim mantıklı.
- İlk 5 oyunda "evlat" ipuçları geliyor (`ipucu.ts`). Kısa ve düz; doğru öğretiyor.

**Olmamış olan**
- **Geç boşluklar erken boşluklardan dar.** `gapEarly` 110–340, `gapLate` 140–260 (`config.ts`, `EXPERIMENTAL_COURSE` dalı). Zorluk arttıkça en uzun boşluk kısalıyor ve boşluklar birbirine benziyor. Tur 7'deki "41–44. kuleler neredeyse bitişik" bulgusunun kaynağı muhtemelen bu (`EDITOR-INCELEME-2026-12-08/RAPOR.md`). Zorluk yalnız dar kuleden ve yükseklik farkından geliyor.
- **Zorluk 60. kulede bitiyor** (`DIFFICULTY_CAP_STOP = 4`). Kartpostal albümü 180. kuleye kadar sürüyor. 60 ile 180 arası, zorluk açısından düz bir 120 kule.
- **İlk 20 kulede çok fazla tanıtım var.** 4. kuleden itibaren iksir çıkabiliyor (`kurukafa.ts`, `SKULL_MIN_ID = 4`). İlk bulut 4–6. kulede (`BulutYildirim.tsx`). 5. kulede "Mahalle girişi" bandı ve ilk kedi var. İlk inişten sonra hava duyurusu, 17. kulede "Sis bastı!". Rehber kedi de baştan beri var. Tek tuşlu bir oyunda ilk dakikada 5–6 bant çıkıyor. **Cihazda süre ölçülmedi.**
  - *Öneri (kule üretimi, onay ister):* `gapLate.max` 300–320 yapılsın. Ya da boşluk aralığı daralmasın, yalnız alt sınır yükselsin. Zorluk tavanı 6–8. durağa çekilsin.
  - *Onaysız öneri:* İlk 3 oyunda iksir ve bulut 15. kuleden (ilk duraktan) sonra başlasın. Böylece ilk oyunda tek kural öğretilir; yenilikler sonraki oyunlarda sırayla açılır.

## 5. İksir ve bulut/yıldırım — 5,5

**Güzel olan**
- İksir kule dizisini bozmuyor. Yerleşim ayrı bir karmayla seçiliyor (`kurukafa.ts`). Aynı haritada herkes aynı etkiyi alıyor; bu yarış için adil.
- Etki süresi Amca'nın başındaki rozette tek sayaçla gösteriliyor (`app/index.tsx:2840-2843`). Önceki turdaki tekrar eden sayı sorunu düzeltilmiş.
- Yıldırım güzel bir şaka. Kömür Amca, diken bıyık ve "Yıldırım 17 kez ıskaladı" satırı (`app/index.tsx:6590`, `klip/02-fazla-basis-dusus.mp4` bitiş kartı) hikâye üretiyor. Işık hassasiyeti için flaşlar arası en az 2 sn bekleniyor (`BULUT_FLAS_ARA_MS`). Bu doğru bir karar.

**Olmamış olan**
- **İksirin rengini oyuncu seçemiyor.** Renk 600 ms'de bir değişiyor (`IKSIR_RENK_MS`). İksire havada, bırakıştan 0,3–0,6 sn sonra değiliyor ve uçuşta yön verilemiyor. "Kırmızıyken al, maviyken al" tanıtımı (`app/index.tsx:2720`) beceri vaat ediyor ama sonuç pratikte yazı-tura. **Cihazda doğrulanmadı.**
- İksir doğal yayın 180–330 birim üstünde duruyor (`SKULL_LIFT_MIN/MAX`). Hız ve yükseklik birlikte arttığı için, iksiri almak hedef kuleyi aşmak demek olabilir. **Doğrulanmadı.** Kanıt ekranında Amca iksire hedef kulenin çok üstünde değiyor (`ham/iphone/02c-iksir-telefon-degme.png`).
- **Yıldırımın gerçek bir sonucu yok, ama neredeyse her seferinde çarpıyor.** İnişten 850 ms sonra çarpıyor (`BULUT_BEKLE_MS`). Normal bir oyuncu inişten sonra bakar ve 0,2–0,4 sn basar. Bu da çoğu zaman 850 ms'yi geçer. Yani "fazla beklersen" değil, "neredeyse hep" çarpıyor. Puan ve fizik değişmiyor (`BulutYildirim.tsx` başlığı, `app/index.tsx:4116`). Tehdit büyük görünüyor ama boş.
- Yıldırım oyuncu şarj ederken de çarpıyor (`app/index.tsx:4122`, `CHARGING` dahil). Tam basış anında flaş ve sert titreşim geliyor. Zamanlamayı bozabilir. **Doğrulanmadı.**
  - *Öneri (iksir):* Renk, bırakış anında kilitlensin ve iksirin etrafında hemen o renkte bir halka görünsün. Ya da her iksir tek renkli olsun ve oyuncu almak ya da kaçmak arasında seçsin. İkisi de fizik değiştirmez.
  - *Öneri (bulut):* Şarj sırasında çarpma olmasın; çarpma şarj bitene kadar ertelensin. Bekleme 1,2–1,5 sn'ye çıksın ve buluttan "geliyor" uyarısı verilsin (titreyen anten, kısa çıtırtı). Böylece kaçınılabilir bir tehdit olur. Ceza istenmiyorsa böyle kalabilir, ama "çabuk zıpla" baskısı ancak kaçınılabilirse anlam kazanır.

## 6. Tekrar oynatma — 7

**Güzel olan**
- Düşünce boş yere dokunmak "Bir daha" sayılıyor (`ipucu.ts`, `HIZLI_TEKRAR_MS = 400`). Tekrar zahmetsiz.
- Uzun vadeli hedefler çeşitli: 12 durak kartpostalı (`postcards.ts`), 12 kedi defteri (`mahalle.ts:143`), günlük durak hedefi (`stops.ts`, `gununHedefDuragi`), Game Center sıralaması ve haftalık tablo (`app/index.tsx:150-157`), arkadaşı geçince bant ve bayrak (`2620-2632`).
- Bitiş kartı bir sonraki hedefi gösteriyor: "Bebek'e 11 kule kaldı" ve ilerleme çubuğu (`klip/02-fazla-basis-dusus.mp4` son kareler). Bu "bir daha" dedirten en güçlü şey.
- Günlük hedef rekora göre ayarlanıyor. Yeni oyuncuya Harem, ilerlemiş oyuncuya rekorun bir üst durağı veriliyor. Ulaşılabilir bir hedef.

**Olmamış olan**
- Kedi defteri hızlı bitiyor: 12 ad var ve kedi kulelerin ~%11'inde çıkıyor (`mahalle.ts:130`). Birkaç uzun koşuda tamamlanır. Kart ve kedi bitince geriye yalnız rekor kalıyor.
- Günlük hedefin ödülü yalnız bir bildirim (`app/index.tsx:2573`). Gün serisi yok. Yarın gelmek için bir sebep yok.
- Canlı yarış Game Center'da rakip istiyor (`canli.ts`). Oyuncu sayısı azken eşleşme bulmak zor olabilir. **Doğrulanmadı.**
- Bitiş kartında 8–9 satır var: skor, önceki rekor, yıldırım satırı, rota, lakap, kartpostal listesi, söz ve üç düğme (`klip/02` son kare). Asıl hedef olan "Bebek'e 11 kule" kalabalıkta kayboluyor.
- Oyun sonu iğneleri arasında "Sil bu oyunu. Sana göre değil." ve "Bu skorla bi daha gelme." var (`copy.ts`). Kullanıcı bu tonu onayladı. Ama ilk oyunlarda, henüz bağlanmamış bir oyuncuya bu sözler bırakma sebebi olabilir.
  - *Öneri:* Günlük hedefe bir gün serisi eklensin (menüde "3 gün üst üste"). Kod küçük, puan değişmez. İlk 3 oyunda "sil/gelme" içeren iğneler havuzdan çıkarılsın. Bitiş kartında rota satırı en üste alınsın, yıldırım ve lakap satırları küçültülsün.

## 7. Cezaların adaleti — 6,5

**Güzel olan**
- Düşmenin tek sebebi oyuncunun basışı. Rastgele ölüm yok. Yıldırım ve iksir öldürmüyor.
- Aşırı basış öldürmüyor; tam güçle fırlatıyor (`app/index.tsx:685-688`). Uzak kuleye inmek hâlâ mümkün.
- Düşüş sahneleri her karakterde farklı ve komik: terlik, cam çatlağı, BÜYÜ HATASI ekranı (`TerlikFirlat.tsx:103-107`). Ceza anı eğlenceye dönüşüyor.

**Olmamış olan**
- **"Tam kıvam" ölümcül zıplamada da ödül veriyor.** +2 puan bırakış anında ekleniyor (`app/index.tsx:2788-2794`), iniş beklenmiyor. Klipte 94'ten 96'ya çıkıyor, "Tam kıvam! +2" çıkıyor, aynı zıplamada düşüyor ve kartta 96 rekor olarak yazıyor (`TANITIM-GORSEL-2026-12-15/klip/02-fazla-basis-dusus.mp4`). Önce övgü sonra ölüm karışık bir sinyal veriyor. Ayrıca son zıplamada bedava +2 alınıyor.
- Düşüşten bitiş kartına ~1,7 sn terlik sahnesi var (`TerlikFirlat.tsx`, `TERLIK_KART_MS`), artı düşüş süresi. Bu sahne atlanamıyor. Hızlı tekrar oynayan oyuncu her ölümde 2 saniyeden fazla bekliyor. **Cihazda ölçülmedi.**
  - *Öneri (skor, onay ister):* Tam kıvam bonusu inişte verilsin. Düşerse "Tam kıvam!" yazısı yerine yalnız patlama tepkisi kalsın.
  - *Onaysız öneri:* Terlik sahnesinde 0,6 sn'den sonra dokunmak sahneyi atlayıp kartı açsın.

## 8. Satılık karakterlerin oynanışa etkisi — 8

**Güzel olan**
- Satılık karakterlerin hepsi yalnız görünüş. Çarpışma kutusu, fizik ve puan aynı (`karakter.ts` başlığı). Parayla güç satılmıyor; sıralama ve canlı yarış adil kalıyor.
- Her karakterin aşırı basış ve düşüş tepkisi kendine özgü: "Mallar gitti!", "Yaktın süpürgeyi!", "Peruğum gitti!" (`app/index.tsx:2799-2800`). Aynı kural, farklı şaka. Tekrar oynamaya küçük bir çeşit katıyor.
- Gaz yalnız Amca'da; kural kodda da korunuyor (`app/index.tsx:2798`, yıldırım pıt'ı `4110`).

**Olmamış olan**
- Cadı'nın dönen çalısı ve Dansçı'nın büyüyen afrosu şarj sırasında silueti büyütüyor (`CadiCali.tsx:31`, `DiskoPeruk.tsx:9-14`). Bu, şarj pozunun okunmasını zorlaştırabilir ya da hedef kulenin üstünü örtebilir. **Doğrulanmadı;** şarjın en dolu karesi cihazda kontrol edilmedi.
- Satın almak için oyun içinde bir "an" yok. Karakter yalnız menüde görülüyor (`04-karakterler.png`).
  - *Öneri:* Cadı ve Dansçı için en dolu şarj karesinde silüet ile sonraki kule arasındaki boşluk bir ekran görüntüsüyle kontrol edilsin. Satış için bkz. aşağıdaki "satışı en çok artıracak 1 şey".

---

## En iyi 3 şey
1. **Dürüst iniş ve tek kural.** Süpürülen ayak kontrolü, ulaşılabilir kule garantisi ve rastgele ölüm olmaması (`landing.ts`, `procedural-course.ts`). Oyuncu düşünce kendini suçlar, oyunu değil.
2. **Rota ve durak yapısı.** Kadıköy'den Karadeniz'e 12 durak, kartpostal ve "Bebek'e 11 kule kaldı" satırı, sonsuz bir koşuya bir yolculuk hissi veriyor (`stops.ts`, `postcards.ts`).
3. **Komik ceza anları.** Terlik, BÜYÜ HATASI, kömür Amca ve karakterlere özel patlamalar. Ölüm anı sinir yerine gülümseme üretiyor.

## En acil 3 düzeltme
1. **Tam isabeti anlamlı yap.** Şu an puan vermiyor, yazısı çıkmıyor ve dar kulede kendiliğinden oluyor (`config.ts`: `scorePerfectBonus 0`, `perfectTolerance 22`). En az: 3'lü seriden sonra görünür bir seri sayacı (onaysız). Daha iyisi: tolerans kule genişliğine oranlansın ve seri çoklu atlama bonusuna bağlansın (onay ister).
2. **"Tam kıvam" +2'yi inişe taşı.** Ölümcül zıplamada övgü ve puan veriyor (`app/index.tsx:2788`, `klip/02`). Skor kuralı olduğu için onay ister; düzeltmesi küçük.
3. **İksir ve yıldırımı kaçınılabilir yap.** İksir rengi bırakışta kilitlensin ve gösterilsin. Yıldırım şarj sırasında çarpmasın ve önceden uyarı versin. Böylece iki mekanik "olan bir şey" olmaktan çıkar, "oyuncunun karar verdiği bir şey" olur. Fizik değişmez.

## Satışı en çok artıracak 1 şey
**Bitiş kartında karakteri denetme anı.** Her 5. oyun sonunda kartta bir satılık karakterin o anki düşüşe karşılık gelen tepkisi 2 saniyelik bir önizleme olarak gösterilsin. Örnek: "Mafya ile düşseydin: polis gelirdi." Altında tek bir "Dene" düğmesi olsun ve bir sonraki koşu ücretsiz o karakterle oynansın. Karakterler yalnız görünüş sattığı için alıcıyı ikna edecek şey kendi düşüşünü o karakterle görmek. Şu an bu yalnız menüde, oyuncu oraya bakmıyor. Bu fikir test edilmedi; satış etkisi tahmindir.
