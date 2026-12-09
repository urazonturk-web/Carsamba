# Tur 1 · Ses tasarımcısı · absürtlük 3–5 (2026-12-09)

Çıkış noktası (koddan): Oyunda müzik yok. `sfx.ts` başındaki not açık: oyun sesleri **oyuncunun kendi müziğiyle karışarak** çalıyor. Gaz `playFart(charge)` ile şarja göre üç kademeden (kısa/orta/uzun, ikişer kayıt) seçiliyor. Tam isabette `playTam(seri)` 8 notalık yükselen merdiven çalıyor. Mahalle sesleri (ıslık, alkış, panjur, karga, "iiih", "hooyt") hazır ama kapalı.

Tekrar etmediklerim: Görgü Kursu / Susturucu (basınç biriktirme), Ses Tapusu (kendi sesini kaydet), Resmî Spiker, Egzoz Muayenesi (motor sesi), Kuru Fasulye (yeşil sis), iniş sesi paketi, plak, aile sesi. Bürokrasi kalıbı yok: belge, mühür, dilekçe yok.

Ortak kural: hepsi kalıcı uygulama içi satın alma, "Satın Alımları Geri Yükle" ile döner, şans kutusu yok, zıplamayı kolaylaştırmaz. Fiyatlar tahmin [T]. Telefon sessiz moddaysa oyun sesi zaten çalmaz; aşağıdaki hiçbir fikir bunu delmez.

---

## 1. Ses Duvarı

**Kanca:** Tam şarjlı gaz ses hızını aşar; Amca çoktan inmiştir, ses ise şehri baştan sona dolaşarak ancak sonra gelir.

**AN:**
- 0 sn: Oyuncu tam şarjla bırakır. Gaz yerine sessizlik. Amca'nın arkasında yeşil, koni biçiminde bir şok dalgası belirir, kuru bir "ffft" bile yok.
- 0,4 sn: Amca karşı çatıya iner. Hâlâ ses yok. Amca kaşını kaldırır, arkasına bakar.
- 0,9 sn: Ses gelir: tok, uzun, alçak bir patlama. Telefon aynı anda ağır bir titreşimle silkelenir.
- 1,2 sn: Dalga soldan sağa ilerler: arka plandaki pencereler sırayla takırdar, sırayla dört araba alarmı çalar (stereo'da soldan sağa kayar), kargalar teller boyunca dizi hâlinde havalanır.
- 2,5 sn: Teyzelerden biri panjuru tam kapanırken dalga gelir, panjur geri açılır.
- 4 sn: Çok uzaktan, Boğaz'dan bir vapur düdüğü cevap verir. Bir saniye sonra bir ikincisi, daha alçak.
- 6 sn: Ekranın üstünde kuru bir satır: "Ses, Amca'ya 0,9 saniye geç ulaştı. Amca beklemedi."
- Sonuç ekranı: "Bugün 3 kez ses duvarını aştın. Etkilenen pencere: 214. Uyanan karga: hepsi."

**Satılan:** "Ses Duvarı" 49,99 TL, kalıcı, ayarlardan aç/kapat. Satın alma anı şaka: "Satın Al"a basınca onay sesi gelmez. Ekranda yalnız "İşleminiz tamamlandı" yazar; ses 1 saniye sonra, gecikmeli bir "güm" ile ve telefon titreyerek gelir.

**Kazanma/kaybetme:** Satın alınır. Etki yalnız tam şarjda (charge ≥ 0,85) ve koşu başına en çok 5 kez; aksi hâlde sıradanlaşır. Kısa/orta gaz normal kalır. Oynanış, fizik, puan değişmez. Arka plan sarsıntısı yalnız arka plan katmanında; **kamera sarsıntısı eklenirse onay ister.**

**Neden güler / paylaşır / tekrar öder:** Gecikme kendi başına komedi zamanlaması: Amca'nın inişi ile sesin gelişi arasındaki boşluk, oyuncunun kendi nefesini tuttuğu an. Ekran kaydında ses de kaydolur, dalganın şehri dolaşması 4 saniyelik bir klip. Tekrar ödeme: dalganın mevsim sürümleri (karda çatılardan kar kayar, yağmurda su birikintileri dalgalanır, sonbaharda yapraklar savrulur, kışta saçaklardaki buz sarkıtları sırayla düşer).

**Apple riski:** Düşük. Kozmetik ses ve görsel. Güçlü titreşim ayarlardan kapatılabilir olmalı.

**Yapım maliyeti:** Ses: 1 gecikmeli patlama (mevcut uzun gazın 2 oktav aşağı + alçak geçiren süzgeç + kalın kuyruk), 4 araba alarmı, pencere takırtısı, 2 vapur düdüğü; hepsi telifsiz kaynak ya da ses üretimi ile. Kod: `playFart` içinde tam şarj dalı, zamanlanmış ses ve stereo kaydırma dizisi, Haptics. Görsel: şok konisi, pencerelerde sıralı titreme. Yaklaşık 3 gün.

**Sunucusuz:** Evet. Hepsi pakette.

**Absürtlük basamağı:** 4 (fizik bozulur: ses hızı, ölçek).

---

## 2. Boğaz Yankısı

**Kanca:** Amca'nın her gazı karşı kıyıya çarpıp geri döner; ama geç döner. Bazısı koşu bitince, sonuncusu da saatler sonra cebinde.

**AN:**
- 0 sn: Amca zıplar, gaz çıkar. 6 saniye sonra, uzaktan, biraz boğuk ve biraz kalın bir yankı gelir. Amca dönüp karşı kıyıya bakar.
- 20 sn: Yankılar oyunun gerisinde kalmaya başlar: Amca yeni gaz çıkarırken üç önceki gazın yankısı gelir, birbirine biner, ritim bozulur.
- Düşüş: Terlik ekrana çarpar, cam çatlar. Sonuç ekranı açılır. Sessiz bir saniye. Sonra koşunun bütün yankıları sırayla dönmeye devam eder, sonuç ekranının üstünde.
- +8 sn: Ekranın altında küçük bir sayaç: "Yolda olan yankı: 11." Oyuncu yeni koşu başlatsa bile önceki koşunun yankıları yeni koşunun içine karışır.
- +15 sn: Son yankılardan biri yanlış döner: gaz değil, bir vapur düdüğü. Ardından karşı kıyıdan, çok uzaktan, başka biri cevap verir: bir gaz, Amca'nınkinden daha uzun.
- Amca yerinde durur, bıyığını düzeltir. Ekranın üstünde: "Karşı kıyıda biri var."
- Saatler sonra: Oyun kapalıdır. Telefon cepte. Yerel bildirim, bildirim sesi Amca'nın o günkü en uzun gazının yankısı: "Bu sabahki 14. zıplamanın yankısı ulaştı. Rüzgâr yüzünden gecikti."

**Satılan:** "Karşı Kıyı" 39,99 TL, kalıcı. Satın alma anı şaka: ödeme tamamlanınca hiçbir şey olmaz. Altı saniye sonra mağaza ekranında yankı hâlinde, boğuk bir "kaching" gelir.

**Kazanma/kaybetme:** Satın alınır. Yankılar yalnız ses ve küçük bir sayaç; oynanış değişmez. Bildirim günde en çok 1 kez, saat 09:00–21:00 arası, ayrı bir anahtarla kapatılabilir; bildirim izni verilmezse fikir yalnız oyun içinde çalışır.

**Neden güler / paylaşır / tekrar öder:** İki ayrı gülme var. Oyun içinde: yankıların ritmi bozması ve karşı kıyıdaki görünmeyen rakip. Oyun dışında: "telefonum toplantıda Amca'nın gazını çaldı" hikâyesi; ekran kaydı değil, ağızdan anlatılan hikâye ve bildirimin ekran görüntüsü. Tekrar ödeme: karşı kıyıdaki rakibin sesleri genişler (ikinci paket: rakip artık cevap vermekle kalmaz, Amca'nın gazını taklit eder, bozuk).

**Apple riski:** Orta-düşük. Bildirim izni açık amaçla istenmeli ("Yankılar oyun kapalıyken de ulaşsın mı?"). Yönerge 4.5.4: bildirim reklam ya da satış için kullanılmaz; bu bildirim içeriktir, satış çağrısı içermez. Özel bildirim sesi 30 saniyeden kısa, pakette olmalı. Sessiz mod ve Odak ayarları bildirimi zaten susturur; bunu açık yazmak gerekir.

**Yapım maliyeti:** Ses: mevcut altı gazdan yankı sürümleri (alçak geçiren süzgeç, uzun yankı, -6 ile -12 dB, 1–3 yarım ton aşağı), karşı kıyı rakibi için 4 farklı gaz, 2 vapur düdüğü, bildirim sesi (.caf, en uzun gazın yankısı). Kod: zamanlayıcılı yankı kuyruğu (koşudan bağımsız yaşar), uygulama arka plana geçince kuyruğu boşaltma, `expo-notifications` ile yerel bildirim. Görsel: yalnız sayaç ve karşı kıyıya bakan Amca kareleri. Yaklaşık 3–4 gün.

**Sunucusuz:** Evet. Yerel bildirim cihazda zamanlanır, push sunucusu yok.

**Absürtlük basamağı:** 5 (ses yanlış zamanda gelir ve oyunun dışına, oyuncunun gününe taşar).

---

## 3. Üst Kat

**Kanca:** Ekranın üstünde bir komşu oturuyor; Amca'nın gazına tavandan süpürge sapıyla vurarak cevap veriyor ve ses telefondan değil, odanın tavanından geliyormuş gibi.

**AN:**
- 0 sn: Amca art arda üç kısa gaz çıkarır. Bir saniye sessizlik.
- 1 sn: Ekranın en üst kenarından, boğuk ve kalın üç vuruş: "tok. tok. tok." Ses alçak geçiren süzgeçten geçmiş, duvar arkasından gelir gibi; her vuruşla telefon kısa ve sert titrer. Ekranın üst kenarından ince bir toz iner.
- 3 sn: Amca durur, yukarı bakar. Bıyığı kalkar. Bir sonraki zıplamada gazı bilerek uzun tutar (oyuncunun şarjı ne olursa olsun ses uzun kademeden çalar).
- 6 sn: Yukarıdan, boğuk, Amca'nınkinden daha uzun bir gaz cevap verir. Tavandan bir parça sıva ekrana düşer.
- 9 sn: Düello başlar: her Amca gazından sonra üst kat cevap verir, her seferinde biraz daha uzun ve biraz daha kalın. Kulaklıkla oynayanda ses başın üstünde konumlanır.
- 14 sn: Üçüncü turda yukarıdan bir mobilya sürüklenme sesi, sonra bir kapı çarpması. Sessizlik.
- 17 sn: Düşüş: terlik ekrana çarparken yukarıdan tek bir alkış gelir.
- Sonuç ekranı: "Üst kat: 4 · Amca: 3. Yönetim toplantısında görüşülecek."

**Satılan:** "Üst Kat" 59,99 TL, kalıcı. Satın alma anı şaka: "Satın Al"a basıldığı anda tavandan üç vuruş gelir ve telefon titrer; onay penceresi ondan sonra açılır.

**Kazanma/kaybetme:** Satın alınır. Üst kat koşu başına en çok 2 düello açar. Oynanış, puan, fizik değişmez; yalnız ses, titreşim ve ekranın üst kenarında toz/sıva parçacıkları (iniş alanına düşmez, çarpışması yok).

**Neden güler / paylaşır / tekrar öder:** İstanbul apartmanının en tanıdık kavgası, kaba mizahın içine taşınmış. Asıl numara sesin yönü: vuruşlar telefonun dışından, odanın tavanından geliyor gibi duyulduğu için oyuncu ilk seferde gerçekten yukarı bakar. Bu ilk "yukarı bakma" anı ekran kaydının ve arkadaşa "kulaklıkla dene" demenin sebebi. Tekrar ödeme: başka komşular (alt kat: yerden gelen vuruşlar, ekranın alt kenarından; yan daire: duvara bardak dayayıp dinleyen, yalnız nefes sesi).

**Apple riski:** Düşük. Kozmetik. Güçlü titreşim kapatılabilir olmalı. Not: vuruşları telefonun üst hoparlöründen (ahize) çalmak etkiyi ikiye katlar ama bu ses oturumu türü mikrofon izni sorabilir; **denenip ölçülmeden önerilmez** [T]. İlk sürüm süzgeç + yankı + titreşim + kulaklıkta yukarı konumlandırma ile yetinir.

**Yapım maliyeti:** Ses: 3 boğuk vuruş, 6 boğuk üst kat gazı (mevcut kayıtlar süzgeçten ve oda yankısından geçirilir, 2–4 yarım ton aşağı), mobilya sürükleme, kapı çarpması, tek alkış (mahalle klasöründeki alkıştan türetilir). Kulaklık için önceden işlenmiş "yukarıdan" sürümleri (çalışma anında konumlandırma yerine dosya olarak). Kod: düello durumu, gaz kademesini zorlayan küçük dal, Haptics. Görsel: toz ve sıva parçacıkları, yukarı bakan Amca. Yaklaşık 3 gün.

**Sunucusuz:** Evet.

**Absürtlük basamağı:** 5 (ses oyunun dışından, oyuncunun odasından geliyormuş gibi; telefon fiziksel olarak tepki verir).

---

## 4. Söz Amca'da

**Kanca:** Oyuncu kendi müziğini dinlerken oynuyorsa, Amca her gaz çıkardığında o müzik saygıyla kısılır; tam isabet serisinde tamamen susar ve sahne Amca'nındır.

**AN:**
- 0 sn: Oyuncu arka planda kendi müziğini açmış, oyunu oynuyor (oyun zaten müzikle karışacak biçimde çalışıyor).
- 2 sn: Amca zıplar. Gaz çıktığı an oyuncunun kendi şarkısı bir buçuk saniye yarı sese iner, gaz bitince geri çıkar. Sanki şarkı Amca'yı dinliyor.
- 6 sn: Uzun gazda şarkı daha uzun kısılır. Oyuncu ilk kez "bu bir hata mı" diye durur.
- 10 sn: Tam isabet serisi başlar. `playTam` merdiveni yükselirken her notada oyuncunun şarkısı biraz daha kısılır.
- 14 sn: 5. tam isabette şarkı neredeyse tamamen susar. Yalnız Amca'nın tam şarjlı gazı, tek başına, sessiz bir odada gibi. Ardından mahalleden tek bir ıslık.
- 16 sn: Seri bozulur, şarkı kaldığı yerden tam sesle geri gelir, sanki hiçbir şey olmamış gibi.
- Sonuç ekranı: "Amca bugün senin şarkını 37 kez böldü. Şarkı itiraz etmedi."

**Satılan:** "Söz Amca'da" 34,99 TL, kalıcı, ayarlardan aç/kapat. Satın alma anı şaka: satın alırken arka planda müzik çalıyorsa, onay anında müzik kısılır ve Amca kısa bir "öhö" ile boğazını temizler.

**Kazanma/kaybetme:** Satın alınır ya da tek bir koşuda 5 tam isabetle bir kez denenir (deneme yalnız o koşu için). Oyuncu müzik dinlemiyorsa hiçbir şey değişmez; bunu mağazada açık yazmak gerekir ("Yalnız arka planda müzik dinlerken çalışır"). Oynanış değişmez.

**Neden güler / paylaşır / tekrar öder:** Oyun telefonun geri kalanına, oyuncunun kendi zevkine el koyuyor: en sevdiği şarkı Amca'ya yol veriyor. Oyuncunun kendi şarkısı her seferinde başka olduğu için şaka her seferinde başka duyulur; ekran kaydı oyuncunun kendi müziğiyle çıkar, kimsenin kaydı birbirine benzemez. Tekrar ödeme zayıf; bu fikir tek satın alma.

**Apple riski:** Düşük. Başka uygulamaların sesini geçici kısmak (ducking) navigasyon ve antrenman uygulamalarının standart davranışıdır; müziği durdurmaz, çalınan şarkıyı okumaz, izin istemez. Tek dikkat: kısma bitince ses oturumu mutlaka bırakılmalı, yoksa müzik kısık kalır (hata gibi görünür, yorumlarda şikâyet olur).

**Yapım maliyeti:** Ses dosyası neredeyse yok (bir "öhö"). Kod: ses oturumunu gaz anında "başkalarını kıs" moduna alıp bitince "karış" moduna geri döndürmek; `expo-audio` ses kipini değiştirebiliyor ama gaz başına kip değiştirmenin gecikme ve çıtırtı üretip üretmediği **gerçek telefonda ölçülmeden söylenemez** [T]. Seri boyunca kademeli kısma, iOS'un kendi kısma seviyesi sabit olduğu için muhtemelen yalnız "kısık / normal" iki kademeyle mümkün [T]; "tamamen susturma" bunun yerine oyunun kendi sesinin yükselmesi ve mahalle seslerinin kesilmesiyle taklit edilir. Yaklaşık 2 gün + ölçüm.

**Sunucusuz:** Evet. Hiçbir veri okunmaz, gönderilmez.

**Absürtlük basamağı:** 5 (oyun telefonun dışındaki dünyaya, oyuncunun kendi müziğine el koyar).

---

## Favorim: 2. Boğaz Yankısı

Neden: Dördü arasında tek bir şakayı en uzağa götüren bu. Oyun içinde basit başlıyor (gaz yankılanır), mantığını sonuna kadar sürüyor (yankılar oyunun gerisinde kalır, koşu bittikten sonra da gelir, karşı kıyıda görünmeyen bir rakip doğar) ve sonunda oyunun dışına çıkıyor: saatler sonra cepteki telefon Amca'nın gazını çalıyor. Bu, ekran kaydından daha güçlü bir paylaşım biçimi üretiyor: anlatılan hikâye. Mevcut altı kayıt ve `playFart` üstüne kurulduğu için ses maliyeti düşük. Sunucu gerekmiyor. Oynanışa, fiziğe, puana dokunmuyor. Günde bir bildirim sınırı ve ayrı anahtar sayesinde can sıkıcı olmadan kalıyor.
