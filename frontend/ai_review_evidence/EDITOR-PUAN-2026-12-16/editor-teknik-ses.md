# Teknik ve ses editörü puanlaması — Byzantion (2026-12-16)

Kapsam: kod, performans, bellek, paket boyutu, satın alma, gizlilik ve App Store hazırlığı, ses.
Yöntem: kaynak kod okundu. `npx tsc --noEmit` çalıştırıldı. Sesler ffmpeg ile ölçüldü (`volumedetect`, `ebur128`, `astats`).
Sınırlar: sesleri dinlemedim. Gerçek cihazda oynamadım. Derleme yapmadım, simülatöre dokunmadım. Ölçüm dışındaki tahminler "doğrulanmadı" diye işaretli.

## Puan tablosu

| Başlık | Puan |
|---|---|
| 1. Kod sağlığı ve çökme riski | 6 |
| 2. Performans ve bellek | 6 |
| 3. Paket boyutu | 4 |
| 4. Satın alma ve geri yükleme | 7 |
| 5. Gizlilik ve App Store hazırlığı | 6 |
| 6. Ses tasarımı ve ses düzeyi tutarlılığı | 5 |
| 7. Ses ayarı (oyuncunun kontrolü) | 6 |
| **Genel** | **5,7 → 6/10** |

---

## 1. Kod sağlığı ve çökme riski — 6/10

**Güzel olan**
- TypeScript temiz. `tsc --noEmit` yalnız 4 hata veriyor, hepsi `src/theme.ts` (eski, bilinen). Oyun kodunda tip hatası yok.
- Uygulama düzeyinde hata sınırı var: `app/_layout.tsx:16`, `src/components/error-boundary.tsx`. Çizim çökmesi beyaz ekran yerine yeniden yükleme ekranı gösterir.
- Yerel modül çağrıları hep korunmuş. `modules/byzantion-gamecenter/src/index.ts:176-198`: modül yoksa ya da hata atarsa boş sonuç döner, uygulama düşmez.
- Ses çalma hataları sessizce yutulur (`src/game/sfx.ts:140-150`). Ses hatası oyunu durdurmaz.
- Test bayrakları kapalı: `DUKKAN_TEST`, `FENER_TEST`, `OYUN_SONU_TEST` false (`src/game/dukkan.ts:11`, `src/game/fener.ts:8`, `app/index.tsx:1110`).

**Olmamış olan**
- `app/index.tsx` 8727 satır. `Game` bileşeni tek başına yaklaşık 6200 satır (1134–7320). İçinde 92 `useState`, 112 `useRef`, 50 `useEffect`, 89 `setTimeout` var. Neden kötü: her yeni özellik aynı dosyaya giriyor, bir değişikliğin neyi bozduğunu görmek zorlaşıyor. Düzeltme: yeni özellikleri `src/game/` altında ayrı bileşen olarak yaz (KarakterKart, CayKart gibi). Var olanı bölmeye şimdi girme; yalnız dokunduğun parçayı dışarı al.
- 89 `setTimeout` var, 39 `clearTimeout` var. Bileşen kapanırken hepsi temizlenmiyor olabilir. Tek ekranlı oyunda `Game` hiç kapanmadığı için pratikte zararsız (doğrulanmadı).
- `BUILD_TAG` (`app/index.tsx:502`) 20'den fazla eski deneme bayrağını zincirliyor. Ölü bayraklar okumayı zorlaştırıyor. Düzeltme: yalnız `__DEV__` etiketi; kalıcı açılmış denemelerin bayrağını sil.
- Yayında çökme kaydı toplayan bir şey yok (Sentry vb. yok). TestFlight çökmelerini Xcode Organizer'dan okumak tek yol. Bu bilinçli bir gizlilik kararı olabilir; sorun değil, ama çökme raporlarının düzenli okunması gerekir.

## 2. Performans ve bellek — 6/10

**Güzel olan**
- Fizik ve kamera UI iş parçacığında: `useFrameCallback` (`app/index.tsx:1321`), `useAnimatedStyle` ile. JS takılsa da zıplama akar.
- Ses yalnız olaylarda çalar, her karede değil (`src/game/sfx.ts:1-6`).
- Telefonda ölçülmüş iyileşme var: UI kare düşüşü 9 → 0, 50 ms'yi aşan JS boşluğu 28 → 2 (`AI_REVIEW.md:4235-4275`, `ai_review_evidence/TAKILMA-2026-12-10/`). Skor, zar, şimşek "depo"lara alınarak tüm oyunun yeniden çizilmesi azaltılmış (`app/index.tsx:8087-8100`).
- Ev görünümleri `memo` ile sarılı (`PlatformHouseView`, `PlatformView`, `app/index.tsx:7397, 7946`).

**Olmamış olan**
- Cephe atlasları 8400×1340 piksel JPEG. Beş mevsim sürümü var (`app/index.tsx:305-320`). Açılınca her biri yaklaşık 45 MB bellek tutar (8400×1340×4 bayt, hesap). Aynı anda kaçının bellekte durduğu ölçülmedi (doğrulanmadı). Eski iPhone'larda bellek uyarısı ve kapanma riski. Ayrıca 8400 px, 8192 px doku sınırının üstünde; çok eski cihazlarda sorun çıkarabilir (doğrulanmadı). Düzeltme: o anki mevsimin atlasını yükle, diğerlerini bırak; atlası iki parçaya böl ya da hücreyi küçült. Görsel değişir, kullanıcı onayı ister.
- Açılışta 75 ses oynatıcısı birden kuruluyor (`src/game/sfx.ts:96-118`, sayım: 5 karakterin bütün sesleri × 2 kopya). Oyuncu tek karakterle oynuyor; 4 karakterin 32 oynatıcısı boşta. Düzeltme: yalnız seçili karakterin seslerini kur, karakter değişince değiştir. Küçük iş.
- Koşu başı ve bitişinde 137–305 ms çizim, açılışta 433 ms JS ölçülmüş (`AI_REVIEW.md:4157`). Oyun içi temizlenmiş, uç anlar kalmış.

## 3. Paket boyutu — 4/10

**Güzel olan**
- Ses toplamı küçük: `assets/sounds` 2,4 MB.
- Kodda başvurulmayan 88 dosya (61 MB) zaten pakete girmiyor; Metro yalnız `require` edilenleri alır.

**Olmamış olan**
- `assets/` 264 MB. Kodda başvurulan dosyalar 441 tane, toplam 201 MB (ölçüm: `require` yolları ile dosya listesi eşleştirildi). Oyun ~209 MB. Bu, tek dokunuşlu bir oyun için çok büyük. Hücresel indirme sınırı (200 MB) aşılıyor olabilir; App Store Connect'teki gerçek indirme boyutu kontrol edilmeli (doğrulanmadı).
- En büyük kalemler: `assets/characters` 132 MB (247 PNG), `assets/environment` 118 MB. Tek bir karakter karesi 733×860 PNG, ~480 KB (`assets/characters/disko/disko-kel-ucus-2.png`). Beş mevsim cephe atlası 5 × ~5 MB = 25 MB.
- Düzeltme 1: karakter karelerini WebP'ye (kayıpsız ya da %90) çevir. expo-image WebP okur. Genelde PNG'nin yarısı ya da daha azı. Görünüm aynı kalır.
- Düzeltme 2: karakter karelerini oyundaki gerçek çizim boyutuna indir (ekranda ~2× boyuttan büyük olan pikseller boşa).
- Düzeltme 3: kapalı bayrağın arkasında kalan `require`'ları sil. Statik `require` bayrak kapalı olsa da dosyayı pakete koyar.

## 4. Satın alma ve geri yükleme — 7/10

**Güzel olan**
- StoreKit 2, Apple'ın kendi ödeme sayfası. Kart bilgisi uygulamaya hiç gelmez (`ByzantionGameCenterModule.swift:428-458`).
- Doğrulanmamış işlem kabul edilmiyor (`:437-442`). Doğrulanan işlem `finish()` ediliyor.
- `Transaction.updates` dinleyicisi modül açılışında başlıyor (`:280-291`, `:395-397`). "Ask to Buy" ve başka cihazdan alınanlar sonradan gelir.
- Ekran Süresi ile satın alma kapalıysa fiyat istenmiyor, neden açıklanıyor (`src/game/KarakterKart.tsx:18-22`).
- "Bekliyor" durumu için açıklama var (`KarakterKart.tsx:41`).
- İade edilen ürün için oyuncuya mesaj çıkıyor, seçili karakter Amca'ya dönüyor (`app/index.tsx:1617-1618, 1724-1733`). Önceki ön kontrolün uyarısı kapanmış.
- Sahiplik önce yerel önbellekten, sonra Apple kayıtlarından okunuyor; açılışta karakter anında görünür (`app/index.tsx:1620-1630`).

**Olmamış olan**
- Apple kaydı yerel önbelleği tamamen eziyor (`app/index.tsx:1613-1616`). StoreKit bir kez boş dönerse (ağ, hesap geçişi, Aile Paylaşımı gecikmesi) satın alınan karakter kilitlenir ve seçim Amca'ya döner. Bu olur mu, doğrulanmadı. Düzeltme: boş liste yalnız iade olayıyla (`revoked: true`) önbelleği silsin; açılıştaki boş cevap önbelleği silmesin.
- Geri yüklemede `AppStore.sync()` hatası yutuluyor (`ByzantionGameCenterModule.swift:462-467`). Ağ yoksa oyuncu "Bu hesapta satın alınmış karakter bulunamadı" görür; yanlış bilgi. Düzeltme: hata durumunu JS'e ilet, "Bağlantı yok, sonra dene" yaz.
- Yerel StoreKit test dosyasında yalnız üç çay ürünü var (`ios/Byzantion-Cay.storekit`). Dört karakter ürünü (`byzantion.karakter.*`, `src/game/karakter.ts:7-13`) yok. Simülatörde karakter alımı ve iadesi test edilemiyor; bu yüzden `EXPO_PUBLIC_MAFYA_ACIK` kestirmesi kullanılıyor. Düzeltme: dört ürünü .storekit dosyasına ekle.
- `MAFYA_TEST_ACIK` (`src/game/karakter.ts:18`) paket üretirken yanlışlıkla 1 verilirse herkes karakterleri bedava alır. Düzeltme: yükleme öncesi kontrol listesine "bundle içinde EXPO_PUBLIC_MAFYA_ACIK yok" adımı ekle (ya da Release'te bu bayrağı yok say).
- Gizlilik/destek sayfası geri yüklemeyi yalnız "çay kartı" üzerinden anlatıyor (`~/Projeler/byzantion-destek/index.html`). Karakter kartındaki geri yükleme yazılmamış. Karakter satın alan oyuncu yolu bulamayabilir.

## 5. Gizlilik ve App Store hazırlığı — 6/10

Yayına geçilmiyor; yalnız eksikler listelendi.

**Güzel olan**
- Uygulamanın gizlilik bildirimi var (`ios/frontend/PrivacyInfo.xcprivacy`). Takip yok, toplanan veri yok.
- Konum, kamera, mikrofon izni istenmiyor (`app.json`: `microphonePermission: false`, `faceIDPermission: false`).
- Hava için WeatherKit sabit İstanbul noktası kullanılıyor; oyuncunun konumu kullanılmıyor (`src/game/istanbul.ts`).
- Gizlilik ve destek sayfası var ve oyunun içinden açılıyor (`app/index.tsx:152, 6887-6889`).
- Önceki ön kontrolün tek engeli (SDWebImage gizlilik dosyası) giderilmiş: `EXPO_USE_PRECOMPILED_MODULES: false`, `ios/Pods/SDWebImage/WebImage/PrivacyInfo.xcprivacy` var (`AI_REVIEW.md:4363-4365`).
- `ITSAppUsesNonExemptEncryption: false` tanımlı; şifreleme sorusu sorulmaz.

**Olmamış olan (yayın öncesi yapılacaklar)**
1. **Tam isabet sesi lisansı.** ElevenLabs Free planda üretilmiş; plan tablosuna göre "Personal use only" (`ai_review_evidence/TAM-ISABET-SES-2026-12-05/yeni-2026-12-16/NOT.md`). Satılan uygulamada risk. Yeni adaylar (bağlama, kanun, marimba, arp) bunu çözecek; seçim bekleniyor. Cadı, Mafya ve Dansçı seslerinin hangi planda üretildiği kaynakta yazmıyor (doğrulanmadı). Düzeltme: her ses dosyası için plan ve tarih `LICENSE` notuna yazılsın.
2. **Open-Meteo yedeği açık.** `OPEN_METEO_FALLBACK = true` (`src/game/istanbul.ts:72`). Kodun kendi notu: ücretsiz katman ticari olmayan kullanım için, yayından önce false yapılmalı.
3. **Hermes gizlilik dosyası** yok (önceki ön kontrolde uyarı, `ai_review_evidence/APPSTORE-ON-KONTROL-2026-12-11/PREFLIGHT_REPORT.md`). Yüklemede ITMS-91053 uyarısı gelebilir.
4. **Uygulama kimliği.** `app.json`: `name` ve `slug` "frontend", `scheme` "frontend". Görünen ad doğru (Byzantion), ama derin bağlantı şeması "frontend" çakışabilir. Android paket adı `com.emergent.jumpcharge.lgnngw`; iOS'u etkilemez.
5. **App Privacy etiketi.** Canlı yarış skor ve isim gönderiyor (Game Center üzerinden). Apple'ın Game Center verisi genelde geliştirici beyanı istemez, ama App Store Connect'te "Data Not Collected" seçilmeden önce bir kez kontrol edilmeli (doğrulanmadı).
6. **Satın alma ürünleri.** Dört karakter ürünü ve inceleme ekran görüntüleri App Store Connect'te hazır mı, kaynaktan görünmüyor (doğrulanmadı).

## 6. Ses tasarımı ve ses düzeyi tutarlılığı — 5/10

Ölçüm tablosu. "Etkin düzey" = dosyanın LUFS değeri + koddaki çalma düzeyi (`src/game/sfx.ts:83-91`, 20·log10). 0,4 sn'den kısa dosyalarda LUFS ölçülemez; sessizlik eklenerek ölçüldü.

| Ses | Dosya LUFS | Kod düzeyi | Etkin (LU) | Not |
|---|---|---|---|---|
| fall (düşüş) | −5,5 | 0,45 | **−12,4** | En yüksek. 88 örnek −1,4 dBFS'te düz: sınırlanmış ya da kırpılmış (dinlenmedi) |
| record (rekor) | −10,8 | 0,55 | −16,0 | |
| fart-s2 (kısa gaz) | −12,5 | 0,55 | −17,7 | |
| mafya aşırı | −13,6 | 0,7 | −16,7 | |
| cadı aşırı | −14,5 | 0,7 | −17,6 | |
| tam isabet 1–8 | −15,5 | 0,7 | −18,6 | Sekizi aynı düzeyde |
| charge (şarj) | −9,5 | 0,35 | −18,6 | Basılı tutarken sürer |
| disko l / m / s | −15 / −17 / −19 | 0,7 | −18 / −20 / −22 | Şarjla yükseliyor |
| papağan l / m / s | −16 / −18 / −20 | 0,6 / 0,55 / 0,5 | −20 / −23 / −26 | Şarjla yükseliyor |
| fart-l1 / l2 (uzun gaz) | −16,8 / −15,9 | 0,6 | −21,2 / −20,3 | Kısa gazdan **daha kısık** |
| cadı s / m / l | ~−20,3 | 0,7 | ~−23,4 | Üçü aynı |
| land (iniş) | −24,9 | 0,7 | −28,0 | |
| mafya s / m / l | −19,0 / −21,6 / −25,7 | 0,7 | **−22 / −25 / −29** | Şarj arttıkça **kısılıyor** |
| terlik çarpma | −27,0 | 0,7 | **−30,1** | En kısık |

**Güzel olan**
- Her satılık karakterin kendi sesi var; osuruk yalnız Amca'da (`src/game/sfx.ts:177-190`). Kurala uygun.
- Papağan ve Dansçı'da şarj büyüdükçe ses de büyüyor (ölçüm yukarıda). "Ne kadar basarsan o kadar bağırsın" isteği tutuyor.
- Tam isabet merdiveni sekiz basamakta aynı düzeyde (−15,5 LUFS hepsi). Basamak yükselirken ses patlamıyor.
- Aynı gaz sesi art arda çalmıyor (`sfx.ts:186-189`). Tekrar hissi azalıyor.
- Ses dosyaları mono ve kısa; toplam 2,4 MB.
- Telefonun sessiz anahtarına uyuyor, oyuncunun müziğiyle karışıyor (`sfx.ts:101`).

**Olmamış olan**
- **Düzeyler arası fark ~18 LU.** Düşüş sesi (−12,4) terlik çarpmasından (−30,1) yaklaşık 8 kat daha yüksek duyulur. Düşüş en sık duyulan "kayıp" sesi; en yüksek olması cezayı sertleştiriyor (dinlenmedi). Düzeltme: tüm efektleri −18 ±3 LU bandına çek. Pratikte: `fall` 0,45 → 0,2; `terlik` 0,7 → 1,0 ve dosyayı +6 dB normalize et; `land` dosyasını +4 dB normalize et.
- **Mafya ters çalışıyor.** Uzun zıplama kısa zıplamadan 7 LU daha kısık. Uzun zıplamada şarj sesi (−18,6) üstünde kalıyor; para tabancası duyulmayabilir (doğrulanmadı). Düzeltme: `mafya-zipla-l.mp3` +7 dB, `-m` +3 dB; ya da `VOLUME` içinde l=1,0, m=0,85, s=0,6.
- **Amca'nın gazı da ters.** Uzun gaz (−20 / −21) kısa gazdan (−17,7) daha kısık. Uzun şarjın ödülü daha cılız geliyor (dinlenmedi). Düzeltme: `fart_l1/l2` 0,6 → 0,8, `fart_s1/s2` 0,55 → 0,45.
- **Cadı'da s/m/l aynı düzeyde.** Şarjla büyüme yok. Diğer karakterlerle tutarlı olsun diye s=0,5, m=0,6, l=0,7 yapılabilir.
- **Tepe düzeyi.** Mafya dosyaları 0,0 dBFS'e değiyor (2 örnek). MP3 çözülürken küçük çatırtı olabilir (doğrulanmadı). Düzeltme: −1 dBTP'ye sınırla.
- Şarj sesi (`charge.wav`) basılı tutarken sürüyor ve karakter seslerinden 3–10 LU yüksek. Karakter sesi bırakınca çalınca maske etkisi az ama şarj sesi karakter kişiliğinin önüne geçiyor olabilir (doğrulanmadı).
- Tam isabet sesi henüz yenilenmedi; lisans sorunu var (bkz. 5.1).

## 7. Ses ayarı (oyuncunun kontrolü) — 6/10

**Güzel olan**
- Ses aç/kapa düğmesi var ve tercih kalıcı (`app/index.tsx:682, 1164-1181`). Kapatınca çalan sesler de durur (`sfx.ts:122-125`).
- Ses oturumu açık tutuluyor; donanım ses tuşları zil sesini değil oyun sesini değiştiriyor (`sfx.ts:96-101`, telefon testi notu).

**Olmamış olan**
- Yalnız aç/kapa var. Gaz ve karakter seslerini ayrı kapatma yok. Gaz şakası her oyuncuya uymayabilir (ör. toplu taşımada). Düzeltme: "Karakter sesleri" için ikinci bir aç/kapa. Küçük iş.
- Müzik yok. Bu bir eksik değil, tercih; oyuncunun kendi müziğiyle karışması bunu destekliyor.
- Sessiz anahtar açıkken oyun tamamen sessiz (`playsInSilentMode: false`). Doğru davranış; ama oyuncu "ses çıkmıyor" sanabilir. Ses düğmesinin yanında kısa bir not düşünülebilir (doğrulanmadı, gerek olmayabilir).

---

## En iyi 3 şey
1. Fizik UI iş parçacığında ve telefonda ölçülerek akıcı hale getirilmiş (kare düşüşü 9 → 0). `AI_REVIEW.md:4235-4275`.
2. Satın alma Apple kurallarına yakın: StoreKit 2, doğrulama, iade mesajı, Ekran Süresi kontrolü, bekleyen alım. `ByzantionGameCenterModule.swift:410-468`, `KarakterKart.tsx`.
3. Her karaktere kendi sesi; papağan ve Dansçı'da şarj arttıkça ses de büyüyor. `src/game/sfx.ts:177-190`.

## En acil 3 düzeltme
1. **Ses lisansı:** Free planda üretilmiş tam isabet sesini yeni adaylardan biriyle değiştir; her ses dosyasının plan/tarih notunu yaz. Satış başlamadan çözülmeli.
2. **Ses düzeyleri:** düşüş sesini kıs, terlik ve inişi yükselt; Mafya ve Amca'da uzun zıplamanın kısık olması tersine çevrilsin. Yalnız `src/game/sfx.ts` `VOLUME` tablosu ve birkaç dosya normalizasyonu.
3. **Sahiplik önbelleği:** açılışta StoreKit'ten gelen boş cevap satın alınmış karakteri silmesin; geri yükleme ağ hatasını "bulunamadı" diye göstermesin. `app/index.tsx:1613-1630`, `ByzantionGameCenterModule.swift:462-467`.

## Satışı en çok artıracak 1 şey
Paket boyutunu küçült (karakter karelerini WebP'ye çevir, kapalı bayrak arkasındaki görselleri sil). ~209 MB, hücresel ağda indirmeyi engelleyebilir ya da caydırır; ilk indirme olmadan karakter satışı da olmaz. App Store Connect'teki gerçek indirme boyutu önce kontrol edilmeli (doğrulanmadı).
