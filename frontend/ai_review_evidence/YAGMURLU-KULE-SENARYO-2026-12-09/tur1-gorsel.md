# Tur 1 — Görsel ve oyun hissi editörü (2026-12-09)

Bakılan kareler: `YAGMURLU-KULE-SIS-2026-12-08/oyun-17.jpg` (sis, koyu mor-gri gökyüzü, Amca'nın üstünde yumuşak ışık halkası) ve `oyun-38.jpg` (gri-pembe soluk sonbahar, Galata arkada). İki karede de dünya soluk ve çatılar tek sıcak renk kaynağı (turuncu kiremit). Aşağıdaki üç sahne bu soluk tablonun içine **tek bir yoğun ışık/renk/ses anı** koymaya dayanıyor. Hiçbiri yeni düğme istemiyor; hepsi bas-tut-bırak ile oynanıyor.

---

## Senaryo 1 — Şimşek Kartpostalı

**2. Sahne.**
Ekranın sağından, üstünde kurşuni küçük bir bulut taşıyan dar bir kule girer; bulutun altından yalnız bu kuleye ince, eğik bir yağmur iner ve kiremitlerin üstünde küçük beyaz sıçramalar yapar. Yağmur sesi uzaktan gelen kalın bir gök gürültüsü mırıltısıyla karışır. Amca bu kuleye indiğinde yağmur doğrudan kasketine yağmaya başlar: bıyığının uçları her saniye biraz daha aşağı sarkar, kedi ayaklarının arasına sığınır ve kulaklarını yatırır. Bu sırada bulutun içi iki kez sırayla, gittikçe parlayarak, beyaz-mor yanıp söner (birinci: hafif, ikinci: güçlü); her yanıp sönmeyi alçak bir gümbürtü izler — oyuncu bunun bir geri sayım olduğunu sezer. Üçüncü vuruşta şimşek çakar: ekran 1 kare boyunca saf ışığa döner, ardından **dünya 0,4 saniye donar** ve her şey sepya-beyaz, kenarları tırtıklı bir kartpostala dönüşür. Eğer Amca tam o anda havadaysa, kartta Amca kollarını açmış uçar, bıyığı rüzgârda iki yana açılmış, kedi kuyruğuyla bacağına yapışmış, arkada şimşeğin aydınlattığı Galata ve Kız Kulesi silueti bir anlığına keskin ve tam görünür. Kartın köşesine küçük bir pul ve damga basılır: "Byzantion · 9 Aralık · Kule 23". Kartpostal hafif bir "çıt" fotoğraf makinesi sesiyle ekranın köşesine küçülüp kayar, renkler geri gelir, Amca zıplamasını tamamlar. Amca yerdeyken şimşek çakarsa da kart çıkar ama bu kez Amca'yı sırılsıklam, gözleri kapalı, kedi kucağında gösterir — o da komik ama "uçan" kartı istemek oyuncuyu bekletir.

**3. Oyuncunun kararı/ikilemi.**
Tek dokunuşun zamanlaması ikiye bölünür: *nereye* bırakacağın (normal oyun) ve *ne zaman* bırakacağın (şimşeğe denk getirmek). Oyuncu yağmurun altında bekleyip ikinci yanıp sönmeden sonra şarja başlarsa, uçuşu şimşeğe denk getirebilir; ama beklerken şarj ritmini aceleye getirip ıskalama riski vardır. Hiç beklemeyen oyuncu hiçbir şey kaybetmez, yalnız "ıslak kart"ı görür. İlginç çünkü oyunda ilk kez **güzel bir an için risk almak** seçimi doğar, puan için değil.

**4. Ödül ya da bedel.**
Saf görsel ödül: uçan Amca kartpostalı. Oyun sonu ekranında o koşunun kartı "Bugünün kartı" olarak durur, paylaş menüsüyle telefon galerisine kaydedilebilir (**paylaşım/kayıt akışı onay ister**). Donma yalnız görüntü katmanında olur; fizik saatinin 0,4 sn durması gerekiyorsa **fizik değişikliği, onay ister** (tercihim: fizik akar, yalnız çizim donar ve kart sonradan o kareden kesilir — bkz. Risk). Puan değişmez.

**5. Neden akılda kalır, paylaşılır.**
Oyun oyuncuya kendi uçuşunun, kartpostal üslubunda ve tarihli bir fotoğrafını hediye ediyor; insanlar bunu doğrudan hikâyelerine koyar.

**6. Gereken.**
- Görsel: 6 PNG — bulut (sakin, iç ışığı yanan 2 kare), yağmur damlası/sıçrama sprite'ı, kartpostal çerçevesi (tırtıklı kenar + kağıt dokusu), pul, damga; Amca'nın "ıslak" pozu (sarkık bıyık, kasketten damlayan su) mevcut Amca çiziminin üstüne 1 ek katman.
- Ses: yağmur döngüsü (kuleye yaklaştıkça açılan), 2 artan gümbürtü, şimşek çatlaması, fotoğraf makinesi "çıt", kartın kayma sesi (kağıt hışırtısı).
- Kod: bulut zamanlayıcısı (3 vuruşlu döngü), ekran flaşı + sepya filtre katmanı, görüntü yakalama (mevcut görünümün anlık resmi) ve çerçeveye bindirme, oyun sonunda karta erişim.
- Zorluk: **orta** (görüntü yakalama ve sepya filtre en zahmetli kısım).

**7. Risk.**
- *Haksız düşüş:* donma fiziği durdurursa oyuncunun bırakma hissi bozulur. Çözüm: fizik hiç durmaz; donmuş görünen şey, şimşek anında alınmış resmin 0,4 sn üstte gösterilmesidir; altında oyun akar ve kart kaydığında Amca doğru yerde görünür. Kart küçülürken iniş noktasını kapatmamalı (sol üst köşeye kayar).
- *Okunurluk:* geri sayım yalnız ışıkla değil, sesle de verilmeli; sessizde oynayan için bulutun altına 3 küçük damla simgesi dolar.
- *Işığa duyarlılık:* tam ekran beyaz flaş 1 kare, en çok %85 parlaklık, koşu başına en fazla bir şimşek kulesi; ayarlara "flaşı yumuşat" eklemek ileride düşünülebilir (yeni düğme oyun içinde değil).
- *Performans:* anlık görüntü alma eski iPhone'larda takılma yapabilir; resim, kart animasyonu başlamadan bir kare önce düşük çözünürlükte alınmalı, tam çözünürlüklü sürüm oyun bitince üretilmeli.

---

## Senaryo 2 — Leğen Konseri

**2. Sahne.**
Bulutlu kule göründüğünde çatısında bir dizi kap göze çarpar: solda kocaman bir bakır leğen, ortada isli bir çaydanlık, sağda bir teneke peynir kutusu ve kenarda ters çevrilmiş bir tencere — besbelli damı akan teyze yağmuru toplamak için koymuş. Buluttan düşen damlalar bunlara düzenli bir sırayla vurur: *dınk* (teneke), *tın* (çaydanlık), *bong* (leğen), *tık* (tencere). Bu dört ses oyunun arka plan müziğiyle aynı tempoda, küçük bir pentatonik nakarat çalar; teneke ve leğenin üstünde her vuruşta küçük bir su halkası parlar. Oyuncu kuleye yaklaştıkça yağmur müziği yükselir, öbür sesler hafifçe kısılır. Amca'nın indiği yer hangi kaba yakınsa o kap **kocaman** çalar: kenara inersen tencere "tık" ve Amca'nın kasketine su sıçrar; tam ortaya, leğene inersen derin bir "BONG" yankılanır, leğenden **yavaşlatılmış bir su tacı** fışkırır, her damlada sokak lambalarının turuncu ışığı yanar söner ve damlalar Amca'nın yüzüne geri yağar. Aynı anda alttaki pencereler katlardan aşağı doğru tek tek amber ışıkla yanar ve bir teyze camı açıp dışarı bakar, homurdanır, kapatır. Amca ayaklarını leğenden çıkarırken kedi kenarda patisini silkeler; Amca bıraktığında son bir "dınk" onu uğurlar.

**3. Oyuncunun kararı/ikilemi.**
Kule ritim çalıyor; oyuncu bırakışını **ritme** denk getirmek ister. Ritimde bırakırsan iniş sesi nakaratın eksik notasını tamamlar ve akor kapanır; ritim dışı bırakırsan iniş sesi kakofonik ama komik bir "tangır" olur. Ritmi beklemek, mesafe için doğru şarj süresiyle çatışabilir — iki saati aynı anda tutmak ilginç, çünkü oyuncunun kulağı ile gözü ayrı şeyler söyler.

**4. Ödül ya da bedel.**
Ritimde iniş: arka plan müziği bir sonraki 3 kule boyunca bu nakarattan bir çizgiyi taşır (oyuncu "kendi" melodisini götürür). İsteğe bağlı: ritimde + tam isabet = +1 puan (**puan değişikliği, onay ister**). Bedel yok; ritim dışı iniş yalnız sesçe komik.

**5. Neden akılda kalır, paylaşılır.**
Kulak hatırlar: oyuncular "leğene bong'la indim" anını sesi açık kaydedip gönderir, ve ritimde iniş ilk kez bir müzik aleti çalmış hissi verir.

**6. Gereken.**
- Görsel: 5 PNG — bakır leğen, çaydanlık, teneke, tencere, su tacı sprite şeridi (6–8 kare). Pencerelerin yanan hâli mevcut pencere çiziminin üstüne amber katman (1 PNG).
- Ses: 4 kap notası × 2 (yağmur vuruşu ve Amca vuruşu), tangır, yağmur döngüsü; müzikle aynı tempo ve tonda kaydedilmeli.
- Kod: müzik saatine bağlı vuruş zamanlayıcısı, iniş anının en yakın vuruşa uzaklığı, su tacı ağır çekimi (yalnız parçacık hızı yavaşlar), pencere ışıklarının sıralı yanması.
- Zorluk: **orta** (müzik senkronu ses motorunun zaman bilgisine erişim ister).

**7. Risk.**
- *Haksız düşüş:* kaplar çarpışma kutusuna dahil edilmemeli; Amca leğene "batmaz", yalnız görsel olarak ayakları içinde görünür.
- *Okunurluk:* ritim sessizde kaybolur; damlalar kaba değdiği anda halka parlaması ritmi gözle de gösterir.
- *Ses yorgunluğu:* nakarat en fazla bu kule ve sonraki 3 kule; sonra söner.
- *Performans:* su tacı parçacığı 30'u geçmemeli.

---

## Senaryo 3 — Sıkılan Bulut

(Not: Önceki "pof dağılır + güneş huzmesi" fikrinin yerine geçmiyor; bulutun dağılmasını *bedensel bir komedi ve renk dönüşümü* olarak yeniden kuruyor. Bulut takip etmez, kulede kalır.)

**2. Sahne.**
Kule, tepesine neredeyse değecek kadar alçakta duran tombul, süngerimsi bir bulutla gelir; bulut her damla bıraktığında hafifçe küçülüp şişer, sanki nefes alıyor. Etraf soluk gri-pembe; tek renk kiremit. Amca şarj ederken çömelir ve kasketi buluta değer — bulut gıdıklanmış gibi titrer. Tam ortaya inişte Amca'nın kafası bulutun karnına gömülür ve bulutu **sünger gibi sıkar**: bulut ezilir (ezilme-uzama), içindeki bütün su tek seferde, kalın bir kova dökülmesi gibi Amca'nın tepesinden aşağı boşalır. Bir an sessizlik; Amca'nın bıyığı iki yandan su damlatarak yere kadar sarkar, kedi bir kenardan kafasını çıkarır ve kendini öyle bir silkeler ki etrafa küçük gökkuşağı renkli damlalar saçılır. Sıkılmış bulut beyaz, incecik ve utangaç bir pamuk parçasına dönüp hızla uzaklaşır. Arkasında bıraktığı boşluktan **bir gökkuşağı** bu çatıdan Boğaz'ın karşı yakasına doğru yavaşça çizilir ve gökkuşağı çizildikçe, geçtiği yerdeki şehir soluk sepyadan sıcak renklerine döner: önce kiremitler, sonra Galata'nın konik çatısı, sonra suyun üstündeki vapur. Ses: sıkılma "şlop", kova boşalma, sessizlik, kedi silkelenmesi, sonra gökkuşağı çizilirken yükselen yumuşak bir arp dizisi. Amca hapşırır, bıyığını sıkıp kurutur ve oyuncu basınca bir sonraki kuleye gider.

**3. Oyuncunun kararı/ikilemi.**
Bulutu sıkmak yalnız tam isabetle olur; tam isabet zaten oyunun en zor hedefi. Bu kulede oyuncunun motivasyonu puandan renge kayar: "şehri boyamak" için tam ortaya inmeyi dener. Kenara inen oyuncu bulutu sıkamaz; bulut yalnız kızgınca Amca'ya biraz daha hızlı yağar ve Amca ıslanmış hâlde devam eder.

**4. Ödül ya da bedel.**
Ödül: sonraki 5 kule boyunca dünya tam renkli (mevsim filtresinin üstüne sıcak bir katman), gökkuşağı arka planda yavaşça solar. Bedel (kenara inişte): Amca 3 zıplama boyunca ıslak ve damlayan pozda kalır — yalnız görsel. Puan ve fizik değişmez.

**5. Neden akılda kalır, paylaşılır.**
Soluk bir şehrin tek dokunuşla renge dönmesi ekran kaydında çok net okunur, ve "Amca'nın kafasıyla bulutu sıkması" sessiz bile izlense güldürür.

**6. Gereken.**
- Görsel: 6 PNG — bulut (normal, sıkılmış, pamuk), kova dökülmesi su şeridi, gökkuşağı yayı, Amca ıslak pozu (Senaryo 1 ile ortak), renkli damla parçacığı.
- Ses: şlop, dökülme, kedi silkelenme, hapşırık, arp yükselişi.
- Kod: bulutun ezilme-uzama tweenı, gökkuşağının maske ile çizilmesi ve maskenin arkasında renk geri gelmesi (renk doygunluğu katmanı), ıslak durum sayacı.
- Zorluk: **orta–zor** (renk geri gelme maskesi arka plan katmanlarına dokunuyor; mevsim sistemiyle birlikte test ister).

**7. Risk.**
- *Haksız düşüş:* su dökülmesi Amca'nın iniş noktasını ve sonraki çatıyı örtmemeli; su yalnız Amca'nın gövdesi boyunca akar.
- *Okunurluk:* renk dönüşümü sırasında sonraki çatı kenarlarının kontrastı düşmemeli; kiremit rengi zaten tam olduğu için sorun az.
- *Mevsim kuralı:* gökkuşağı/renk katmanı kar, kış, sonbahar ve yağmur sürümleriyle ayrı ayarlanmalı (kar sahnesinde renk geri gelişi daha soğuk ve kısa).
- *Performans:* tam ekran doygunluk filtresi yerine, arka plan görselinin önceden hazırlanmış renkli sürümüne maske ile geçiş daha ucuz.

---

## Favorim: Şimşek Kartpostalı

Üç sahne içinde oyunun üslubuyla en sıkı örtüşen ve en kolay paylaşılan bu. Oyunun görsel dili zaten kartpostal; şimşek bu dili oyun içinde bir **olaya** çeviriyor ve oyuncunun eline gerçek bir nesne (tarihli, pullu, kendi uçuşunun fotoğrafı) veriyor — paylaşım düğmesine basmak için ayrıca sebep aramaya gerek kalmıyor. Tek dokunuşu bozmadan zamanlamaya yeni bir anlam katıyor (güzel an için bekleme riski), fizik ve puana dokunmadan çalışabiliyor ve yağmurun "bir şey olsun" isteğini en dramatik ışık anıyla karşılıyor: bütün oyun soluk gri iken bir anda her şeyin keskinleştiği o beyaz kare. Islak Amca pozu ve bulut çizimi Senaryo 3 ile ortak, sonradan "Sıkılan Bulut" aynı varlıklarla eklenebilir.
