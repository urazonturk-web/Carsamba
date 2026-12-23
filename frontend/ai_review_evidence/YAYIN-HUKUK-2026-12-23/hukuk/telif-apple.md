# Fikri haklar, lisanslar ve Apple sözleşmeleri (2026-12-23)

Araştırma notudur, avukat görüşü değildir. Web sayfaları 23 Aralık 2026'da okundu. "Doğrulanmadı" yazan yer kanıtlanmadı.
İncelenen paket: `~/Library/Developer/Xcode/Archives/byzantion-50.xcarchive`. Depoda bu dosya dışında bir şey değiştirilmedi.

## Özet tablo

| # | Konu | Eksik mi | Ne zaman |
|---|---|---|---|
| 3.1 | "BYZANTION" AB'de başkasının tescilli markası; kapsamında indirilebilir mobil uygulama var | **EVET, en büyük risk** | Gönderimden önce karar |
| 6.1 | Paid Apps sözleşmesi, banka, vergi formu etkin mi? | Bu denetimde doğrulanmadı | Gönderimden önce |
| 5.2 | Paylaşım kartında hava var, Apple Weather atfı yok | EVET | Gönderimden önce |
| 1.1 | Pakette açık kaynak lisans metni yok | EVET | Gönderimden önce (aynı build) |
| 4.2 | Apple emojileri oyunda grafik gibi, 1 mağaza görselinde de var | Ret riski | En az görsel, gönderimden önce |
| 6.7 | Mağaza görselinde gaz silinmiş, açıklamada da gaz yok | Ret riski (2.3) | Gönderimden önce |
| 2.3 | Emergent ücretsiz planla mı kullanıldı? | Doğrulanmadı | Gönderimden önce bak |
| 6.6 | Destek sayfası eski | EVET | Gönderimden önce |

---

## 1. Açık kaynak lisansları

### 1.1 Pakette lisans bildirimi yok
- **Bulgu:** Gerçek eksik. MIT ve ISC, telif satırının ve izin metninin kopyayla gitmesini ister. BSD, ikili dağıtımda metnin belgede ya da eşlik eden malzemede yer almasını ister. Apache 2.0 lisansın bir kopyasını ister. Apple'ın geliştirici sözleşmesi de uygulamadaki FOSS lisanslarına uyma sözü aldırıyor (tanım GPL/LGPL türünü öne çıkarıyor; MIT/BSD yükümlülüğü zaten lisansın kendisinden geliyor).
- **Kanıt:** build 50 `.app` içinde Settings.bundle, LICENSE ya da acknowledgements dosyası yok. `app/` ve `src/` içinde lisans ekranı yok. BSD örneği: `ios/Pods/libdav1d/dav1d/COPYING` madde 2. Apple: https://developer.apple.com/support/terms/apple-developer-program-license-agreement/ (3.3.4 içindeki FOSS maddesi).
- **Eksik mi:** Evet. Pratik dava ya da App Review reddi olasılığı düşük; Apple'ın bunu incelemede aradığına dair kanıt bulunmadı.
- **En küçük çözüm:** iOS `Settings.bundle` içine "Lisanslar" sayfası. Oyuna ekran eklemez, metin paketle gider.
  - CocoaPods'un `Pods-frontend-acknowledgements.plist` dosyası bu iş için hazır biçimdedir, ama **tek başına yetmez** (1.2).
  - Menüde "Lisanslar" yazısı da olur; tam metin pakette bulunmalı.
  - Yalnız destek sayfasına koymak zayıf kalır: metin kopyayla gitmez. Ek olarak konabilir, yerine geçmez.
- **Ne zaman:** Gönderimden önce; 5.2 için zaten yeni build gerekiyor.
- **Güven:** Yüksek (eksiklik), orta (pratik risk).

### 1.2 Hazır bildirim dosyasına girmeyenler
- **Bulgu:** `Pods-frontend-acknowledgements` 21 başlık içeriyor. Eksikler:
  - **iOS:** boost, fmt, glog, RCT-Folly, DoubleConversion, fast_float, SocketRocket (`ReactNativeDependencies.framework` ile geliyor); Yoga; libdav1d (ayrı başlığı yok; libavif metninde yalnız bir dav1d dosyası anılıyor); expo-image, expo-audio, expo-router gibi Expo modülleri (metin aynı MIT, "Expo" başlığı büyük ölçüde karşılıyor).
  - **npm:** JS paketine 59 npm paketi girdi. Dosyada hiç olmayanlara örnek: @tanstack/react-query ve query-core, @radix-ui (2), @babel/runtime, base64-js, invariant, memoize-one, nanoid, nullthrows, pretty-format, promise, react-fast-compare, react-freeze, regenerator-runtime, scheduler, semver, @ungap/structured-clone, stacktrace-parser, warn-once, whatwg-fetch.
- **Kanıt:** Paket, scratchpad'deki bir kopyada `expo export:embed` ile üretildi ve kaynak haritasındaki `node_modules` yolları sayıldı. Varlık listesi build 50 ile birebir aynı çıktı; JS'in birebir aynı olduğu ayrıca kanıtlanmadı.
- **Eksik mi:** Evet.
- **En küçük çözüm:** Tek metin dosyası = CocoaPods metni + yukarıdaki iOS lisansları + 59 npm paketinin LICENSE dosyaları. 8 npm paketinde (metro-runtime ×2, expo-router, standard-navigation, @react-native/* ×4) ayrı LICENSE dosyası yok; package.json'ları MIT diyor, metin üst projeden alınır.
- **Ne zaman:** 1.1 ile birlikte. **Güven:** Yüksek.

### 1.3 GPL, LGPL, MPL
- **Bulgu:** JS paketinde yok: 57 MIT, 2 ISC. iOS tarafında okunan lisanslarda da yok. Bildirimde geçen "GNU Autoconf" yalnız bir derleme betiğinden söz ediyor.
- **Kanıt:** Kaynak haritası sayımı; `Pods-frontend-acknowledgements.markdown:524`.
- **Eksik mi:** Hayır. **Güven:** Yüksek (npm), orta-yüksek (iOS; hazır derlenmiş React/Hermes ikililerinin iç bileşenleri tek tek denetlenmedi).

### 1.4 SpaceMono (OFL)
- **Bulgu:** Yazı tipi pakete **girmiyor**, OFL yükümlülüğü doğmuyor. Brifteki bilgi eski.
- **Kanıt:** build 50'de hiç `.ttf` yok; `main.jsbundle` içinde "SpaceMono" geçmiyor. Dosya yalnız depoda: `assets/fonts/SpaceMono-Regular.ttf`.
- **Eksik mi:** Hayır. **Güven:** Yüksek.

---

## 2. Yapay zekâ içeriği ve hazır sesler

### 2.1 OpenAI görselleri
- **Bulgu:** Yasaların izin verdiği ölçüde çıktı kullanıcınındır; OpenAI kendi hakkını devreder. Başkası benzer çıktı alabilir. Yapay zekâ çıktısını insan yapımı diye sunmak yasak.
- **Kanıt:** https://openai.com/policies/row-terms-of-use/ (yürürlük 1 Ocak 2026). Ticari kullanım için ayrı bir madde görülmedi; yasak da görülmedi.
- **Eksik mi:** Hayır. "Elle çizildi" gibi bir ifade hiçbir yerde kullanılmasın.
- **Güven:** Orta-yüksek (sayfa özet araçla okundu; hangi OpenAI ürününün kullanıldığı kontrol edilmedi).

### 2.2 ElevenLabs sesleri
- **Bulgu:** Ücretli abonelik sırasında üretilen ses, plan iptal edilse de ticari olarak süresiz kullanılabilir. Atıf zorunluluğu abonelik dışı üretimler için yazılı. Ses efekti oyunda kullanılabilir; tek başına ses dosyası olarak dağıtılamaz.
- **Kanıt:** https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform · https://elevenlabs.io/docs/help-center/account/general/what-happens-to-my-content-after-my-subscription-ends · https://elevenlabs.io/sound-effects-terms · Proje kaydı: `AI_REVIEW.md:4724` (12 Aralık'tan beri ücretli; eski ücretsiz dönem sesi oyundan çıkarılmış).
- **Açık noktalar:**
  1. Kayda göre plan sayfası "Commercial License for Speech and Music" diyor; ses efekti adıyla anılmıyor. Ses efekti şartları da "planın izin veriyorsa" diyor.
  2. "Beta" hizmet çıktısı ticari kullanılamıyor. Kullanılan v3 modelinin beta sayılıp sayılmadığı doğrulanmadı.
  3. Korsan'ın ilk sesleri kayda göre faturadan 3 dakika sonra üretilmiş; saat dilimi varsayım.
- **En küçük çözüm:** Fatura PDF'leri ve üretim geçmişi ekranı saklansın. ElevenLabs desteğine tek soru: "Starter'da üretilen Sound Effects v3 çıktısı ücretli oyun içeriğinde kullanılabilir mi?"
- **Ne zaman:** Kanıt saklama önce, soru sonra olabilir. **Güven:** Yüksek (iptal sonrası hak), orta (açık noktalar).

### 2.3 Emergent ile üretilen kod
- **Bulgu:** Üretilen kod kullanıcının; ticari kullanım ve satış serbest (7.2, 7.3). Ama aynı şartların 2.1 maddesi **ücretsiz planda** hizmeti kişisel ve ticari olmayan amaçla sınırlıyor. Metin kendi içinde çelişkili.
- **Kanıt:** https://app.emergent.sh/terms-of-service (31 Ağustos 2026 tarihli). İlk commit'ler `emergent-agent-e1` imzalı. Projenin üretildiği tarihteki şart metni ve kullanılan plan doğrulanmadı.
- **Eksik mi:** Plan ücretliydiyse hayır; ücretsizdiyse küçük belirsizlik.
- **En küçük çözüm:** Emergent hesabında o dönemin planına bak, faturayı sakla. Ücretsizse desteğe yazıp 7.3'ün geçerli olduğunu teyit ettir.
- **Ne zaman:** Gönderimden önce 5 dakikalık bakış. **Güven:** Yüksek (metin), düşük (hangi plan).

### 2.4 Pixabay gaz sesleri
- **Bulgu:** Oyun içinde ücretsiz ve atıfsız kullanım serbest. Sesi tek başına satmak ya da marka olarak kullanmak yasak.
- **Kanıt:** https://pixabay.com/service/license-summary/ · `assets/sounds/LICENSE-PIXABAY.md`.
- **Eksik mi:** Hayır. O dosyadaki "diğer sesler kodla sentezlendi" cümlesi eski (ElevenLabs sesleri eklendi); depo içi not, acil değil.
- **Güven:** Yüksek.

### 2.5 Yapay zekâ görselleri telifle korunmuyorsa ne olur?
- **Bulgu:** Oyunu yayımlamana ve satmana engel değil. Anlamı: biri Amca'nın saf yapay zekâ görselini kopyalarsa ABD ve AB'de telif davası açman zor olabilir. Senin seçimin, düzenlemen, elle değişikliklerin, metinlerin ve oyunun bütünü daha güçlü zemin; sınır net değil.
- **Kanıt:** ABD Yüksek Mahkemesi Thaler başvurusunu 2 Mart 2026'da reddetti, insan yazar şartı yerinde kaldı: https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html. AB özeti: https://www.europarl.europa.eu/thinktank/en/document/EPRS_BRI(2025)782585. Türkiye'deki durum doğrulanmadı.
- **Eksik mi:** Hayır, bilinmesi gereken sınır.
- **En küçük çözüm:** Düzenleme dosyalarını, istemleri ve git geçmişini sakla. İleride ad ve Amca'nın yüzü için marka tescili, telife göre daha sağlam koruma verir (önce 3.1 çözülmeli).
- **Ne zaman:** Sonra. **Güven:** Orta-yüksek.

---

## 3. Marka: "Byzantion"

### 3.1 AB'de aynı ad, aynı alan
- **Bulgu:** Hollanda'da yerleşik bir kişinin iki AB kelime markası var, ikisi de "Registered":
  - **019228572**, 9. sınıf, başvuru 5 Ağustos 2025, bitiş 2035. Listesinde **"Downloadable mobile applications"** yazıyor.
  - **019198657**, 41. sınıf, tescil Eylül 2025. Listesinde "Entertainment services" yazıyor.
- **Neden önemli:** Bizim ürün indirilebilir mobil uygulama. Ana ekrandaki ad yalnız "Byzantion". Aynı ad ve aynı mal, AB marka hukukunda en güçlü ihlal iddiasıdır (2017/1001 sayılı Tüzük, madde 9). Mağaza adına "Çatıda Amca" eklemek riski azaltabilir, kaldırdığı söylenemez. Sahibinin oyun ya da uygulama yayımladığına dair iz bulunmadı; ama bu tek başına savunma değil: kullanmama nedeniyle iptal için genel süre tescilden sonra 5 yıl.
- **Kanıt:** https://euipo.europa.eu/eSearch/#details/trademarks/019228572 (gözle okundu) · https://www.tmdn.org/tmview/#/tmview/detail/EM500000019198657 (gözle okundu). Tüzük maddeleri bu denetimde yeniden açılamadı (EUR-Lex boş döndü), genel bilgiden yazıldı.
- **Diğer ülkeler:** Aynı kişinin uluslararası tescili WIPO 1868082 (41. sınıf); İngiltere marka bülteninde yer alıyor (İngiltere'deki son durum doğrulanmadı). Kanada başvurusu bekliyor. ABD başvurusu için ilk ret yazısı gönderildiği üçüncü taraf bir sitenin arama özetinde görüldü; USPTO'dan doğrulanmadı.
- **Türkiye:** TMview'da "byzantion" 2015-07062 tescilli, ama 25 ve 35. sınıf (giyim, mağazacılık). Oyun sınıflarında aynı adlı tescil görünmedi. TÜRKPATENT'te ayrıca arama yapılmadı.
- **Eksik mi:** Evet. Olası sonuç: Apple'a şikâyet, AB'de kaldırma, ad değiştirme, tazminat talebi.
- **En küçük çözüm (biri seçilmeli):**
  1. **Adı şimdi değiştir.** En temizi, çünkü daha yayımlanmadı. Örnek: "Çatıda Amca"; yeni ad da aranmalı. Mağaza adı, ana ekran adı, paylaşım kartı ve destek sayfası değişir.
  2. **İlk çıkışta AB ülkelerini ve İngiltere'yi kapat**, bir marka vekiline danış. Riski küçültür; Kanada ve ABD için izleme gerekir. AB kapalıyken AB satıcı beyanı baskısı da azalır.
  3. Marka sahibinden yazılı izin al. Zaman alır.
- **Ne zaman:** **Gönderimden önce karar.** **Güven:** Yüksek (kayıtlar), orta-yüksek (risk derecesi; vekil görüşü şart).

### 3.2 Aynı adlı ürünler
- **Bulgu:** App Store aramasında (ABD, İngiltere, Türkiye, Almanya) "Byzantion" adlı oyun çıkmadı. Almanya'da bir gezi haritası çıktı: "Byzantion Offline Karte und Reiseführer" (1179915002). Steam'de "Succubi of Byzantion", kutu oyunlarında "Byzantion: The Justinian Era" var.
- **Kanıt:** iTunes Search API ve Steam mağaza araması, 23 Aralık 2026 · https://www.boardgameoracle.com/boardgame/price/iy0uWq7YZN/byzantion-the-justinian-era
- **Eksik mi:** Kendi başına engel değil. İstanbul'un eski adı olduğu için ad zaten zayıf ayırt edici.
- **Güven:** Orta (her ülke ve WIPO Global Brand DB taranmadı).

---

## 4. Görseller

**Yöntem:** Build 50'deki 748 görselden toplu sayfalar çıkarıldı. 25 sayfanın 16'sı (478 görsel) gözle incelendi; 12 kartpostalın hepsi, kart-tekir ve Galata, uygulama simgesi, 7 iPhone ve 7 iPad mağaza görseli bunun içinde. Bakılmayan sayfalar çoğunlukla aynı karakterlerin mevsim ve ara pozları.

**Bulunmayanlar:** okunur marka adı, okunur dükkân adı (tezgâh tabelaları boş), plaka, belirgin bayrak, tanınan film karakteri. Banknotlar yazısız ve portresiz (`mafya-banknot-1/2.png`).

### 4.1 Çizimlerde dikkat edilecekler
| Yer | Ne var | Değerlendirme | Çözüm |
|---|---|---|---|
| Amca'nın neredeyse bütün pozları (`characters/beden`, `rig`, `charge-*`), kartpostallar, mağaza görselleri | Eşofmanın kol ve bacağında **iki** beyaz şerit | Adidas'ın markası üç şerit. Adidas iki şeritli **ayakkabı markasına** karşı AB'de kazandı (https://curia.europa.eu/jcms/upload/docs/application/pdf/2018-03/cp180024en.pdf). O dava ürün üzerineydi, oyun çizimi değil. Risk düşük. | Değişiklik şart değil. Asla üçüncü şerit ekleme; eşofman ya da tişört satma. |
| `postcards/v2/kart-01.jpg`, vapur bacası | Küçük kırmızı amblem; vapur renkleri gerçek şehir vapurlarını andırıyor | Okunmuyor. Gerçek logo olduğu doğrulanmadı. | Amblemi beyaza boya, 5 dakikalık iş. |
| `characters/mafya/*` gümüş çanta | Yatay oluklu alüminyum çanta | Bilinen bir bavul markasının görünümünü andırıyor; logo yok. Düşük. | Dokunma. |
| `kart-04`, `kart-05`, `kart-11`, arka planlar | Boğaz köprüleri; kart-11'de arkada modern bir asma köprü | Modern yapı. Türkiye'deki açık alan istisnasının (FSEK 40) metni bu denetimde doğrulanmadı; bazı ülkelerde kural farklı. Çizimde küçük arka plan. Düşük. | Dokunma. |
| Galata Kulesi, Kız Kulesi, Haydarpaşa, Beylerbeyi, Rumeli Hisarı | Tarihî yapılar | Telif açısından sorun görülmedi. | Yok |
| `kart-05` (Ortaköy Camii), `kart-02`, `kartpostal-galata.jpg` | Cami ve minareler manzara içinde | Hukuki ret sebebi görülmedi. Kart-05'te Amca yalnız kumpir yiyor. | Bu sahnelere gaz şakası koyma. |
| Kedi adı "Tombili" (`src/game/mahalle.ts:143`) | İstanbul'un ünlü sokak kedisinin adı | Sorun görülmedi. | Yok |

- **Ne zaman:** Vapur amblemi sonraki build'de; gerisi iş gerektirmiyor. **Güven:** Orta-yüksek.

### 4.2 Apple emojileri
- **Bulgu:** Kural 5.2.5 uygulamaların Apple emojisi içeremeyeceğini söylüyor. Oyunda emoji çok yerde grafik gibi: 💩 iniş yazısı (`app/index.tsx:2864`), 🐟 46 punto (`:6203`), 🍵🥯💈 (`:6192`), 👻🏁🐈📮 başlıklar. Mağaza görseli `07-kediler.png` başlığında da 🐈 var.
- **Kanıt:** https://developer.apple.com/app-store/review/guidelines/ (5.2.5) · 2018'de emoji yüzünden retler: https://blog.emojipedia.org/apples-emoji-crackdown/ ve https://mjtsai.com/blog/2018/01/23/rejected-from-the-app-store-for-emoji-in-screenshot. Uygulama tutarsız; bugünkü sıklık doğrulanmadı.
- **Eksik mi:** Kesin ihlal denemez (metin içindeki sistem emojisi yaygın), ama ret ihtimali var.
- **En küçük çözüm:** `07-kediler.png` içindeki emojiyi sil. Yeni build çıkacaksa büyük üçünü (💩, 🐟, tezgâh emojileri) kendi çizimlerinle değiştir; tezgâh ve kedi çizimleri zaten var.
- **Ne zaman:** Görsel önce; oyun içi, build açılmışken. **Güven:** Orta.

### 4.3 Şablon dosyaları
- **Bulgu:** `react-logo*.png`, `partial-react-logo.png`, `app-image.png` pakete girmiyor. expo-router'ın küçük simgeleri (sitemap, error vb.) giriyor; MIT kapsamında.
- **Kanıt:** build 50 içinde ad araması boş döndü. **Eksik mi:** Hayır. **Güven:** Yüksek.

---

## 5. WeatherKit atfı

### 5.1 Menü
- **Bulgu:** Karşılanıyor: hava satırının yanında " Weather" yazısı ve Apple'ın yasal sayfasına bağlantı var. Yazı 10 punto; Apple "açıkça göster" diyor, ölçü vermiyor.
- **Kanıt:** `app/index.tsx:6996-6999`, stil `:8673`, bağlantı `modules/byzantion-gamecenter/ios/ByzantionGameCenterModule.swift:696-703`. Kural: https://developer.apple.com/weatherkit/get-started/
- **Eksik mi:** Hayır. İstersen 12 punto yap. **Güven:** Yüksek.

### 5.2 Paylaşım kartı
- **Bulgu:** Kart, Apple'dan gelen hava durumunu ve sıcaklığı yazıyor ("18 Kasım, yağmurlu, 12°"), ama " Weather" yok. Üstelik oyunun dışına çıkıyor.
- **Kanıt:** `app/index.tsx:6935` → `src/game/ShareCard.tsx:80-82`; metni `src/game/istanbul.ts:160-168` üretiyor.
- **Eksik mi:** Evet. Apple verisi gösterilen yerde marka ve bağlantı isteniyor; paylaşılan resim için ayrı istisna bulunmadı.
- **En küçük çözüm:** Kartta havayı kaldır, zaten var olan yedek metni ("23 Aralık, İstanbul") hep kullan. Tek satır. Resimde tıklanabilir bağlantı olamayacağı için en temizi bu.
- **Ne zaman:** Gönderimden önce (yeni build). **Güven:** Yüksek (eksik), orta (Apple'ın yakalama olasılığı).

### 5.3 Oyun içi hava yazısı ve gökyüzü
- **Bulgu:** Günde bir kez "Yağmur var.", "Lodos var." yazısı çıkıyor (`app/index.tsx:2073`), yanında atıf yok. Gökyüzü ve yağmur görüntüsü dönüştürülmüş kullanım sayılabilir; Apple bunun için de "Weather" kaynağı ve değiştirildi notu istiyor.
- **Eksik mi:** Gri alan. Bir geliştirici atfı her hava ekranına koyunca, bir başkası yalnız ayarlara koyunca onay almış (https://developer.apple.com/forums/thread/727294 çevresindeki forum yazıları, arama özetinden).
- **En küçük çözüm:** Destek sayfasına bir cümle: hava verisi Apple Weather'dan gelir ve oyuna uyarlanır, yanına yasal bağlantı. Kod gerekmez.
- **Ne zaman:** Destek sayfasıyla birlikte. **Güven:** Orta.

### 5.4 Saklama ve Open-Meteo
- **Bulgu:** Hava telefonda en çok 6 saat kullanılıyor, 30 dakikada bir yenileniyor. Apple yalnız geçici ve sınırlı önbelleğe izin veriyor (sözleşme, Ek 8, madde 1.6); makul görünüyor. Open-Meteo yedeği gerçek telefonda çalışmıyor, yalnız simülatörde. Bu iyi: ücretsiz sürümü ticari uygulamalar için değil.
- **Kanıt:** `src/game/istanbul.ts:100-101`, `app/index.tsx:1993-2001`, `ByzantionGameCenterModule.swift:106-112` · https://open-meteo.com/en/terms
- **Eksik mi:** Hayır. **Güven:** Orta-yüksek.

---

## 6. Apple sözleşmeleri ve inceleme kuralları

### 6.1 Paid Apps sözleşmesi, banka, vergi
- **Bulgu:** Oyun ücretsiz ama satın alma var, o yüzden bu sözleşme şart. Etkin değilse satın almalar incelemeye giremez ve satılamaz. Yalnız hesap sahibi imzalar.
- **Kanıt:** https://developer.apple.com/help/app-store-connect/manage-agreements/sign-and-update-agreements/ . Depoda "etkin" olduğuna dair kayıt bulunmadı; `PREFLIGHT_REPORT.md:122-132` bunu App Store Connect'te bakılacak iş diye bırakmış.
- **Eksik mi:** Bu denetimde doğrulanmadı (App Store Connect'e girilmedi).
- **En küçük çözüm:** App Store Connect > Business: Paid Apps satırı "Active" mi, banka ve vergi formu tamam mı bak. Eksikse kullanıcı kendisi doldurur.
- **Ne zaman:** Gönderimden önce, **bugün**; onay beklemesi olabilir. **Güven:** Yüksek (kural), düşük (şu anki durum).

### 6.2 Kullanıcı sözleşmesi (EULA)
- **Bulgu:** Özel metin girilmezse Apple'ın standart EULA'sı her ülkede geçerli olur. Abonelik, hesap ve sohbet olmadığı için yeterli. "Gerçek zamanlı hava yönlendirmesi" uygulamalarından istenen özel uyarı, havayı dekor olarak kullanan oyun için gerekli görünmüyor.
- **Kanıt:** https://developer.apple.com/help/app-store-connect/manage-app-information/provide-a-custom-license-agreement/ · geliştirici sözleşmesi Ek 8, madde 2.2.
- **Eksik mi:** Hayır. **Güven:** Orta-yüksek.

### 6.3 Satın alma bilgileri ve sürüme ekleme
- **Bulgu:** Her ürün için görünen ad (2-30 karakter), açıklama (en çok 45), en az bir dil ve inceleme ekran görüntüsü gerekiyor. İlk satın alma yeni sürümle **aynı gönderimde** gitmeli. 5 ürün henüz eklenmemiş (brif).
- **Kanıt:** https://developer.apple.com/help/app-store-connect/reference/in-app-purchase-information/ · https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase/
- **Eksik mi:** Evet, bilinen iş. Alanların dolu olduğu doğrulanmadı.
- **En küçük çözüm:** 5 ürünü ve 2 sıralama tablosunu taslak gönderime ekle.
- **Ne zaman:** Gönderim anında. **Güven:** Yüksek.

### 6.4 Geri yükleme (3.1.1) ve gizlilik bağlantısı (5.1.1)
- **Bulgu:** İkisi de var: Karakter kartında "Satın alımları geri yükle", menüde "Destek ve gizlilik". Fiyat mağazadan okunuyor, gelmezse tekrar deneme var.
- **Kanıt:** `src/game/KarakterKart.tsx:61-69,139`, `ByzantionGameCenterModule.swift:474-477`, `app/index.tsx:7058-7060`.
- **Eksik mi:** Hayır (kod okundu, telefonda denenmedi). **Güven:** Yüksek.

### 6.5 "Data Not Collected"
- **Bulgu:** Savunulabilir. Apple'ın kendi topladığı veriyi geliştirici beyan etmez; geliştiricinin sunucusu, analitiği ve reklamı yok. Hava sorgusu sabit İstanbul konumuyla yapılıyor. Destek e-postası uygulamadan form göndermiyor, kullanıcı web sayfasından kendisi yazıyor. PrivacyInfo.xcprivacy de "toplanan veri yok" diyor.
- **Kanıt:** https://developer.apple.com/app-store/app-privacy-details/ (Game Center ve WeatherKit adıyla geçmiyor) · build 50 `PrivacyInfo.xcprivacy`.
- **Eksik mi:** Etiket için hayır. Analitik ya da sunucu eklenirse beyan değişmeli. **Güven:** Orta-yüksek.

### 6.6 Destek ve gizlilik sayfası
- **Bulgu:** Sayfa eski ve biraz eksik:
  - "Open-Meteo" iki dilde de geçiyor; mağaza sürümü kullanmıyor.
  - İngilizcede "tea card" yanlış; doğrusu "Character".
  - Destek için yazılan e-postanın ne kadar saklandığı yazmıyor; "kişisel veri toplamaz" cümlesi bu yüzden fazla kesin.
  - Game Center arkadaş listesinin ne için okunduğu yazmıyor.
- **Kanıt:** `~/Projeler/byzantion-destek/index.html` · kural 5.1.1(i): https://developer.apple.com/app-store/review/guidelines/
- **Eksik mi:** Evet, küçük.
- **En küçük çözüm:** İki düzeltme + iki cümle: "Bize yazarsan e-postanı yalnız yanıt vermek için kullanırız, istersen sileriz." ve "Arkadaş listeni izin verirsen yalnız oyunda rekorları göstermek için okuruz; bize gelmez." Aynı anda 5.3'teki hava cümlesi.
- **Ne zaman:** Gönderimden önce; yayımlamak kullanıcı onayı ister. **Güven:** Yüksek.

### 6.7 Mağaza sayfası ile oyunun uyumu (2.3)
- **Bulgu 1, gaz:** iPhone 01 ve 03 ile iPad 01, 02 ve 03'te gaz bulutu çizilmemiş; gerçek oyunda her zıplayışta var. Açıklama metinlerinde de gazdan söz yok. İnceleme notu ve 13+ yaş beyanı dürüst, ama bunları müşteri sayfada açıkça görmüyor. Kural 2.3, ekran görüntüsünün ve metnin asıl deneyimi doğru göstermesini istiyor.
  - **Kanıt:** `MAGAZA-SAYFASI-2026-12-22/METIN.md` (ekran görüntüleri notu), `aciklama-*.txt`; görseller gözle görüldü.
  - **Eksik mi:** Evet, orta risk. Hem ret hem "böyle olduğunu bilmiyordum" iadesi doğurabilir.
  - **En küçük çözüm:** Açıklamaya bir satır. TR: "Amca her zıplayışta gaz kaçırır. Mizah kaba, baştan söyleyelim." EN: "Uncle passes gas on every jump. The humor is crude; fair warning." İyisi: 01 görselini gerçek bulutla yeniden çekmek. Alt başlık ve ad temiz kalabilir.
- **Bulgu 2, dil:** İki İngilizce açıklama da en üstte "The game is in Turkish." diyor. Görsellerin Türkçe olması da arayüzü doğru gösteriyor. Eksik değil.
- **Bulgu 3, satın alma:** Satın alınan şey görünen karelerde "Ayrı satılır" yazıyor. iPhone ve iPad 05'te fiyat yerine "Seç" var; küçük fark, bu not yeterli görünüyor.
- **Ne zaman:** Metin satırı gönderimden önce. **Güven:** Orta-yüksek.

---

## Tek yeni build'de toplanacaklar
1. Ad değişecekse yeni ad (3.1).
2. Paylaşım kartından hava çıkar (5.2).
3. Settings.bundle ile lisans metinleri (1.1, 1.2).
4. İsteğe bağlı: 💩, 🐟 ve tezgâh emojileri (4.2), vapur amblemi (4.1).

## Bakılmayan ya da doğrulanamayan
- App Store Connect'in içi (sözleşme, banka, vergi, satın alma alanları).
- USPTO ve WIPO'nun kendi siteleri; TÜRKPATENT'te ayrı arama; İngiltere tescilinin son durumu.
- Emergent planı, ElevenLabs v3'ün beta olup olmadığı.
- 748 görselin 270 tanesi.
- Paketin kaynak haritası bugünkü depodan çıkarıldı, build 50'nin JS'inden değil.
