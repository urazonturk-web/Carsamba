# Apple App Store kuralları ve yasal kısıtlar: Byzantion (Türkiye + global, 2025–2026)

Kapsam: tek dokunuşlu absürt mizah oyunu (zıplamada osuruk sesi, düşüşte terlik, bulutlardan yıldırım, zorluğu değiştiren iksirler). Türkçe öncelikli, sunucu yok, kalıcı kozmetik karakter IAP'leri (~79,99 TL). Ödüllü reklam ve "satın alımları geri yükle" akışı düşünülüyor.
Araştırma tarihi: 2026-12-12. Apple Guidelines sayfasında görünen bir "son güncelleme" tarihi çekilemedi. Alıntılar canlı sayfadan alındı: https://developer.apple.com/app-store/review/guidelines/

## S1: App Review Guidelines (3.1.1, 3.1.2, 3.2.2, 4.3, 1.1.6/4.2, 2.3, 5.1.1, 5.1.2, 1.3, loot box)

### Özet
En yüksek ret riski **4.3(b)**. Bu madde "fart, and burp apps" türünü açıkça düşük kaliteli sayıyor. Osuruk sesi bu yüzden oyunun ana fikri gibi değil, tam bir oyunun içindeki bir unsur gibi sunulmalı (screenshot'larda, açıklamada ve Review Notes'ta). IAP tarafında kalıcı kozmetikler non-consumable olarak satılmalı ve bir geri yükleme mekanizması bulunmalı. İksirler parayla satılmıyor ve rastgele değilse loot box odds kuralı devreye girmiyor.

### Kaynaklı bulgular
- **3.1.1 (IAP zorunluluğu):** "If you want to unlock features or functionality within your app ... you must use in-app purchase. Apps may not use their own mechanisms to unlock content or functionality, such as license keys ... QR codes" — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#in-app-purchase)
- **3.1.1 (geri yükleme):** "Any credits or in-game currencies purchased via in-app purchase may not expire, and you should make sure you have a restore mechanism for any restorable in-app purchases." Kalıcı karakterler non-consumable olduğu için "restorable" sayılır. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#in-app-purchase)
- **3.1.1 (loot box):** "Apps offering 'loot boxes' or other mechanisms that provide randomized virtual items for purchase must disclose the odds of receiving each type of item to customers prior to purchase." — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#in-app-purchase)
- **3.1.2:** Yalnızca otomatik yenilenen abonelikleri düzenliyor ("Apps may offer auto-renewable in-app purchase subscriptions..."). Abonelik yoksa uygulanmaz. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#subscriptions)
- **3.2.2(iii):** Kabul edilmeyenler arasında "Artificially increasing the number of impressions or click-throughs of ads, as well as apps that are designed predominantly for the display of ads." — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#unacceptable)
- **3.2.2(x):** Değerlendirme yapmaya veya başka uygulama indirmeye zorlamak yasak. Ama "Apps may otherwise incentivize users to take specific actions within apps (such as by completing a level or watching an ad)." Yani ödüllü reklam açıkça serbest. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#unacceptable)
- **4.3(b):** "Other kinds of apps, such as drinking games, Kama Sutra, fart, and burp apps, are mediocre, low-quality, or low-effort and do not add value to the App Store. Repeated submissions of this kind may lead to removal from the Apple Developer Program." Aynı maddede "sound effects" uygulamaları da doymuş kategori sayılıyor ve "meaningfully different or improved experience" bekleniyor. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#spam)
- **4.3(a):** Aynı uygulamayı birden fazla Bundle ID ile gönderme. Varyasyonları IAP ile sun. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#spam)
- **4.2 (Minimum Functionality):** "If your App doesn't provide some sort of lasting entertainment value or adequate utility, it may not be accepted." — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#minimum-functionality)
- **1.1.6:** "trick/joke functionality, such as fake location trackers" yasak ve "Stating that the app is 'for entertainment purposes' won't overcome this guideline." Bu madde sahte işlev iddia eden uygulamalar için. Gerçek bir oyun bu kapsama girmez (çıkarım, aşağıya bakın). — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **2.3.1(a):** Yeni özellikler Review Notes'ta "with specificity" anlatılmalı. Uygulamada olmayan içeriği veya "a false price" tanıtmak, App Store içinde ya da dışında, kaldırılma ve hesap kapatılma sebebi. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata)
- **2.3.3:** "Screenshots should show the app in use, and not merely the title art, login page, or splash screen." — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata)
- **2.3.4:** "previews may only use video screen captures of the app itself" (anlatım ve metin bindirmesi serbest). — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata)
- **2.3.7:** Uygulama adı en fazla 30 karakter. Metadata'ya marka adı, popüler uygulama adları veya fiyat bilgisi doldurulamaz. "Metadata such as app names, subtitles, screenshots, and previews should not include prices". — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata)
- **5.1.1(i):** Gizlilik politikası linki hem App Store Connect'te hem uygulama içinde "easily accessible" olmalı. Reklam ağı ve SDK gibi üçüncü tarafların aynı korumayı sağlayacağını teyit etmeli, saklama/silme ve rıza geri çekme yollarını açıklamalı. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#data-collection-and-storage)
- **5.1.1(v):** Hesap tabanlı özellik yoksa oyuncuya giriş zorunlu kılınmamalı. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#data-collection-and-storage)
- **5.1.2(i):** "You must receive explicit permission from users via the App Tracking Transparency APIs to track their activity." Uygulama, işlevini, içeriğini veya "monetary or other compensation" vermeyi izleme iznine bağlayamaz. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#data-use-and-sharing)
- **1.3 Kids:** Satın alma fırsatları ve dış linkler yalnızca parental gate arkasında olabilir. "Apps in the Kids Category should not include third-party analytics or third-party advertising". Bağlamsal reklama ancak sınırlı durumlarda, insan denetimli kreatif politikası olan sağlayıcılarla izin var. Kategori bir kez seçilince sonraki güncellemelerde de bu kurallara uyulması beklenir. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#kids)
- **5.2.5:** Apple ürünlerine veya reklam temalarına "confusingly similar" uygulama ya da arayüz yapılamaz. Apple emoji kullanılamaz. — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- **Privacy manifest:** `PrivacyInfo.xcprivacy`. Apple'ın sayfası çekilemedi. Bilinen kurallar: zorunlu gerekçeli API'ler (örn. UserDefaults) için gerekçe beyan edilir, `NSPrivacyTracking` ve `NSPrivacyTrackingDomains` kullanılır, yaptırım 1 Mayıs 2024'te başladı, yaygın SDK listesindeki SDK'lar kendi manifestlerini ve imzalarını getirmeli. Bunlar birincil kaynaktan teyit edilmedi (bkz. Boşluklar). — [Apple doc (başlık)](https://developer.apple.com/documentation/bundleresources/privacy-manifest-files)
- **Gizlilik etiketleri:** Entegre ettiğiniz SDK'ların pratiklerini de beyan etmek zorundasınız ("including the practices of third-party partners whose code you integrate"). "Data that is processed only on device is not 'collected'." Reklam SDK'sı için tipik beyanlar: Identifiers > Device ID ("device's advertising identifier") ve Usage Data > Advertising Data. — [Apple App Privacy Details](https://developer.apple.com/app-store/app-privacy-details/)
- **ATT ayrıntıları:** İzin yoksa IDFA "all zeros" döner. Teşvikli rıza yasak (5.1.2(i)). Şeffaf olması şartıyla özel bir ön ekran (pre-prompt) serbest. Parmak izi (fingerprinting) yasak. IDFA yerine başka bir kimlikle izleme de yasak. EU'da iOS 27.2'den itibaren "Additional Information" butonlu alternatif ATT ekranı geldi ve bir yıl sonra yeniden sorulabiliyor. — [Apple User Privacy and Data Use](https://developer.apple.com/app-store/user-privacy-and-data-use/)

### Çıkarımlar
- **Restore:** Kılavuz "should" diyor. Uygulamada inceleme ekipleri non-consumable içeren uygulamalarda görünür bir "Satın Alımları Geri Yükle" butonu arıyor. StoreKit 2 ile açılışta `Transaction.currentEntitlements`, butonda `AppStore.sync()` yeterli. Sunucu gerekmiyor.
- **İksirler / loot box:** 3.1.1'deki odds kuralı "randomized virtual items **for purchase**" ifadesine bağlı. İksirler parayla veya IAP ile alınmıyorsa ve oynanışla ya da ödüllü reklamla kazanılıyorsa bu kural uygulanmaz. İksir parayla satılır ve içeriği rastgele olursa, satın almadan önce olasılık gösterimi zorunlu hale gelir. Ayrıca yaş derecesinde "Loot Boxes" sorusu evet olur, Avustralya'da da 16+ çıkar (bkz. S2).
- **4.3(b) savunması:** Review Notes'ta oyunun mekaniklerini (iksirler, yıldırım engelleri, karakterler, ilerleme) somut olarak anlatın. İlk screenshot ses gag'ini değil oynanışı göstersin. App adı ve alt başlık "osuruk" kelimesi üzerine kurulmasın. "Sound effects" veya "fart app" algısı ret riskini artırır.
- **1.1.6:** Byzantion gerçek bir oyun olduğu için doğrudan uygulanmaz. Yine de "şaka/prank" diye pazarlanmamalı.
- **Ödüllü reklam:** Ödül oyun içi olmalı (iksir, devam hakkı). Ekranın çoğunu reklam kaplamamalı (3.2.2(iii)). ATT iznine karşılık ödül verilmemeli (5.1.2(i)).
- **Kids kategorisi seçilmemeli:** Mizah tonu ve reklam SDK'sı Kids kurallarıyla çatışır.

### Boşluklar
- Guidelines sayfasının son güncelleme tarihi ve değişiklik notları bu oturumda çekilemedi.
- Privacy manifest ve StoreKit "restoring purchased products" sayfaları boş döndü. Yukarıdaki teknik özet birincil kaynaktan doğrulanmadı.
- AB'de dağıtım için Apple'ın DSA "trader status" beyanı zorunluluğu (2025) bu oturumda doğrulanmadı. AB'de yayın düşünülüyorsa ayrıca kontrol edilmeli.

## S2: Yaş derecelendirmesi (2025 yeni anket: 13+/16+/18+)

### Özet
Yeni sistem 4+/9+/13+/16+/18+ derecelerinden oluşuyor ve anket 31 Ocak 2026'dan beri zorunlu. Byzantion'un "Profanity or Crude Humor" (osuruk mizahı) ve "Cartoon or Fantasy Violence" (yıldırım, terlik) cevapları "Infrequent" ise sonuç **9+**, "Frequent" ise **13+** olur. Reklam ve loot box en fazla 9+ getirir (Avustralya'da loot box 16+).

### Kaynaklı bulgular
- 24 Temmuz 2025 duyurusu: "The updated age rating system adds 13+, 16+, and 18+ to the existing 4+ and 9+ ratings." Yeni zorunlu sorular: in-app controls, capabilities, medical or wellness topics, violent themes. Cevaplar 31 Ocak 2026'ya kadar verilmeliydi, yoksa güncelleme gönderimi kesintiye uğrar. — [Apple Developer News](https://developer.apple.com/news/?id=ks775ehf); [Upcoming requirement](https://developer.apple.com/support/upcoming-requirements/requirement-20260131a)
- 12+ ve 17+ kaldırıldı. Mevcut uygulamalar eski cevaplara göre otomatik olarak yeniden derecelendirildi. — [MacRumors](https://www.macrumors.com/2025/07/25/apple-overhauls-app-store-age-ratings/)
- Global değerler tablosu: Cartoon or Fantasy Violence Infrequent 9+, Frequent 13+. Profanity or Crude Humor Infrequent 9+, Frequent 13+. Mature/Suggestive Infrequent 9+, Frequent 16+. Simulated Gambling Infrequent 13+, Frequent 18+. Loot Boxes 9+. Advertising 4+. Unrestricted Web Access 16+. Social Media 13+. UGC ve Messaging 4+. Parental Controls ve Age Assurance 4+. — [ASC Help – Age ratings](https://developer.apple.com/help/app-store-connect/reference/age-ratings)
- Avustralya bölgesel değerleri: loot box 16+, infrequent simulated gambling R 18+. Brezilya'nın kendi pictogram sistemi var. Kore ve Vietnam için ayrı bölümler var. Türkiye için bölgesel bir değer görülmedi (sayfanın son ~18 bin karakteri okunmadı). — [ASC Help – Age ratings](https://developer.apple.com/help/app-store-connect/reference/age-ratings)

### Çıkarımlar
- Osuruk sesi mizahı "Crude Humor" kapsamında. Her zıplamada çaldığı için dürüst cevap muhtemelen "Frequent", bu da **13+** demek. Yanlış beyan 2.3 (doğru metadata) kapsamında risk taşır.
- Rastgele iksir kumarhane mekaniği değil. Bahis veya kumar teması yoksa Simulated Gambling "None" işaretlenmeli.
- Reklam varsa "Advertising" sorusu evet olmalı. Bu 4+ olduğu için dereceyi yükseltmez.
- 13+ derecesi Kids kategorisini zaten dışarıda bırakır.

### Boşluklar
- Anketin tam soru ve cevap metni (None/Infrequent/Frequent seçenekleri) ile "Advertising" sorusunun tanımı doğrudan okunamadı.
- Türkiye'ye özgü bir Apple bölgesel derecesi bulunamadı.

## S3: Reklam ve pazarlama kuralları (Apple)

### Özet
Rozet yalnızca Apple'ın verdiği haliyle kullanılır. "App Store" çevrilmez. Ürün adlarında Apple markası kullanılamaz ("iPhone Byzantion" değil, "Byzantion, iPhone için"). Oyun içi reklam yaşa uygun olmalı. Kids kategorisinde üçüncü taraf reklam yok.

### Kaynaklı bulgular
- Rozet: "Never translate App Store or create your own localized badge." Apple'ın verdiği yerelleştirilmiş rozetler kullanılır. Minimum boyut ekranda 40 px, baskıda 10 mm. Boşluk en az rozet yüksekliğinin 1/4'ü. "Don't modify, angle, or animate the App Store badge." Bir yerleşimde tek rozet, ana mesaja göre ikincil konumda. Yayın öncesi pre-order rozeti kullanılır, yayında download rozetine geçilir. Lisans yalnızca "applications that are available for download on the App Store" için. — [Apple Marketing Guidelines](https://developer.apple.com/app-store/marketing/guidelines/)
- Markalar: "Don't say iPhone app name", bunun yerine "app name for iPhone" kullanılmalı. iPhone küçük i ile yazılır, tümü büyük harf yazılmaz. "iPhone App Store" veya "Apple App Store" denmez. URL Apple markasıyla başlamaz. Ürün görselleri değiştirilmez (eğme, kırpma, animasyon yok). İlişkiyi yanlış ima eden kullanım yasak. Rozet kullanılıyorsa uluslararası kredi satırı eklenir: "… are trademarks of Apple Inc., registered in the U.S. and other countries." — [Apple Marketing Guidelines](https://developer.apple.com/app-store/marketing/guidelines/)
- Oyun içi reklam ve kategori: Kids'te üçüncü taraf reklam ve analitik yasak (istisnalar dar) — [Guidelines 1.3](https://developer.apple.com/app-store/review/guidelines/#kids). Uygulama dışındaki yanıltıcı pazarlama (olmayan içerik, sahte fiyat) da 2.3.1(a) kapsamında. — [Guidelines 2.3.1](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata)

### Çıkarımlar
- TikTok/Reels videolarında yalnızca gerçek oynanış gösterilmeli. Olmayan bir karakteri veya özelliği göstermek 2.3.1(a) riskidir. "Ücretsiz" iddiası IAP ve reklam varlığıyla tutarlı olmalı.
- Reklam SDK'sında (AdMob vb.) içerik derecesi filtresi uygulamanın App Store derecesine göre ayarlanmalı. Bu genel iyi uygulama, Apple'da açıkça yazan bir kural bulunamadı.

### Boşluklar
- Apple'ın 1.3 dışında "ads must be age-appropriate" diyen ayrı bir maddesi bu oturumda tam metin olarak bulunamadı. Guidelines sayfasının son 14 bin karakteri (5.2–5.6) okunmadı.

## S4: Türkiye hukuku (KVKK, mesafeli satış, Reklam Kurulu, çocuk/oyun düzenlemesi, URL'ler)

### Özet
Sunucu olmasa bile reklam SDK'sı reklam kimliği ve cihaz verisini yurt dışına gönderir. Bu nedenle KVKK kapsamında aydınlatma metni ve büyük ihtimalle açık rıza veya yurt dışı aktarım mekanizması gerekir. IAP'te satıcı ve iadeyi yöneten taraf Apple'dır. Mesafeli Sözleşmeler Yön. m.15/1-(ğ) anında teslim edilen gayrimaddi mallarda cayma hakkını kaldırır. Influencer kampanyalarında 1 Ağustos 2026'dan beri "Reklam/Tanıtım" ibaresi ve reklamverenin adı ilk bakışta görünür olmalı. Nisan 2026'da TBMM'den geçen oyun platformu düzenlemesi esas olarak platformları (App Store gibi) hedefliyor.

### Kaynaklı bulgular
**KVKK**
- 2024 değişikliğiyle yurt dışı aktarım kuralları 1 Haziran 2024'te yürürlüğe girdi. Eski açık rıza ile aktarım için geçiş süresi 1 Eylül 2024'te bitti. Kurum aktarım rehberini 2 Ocak 2025'te yayımladı. Standart sözleşmeler Kuruma bildirilir. — [Gün + Partners KVKK 2025](https://gun.av.tr/media/rernzgat/fikir-liderligi-kvkk-2025.pdf); [Gün + Partners KVKK 2026](https://gun.av.tr/media/uirdjt3w/fikir-liderligi-kvkk-2026.pdf)
- Zorunlu olmayan SDK'lar ve pazarlama için ayrı açık rıza gerekir. Yurt dışı aktarım varsa KVKK m.9 uygulanır (hukuk bürosu görüşü). — [Öner Hukuk](https://oner.av.tr/mobil-uygulama-web-sitesi-yasal-metinler/)
- Kurum, mobil uygulama bildirimlerinde operasyonel bildirim ile reklam bildirimi onayının birbirine bağlanmasını eleştirdi ve "parçalı açık rıza" bekliyor. — [KVKK duyurusu](https://www.kvkk.gov.tr/Icerik/8578/mobil-uygulamalar-uzerinden-gonderilen-anlik-bildirimlere-iliskin-kamuoyu-duyurusu)
- VERBİS istisnası: yıllık çalışan sayısı 50'den az ve yıllık mali bilanço 100 milyon TL'den az (Kurul 2023/1154). Ana faaliyeti özel nitelikli veri işleme olanlar için 10 kişi / 10 milyon TL (2025/1572). — [KVKK 2023/1154](https://kvkk.gov.tr/Icerik/7647/2023-1154); [Hukuki Haber 2025/1572](https://www.hukukihaber.net/kisisel-verileri-koruma-kurulunun-04092025-tarihli-ve-20251572-sayili-karari-isiginda-verbis-kayit-yukumlulugunun-istisna-kapsaminda-degisimi)

**Mesafeli satış ve iade**
- MSY m.15/1-(ğ): "Elektronik ortamda anında ifa edilen hizmetler veya tüketiciye anında teslim edilen gayrimaddi mallara ilişkin sözleşmeler" cayma hakkı dışında. 2022 değişikliğinin (ı), (j), (k) bentleri 1/1/2026'ya ertelendi, sonra Danıştay 6/5/2026 kararlarıyla iptal edildi. — [Lexpera MSY](https://www.lexpera.com.tr/mevzuat/yonetmelikler/mesafeli-sozlesmeler-yonetmeligi)
- Apple TR Hizmet Şartları: "Apple, App Store'u işletirken Uygulama Sağlayıcılarının aracısı olarak hareket eder". Kayıtlı satıcı Apple Distribution International Ltd. (bölge listesinden çıkarım). Genel kural "Tüm İşlemler nihaidir". İçerik teslim edilemezse yeniden teslim veya iade. — [Apple Media Services Terms (TR)](https://www.apple.com/legal/internet-services/itunes/tr/terms.html)

**Reklam Kurulu / influencer**
- "Sosyal Medya Etkileyicileri Tarafından Yapılan Ticari Reklam ve Haksız Ticari Uygulamalar Hakkında Kılavuz" 4 Mayıs 2021'de kabul edildi. Reklamveren etkileyiciyi bilgilendirmek ve uyumu sağlamakla yükümlü, sorumluluğu etkileyiciye devredemez. — [Ticaret Bakanlığı](https://ticaret.gov.tr/haberler/ticaret-bakanligi-sosyal-medya-etkileyicileri-icin-kilavuz-yayimladi); [Kılavuz PDF](https://iabtr.org/wp-content/uploads/2024/06/Sosyal-Medya-Etkileyicileri-Tarafindan-Yapilan-Ticari-Reklam-ve-Haksiz-Ticari-Uygulamalar-Hakkinda-Kilavuz1062021101250.pdf); [TRT Haber](https://www.trthaber.com/foto-galeri/5-soruda-sosyal-medya-reklamlari-duzenlemesi/35347.html)
- 2026 değişikliği (yönetmelik m.23/A), hukuk yorumuna göre 1 Temmuz 2026'da yayımlandı ve 1 Ağustos 2026'da yürürlüğe girdi. Getirdikleri: "Reklam" veya "Tanıtım" ibaresi ve reklamverenin adı zorunlu. Yalnızca #işbirliği veya #ortaklık kullanmak yetmez. İbare kaydırmadan görünmeli, diğer etiketlerden önce gelmeli, platform simgelerinin altında kalmamalı ve her gönderide tekrarlanmalı. Sesli yayınlarda başta söylenmeli. Resmî Gazete metniyle doğrulanmadı. — [Hukuki Haber](https://www.hukukihaber.net/influencer-reklamlarinda-yeni-donem-reklam-ibaresi-tek-basina-yeterli-mi)

**Çocuk ve oyun düzenlemesi**
- "Sosyal Hizmetler Kanunu ve Bazı Kanunlarda Değişiklik Yapılmasına Dair Kanun Teklifi" Nisan 2026'da TBMM Genel Kurulu'nda kabul edildi. Oyun platformlarına yaş derecelendirmesi (derecelendirilmemiş oyun sunulamaz), ebeveyn kontrolü (satın alma, kiralama ve ücretli aboneliğin ebeveyn onayına bağlanması) ve günlük erişimi 100 binin üzerinde olan yurt dışı platformlar için BTK'ya bildirilen temsilci zorunluluğu getiriyor. Resmî Gazete'de yayımdan 6 ay sonra yürürlüğe girecek. — [Yeni Şafak, 22.04.2026](https://www.yenisafak.com/cocuklar-icin-yeni-koruma-kalkani-devrede-oyun-platformlarinda-neler-degisecek-hangi-onlemler-alindi-h-4817704)
- Komisyon aşamasında yaş doğrulama sorumluluğu geliştiricilerden alınıp platformlara verildi. — [DonanımHaber](https://www.donanimhaber.com/oyun-yasasi-tbmm-komisyonundan-gecti-degisiklikler-yapildi--203994)

**URL gereklilikleri**
- Gizlilik politikası URL'si App Store Connect'te ve uygulama içinde zorunlu (5.1.1(i)). — [Apple Guidelines](https://developer.apple.com/app-store/review/guidelines/#data-collection-and-storage)

### Çıkarımlar
- **KVKK:** Geliştirici Türkiye'deki oyunculara yönelik bir veri sorumlusu sayılır. Reklam SDK'sı varsa aydınlatma metni (gizlilik politikası içinde, Türkçe) gerekir. Kişiselleştirilmiş reklam için ayrıca açık rıza alınmalı (ATT tek başına KVKK rızasının yerini tutar mı, belirsiz). Yurt dışı aktarım için m.9 mekanizması gerekir. En sade yol: sadece kişiselleştirilmemiş reklam ya da hiç reklam yok. VERBİS kaydı küçük bir şahıs işletmesi için büyük olasılıkla gerekmez.
- **İade:** Satıcı Apple olduğundan iadeler Apple üzerinden (reportaproblem) yürür. Geliştiricinin ayrı bir mesafeli satış sözleşmesi hazırlaması gerekmez. Apple'ın iade bildirimiyle karakter erişimini kaldırmak (repo commit c653a37'de yapılmış) tutarlı bir yaklaşım.
- **Oyun yasası:** Yükümlülükler App Store'a (platform) düşüyor gibi görünüyor. Geliştiriciye dolaylı etkisi doğru yaş derecesi beyanı ve Apple'ın ebeveyn onayı akışlarına (Ask to Buy) uyum olur.
- **Influencer kampanyası:** Brif belgesine "Reklam" ibaresi + "Byzantion" adı + ilk karede görünürlük şartı yazılmalı. Reklamveren de sorumlu.
- **Destek URL'si:** Apple'ın App Store Connect'te zorunlu "Support URL" alanı var. Bu oturumda alıntılanmadı (bkz. Boşluklar).

### Boşluklar
- KVKK Kurulu'nun mobil reklam kimliği (IDFA/AAID) hakkında özel bir kararı veya rehberi bulunamadı.
- PEGI'nin Türkiye'de resmî bir statüsü ve yeni oyun yasasında hangi derecelendirme sisteminin esas alınacağı bulunamadı. Kanunun Resmî Gazete tarihi ve numarası teyit edilmedi.
- m.23/A'nın Resmî Gazete metni doğrudan okunmadı.
- App Store Connect "Support URL" zorunluluğunun resmî metni alıntılanmadı.

## S5: AB DMA alternatif ödeme: ilgili mi?

### Özet
Türkiye AB'de değil. Global dağıtımda standart IAP ile devam etmek DMA'ya göre hiçbir ek işlem gerektirmiyor. Alternatif ödeme bir tercih, zorunluluk değil ve sunucusu olmayan küçük bir oyun için faydası düşük.

### Kaynaklı bulgular
- Haziran 2025 AB şartları: link-out ve alternatif ödeme tek bir "communication & promotion of offers" yetkisinde birleşti. İlk 1 milyon indirmenin üzerindeki her indirme için €0,50 ücret alınıyordu. — [RevenueCat](https://revenuecat.com/blog/growth/apple-eu-dma-update-june-2025)
- Ağustos 2026 haberine göre 1 Ekim'den itibaren yükleme başına Core Technology Fee kalkıyor, yerine %5 komisyon geliyor. AB'de IAP komisyonu %26'ya iniyor ve IAP ile alternatif ödeme aynı uygulamada sunulabiliyor. — [TheNextWeb, 18.08.2026](https://thenextweb.com/news/apple-eu-app-store-fees-dma-core-technology-commission)
- Apple'ın AB değişiklikleri sayfası — [Apple Developer](https://developer.apple.com/cn/support/dma-and-apps-in-the-eu)

### Çıkarımlar
- Byzantion için DMA alternatif ödeme ilgili değil. Standart IAP (Small Business Program'da %15) en basit ve uyumlu yol. Satış Türkiye'de olduğu sürece DMA kuralları uygulanmaz.

### Boşluklar
- Ekim 2026 AB şartlarının Small Business Program oranları Apple'ın birincil kaynağından doğrulanmadı.

---

## Hızlı kontrol listesi (ret / hukuki risk)
1. [4.3(b)] Osuruk teması ana fikir gibi görünmesin. Screenshot'lar, alt başlık ve Review Notes oyun mekaniklerini öne çıkarsın.
2. [3.1.1] Kozmetikler non-consumable olsun, harici kilit açma yolu olmasın. Görünür bir "Satın Alımları Geri Yükle" butonu olsun.
3. [3.1.1] İksir parayla satılır ve içeriği rastgele olursa olasılıklar satın almadan önce gösterilsin. Satılmıyorsa gerek yok.
4. [3.2.2(x)] Ödüllü reklam serbest. [3.2.2(iii)] Reklam ağırlıklı tasarım yasak.
5. [5.1.2(i)] Reklam SDK'sı izleme yapıyorsa ATT gerekli. İzin karşılığında ödül verilmez, işlev izne bağlanmaz.
6. [5.1.1(i)] Gizlilik politikası URL'si App Store Connect'te ve uygulama içinde olsun, KVKK aydınlatmasını da içersin.
7. Privacy manifest ve gizlilik etiketleri SDK'nın topladığı Device ID ve Advertising Data'yı yansıtsın.
8. [2.3.3/2.3.4/2.3.7] Screenshot ve video gerçek oyunu göstersin. Metadata'da fiyat, rakip ad veya Apple markası olmasın. Ad en fazla 30 karakter.
9. Yaş anketi: Crude Humor ve Cartoon Violence muhtemelen "Frequent", sonuç 13+. Advertising evet. Kids kategorisi seçilmesin.
10. Pazarlama: resmî rozet, "App Store" çevrilmez, "Byzantion, iPhone için" biçimi, uluslararası kredi satırı.
11. Influencer: "Reklam" ibaresi + reklamveren adı, ilk bakışta görünür (m.23/A, 1.8.2026). Hukuki yorumdan alındı, Resmî Gazete'den teyit edilmedi.
12. İade: Apple yürütür (MSY m.15/1-ğ ve Apple TR şartları). İade bildiriminde erişim kaldırılsın.
