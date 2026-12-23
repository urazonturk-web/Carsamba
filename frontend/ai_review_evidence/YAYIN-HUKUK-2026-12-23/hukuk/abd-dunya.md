# ABD ve diğer ülkeler: hukuk taraması (23 Aralık 2026)

Bu bir araştırma notudur, avukat görüşü değildir. AB, Birleşik Krallık ve Türkiye bu raporun kapsamında değil.

**Güven:** Yüksek = kanun metni ya da Apple/resmî kurum sayfası okundu. Orta = kısmen ikincil kaynak. Düşük = yalnız ikincil kaynak ya da kural belirsiz.
**(İ)** = ikincil kaynak (haber, hukuk bürosu, blog).

## Kısa sonuç

1. **Gönderimi engelleyen bir ülke kuralı bulunmadı.** Yaş API'lerinin kodda olmaması App Review'u durdurmuyor; Apple bu yüzden inceleme sürecinin değişmediğini yazıyor.
2. **Vietnam'ı çıkarın.** Oyun için izin belgesi gerekiyor, bizde yok.
3. **Teksas yasası bugün yürürlükte ve oyunda karşılığı yok.** Bu bir yasal uyum eksiği. Eyalet eyalet kapatma yolu yok; Apple yalnız ülke seçtiriyor.
4. **Kaliforniya 1 Ocak 2027'de başlıyor**, yani yayından 2-4 gün sonra. Aynı kod işi iki eyaleti birlikte ele alır.
5. **Brezilya'da yasal temsilci şartı var**, bizde yok. İlk çıkışta Brezilya'yı kapalı tutmak en temiz yol.
6. **Güney Kore açık kalabilir.** 12+ ve satın alma, RCN numarasını zorunlu kılmıyor.

---

## 1. ABD: COPPA (çocukların çevrimiçi gizliliği)

- **Kural:** COPPA, 13 yaş altından kişisel bilgi toplayan, kullanan ya da açıklayan hizmetlere uygulanır. "Çocuklara yönelik" sayılmak için konu, görsel tarz, çizgi karakter, müzik, reklam ve gerçek kitleye birlikte bakılır; tek ölçüt belirleyici değildir.
- **Bize uygulanıyor mu:** Hayır, bugünkü yapıyla. Oyun çocuklara yönelik sayılsa bile geliştirici kişisel bilgi toplamıyor. "Çocuklara yönelik" sayılma ihtimali ise **Belirsiz**: çizgi karakter, kedi ve gaz şakası çocuk çeker; yetişkin mizahı ve 13+ derecesi tersini gösterir. 13+ derecesi tek başına koruma değildir.
- **Sonucu ne olur:** Veri toplamadığımız sürece ebeveyn onayı yükümlülüğü doğmaz. Reklam, analitik, çökme raporu, hesap ya da sohbet eklenirse durum değişir.
- **Eksik mi:** Hayır.
- **Ne yapılmalı:** Kids kategorisi seçilmesin, tanıtım çocuklara hedeflenmesin. Yeni bir SDK eklenirse bu madde yeniden bakılsın. Game Center verisi geliştiriciye gönderilmesin (bugün sunucu yok).
- **Ne zaman:** Şimdi iş yok; her yeni SDK'da kontrol.
- **Kaynak:** FTC COPPA SSS, C.1, D.1, D.3, F.5, H.5: https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions (23.12.2026'da okundu; sayfanın son bölümü okunmadı).
- **Güven:** Yüksek (veri toplamama), Orta (kitle değerlendirmesi).

## 2. ABD: eyaletlerin uygulama mağazası yaş yasaları

### Durum tablosu

| Eyalet | Yasa | 23 Aralık 2026'da durum | Geliştirici yükümlülüğü ne zaman |
|---|---|---|---|
| Teksas | SB 2420 | **Yürürlükte.** Aralık 2025'teki durdurma kararı 4 Haziran 2026'da askıya alındı. Asıl itiraz sürüyor. | **Şimdi** |
| Kaliforniya | AB 1043 (AB 1856 ile değişti) | Henüz değil. Dava bulunmadı (İ). | **1 Ocak 2027** |
| Alabama | HB 161 | 1 Ocak 2027'de başlıyor; başsavcı kendi kuralları çıkana kadar uygulamayacağını mahkemeye bildirdi. | Fiilen en erken Temmuz 2027 (İ) |
| Utah | SB 142 (HB 498 ile değişti) | Henüz değil. Dava geri çekildi (İ). | 6 Mayıs 2027 |
| Louisiana | Act 185 / HB 977 | Henüz değil. 2025 yasasının yerine geçti (İ). | 1 Temmuz 2027 (İ) |
| Colorado | SB26-051 | Henüz değil (İ). | 1 Temmuz 2028 (İ) |

Apple'ın 24 Şubat 2026 duyurusundaki Utah (6 Mayıs 2026) ve Louisiana (1 Temmuz 2026) tarihleri eskidi; iki eyalet de sonradan erteledi.

### 2a. Teksas SB 2420

- **Kural:** Geliştirici (a) uygulamaya ve her satın almaya yaş derecesi verir, (b) mağazadan gelen bilgiyle kullanıcının yaş grubunu ve 18 altındaysa ebeveyn onayını doğrulayan bir sistem kurar, (c) önemli değişiklikten önce mağazaya haber verir, (d) yaş verisini iş bitince siler ve kimseyle paylaşmaz. "Önemli değişiklik": veri türü, yaş derecesi, yeni satın alma ya da reklam, işlevde ciddi değişiklik.
- **Bize uygulanıyor mu:** Evet. Yasada küçük geliştirici, ücretsiz oyun ya da "veri toplamıyor" istisnası görülmedi.
- **Eksik mi:** **Evet.** Depoda DeclaredAgeRange, PermissionKit ve ageRatingCode araması sonuç vermedi. Uygulamanın yaş derecesi tamam (13+); satın almaların ayrıca derecelendirilmesi gerekip gerekmediği netleşmedi.
- **Gönderimi ya da satışı engeller mi:** Hayır. Apple, inceleme sürecinde değişiklik olmadığını yazıyor. Onay verme, satın alma onayı ve onayın geri alınması Apple'ın tarafında işliyor; onay geri alınırsa Apple oyunu açtırmıyor. Yine de Apple yaş kontrolünü geliştiricinin sorumluluğu sayıyor.
- **Asıl risk:** Yasa ihlali Teksas'ta aldatıcı ticari uygulama sayılıyor. Küçük bir geliştiriciye açılmış dava bulunmadı; bu, risk yok demek değil.
- **Ne yapılmalı:**
  1. Açılışta, yalnız Apple'ın "bu kişi için yasal yükümlülük var" dediği cihazlarda Declared Age Range API ile yaş grubunu iste.
  2. Sonucu telefonda kullan, kaydetme, gönderme.
  3. Paylaşım reddedilirse ne olacağına karar ver (hukukçu sorusu).
  4. İlk sürümden sonra yeni ücretli karakter eklerken PermissionKit "önemli değişiklik" akışını kullan. Yeni satın alma, yasada sayılan örneklerden biri.
  5. Onay iptali sunucu bildirimi sunucu ister. Bizde sunucu ve hesap yok; Apple oyunu zaten kapatıyor. Bu parça ilk iş değil.
- **Teknik not:** Araçlar iOS 26.2 ve sonrası SDK ile geliyor. Apple'a göre iOS 18 ve öncesindeki mevcut hesaplar etkilenmiyor. Yasa Apple tarafında Teksas'taki yeni hesaplara uygulanıyor.
- **Ne zaman:** En temizi yayından önce. Takvim yetmezse ilk güncellemede; bu durumda aradaki süre bilerek alınmış bir risktir ve kararı kullanıcı vermelidir.
- **Kaynak:**
  - Kanun metni, 121.051-121.056 ve 121.101: https://capitol.texas.gov/tlodocs/89R/billtext/html/SB02420F.HTM (2025)
  - 5. Daire kararı, 4.6.2026: https://www.ca5.uscourts.gov/opinions/pub/26/26-50001-CV0.pdf
  - Apple, 3.6.2026: https://developer.apple.com/news/?id=sg176nne
  - Apple yaş soru-cevap (23.12.2026'da okundu): https://developer.apple.com/support/age-assurance
  - Yüksek Mahkeme'nin 6.7.2026 reddi ve kararın hâlâ beklendiği (İ): https://texasdatalaw.com/tracker/sb-2420/ (13.10.2026), https://guptadeepak.com/app-store-age-laws-2027/ (8.12.2026)
- **Güven:** Yüksek (yasa, yürürlük, Apple'ın tutumu); Orta (8 Aralık sonrasında yeni mahkeme kararı olmadığı).

### 2b. Kaliforniya AB 1043 / AB 1856

- **Kural:** Geliştirici, uygulama indirilip açıldığında işletim sisteminden ya da mağazadan yaş grubu sinyali ister. Sinyali alan, kullanıcının yaş grubunu biliyor sayılır. Ceza: etkilenen çocuk başına ihmalde 2.500, kasıtta 7.500 dolara kadar; yalnız başsavcı dava açar. Ebeveyn onayı şartı yok (İ).
- **Bize uygulanıyor mu:** Evet, 1 Ocak 2027'den sonra. Veri toplamamak istisna sayılmıyor (İ).
- **Eksik mi:** Bugün hayır, **1 Ocak 2027'de evet.** 1 Ocak'tan önce indirilenler için istek süresi 1 Temmuz 2027'ye kadar; sonraki yeni indirmelerde bu geçiş süresi görünmüyor.
- **Ne yapılmalı:** Teksas ile aynı API işi. Yalnız Teksas'a göre değil, Kaliforniya'yı da kapsayacak şekilde kur. Apple'ın Kaliforniya için ayrı bir duyurusu bulunamadı; kodlamadan önce Apple belgesine tekrar bakılmalı.
- **Ne zaman:** 1 Ocak 2027'ye kadar, olmazsa ilk güncelleme.
- **Kaynak:** Kaliforniya Meclisi Gizlilik Komitesi AB 1856 incelemesi (2026): https://apcp.assembly.ca.gov/media/1140 · Kelley Drye (İ, 2026): https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/californias-2026-legislative-session-wraps-a-wave-of-privacy-and-ai-bills-reaches-the-governor-with-key-child-safety-and-ai-measures-signed-into-law · eCorpIT (İ): https://ecorpit.com/california-age-signal-law-ab-1043-app-developers-2027/
- **Güven:** Orta. Kesinleşmiş kanun metni (leginfo) erişimi reddetti; komite metni yasanın son hali değildir.

### 2c. Alabama, Utah, Louisiana

- **Kural:** Teksas'a benzer: yaş grubunu ve ebeveyn onayını mağaza üzerinden doğrula, önemli değişikliği bildir, yaş verisini paylaşma. Alabama ve Utah en düşük yaş grubunun esas alınmasını istiyor. Alabama'da ceza ihlal başına 7.500 dolara kadar.
- **Bize uygulanıyor mu:** Evet, tarihleri gelince. **Eksik mi:** Bugün hayır.
- **Ne yapılmalı:** Teksas işi iyi yapılırsa büyük ölçüde hazır olur. Nisan 2027'de tarihler yeniden kontrol edilsin.
- **Ne zaman:** 6 Mayıs 2027'den önce.
- **Kaynak:** Alabama HB 161: https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/HB161-enr.pdf (2026) · Alabama uygulamama taahhüdü (İ, 5.12.2026): https://aldailynews.com/judge-grants-stay-in-app-store-age-verification-lawsuit-as-marshall-seeks-public-input-on-developing-rules/ · Utah HB 498, 2. değişik metin (geçen metinle aynı olduğu doğrulanmadı): https://docs.i360.santaclarautah.gov/text/ut/2214/hb0498/3378848/pdf · Louisiana (İ): https://guptadeepak.com/app-store-age-laws-2027/
- **Güven:** Yüksek (Alabama metni), Orta (Utah), Düşük-Orta (Louisiana; resmî belge açılmadı).

## 3. Güney Kore

### 3a. Yaş derecesi ve RCN

- **Kural:** Apple, Kore derecesini yaş anketinden kendisi üretiyor (All, 12+, 15+, 19+). RCN (Kore oyun kurulunun, GRAC'ın verdiği numara) şu hallerde şart: GRAC'ın 19 yaş derecesi vermesi, 17+ kumarhane oyunu, ya da oyunda sık/yoğun sahte kumar, cinsellik, alkol-tütün-uyuşturucu veya gerçekçi şiddet.
- **Bize uygulanıyor mu:** RCN için **Hayır**. Bizimki kaba mizah nedeniyle 12+; kaba mizah listede yok. Uygulama içi satın alma da RCN ölçütü değil.
- **Eksik mi:** Hayır.
- **Ne yapılmalı:** Yaş anketinde bu dört başlık "None" kalsın. GRAC farklı derece verirse Apple yazar; o zaman RCN girilir.
- **Ne zaman:** Yalnız Apple yazarsa.
- **Kaynak:** Apple, 12.8.2026: https://developer.apple.com/news/?id=oj3r9pvw · Derece tablosu: https://developer.apple.com/help/app-store-connect/reference/age-ratings-values-and-definitions · RCN listesi: https://developer.apple.com/help/app-store-connect/reference/app-information/ (depodaki kopyası Aralık 2026)
- **Güven:** Yüksek.

### 3b. Geliştirici bilgisi ve yerel temsilci

- **Kural:** Apple'ın Kore kimlik bilgisi isteği **Güney Kore'de yerleşik** kişi ve şirketler için. Yabancı oyun şirketine yerel temsilci şartı ise dünya cirosu 1 trilyon won, Kore'de günde ortalama 1.000 yeni kurulum (önceki yıl) ya da bakanlığın rapor istediği bir olay varsa doğuyor (İ).
- **Bize uygulanıyor mu:** Hayır. **Eksik mi:** Hayır.
- **Ne yapılmalı:** Kore'de yıl ortalaması günde 1.000 kuruluma yaklaşırsa yeniden bakılsın.
- **Ne zaman:** 2027 sonunda bir kez.
- **Kaynak:** Apple: https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-korea-compliance-information (23.12.2026) · BKL hukuk bürosu (İ): https://www.bkl.co.kr/law/insight/newsletter/6274
- **Güven:** Yüksek (Apple), Orta (eşikler; kanun metni açılamadı).

## 4. Vietnam

- **Kural:** Apple, Vietnam'da kalmak için oyunun izinli olmasını istiyor; izin numarası ve bağlantısı Vietnam sayfasına yazılıyor. Kararname 147/2024 oyunları dörde ayırıyor. Hafif sınıflar (G2-G4) bile şirket belgesi ve yayından önce bildirim onayı istiyor. Hizmetin Vietnam'da kurulu şirketle verilmesi gerekiyor (İ).
- **Bize uygulanıyor mu:** Evet. Canlı yarış nedeniyle hangi sınıfa girdiğimiz belirsiz (G3 ya da daha ağır); ama her sınıfta belge gerekiyor.
- **Eksik mi:** **Evet.** İzin yok, Vietnam şirketi de yok.
- **Lisanssız oyun kaldırılıyor mu:** Apple yaptırımı açık yazmıyor, "kalabilmek için izin gerekir" diyor. Sektör birliği CCIA binlerce oyunun kaldırıldığını bildiriyor (İ). Mağazaların resmî talepten sonra 24 saatte kaldırması gerekiyor (İ). Temmuz 2026 taslağı yalnız kısmi kolaylık getiriyor; ağustosta yürürlükte değildi (İ).
- **Ne yapılmalı:** **Vietnam'ı ülke listesinden çıkar.** Apple'ın Vietnam için 12+ göstermesi izin yerine geçmez.
- **Ne zaman:** Gönderimden önce.
- **Kaynak:** Apple, 4.2.2025: https://developer.apple.com/news/?id=06h4gf33 · CCIA, 30.7.2026 (İ): https://ccianet.org/wp-content/uploads/securepdfs/2026/07/2026-07-30-Vietnams-Online-Services-Reforms-Leave-Gaming-Barriers-Unresolved.pdf · Gamota, 10.8.2026 (İ): https://gamota.com/en_GB/gamota-lab/game-publishing-regulations-in-vietnam-what-foreign-studios-need-to-know-in-2026/
- **Güven:** Yüksek (izin gerekiyor), Orta (kaldırma uygulaması).

## 5. Brezilya: ECA Digital (Lei 15.211/2025, Kararname 12.880/2026)

- **Kural ve bizdeki karşılığı:**

| Konu | Kural | Bizde |
|---|---|---|
| Kapsam | Çocukların erişmesi olası dijital ürünler; sağlayıcının ülkesi fark etmez. Resmî rehber video oyunlarını kural olarak kapsamda sayıyor. | Kapsamdayız |
| Yaş derecesi | Apple anketten üretiyor; kaba mizah "Frequent" = A12 | Tamam |
| Yaş doğrulama | Resmî soru-cevap: her oyun yaş ölçmek zorunda değil. Açık yasak şans kutusunda. | Şans kutusu yok; eksik görünmüyor |
| Satın alma | 2024 oyun yasası (Lei 14.852) çocuk alışverişinde ebeveyn onayını varsayılan istiyor | Apple'ın aile onayı var; yeterliliği belirsiz |
| Oyuncu etkileşimi | Yazı, ses, video ya da içerik alışverişi varsa denetim ve şikâyet yolu | Sohbet yok; canlı yarışın sayılması beklenmez, kesin değil |
| Ebeveyn araçları, süre sınırı | Kolay ayarlar ve süre takibi | Oyunda yok; Apple Ekran Süresi'nin yetmesi belirsiz |
| **Yasal temsilci** | Kanunun 40. maddesi Brezilya'da temsilci istiyor; 39. madde bunu sağlayıcının büyüklüğü ve kullanıcı sayısına göre ölçeklendiriyor | **Yok** |

- **Bize uygulanıyor mu:** Evet. **Eksik mi:** Evet (temsilci). Büyüklüğe göre ne kadar hafiflediği **belirsiz**.
- **Yaptırım:** Uyarı ve 30 güne kadar düzeltme süresi; Brezilya cirosunun %10'una kadar ceza; ciro yoksa kayıtlı kullanıcı başına 10-1.000 real; durdurma. Yaş ölçme çözümleri için uyum süresi 17 Mart 2027, denetim 18 Mart 2027'de başlıyor. Temsilci şartının bu süreyle ertelendiği görülmedi.
- **Ne yapılmalı:** İlk çıkışta Brezilya'yı kapalı tut. Açmak istenirse önce Brezilyalı bir hukukçuya tek soru: "Bu boyutta yabancı bireysel geliştirici 40. maddeye tabi mi?" Oyun Portekizce olmadığından kayıp büyük ihtimalle küçük.
- **Ne zaman:** Gönderimden önce karar; Mart 2027'de yeniden bak.
- **Kaynak:** Kanun: https://www2.camara.leg.br/legin/fed/lei/2025/lei-15211-17-setembro-2025-797997-publicacaooriginal-176498-pl.html (17.9.2025) · Kararname: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D12880.htm · Lei 14.852: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14852.htm · ANPD (veri kurumu) soru-cevap, 30.7.2026: https://www.gov.br/anpd/pt-br/assuntos/eca-digital/perguntas_respostas_eca_digital_30072026.pdf/@@display-file/file · ANPD sağlayıcı rehberi (İngilizce): https://www.gov.br/anpd/pt-br/centrais-de-conteudo/outros-documentos-e-publicacoes-institucionais/guidelines_providers-of-information-technology-products-or-services.pdf/@@display-file/file · ANPD takvimi, 9.12.2026: https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-guia-sobre-mecanismos-de-afericao-de-idade-e-estende-prazo-para-plataformas-se-adaptarem-a-implantacao-dessas-solucoes
- **Güven:** Yüksek (metin ve kapsam), Düşük (bu boyutta geliştiriciye fiilî uygulama).

## 6. Diğer ülkeler

### Japonya
- **Kural:** Mesafeli satış yasası (tokushoho) yurt dışından Japonya'ya satan bireylere de uygulanıyor: satıcı adı, adres, telefon, fiyat, teslim ve iade bilgisi. Birey, "istenirse gecikmeden bildiririz" yazıp gerçekten bildirebiliyorsa adres ve telefonu açık yazmayabilir. Fon yasası ön ödemeli bakiyeyi ilgilendirir; bizde oyun parası yok.
- **Bize uygulanıyor mu:** Evet, ücretli karakterler için (Apple'ın satıcı olarak bunu ne kadar üstlendiği belirsiz). Fon yasası: Hayır.
- **Eksik mi:** Evet, küçük. Destek sayfasında satıcı bilgisi yok.
- **Ne yapılmalı:** Destek sayfasına kısa Japonca/İngilizce satıcı bölümü ekle: ad, e-posta, "adres ve telefon istek üzerine bildirilir", fiyat mağazada yazar, teslim anında, iade Apple üzerinden. Yalnız gerçekten bildirmeye hazırsan yaz.
- **Ne zaman:** Yayından önce; destek sayfası zaten güncellenecek.
- **Kaynak:** Tüketici Ajansı: https://www.no-trouble.caa.go.jp/qa/foreign.html ve https://www.no-trouble.caa.go.jp/qa/advertising.html (S15-S18) (23.12.2026)
- **Güven:** Yüksek (yasa), Orta (Apple ile iş bölümü). Fon yasası sonucu kaynakla doğrulanmadı: Orta.

### Avustralya
- **Kural:** Mobil oyunların çoğu sınıflandırılmalı (İ). Apple kendi derecesini gösteriyor; Avustralya'ya özel fark yalnız şans kutusu (16+) ve sahte kumar (R18+) için. 18+ indirme engeli bizi ilgilendirmiyor.
- **Bize uygulanıyor mu:** Belirsiz. **Eksik mi:** Belirsiz; Apple'ın listelediği eksik yok.
- **Ne yapılmalı / ne zaman:** Bir şey yok; kurum itiraz ederse Apple yazar.
- **Kaynak:** Apple derece sayfası (yukarıda); https://www.classification.gov.au/for-industry/develop-and-use-classification-tool/use-iarc-global-rating-tool (yalnız arama özeti; kurumun başka sayfası erişimi reddetti)
- **Güven:** Orta.

### Endonezya (IGRS)
- **Kural:** Oyunların derecelendirilmesi ve sağlayıcı kaydı isteniyordu (İ). Uygulama Nisan 2026'da durduruldu; bakanlık bu sürede derecesiz oyunu engellemeyeceğini söyledi, 2026 içinde yeniden açmayı hedefledi (İ).
- **Bize uygulanıyor mu:** Belirsiz. **Eksik mi:** Bugün uygulanan bir eksik görünmüyor.
- **Ne yapılmalı / ne zaman:** Açık kalsın; Ocak sonunda IGRS'nin dönüp dönmediğine bak. Dönerse kayıt yükünü yeniden değerlendir.
- **Kaynak:** https://en.tempo.co/read/2117029/indonesia-targets-2026-reactivation-of-game-rating-system-after-evaluation (İ, 2026; yalnız arama özeti) · https://www.kk-advocates.com/news/read/indonesian-game-rating-system-igrs-platform-officially-launched (İ)
- **Güven:** Orta-Düşük.

### Tayvan
- **Kural:** Yayından önce dağıtıcı ya da asıl sağlayıcı, oyunun derecesini resmî veri tabanına kaydeder.
- **Bize uygulanıyor mu:** Belirsiz; yükün Apple'da mı bizde mi olduğu netleşmedi. **Eksik mi:** Belirsiz; Apple'da buna dair istek bulunmadı. Uymayan yabancı oyunda yetkili, mağazadan kaldırma isteyebilir.
- **Ne yapılmalı / ne zaman:** Açık kalsın; Apple ya da kurum yazarsa kayıt yapılsın.
- **Kaynak:** https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=J0030086 (son değişiklik 23.5.2019)
- **Güven:** Orta.

### Rusya
- **Kural:** Yürürlükte oyun izni yasası bulunmadı. Dağıtım belgesi isteyen yeni bir tasarı konuşuluyor (İ). Apple 1 Nisan 2026'dan beri Rusya'da ödeme işlemiyor (İ).
- **Bize uygulanıyor mu:** Hayır. **Eksik mi:** Hayır.
- **Ne yapılmalı / ne zaman:** Hukuken çıkarmak şart değil. Satış geliri beklenmesin. Tasarı yasalaşırsa çıkarılsın.
- **Kaynak:** https://meduza.io/en/news/2026/11/23/russia-again-proposes-requiring-distribution-certificates-for-video-games-kommersant-reports (İ) · https://www.revenuecat.com/blog/growth/russia-app-store-payment-block (İ)
- **Güven:** Orta.

### Suudi Arabistan
- **Kural:** İkincil kaynaklara göre her oyunun Suudi medya kurumundan derece alması gerekiyor; başvuruyu yabancı geliştirici de yapabiliyor (İ). App Store için ayrı bir yol ya da istisna bulunamadı.
- **Bize uygulanıyor mu:** Belirsiz. **Eksik mi:** Muhtemelen evet, kâğıt üzerinde. Apple bunu istemiyor.
- **Ne yapılmalı / ne zaman:** Sıfıra yakın risk isteniyorsa kapalı başlat; değilse açık bırak, uyarı gelirse çek.
- **Kaynak:** https://conventuslaw.com/report/launching-online-video-games-in-saudi-arabia-from-offshore/ (İ; yalnız arama özeti). Resmî metin okunmadı.
- **Güven:** Düşük.

### Birleşik Arap Emirlikleri
- **Kural:** Çocuk dijital güvenlik yasası (26/2025) oyun platformlarını kapsıyor; "BAE'ye yönelik" hizmete uygulanıyor. Uyum süresi Ocak 2027 başında doluyor. Risk sınıfları ve ceza listesi yayımlanmış görünmüyor (İ). Ayrıca dijital oyun dağıtımı için medya izni şartından söz ediliyor (İ).
- **Bize uygulanıyor mu:** Belirsiz; Arapça yok, BAE'ye özel tanıtım yok. **Eksik mi:** Belirsiz.
- **Ne yapılmalı / ne zaman:** Suudi Arabistan ile aynı karar. Şubat 2027'de yeniden bak.
- **Kaynak:** https://captaincompliance.com/education/uae-child-digital-safety-law-deadlines-obligations-open-questions/ (İ) · https://uaecurrent.ae/uae-video-game-age-rating/ (İ, Kasım-Aralık 2026). Resmî sayfa (uaelegislation.gov.ae) erişimi reddetti.
- **Güven:** Düşük.

### Hindistan
- **Kural:** Çevrimiçi oyun yasası ve kuralları 1 Mayıs 2026'da başladı. Paralı oyun (bahis) yasak. Sosyal oyunda genel kayıt şartı yok; çevrimiçi sosyal oyun sunanın işleyen bir şikâyet yolu olmalı (İ).
- **Bize uygulanıyor mu:** Muhtemelen evet, hafif biçimde (sıralama ve canlı yarış). Ödül ya da para yok, yasak kısma girmiyor.
- **Eksik mi:** Büyük ölçüde hayır; destek e-postası var.
- **Ne yapılmalı / ne zaman:** Destek sayfasına "şikâyet için de bu adres" cümlesi ekle; yayından önce.
- **Kaynak:** https://foxmandal.in/News/promotion-and-regulation-of-online-gaming-rules2026/ (İ, 2026) · https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/apr/doc2026430859401.pdf (resmî; yalnız arama özeti)
- **Güven:** Orta.

### Singapur
- **Kural:** Yaş kontrolü kuralı uygulama mağazalarına düşüyor, 18+ içerik için.
- **Bize uygulanıyor mu:** Hayır. **Eksik mi:** Hayır. **Ne yapılmalı / ne zaman:** Yok.
- **Kaynak:** https://www.imda.gov.sg/how-we-can-help/age-assurance (yalnız arama özeti) · Apple, 24.2.2026: https://developer.apple.com/news/?id=f5zj08ey
- **Güven:** Orta.

### Apple yaş anketi: yeni iki soru (bütün ülkeler)
- **Kural:** 16 Kasım 2026'dan beri "Shared Location" ve "Dating and Relationships" soruları zorunlu; bütün uygulamalar için son tarih 12 Ocak 2027.
- **Bize uygulanıyor mu:** Evet; ikisinin de yanıtı "yok". **Eksik mi:** Büyük ihtimalle hayır; anket 22 Aralık'ta dolduruldu ve kayıtta "diğerleri None/No" yazıyor. App Store Connect ekranı bu taramada açılmadı.
- **Ne yapılmalı / ne zaman:** Gönderimden önce ekranda bir kez bak.
- **Kaynak:** Apple, 2.11.2026: https://developer.apple.com/news/?id=yxkh08us
- **Güven:** Yüksek.

---

## 7. Ülke listesi önerisi

### Çıkarılması önerilenler

| Ülke | Öneri | Gerekçe | Güven |
|---|---|---|---|
| Çin | Kapalı kalsın | Oyun onay numarası gerekiyor; zaten kapalı | Yüksek |
| **Vietnam** | **Çıkar** | İzin ve yerel şirket gerekiyor, ikisi de yok | Yüksek |
| **Brezilya** | **İlk çıkışta kapalı tut** | Yasal temsilci yok; bize ne kadar uygulanacağı belirsiz | Orta |

### Tercihe bağlı

| Ülke | Çıkarma gerekçesi | Bırakma gerekçesi | Güven |
|---|---|---|---|
| Suudi Arabistan | Zorunlu derece alınmamış olabilir | Apple istemiyor, resmî metin doğrulanmadı | Düşük |
| BAE | Yeni yasanın uyum süresi Ocak 2027'de doluyor | Ayrıntılı kurallar yayımlanmış görünmüyor | Düşük |
| Rusya | Ödeme alınamıyor, yeni tasarı var | Bugün yasal engel bulunmadı | Orta |

Önerim: Suudi Arabistan, BAE ve Rusya açık kalabilir; bir uyarı gelirse o ülke kapatılır. Hiç belirsizlik istenmiyorsa üçü de kapatılır.

### Rahat bırakılabilecekler
- **Güney Kore, Singapur:** bu oyuna düşen ek iş bulunmadı.
- **Japonya, Hindistan:** destek sayfasına kısa eklemeyle.
- **Avustralya, Endonezya, Tayvan:** açık kalsın, Apple'dan gelecek mesaja bakılsın.
- **ABD:** açık kalabilir, ama Teksas eksiği bilinerek. Sıfır risk isteniyorsa ABD, yaş API'si eklenene kadar kapalı tutulur; bu, en büyük pazarlardan birini kapatmak demektir.
- **Geri kalan ülkeler:** tek tek incelenmedi. "Sorunsuz" değil, "bakılmadı" diye okunmalı.

## 8. Yapılacaklar sırası

**Gönderimden önce**
1. Vietnam'ı çıkar; Brezilya için karar ver.
2. Teksas için karar ver: API'yi şimdi ekle ya da riski bilerek ilk güncellemeye bırak.
3. Destek sayfasına Japonya satıcı bilgisi ve şikâyet cümlesi ekle.
4. Yaş anketinde iki yeni sorunun yanıtına bak.

**İlk güncellemede (hedef: Ocak 2027 başı)**
5. Declared Age Range API (Teksas ve Kaliforniya).
6. Yeni ücretli karakter gelecekse önce PermissionKit "önemli değişiklik" akışı.

**Takvim**
- Ocak sonu 2027: Endonezya. Şubat: BAE. Mart: Brezilya. Nisan: Utah, Louisiana, Alabama ve Teksas mahkeme kararı.

## 9. Doğrulanamayanlar
- Kaliforniya'nın kesinleşmiş kanun metni, Louisiana metni, Kore kanun maddesi, BAE ve Suudi resmî metinleri açılamadı ya da okunmadı.
- Teksas temyizinde 8 Aralık 2026'dan sonra karar çıkıp çıkmadığı mahkeme dosyasından kontrol edilmedi; aramada karar görünmedi.
- Teksas'ta ceza tutarı doğrulanmadı.
- Hukukçuya sorulmaya değer iki soru: Brezilya 40. madde bu boyutta bize uygulanır mı; Teksas'ta yaş paylaşımı reddedilirse oyun ne yapmalı.
