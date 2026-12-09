# Tur 2 · VAR oyun yazarı (2026-12-09)

Okunan: `BRIF.md`, `TUR2-GOREV.md`, `tur1-var.md` (benim), `tur1-gerceustu.md`, `tur1-oynanis.md`, `tur1-ses.md`, `tur1-arastirma.md`, `tur1-codex.md`. Kod değiştirilmedi.

---

## A) Birleşik VAR ürünü: **"Monitöre Git" · V.A.R. — Video Amca Radarı**

**Tek cümle:** Düştüğünde ekrana parmağınla dikdörtgen çizersin, kendi düşüşünün hakemi olursun; kare kare geri sarınca çatının kiremitlerin altından ayak çıkarıp Amca'dan önce koştuğunu görürsün, ofsayt çizgisini çatının ayağından çekersin, kararı sen verirsin, dünya kararına uyar, skor kılını kıpırdatmaz.

### Neyi nereden aldım

| Parça | Kaynak | Neden aldım |
|---|---|---|
| Dikdörtgen jesti, oyuncu hakem, 4 karar düğmesi, dünyanın karara uyması (havada asılı Amca, kuleyi ihraç), "Kalibrasyon otomatik düzeltildi. Senin aleyhine." | tur1-var Yorum 2 | Kullanıcı "VAR **uygulaması**" dedi: oyuncu karar vermeli. Şakanın motoru oyuncunun kendi yalanı. |
| **Kare kare inceleyince çatının ayak çıkarıp koşması**, çizgiyi çatının ayağından çekmek, "Ofsayt çatıya. Düşüş Amca'ya." | tur1-codex | İncelemeye bir **keşif** veriyor: oyuncu geri sarınca gerçekten saçma bir şey bulur. Yorum 2'de masa boş bir araçtı; Codex'in ayaklı çatısı onu oynanabilir bir "bul ve çiz" anına çeviriyor. |
| **Yanlış tekrar** (tekrarda Amca başka bir şey yapıyor) | tur1-arastirma "Düşüş İncelemesi" + Rocket League bulgusu | Tekrarın yalan söylemesi tek başına komik; nadir kamera olarak kalır. |
| İmkânsız kamera açıları (martı, terliğin içi, "Kamera 0: Bu açıdan kamera yok") | tur1-var Yorum 1 + araştırmadaki "bıyık/gaz/uydu" | İkinci satış (paket) bunlar. Pasif izleme değil, masada sekme olarak. |
| "Karar skoru etkilemez. Skor: 14. Değişmedi." | Üç yorumun ortak kuralı | Her seferinde aynı kuru yumruk; ayrıca onay kapısından kaçırır. |
| "Basılı tut = izle", atlanabilir | Araştırma (oyuncu VAR'ı tören için istiyor) | Her düşüşü uzatmamak için. |

### Neyi attım ve neden
- **Her düşüşte zorunlu inceleme** (Yorum 1, araştırmanın "ilk 3 düşüşte zorunlu"su): tek dokunuşlu oyunda yeniden başlatmayı geciktirir. İnceleme yalnız oyuncu çizerse açılır.
- **"Tekrar düşülecektir" / ikinci, daha sert terlik** (araştırma): komik ama ikinci terlik darbesi = ekranda ikinci çatlak, 1.1.6 riskini (aşağıda) ikiye katlar. Yerine: karar "DÜŞÜŞ DEĞİL" ise Amca havada asılı kalır, çatlak eklenmez.
- **Uzatmalar stüdyosu ve Dördüncü Sandalye** (Yorum 3): en pahalı çizim, mikrofon izni, 3 seslendirme. Bitmeyen program şakası güzel ama VAR'ın "uygulama" kısmına katkısı yok. İleride "Konuk yorumcu" olarak masanın kulaklığına girebilir, ilk sürümde yok.
- **Kamuoyu yüzdesi, yumurta, rozetler**: tek satıra indi (sonuç kartında "Kamuoyu: %3"). Rozet sistemi atıldı; birikimli sayaç yeni kod ve yorgunluk.
- **"Karar Kartı Matbaası", "Stüdyo Yorumcusu" ses paketi** (araştırma), **Düdük paketi** (Yorum 2): 1. sunumda reddedilen "ses paketi"ne çok yakın. Atıldı.
- **Mağazadaki "Satın alma pozisyonu inceleniyor... ödeme ofsaytta kaldı"** (araştırma): iptal anında para metnine şaka yapmak Apple'ın ödeme akışını taklit ediyormuş gibi okunabilir. Şaka mağaza düğmesinin DIŞINDA, kendi ekranımızda kalır.

### AN (saniye saniye)
- **0,0 sn:** Amca ıskalar, terlik cama çarpar, cam çatlar (mevcut akış, 720 ms).
- **0,4 sn:** Çatlak camın çevresine siyah bir monitör çerçevesi oturur, köşesinde kırmızı nokta ve "V.A.R." yazısı; çatlak artık hakemin monitörünün camıdır. Soluk kesik çizgili bir dikdörtgen ipucu: **"Monitöre gitmek için çiz."**
- **1,1 sn:** Oyuncu dikdörtgen çizer. Uzun düdük, kulaklık cızırtısı, kulağa fısıltı: **"Hocam bir bak istersen. Bence bir şey var."**
- **2,0 sn:** Zaman çubuğunu geri sürükler; Amca son zıplamada geri gider, gaz sesi tersten çalar. Fısıltı: **"Dur. İki kare önce. Çatıya bak."**
- **3,0 sn:** Kare ilerletilince karşı çatının altından iki ayakkabı burnu çıkar, çatı kiremitlerini silkeleyip iki adım öne koşar. Fısıltı: **"Çizgiyi çatının ayağından çek."**
- **4,0 sn:** Oyuncu kırmızı çizgiyi çatının ayağına, mavi çizgiyi bıyığın ucuna sürükler; çizgiler bırakılınca kendi kendine 4 piksel kayar: **"Kalibrasyon otomatik düzeltildi. Senin aleyhine."** Üstte: **"OF SAYT"**, harfler bir an sonra birleşir: **"OFSAYT"**.
- **5,0 sn:** Dört düğme: **DÜŞÜŞ · DÜŞÜŞ DEĞİL · OFSAYT ÇATIYA · KULEYİ İHRAÇ ET**. Oyuncu "DÜŞÜŞ DEĞİL"e basar, tok damga. Masa kapanır: Amca düştüğü boşlukta havada asılı, bacakları çırpıyor; teyze pencereden **"Hakem satılmış!"**; çatı ellerini havaya kaldırıp itiraz eder.
- **6,0 sn:** Sonuç kartı: **"Karar: Düşüş değil. Skor: 14. Değişmedi. Amca hâlâ havada. Kamuoyu: %3."** Köşede **"Pozisyonu kaydet (8 sn)"**.

Diğer kararların dünyası (hepsi görsel, skor aynı):
- **DÜŞÜŞ:** 2 sn tam sessizlik, tek karga. **"Doğru karar. Kimse fark etmedi."**
- **OFSAYT ÇATIYA:** çatı kırmızı kart görür, ayaklarıyla yürüyüp ekrandan çıkar; bir sonraki koşuda yerindedir, bir kiremidi eksik. **"Ofsayt çatıya. Düşüş Amca'ya."**
- **KULEYİ İHRAÇ ET:** **"Kule ihraç edildi. Amca yine de düştü. Bunu kimse açıklayamıyor."**

### Ne satılır, fiyat [T], satın alma anı
- **V.A.R. Masası**, kalıcı, **59,99 TL**: jest, masa, zaman çubuğu, ayaklı çatı keşfi, iki çizgi, 4 karar, 8 sn dikey video.
- **Kamera paketleri**, kalıcı, **34,99 TL** her biri (3 açı + açıya özel 3 keşif ve karar). "Gökyüzü": martı kamerası, uydu (Amca bir piksel, kocaman ok), gazın bakış açısı. "Tuhaf": terliğin içi, bıyık kamerası, **"Kamera 0: Bu açıdan kamera yok"** (siyah ekran, hakem 2 sn dikkatle izler). Her pakette bir **yanlış tekrar**: bu açıdan Amca zıplamaz, inip kendi isteğiyle aşağı yürür; altyazı **"İnceleme yeni bilgi buldu."**
- **Ücretsiz sürüm:** jest, masa ve geri sarma serbest; çatının ayağı görünür. Karar düğmeleri önceden kilit simgeli. Basınca: **"Bu ligde karar yetkin yok. Yalnız izleyebilirsin."** Karar V.A.R. odasından gelir, hep "DÜŞÜŞ".
- **Satın alma anı (şaka):** kilitli "DÜŞÜŞ DEĞİL"e basan oyuncuya kendi ekranımızda tek kart: **"Bu kararı vermek istediğini kayıtlara geçirdik. V.A.R. Masası: 59,99 TL."** Satın alındığı anda masa son engellenen kararı geriye dönük uygular: sonuç ekranının arkasında Amca o an havaya kalkar ve asılı kalır. Apple ödeme ekranının kendisine dokunulmaz.

### Kazanma / kaybetme
Satın alınan kaybolmaz. Kararlar skoru, fiziği, rekoru değiştirmez; avantaj satılmaz. Nadir keşifler oynayarak açılır: zara değip düşmek → "Zarın bakış açısı"; durak kulesinde (15'in katı) düşmek → çatı yerine **durak tabelası** ayak çıkarır; ilk zıplamada düşmek → "Kamera 0" ücretsiz açılır.

### Neden güler / ekran kaydı atar / tekrar öder
- Güler: oyuncu kare kare ciddiyetle inceler ve bir binanın koştuğunu bulur; sonra hakemlik gücünü hemen kötüye kullanır, dünya bunu uygular, skor aynı.
- Kayıt: "Kendi düşüşüme düşüş değil dedim, Amca havada kaldı" ve "çatı ofsayttaydı" 8 sn, altyazılı, sessiz izlenir. "Sen olsan ne verirdin?" tartışmasını kendisi doğurur.
- Tekrar öder: kamera paketleri; her açı yeni bir keşif (çatı yerine baca, anten, karga koşar).

### Apple 1.1.6 "çatlak ekran" bulgusu VAR'ı nasıl etkiliyor
Bulgu: "Broken Screen Prank" uygulaması, çatlak ekran görseli öne çıkınca 1.1.6'dan (yanlış cihaz verisi / şaka işlevi) reddedildi. Değerlendirmem:
1. **VAR riski azaltır.** Çatlak, gerçek telefon camı gibi tek başına durmak yerine oyun içi bir **monitörün camı** olur: çevresinde çizilmiş çerçeve, "V.A.R." yazısı, kırmızı nokta. Oyuncu "telefonum kırıldı" sanamaz; çatlağın bir nesneye ait olduğu görülür. Bu, araştırmanın önerdiği "çatlak oyun içi bir camda kalsın" önleminin ta kendisi.
2. **Mağaza görüntüleri:** ilk 3 görüntüde çatlak baş rolde olmaz, baş rolde V.A.R. masası, ofsayt çizgisi ve koşan çatı olur. Bu, mevcut terlik şakasının da mağaza riskini düşürür.
3. **Yapılmayacaklar:** ikinci terlik / üst üste çatlak (araştırmanın "tekrar düşülecektir"i ve gerçeküstünün "Kalın Cam" paketi), çatlağın iOS durum çubuğunun üstüne taşması, gerçek bildirim/sistem uyarısı taklidi. Araştırmanın **"Ekran Koruyucu"** fikri tam olarak "gerçek ekranın" şakasına dayandığı için bu turda listeye almadım.
4. **Tekrar videosu** oyunun kendi çizdiği karelerden üretilir; ekran kaydı izni gerekmez (2.5.14).

### Apple riski (genel)
Düşük. Kalıcı satın almalar, şans yok, avantaj yok. "V.A.R. — Video Amca Radarı" genel terim + kendi açılımı; gerçek lig, kulüp, kanal, hakem yok. Kilitli düğmeler önceden kilit simgeli (aldatma yok).

### Yapım maliyeti
- **Kod (orta-yüksek):** son 2 sn halka arabellek (Amca konumu, poz, gaz izi, kule konumları; zaten hesaplanan değerlerin kopyası), sürüklenebilir yeniden çizim, dikdörtgen tanıma, iki sürüklenebilir çizgi + otomatik "kayma", karar → görsel tepki, cihazda 8 sn video. Pencere mevcut `TERLIK_KART_MS` (1700 ms) içinde açılır; çizilmezse akış birebir eski.
- **Görsel (orta):** monitör çerçevesi, masa, ayaklı çatı (mevcut kule görseli + 2 bacak, 4 kare), asılı Amca (mevcut düşüş pozundan), kırmızı kart, teyze balonu. Yeni arka plan yok; masa iç mekân, mevsimsiz (kullanıcıya sorulur). Koşan çatı mevcut mevsim kulelerinden türer.
- **Ses (düşük):** düdük, cızırtı, damga, tersten gaz (mevcut sesin tersi), 8–10 fısıltı satırı.
- **Onay:** fizik, puan, oyun kamerası değişmez. Tekrar ayrı bir çizim katmanı, ama **yeni bir tekrar kamerası davranışı olduğu için "onay ister" olarak işaretlenir** (Codex ve araştırma da öyle işaretledi).

**Sunucusuz:** Evet. **Absürtlük basamağı:** 5 (oyuncu hakem, dünya kararına uyar, ekrana çizilen işaret oyunun girdisi) + 4 (koşan çatı).

**İlk 1 günlük deneme:** tur1-var'daki "Monitöre Git" planı aynen, tek ekleme: ayaklı çatının 4 karesi (yer tutucu) ve "OFSAYT ÇATIYA" düğmesi.

---

## B) Başkalarının en güçlü 3 fikri ve önerim

### 1. Büyük Patlama (gerçeküstü yazar)
Neden güçlü: tek kötü zıplama için evreni geri sarmak; satın alma bilerek boşa ("Sonuç değişmedi"); Byzantion adına M.Ö. 667 karesiyle bağlanıyor.
- **Daha absürt ekleme:** geri sarma Büyük Patlama'da durmaz, bir kare daha geri gider: Büyük Patlama'dan önce Amca'yı **Amca'nın da öncesindeki** bir şey görür; bembeyaz boşlukta kocaman bir **terlik** durur, kımıldamaz. Alt yazı: **"Önce terlik vardı."** Bu, terliği oyunun kozmik sabiti yapar ve son karedeki çatlakla birleşir.
- **Daha yapılabilir kesinti:** 6 çağ silueti yerine **3 durak** (M.Ö. 667 kulübeler, dinozor, uzay) + aradaki hızlı geçişler yalnız renk ve sayaç. Mevsim kuralı yalnız M.Ö. 667 durağına uygulanır (5 görsel). Çağlar Paketi ilk sürümde yok; 10. ve 50. sarış satırları kalır (bedava merak motoru).

### 2. Camın İçi (gerçeküstü yazar)
Neden güçlü: Amca telefonun içinde olduğunu biliyor ve **gerçek** durumu söylüyor ("Pil yüzde on dört. Beni bununla mı zıplatıyorsun?"). 1.1.6 açısından da doğru taraf: sahte veri değil, gerçek veri.
- **Daha absürt ekleme:** Amca camı silen parmağı fark eder ve **parmağın yerini değiştirmek için pazarlık eder**: "Biraz sola sil. Orada bıyığım kaldı." Silme bittikten sonra oyuncunun parmak izi camda kalır, Amca onu bir sonraki düşüşte **delil** olarak V.A.R. monitörüne götürür (VAR ile köprü, iki ürün birbirini satar).
- **Daha yapılabilir kesinti:** eğerek kaydırma ve "Kalın Cam" (üst üste çatlak) çıkar: ivmeölçer paketi yeni build ister, üst üste çatlak 1.1.6 riskidir. İlk sürüm: yüz cama yapışır + buğu + 12 gerçek durum repliği (pil, şarj, gece saati, sessiz mod, 10. düşüş).

### 3. Boğaz Yankısı (ses tasarımcısı)
Neden güçlü: şaka koşu bitince de sürüyor; karşı kıyıda görünmeyen bir rakip doğuyor; sonunda saatler sonra cepteki telefon Amca'nın gazını çalıyor. Anlatılan hikâye üretiyor ("telefonum toplantıda...").
- **Daha absürt ekleme:** karşı kıyıdaki rakip yankıyı **düzeltip geri yollar**: Amca'nın gazı karşıdan bir yarım ton yukarı, akortlu döner; üçüncü koşuda karşı kıyı Amca'nın gazlarından kısa bir melodi kurar ve sonuç kartında: **"Karşı kıyı senin gazından beste yaptı. Telif istemiyor."** Mantık sonuna kadar: rakip artık senin ses malzemenle senden iyi.
- **Daha yapılabilir kesinti:** "yankılar yeni koşuya karışır" kuyruğu çıkar (arka planda yaşayan zamanlayıcılar, uygulama askıya alınınca bozulur); yankılar yalnız aynı koşu ve sonuç ekranında. Bildirim kalır ama **günde 1, saat 10:00–20:00**, ilk açılışta ayrı anahtar; bildirim sesi 5 sn altı.

(Dördüncü sırada bıraktığım: **Üst Kat** (ses). Melezin içine aldım.)

---

## C) Melez fikir: **"Alt Kat"**

Birleştirilenler: **Üst Kat** (ses: tavandan vuruş, düello) + **Camın İçi** (gerçeküstü: Amca telefonun içinde olduğunu bilir, gerçek saat/pil) + **Yeniden'in Arkası** (Codex: Amca oyuncunun tek hareketini öğrenir) + **Dipsiz Düşüş**'ün kapanışı (oynanış: telefonun alt kenarına çarpan titreşim).

**Kanca:** Telefonun ekranı Amca'nın tavanıdır, oyuncu da üst kattaki gürültücü komşu: her basılı tutuşun Amca'nın tavanında topuk sesi olarak duyulur, Amca da ekranın altından süpürge sapıyla cevap verir.

**AN (saniye saniye):**
- **0 sn:** Oyuncu basılı tutar. Ekranın altından boğuk, uzak bir **"tak"**: Amca'nın evinde, aşağıda, senin parmağın topuk sesi gibi duyuluyor. Telefon alttan hafif titrer.
- **2 sn:** Üçüncü zıplamada ekranın alt kenarından üç sert vuruş: **"tok. tok. tok."** Alttan ağır titreşim, alt kenardan sıva tozu yukarı (ters) yükselir.
- **4 sn:** Alt kenarda, ekranın dışından içeri bir süpürge sapının ucu girer, iki kez ekranın camına dürter.
- **6 sn:** Amca'nın gazı bu modda yukarı, oyuncuya doğru tüter: yeşil bir çizgi ekranın üst kenarından dışarı çıkar. Aşağıdan, boğuk: **"Ben de yapabilirim."**
- **9 sn:** Gerçek saat 23:00 sonrasıysa, alt kenarda süpürge sapına iliştirilmiş bir kâğıt çıkar: **"Saat 23:41. Bu saatte ekrana basılmaz."** (Cihaz saati, hiçbir yere gitmez.)
- **12 sn:** Düşüş: terlik bu kez yukarıdan değil **aşağıdan** gelir, camın altına çarpar, çatlak alttan yukarı yürür. Telefon alttan tek ağır "küt".
- **13 sn:** Sonuç kartı: **"Alt kat: 41 vuruş · Sen: 214 basış. Alt kat taşınmayı düşünmüyor."**
- **Düello (koşu başına en çok 1):** oyuncu üst üste hızlı basarsa Amca da hızlanır; sonunda alttan bir kapı çarpması, 2 sn sessizlik, sonra Amca'nın sesi doğrudan, çok yakından: **"Yukarı çıkıyorum."** Bir sonraki koşunun ilk saniyesinde Amca çatıya ekranın alt kenarından tırmanarak gelir, nefes nefese.

**Ne satılır, fiyat [T], satın alma anı:**
- **"Alt Kat"**, kalıcı, **49,99 TL**: vuruşlar, süpürge sapı, alttan terlik, gece notları (~25), düello.
- **"Yan Daire"** ek, **24,99 TL**: sol kenardan duvara dayanmış bardak; vuruş yok, yalnız biri dinliyor. Oyuncu durursa ses de durur. Sonuç kartı: **"Yan daire bugün 3 dakika dinledi. Not almadı. Almış olabilir."**
- **Satın alma anı:** kendi satın alma kartımızın "Satın al" düğmesine basmadan önce, düğmeye parmak yaklaştığı anda ekranın altından üç vuruş ve titreşim gelir; kartın altında tek satır: **"Alt kat bu satın almayı duydu."** Satın alma tamamlanınca alttan tek, yavaş, isteksiz alkış.

**Oyunda kazanma / kaybetme:** Oynanış, fizik, puan değişmez; vuruşlar ve süpürge sapı ekran kenarında, iniş alanına girmez, çarpışması yok. Vuruş ve titreşim ayarlardan kısılır. Düello tetiklemesi yalnız oyuncunun kendi hızlı basışından; zıplamayı zorlaştırmaz, kolaylaştırmaz. Bedava vitrin: ilk koşuda bir kez üç vuruş + **"Aşağıda biri var."**

**Neden güler / ekran kaydı atar / tekrar öder:**
- Güler: oyuncu oyunun tek kontrolünü yaparken birinin evinde gürültü yaptığını öğrenir; İstanbul apartmanının en bilindik kavgası, kaba ve kuru. Terliğin aşağıdan gelmesi ve çatlağın alttan yürümesi bilinen ölümü ters çevirir.
- Kayıt: ilk "tok tok tok" anında oyuncu telefonun altına bakar; kulaklıkla aşağıdan gelir. "Gece 23:41 notu" kişisel ve her seferinde farklı ekran görüntüsü.
- Tekrar öder: Yan Daire; ileride "Kapıcı" (alt kenardan zile basar).

**Apple riski:** Düşük. Gerçek saat okumak izin istemez, gerçek veri (1.1.6 değil). Çatlak oyun içi, alttan yürüyen stilize çizgi; iOS ana ekran çubuğu bölgesine çizilmez (alt kenar güvenli alanın içinde kalır). Titreşim kapatılabilir. Ses düğmesi, parlaklık, bildirim kullanılmaz.

**Yapım maliyeti:** Ses: vuruşlar, kapı, alkış, Amca'nın 6–8 boğuk satırı (mevcut mahalle alkışından ve gaz kayıtlarından süzgeçle türetilir). Görsel: süpürge sapı ucu, kâğıt not, tırmanan Amca (mevcut rig), ters toz. Kod: basış sayacı, vuruş sıralayıcı, Haptics (`expo-haptics` var), saat okuma, alttan terlik yönü (mevcut `TerlikFirlat` animasyonunun yön parametresi). Yeni paket yok, yeni build gerekmez. **3 gün.** Yeni arka plan yok; mevsim kuralı tetiklenmez (kışta not kâğıdı buğulu, ücretsiz).

**Sunucusuz:** Evet. **Absürtlük basamağı:** 5 (oyuncunun parmağı oyun dünyasında bir komşunun topuk sesi; telefonun alt kenarı bir tavan).

---

## D) VAR dışı İlk 5

1. **Büyük Patlama** — Oyunun en küçük şakasını evrenin en büyük olayına bağlıyor ve 9 saniyelik, altyazısız anlaşılan, sonu "Sonuç değişmedi" diye biten en paylaşılabilir sahne.
2. **Alt Kat (melez)** — Oyuncunun tek dokunuşunu bir apartman kavgasına çeviren 5. basamak şaka; yeni paket, yeni arka plan istemeden 3 günde yapılır.
3. **Camın İçi** — Amca'nın gerçek pil ve saat durumunu söylemesi her oyuncuya kişisel, her seferinde farklı bir ekran görüntüsü verir ve 1.1.6'nın doğru tarafında kalır.
4. **Boğaz Yankısı** — Şakayı koşunun ve oyunun dışına, oyuncunun gününe taşıyan tek fikir; mevcut altı gaz kaydıyla ucuz.
5. **Dipsiz Düşüş** — Ölümü 12.742 km'lik bir ödüle çevirip telefonun alt kenarına çarparak bitiyor; pahalı ve onay istiyor, bu yüzden ilk sürümü yalnız kuyu + metre sayacı + alt kenar çarpması (2 gün).

Dışarıda bıraktıklarım ve kısa neden: Oyuncu Değişikliği (komik ama futbol, VAR'la aynı sunumda tekrar hissi; fizik onayı), Bıyık ve Parçalı Gazlı / Gazın Küresel Etkisi (yeşil gök, 3. sunumda reddedilen "Kuru Fasulye" yeşil sisine çok yakın), Ters Mahalle (kamera + fizik onayı, tek seferlik oyuncak), Küskün Kuleler (kule aralığını değiştirir, onay ve ses seviyesi modülü), Ses Duvarı ve Söz Amca'da (Söz Amca'da başka uygulamaların sesine dokunuyor, 2.5.9'a yakın), Ekran Koruyucu (1.1.6 çatlak riskinin merkezinde), Yeniden'in Arkası ve Terliği Kim Attı? (melezin içinde ya da VAR'ın tekrar altyapısıyla ileride).
