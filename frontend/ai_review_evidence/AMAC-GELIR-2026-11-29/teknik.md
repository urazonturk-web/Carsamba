# Teknik editör — Amaç + gelir (Claude, 2026-11-29)

Yalnız okuma yapıldı: `frontend/package.json`, `app.json`, `app/index.tsx`, `src/game/*`, `modules/byzantion-gamecenter`. Hiçbir dosya değişmedi. Maliyetler göreli: ucuz (yalnız JS, mevcut çizim), orta (yeni çizim ya da yeni ekran), pahalı (yeni yerel kütüphane ya da hesap işi).

## 0. Bugün kodda olanlar
- **Satın alma:** Projenin kendi yerel modülü `modules/byzantion-gamecenter` StoreKit 2 kullanıyor: `storeProducts`, `storePurchase`, `storeOwned`, `storeRestore` ve `onStoreUpdate` olayı var. `expo-iap` ya da `react-native-iap` kurulu değil, reklam SDK'sı da yok. Çay ürünleri (`byzantion.cay/demlik/semaver`) kalıcı ürünler; sandbox'ta satın alma ve geri yükleme telefonda denendi (`CAY-2026-11-25/APP-STORE-CONNECT.md`).
- **Kayıt:** `src/utils/storage` AsyncStorage sarmalayıcısı. Rekor, en uzak kule (`FARTHEST_TOWER_KEY`), kedi defteri (`KEDI_DEFTER_KEY`), kartpostallar ve çay önbelleği burada tutuluyor; iCloud ya da sunucu eşitlemesi yok.
- **Rekor kulesi ve iniş verisi:** `recordFlagId` rekor kulesini tutuyor. `onLanding(perfect, towersCrossed, landedId, ratio)` her inişte kusursuz, kenar oranı ve geçilen kule bilgisini zaten veriyor; kedili kule `kind === 2` dalında tanınıyor.
- **Görünüş katmanları:** Şapka ve aksesuarlar tek PNG katmanı olarak pozların üstüne biniyor (`gece-kulahi`, `kis-bere`, `yagmur-kasket`, `ozel/*`). Tam kıyafet ise 9 şarj pozu ve ayrı düşüş pozları istiyor (`yagmur/charge-*`, `beden/amca-dusus-*-kis`).
- **Güncelleme:** `expo-updates` kurulu değil. Bu yüzden yalnız JS'ten oluşan değişiklik de kullanıcıya yeni bir TestFlight ya da App Store derlemesiyle ulaşıyor.

## 1. Para birimi: jeton toplamanın maliyeti
- **Kaynaklar, ucuz:** Kusursuz, kenar (`ratio <= 0.12 || >= 0.88`), çoklu kule ve kedi jetonları `onLanding` içinde birkaç satırla sayılabilir; fizik ve çarpışma değişmez. Rekor kulesi jetonu da `recordFlagId` ile aynı yere bağlanır.
- **Kenar jetonu, orta:** Kulelerin bir kısmına "jeton var" bayrağı eklemek gerekiyor (`procedural-course.ts`). Yeni çarpışma kodu yazılmaz; alınıp alınmadığına inişteki `ratio` karar verir. Günün haritası ve hayalet yarışta herkes aynı jetonları görsün diye bayrak tohumdan (seed) üretilmeli.
- **Çizim ve kayıt:** Gereken çizimler jeton ikonu, sekme animasyonu, sayaç ve "tın" sesi. Bakiye `carsamba.jeton.v1` anahtarıyla AsyncStorage'da tutulur. Uygulama silinince kazanılmış jeton kaybolur; bu kabul edilebilir, ama parayla alınan jeton için kabul edilemez (bölüm 3).

## 2. Dükkân ve kostümler: maliyet
- **Dükkân ekranı, orta:** Yeni bir modal gerekiyor: ürün ızgarası, önizleme, "jetonla al" ve "hemen al" düğmeleri, giyilen ürünü seçme ve geri yükleme. `CayKart.tsx` yapısı örnek alınabilir; giyilen ürün ayrı bir AsyncStorage anahtarında tutulur.
- **Şapka ve aksesuar, ucuz:** Mevcut katman sistemiyle ürün başına 1 PNG ve bir yerleşim ölçümü yeter. Kasket ve gece külahı zaten çizili; yeni bir şapka için tek bir Kıvılcım çizimi gerekir.
- **Tam kıyafet, pahalı:** Simitçi gibi bir tam kıyafet için 9 şarj pozu, düşüş, "ohbe", denge ve rig parçalarının kıyafetli kopyası gerekiyor. Yağmur kıyafeti bunun ölçüsünü veriyor: kabaca 12-25 görsel ve hepsinin tek tek hizalanması. Bu yüzden ilk sürümde tam kıyafet olmamalı.
- **Gaz rengi ve ses, ucuz:** Gaz efekti kodda var; renk bir parametre, ses tek bir dosya.
- **Kedi evlat edinme, orta:** Kedi defteri adları tutuyor; karşılaşma sayacı eklenmeli (`KEDI_DEFTER_KEY` biçimi `ad:sayı` olur, eski kayıt okunabilir kalmalı). Evlat edinilen kedinin başlangıç kulesinde durması mevcut kedi çizimiyle yapılır; omuzda taşıma ise yeni çizim ister.

## 3. Gerçek para: satın alım ve reklam maliyeti
- **Kalıcı ürünler, ucuz:** "Jeton kesesi" ve doğrudan alınan kıyafetler gibi kalıcı ürünler mevcut modülle hiçbir yerel değişiklik olmadan çalışır. Yalnız JS'te yeni ürün kimlikleri eklenir; `storeOwned` ve geri yükleme bu ürünleri `currentEntitlements` ile zaten döndürür.
- **Tüketilen ürün (jeton paketi), orta ama riskli:** Modülde `tx.finish()` JS jetonu yazmadan önce çağrılıyor; uygulama o anda kapanırsa ödenen jeton kaybolur. Ayrıca `currentEntitlements` tüketilen ürünleri döndürmüyor, `Transaction.updates` ile gelen bekleyen alımlar (Aile Paylaşımı, onay bekleyen) için de JS'te jeton yazan bir yol yok. Bunun için işlem kimliğine göre tek kez yazan bir defter, krediden sonra `finish` ve iCloud yedeği gerekiyor; bu bir yerel değişiklik ve Apple 3.1.1 parayla alınan paranın süresinin dolmamasını istiyor [12].
- **Ödüllü reklam, pahalı:** `react-native-google-mobile-ads` için yapılandırma eklentisi, AdMob hesabı, `app.json` içinde uygulama kimliği ve `Info.plist` içinde SKAdNetwork listesi gerekiyor [21][22]. Kişiselleştirilmiş reklam için ATT izni ve onay ekranı gerekiyor; App Store gizlilik etiketi "reklam verisi topluyor" olarak değişir ve "takipsiz" sözü bozulur. SDK 54'te eklenti hatası bildirildi; SDK 58 ile uyumu önce denenmeli [23].
- **Yeni yerel derleme ve TestFlight gerektirenler:** Reklam SDK'sı, tüketilen ürün için modül değişikliği ve iCloud anahtar-değer eşitlemesi (yetki dosyası değişikliği) yeni yerel derleme ister. `expo-updates` olmadığı için jeton, dükkân ve kalıcı ürünler de yeni bir derlemeyle gider, ama yerel kodu değiştirmezler.
- **App Store Connect (kullanıcı yapar):** Her yeni ürün için kimlik, tür (kalıcı ya da tüketilen), TR ve EN ad, fiyat, inceleme ekran görüntüsü ve not girilmeli. Yeni ürünler bir uygulama sürümüyle birlikte incelemeye gönderilir; `ios/Byzantion-Cay.storekit` dosyasına da aynı kimlikler eklenmeli. Reklam eklenirse gizlilik etiketi güncellenmeli; AB yayını için DSA tacir beyanı hâlâ eksik.

## 4. Denge: ölçme altyapısı
- **Bugün yok:** Projede analitik yok, bu yüzden koşu başına jeton ve ilk alışveriş zamanı bilinmiyor. Fiyatlar ancak ölçümle ayarlanabilir.
- **Ucuz çözüm:** Cihazda `jeton/koşu`, `ilk alışveriş koşusu` ve `dükkân açılma` sayaçları tutulur ve geliştirici ekranında gösterilir. TestFlight testçilerinden ekran görüntüsü istenir; uzak analitik ise gizlilik etiketini değiştirir.
- **Ayar noktası:** Jeton miktarları ve fiyatlar `src/game/jeton.ts` gibi tek bir sabit dosyasında durmalı. Böylece denge değişikliği tek dosyalık bir iş olur.

## 5. Örnekler: teknik açıdan
- **Crossy Road:** Ödüllü video ilk günden vardı ve yalnız iOS'ta 1 milyon doları geçti [1]. Bu gelir milyonlarca indirmeden geldi (20 milyonu aşkın [1]); az indirmeli tek kişilik bir stüdyo için reklam entegrasyonunun ve gizlilik yükünün getirisi çok daha küçük olur (tahmin).
- **Alto (iOS):** Satın alma ve reklam yoktu, teknik yük sıfırdı [6]. Bizim çay modülümüz bu sadeliğe yakın.
- **Kütüphane seçimi:** Kalıcı ürünler için `expo-iap` gibi yeni bir bağımlılığa gerek yok; mevcut StoreKit 2 modülü yeterli [24]. Reklam gelirse tek seçenek `react-native-google-mobile-ads` ve geliştirme derlemesi [21].

## 6. İlk sürüm: teknik olarak en küçük paket
1. `jeton.ts` ve `onLanding` sayımı: kusursuz, kenar, çoklu kule, kedi ve rekor; sayaç ve oyun sonu satırı. Yerel değişiklik yok.
2. Dükkân modalı ve 6 katman ürünü (mevcut PNG'ler, gaz rengi ve ses); giyilen ürün AsyncStorage'da.
3. Kedi karşılaşma sayacı ve tek kedi evlat edinme (mevcut kedi çizimi, başlangıç kulesi).
4. Bir kalıcı ürün: `byzantion.kese` (x2 jeton); mevcut modülle, App Store Connect'te kullanıcı oluşturur ve `.storekit` dosyasına eklenir.
5. Tek bir TestFlight derlemesi; tüketilen ürün, reklam ve iCloud sonraki sürüme kalır.
