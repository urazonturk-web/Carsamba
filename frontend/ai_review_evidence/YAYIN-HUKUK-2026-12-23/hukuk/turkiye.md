# Türkiye hukuku ve vergi taraması (23 Aralık 2026)

Bu bir araştırma notudur, avukat ya da mali müşavir görüşü değildir. Kodda ve metinlerde değişiklik yapılmadı.

**İşaretler:** [B] birincil kaynağı kendim okudum · [İ] ikincil kaynağa dayanıyor · [Y] metinden çıkardığım yorum.

## Kısa cevap

Baktığım Türk mevzuatında App Store'a **inceleme için göndermeyi** engelleyen bir kural bulmadım. Asıl eksik, **satışı açmadan önce** tamamlanması gereken vergi istisnası.

"Elle yayın" seçili olduğu için ikisi ayrılabilir: 28-30 Aralık'ta incelemeye gönder; istisna belgesi ve banka hesabı hazır olmadan "yayınla" düğmesine basma.

| # | Konu | Eksik mi | Ne zaman |
|---|---|---|---|
| 1.1 | Vergi istisna belgesi + özel banka hesabı | **Doğrulanmalı; kayıtta yok** | İlk satıştan önce |
| 1.5 | Bağ-Kur etkisi | **Netleşmeli** | Vergi kaydından önce sor |
| 2.1 | Oyun yaş derecelendirmesi (7578 sayılı Kanun) | Hayır; yönetmelik izlenmeli | Sonra |
| 3.1 | Gizlilik sayfasında KVKK bilgileri | **Evet** | Gönderimden önce |
| 4.3 | ETBİS kaydı | **Belirsiz** | İlk satıştan önce sor |
| 5.3 | "Byzantion" markası | Türkiye'de aynı alanda aynı adlı kayıt çıkmadı; başvurumuz yok | Karar gönderimden önce |

## 1. Vergi

### 1.1 Mobil uygulama kazanç istisnası (GVK mükerrer 20/B)
- **Kural:** Uygulama mağazasından kazanan gerçek kişinin bu kazancı gelir vergisinden istisna. Uygulama içi satış da kapsamda. Şartlar [B]:
  1. İkametgâhın vergi dairesinden **istisna belgesi** al. Mükellefiyet yoksa önce o açılır.
  2. Belgeyle Türkiye'deki bir bankada hesap aç ya da mevcut hesabı bu işe ayır. Bütün hasılat **yalnız** bu hesaba gelmeli.
  3. Banka, şube ve IBAN bilgisini **bir ay içinde** vergi dairesine yazılı bildir.
  4. Banka, yatan her tutardan **%15** keser. Şartlar sürerse bu nihai vergidir; bu kazanç için yıllık beyanname yoktur.
- **Bize uygulanıyor mu:** Evet; bireysel geliştirici, App Store üzerinden satış.
- **Eksik mi:** Doğrulanmalı. `AI_REVIEW.md` içindeki CAY-SOZLESME kaydı App Store Connect'e banka hesabı girildiğini gösteriyor. Aradığım proje kayıtlarında istisna belgesine ya da hesabın bu işe ayrıldığına dair kayıt bulmadım.
- **Ne yapılmalı:**
  - Belgeyi al ve bankaya ver. Maaş gibi başka para giren hesabı kullanma: Tebliğ'e göre istisna hesabına yatan bütün ödemelerden kesinti yapılır.
  - Yeni hesap açılırsa App Store Connect'teki IBAN'ı değiştir.
  - Belgeyi, hesap yazısını ve vergi dairesi bildirimini sakla.
- **Ne zaman:** **İlk satıştan önce.** İstisna, yeni hesabın açıldığı ya da mevcut hesap için belgenin bankaya verildiği gün başlıyor. Yıl başı ile o gün arasındaki kazanç için defter, belge, geçici vergi ve yıllık beyanname gerekiyor (Tebliğ m.7). Apple'ın parayı sonra göndermesine güvenme; kazancın satış anında doğduğu kabul edilebilir [Y].
- **Kaynak:** GVK güncel metni https://www.mevzuat.gov.tr/MevzuatMetin/1.4.193.pdf · 318 sayılı Tebliğ, 12.01.2022 https://resmigazete.gov.tr/eskiler/2022/01/20220112-4.htm · değişikliği 325 sayılı Tebliğ, RG 32674, kopya: https://www.turmob.org.tr/arsiv/mbs/resmigazete/32674-rg-1.pdf (erişim 23.12.2026)
- **Güven:** Yüksek. Çevrim içi başvuru yolu yalnız ikincil kaynakta görüldü [İ].

### 1.2 Gelir sınırı
- **Kural:** 2026 sınırı **5.300.000 TL** (GVK 103, dördüncü dilim) [B]. Her takvim yılı ayrı değerlendirilir. Sınır aşılırsa yalnız aşan kısım değil, **o yılın tüm kazancı** beyan edilir. Bankanın kestiği vergi düşülür, belgeli giderler indirilebilir. Sonraki yıl istisnaya engel olmaz.
- **Bize uygulanıyor mu:** Evet. **Eksik mi:** Hayır, izlenecek.
- **Ne yapılmalı:** Yıllık toplamı ay ay tut. Kanun "kazanç", 318 sayılı Tebliğ'in ilk metni "hasılat" diyor. Sınırın Apple komisyonu düşülmeden mi hesaplandığını mali müşavire sor; güvenli yol brüt izlemek [Y].
- **Ne zaman:** Sonra, sürekli. 2027 satışları için yeni tutar geçerli olacak. Yeniden değerleme oranı %27,83 [B: 16.12.2026 tarihli Ticaret Bakanlığı tebliğinde anılıyor]. Bu oranla yaklaşık 6,77 milyon TL çıkar; bu benim hesabım, resmî 2027 tarifesini görmedim.
- **Kaynak:** Yukarıdakiler · https://www.resmigazete.gov.tr/eskiler/2026/12/20261216-7.htm
- **Güven:** 2026 için yüksek, 2027 için düşük.

### 1.3 KDV
- **Kural:** 20/B kapsamındaki kazançlara konu teslim ve hizmetler KDV'den istisna (KDV Kanunu m.17/4-a) [B]. Ayrıca Apple'ın sözleşme ekinde Türkiye, son kullanıcı vergisini Apple'ın topladığı ülkeler listesinde [B].
- **Bize uygulanıyor mu:** Evet, 20/B şartları sağlandıkça. **Eksik mi:** 1.1 tamamlanırsa hayır.
- **Ne yapılmalı:** Ayrı işlem yok. İstisna kaybedilirse KDV'yi mali müşavire sor.
- **Ne zaman:** 1.1 ile birlikte.
- **Kaynak:** https://www.mevzuat.gov.tr/MevzuatMetin/1.5.3065.pdf · https://developer.apple.com/support/downloads/terms/exhibits/Exhibits-to-Schedule-2-and-3-English-UK.pdf (erişim 23.12.2026)
- **Güven:** Yüksek; istisna kaybındaki sonuç için düşük.

### 1.4 İstisna alınmazsa
- **Kural:** Kazanç ticari kazanç sayılır: mükellefiyet, defter, belge, geçici vergi ve yıllık beyanname; vergi %15-%40 dilimli. Şartları taşımadan istisna kullanana eksik vergi, vergi ziyaı cezası ve gecikme faizi uygulanır [B]. Şirket kurmak şart değil; şahıs mükellefiyeti yeter. Limited ya da anonim şirket 20/B'den yararlanamaz [B].
- **Bize uygulanıyor mu:** Yalnız 1.1 yapılmazsa. **Eksik mi:** Hayır.
- **Ne yapılmalı:** Şimdilik limited şirket kurma; 1.1 yolunu kullan.
- **Ne zaman:** İlk satıştan önce karar.
- **Kaynak:** 1.1 ile aynı. **Güven:** Yüksek.

### 1.5 Bağ-Kur (soruda yoktu, para etkisi var)
- **Kural:** Ticari kazanç nedeniyle gelir vergisi mükellefi olan bağımsız çalışan 4/b sigortalısıdır; başlangıç, vergi mükellefiyetinin başlangıcına bağlıdır. Aynı anda bir işverene bağlı (4/a) çalışan 4/a'dan sigortalı sayılır (5510 m.4, 7, 53) [B].
- **Bize uygulanıyor mu:** **Belirsiz.** İstisna sahipleri için ayrı bir SGK yazısı bulamadım. Bir mali müşavir sayfası Bağ-Kur'un doğduğunu, 4/a çalışanın ayrıca ödemediğini söylüyor [İ].
- **Eksik mi:** Netleşmemiş.
- **Ne yapılmalı:** Vergi kaydından **önce** SGK'ya ya da mali müşavire kendi durumunu sor. Başka sigortan yoksa prim, oyunun gelirinden bağımsız sabit gider olabilir. 2026 asgarisi ikincil orana göre ayda yaklaşık 11.800 TL, zamanında ödemede yaklaşık 10.150 TL (33.030 TL × %35,75 / %30,75) [İ, hesap bana ait]. 2027 tutarı doğrulanmadı. Memursan ticaret yasağını kurumuna ayrıca sor; bunu araştırmadım.
- **Ne zaman:** İlk satıştan ve vergi kaydından önce.
- **Kaynak:** https://www.mevzuat.gov.tr/MevzuatMetin/1.5.5510.pdf [B] · https://smmmyilmaz.com/gv20b.html [İ]
- **Güven:** Genel kural yüksek, bize uygulanışı orta.

## 2. Dijital oyun düzenlemesi

### 2.1 5651 sayılı Kanun ek madde 5 (7578 sayılı Kanun)
- **Kural [B]:** 01.05.2026'da yayımlandı; oyun maddesi **altı ay sonra, 1 Kasım 2026'da** yürürlüğe girdi. Kanunda "oyun geliştirici", "oyun dağıtıcı" ve "oyun platformu" ayrı tanımlı. Ek madde 5'teki yükümlülükler **oyun platformuna** yazılmış:
  - Usulüne uygun derecelendirilmemiş oyunu sunamaz; en yüksek yaş sınıfına koyarsa sunabilir.
  - Ebeveyn kontrol araçları sağlar; ücretli işlem ebeveyn onayına bağlanabilmelidir.
  - Yurt dışı kaynaklıysa ve Türkiye'den günlük erişimi 100 bini aşıyorsa temsilci atar.
  - Bildirimden sonra uymazsa önce 1-10 milyon, sonra 10-30 milyon TL ceza ve bant daraltma gelebilir.
- **Yetkili kurum değişti:** Temmuz 2026'da 7590 sayılı Kanun'la yetki BTK'dan **Siber Güvenlik Başkanlığı'na** geçti [B]. BTK'yı anan eski haberler bu noktada güncel değil.
- **Bize uygulanıyor mu:** Doğrudan yükümlülük bulmadım. Biz "oyun geliştirici"yiz; mağazayı işleten platform Apple [Y]. Canlı yarış da Game Center altyapısında. Dolaylı etki olabilir: Apple Türkiye için yeni yaş bilgisi isteyebilir ya da oyunu 18+ gösterebilir.
- **Eksik mi:** Hayır. Derecelendirme yönetmeliğini bulamadım. Resmî Gazete'nin 25.07-23.12.2026 arasındaki günlük ana sayfalarında "oyun" geçen bir yönetmelik başlığı çıkmadı. **Mükerrer sayıları taramadım.** PEGI, IARC ya da Apple derecelerinin Türkiye'de geçerli sayılacağını gösteren resmî metin de bulamadım.
- **Ne yapılmalı:** Temsilci atama ya da ayrı Türk derecesi alma işi şimdi yok. Apple yaş anketi doğru kalsın (13+).
- **Ne zaman:** Sonra; Apple geliştirici duyurularını ve Resmî Gazete'yi izle.
- **Kaynak:** https://www.mevzuat.gov.tr/MevzuatMetin/1.5.5651.pdf · https://www.resmigazete.gov.tr/eskiler/2026/05/20260501-1.htm (01.05.2026)
- **Güven:** Kanun metni yüksek; "geliştiriciye doğrudan yük yok" orta-yüksek; yönetmeliğin çıkmadığı orta.

### 2.2 Sosyal ağ ve 15 yaş kuralı
- **Kural:** 10.10.2026 tarihli yönetmelik **sosyal ağ sağlayıcıları** kapsıyor, 01.11.2026'da yürürlüğe girdi [B, PDF'yi metin tanımayla okudum].
- **Bize uygulanıyor mu:** Hayır [Y]. Oyunda sohbet, profil ya da içerik paylaşım akışı yok.
- **Eksik mi:** Hayır. **Ne yapılmalı:** İleride sohbet ya da kullanıcı içeriği eklenirse yeniden bak. **Ne zaman:** Sonra.
- **Kaynak:** https://www.resmigazete.gov.tr/eskiler/2026/10/20261010-15.pdf
- **Güven:** Yüksek.

## 3. KVKK

### 3.1 Aydınlatma ve mevcut gizlilik sayfası
- **Kural:** Kişisel veri elde ederken şunlar söylenir: veri sorumlusunun kimliği, amaç, kime ve neden aktarıldığı, toplama yöntemi ve hukuki sebep, m.11 hakları (KVKK m.10) [B].
- **Bize uygulanıyor mu:** Oyunun içinde geliştiriciye veri gelmediği için oyun bakımından Hayır. **Destek e-postası için Evet:** ad, adres ve yazışma geliştiriciye ulaşıyor [Y].
- **Eksik mi:** **Evet.** Sayfa "kişisel veri toplamaz" diyor ama destek e-postasını açıklamıyor. Geliştiricinin adı, amaç, hukuki sebep, saklama süresi, Gmail nedeniyle yurt dışı aktarım ve KVKK hakları yok. Open-Meteo ve "tea card" ifadeleri de eski.
- **Ne yapılmalı:** Sayfaya kısa bir "Destek e-postası" bölümü ekle:
  - Veri sorumlusunun adı ve iletişim adresi.
  - İşlenen veri: e-posta adresin ve yazdıkların; amaç yalnız sorunu çözmek.
  - Hukuki sebep: talep ve sözleşmeyle ilgiliyse m.5/2-c; değilse m.5/2-f meşru menfaat (avukat teyidi iyi olur).
  - Silme süresi, örneğin iş bitince en geç 1 yıl. Bu bir öneridir, kanuni süre değil; seçilen süreye gerçekten uyulmalı.
  - E-postaların Google altyapısında, yurt dışında tutulabildiği.
  - m.11 hakları ve başvuru yolu.
  - "Oyun kişisel veri toplamaz; bize yazarsan e-postanı alırız" ayrımı.
- **Ne zaman:** Gönderimden önce.
- **Kaynak:** https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6698.pdf · incelenen sayfa: https://urazonturk-web.github.io/byzantion-destek/ (son güncelleme 12.12.2026)
- **Güven:** Yüksek.

### 3.2 Destek için Gmail
- **Kural:** Kurul, Gmail altyapısı kullanıldığında verinin yurt dışına aktarılmış olacağını ve m.9'a uyulması gerektiğini söyledi (31.05.2019, 2019/157) [B]. m.9 2024'te değişti: yeterlilik kararı, uygun güvence ya da arızi durumlar için istisnalar arıyor [B].
- **Bize uygulanıyor mu:** Belirsiz. Karar kurumsal e-posta hakkında; bireysel destek adresine benzetilebilir [Y].
- **Eksik mi:** Belirsiz, düşük risk.
- **Ne yapılmalı:** En azından sayfada açıkla. İstersen verisi Türkiye'de tutulan bir destek adresine geç. Kullanıcıdan gereksiz bilgi isteme, işi biten yazışmayı sil.
- **Ne zaman:** Açıklama gönderimden önce; adres değişikliği sonra.
- **Kaynak:** https://www.kvkk.gov.tr/Icerik/5493/2019-157
- **Güven:** Karar yüksek, bize uygulanışı orta-düşük.

### 3.3 VERBİS
- **Kural:** Yıllık çalışanı 50'den az **ve** mali bilançosu 100 milyon TL'den az olan, ana işi özel nitelikli veri olmayanlar kayıttan muaf [B].
- **Bize uygulanıyor mu:** Muafız. **Eksik mi:** Hayır. **Ne yapılmalı:** Kayıt yok; muafiyet aydınlatma görevini kaldırmaz. **Ne zaman:** İşlem yok.
- **Kaynak:** https://www.resmigazete.gov.tr/eskiler/2025/10/20251001-4.pdf (01.10.2025, karar 2025/1572; metin tanımayla okundu)
- **Güven:** Yüksek.

## 4. Tüketici ve e-ticaret

### 4.1 Satıcı kim
- **Kural:** Apple sözleşmesinde Apple Distribution International, Türkiye için **komisyoncu**: kendi adına, geliştirici hesabına satıyor [B]. Aynı sözleşmeye göre lisans geliştirici ile kullanıcı arasında; ürün, destek ve tüketici iddialarından geliştirici sorumlu. Apple iade yaparsa tutarı geliştiriciden geri alabiliyor [B].
- **Bize uygulanıyor mu:** Evet. Türk tüketici hukukunda geliştirici sağlayıcı, Apple aracı hizmet sağlayıcı sayılabilir [Y]. Bunu doğrudan çözen Türk kararı bulamadım.
- **Eksik mi:** Hayır. **Ne yapılmalı:** "Sorumlu yalnız Apple" yazma. Destek adresini açık tut, iadede Apple yolunu göster.
- **Ne zaman:** Gönderimden önce sayfaya bir cümle.
- **Kaynak:** Sözleşme ekleri (1.3) · https://developer.apple.com/support/downloads/terms/schedules/Schedule-2-and-3-English-UK.pdf
- **Güven:** Sözleşme yüksek, Türk hukukundaki nitelendirme orta.

### 4.2 Mesafeli sözleşme ve cayma
- **Kural:** Normalde 14 gün cayma hakkı var. Tüketiciye anında teslim edilen gayrimaddi mallar ve elektronik ortamda anında ifa edilen hizmetler istisna (Yönetmelik m.15/1-ğ) [B]. Ön bilgilendirme görevi yine var; platformda Apple da birlikte sorumlu [B].
- **Bize uygulanıyor mu:** Evet; karakterler anında açılan dijital içerik.
- **Eksik mi:** Küçük eksik. Satın alma ekranını Apple gösteriyor; cayma hakkının olmadığı bizim sayfada yazmıyor.
- **Ne yapılmalı:** Destek sayfasına: ürünlerin tek seferlik ve yalnız görünüş olduğu, anında açıldığı için yasal cayma hakkının kural olarak bulunmadığı, ayıplı ürün haklarının saklı olduğu, iade isteğinin https://reportaproblem.apple.com üzerinden yapıldığı. Ayrı uzun sözleşme ekranı önermiyorum [Y].
- **Ne zaman:** Gönderimden önce (aynı sayfa güncellemesi).
- **Kaynak:** https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.20237.htm · https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6502.pdf
- **Güven:** Cayma istisnası yüksek, bilgilendirme paylaşımı orta.

### 4.3 6563 sayılı Kanun ve ETBİS
- **Kural [B]:** Yurt içi pazar yerinde satan ETBİS'e kaydolmaz. Ama yurt içinde yerleşik olup yurt içinde e-ticaret yapmayan ve **yurt dışında yerleşik** aracı üzerinden sipariş alan hizmet sağlayıcı, faaliyete başlamadan önce kaydolur. Bakanlığın soru-cevap sayfası da böyle söylüyor.
- **Bize uygulanıyor mu:** **Belirsiz.** Apple'ın satış tarafı yurt dışında; bu, kaydı düşündürüyor. Karşı görüş: madde "yurt içinde e-ticaret yapmayan" kişiyi tarif ediyor, biz Türkiye'deki alıcıya da satıyoruz. Uygulama mağazasını açıkça ele alan resmî yazı bulamadım.
- **Eksik mi:** Belirsiz.
- **Ne yapılmalı:** Ticaret Bakanlığı'na yazılı sor: "Yalnız Apple App Store üzerinden uygulama içi dijital ürün satan, 20/B istisna belgeli gerçek kişi ETBİS'e kaydolur mu?" Bakanlık, kayıt için önce MERSİS ya da ESBİS kaydı istiyor; esnaf kaydının gerekip gerekmediğini de sor.
- **Ceza:** Bakanlığın sayfasında 79.230-396.150 TL yazıyor. 2027 tebliğinde ikincil düzenlemeye aykırılık (12/1-d) 36.584-365.857 TL. İki rakam uyuşmuyor; hangisinin uygulanacağını doğrulayamadım.
- **Bilgi verme:** Pazar yerinde satan, tacir ya da esnaf olmayan kişi ad, soyad ve il bilgisini kendine ayrılan alanda gösterir (2022 yönetmeliği m.5/3) [B]. App Store'a uygulanışı belirsiz. Destek sayfasına ad ve il yazmak ucuz bir önlem.
- **Ne zaman:** Soru ilk satıştan önce.
- **Kaynak:** https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/9.5.23842.htm · https://ticaret.gov.tr/ic-ticaret/sikca-sorulan-sorular/elektronik-ticaret · https://www.resmigazete.gov.tr/eskiler/2022/12/20221229-5.htm · https://www.resmigazete.gov.tr/eskiler/2026/12/20261216-7.htm
- **Güven:** Metin yüksek, sonuç düşük-orta.

### 4.4 Reklamda yapay zekâ açıklaması (soruda yoktu)
- **Kural:** 1 Ağustos 2026'dan beri reklamda iki durumda açık bilgilendirme gerekiyor: yapay zekâ tüketicinin kararını **önemli ölçüde** etkileyecek şekilde kullanılıyorsa ya da **insandan ayırt edilemeyecek** dijital karakter varsa. Metni [İ] kopyadan okudum; Resmî Gazete'de ilgili başlığın yayımlandığını doğruladım.
- **Bize uygulanıyor mu:** Çizgi Amca için büyük ihtimalle Hayır; insandan ayırt edilemez değil [Y]. Gerçekçi yapay insan videosu yapılırsa Evet.
- **Eksik mi:** Hayır. **Ne yapılmalı:** Tanıtımda gerçekçi yapay insan ya da sahte kullanıcı yorumu kullanma. Influencer'a ücret ya da hediye verilirse reklam olduğu yazılsın.
- **Ne zaman:** Her tanıtım videosunda.
- **Kaynak:** https://www.resmigazete.gov.tr/eskiler/2026/07/20260701-9.htm (01.07.2026) · okunan kopya: https://www.alomaliye.com/?p=187547
- **Güven:** Orta-yüksek.

## 5. Fikri haklar

### 5.1 Yapay zekâ görselleri (FSEK)
- **Kural:** Eser, "sahibinin hususiyetini taşıyan" üründür; eser sahibi onu meydana getiren kişidir (m.1/B) [B].
- **Bize uygulanıyor mu:** Evet. Yalnız yapay zekâdan çıkan görselin korunması **zayıf ya da belirsiz**. Elle düzenleme, sahne kurgusu, metinler, kod ve bütünün seçimi daha güçlü [Y]. Bir hukuk bürosu incelemesi, sahipliği çözen Türk mahkeme kararı bulamadığını yazıyor [İ].
- **Eksik mi:** Çıkışa engel eksik bulmadım. Risk, başkasının benzerini yapmasını önlemekte.
- **Ne yapılmalı:** İstemleri, ara dosyaları, elle düzeltmeleri ve git geçmişini sakla. "Tüm görsellerin telifi kesin bizde" deme. Fikri haklarda isteğe bağlı kayıt var ama hak doğurmaz, ispata yarar (m.13).
- **Ne zaman:** Sonra.
- **Kaynak:** https://www.mevzuat.gov.tr/MevzuatMetin/1.3.5846.pdf · https://www.erdem-erdem.av.tr/bilgi-bankasi/yapay-zeka-sistemlerinin-eser-sahipligi-abd-avrupa-ve-turkiyedeki-guncel-yaklasimlar [İ, arama özetinden]
- **Güven:** Orta.

### 5.2 İstanbul yapılarının çizimi
- **Kural:** Yol, cadde ve meydanlara kalıcı konulan eserler resim ve grafikle çoğaltılıp yayılabilir; mimarlık eserinde izin **yalnız dış görünüşü** kapsar (m.40). Telif süresi, eser sahibinin ölümünden sonra 70 yıl (m.27) [B].
- **Bize uygulanıyor mu:** Evet, lehimize. 12 kartpostala baktım: Haydarpaşa, Kız Kulesi, Ortaköy Camii, köprüler ve Rumeli Hisarı yalnız dıştan çizilmiş. Tarihî yapılarda süre dolmuş; köprülerde m.40 dayanak. Denizden görünen yapının "yol, cadde, meydan" sözüne girdiği yorumdur [Y].
- **Eksik mi:** Hayır.
- **Ne yapılmalı:** İç mekân, müze logosu ya da başkasının fotoğrafını birebir kopyalama. "Resmî ürün" izlenimi verme. Kültür varlığı görüntüsünün ticari kullanımı için ayrı izin arayan bir kural bulamadım, ama 2863 sayılı Kanun'u baştan sona okumadım.
- **Ne zaman:** İşlem yok.
- **Kaynak:** FSEK (5.1). **Güven:** Yüksek; 2863 için düşük.
- **Not:** Kartlarda "Boğaziçi Köprüsü" yazıyor. Resmî adı 2016'dan beri 15 Temmuz Şehitler Köprüsü (genel bilgi, kaynak açmadım). Eski adı kullanmaya ceza bağlayan bir kural aramadım; tepki riski için ad tercihi kullanıcının.

### 5.3 "Byzantion" markası, Türkiye
- **TÜRKPATENT araması yapıldı (23.12.2026, "içinde geçen", bütün sınıflar) [B]:**

| Başvuru no | Ad | Sınıf | Durum |
|---|---|---|---|
| 2015/07062 | byzantion | 25, 35 | Tescil 11.11.2015 |
| 2011/59910 | sbrbyzantıon | 09, 14, 18, 25, 35 | Tescil 02.10.2012; 2021'de yenileme talebi var |
| 2014/38126 | byzantioncity restaurant | 43 | Tescil no var |
| 2023/096169 | taksim byzantion | 43 | Geçersiz |

  "bizantion" araması iki kayıt verdi: 2021/045595 (35) ve 2009/05874 (05).
- **Kural:** Tescilli markanın sahibi, aynı ya da benzer mal ve hizmette karıştırılma doğuran kullanımı engelleyebilir (SMK m.7). Koruma tescille doğar; ad kullanmak için tescil şart değil [B].
- **Bize uygulanıyor mu:** Evet.
- **Eksik mi:** Oyun ve eğlence sınıfında (41) kayıt çıkmadı. 9. sınıftaki kayıt "SBRBYZANTION"; açtığım ayrıntıda görünen 9. sınıf metni metronomlarla ilgili, tam listeyi görmedim. Türkiye riski **düşük-orta** [Y]. 2015 markasının koruma süresinin yenilenip yenilenmediği ekrandan anlaşılmadı.
- **Yurt dışı uyarısı:** Türkiye'nin temiz görünmesi Avrupa'yı çözmüyor. Ayrı tarama, aynı adın AB'de mobil uygulamayı da kapsayan tescilini buldu: `telif-apple.md` bölüm 3. Ülke ve ad kararı oradaki bulguya göre verilmeli.
- **Ne yapılmalı:** Önce AB sorununa karar ver. Ad kalırsa TÜRKPATENT'e "Byzantion Çatıda Amca" için 9 ve 41. sınıfta başvuruyu marka vekiliyle değerlendir. Tescil zorunlu değil. Benzer adlar için profesyonel benzerlik araması iste; benim aramam yalnız iki yazılışı kapsıyor.
- **Ne zaman:** Ad ve ülke kararı gönderimden önce; Türkiye başvurusu sonra olabilir, erken tarih avantaj sağlar.
- **Kaynak:** https://www.turkpatent.gov.tr/arastirma-yap?form=trademark · https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6769.pdf
- **Güven:** Arama sonucu yüksek, risk değerlendirmesi orta.

## 6. İçerik

Ceza metinleri için kaynak: https://www.mevzuat.gov.tr/MevzuatMetin/1.5.5237.pdf (erişim 23.12.2026)

| Öğe | Kural | Bize uygulanıyor mu | Eksik mi / ne yapılmalı | Ne zaman | Güven |
|---|---|---|---|---|---|
| Mafya, kodes | TCK 215 işlenmiş suçu ya da suçluyu övmeyi, kamu düzeni için açık ve yakın tehlike doğarsa cezalandırıyor; 214 suça tahrik, 220 örgüt [B] | Hayır [Y]: kurgusal karakter, sonunda yakalanıyor | Eksik yok. Gerçek mafya lideri, örgüt adı ya da güncel dava göndermesi ekleme | İşlem yok | Yüksek |
| Polis, kelepçe | Gerçek kişi ya da kurum hedeflenirse TCK 125 vb. gündeme gelebilir | Hayır [Y]: genel çizim, okunur Türk polis arması yok | Eksik yok. Gerçek arma ya da isim ekleme | İşlem yok | Orta-yüksek |
| Gaz şakası | TCK 226 müstehcenlikle ilgili [B] | Hayır [Y]: cinsel içerik yok, kaba mizah | Eksik yok; 13+ derecesi ve "Frequent" beyanı kalsın | İşlem yok | Yüksek |
| Gaz + cami | TCK 216/3 dinî değerleri alenen aşağılamayı, kamu barışını bozmaya elverişliyse cezalandırıyor [B] | Düşük risk. Ortaköy kartında cami arka planda, gaz yok | Amca'yı cami üstünde gaz çıkarırken gösteren ekran, video ya da mağaza görseli kullanma. Her oyun karesini taramadım | Gönderimden önce kısa göz kontrolü | Orta |
| "Deli" | TCK 125 belirli bir kişiyi hedef alan hakareti; 216/2 sınıf, ırk, din, mezhep, cinsiyet ya da bölgeye dayalı aşağılamayı kapsıyor [B] | Hayır [Y]. Kodda ekrana çıkan "deli" yazısı bulamadım; görsel ve sesleri taramadım | Kullanılırsa kendi haline söylenen deyim kalsın; oyuncuya ya da hastalara yöneltme | İşlem yok | Orta-yüksek |
| Banknot | TCMB, Türk banknotu görüntüsünün çoğaltılmasına şart koyuyor [B] | Hayır [Y]: çizim yeşil, yazısız, portresiz | Eksik yok. Gerçek lira görüntüsü koyma. https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Banknotlar/Banknotlarla+ilgili+Genel+Bilgiler/Banknotlarin+Cogaltilmasi (24.02.2004 duyurusu) | İşlem yok | Yüksek |

## Yapılacaklar sırası

**Gönderimden önce**
1. "Byzantion" adı ve AB/İngiltere kararı (`telif-apple.md`).
2. Destek sayfası: KVKK destek e-postası bölümü, iade ve cayma cümlesi, geliştirici adı ve il; eski Open-Meteo ve "tea card" ifadelerini temizle.
3. Cami üstünde gaz görünen kare var mı, göz kontrolü.

**Satışı açmadan önce**

4. Mali müşavire üç soru: Bağ-Kur durumum ne, 5,3 milyonluk sınır brüt mü net mi, mevcut hesap ayrılabilir mi.
5. Vergi dairesi → istisna belgesi → banka → gerekirse App Store Connect IBAN değişikliği.
6. Bakanlığa ETBİS sorusu.
7. Elle yayın düğmesi.

**Sonra**

8. IBAN bildirimi, hesaptan itibaren bir ay içinde.
9. Oyun derecelendirme yönetmeliğini izle. Aylık geliri kaydet. Türkiye marka başvurusunu değerlendir.

## Kontrol edilmeyenler
- gib.gov.tr'nin kendi sayfaları açılmadı; vergi kuralları Kanun ve Tebliğ metninden okundu. BTK sayfaları da açılmadı.
- Resmî Gazete mükerrer sayıları, TBMM'deki teklifler, 2863 sayılı Kanun'un tamamı ve kişinin SGK ya da memuriyet durumu incelenmedi.
- Bakanlığa, vergi dairesine ya da SGK'ya soru gönderilmedi.
