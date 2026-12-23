# AB ve Birleşik Krallık taraması (23 Aralık 2026)

Bu bir araştırma özetidir, hukuki görüş değildir. Satıcı ("trader") beyanı geliştiricinin kendi sorumluluğunda; Apple da kimin satıcı olduğuna karar vermediğini yazıyor.

Kaynak işaretleri: **[B]** birincil metni okudum · **[İ]** ikincil kaynak ya da arama özeti · **[E]** sayfaya erişemedim. "Yorum" yazan yer benim çıkarımım.

## Kısa sonuç

Gönderimi durduran tek AB konusu DSA beyanı. Öneri: **"This is a trader account"**, evden ayrı bir yazışma adresi ve ayrı bir telefonla. Belgeler hazır değilse ilk çıkışı AB'siz yap, onay gelince AB'yi aç; beyan ekranı AB'siz de doldurulur.

| # | Konu | Uygulanıyor mu | Eksik mi | Ne zaman |
|---|---|---|---|---|
| 1 | DSA satıcı beyanı | Evet | **Evet** | Gönderimden önce |
| 2 | Gizlilik metni (GDPR, UK GDPR) | Evet, dar | **Evet**, metin | Gönderimden önce |
| 2b | AB / UK temsilcisi | Büyük olasılıkla hayır | Hayır | – |
| 3 | UK Children's Code | Belirsiz, düşük risk | Küçük | Sonra |
| 3b | UK Online Safety Act | Belirsiz, büyük olasılıkla hayır | Kısa not | Sonra |
| 4 | Yapay zekâ m.50 etiketi | Hayır | Hayır | – |
| 5 | Erişilebilirlik Yasası | Muaf (mikro işletme) | Hayır | – |
| 6a | Cayma hakkı ve cayma düğmesi | Evet, Apple yürütüyor | Yalnız bilgi satırı | Gönderimden önce |
| 6b | Fiyat ve oyun içi para | Fiyat evet, para birimi hayır | Hayır | – |
| 6c | Almanya Impressum | Belirsiz | Kısmen | AB açılmadan önce |
| 6d | Almanya yaş etiketi | Yük platformda | Hayır | – |
| 6e | KDV | Evet, Apple ödüyor | Hayır | – |
| 7 | Siber Dayanıklılık Yasası (CRA) | Evet, AB'de satılırsa | Kısa plan | Sonra |

---

## 1. DSA satıcı beyanı (en önemli)

**Kural.** DSA m.30-31, Apple'ın AB'de satış yapan satıcının adını, adresini, telefonunu ve e-postasını alıp doğrulamasını ve göstermesini ister. [B]

**Ekranda ne soruluyor.** App Store Connect → Business → Agreements → Compliance → Digital Services Act → Complete Compliance Requirements. İki seçenek var: "This is a trader account" ya da "This is not a trader account". Yalnız Account Holder veya Admin yapabilir. Sonradan uygulama bazında değiştirilebilir. [B]

**Biz satıcı mıyız? Büyük olasılıkla evet.**
- AB tanımı gerçek kişiyi de kapsar: ticari ya da mesleki amaçla hareket eden herkes. Şirketin olmaması kurtarmaz. [B]
- Apple'ın ölçütleri: uygulamadan gelir (uygulama içi satın alma açıkça sayılıyor, özellikle yüksek hacimde), tüketiciye tanıtım, KDV kaydı, işle bağlantı. [B]
- Bizde 5 ücretli ürün ve tanıtım videoları var. Apple'ın "hobi" örneği, ticarileştirme niyeti olmayan uygulama için. [B, sonuç yorum]
- Karşı görüş: Komisyon rehberi "Kamenova" kararına dayanıp kâr amacının tek başına yetmediğini, her olayın ayrı tartıldığını yazar. Yani yüzde yüz kesin değil. [B]

**Ne herkese görünür.** Ad, adres ya da posta kutusu, telefon, e-posta. Apple bunları uygulama 27 AB ülkesinde dağıtılınca ürün sayfasında gösterir. Ürün sayfaları web'den de açılabildiği için bilgiyi herkese açık say (yorum).

**Ev adresi yerine posta kutusu: Apple kabul ediyor.** Bireysel hesapta alan adı "Address or P.O. Box". Bu bilgi yalnız gösterim içindir, üyelik adresini değiştirmez. [B]
Dikkat: tüketici direktifi m.6 satıcının coğrafi adresini ister. Bu yüzden posta kutusu Apple'a yeter, ama Almanya gibi yerlerde tartışmalı kalır. Tebligat alınabilen sanal ofis veya iş adresi daha sağlam (yorum).

**İstenen belgeler.** [B]
- Ad ve adresi gösteren güncel belge (iş veya resmî kayıt).
- Posta kutusu ya da başka adres gösterilecekse, seni o adrese bağlayan belge (makbuz, fatura gibi).
- E-posta ve telefon kodla doğrulanır; telefon kod alamıyorsa elle doğrulama istenebilir.
- Ödeme hesabı bilgisi ve ürünlerin AB hukukuna uygun olduğu beyanı.

**Süre.** Apple resmî süre vermiyor. Geliştirici forumunda haftalarca, bir örnekte 41 gün "In Review" bekleyen ve 27 AB ülkesinde kapalı kalanlar var. Bir başlık Türkiye adres belgelerinin kabul edilmediğini anlatıyor (e-Devlet ikametgâhı ve elle çeviri). Forum sayfalarını açamadım; bunlar arama özetinden ve tekil şikâyetler. [E, İ] Sonuç: **28-30 Aralık'a kadar onaya güvenme.**

**Beyan yapılmazsa.**
- Yeni uygulama gönderirken soru zaten çıkar. AB'de dağıtmasan bile durum beyan etmen gerekir. [B]
- Satıcıysan incelemeye göndermeden önce bilgileri girmen gerekir. [B]
- Beyanı ya da gerekli doğrulaması olmayan uygulamalar 17 Şubat 2025'ten beri AB mağazasından kaldırılıyor. Diğer ülkeler bundan etkilenmez. [B, son cümle yorum]
- Bilgiyi girip onay beklerken gönderim yapılabilir gibi görünüyor, AB satışı onaya kalır. Apple bunu tek cümlede net yazmıyor. (yorum, orta güven)

**"Satıcı değilim" dersek.**
- İletişim bilgisi istenmez, adres görünmez. AB'deki kullanıcıya tüketici haklarının seninle sözleşmede geçerli olmadığı yazılır. [B]
- Beyan yanlışsa risk sende: DSA satıcıyı verdiği bilginin doğruluğundan sorumlu tutar, Apple yanlış bilgi gördüğünde hizmeti askıya alır. [B] Ürün satarken bu seçenek zayıf. **Önermiyorum.**

- **Bize uygulanıyor mu:** Evet
- **Eksik mi:** Evet, beyan yapılmadı
- **Ne yapılmalı:** (1) Ev dışı adres ve onu adına bağlayan fatura ya da sözleşme bul. (2) Herkese açık olacak ayrı bir telefon hattı seç. (3) Satıcı beyanını kullanıcı kendisi girsin. (4) Belgede ad, Apple hesabındaki adla harfi harfine aynı olsun; Türkçe belgeye İngilizce çeviri ekle. (5) Bir hafta ses çıkmazsa Apple desteğine yaz.
- **Ne zaman:** Gönderimden önce, bugün başlamalı
- **Kaynak:** [Apple yardım](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/) (23.12.2026'da okundu); [Apple duyurusu](https://developer.apple.com/news/?id=einwn76m) ve [güncelleme şartı](https://developer.apple.com/news/?id=yfacfeal) (2024 ve 2025); [DSA 2022/2065 m.3, 30, 31](https://eur-lex.europa.eu/eli/reg/2022/2065/oj); [Komisyon UCPD rehberi, 2.2](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021XC1229(05)) (29.12.2021); forum [820581](https://developer.apple.com/forums/thread/820581), [860256](https://developer.apple.com/forums/thread/860256) (yalnız arama özeti)
- **Güven:** Kural ve ekran yüksek; satıcı sayılmamız yüksek-orta; süre düşük

---

## 2. GDPR ve UK GDPR

**Kural.** Kişisel veri işleyen, kim olduğunu, amacını, hukuki dayanağını, saklama süresini, varsa yurt dışı aktarımı ve hakları açıklamalı (m.13). [B] Ev içi muafiyet ticari bağlantılı işte geçmez. [B]

**Bizde durum.**
- Kayıtlar telefonda kalıyor, sunucu yok. Bu kısımda biz veri almıyoruz.
- Bizim gerçekten aldığımız tek veri destek e-postası: gönderenin adresi ve yazdıkları.
- Oyun ekranda Game Center adlarını (sıralama, arkadaş listesi, rakip) gösteriyor. Canlı yarışta oyuncunun görünen adı ve zıplama olayları rakibe gidiyor (`src/game/canli-ag.ts`, `H` ve `E` mesajları). Bize gelmiyor. Metin bunu açık yazmıyor.

**Metindeki eksikler** (`~/Projeler/byzantion-destek/index.html`):
1. Sorumlunun adı yok, yalnız e-posta var.
2. Destek e-postası için amaç, dayanak (meşru menfaat ya da talebe cevap) ve saklama süresi yok.
3. Haklar yok: erişim, düzeltme, silme, itiraz, veri kurumuna şikâyet (AB'de ülke kurumu, UK'de ICO).
4. E-postanın Gmail'de durduğu ve AB dışına çıktığı yazmıyor.
5. "Kişisel veri toplamaz" ile destek e-postası çelişiyor. Doğrusu: "Oyun bize veri göndermez; bize yazarsan e-postanı görürüz."
6. Canlı yarışta görünen adın rakibe gittiği yazmıyor.
7. Eskiler: Open-Meteo, "tea card".
8. Sayfa GitHub Pages'te; ziyaretçi kayıtlarını GitHub tutabilir. Bir cümle yeter (yorum).

- **Bize uygulanıyor mu:** Evet, dar kapsamda
- **Eksik mi:** Evet
- **Ne yapılmalı:** Yukarıdaki maddeleri Türkçe ve İngilizce ekle. Oyunda "Destek ve gizlilik" bağlantısı zaten var, kod değişmez.
- **Ne zaman:** Gönderimden önce
- **Kaynak:** [GDPR 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- **Güven:** Yüksek

**m.27 temsilcisi.** AB dışındaki sorumlu, AB'ye mal ya da hizmet sunuyorsa temsilci atar. İstisna: işleme arızi, hassas veri içermiyor ve riski düşük. [B] Ara sıra gelen destek e-postası buna uyar (yorum). Destek yoğunlaşır ya da analitik eklenirse yeniden bak. UK'de aynı kural kendi temsilcisiyle duruyor. [B]
- **Uygulanıyor mu:** Büyük olasılıkla hayır · **Eksik mi:** Hayır · **Ne yapılmalı:** Analitik ekleme · **Ne zaman:** Sonra, durum değişirse · **Kaynak:** GDPR m.27; [UK GDPR m.27](https://www.legislation.gov.uk/eur/2016/679/article/27) · **Güven:** Orta-yüksek

---

## 3. Birleşik Krallık: çocuklar ve çevrim içi güvenlik

**Children's Code.** Çocukların erişmesi muhtemel çevrim içi hizmetler, çocuk verisini işlerken kod kurallarına uymalı. ICO kapsamı geniş okuyor, mobil oyunları Aralık 2025'ten beri inceliyor ve Ağustos 2026'da ilerleme notu yayımladı. ICO sayfalarını açamadım. [E, İ]
- Bakılan alanlar bizde zaten temiz: konum yok, hedefli reklam yok, varsayılan gizlilik sorunu yok.
- **Uygulanıyor mu:** Belirsiz (13+ oyunu çocuk da oynar, ama işlediğimiz veri neredeyse yok) · **Eksik mi:** Küçük · **Ne yapılmalı:** Gizlilik sayfasına çocukların anlayacağı iki üç cümlelik özet; reklam ve analitik eklememek · **Ne zaman:** Sonra (özet, madde 2 ile birlikte şimdi de yazılabilir) · **Kaynak:** [ICO kapsam](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/services-covered-by-this-code/) (403), [ICO mobil oyun notu](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/children-s-code-strategy-progress-update-august-2026/our-work-with-mobile-gaming-services/) (Ağustos 2026, 403) · **Güven:** Orta

**Online Safety Act 2023.** Bir kullanıcının ürettiği ya da paylaştığı içeriği başka kullanıcı görebiliyorsa hizmet "kullanıcıdan kullanıcıya" sayılır; oranı önemsiz (s.3). "İçerik" çok geniş, "herhangi türden veri" dahil (s.236). [B] Ofcom'un oyun rehberi eşleştirmeyi ve oyuncu profillerini örnek veriyor; hukuk bürosu özetinden okudum, Ofcom sayfası 403 verdi. [E, İ]
- **Neden büyük olasılıkla hayır (yorum):** Sohbet, ses, resim ve serbest metin yok; rakibe yalnız Game Center adı ve zıplama verisi gidiyor. Hizmetin sağlayıcısı, kimin kullanabileceğini denetleyen kişidir (s.226); hesapları ve adları Apple yönetiyor. Ayrıca "UK bağlantısı" gerekir: önemli sayıda UK kullanıcısı ya da UK'nin hedef pazar olması (s.4). [B, sonuç yorum]
- **Neden kesin değil:** Kelimesi kelimesine okunursa oyun verisi de içeriktir; rastgele rakip var; en-GB mağaza metni UK'yi hedeflediğimizi düşündürür. Yasada "yalnız kullanıcı adı" için ayrı bir oyun muafiyeti görmedim.
- **16 yaş altı sosyal medya kuralları (taslak, 2027):** Asıl işlevi oyun olan hizmetler muafiyet alabiliyor. [B, taslağın açıklama notu] Yabancıyla iletişim ve canlı yayın kısıtları oyunlara da gelecek deniyor; çok oyunculu oynamak serbest kalıyor. [İ]
- **Uygulanıyor mu:** Belirsiz, büyük olasılıkla hayır · **Eksik mi:** Kısa not · **Ne yapılmalı:** Yarım sayfalık "neden risk düşük" notunu tarihli sakla, Ofcom'un denetleyici aracını bir kez çalıştır; sohbet, özel ad ya da resim yükleme eklersen baştan bak · **Ne zaman:** Sonra, Ocak · **Kaynak:** [s.3](https://www.legislation.gov.uk/ukpga/2023/50/section/3), [s.4](https://www.legislation.gov.uk/ukpga/2023/50/section/4), [s.226](https://www.legislation.gov.uk/ukpga/2023/50/section/226), [s.236](https://www.legislation.gov.uk/ukpga/2023/50/section/236); [Ofcom oyun rehberi](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/the-online-safety-act-and-gaming-know-the-risks-know-the-rules-know-how-to-comply) (403); [özet](https://www.lewissilkin.com/insights/2025/10/24/ofcom-issues-guidance-about-online-safety-act-in-video-gaming-context-102lr5v) (24.10.2025); [2027 taslağı](https://www.legislation.gov.uk/ukdsi/2027/9780348289893/pdfs/ukdsiem_9780348289893_en_001.pdf) · **Güven:** Orta

---

## 4. AB Yapay Zekâ Yasası m.50

**Kural ve tarih.** m.50, 2 Ağustos 2026'dan beri uygulanıyor. Digital Omnibus (2026/1744, 24.7.2026) m.50'nin tamamını ertelemedi. Yalnız 2 Ağustos 2026'dan önce piyasada olan üretici yapay zekâ sistemlerine makine-okur işaret için 2 Aralık 2026'ya kadar süre verdi; o süre de bitti. [B]

**Kimin yükü.**
- Makine-okur işaret (m.50/2) aracı yapanın işi: OpenAI ve ElevenLabs. Biz araç kullanan tarafız.
- Bizim yükümüz yalnız "deep fake" varsa doğar: var olan ya da var olabilecek bir şeye çok benzeyen ve gerçek sanılacak içerik.
- Komisyon rehberi deep fake olmayana örnek veriyor: aldatma yoksa oyunlardaki kurgusal karakter sesleri, oyunlardaki kurgusal mekânlar, tarihî bir görselin çizgi versiyonu. [B]
- Çizgi Amca, kediler, İstanbul çatıları ve kurgusal karakter sesleri bu çizgide (yorum).
- Sınır: gerçek bir kişinin yüzü ya da klon sesi, fotoğraf gibi gerçekçi sahne kullanılırsa kural değişir. Tanıtım videoları için de geçerli.

- **Bize uygulanıyor mu:** Etiket zorunluluğu hayır
- **Eksik mi:** Hayır
- **Ne yapılmalı:** Zorunlu bir şey yok. Araçların dosyaya koyduğu işaretleri bilerek silme (yorum, tedbir).
- **Ne zaman:** –
- **Kaynak:** [AI Act 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj); [Omnibus 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) (24.7.2026); [Komisyon m.50 rehberi C/2026/6005](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AC_202606005) (2026); [Komisyon SSS](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act)
- **Güven:** Yüksek

---

## 5. Avrupa Erişilebilirlik Yasası (2019/882)

**Kural.** Oyunlar listede ayrı bir hizmet olarak yok. Ama "e-ticaret hizmeti" tanımı mobil uygulamadan tüketici sözleşmesi yapmayı kapsıyor, satın alma ekranı buna girebilir. Hizmet sunan mikro işletmeler tamamen muaf (m.4/5): 10 kişiden az çalışan ve yıllık ciro ya da bilanço en çok 2 milyon avro. [B]

- **Bize uygulanıyor mu:** Hayır, mikro işletme muafiyeti (bireysel geliştiricinin "işletme" sayılması yorum)
- **Eksik mi:** Hayır
- **Ne yapılmalı:** Zorunlu iş yok. VoiceOver etiketi ve yazı boyutu yine iyi olur.
- **Ne zaman:** –
- **Kaynak:** [Direktif 2019/882 m.2-4](https://eur-lex.europa.eu/eli/dir/2019/882/oj)
- **Güven:** Yüksek

---

## 6. Tüketici hukuku

### 6a. Cayma hakkı ve yeni cayma düğmesi
**Kural.** Uzaktan satışta 14 gün cayma hakkı var. Dijital içerikte hak, kullanıcı hemen teslimi açıkça ister ve hakkını kaybedeceğini kabul ederse biter (2011/83 m.16/m). 19 Haziran 2026'dan beri çevrim içi satışta kolay bulunan bir cayma işlevi de şart (2023/2673, yeni m.11a). [B]

**Kim yapıyor.** Apple'ın AB koşullarında satıcı kaydı Apple Distribution International'da. Cayma işlevi Apple'da var: Apple Account → Purchase History → "Withdraw Transaction". UK koşullarında da aynı yol yazıyor. [B] Geliştirici sözleşmesi eki de Apple'ı, sözleşmeyi kendi adına kuran komisyoncu sayıyor. [B] Bu yüzden oyuna ayrı düğme gerekmediği kanısındayım (yorum).
İnternette "Apple çözüm sunmadı" diyen bir yazı var (TelemetryDeck, tarihini doğrulayamadım); Apple'ın güncel koşulları bunu geçersiz kılıyor.

- **Uygulanıyor mu:** Evet, işlemi Apple yürütüyor
- **Eksik mi:** Yalnız bilgi satırı
- **Ne yapılmalı:** Destek sayfasına ekle: "İade ve cayma Apple üzerinden yapılır: Apple Hesabı → Satın Alma Geçmişi." İade isteyeni geri çevirme, oraya yönlendir.
- **Ne zaman:** Gönderimden önce (sayfa zaten güncellenecek)
- **Kaynak:** [2011/83](https://eur-lex.europa.eu/eli/dir/2011/83/oj); [2023/2673](https://eur-lex.europa.eu/eli/dir/2023/2673/oj); [Apple AB koşulları](https://www.apple.com/legal/internet-services/itunes/ie/terms.html) (14.9.2026); [Apple UK koşulları](https://www.apple.com/legal/internet-services/itunes/uk/terms.html) (9.12.2026); [UK 2013 yönetmeliği reg.37](https://www.legislation.gov.uk/uksi/2013/3134/regulation/37)
- **Güven:** Yüksek; "düğme gerekmez" orta-yüksek

### 6b. Fiyat ve oyun içi para ilkeleri
**Kural.** Vergi dahil toplam fiyat satın almadan önce açık olmalı. CPC ilkeleri (21.3.2025) oyun içi para birimini hedefliyor. 30 Eylül 2026'da CPC ağı büyük oyun şirketlerine karşı 11 ortak işlem başlattı. [B]

**Bizde.** Oyun parası, şans kutusu ve geri sayım yok. Karakter ekranı Apple'dan gelen yerel fiyatı gösteriyor, fiyat gelmezse düğme kapalı (`src/game/KarakterKart.tsx`). "Ücretsiz" demek de sorun değil: Komisyon rehberi satın alma isteğe bağlıysa buna izin veriyor. [B]
Çocuğa doğrudan "hemen al" demek yasak (UCPD Ek I, 28). Tanıtımda da bundan kaçın.

- **Uygulanıyor mu:** Fiyat kuralı evet, para birimi ilkeleri hayır · **Eksik mi:** Hayır · **Ne yapılmalı:** 5 ürünün adında ve açıklamasında "yalnız görünüş, tek seferlik" yazsın · **Ne zaman:** Ürünler sürüme eklenirken · **Kaynak:** [CPC ilkeleri](https://commission.europa.eu/document/download/8af13e88-6540-436c-b137-9853e7fe866a_en?filename=Key+principles+on+in-game+virtual+currencies.pdf); [CPC açıklaması 30.9.2026](https://commission.europa.eu/document/download/75ff33d4-77a6-4f14-916a-766a8c6c281c_en?filename=CPC+Network+Joint+Statement+of+the+Consumer+Protection+Cooperation+Network+on+online+games.pdf) · **Güven:** Yüksek
- **Ufukta:** Digital Fairness Act 11 Kasım 2026'da önerildi, henüz yasa değil. Oyun parası, şans kutusu ve öde-kazan hedefte; bizde yok. [İ: [Pinsent Masons](https://www.pinsentmasons.com/en-gb/out-law/analysis/digital-fairness-act-proposal-puts-video-game-monetisation-models-in-focus), 19.11.2026]

### 6c. Almanya Impressum (DDG §5)
**Kural.** İş amaçlı, genelde ücretli dijital hizmet sunan; adını, yerleşik olduğu adresi, e-postasını ve varsa vergi numarasını kolay bulunur biçimde yazmalı. [B, resmî olmayan derleme; resmî site açılmadı]
- AB dışındaki sağlayıcıya uygulanıp uygulanmadığı net değil; bulduğum tek karar eski yasadan (LG Siegen, 2013). Alman kaynakları posta kutusunu yeterli saymıyor. [İ]
- Oyun Almanca değil ve Almanya'yı özel hedeflemiyor; risk düşük (yorum).
- **Uygulanıyor mu:** Belirsiz · **Eksik mi:** Kısmen · **Ne yapılmalı:** Satıcı beyanındaki aynı ad, adres, telefon ve e-postayı destek sayfasına "Yayıncı / Impressum" başlığıyla koy · **Ne zaman:** AB açılmadan önce · **Kaynak:** [DDG §5](https://www.gesetze-im-internet.de/ddg/__5.html) (erişilemedi), [buzer.de derlemesi](https://www.buzer.de/5_DDG.htm) (sürüm 19.2.2026) · **Güven:** Orta

### 6d. Almanya yaş etiketi (JuSchG, USK)
**Kural.** §12 fiziksel taşıyıcıyı düzenler. §14a yaş etiketini oyunları toplu sunan platforma yükler ve yurt dışındaki platforma da uygulanır. [B, buzer.de] Platform Apple'dır (yorum). Ayrı USK başvurusu gerektiren bir geliştirici kuralı görmedim.
- **Uygulanıyor mu:** Bize doğrudan hayır · **Eksik mi:** Hayır · **Ne yapılmalı:** Yaş anketini doğru tut (13+ girildi) · **Ne zaman:** – · **Kaynak:** [§14a](https://www.buzer.de/14a_JuSchG.htm), [§12](https://www.buzer.de/12_JuSchG.htm) · **Güven:** Orta-yüksek. Apple'ın Almanya'da hangi etiketi gösterdiğini doğrulayamadım.

### 6e. KDV
**Kural.** Apple'ın sözleşme eki (18.11.2026), Apple'ın vergiyi toplayıp ödediği yerleri sayıyor. AB ülkeleri, Birleşik Krallık ve Türkiye listede; bu üçü için "yalnız yurt dışı geliştirici" notu yok. [B]
- Geliştiricinin kendi gelir vergisi ayrı konu; bu raporun dışında.
- **Uygulanıyor mu:** Evet, Apple yapıyor · **Eksik mi:** Hayır · **Ne yapılmalı:** AB ya da UK'de KDV kaydı açma; Paid Apps sözleşmesi ve vergi formlarının tamam olduğuna bak · **Ne zaman:** Gönderimden önce kontrol · **Kaynak:** [Schedule 2-3 ekleri, Exhibit B](https://developer.apple.com/support/downloads/terms/exhibits/Exhibits-to-Schedule-2-and-3-English-UK.pdf) · **Güven:** Yüksek

---

## 7. Sorulmayan ama çıkan: Siber Dayanıklılık Yasası (CRA, 2024/2847)

**Kural.** Komisyon rehberi (17.11.2026) mağazadan inen mobil uygulamayı açıkça örnek veriyor: ticari sunuluyorsa kapsama girebilir. Gerçek kişi de üretici sayılır. [B]
- **Şimdiden geçerli (11.9.2026):** Oyunda kötüye kullanılan bir açık ya da ciddi güvenlik olayı öğrenirsen 24 saat içinde ön bildirim, 72 saat içinde bildirim, sonra kapanış raporu. Mikro işletmeye yalnız 24 saatlik süreyi kaçırdığı için ceza yok; bildirme yükü kalkmıyor. [B]
- **11 Aralık 2027'den itibaren:** Tam yük (risk değerlendirmesi, teknik dosya, CE işareti). Önce çıkan ürün ancak sonradan önemli ölçüde değişirse girer. [B]
- **Uygulanıyor mu:** Evet, AB'de satılırsa · **Eksik mi:** Yazılı kısa plan yok · **Ne yapılmalı:** Tek sayfa not (açık bildirimi nereye gelir, ENISA platformu, süreler) ve kütüphane listesini saklamak; 2027 güzünde tam yükü yeniden değerlendirmek · **Ne zaman:** Sonra, Ocak; gönderime engel değil · **Kaynak:** [CRA m.3, 14, 64, 69, 71](https://eur-lex.europa.eu/eli/reg/2024/2847/oj); [Komisyon rehberi C/2026/6013](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:C_202606013) · **Güven:** Yüksek-orta

---

## 8. AB'yi ilk çıkışta kapatmak makul mü?

**Evet, geçici çözüm olarak.** Apple, AB'de dağıtmayanın mağazada satıcı gibi hareket etmiş sayılmadığını yazıyor. Yine de beyan istiyor. [B]

| Artı | Eksi |
|---|---|
| Adres ve telefon hemen herkese açılmaz | Almanya, Hollanda, Avusturya, Belçika, Fransa'daki Türkçe konuşan kitle kaybolur; Türkçe oyun için en değerli yurt dışı pazar bu olabilir (yorum) |
| Doğrulama gecikmesi çıkışı tutmaz | Tanıtım videosunu AB'de görenler oyunu indiremez |
| GDPR, CRA, Impressum yükü ertelenir | Aynı iş sonra yine yapılacak |
| Ülke ayarı sonradan açılabilir | Haftalık sıralama ve canlı yarış daha az oyuncuyla başlar |

UK AB'de değil; bu kapatma UK'yi etkilemez. İzlanda, Liechtenstein ve Norveç AEA üyesi: Apple DSA ekranını 27 AB ülkesiyle sınırlıyor, ama benzer tüketici kuralları orada da olabilir (incelemedim).

**Önerilen sıra**
1. Bugün satıcı beyanını ev dışı adresle başlat.
2. 28 Aralık'ta onay geldiyse AB açık çık.
3. Onay gelmediyse 27 AB ülkesini kapatıp gönder, onay gelince aç. AB'yi açık bırakıp göndermek de mümkün görünüyor, ama uygulama orada onaya kadar kapalı kalabilir.
4. Ev adresini yayımlamak tek seçenekse AB'yi kapalı tut; "satıcı değilim" deme.

---

## Gönderimden önce yapılacaklar
1. Satıcı beyanı: adres, telefon, belge (kullanıcı kendisi girecek).
2. Destek sayfası: madde 2'deki sekiz düzeltme, iade ve cayma satırı, yayıncı bilgisi.
3. 5 ürünün metni: "yalnız görünüş, tek seferlik".
4. Paid Apps sözleşmesi ve vergi formu kontrolü.

## Neye bakamadım
- Apple forumu, ICO ve Ofcom sayfaları otomatik okumayı reddetti; oradaki bilgiler arama özeti ya da hukuk bürosu yazısı.
- Alman yasalarının resmî sitesi açılmadı; buzer.de derlemesini okudum.
- App Store Connect ekranına girmedim; adımlar Apple yardım sayfasından.
- Ülke ülke yerel kurallara (Almanya dışında) ve UK'nin yeni tüketici yasasına (DMCC Act 2024) ayrıca bakmadım.
- Avukat görüşü alınmadı. Danışılacak tek soru varsa: "Bu gelir düzeyinde satıcı mıyım ve hangi adresi göstermeliyim?"
