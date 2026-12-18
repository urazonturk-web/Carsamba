# Oynanış editörü raporu, ikinci tur — Byzantion (2026-12-18)

Yöntem: İlk tur dosyamı okudum (`EDITOR-PUAN-2026-12-16/editor-oynanis.md`, genel 6,7). Kodu kontrol ettim (`app/index.tsx`, `src/game/config.ts`, `kurukafa.ts`, `BulutYildirim.tsx`, `TerlikFirlat.tsx`, `copy.ts`, `ipucu.ts`, `KarakterKart.tsx`). Ölçüm dosyalarını okudum (`TAM-ISABET-OLCUM-2026-12-18/cikti.txt`, `ZORLUK-EGRISI-2026-12-17/sim_zorluk_egrisi-cikti.txt`). Yeni tanıtım videosundan 16 kare çıkardım (`VIDEO-DENEME-2026-12-18/cikti/mafya-polis-yazisiz.mp4`).
**Gerçek cihazda oynamadım. Sesleri dinlemedim.** Elle hissedilen her şey "doğrulanmadı" diye işaretli. Video bir simülatör kaydı ve bot oynuyor.
Hiçbir oyun dosyasını değiştirmedim. Fizik, skor ve zorluk maddeleri yalnız öneridir.

## İlk turdaki düzeltmeler yapıldı mı?

| İlk tur önerisi | Durum | Kanıt |
|---|---|---|
| Tam isabet görünür olsun (seri sayacı) | **Yapıldı** | `app/index.tsx:2791-2797`: ilk tam isabette ve 3'lü seriden sonra "Tam isabet ×N". Videoda ×4…×9 görünüyor. |
| Tam kıvam +2 inişte verilsin | **Yapıldı** | `app/index.tsx:1339-1341`, `2808` (`kivamRef`), puan `2626-2631` inişte ekleniyor. |
| İksir rengi bırakışta kilitlensin | **Yapıldı** | `app/index.tsx:3983` (`cancelAnimation(iksirFaz)` bırakışta), `2151-2160`. Halka yok, renk yalnız durarak sabit. |
| Karakteri denetme anı (satış) | **Kısmen** | Menüde "▶ Önizle" var (`KarakterKart.tsx:83-102`). Bitiş kartında yok. |
| Tam isabete puan / oranlı tolerans | Yapılmadı (ölçüldü, kullanıcı değiştirmedi) | `config.ts:198` `scorePerfectBonus: 0`, `perfectTolerance: 22`. |
| Yıldırım şarj sırasında çarpmasın, uyarı versin | **Yapılmadı** | `app/index.tsx:4115` hâlâ `CHARGING` dahil; `BULUT_BEKLE_MS = 850` (`BulutYildirim.tsx:24`). |
| Terlik sahnesi atlanabilsin | **Yapılmadı** | `TerlikFirlat.tsx:13` `TERLIK_KART_MS = 1700`, atlama kodu yok. |
| İlk 3 oyunda sert iğneler çıkmasın | **Yapılmadı** | `copy.ts:18`, `31`, `72`: tüm havuzdan rastgele seçiliyor. |
| Gün serisi | **Yapılmadı** | Kodda gün serisi yok. |
| Geç boşluk / zorluk tavanı | Yapılmadı; yerine kolay başlangıç ve tırmanış tavanı geldi | `config.ts:291` `gapLate.max 260`, `stops.ts:33` `DIFFICULTY_CAP_STOP = 4`; `config.ts:299-303` kolay başlangıç, `maxClimb: 220`. |
| İlk dakikada az tanıtım | **Yapılmadı** | `kurukafa.ts:30` `SKULL_MIN_ID = 4`. Videoda 4. kulede bulut, 5'te "Mahalle girişi", 7'de "Bıdık ile tanıştın!" var. |

## Puan tablosu

| Başlık | Önceki | Şimdi |
|---|---|---|
| 1. Dokunuş | 8 | 8 |
| 2. Şarj okunurluğu | 6 | 6 |
| 3. Tam isabet | 4,5 | 6 |
| 4. Zorluk ve ilk dakikalar | 6 | 6,5 |
| 5. İksir / yıldırım | 5,5 | 6,5 |
| 6. Tekrar oynatma | 7 | 7 |
| 7. Ceza adaleti | 6,5 | 7,5 |
| 8. Karakterler | 8 | 8,5 |
| **Genel (1, 2, 3, 7 iki kat)** | **6,7** | **7,0** |

Hesap: (8+6+6+7,5)×2 + 6,5+6,5+7+8,5 = 83,5; 83,5 / 12 = 6,96.

---

## 1. Dokunuş — 8 (önceki 8, değişmedi)

**Güzel olan**
- Tek kural aynı: bas, tut, bırak. İniş ayak süpürmesiyle dürüst (`src/game/landing.ts`).
- En dar iniş penceresi büyüdü. Yukarı tırmanış tavanı 220 oldu; en kötü kulede pencere ~5 ms'den ~30 ms'ye çıktı (`config.ts:296-298`, kanıt `TEST-BOT-2026-12-17`). Bu, "haksız düştüm" anlarını azaltır.

**Olmamış olan**
- Tam şarj hâlâ 0,45 sn (`config.ts:35`). İniş penceresi medyanı dar kulede 55 ms, geniş kulede 89 ms (`TAM-ISABET-OLCUM-2026-12-18/cikti.txt`). Bu, bir dokunuş oyunu için sıkı. Cihaz gecikmesi eklenince nasıl hissettirdiği **doğrulanmadı**.
  - *Öneri (onay ister):* 8 TestFlight testçisinin basış sürelerini toplayın (`perfKayit.ts` var). Basışların çoğu 150 ms altındaysa `maxChargeDuration` 0,5 denensin.

## 2. Şarj okunurluğu — 6 (önceki 6, değişmedi)

**Güzel olan**
- Tam kıvam artık inişte yazıyor: "+N Tam kıvam" (`app/index.tsx:2797-2798`). Oyuncu bonusu düştüğü zıplamada görmüyor, anlamı netleşti.

**Olmamış olan**
- Şarj çubuğu kapalı (`app/index.tsx:771`), düşüş yazısı kapalı (`ipucu.ts:21`), ipucu 5 oyunda bitiyor (`ipucu.ts:4`). Bunlar kullanıcı kararı. Ama 6. oyundan sonra oyuncu az mı çok mu bastığını yalnız düşüş sahnesinden çıkarıyor.
  - *Öneri:* Yazısız bir "basış izi": bırakıştan sonra 0,4 sn ayak altında kısa bir yay. Az ise kısa, çok ise kulenin ötesine uzar. Fizik değişmez.

## 3. Tam isabet — 6 (önceki 4,5, +1,5)

**Neden arttı:** Seri artık görünüyor ve ilk turdaki iddiam ölçümle düzeltildi.

**Güzel olan**
- "Tam isabet ×N" sayacı 3'lü seriden sonra çıkıyor (`app/index.tsx:2791-2797`). Videoda ×4'ten ×9'a yükseliyor ve ekranın en okunur yazısı bu (karelerde 0,3–10 sn). Marimba merdiveniyle birlikte seri artık bir hedef. **Ses dinlenmedi.**
- İlk turda "dar kulede neredeyse her iniş tam isabet" demiştim. Ölçüm %44 çıktı (`TAM-ISABET-OLCUM-2026-12-18/cikti.txt`). İddiam abartılıydı; dengesizlik var ama küçük.

**Olmamış olan**
- Tam isabet hâlâ puan vermiyor (`config.ts:198`). Videoda 9 tam isabet ve skor 9 (karelerde "9 · REKOR 9"). Yani ×9 seri, sıradan 9 inişle aynı puan. Seri sayacı ödül vaat ediyor, skor vermiyor.
- Tam isabet basış penceresi her genişlikte ~24 ms (aynı ölçüm). Dar kulede şeridin %44'ü, geniş kulede %27'si. Fark küçük ama ters yönde: zor kulede ödül daha kolay.
  - *Öneri (skor, onay ister):* Tam isabete tek başına puan verilmesin. 5'li seriye ulaşınca bir kez +3 verilsin ve sayacın yanında "+3" çıksın. Rekoru az etkiler, seriyi hedef yapar.
  - *Onaysız öneri:* Oyun sonu kartında "En uzun seri: 7" satırı. Puan değişmez, seri hatırlanır.

## 4. Zorluk ve ilk dakikalar — 6,5 (önceki 6, +0,5)

**Neden arttı:** Kolay başlangıç ölçülerek eklendi.

**Güzel olan**
- Kolay başlangıç (A+B): ilk 3 durakta kule ×1,5/1,3/1,15 geniş, boşluk ×0,7/0,8/0,9 (`config.ts:299-303`, `procedural-course.ts:132-133`). Simülasyonda orta oyuncunun beklenen skoru 3,5'ten ~8'e çıkıyor (`ZORLUK-EGRISI-2026-12-17/sim_zorluk_egrisi-cikti.txt`, "A+B gercek-uretici"). Doğru yer: yeni oyuncu ilk durağı görmeden bırakıyordu.
- Kolay başlangıç 4. duraktan sonra kendiliğinden kalkıyor. Yarış ve sıralama için herkes aynı haritayı görüyor.

**Olmamış olan**
- Kolay başlangıç yalnız `EXPO_PUBLIC_KOLAY_BASLANGIC=1` ile derlenen pakette açık (`config.ts:302`). Build 40 böyle derlendi (`AI_REVIEW.md`, TESTFLIGHT-40). Ama varsayılan kod yolunda kapalı. Mağaza paketi bu bayrak unutulursa zor başlar.
  - *Öneri:* Test bitince bayrak koddan kalksın ve değer doğrudan `config.ts`'e yazılsın (kullanıcı kararı).
- İlk 8 kulede hâlâ çok şey oluyor. Videoda 4. kulede bulut, 5'te "Mahalle girişi", 7'de "Bıdık ile tanıştın! Kedi defteri: 4" bandı, 6'da yıldırım. Tek tuşlu bir oyunda bu kadar bant yeni oyuncuyu dağıtır. Gerçek oyuncuda ne kadar sürdüğü **doğrulanmadı**.
  - *Onaysız öneri:* İlk 3 oyunda bulut ve iksir ilk duraktan (15. kule) sonra başlasın.
- Zorluk tavanı 60. kulede (`stops.ts:33`) ve `gapLate.max` 260 (`config.ts:291`) değişmedi. Uzun koşuda 60–180 arası düz kalıyor.

## 5. İksir / yıldırım — 6,5 (önceki 5,5, +1)

**Neden arttı:** İksir rengi artık oyuncunun bıraktığı andaki renk.

**Güzel olan**
- İksir rengi parmak kalkınca duruyor ve uçuş boyunca sabit (`app/index.tsx:3983`), inişte döngü kaldığı yerden sürüyor (`4837`). Yazı-tura beceriye döndü: kırmızıyken bırakırsan kırmızı.
- Yıldırım videoda iyi duruyor: yarı hızda sarı şimşek ve parlama (3,3–4 sn kareleri). Işık hassasiyeti için iki flaş arası 2 sn duruyor (`BULUT_FLAS_ARA_MS`).

**Olmamış olan**
- Yıldırım hâlâ şarj ederken çarpıyor (`app/index.tsx:4115`, `PHASE.CHARGING` dahil). Rigid titreşim tam basış sırasında geliyor (`4127-4130`). Zamanlamayı bozabilir. **Doğrulanmadı.**
- 850 ms bekleme değişmedi (`BulutYildirim.tsx:24`). Videoda bot hızlı oynuyor ama yine de 6. kulede çarpıyor. Normal oyuncuda neredeyse her bulutta çarpar. "Fazla beklersen" kuralı pratikte "her zaman" oluyor.
  - *Öneri:* Şarj sırasında çarpma ertelensin, parmak kalkınca da iptal olsun. Bekleme 1,2 sn olsun. Fizik ve puan değişmez.
- Bırakıştan sonra seçilen rengi gösteren bir işaret yok. Oyuncu iksire değene kadar hangi rengi kilitlediğini görmüyor. **Doğrulanmadı.**
  - *Öneri:* Bırakış anında iksirin çevresinde o renkte ince bir halka.

## 6. Tekrar oynatma — 7 (önceki 7, değişmedi)

**Güzel olan**
- Karaktere göre lakap (`AI_REVIEW.md`, KARAKTER-LAKAP) ve yeni rekor sesi eklendi. Her karakterle oyun sonu biraz farklı.
- Rekor bayrağı kulede görünüyor (videoda 8–9. kare, kırmızı "REKOR" bayrağı). Oyuncu rekorun nerede olduğunu koşu içinde görüyor; "bir daha" dedirten en güçlü şey bu.

**Olmamış olan**
- Gün serisi yok. Günlük hedefin ödülü hâlâ yalnız bildirim.
- Sert iğneler ("Sil bu oyunu. Sana göre değil.", "Bu skorla bi daha gelme.") ilk oyunlarda da çıkabiliyor (`copy.ts:18`, `31`, `72`). Yeni oyuncu için bırakma sebebi olabilir. Etkisi **doğrulanmadı**.
  - *Öneri:* İlk 3 oyunda iğne havuzundan "sil" ve "gelme" içerenler çıksın. Menüde "3 gün üst üste" sayacı.

## 7. Ceza adaleti — 7,5 (önceki 6,5, +1)

**Neden arttı:** Ölümcül zıplamada övgü ve puan sorunu kalktı.

**Güzel olan**
- Tam kıvam bonusu inişte veriliyor (`app/index.tsx:1339-1341`, `2808`, `2626`). Düşülen zıplama artık rekora +2 eklemiyor.
- Rastgele ölüm yok; yıldırım ve iksir öldürmüyor. Tırmanış tavanı en sert inişleri yumuşattı.
- Mafya düşüşü videoda komik: banknot cama yapışıyor, polis kelepçeyle geliyor (12–14 sn kareleri). Ceza anı paylaşılacak an oldu.

**Olmamış olan**
- Düşüş sahnesi atlanamıyor (`TerlikFirlat.tsx:13`, 1,7 sn, artı düşüş). Videoda düşüşten polise yaklaşık 2–3 sn geçiyor. Hızlı tekrar oynayan oyuncu her ölümde bekliyor. Cihazda **ölçülmedi**.
  - *Onaysız öneri:* 0,6 sn'den sonra dokunmak sahneyi atlasın ve kartı açsın.

## 8. Karakterler — 8,5 (önceki 8, +0,5)

**Neden arttı:** Önizle eklendi ve uçuşta kaybolma hatası düzeldi.

**Güzel olan**
- Karakter kartında "▶ Önizle" var (`KarakterKart.tsx:83-102`, `KarakterOnizle.tsx`). Alıcı satın almadan şakayı görüyor. Karakterler yalnız görünüş sattığı için doğru araç bu.
- Dansçı ve Mafya'nın uçuşta kaybolması düzeldi (`AI_REVIEW.md`, commit 1ddbf6c). Her karakterin kendi zıplama sesi var (**dinlenmedi**).
- Fizik ve puan tüm karakterlerde aynı. Sıralama adil.

**Olmamış olan**
- Cadı'nın çalısı ve Dansçı'nın peruğu şarjda silueti büyütüyor. Hedef kuleyi örtüp örtmediği hâlâ **doğrulanmadı**.
- Önizle yalnız menüde. Oyuncu düştüğü anda karakteri görmüyor.
  - *Öneri:* Bkz. "Satışı en çok artıracak 1 şey".

---

## En iyi 3 şey
1. **Tam isabet sayacı.** "Tam isabet ×9" ekranın en okunur yazısı oldu ve seriye hedef verdi (`app/index.tsx:2791-2797`, video 0,3–10 sn).
2. **Ölçerek karar verme.** Kolay başlangıç, tırmanış tavanı ve tam isabet şeridi simülasyonla ölçüldü (`ZORLUK-EGRISI-2026-12-17`, `TAM-ISABET-OLCUM-2026-12-18`, `TEST-BOT-2026-12-17`). Yanlış iddialar (benimki dahil) düzeldi.
3. **Mafya düşüşü.** Banknot ve polis, oyunun en paylaşılır anı (video 12–14 sn).

## En acil 3 düzeltme
1. **Yıldırım şarj sırasında çarpmasın** (`app/index.tsx:4115`). Tam basış anında flaş ve sert titreşim, oyuncuyu haksız düşürebilir. Fizik değişmez, küçük bir koşul.
2. **Kolay başlangıcı bayraktan kurtar** (`config.ts:302`). Test iyi giderse değer koda yazılsın; mağaza paketi yanlış bayrakla zor başlamasın.
3. **Düşüş sahnesi atlanabilsin** (`TerlikFirlat.tsx:13`). 0,6 sn'den sonra dokunuş kartı açsın. Tekrar hızı artar.

## Satışı en çok artıracak 1 şey
**Bitiş kartında "Bu düşüş Mafya ile böyle olurdu" önizlemesi.** Her 5. oyun sonunda kartta, mevcut `KarakterOnizle` bileşeniyle bir satılık karakterin düşüş şakası 2 sn oynasın; altında "Karakterler" düğmesi olsun. Önizle zaten yazılmış; yalnız oyuncunun baktığı yere taşınıyor. Satış etkisi tahmindir, test edilmedi.
