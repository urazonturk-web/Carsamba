# Tur 1 — Ekonomi ve ritim editörü (2026-12-09)

Yöntem: gd-economy-balance (kaynak · havuz · gider · kıtlık tablosu, baskın strateji ve kaybetme sarmalı denetimi) + gd-pacing-progression (öğret → dene → dinlen, testere dişi ritim, kilit açma sırası).
Tek ilke: **para birimi yok, dükkân rafı yok.** Kaynak da gider de İstanbul'un kendisi. Kaybedilen her şey silinmez, şehirde bir yere düşer ve geri alınabilir bir hikâyeye dönüşür. Gerçek para hiçbir zaman zıplamayı kolaylaştırmaz; yalnızca bir şeyi *başka bir şeye çevirir* (eşyayı hediyeye, havayı mektuba, kaseti plağa).

Not: Aşağıdaki sayılar tasarım hedefidir, koddan alınmamıştır. Uygulamadan önce economy_sim.py ile gerçek kule/düşüş dağılımıyla yeniden çalıştırılmalı.

---

## Fikir 1 — Kayıp Eşya Defteri (lodos çamaşırları)

### An (saniye saniye)
1. 0 sn: Oyuncu 23. kuleye iner; tepede gri bir bulut, iki çatı arasında gerili bir çamaşır ipi sallanıyor.
2. 1 sn: Bulutun altına girince yağmur başlar, ipteki mavi çizgili pijama altı mandaldan kurtulur ve rüzgârda bir sonraki çatıya doğru süzülür.
3. 2 sn: Pijama sıradaki çatının kenarına takılır; Amca oraya inerse eşya kendiliğinden cebine girer (ekstra hareket yok, zıplama aynı).
4. 3 sn: Ekranın köşesinde küçük bir defter sayfası açılır: "Pijama altı — Üsküdar, 3. kat, Nebahat Hanım'ın." Cepte en fazla 3 eşya taşınır.
5. 6 sn: Oyuncu iki kule daha geçer, ama 27.'de ıskalar; Amca düşer, terlik camı çatlatır.
6. 7 sn: Çatlak camın arkasından pijamanın rüzgârla Kız Kulesi yönüne uçtuğu görünür; defter satırına kırmızı kalemle "Kayıp — Salacak tarafında görüldü" yazılır.
7. Menüde: Amca'nın balkonundaki defterde bu satır durur. Para, can, puan gitmedi; sadece pijama şehirde bir yerde.
8. Sonraki koşu: Salacak/Kız Kulesi durağına ulaşınca pijama bir karganın gagasında belirir; oraya inince karga bırakır (karga da pazarlık eder gibi bir kez gaklar).
9. Bir sonraki Üsküdar durağında pencerede Nebahat Hanım çıkar, pijamayı alır, karşılığında pencereden bir şey sarkıtır: bir kartpostal pulu, bir tabak kurabiye sesi ya da kendi sesiyle bir cümle (Amca'nın kalıcı ses dağarcığına eklenir).
10. Defterde satır yeşil kalemle kapanır: "Teslim edildi. Nebahat Hanım selam söyledi."
11. Ödeme anı: Oyuncu defterde "Askıya bırak" der (çay kademesiyle aynı fiyat). Amca kendi çamaşır ipine yeni bir eşya asar (ör. el örgüsü atkı). Bu eşya o hafta başka bir oyuncunun koşusunda, bir bulutun altında, oyuncunun takma adıyla uçar.
12. O başka oyuncu atkıyı sahibine götürünce, ödeyen oyuncuya bir kartpostal düşer: "Atkın Ortaköy'de birine ulaştı."

### Akış
| Kaynak | Havuz | Gider (sink) | Kıtlık türü |
|---|---|---|---|
| Bulut/yağmur/lodos kulesinde uçan eşya (koşu başına 0–2, ortalama ~1) | Amca'nın cebi (en çok 3) | Düşünce cepteki eşyalar şehre dağılır (silinmez, "kayıp" olur) | Taşıma sınırı (3) — açgözlülük cezası değil, seçim |
| Kayıp eşya, düştüğü semtin durağında yeniden belirir | Kayıp Eşya Defteri (en çok 6 açık satır) | Sahibine teslim: eşya biter, karşılığında ödül çıkar | Mesafe: o semte ulaşmak gerekir |
| Teslim ödülü | Ses dağarcığı, kartpostal pulu, mahalle sakini cümlesi | Yok (kalıcı koleksiyon) | Sonlu içerik (ör. 40 eşya × 40 sahip) |
| Gerçek para ("Askıya bırak") | Başka oyuncuların koşusundaki uçan eşya havuzu | O oyuncunun teslimi | Haftalık: kişi başına 3 askı |

Dengeleme notları:
- Kaybetme sarmalı yok: düşüş zaten koşuyu bitiriyor; eşya kaybı ikinci bir ceza değil, sonraki koşu için *hedef* üretir ("bu sefer Salacak'a kadar dayan"). Bu negatif geri besleme (yakalama mekanizması) olarak çalışır.
- Defter 6 satırla sınırlı; dolunca yeni eşya uçmaz, yerine "defter dolu, önce teslim et" der. Böylece biriktirme şişmez.
- Baskın strateji riski: cepte eşya varken düşmekten korkup erken bırakmak. Çözüm: koşuyu bırakmak da eşyayı kaybettirir; kaçış yok, ama kayıp da hiçbir zaman kalıcı değil.

### Ritim
- İlk karşılaşma 2. veya 3. koşuda, ilk yağmurlu kulede, garanti tek eşya ve garanti yakın teslim (aynı koşuda pencere). Öğret → dene → dinlen.
- İlk kayıp en az 4. koşudan sonra; ilk kayıp mutlaka bir sonraki durakta geri gelecek şekilde yerleştirilir (güven kurulur).
- "Askıya bırak" ancak oyuncu en az 3 eşyayı teslim ettikten sonra görünür; yani başkasının eşyasını taşımanın ne demek olduğunu bilmeden satın alamaz.

### Oyuncu neden öder / neden geri gelir
- Geri gelme: defterde yarım kalmış satırlar. "Pijama hâlâ Kız Kulesi'nde" — koşuya başlamak için somut, sevimli bir sebep.
- Ödeme: kendine avantaj almıyor; mahalle geleneğini (askıda bırakmak) oyunda yaşatıyor ve sonucunu bir kartpostalla görüyor. Satın alma bir dükkân ekranı değil, Amca'nın kendi ipine bir şey asması.
- Paylaşım: "Atkım Ortaköy'de birine ulaştı" kartpostalı, gerçek bir yabancıyla bağ kuran nadir bir an.

### Kural riski
- Apple: tüketilebilir uygulama içi satın alma; bağış değil, hediye içerik. Sorun beklenmiyor. Rastgele kutu yok (eşya ve ödül sabit tablodan; ödül ihtimali varsa listelenmeli).
- Başka oyuncuya ulaşan takma ad: küfür/ad süzgeci gerekir; isteğe bağlı "isimsiz as".
- Dinî motif ve Arapça ünlem yok; "askıda bırakmak" mahalle geleneği olarak sunulur.
- Fizik değişmez; eşya sadece iniş noktasında toplanır. Onay gerektiren bir fizik/puan değişikliği yok.

### Maliyet
- Çizim: ~20 eşya, 1 ip, 1 defter ekranı, 6–8 pencere sakini pozu (orta).
- Kod: eşya doğuşu (hava + kule türüne bağlı), cep, defter kalıcılığı, semt durağında yeniden doğuş: ~5–7 gün.
- "Askıya bırak" sunucu tarafı (eşyayı başka oyuncunun koşusuna düşürmek, teşekkür kartpostalı): canlı yarış altyapısı varsa ~4–6 gün; yoksa en pahalı kısım. İlk sürüm sunucusuz çıkabilir.

---

## Fikir 2 — Hava Kavanozu (İstanbul'un havasını biriktir, gönder)

### An (saniye saniye)
1. 0 sn: Menüde gerçek İstanbul havası yağmurlu; Amca'nın balkonunda boş bir reçel kavanozu durur.
2. Koşu başlar; 15. kulenin üstünde bulut. Amca bulutun içinden geçerken ekranın üst kenarındaki kavanoza üç damla çizgisi akar.
3. 18. kulede tam isabet; kavanozun içinde damlalar parlak bir halka oluşturur (tam isabet = temiz hava, daha değerli).
4. 22. kulede ıskalar, düşer. Terlik camı çatlatır, kavanoz sarsılır ve içindekinin yarısı balkon saksısına dökülür.
5. Kayıp burada hikâyeye dönüşür: dökülen yağmur fesleğeni bir boy büyütür. Kaybettiğin hava, balkonda kalıcı bir şey yetiştirdi.
6. Kavanozda kalan yarı, oyuncunun "hava hesabı"dır: yağmur, kar, lodos, sis ayrı ayrı katmanlar halinde görünür.
7. Balkonda harcama: kar kavanozu çatıya kardan adam diker, lodos kavanozu uçurtmayı uçurur, sis kavanozu sabah menüsüne vapur düdüklü bir sis perdesi koyar. Hepsi menüde, oyunda avantaj yok.
8. Kış gelince fesleğen kurur; bahar yağmuruyla yeniden yeşerir (mevsim kuralına uygun).
9. Ödeme anı: Oyuncu kavanozun kapağını kapatır, Amca kavanozu bir kâğıda sarar, üstüne arkadaşının adını yazar: "Bir kavanoz İstanbul havası gönder."
10. Arkadaş (Berlin'de, Ankara'da, Tokyo'da) bağlantıyı açar; kendi oyununda o hafta sonu bugünkü gerçek İstanbul havası olur, üstüne gönderenin el yazılı bir kartpostalı düşer.
11. Arkadaş oyunu indirmemişse bağlantı sadece hareketli bir kartpostal gösterir: Amca balkonunda, o günün İstanbul havası, gönderenin notu.
12. Gönderen, arkadaşı kavanozu açınca bildirim alır: "Kavanoz Berlin'de açıldı. Orada güneş varmış."

### Akış
| Kaynak | Havuz | Gider | Kıtlık |
|---|---|---|---|
| Hava kulelerinden geçiş (bulut, kar, lodos, sis), gerçek havaya bağlı | Kavanoz (100 birim, 4 katman) | Balkon süslemeleri (20–60 birim) | Gerçek hava: güneşli haftada yağmur birikmez |
| Tam isabet ×1,5 çarpan | Aynı kavanoz | Düşüş: içeriğin %50'si saksıya | Beceri |
| Düşüşte dökülen hava | Saksı büyümesi (kalıcı, 8 evre) | Mevsim: kışta kurur, baharda geri döner | Zaman |
| Gerçek para ("kavanoz gönder") | Arkadaşın menü/oyun havası (48 saat) | Arkadaş açınca biter | Kişi başına günde 1 |

Dengeleme notları:
- Düşüş kaybı bir ceza gibi görünür ama asıl ilerleme (saksı) yalnızca düşüşle büyür. Yani kaybetmenin de bir kazancı var; kötü günde bile balkon yeşerir. Kaybetme sarmalı yok.
- Kavanoz 100'de dolar; dolu kavanoz harcanmadan yeni hava birikmez. Şişme yok.
- Baskın strateji riski: gerçek hava güneşliyken birikim durur. Çözüm: güneşli günde "sıcak" katmanı (çatıda kuruyan çamaşırlar) birikir, ama yalnız çiçek açtırır. Her hava bir şey verir.

### Ritim
- Kavanoz 1. gün görünür ama ilk koşuda boş; ilk dolum, ilk bulut kulesinde (öğret).
- Saksı, ilk düşüşte açılır: oyuncunun ilk "kaybetti" hissi aynı saniyede "bir şey büyüdü" ile dengelenir (FTUE'de en kritik duygu anı).
- Gönderme özelliği 1. haftadan sonra, gerçek havada ilk "özel" gün geldiğinde (ilk kar, ilk lodos) önerilir: "Bugün İstanbul'a kar yağdı. Birine göndermek ister misin?"

### Oyuncu neden öder / geri gelir
- Geri gelme: gerçek hava değişince oyunda yeni bir katman toplanabilir; "bugün kar yağıyor, kavanozu doldurmalıyım" hissi pencereden dışarı bakmakla bağlanır.
- Ödeme: İstanbul dışındaki biri için, özellikle gurbetteki Türkiye kitlesi için, "memleketin havası" gönderilebilen bir duygudur. Para bir kaynağı (biriken hava) mektuba çevirir.
- Paylaşım: bağlantı oyunu indirmeyen birine bile bir şey gösterir; büyüme kanalı aynı zamanda gelir kanalı.

### Kural riski
- Apple: hediye olarak tüketilebilir satın alma uygundur; bağlantı açılınca dış ödeme yok. Bağlantı web önizlemesi gösteriyorsa yalnız App Store'a yönlendirmeli.
- Gizlilik: arkadaşın konumu/şehri yalnız arkadaş izin verirse gösterilir ("Orada güneş varmış" satırı isteğe bağlı).
- Fizik/puan değişikliği yok.

### Maliyet
- Çizim: kavanoz (4 katman), saksı 8 evre × 4 mevsim, 4 balkon süsü × mevsim sürümleri (mevsim kuralı nedeniyle orta-yüksek).
- Kod: birikim + kalıcılık ~3 gün; hediye bağlantısı (derin bağlantı, sunucuda 48 saatlik hava kaydı) ~5 gün; web kartpostal önizlemesi ~3 gün.

---

## Fikir 3 — Amca'nın Kaseti (mahallenin sesi, düşünce kopan bant)

### An (saniye saniye)
1. 0 sn: Amca'nın cebinde eski bir walkman; menüde kaset sayacı "00:00 / 01:00" gösterir.
2. Koşu başlar; her kule geçişi kasete bir saniyelik ses kaydeder: o semtin sesi (vapur düdüğü, martı, simitçi zili, Kız Kulesi rüzgârı, kargaların gakı, pencereden teyze çağrısı).
3. Bulutun içinden geçerken ses boğuklaşır; kasete yağmur hışırtısı karışır. Bu bir bozulma değil, nadir bir iz: "yağmurlu bant".
4. Tam isabette Amca'nın kendi "hıh" sesi banda düşer; nadir, komik, toplanabilir.
5. 31. kulede düşer. Terlik camı çatlatır, aynı anda walkman cepten fırlar ve bant dışarı çıkar, dolanır.
6. Düşüş ekranından sonra 4 saniyelik sakin an: oyuncu parmağıyla bir kurşun kalemi çevirir, bandı geri sarar (oyun değil, ritüel; başarısız olamaz).
7. Geri sararken son 10 saniye kaybolur; kalan bant korunur. Kaybedilen kısım kasetin etiketinde silik bir yazı olarak kalır: "Ortaköy kısmı koptu".
8. Kaset 60 saniyeye dolunca menüde çalar: oyuncunun kendi koşularından örülmüş, kendine özgü bir İstanbul ses haritası.
9. Dolu kaset bir seçim ister: ya yeni bant açılır (eskisi rafa kalkar, rafta en çok 6 kaset) ya da Tünel'deki plakçıya götürülür.
10. Ödeme anı: Amca kasetini plakçıya verir; plakçı (yaşlı, gözlüklü) kaseti pikaba benzer bir makineye takar, plak dönerken oyuncunun sesleri temizlenmiş, kısa bir müzikal döngüye dönüşür.
11. Plak kalıcıdır: menü müziği olarak seçilebilir, oyuncunun iniş sesleri o plaktan gelir, paylaşılan skor kartpostalı o 6 saniyelik döngüyle çalar.
12. Arkadaş paylaşılan kartpostalı açınca vapur düdüğü + martı + Amca'nın "hıh"ı ile yapılmış, kimsede aynısı olmayan bir ezgi duyar.

### Akış
| Kaynak | Havuz | Gider | Kıtlık |
|---|---|---|---|
| Her kule ~1 sn semt sesi; hava sesleri; tam isabet sesi | Kaset (60 sn) | Düşüş: son 10 sn kopar | Uzun koşu = uzun bant (beceri) |
| Kopan parça | Etiket notu ("Ortaköy kısmı koptu") | O semtten tekrar geçince yeniden kaydedilebilir | Mesafe |
| Dolu kaset | Raf (6 kaset) | Yeni bant ya da plakçı | Raf sınırı |
| Gerçek para ("plak bastır") | Plak (kalıcı ses seti + menü müziği + paylaşılan ses) | Yok | Sınırsız ama her plak bir dolu kaset ister (önce oynamak gerekir) |

Dengeleme notları:
- Para oyunu atlatmaz: plak basmak için önce bir kaseti oynayarak doldurmak gerekir. Satın alınan şey oyuncunun kendi emeğinin sese dönüşmüş hâli.
- Kaybetme küçük ve geri alınabilir: 10 sn, yani yaklaşık 10 kule. Kısa koşularda bant neredeyse hiç dolmaz; bu yeni oyuncu için yavaş olabilir. Çözüm: ilk 5 koşuda düşüş kaybı yok (öğrenme koruması).
- Baskın strateji yok; ses seçimi tamamen kozmetik.

### Ritim
- Walkman 3. koşuda Amca'nın cebinden görünür; ilk kayıt ilk semt durağında (Harem) belirgin bir vapur düdüğüyle öğretilir.
- İlk dolu kaset ortalama 6–10 koşuda gelir; bu, ilk haftanın kilometre taşıdır.
- Plakçı ancak ilk dolu kasetten sonra görünür; ilk bakış ücretsiz (plakçı 10 saniyelik önizleme çalar), ödeme sonra.

### Oyuncu neden öder / geri gelir
- Geri gelme: yarım kaset ve "Ortaköy kısmı koptu" etiketi; ayrıca her semtin sesi farklı olduğundan koleksiyon arzusu kartpostallarla örtüşür.
- Ödeme: kullanıcının "satılan şey bir ses olabilir" tohumu, ama satılan hazır bir paket değil; oyuncunun kendi koşularından basılmış tek kopya.
- Paylaşım: sesli kartpostal; dinleyen kişi her zaman farklı bir ezgi duyar.

### Kural riski
- Apple: tüketilebilir ya da kalıcı olmayan satın alma; rastgelelik yok (plak sonucu deterministik).
- Ses telif: tüm semt sesleri kendi kaydımız ya da sentez olmalı; gerçek vapur/marka anonsu kullanılmaz; müzik döngüsü bizim besteleyeceğimiz kalıplardan.
- Dinî motif yok: ezan ve benzeri sesler kayıtlardan bilinçli olarak dışarıda tutulur (İstanbul ses haritasında doğal olarak var; özellikle süzülmeli).
- Fizik/puan değişikliği yok.

### Maliyet
- Ses: 12–15 semt sesi × 2–3 varyant, hava sesleri, Amca nidaları; döngü oluşturucu (sesleri ritme oturtan basit sekanslayıcı): ~6–8 gün ses + kod.
- Çizim: walkman, kaset rafı, plakçı sahnesi, plak etiketleri (orta).
- Paylaşılan sesli kartpostal: video/ses dışa aktarımı ~3 gün.

---

## Karşılaştırma

| | Kayıp Eşya Defteri | Hava Kavanozu | Amca'nın Kaseti |
|---|---|---|---|
| "Bulutta kazan/kaybet" cevabı | En doğrudan: bulut eşya düşürür, düşüş onu şehre kaybettirir | Doğrudan: bulut kavanozu doldurur, düşüş döker | Dolaylı: bulut sesi değiştirir, düşüş bandı koparır |
| Kayıp hikâyeye dönüşüyor mu | Evet, en güçlü (karga, teyze, teslim) | Evet (saksı büyür) | Kısmen (etiket notu, geri sarma ritüeli) |
| Ödemenin anlamı | Bir yabancıya hediye (askıda bırakmak) | Bir yakına memleket havası | Kendi koşunun plağı |
| Güven riski | Düşük | Düşük | Düşük |
| Maliyet | Orta-yüksek (sunucu) | Orta-yüksek (mevsim çizimi + bağlantı) | Orta (ses ağırlıklı) |

## Tek favorim: Kayıp Eşya Defteri

Gerekçe: Kullanıcının asıl isteğine ("bulut ya da başka yerlere gelince bir şey kazanmalı ya da kaybetmeli") en doğrudan cevap veren o. Kaybetmeyi cezadan çıkarıp bir sonraki koşunun sebebine çeviriyor ve oyundaki mevcut her şeyi (gerçek hava, semt durakları, kargalar, pencere teyzeleri, kartpostallar) tek bir döngüde birleştiriyor. Ödeme de bir dükkân ekranı değil, mahalle geleneğinden doğan bir an: Amca kendi ipine bir eşya asıyor, o eşya bir yabancıya ulaşıyor. İlk sürüm sunucusuz çıkabilir ("Askıya bırak" sonradan eklenir). Teslim ödüllerinden biri pencere sakininin sesi olursa Fikir 3'ün ses tohumu da içine girer.
