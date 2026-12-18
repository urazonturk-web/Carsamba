# Teknik ve ses editörü puanlaması, ikinci tur — Byzantion (2026-12-18)

Kapsam: kod, performans, paket boyutu, satın alma, App Store hazırlığı, ses düzeyi, ses ayarı.
Yöntem: 16 Aralık'tan beri 32 commit okundu (`git log --since=2026-12-16`). İlk turdaki düzeltmeler kodda arandı. `npx tsc --noEmit` çalıştırıldı. 43 oyun sesi ffmpeg ile yeniden ölçüldü (`ebur128`, 2 sn sessizlik eklenerek; mahalle sesleri hariç, oyunda yüklenmiyor).
Sınırlar: sesleri dinlemedim. Gerçek cihazda oynamadım. Derleme yapmadım. Ölçüm dışındaki tahminler "doğrulanmadı" diye işaretli.

## Puan tablosu

| Başlık | Önce | Şimdi |
|---|---|---|
| 1. Kod sağlığı | 6 | 6 |
| 2. Performans ve bellek | 6 | 7 |
| 3. Paket boyutu | 4 | 6 |
| 4. Satın alma ve geri yükleme | 7 | 8 |
| 5. App Store hazırlığı | 6 | 7 |
| 6. Ses düzeyi ve ses tasarımı | 5 | 7 |
| 7. Ses ayarı | 6 | 6 |
| **Genel** | **5,7** | **6,7/10** |

## İlk turdaki düzeltmeler yapıldı mı

| İlk tur önerisi | Durum | Kanıt |
|---|---|---|
| Ses lisansı (tam isabet Free planda) | Yapıldı | Marimba 2, 16 Ara'da ücretli Starter planda üretildi; karakter sesleri de ücretli dönemde (`AI_REVIEW.md`, commit 1c70d05) |
| Ses düzeyleri dengelensin | Yapıldı | `src/game/sfx.ts:92-103`, `ai_review_evidence/SES-DUZEY-2026-12-16/NOT.md`; ölçümüm aşağıda |
| Mafya ve Amca'da uzun zıplama kısık | Yapıldı | mafya l −18,2 > s −21,0; fart l −18,0 > s −21,0 |
| Mafya tepe 0 dBFS | Yapıldı | mafya_a tepe −1,4, mafya_l −0,9 dBTP |
| Sahiplik önbelleği boş listeyle silinmesin | Yapıldı | `app/index.tsx` 1629-1644 civarı: yalnız ekler, iade yalnız `revoked` ile (commit 61f53a7) |
| Geri yükleme ağ hatası "bulunamadı" demesin | Yapıldı | `ByzantionGameCenterModule.swift:464-465` reject; `src/game/KarakterKart.tsx` "Şu an olmadı…" |
| Destek sayfasında karakter geri yükleme | Yapıldı | `~/Projeler/byzantion-destek/index.html:33` |
| Paket küçülsün | Kısmen | Karakter PNG'leri yarı boyuta (commit 1013cfb); WebP yapılmadı |
| Yalnız seçili karakterin sesleri yüklensin | Yapılmadı | `sfx.ts:125-140` hâlâ hepsini kuruyor |
| .storekit dosyasına karakter ürünleri | Yapılmadı | `ios/Byzantion-Cay.storekit` yalnız 3 çay ürünü (çay artık oyunda yok) |
| Open-Meteo yedeği kapansın | Yapılmadı | `src/game/istanbul.ts:72` hâlâ `true` |
| Hermes gizlilik dosyası | Yapılmadı | `ios/Pods/hermes-engine` içinde `PrivacyInfo.xcprivacy` yok |
| `BUILD_TAG` sadeleşsin | Yapılmadı | `app/index.tsx:501` aynı zincir |
| Karakter sesleri için ayrı aç/kapa | Yapılmadı | yalnız tek ses düğmesi (`app/index.tsx:6478`) |

---

## 1. Kod sağlığı — 6/10 (önce 6)

Neden aynı: satın alma düzeltmeleri temiz yapıldı, ama büyük dosya büyümeye devam ediyor.

**Güzel olan**
- Satın alma düzeltmeleri dar ve doğru yerde. Birleşim mantığı tek satır: `Array.from(new Set([...eski, ...yeni]))`. Hem çay hem karakter için aynı kural. Okuması kolay.
- `storeRestore` artık `null` ile "olmadı", `[]` ile "yok" ayrımı yapıyor (`modules/byzantion-gamecenter/src/index.ts:192-196`). Tip seviyesinde ayrım; yanlış mesaj çıkamaz.
- Test botu kendi dosyasında ve ortam değişkeniyle açılıyor (`src/game/testBot.ts:4`). Oyun koduna karışmamış.
- `tsc` sonucu aynı: yalnız eski 4 `src/theme.ts` hatası. Yeni tip hatası yok.

**Olmamış olan**
- `app/index.tsx` 8727 → 8816 satır. `setTimeout` 89 → 92, `useRef` 112 → 115. Neden kötü: her yeni özellik yine aynı dosyaya giriyor. Düzeltme: bir sonraki özelliği (ör. kayıt bayrağı, karakter sesi düğmesi) `src/game/` altında ayrı dosyada yaz.
- `BUILD_TAG` (`app/index.tsx:501`) 20'den fazla eski bayrağı zincirliyor. Yayında boş (`!__DEV__`), ama okumayı zorlaştırıyor. Düzeltme: yalnız `__DEV__ ? "DEV" : ""` bırak.
- Eski yorum yanlış: `TAM_SES_ON` notu "5'e kadar yükselir sonra sabit" diyor (`sfx.ts:12`); kod 8 notaya kadar çıkıyor (`sfx.ts:214-217`, video kaydında tam_6–tam_8 çalıyor). Küçük; yorumu düzelt.

## 2. Performans ve bellek — 7/10 (önce 6)

Neden arttı: 192 karakter PNG'si yarı boyuta indi; her biri çözülünce bellekte dörtte bir yer tutar (hesap, cihazda ölçülmedi).

**Güzel olan**
- Karakter kareleri küçüldü, konum ve pivot koddan korunuyor (`ai_review_evidence/PAKET-BOYUTU-2026-12-17/kucultulen-dosyalar.tsv`). Uçuşta kaybolma hatası da ayrıca düzeltildi (commit 1ddbf6c).
- Mahalle, tam isabet ve yıldırım sesleri kapalıyken oynatıcı kurulmuyor (`sfx.ts:127-129`). Gereksiz yükleme yok.
- Fizik hâlâ UI iş parçacığında; ilk turdaki ölçülmüş akıcılık bozulmamış görünüyor (yeni ölçüm yok, doğrulanmadı).

**Olmamış olan**
- Ses oynatıcısı 75 → 77 (sayım: 43 ses, 34'ü ×2, 9'u ×1). Beş karakterin bütün sesleri açılışta kuruluyor; oyuncu tek karakterle oynuyor. Düzeltme: `initSfx` içinde yalnız `amca` + seçili karakterin seslerini kur; karakter değişince yenisini kur. Küçük iş.
- Beş cephe atlası hâlâ 8400×1340 (`app/index.tsx:305-320`, `sips` ölçümü). Her biri çözülünce ~45 MB. 8192 px doku sınırının üstünde; eski cihazlarda risk (doğrulanmadı). Düzeltme: yalnız o anki havanın atlasını yükle. Görsel değişmez.
- Build 40 için cihazda bellek ölçümü yok. Düzeltme: TestFlight'ta Xcode Organizer bellek ve kapanma raporuna bir kez bak.

## 3. Paket boyutu — 6/10 (önce 4)

Neden arttı: App Store Connect boyutu 231 → 150 MB (`AI_REVIEW.md` build 39 notu, `PAKET-BOYUTU-2026-12-17/olcum.txt`). 200 MB hücresel sınırın altına indi.

**Güzel olan**
- `assets/characters` 132 → 47 MB, `assets/` 264 → 179 MB (`du` ölçümü). Görünüm yarı çözünürlükte; ekranda çizim boyutu bundan küçük olduğu için fark beklenmez (karşılaştırma: `PAKET-BOYUTU-2026-12-17/sonra-karakter-yakin.jpg`).
- Hücresel ağda indirme artık uyarısız olmalı (200 MB altı; cihazda doğrulanmadı).

**Olmamış olan**
- 150 MB tek dokunuşlu oyun için hâlâ büyük. En büyük kalem `assets/environment` 118 MB. Beş cephe atlası tek başına ~25 MB.
- Düzeltme: PNG'leri WebP'ye çevir (expo-image okur). Genelde yarı boyut, görünüm aynı. İlk deneme: karakter kareleri ve çevre PNG'leri.

## 4. Satın alma ve geri yükleme — 8/10 (önce 7)

Neden arttı: ilk turdaki üç satın alma sorunu da kodda düzeltilmiş.

**Güzel olan**
- Satın alınan karakter artık boş StoreKit cevabıyla silinmiyor; iade yalnız `revoked` olayıyla düşüyor (`app/index.tsx`, commit 61f53a7). Oyuncu parasını verdiği karakteri kaybetmez.
- Geri yükleme ağ hatasında "Şu an olmadı. Bağlantıyı kontrol edip yine dene." diyor (`KarakterKart.tsx`). Yanlış "bulunamadı" mesajı gitti.
- Fiyat gelmezse "Fiyatlar gelmedi. Tekrar dene" çıkıyor (`KarakterKart.tsx`). Düğme "…" ile susup kalmıyor.
- "Önizle" satın almadan şakayı gösteriyor (`KarakterKart.tsx:83-102`, `KarakterOnizle`). Satın alma kararını kolaylaştırır, sahipliği değiştirmiyor.
- Çay bahşişi kaldırıldı; satın alma yüzeyi daraldı.

**Olmamış olan**
- `ios/Byzantion-Cay.storekit` hâlâ yalnız üç çay ürününü içeriyor; çay oyundan kalktı, dört karakter ürünü yok. Simülatörde karakter alımı ve iadesi denenemiyor. Düzeltme: dosyayı `Byzantion.storekit` yap, çayları sil, dört `byzantion.karakter.*` ürününü ekle.
- `MAFYA_TEST_ACIK` (`src/game/karakter.ts:18`) yalnız ortam değişkenine bağlı. Yanlış ortamla paketlenirse herkes karakterleri bedava alır. Düzeltme: `__DEV__ && process.env...` yap ya da yükleme öncesi "bundle'da EXPO_PUBLIC_MAFYA_ACIK yok" kontrolü ekle.

## 5. App Store hazırlığı — 7/10 (önce 6)

Neden arttı: ilk turun en acil maddesi (ses lisansı) çözüldü. Yayına geçilmiyor; kalan eksikler listelendi.

**Güzel olan**
- Ses lisansı kayıtlı: ElevenLabs Starter planı, "Commercial License", 12 Ara'dan beri ücretli; oyundaki bütün ElevenLabs sesleri bu dönemde üretilmiş (`AI_REVIEW.md`, commit 1c70d05). Eski ücretsiz tam isabet sesi oyunda yok.
- Gizlilik dosyası, izinsiz çalışma, destek sayfası yerinde (ilk turdan beri değişmedi).
- Test botu ortam değişkeniyle kapalı; build 40'ta açık olduğuna dair iz yok (doğrulanmadı, bundle açılmadı).

**Olmamış olan (yayın öncesi)**
1. `OPEN_METEO_FALLBACK = true` (`src/game/istanbul.ts:72`). Kodun kendi notu yayından önce `false` diyor. Tek satır.
2. Hermes için `PrivacyInfo.xcprivacy` yok (`ios/Pods/hermes-engine`). Yüklemede ITMS-91053 uyarısı gelebilir (doğrulanmadı; build 40 yüklemesinde uyarı geldi mi, e-postaya bakılmalı).
3. `app.json`: `name`, `slug`, `scheme` hâlâ "frontend". Derin bağlantı şeması başka uygulamayla çakışabilir. Düzeltme: `scheme: "byzantion"`.
4. `TEST_BOT_ON` ve `MAFYA_TEST_ACIK` aynı riski taşıyor: ikisi de yalnız ortam değişkeni. Yükleme kontrol listesine iki satır ekle.
5. Dört karakter ürünü ve inceleme ekran görüntüleri App Store Connect'te hazır mı, kaynaktan görünmüyor (doğrulanmadı).

## 6. Ses düzeyi ve ses tasarımı — 7/10 (önce 5)

Neden arttı: fark 18 LU'dan 4,4 LU'ya indi (iniş hariç). Neden 8 değil: yıldırım sesleri çok kısık ve Mafya'nın polis anı sessiz.

Ölçüm (etkin düzey = dosya LUFS + 20·log10(VOLUME), `sfx.ts:92-103`):

| Grup | Etkin (LU) | Tepe (dBTP) |
|---|---|---|
| Aşırı basış (mafya_a, cadi_a, disko_a) | −16,9 / −17,0 / −17,0 | −1,4 / −2,0 / −4,5 |
| Uzun zıplama (5 karakter) | −18,0 … −18,2 | −0,9 … −8,4 |
| Düşüş, rekor, record | −18,2 / −18,2 / −18,1 | −1,4 … −1,5 |
| Orta zıplama | −19,5 … −19,6 | |
| Tam isabet 1–8 | −20,3 (hepsi) | −5,2 … −5,4 |
| Şarj | −20,5 | −1,4 |
| Kısa zıplama, terlik | −21,0 … −21,3 | terlik −0,4 |
| İniş | −24,9 | −1,2 |
| Yıldırım: ohu, çatırtı, pıt, çizik, gürültü | −26,5 / −26,7 / −30,1 / −32,4 / −34,8 | |

**Güzel olan**
- Bütün karakter sesleri −16,9 ile −21,3 arasında. Kısa < orta < uzun < aşırı sıralaması beş karakterde de tutuyor. "Çok basarsan daha çok bağırsın" isteği artık her karakterde ölçülüyor.
- Düşüş sesi −12,4 → −18,2. Kaybetme cezası artık kulağa sert gelmemeli (dinlenmedi).
- Mafya kırpılması ve Dansçı aşırı basışın kesik sonu düzeltildi (commit 32ce47c, `GEMINI-SES-2026-12-17/rapor.md`).
- Yeni rekor sesi (`rekor.wav`) tam isabet notalarından kurulmuş; aynı ses ailesinde, düzeyi düşüşle aynı (−18,2).
- Gemini dinletmesi ffmpeg ile çapraz denetlenmiş; yanlış teknik iddialar elenmiş (`GEMINI-SES-2026-12-17/rapor.md`). Doğru yöntem.

**Olmamış olan**
- **Yıldırım sesleri çok kısık.** Gürültü −34,8, çizik −32,4: zıplama seslerinden 11–15 LU aşağıda. Telefon hoparlöründe muhtemelen duyulmaz (dinlenmedi). Yıldırım bir ceza olayı; sesi duyulmalı. Düzeltme: `VOLUME` içinde `y_gurultu` 0,4 → 1,0, `y_ciz` 0,4 → 1,0, `y_catirti` 0,6 → 1,0; yine kısık kalırsa dosyaları +6 dB seviyele (`SES-DUZEY-2026-12-16/seviyele.sh` ile aynı yol).
- **Mafya'nın polis anı sessiz.** Düşüş sesinden sonra banknot ve polis için ses yok (`sfx.ts` içinde polis/banknot sesi yok). Tanıtım videosunda son 4,26 sn bu yüzden sessiz (`altyazi-teknik-ses.md`, `silencedetect`). Satılık karakterin en büyük şakası sessiz bitiyor. Düzeltme önerisi: kısa bir düdük ya da kelepçe sesi. Yeni ses üretimi kullanıcı onayı ister.
- **Mafya zıplamasının üç boyu aynı kayıt.** s/m/l dalga benzerliği 0,83–0,93 (`GEMINI-SES-2026-12-17/rapor.md`). Videoda 16 sn'de 7 kez aynı ses; tekrar belli oluyor (dinlenmedi). Düzeltme: iki farklı kesimi sırayla çal (Amca'nın gazındaki gibi, `sfx.ts:186-189`).
- İniş −24,9 ile en kısık "olumlu" ses. Bilinçli karar (en sık ses, `SES-DUZEY` notu). Kabul; yalnız telefonda bir kez dinlenmeli.

## 7. Ses ayarı — 6/10 (önce 6)

Neden aynı: bu başlıkta bir şey değişmedi.

**Güzel olan**
- Ses aç/kapa kalıcı; kapatınca çalanlar da duruyor (`sfx.ts` `setSfxMuted`, `app/index.tsx:1178-1189`).
- Ses oturumu açık; donanım tuşları oyun sesini değiştiriyor. Oyuncunun müziğiyle karışıyor (`sfx.ts:121`).

**Olmamış olan**
- Yalnız tek düğme var. Gaz ve karakter seslerini ayrı kapatma yok; toplu taşımada osuruk sesi istemeyen oyuncu bütün sesi kapatıyor, tam isabet merdivenini de kaybediyor. Düzeltme: menüde "Karakter sesleri" aç/kapa; `playFart` başında tek kontrol. Küçük iş.
- Sessiz anahtar açıkken oyun tamamen sessiz (`playsInSilentMode: false`). Doğru davranış; oyuncu "ses yok" sanabilir (doğrulanmadı).

---

## En iyi 3 şey
1. Ses düzeyleri ölçüyle dengelendi: fark 18 → 4,4 LU, her karakterde şarjla büyüyen ses (`sfx.ts:92-103`, `SES-DUZEY-2026-12-16/NOT.md`).
2. Satın alınan karakter artık kaybolamıyor; geri yükleme ve fiyat hataları doğru söyleniyor (commit 61f53a7).
3. Paket 231 → 150 MB, hücresel sınırın altında (commit 1013cfb).

## En acil 3 düzeltme
1. **Yıldırım seslerini duyulur yap:** `VOLUME` içinde `y_` sesleri 1,0'a; gerekirse dosyaları +6 dB. Şu an −27 ile −35 LU arası.
2. **Yayın öncesi üç satır:** `OPEN_METEO_FALLBACK = false`; `MAFYA_TEST_ACIK` ve `TEST_BOT_ON` yalnız `__DEV__`'de açılsın; .storekit dosyasına dört karakter ürünü.
3. **Yalnız seçili karakterin seslerini yükle** (`sfx.ts` `initSfx`): 77 oynatıcıdan ~30'a iner.

## Satışı en çok artıracak 1 şey
Mafya'nın polis anına ses ver. Satılık karakterin en güçlü şakası şu an sessiz bitiyor; hem oyunda hem tanıtım videosunda en çok izlenen an bu. Kısa bir düdük ya da kelepçe sesi (yeni ses, kullanıcı onayı ister).
