# Tur 1 — Ekonomi tasarımcısı: absürt kazanma/kaybetme ekonomileri (2026-12-09)

Yöntem: gd-economy-balance (kaynak · havuz · gider · kıtlık). Sayılar koddan değil, ilk tahmindir; uygulanırsa `docs/balance/` altında model + `economy_sim.py` ile doğrulanmalı.
Ortak kurallar (dört fikir için):
- Standart para birimi yok, dükkân rafı yok. "Para" yerine oyunun kendi absürt unsurları dolaşır: **Gaz (m³)**, **Terlik**, **Zar**, **İtibar**, **Dedikodu**, **Borç**.
- Oyun içi kaynaklar zıplama fiziğine, kule genişliğine, puana, kameraya **dokunmaz**. Kaybetmenin cezası yalnız görsel/metin/ses tarafındadır (tutanak, haciz etiketi, teyze yorumu). Bu yüzden gerçek parayla hiçbir şey "kolaylaşmaz" (pay-to-win yok).
- Gerçek parayla satılan her şey ya kalıcı bir kozmetik/ses/belge kütüphanesidir ya da bahşiş niteliğinde tek seferlik bir "tören" olup arşive kalıcı bir belge bırakır. Parayla alınan hiçbir şey kaybolmaz.
- Her şey telefonda: tarih, sayaç, metin üretimi yerel (tohumlu rastgele + şablon). Paylaşım yalnız oyuncunun kendi kaydettiği görsel/video.
- Oyuncu güveni: her ekonominin "defteri" ekranda açık; ne girdi, ne çıktı, satır satır görünür. Gizli kesinti yok.

---

## Fikir 1 — Reddedilen Hasar Dosyası (Amca Düşüş Sigortası)

**Kanca:** Amca her düşüşte sigortaya başvurur; sigorta her seferinde, giderek daha ciddi ve daha saçma gerekçelerle reddeder — gerçek para verirsen daha pahalı bir poliçeyle **daha görkemli reddedilirsin**.

**AN (saniye saniye):**
1. (0,0 sn) Amca ıskalar, terlik ekrana çarpar, cam çatlar.
2. (0,8 sn) Çatlağın üstüne sarı bir "HASAR İHBAR FORMU" kayarak oturur; Amca'nın titrek imzası otomatik atılır, daktilo sesi.
3. (1,6 sn) "Eksper inceliyor…" — küçük bir adam büyüteçle çatlağa bakar, burnunu kapatır (az önceki gaz).
4. (2,6 sn) Kırmızı damga: **REDDEDİLDİ**, ağır mühür sesi, ekran hafif sarsılır.
5. (3,0 sn) Gerekçe satırı yazılır: "Hasar, sigortalının kendi gazıyla kazandığı fazladan irtifadan kaynaklanmaktadır. Poliçe kapsamı dışıdır."
6. (4,0 sn) Altında: "Prim borcunuz: 3 m³ Gaz. Bir dahaki düşüşünüzü dört gün önceden bildiriniz."
7. (4,5 sn) "Dosyayı Kaydet" ve "Tekrar" düğmeleri; dosya numarası artar (Dosya No: 000127).

**Kaynak / gider akışı:**

| Kaynak (ne girer) | Havuz | Gider (ne çıkar) | Kıtlık |
|---|---|---|---|
| Her zıplamada +1 m³ **Gaz** (mevcut gaz efekti sayılır) | Gaz sayacı | Prim: her koşu başı 3 m³; düşüşte "hasar başvuru harcı" 2 m³ | Yumuşak — gaz hep gelir |
| Her düşüşte +1 **Ret Belgesi** (dosya) | Hasar Dosyası arşivi | Yok (koleksiyon); 10 ret = "Kara Liste Sigortalısı" unvanı (kozmetik çerçeve) | Yok — kayıp birikir, eğlencesi bu |
| Kesintisiz 5 başarılı iniş → +1 **İtibar** | İtibar | Prim gecikmesi affı (İtibar ile ödenir) | Orta |

- Prim ödenmezse: "Poliçeniz askıya alınmıştır" — sonraki düşüşte eksper gelmez, yerine kapıcı gelir ve formu el yazısıyla reddeder ("Bilmiyorum abi"). Yani borçlu olmanın cezası **daha da komik bir red**dir; oynanış değişmez.
- Enflasyon kontrolü: Gaz sınırsız birikmez; sayaç 99 m³'te "Sayaç taştı, apartmana bildirildi" yazar ve fazlası boşa gider (bilinçli gider).

**Gerçek parayla ne satılır (fiyat tahmini):**
- **Poliçe kademeleri** (kalıcı): *Temel Poliçe* bedava · *Kasko Plus* 49,99 TL · *Altın Kapsam — Deprem, Martı ve Kendi Gazı Dahil* 129,99 TL. Her kademe yeni bir eksper karakteri, yeni damga sesi ve ~40 yeni ret gerekçesi açar. Altın Kapsam'ın gerekçeleri "noter onaylı", üç sayfalık, sonunda "İtiraz süreniz dün dolmuştur."
- **Ek madde paketleri** (kalıcı, 29,99 TL): "Kış Maddesi" (bıyıkta kar varken düşüşler için ayrı gerekçeler), "Gece Maddesi" (pijamalı düşüş). Mevsim/bölüm geldikçe yeni ek madde → tekrar alma sebebi içerik genişlemesi, kayıp korkusu değil.
- Satın alma ekranı bir poliçe sözleşmesi: küçük puntolu madde "Şirketimiz hiçbir hasarı ödememeyi taahhüt eder" açıkça yazar. Oyuncu tam olarak neyi aldığını bilir: **daha iyi reddedilmek**.

**Neden güler / paylaşır / tekrar öder:** Gerçek para verip *hâlâ* reddedilmek şakanın kendisi. Ret gerekçeleri kısa, alıntılanabilir, ekran görüntüsü için ideal ("Dosya No: 000127" sayısı övünme aracı). Yeni bölüm/mevsimle yeni ek madde gelir; koleksiyoncu "hangi gerekçeyi görmedim" diye oynar.

**Apple riski:** Düşük. Kalıcı IAP, şans yok, avantaj yok. "Sigorta" kelimesi gerçek finansal ürün izlenimi vermemeli → ekranda "Bu bir oyundur, hiçbir şey sigortalanmaz" satırı. Gerçek şirket adı yok.
**Yapım maliyeti:** Görsel düşük (form, damga, 3 eksper figürü). Ses düşük (daktilo, mühür, 3 eksper mırıltısı). Kod orta: yerel şablon + tohumlu gerekçe seçici, arşiv ekranı, sayaçlar. Metin yükü yüksek (her kademe ~40 gerekçe) — en pahalı kısım yazı.
**Sunucusuz teyit:** Gerekçeler pakette; dosya numarası, gaz, itibar AsyncStorage'da. Satın alma StoreKit yerel doğrulama. Sunucu gerekmez.

---

## Fikir 2 — Kahvehane Veresiye Defteri (Zar Borcu)

**Kanca:** Amca havada zara her dokunduğunda kahveciye borçlanır; borcu biriktikçe kahveci ekranın kenarına giderek daha pasif-agresif notlar yapıştırır — ve gerçek parayla **kurmaca bir adamın kumar borcunu** ödeyebilirsin.

**AN:**
1. Amca havada zara değer, zar döner: 5-2. Kuleler %20 genişler (mevcut kural, değişmez).
2. Ekranın sol üst köşesinde küçük bir defter sayfası açılır; tükenmez kalem cızırtısı: "Amca — 2 çay, 1 tost, zar farkı: 3".
3. Koşu biter. Sonuç ekranının altında Veresiye Defteri: toplam borç "47 çay".
4. Borç 50'yi geçince ekranın kenarına sarı yapışkan not: "Borcu olan zar atmasın. — Yönetim".
5. 100'ü geçince not büyür: "Amca, defter bitti. İkinci defter aldık. Masrafı sana yazdık."
6. Oyuncu "Borcu Kapat" düğmesine basarsa (gerçek para) kahveci defteri yırtar, mühür yerine bardağı kâğıda bastırır; çay halkası damga olur. Yazı: "Ödendi. Kimin ödediği soruldu, söylenmedi."
7. Ertesi koşuda Amca ilk zara dokunur; defter yeniden açılır: "Amca — 1 çay." Döngü yeniden başlar.

**Kaynak / gider akışı:**

| Kaynak | Havuz | Gider | Kıtlık |
|---|---|---|---|
| Her zar teması: +1–6 **Borç** (zarın küçük yüzü kadar) | Veresiye Defteri | Oyun içi ödeme: her 100 puan = 1 çay borç silinir ("Amca bulaşık yıkadı") | Borç biraz daha hızlı büyür; bilinçli |
| Kuleler daraldıysa (kötü zar) +2 ek borç ("bahsi kaybettin") | Defter | — | — |
| Haftada bir "Kahveci Amca'ya bir tane ısmarladı" −10 borç | Defter | — | Yakalama mekanizması (negatif geri besleme) |

- Borç **hiçbir zaman** oynanışı etkilemez; yalnız notlar, kahvecinin bakışı ve sonuç ekranındaki satırlar değişir. 500 çayı geçerse "Haciz" bölümü: Amca'nın kasketine "HACİZLİ" etiketi yapışır (kozmetik, 3 koşu), kahveci tavlayı masadan kaldırır görseli.
- Oyun içi kazanılabilir: skor oynayarak borç düşer, yani ödemeyen oyuncu da defteri sıfırlayabilir. Gerçek para yalnız kısayol değil, **tören**dir.

**Gerçek parayla ne satılır:**
- Mevcut "Amcaya çay ısmarla" bahşişleri (29,99 / 79,99 / 199,99 TL) bu deftere bağlanır: küçük = "Borcun bir kısmını öde", orta = "Tamamını öde", büyük = "Kahvecinin defterini satın al". Her ödeme arşive kalıcı bir **Ödeme Makbuzu** ekler (tarih, tutar çay cinsinden, çay halkası damgası, kahvecinin bir cümlesi).
- Büyük bahşişte kahveci ekranın önüne gelip ağır bir cümle kurar: "Bu defteri otuz yıldır tutarım. İlk kez biri kapattı. Kapatma, Amca yine açacak." — ve açar.
- Kalıcı kozmetik (39,99 TL): "Kendi Zarın" — zarın görünümü (kemik, sedef desenli, yarısı yenmiş). Olasılıklar aynı; ekranda "Görünüş değişir, şans değişmez" yazar.

**Neden güler / paylaşır / tekrar öder:** Kurmaca bir adamın kahvehane borcunu gerçek parayla ödemek kendi başına absürt; makbuzlar ekran görüntüsü malzemesi. Borç **her zaman yeniden** açılır (Amca kumarbaz), bu da tekrar ödemenin hikâye gerekçesi; zorlama değil, oyuncu borcu oynayarak da kapatabilir.

**Apple riski:** Orta. Zar kumar çağrışımı: gerçek para zarla **hiç** etkileşmemeli, borç oyun içi parayla da silinebilmeli, parayla şans satılmamalı. Bahşiş tüketilebilir IAP olarak açık. "Kumar" kelimesi metinde geçmemeli; yaş beyanı zaten kaba mizah düzeyinde.
**Yapım maliyeti:** Görsel düşük–orta (defter sayfası, yapışkan notlar, kahveci yarım boy figür). Ses düşük (kalem cızırtısı, kâğıt yırtma, bardak tıkırtısı). Kod düşük: mevcut bahşiş akışına defter + makbuz arşivi.
**Sunucusuz teyit:** Defter yerel sayaç, makbuzlar yerel kayıt, notlar paket metni. Sunucu yok.

---

## Fikir 3 — Dedikodu Zinciri ve Tekzip Ofisi

**Kanca:** Her düşüşü pencerede bir teyze görür ve dedikodu her koşuda bir tık büyür; gerçek parayla gazete ilanı vererek **resmî tekzip** yayımlarsın — tekzip dedikoduyu daha da büyütür.

**AN:**
1. Amca düşer; arka plandaki pencerede perde aralanır, bir teyze görür, perde kapanır (çıt sesi).
2. Sonuç ekranında mahalle ilan panosu: "Duyduk ki: Amca çatıdan düştü."
3. Sonraki düşüşte aynı satırın üstü çizilir, yenisi yazılır: "Duyduk ki: Amca çatıdan uçmaya çalıştı."
4. Üçüncüde: "Duyduk ki: Amca uçtu, belediye izin vermedi."
5. Beşincide: "Duyduk ki: Amca'nın kanatları vardı, karısı sattı."
6. Panoda "Tekzip Ver" düğmesi. Basılınca eski bir gazete sayfası tam ekran gelir: "TEKZİPTİR — Sayın Amca düşmemiş, kontrollü iniş yapmıştır. Kanatları da yoktur, olsaydı satmazdı."
7. Bir sonraki koşuda pano: "Duyduk ki: Amca gazeteye ilan verecek kadar çok düşüyor."

**Kaynak / gider akışı:**

| Kaynak | Havuz | Gider | Kıtlık |
|---|---|---|---|
| Her düşüş: +1 **Dedikodu** basamağı (zincir 1→12, tohumlu) | Dedikodu zinciri | Oyun içi tekzip: 20 **İtibar** ile zinciri 3 basamak geriye al | Orta |
| Her başarılı iniş serisi (10'luk): +1 **İtibar** | İtibar | Tekzip, "Muhtara şikâyet" (zinciri başka konuya saptırır) | Orta |
| Rekor kırma: +5 İtibar, pano: "Duyduk ki: Amca rekor kırdı. İnanmıyoruz." | İtibar | — | — |

- Zincir 12. basamağa ulaşınca "Efsane" olur ve arşive girer (kalıcı); zincir yeni bir konuyla baştan başlar. Kaybetmek doğrudan içerik üretir: ne kadar düşersen o kadar dedikodu açılır.
- Negatif geri besleme: uzun süre düşmeyen oyuncuda pano "Duyduk ki: Amca artık düşmüyor, bir şey saklıyor." — iyi oynamak da dedikodu üretir, kimse dışarıda kalmaz.

**Gerçek parayla ne satılır:**
- **Tekzip ilanı** (tüketilebilir tören, 19,99 TL): o anki dedikoduya özel tam sayfa gazete tekzibi üretir ve arşive kalıcı belge olarak koyar; ilan zinciri **ilerletir** (tekzip dedikoduyu büyütür) — oyuncu bunu satın almadan önce açıkça okur: "Uyarı: Tekzipler genelde işe yaramaz."
- **Basın danışmanı** (kalıcı, 59,99 TL): tekziplerin dilini değiştirir — avukat dili, yönetim kurulu açıklaması dili, futbol kulübü açıklaması dili (marka/kulüp adı yok). Yeni dedikodu zinciri temaları (kış, gece, sis) ile tekrar alma sebebi içerik.

**Neden güler / paylaşır / tekrar öder:** Dedikodu zinciri her oyuncuda farklı dallanır (tohum), ekran görüntüsü "benim Amca'm hakkında ne diyorlar" yarışına döner. Para vermek dedikoduyu büyüttüğü için ödemek şakanın parçası.

**Apple riski:** Orta-düşük. Tüketilebilir IAP ama bıraktığı belge kalıcı; "gazete" gerçek yayın adı taşımamalı. Teyze dili hakaret/cinsellik içermemeli; metin denetimi gerekir.
**Yapım maliyeti:** Görsel düşük (pano, gazete şablonu, perde animasyonu). Ses düşük. Kod orta (zincir durum makinesi, tohumlu dallanma). Metin yükü yüksek (her tema 12 basamak × 2–3 dal).
**Sunucusuz teyit:** Zincirler pakette, durum yerel. Sunucu yok.

---

## Fikir 4 — Gaz Sayacı ve Apartman Faturası

**Kanca:** Amca'nın her gazı apartmanın ortak sayacına yazılır; ay sonunda yönetimden gelen fatura oyunun asıl skor tablosudur — ve gerçek parayla **daha pahalı bir tarifeye geçebilirsin**.

**AN:**
1. Amca zıplar, gaz çıkarır; ekranın köşesindeki eski mekanik sayaç bir hane döner (tık).
2. 30 zıplamada sayaç ısınır, buhar çıkarır.
3. Her 7. koşunun sonunda kapı zili; kapının altından zarf kayar: "APARTMAN YÖNETİMİ — Ortak Alan Gaz Bedeli".
4. Fatura açılır: "Tüketim: 412 m³. Geçen ay: 380 m³. Bina ortalaması: 3 m³. Açıklama bekleniyor."
5. Fatura İtibar ile ödenir; ödenemezse kapıya kırmızı not: "Borcunuzdan dolayı asansörü kullanamazsınız." — Amca'nın sonraki koşu girişi merdivenden yorgun çıkarak başlar (yalnız giriş animasyonu, oynanış aynı).
6. Kesintisiz 3 fatura ödenirse yönetici kapıya gelir, ciddi yüzle: "Sizi yönetim kuruluna aday gösterdik. Kimse istemedi."

**Kaynak / gider akışı:**

| Kaynak | Havuz | Gider | Kıtlık |
|---|---|---|---|
| Her zıplama +1 m³ **Gaz** | Gaz sayacı | 7 koşuda bir fatura (m³ × birim fiyat → İtibar) | Sert-adil: fatura, kazanılan İtibar'ın ~%60'ı |
| İnişler (temiz iniş +1, mükemmel +2) → **İtibar** | İtibar | Fatura, "Kapıcıya bahşiş" (kapıcı gecikmeyi örtbas eder) | — |
| Düşüş → +1 **Terlik** (ekrana çarpan terlik toplanır) | Terlik | 10 terlik = yönetim toplantısına at (bir faturayı tartışmaya açar, %50 indirim) | Kaybetmek gider karşılar |

- Önemli: çok zıplayan (iyi oynayan) daha çok gaz yazar → daha büyük fatura; ama daha çok İtibar da kazanır. Düşen oyuncu terlikle faturayı tartışmaya açar. Böylece hem iyi hem kötü oyuncunun ödeme yolu var; kimse ölüm sarmalına girmez (borç tavanı 3 fatura, sonra "yönetim vazgeçti" sıfırlaması).

**Gerçek parayla ne satılır:**
- **Gaz tarifeleri** (kalıcı, 39,99–89,99 TL): *Konut* (bedava) · *Ticarethane* · *Sanayi Tipi* · *Organize Sanayi*. Her tarife gaz sesini ve izini değiştirir (fagot, tuba, gemi düdüğü, fabrika sireni) **ve fatura metnini büyütür** ("Sanayi abonesi olarak bina sakinleri adına teşekkür ederiz, kimse teşekkür etmedi"). Gerçek parayla **daha pahalı fatura almak** şakadır; tarife oyun içi birim fiyatı değiştirmez (yalnız metindeki rakamlar büyür, ekonomi aynı) — bunu satın alma ekranı açıkça söyler.
- Mevsim tarifeleri: "Kış Tarifesi — bıyık donar, gaz buz kristali çıkarır." Yeni mevsim/bölüm → yeni tarife; tekrar alma sebebi yeni ses ve görsel.

**Neden güler / paylaşır / tekrar öder:** Oyunun en bilinen özelliği (gaz) doğrudan ekonomiye dönüşür; fatura her ay paylaşılabilir bir "skor kâğıdı". Gerçek para verip daha büyük fatura almak kuru bir yetişkin şakası. Ses paketi alıcıları zaten zıplama başına ses duyacağı için değerini her saniye hisseder.

**Apple riski:** Düşük. Kalıcı kozmetik IAP. Kaba mizah beyanı zaten planlı. Fatura görseli gerçek kurum logosu taşımamalı.
**Yapım maliyeti:** Görsel düşük (sayaç, zarf, fatura, kapı notu). Ses orta (her tarife ~6 gaz varyasyonu). Kod düşük-orta (sayaç, fatura döngüsü, tarife değiştirici).
**Sunucusuz teyit:** Sayaç ve faturalar yerel; tarife StoreKit kalıcı alım. Sunucu yok.

---

## Karşılaştırma (kısa)

| | Kaybetmek komik mi | Para ödemek komik mi | Gerçek para ne alır | Pay-to-win riski | Yapım |
|---|---|---|---|---|---|
| 1. Reddedilen Hasar Dosyası | Çok — her düşüş yeni ret | Çok — para verip daha görkemli reddedilmek | Kalıcı poliçe kademeleri + ek maddeler | Yok | Düşük kod, yüksek metin |
| 2. Veresiye Defteri | Orta | Çok — kurmaca kumar borcunu ödemek | Mevcut bahşiş → makbuz; zar görünümü | Düşük (zar çağrışımı izlenmeli) | Düşük |
| 3. Dedikodu Zinciri | Çok — düşüş içerik üretir | Orta-çok — tekzip dedikoduyu büyütür | Tekzip töreni + basın dili paketleri | Yok | Orta, yüksek metin |
| 4. Gaz Faturası | Orta | Çok — daha pahalı faturaya para vermek | Kalıcı gaz ses/iz tarifeleri | Yok | Düşük-orta |

## Tek favori: **Fikir 1 — Reddedilen Hasar Dosyası**

Neden: Kaybetme anını (terlik + cam çatlağı, oyunun en çok görülen anı) doğrudan gelir anına çeviren tek fikir; her düşüş yeni bir alıntılanabilir ret üretir, yani kayıp hem eğlence hem paylaşım malzemesi. Satın almanın şakası tek cümleyle anlatılıyor ("para verip daha iyi reddediliyorsun"), oyuncu tam olarak neyi aldığını bilir; oynanışa dokunmaz, şans yok, kalıcı IAP — Apple ve güven riski en düşük. Bürokratik, kuru, ciddi yüzlü yetişkin mizahı sonuç ekranı tonuyla ("emeklilik olarak duyurdun") birebir örtüşür. Gaz sayacı (Fikir 4) ve dedikodu panosu (Fikir 3) ileride bu dosyanın içine "ek madde" olarak bağlanabilir.
