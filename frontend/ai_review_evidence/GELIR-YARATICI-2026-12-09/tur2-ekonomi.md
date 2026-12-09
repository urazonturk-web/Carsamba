# Tur 2 — Ekonomi ve ritim editörü (2026-12-09)

Yöntem: gd-economy-balance (kaynak · havuz · gider · kıtlık tablosu, baskın strateji, kaybetme sarmalı, şişme denetimi). Kod değiştirilmedi.
Okunanlar: BRIF.md, TUR2-GOREV.md, tur1-arastirma.md, tur1-dunya.md, tur1-ekonomi.md (benim), tur1-ses.md, tur1-sosyal.md, tur1-codex.md.

**Sayılar hakkında:** Oyuncu sayısı, dönüşüm oranı ve fiyatlar koddan ya da mağaza verisinden alınmadı; hepsi **[T] tahmin**. Gelir hesapları aynı varsayımla yapıldı ki fikirler birbiriyle karşılaştırılabilsin:
- Haftalık aktif oyuncu (HAO): **20.000** [T].
- Apple payı sonrası net: fiyatın **%85'i** (Küçük İşletme Programı varsayımı) [T].
- Bir şey satın alan oyuncu oranı: oyun içi "an" ürünleri için haftada **%1–3** [T]. Gerçek sayı ilk denemeden sonra yeniden hesaplanmalı (economy_sim.py, gerçek kule/düşüş dağılımıyla).

---

## A) Başkalarının en güçlü 3 fikri ve eklemem

### A1. Askıda Çay (Sosyal) — "Ocaktan bir çay" ile kuyruğu doldur, alıcıyı ilk günden yaşat
Bu fikrin ekonomik zayıf noktası iki uçlu kuyruk: az satış olursa çatılarda hiç çay olmaz ve alıcı tarafı hiç yaşanmaz; çok satış olursa "çayın içildi" bildirimi günlerce gelmez ve veren hayal kırıklığına uğrar. Ekleme: oyun her gün az sayıda (ör. günde 50) çayı **açıkça "Ocaktan" etiketiyle** kendisi askıya koysun. Böylece her yeni oyuncu ilk haftasında en az bir kez çay bulur (Twitch verisi: hediye alan, sonra ~2,7 kat daha çok hediye ediyor, tur1-arastirma §1.5), oyuncu bırakan çayları ise kuyrukta **önce** dağıtılır, yani bekleme süresi kısalır. Araştırmanın "Çay Ocağı Defteri"nden **semt seçimi** alınsın, sosyal editörün **hava seçimi** kesilsin: hava seçimi kuyruğu dört parçaya böler ve lodos çayı aylarca bekleyebilir; semt seçimi ise oyuncuyu o semte kadar gitmeye çağırır (beceri ile bağ).

### A2. Gramofoncunun Plakları (Ses) — ilk sürümde "boş plak / beste"yi kes, ezgi uzunluğunu kademeli yap
Fikrin gücü, satılan şeyin bir **hedef** olması; ama ezgi uzunluğu tek koşuda çok uzunsa (40+ tam isabet) oyuncuların çoğu hiçbir plağı bitiremez ve satın alma pişmanlığa döner. Ekleme: plakları 8 / 16 / 24 / 32 notalık dört kademede sat, ilk ücretsiz plak 8 nota olsun; "en uzak nota" kaydı plak etiketinde kalsın (ilerleme koşular arasında birikmesin, yoksa beceri hedefi ölür). Kesinti: "boş plak / beste" ve sesli paylaşım dosyası ilk sürümden çıksın (en pahalı kalem, yerel modül); onun yerine hayalet yarışta rakibin plağının çalması eklensin, çünkü araştırma §3'e göre en çok satan ses **başkasının duyduğu** sestir. Tam isabet merdiveninin 5'te durmaması "onay ister".

### A3. Bir Pencere Sana Seslensin (Codex) — pencereyi rekorun bir kule ötesine koy, kılıkları ikinci ürün yap
Fikir cihazda kaldığı için moderasyon ve sunucu yükü yok, bu tek kişinin yapabileceği en güvenli sosyal ses fikri. Ekleme: pencere sabit Harem'de değil, **oyuncunun rekorunun bir kule ötesinde** açılsın; yani annenin "Bekir, aşağı in!" sesi ancak rekoru geçince duyulur ve ses bir ödül değil bir **sebep** olur. İkinci ürün olarak ses editörünün "Balkondan Seslenen"indeki kılıklar (teyze, vapur kaptanı, gece bekçisi tınısı) pencereye eklensin; ilk pencere 1,99 $ kalıcı, her kılık 0,99 $ [T]. Böylece tek seferlik ürün tekrar eden bir küçük gelir hattına döner.

---

## B) İki yeni melez fikir

### Melez 1 — Sefer Plağı
**Kaynaklar:** Vapur Seferi (Sosyal) + Gramofoncunun Plakları (Ses) + Günün Kaseti (Dünya) + Amca'nın Kaseti (Ekonomi, plakçı adımı).
**Özü:** Her hafta bir vapur seferi var ve her seferin bir **ezgisi** var. Dünyanın her yerindeki oyuncuların tam isabetleri vapuru iter ve ezgiyi nota nota birlikte çalar. Bilet alan oyuncu o seferin yolcusudur: koşularında kendi tam isabetleri de o ezgiyi çalar, sefer bitince kendi koşularından basılmış tek kopya bir plak alır.

#### An (saniye saniye)
1. Pazartesi sabahı menüde Harem iskelesinde bir vapur bekliyor; gişenin camında tabela: "Bu haftanın seferi: Harem → Ortaköy. Ezgi: 'Kalkış Havası' (32 nota)."
2. Gişedeki memur bilet zımbasını kaldırır, beklemez; oyuncu bilet almadan da koşuya başlayabilir.
3. Koşuda her tam isabet, vapurun dumanına küçük bir nota olarak yükselir ve menüdeki ortak sayaca eklenir: "Bu hafta 412.880 tam isabet."
4. Oyuncu gişeye döner ve bileti alır (Apple onayı); memur zımbayı "çıt" diye vurur, bilet ikiye ayrılır, yarısı Amca'nın ceket cebine girer.
5. Aynı saniyede Amca kasketini düzeltip güvertedeki banka oturur; kedi ayaklarının dibine kıvrılır. Bu satın alma anıdır, ekran değil.
6. Bundan sonraki koşularda oyuncunun tam isabetleri, sabit merdiven notası yerine seferin ezgisinin sıradaki notasını çalar (gramofon fikrindeki gibi, normal inişte iğne "takılır", düşüşte "zırrrt").
7. Gerçek İstanbul'da o gün sis varsa ezgi bir tık boğuk çalar; kar varsa güverte beyazlar. Bilet aynı, hafta her gün başka.
8. Ortak sayaç hedefe yaklaşınca menüde vapur Boğaz'da ilerler; son gün "Ortaköy'e 20 dakika" yazar (yoklama ile, bildirim baskısı yok).
9. Varış anında oyunu açık olan herkesin ekranında vapur üç kez öter ve ezgi baştan sona, o hafta çalınan notalardan derlenmiş hâliyle bir kez çalar.
10. Biletli oyuncu iskeleye inince Tünel'deki plakçı (Amca'nın eski komşusu) ona bir plak uzatır: etiketinde sefer numarası, haftanın gerçek havası, oyuncunun o hafta ezgide **en uzağa** gittiği nota ("32 notanın 27'si").
11. Bu plak kalıcıdır: menü müziği olarak takılabilir ve hayalet yarışta rakip, oyuncunun hayaletini geçerken bu ezgiyi duyar.
12. Biletsiz oyuncu iskelede el sallar; o seferin ezgisini dört hafta sonra ücretsiz "arşiv" olarak dinler, ama numaralı plağı ve kartpostalı hiç almaz.

#### Para nerede, nasıl el değiştirir
- **Ürün 1:** Sefer bileti, haftalık tüketilebilir IAP, **0,99 $** [T]. Ne verdiği satın almadan önce açıkça yazılır: o haftanın ezgisi koşularda, numaralı plak, sefer kartpostalı.
- **Ürün 2:** "Sezon kartı" (4 sefer), **2,99 $** [T]; dört bileti önceden alır, abonelik değildir.
- **Ürün 3 (sonra):** Kaçırılan seferin plak etiketi satılmaz. Numaralı plak yalnız yolcuya; kıtlık sahte değil, tarihe bağlı.

#### Kaynak / gider akışı
| Kaynak | Havuz | Gider (sink) | Kıtlık türü |
|---|---|---|---|
| Her oyuncunun tam isabeti (bedava ve biletli) | Ortak sefer sayacı (sunucu) | Varışta sıfırlanır, yeni sefer başlar | Zaman (bir hafta) + topluluk beceri toplamı |
| Biletli oyuncunun kendi tam isabet serisi | Kişisel "en uzak nota" (o sefer içinde) | Sefer bitince plak etiketine donar | Beceri (tek koşuda kaç nota) |
| Gerçek para (bilet) | Yolcu listesi | Sefer bitince plak + kartpostala dönüşür | Haftada bir; aynı sefere ikinci bilet satılmaz |
| Sefer arşivi | Ücretsiz ezgi arşivi (4 hafta gecikmeli) | Yok | Yok (kalıcı) |

Dengeleme denetimi:
- **Baskın strateji:** Bilet zıplamayı kolaylaştırmaz, ezgi yalnız sestir. Biletsiz oyuncunun da tam isabeti sayılır, yani topluluk hedefi ödeme duvarı değildir.
- **Şişme:** Her sefer kapanır, birikim yok. Plak rafı sonsuz büyür ama bu bir koleksiyon, para birimi değil.
- **Kaybetme sarmalı:** Yok. Kötü bir hafta "en uzak nota"yı düşük bırakır ama plak yine gelir.
- **Sahte aciliyet:** "Son bilet" baskısı yok; bilet seferin son dakikasına kadar aynı fiyatla açık.
- **Sayaç hedefi:** Hedef, HAO'nun haftalık tam isabet toplamının ~%80'i olarak ayarlanmalı ki her hafta varış olsun [T]; varış olmayan hafta güveni kırar. Sunucu, kullanıcı sayısına göre hedefi kendisi ölçeklemeli.

#### Gelir potansiyeli [T]
- 20.000 HAO × %3 haftalık bilet × 0,99 $ × 0,85 ≈ **505 $/hafta ≈ 2.150 $/ay**.
- Aynı varsayımla %1,5 olursa ≈ 1.070 $/ay. Sezon kartı alanlar ayrı sayılmadı (aynı geliri öne çeker, artırmaz).
- Gücü, **tekrarlayan** olmasında: bir kez satılıp biten kozmetik değil, her hafta yeni bir ezgi ve yeni bir tarih. Gelirin tavanı yeni ezgi üretme hızına bağlı (haftada 1 kısa anonim halk ezgisi ya da kendi bestemiz).

#### Oyuncu neden geri gelir
Her hafta yeni bir ezgi var ve vapurun nerede olduğunu görmek isterler; "27 notada kaldım, 32'yi çalmalıyım" hedefi kendi rekoruyla yarışır. Varış anı canlı bir olaydır: oyunu açık olanlar aynı anda düdüğü duyar.

#### Neden paylaşır
"Vapur yanaşıyor, aç oyunu" mesajı gerçek bir canlı olay çağrısıdır. Numaralı plak etiketi ("12. sefer · karlı hafta · 32'nin 32'si") övünülecek bir nesnedir. Rakip, hayalet yarışta seni geçerken senin plağını duyar.

#### Kazanma / kaybetme nerede
- **Kazanma:** Tam isabet = ezginin sıradaki notası; tek koşuda en uzağa gitmek plak etiketine yazılır.
- **Kaybetme:** Normal iniş iğneyi takar (komik, ceza değil), düşüş ezgiyi yarıda keser; o koşudaki seri biter, ortak sayaca verilen notalar ise kalır. Kayıp kişisel, katkı kalıcı.

#### Apple kural riski
- **3.1.1:** Tüketilebilir IAP, ne alındığı satın almadan önce açık; rastgelelik yok, olasılık tablosu gerekmez.
- **3.1.1 (para birimi süre sonu):** Bilet bir para birimi değil, belli bir seferin hakkıdır; yine de sezon kartıyla alınıp kullanılmamış bilet **sonraki sefere devreder**, süresi dolmaz.
- **5.3:** Çekiliş ya da yarışma değil; ödül yok, yalnız yolculuk.
- Telif: yalnız kamu malı anonim halk ezgisi ya da kendi bestemiz, dinî ezgi yok.

#### Yapım maliyeti ve sunucu
- Sunucu **gerekir ama küçük:** küresel sayaç (istemci koşu sonunda tek seferde tam isabet sayısını yollar), sefer durumu, yolcu listesi. CloudKit herkese açık veritabanı ya da tek sunucusuz işlev yeter; menüde düzenli yoklama, sürekli bağlantı yok. Hileli sayıya karşı koşu başına üst sınır (bir koşunun fiziksel olarak ulaşabileceği tam isabet sayısı).
- Kod: ezgi motoru (gramofon fikriyle ortak, 2–3 gün) + sayaç ve sefer durumu (3–4 gün) + IAP ve plak rafı (2 gün). Toplam ≈ **8–10 gün** [T].
- Çizim: vapur ve iskele (semt duraklarıyla ortak), güverte, plak etiket şablonu. Mevsim kuralı gereği vapur/iskele arka planı kar, kış, sonbahar, yağmur sürümleriyle gelmeli.
- Ses: haftada bir ezgi tablosu (nota dizisi + tek tını; birkaç KB).
- **Onay ister:** tam isabet sesinin ezgi notasıyla değişmesi (sfx merdiveni davranışı).

#### İlk küçük deneme
Sunucusuz, tek sefer: sayaç yalnız oyuncunun kendi tam isabetlerini sayar (topluluk yok), ezgi 16 nota, bilet IAP'si yerine ücretsiz "deneme bileti". Ölçülecek iki şey: oyuncular bilet varken daha uzun koşuyor mu, ve kaç kişi ezgiyi sonuna kadar çalabiliyor (16 notayı tek koşuda bitirme oranı %20–40 arasında değilse uzunluk yeniden ayarlanır) [T].

---

### Melez 2 — Bulutun Postası
**Kaynaklar:** Bulut'un Aldıkları (Dünya) + Yağmur Görmüş Kasket (Araştırma) + Askıda Çay (Sosyal) + Kayıp Eşya Defteri (Ekonomi).
**Özü:** Yağmurlu bulut kuleleri Amca'dan bir şey alır, ama **parayla alınmış eşyayı asla almaz**. Parayla alınan şey, oyuncunun bilerek buluta **verdiği** bir koli olur: içinde Amca'nın tamir dükkânından çıkmış bir eşya vardır, o eşya bir yabancının çatısında bulunur, bir gün onu taşıyan oyuncuyla yağmurda gezer, sonra üstünde o şehrin yamasıyla sahibine döner. Kaybetmek ücretsiz döngüde, vermek ücretli döngüde.

#### An (saniye saniye)
1. Gerçek İstanbul'da yağmur yağıyor. Oyuncu 23. kulede kara bulutun altına iner; rüzgâr Amca'nın **ücretsiz kazanılmış** mendilini (bir kartpostal ödülü) cebinden çeker.
2. Amca mendilin arkasından bakar, eliyle cebini yoklar; köşede tek satır belirir: "Mendil bulutta. Rüzgâr bugün güneybatıdan."
3. Oyuncu 27.'de düşer; terlik camı çatlatır, çatlağın ardından mendilin Salacak tarafına süzüldüğü görülür. Para, puan, can gitmedi.
4. Ertesi koşuda Salacak durağında bir çamaşır ipinde o mendil mandallı durur; o çatıya inen oyuncu mendili kapar ve defterdeki satır yeşil kalemle kapanır. (Ücretsiz döngü burada biter.)
5. Koşu sonrası Amca'nın kapalı tamir dükkânının kepengi yarım kalkar; tezgâhta kâğıda sarılmış bir koli ve bir etiket: "Buluta ver."
6. Oyuncu koliyi açar: içinde yeniden dikilmiş bir el örgüsü atkı. Amca atkıyı kokluyor, katlıyor, kolinin üstüne oyuncunun semtini yazıyor ("Kadıköy'den").
7. Satın alma onaylanınca Amca koliyi çatıya çıkarır, ilk bulutun altına tutar; bulut koliyi bir solukta alır ve rüzgâr yönünde götürür. Satın alma anı budur.
8. İki gün sonra Lizbon'da bir oyuncu yağmurlu bir kulede iki çatı arasındaki ipte o atkıyı görür; o çatıya inerse atkı **o koşu boyunca** onun Amca'sının boynuna dolanır, rüzgârda uçuşur, etiketinde "Kadıköy'den" yazar.
9. O koşu bitince atkı "Kayıp eşya iade edildi" kartpostalıyla yola çıkar; bulana kalıcı bir eşya kalmaz, yalnız albüm sayfası ("Ödünç atkılar") kalır.
10. Sahibine bildirim gider: "Atkın Lizbon'da bir Amca'yı 31 kule ısıttı. Geri yolda."
11. Sahibi oyunu açınca mahalle postacısı kapıyı çalar; atkı döner ve üstünde artık küçük bir yama vardır: "Lizbon · yağmur · 31".
12. Atkı oyuncunun kalıcı eşyası olur; isterse takar, isterse bir kez daha buluta verir ve yeni bir yama toplatır (ikinci verme ücretsiz).

#### Para nerede, nasıl el değiştirir
- **Ürün 1:** "Buluta ver" kolisi: kalıcı (non-consumable) eşya + ilk yolculuk, **1,99 $** [T]. Eşyalar: atkı, kasket, şemsiye, cep saati, yün çorap (5–8 eşya). Satın alınan eşya hiçbir zaman kaybolmaz; ya oyuncuda ya yolda, en geç 3 günde döner.
- **Ürün 2:** "Mahalle kolisi" (3 eşya), **4,99 $** [T].
- Yeniden yolculuk **ücretsiz** (haftada 1). Para eşyanın kendisine ve ilk yolculuğun hikâyesine verilir, geri dönüşe değil. "Paran ver, eşyan hızlı dönsün" ürünü **yok** (güven kuralı: kayıp parayla fidyeye çevrilmez).

#### Kaynak / gider akışı
| Kaynak | Havuz | Gider (sink) | Kıtlık türü |
|---|---|---|---|
| Bulut kulesi (koşu başına 0–1 ücretsiz eşya kaybı, yalnız ücretsiz eşyalar) | Kayıp Eşya Defteri (en çok 6 satır) | Semt durağında geri alma | Mesafe (o semte ulaşmak) |
| Başka oyuncuların kolileri | Yağmurlu kulelerdeki çamaşır ipi havuzu (sunucu kuyruğu) | Bulan oyuncunun koşusu bitince iade | Gerçek hava (yağmur/lodos günü daha çok ip) |
| Gerçek para (koli) | Oyuncunun eşya rafı + yolda olan eşya | Yok (kalıcı); yolculuk en geç 3 günde kapanır | İçerik sayısı (5–8 eşya) |
| Her yolculuk | Eşyanın yama listesi (en çok 12 yama) | Yok (kalıcı künye) | Gerçek hava + başka oyuncu |

Dengeleme denetimi:
- **Baskın strateji:** Bulunan atkı yalnız görseldir, zıplamaya dokunmaz. Çamaşır ipi yeni bir çatı tipi değildir; iniş mevcut çatıda olur.
- **Kaybetme sarmalı:** Yok. Ücretsiz eşya kaybı bir sonraki koşuya hedef üretir (negatif geri besleme), parayla alınmış eşya hiç kaybolmaz.
- **Kuyruk dengesi:** Az koli varsa ipler boş kalır. Çözüm: ipte ayrıca oyunun kendi "Ocaktan" etiketli ücretsiz eşyaları (mendil, çorap) asılır; oyuncu kolileri sırada önce gelir. Çok koli varsa yolculuk 3 gün sınırında postacıyla döner, yamasız ama "Boğaz'ı gördü" damgalı; asla sonsuza kadar kaybolmaz.
- **Şişme:** Yama listesi 12'de dolar; dolu eşya "dünyayı dolaşmış" rozeti alır ve artık buluta verilmez, yeni eşya ister. Bu, uzun vadeli tek doğal yeniden satın alma noktası.

#### Gelir potansiyeli [T]
- 20.000 HAO; ilk ay alıcıların %2'si bir koli alır: 400 × 1,99 $ × 0,85 ≈ **677 $** + %0,5 mahalle kolisi: 100 × 4,99 $ × 0,85 ≈ **424 $** → ilk ay ≈ **1.100 $**.
- Sonraki aylarda kalıcı ürün olduğu için düşer (≈ %0,5–1 yeni alıcı/ay ≈ 200–400 $/ay); yeni eşya ve mevsim eşyası (kar için yün eldiven) eklendikçe tekrar yükselir. Sefer Plağı'ndan daha az tekrarlayan, ama oyuncu güveni ve paylaşım değeri yüksek.

#### Oyuncu neden geri gelir
Defterde açık kayıp satırı ("Mendil Salacak'ta"), yolda olan atkının bildirimi, ve yağmurlu gerçek gün: "bugün iplerde koli olur." Yağmurlu kule artık hem korku hem fırsattır.

#### Neden paylaşır
Yamalı atkı tek başına bir hikâye görselidir ("Atkım Lizbon'a gitti, 31 kule ısıttı"). Bulan taraf: "Birinin Kadıköy'den atkısı boynumdaydı." Eşya künye kartı paylaşım nesnesidir.

#### Kazanma / kaybetme nerede
- **Kaybetme:** Bulutta ücretsiz eşya kaybedilir; düşüş onu şehre dağıtır (silinmez).
- **Kazanma:** Semt durağına ulaşınca geri alınır; başkasının kolisini bulmak bir koşuluk eşya ve albüm sayfası verir; kendi eşyan yama toplar.
- Kullanıcının "bulutta bir şey kazanmalı ya da kaybetmeli" tohumuna en doğrudan cevap.

#### Apple kural riski
- **3.1.1:** Kalıcı IAP; eşya hiç kaybolmaz ve geri yüklenebilir. Parayla alınmış eşyanın kalıcı kaybı yasak sayılabilecek bir alan olduğu için tasarımda **yok**.
- **3.1.1 (hediye):** Bulan oyuncuya kalıcı bir ürün geçmez; yalnız bir koşuluk görsel ve albüm sayfası. Takas yok.
- **3.1.1 (şans):** Eşyanın kime gideceği rastgele, ama ödeyene rastgele ödül verilmez; ne aldığı açık. Olasılık tablosu gerekmez.
- **1.2 (kullanıcı içeriği):** Serbest metin yok; yalnız semt/şehir adı, oyuncu kapatabilir ("isimsiz ver").
- **5.1.1 (gizlilik):** Şehir bilgisi yalnız izinle; yoksa "uzak bir şehirden".

#### Yapım maliyeti ve sunucu
- Sunucu **gerekir**: koli kuyruğu (eşya kimliği, sahip kimliği, semt), "ipe as / bulundu / iade" olayları, 3 gün zaman aşımı, bildirim. CloudKit herkese açık veritabanı + push. Canlı yarış altyapısı varsa üstüne eklenir.
- Kod: ücretsiz kayıp döngüsü (defter, bulutta kopma, durakta geri alma) 5–6 gün; koli kuyruğu ve iade 4–6 gün; IAP + yama katmanı 2 gün. Toplam ≈ **11–14 gün** [T]. İki adıma bölünebilir: önce ücretsiz döngü (sunucusuz), sonra koli.
- Çizim: çamaşır ipi + mandal, 5–8 eşya × 4 mevsim (mevsim kuralı), yama şablonu, postacı, dükkân kepengi.
- **Onay ister:** bulutta eşyanın Amca'nın üstünden uçma animasyonu (düşüş/iniş sahnesine görsel ek).

#### İlk küçük deneme
Sunucusuz ve parasız: tek eşya (mendil), yalnız ücretsiz kayıp döngüsü; bulut mendili alır, bir sonraki semt durağında ipte geri bulunur. Ölçülecek şey: mendil kaybolan oyuncu bir sonraki koşuda o semte kadar daha uzun mu oynuyor, ve "kaybettim" anında oyuncu kızıyor mu gülüyor mu (TestFlight yorumları). Bu tutarsa ikinci adımda sahte yolculukla (postacı 1 gün sonra "Lizbon" yamasıyla getirir, gerçek eşleştirme yok) ücretli koli denenir; gerçek oyuncular arası kuyruk en son.

---

## C) Kullanıcıya sunulacak İlk 5

1. **Askıda Çay** (Sosyal; Araştırma'nın Çay Ocağı Defteri ve Dünya'nın Askıda Düdük'üyle birleşik) — Mevcut "Amcaya çay ısmarla" ürününün üstüne kurulduğu için en az işle en İstanbul'a özgü ödeme anını veriyor; dünyada eşi yok ve sunucusu bir kuyruk ile bir bildirimden ibaret.
2. **Sefer Plağı** (Melez 1) — Tek fikirde hem satılan ses hem topluluk hem de haftalık **tekrarlayan** gelir var; avantaj satmadan her hafta yeni bir bilet nedeni üretiyor.
3. **Gramofoncunun Plakları** (Ses) — Sunucusuz, moderasyonsuz, tek kişinin iki haftada yapabileceği en güvenli fikir ve satılan şey bir kozmetik değil, beceriyle çalınan bir hedef.
4. **Bulutun Postası** (Melez 2) — Kullanıcının "bulutta kazan ya da kaybet" tohumuna en doğrudan cevap; parayla alınan eşyayı hiç kaybettirmediği için cesur ama güven kırmıyor, ilk adımı sunucusuz denenebilir.
5. **Bir Pencere Sana Seslensin** (Codex) — Ailenin sesini oyuna koyan, cihazda kalan ve paylaşma isteğini kayıt düğmesinden önce doğuran tek fikir; rekor ötesine konunca bir oyun hedefine de dönüşüyor.

Not: Sefer Plağı ve Gramofoncunun Plakları aynı ezgi motorunu kullanır; önce gramofon (tek kişilik) yapılırsa Sefer Plağı'nın yarısı hazır olur. Askıda Çay ve Bulutun Postası da aynı "kuyruk + Ocaktan dolgu + bildirim" altyapısını paylaşır. Yani ilk 5'in dördü iki ortak altyapıyla yapılabilir.
