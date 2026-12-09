# Tur 1 — Ses tasarımcısı: "Satılan şey bir ses olabilir"

Yazan: ses tasarımcısı (Claude alt oturum), 2026-12-09.
Kapsam dışı (zaten önerildi, sıradan bulundu): iniş sesi paketi, arka plan müziği.
Elimdeki zemin: `sfx.ts` (tam isabet merdiveni +0/+2/+4/+5/+7 yarım ton, 5'te sabitleniyor), `mahalleSes.ts` (ekran dışı mahalle sesleri — kullanıcı 2026-11-23'te "timing hatası, oyun takılıyormuş gibi" diye kapattı), terlik çarpma, vapur düdüğü.
Bu üç fikrin ortak kuralı: **ses bir eşya değil; ya oyuncunun yaptığı bir şeydir, ya bir insandır, ya bir yerdir.** Hiçbiri zıplamayı kolaylaştırmaz.

---

## Fikir 1 — Gramofoncunun Plakları (zıplamaların şarkıyı çalar)

**Özü:** Tam isabet merdiveni bugün 5 notada duruyor. Plak takılınca bu merdiven bitmez: her tam isabet, bir halk ezgisinin *sıradaki notası* olur. Iskalarsan şarkı yarıda kalır. Şarkıyı sonuna kadar çalan, oyunu bitirmiş değil, *şarkıyı çalmış* olur.

**An, saniye saniye:**
1. Harem durağında (15. kule) çatının altında küçük bir dükkân belirir: gramofoncu, vitrinde dört plak.
2. Amca iner; tek bir pizzicato yerine gramofon iğnesinin "cızırt"ı duyulur, bu plağın takıldığının işaretidir.
3. 16. kule tam isabet: ezginin ilk notası, plak cızırtısının içinden, sanki aşağıdaki dükkândan geliyor.
4. 17, 18, 19: ikinci, üçüncü, dördüncü nota. Oyuncu bir şey fark eder: "Bu tanıdık bir şarkı."
5. 20. kulede normal (tam değil) iniş: nota çalmaz, ama plak susmaz; iğne aynı yerde "takılır", tek bir notayı iki kez tekrarlar. Mizah burada: plak takıldı, Amca kaşını kaldırır.
6. Bir sonraki tam isabette şarkı kaldığı yerden devam eder (seri bozulsa da ezgi kaybolmaz; yalnız *bekler*).
7. Düşüş: iğne plaktan kayar, "zırrrt", terlik çarpar. Ekranda plak etiketinin üstünde ilerleme çizgisi: "Ezginin %62'si çalındı."
8. Bir koşuda ezginin son notasına ulaşırsan gramofoncu dükkânın kapısına çıkar, plak etiketine Amca'nın parmak izi basılır: "Bu plağı sonuna kadar çaldın."
9. Paylaşım kartpostalı 12 saniyelik ses kaydıyla gelir: senin tam isabetlerinin ritmiyle çalınmış şarkı. Arkadaşın onu dinlerken boşlukları duyar (takılmalar), yani senin koşunu *duyar*.
10. Senin çalış hızın senin yorumundur: hızlı zıplayan biri şarkıyı tempolu, dikkatli biri ağır çalar. Aynı plak iki oyuncuda iki farklı şarkı gibi duyulur.

**Neden öder / geri gelir:** Plak bir "kozmetik ses" değil, bir *hedef*: "Bu plağı sonuna kadar çalabildim mi?" Her plak bir ustalık görevi taşır (kısa ezgi = kolay, uzun ezgi = 40+ tam isabet). Ücretsiz bir plak tanıtım için açık gelir; diğerleri tek tek (0,99 $) ya da "gramofoncunun sandığı" (4 plak, 2,99 $). Geri gelme sebebi: yarıda kalan şarkı. İnsan beyni bitmemiş melodiye dayanamaz (Zeigarnik); %62 ekranı tam bunu kaşır.

**Neden paylaşır:** Kartpostalın sesi, oyuncunun becerisinin *duyulabilir* hâli. "Dinle, Üsküdar'a Gider İken'i baştan sona çaldım" ekran görüntüsünden çok daha kişisel. Takılmalar komik ve tanınır.

**Oyuncunun kendi bestesi (ileri adım):** "Boş plak": bir koşuda Amca'nın çatıya iniş noktası (sol kenar / orta / sağ kenar) üç farklı notaya karşılık gelir; koşu bitince bu dizi bir plağa basılır, adını oyuncu koyar ve bir arkadaşına gönderir. Arkadaş o plağı takınca kendi tam isabetleri *senin* besteni çalar.

**Kural / teknik risk:**
- Telif: yalnız anonim halk ezgileri (bestecisi bilinmeyen, kamu malı ezgi). Düzenleme/kayıt bizim olmalı (kendi sentezimiz ya da ElevenLabs ile üretilmiş tını), hiçbir kayıt alınmaz. Her ezginin kamu malı olduğu tek tek doğrulanmalı. Dinî ezgi yok (ilahi, vb.).
- Ses teknik: notalar ayrı dosya değil, tek tınıdan perde kaydırma (pitch) ile üretilirse 1 plak ≈ 1 örnek + nota tablosu (birkaç KB). Mahalle seslerindeki "takılma" hissinden kaçınmak için nota, mevcut `tam_*` gibi inişle *aynı karede* çalınmalı, gecikme ≤ 80 ms (A3'teki gibi). Yeni ses dosyası yüklemesi koşu başında, oyun içinde değil.
- Paylaşım sesi: koşu sırasında not edilen (nota, zaman) dizisinden cihazda WAV/M4A birleştirme gerekir; Expo tarafında bu yerel bir modül ya da sunucu tarafı birleştirme ister (en büyük iş kalemi).
- Mevcut tam merdiveni davranışı değişir (5'te sabitlenmez): "onay ister".
- Apple: düz uygulama içi satın alma, şans yok, sorun yok.

**Maliyet:** Plak motoru (nota tablosu + iğne takılma + ilerleme kaydı) 2–3 gün. Gramofoncu dükkânı görseli + plak etiketleri 1–2 gün. 4 ezginin düzenlenmesi ve tını üretimi 1 gün. Sesli paylaşım kartı 3–5 gün (yerel modül). Boş plak / beste 2 gün + arkadaşa gönderme altyapısı (mevcut hayalet yarış bağlantısı kullanılırsa daha az). Toplam ≈ 2 hafta.

---

## Fikir 2 — Balkondan Seslenen (arkadaşının sesi senin oyununda)

**Özü:** Oyuncu tek bir kısa ses kaydeder: Amca'ya seslenişi ("Amcaaa, yavaş!"). Bu ses kendi oyununda değil, **arkadaşlarının oyununda**, onların senin rekorunu geçtiği kulede bir pencereden duyulur. Satın alınan şey kayıt değil; sesin *kılığıdır* (teyze, bakkal, simitçi çocuk, vapur kaptanı: aynı ses, farklı karakter filtresi ve farklı pencere).

**An, saniye saniye:**
1. Ayşe oyunu açar; menüde mektup kutusu kıpırdar: "Mert sana bir balkon bıraktı."
2. Koşu başlar. Ayşe 40. kuleye yaklaşır; Mert'in rekoru 41.
3. 41. kulenin ikinci katında bir pencere aydınlanır, perde aralanır; perdenin önünde Mert'in seçtiği karakter (ör. teyze silüeti, başında Mert'in adı küçük bir etikette).
4. Ayşe şarj ederken pencereden, teyze tınısına bürünmüş *Mert'in sesi* gelir: "Ayşeeee, buraya gelemezsin!" Müzik/ortam ses bu sırada kısılır (ducking), ses net duyulur.
5. Ayşe zıplar ve iner. Pencere *kapanır, gürültüyle*: perde çekilir, saksı sallanır. Rekor geçildi.
6. Koşu sonu: "Mert'in balkonunu kapattın." Kartpostalda kapalı pencere.
7. Mert'e bildirim: "Ayşe balkonunu kapattı, 41'de." Mert yeni bir şey kaydetmek için oyunu açar; bu sefer daha iddialı.
8. Ayşe ıskalarsa: pencere açık kalır, Mert'in sesinin ikinci (kısa) bir kaydı, kahkaha ya da "Söylemiştim!" düşüşün üstüne biner. Terlik çarpar. Oyuncu küfreder, gülerek.
9. Ayşe kendi balkonunu kurar; artık Mert onun sesini duyacak. Döngü kapanır.

**Neden öder / geri gelir:** Ücretsiz: tek kayıt, tek karakter (sade pencere). Ücretli: "balkon kılıkları" (teyze, kaptan, simitçi çocuk, gece bekçisi düdüklü), her biri kendi pencere dekoru ve ses filtresiyle (perde kaydırma + oda yankısı + karakter tınısı; Mert'in sesi tanınır kalır ama komik olur). Ayrıca "ikinci cümle" yuvası (düşüşte çalan sesli alay), 0,99 $. Geri gelme: arkadaşın balkonu seni bekliyor; *kapatılmış* balkon seni çağırıyor. Bu, skor tablosunu sesli ve kişisel kılar.

**Neden paylaşır:** Paylaşmazsan çalışmaz. Davet bağlantısı = "Sana balkondan sesleneceğim." Kendi sesini başka birinin oyununda duymak ("Annem sesimi duydu, 41'de düştü") oyunun en çok anlatılacak hikâyesi.

**Kural / teknik risk:**
- Mikrofon izni: iOS `NSMicrophoneUsageDescription`; kayıt yalnız oyuncu kaydet düğmesine basınca, 3 sn sınırı.
- Moderasyon (en büyük risk): sesler yalnız karşılıklı arkadaş (davet bağlantısıyla eşleşmiş) kişilere gider; rastgele oyunculara asla. Her balkonda "sustur / bildir" düğmesi; bildirilen ses kaldırılır. Apple'ın kullanıcı içerikli uygulamalar için istediği kural: bildirme, engelleme, kullanım şartları onayı. Konuşma metne çevirilip küfür filtresinden geçirilebilir (sunucu maliyeti). Çocuk yaş grubu: 13 yaş altı hesaplarda kayıt kapalı.
- Gizlilik: ses kişisel veridir (KVKK/GDPR); saklama süresi, silme hakkı, açık onay metni.
- Sunucu: kısa ses dosyalarını saklama ve dağıtma; mevcut hayalet yarış altyapısı varsa üstüne biner.
- "Ses, oyunun takıldığı hissini vermesin": ses inişe değil, *şarj başlangıcına* bağlanmalı (ortam olayı, iniş anına çakışmaz). Mahalle sesleri bu yüzden reddedildi.
- Ücretli kılık oyuna avantaj vermez.

**Maliyet:** Kayıt ekranı + ses filtresi zinciri (cihazda) 2–3 gün. Sunucu tarafı saklama + arkadaş eşleştirme + bildirim 4–6 gün. Pencere/balkon görseli ve 4 kılık 2–3 gün. Bildir/engelle/şartlar 2 gün. Aylık sunucu maliyeti küçük (3 sn × 32 kbps ≈ 12 KB/ses). Toplam ≈ 2,5–3 hafta; yasal metinler ayrı.

---

## Fikir 3 — Seyyar Satıcını Tut (satın alınan ses mahallede yaşayan biri)

**Özü:** Satın alınan şey bir ses değil, o sesin *sahibi*: kestaneci, bozacı, simitçi, eskici, dondurmacı, macuncu, balıkçı. Onu "tutarsın"; o andan sonra senin mahallende dolaşır, gerçek havaya ve saate göre ortaya çıkar, durak adlarını kendi çağrısıyla haykırır. Çağrılar İstanbul sokaklarında **gerçekten kaydedilmiş** satıcıların seslerinden gelir; satıcının adı ve semti kartında yazar.

**An, saniye saniye:**
1. Kar yağıyor (gerçek İstanbul havası). Koşunun 8. kulesinde, çatıların aşağısında bir el arabasından duman yükselir.
2. Uzaktan, dört kule boyu öteden, bir çağrı: "Kestaneee, sıcak kestaneee!" Kısık, yankılı, sokak dibinden. Ses sahnenin *altında* konumlanır (alçak geçiren süzgeç + yankı, uzak düzlem).
3. Amca her çatıya indiğinde satıcı arabasını bir kule ileri iter; sesi yaklaştıkça netleşir. Oyuncu sesle "aşağıda biri benimle yürüyor" duygusunu alır.
4. 15. kule, Harem durağı: kestaneci durak adını kendi çağrısına katar: "Harem'e geldik, sıcak kestaneee!" Bu, durak sesi olur.
5. Kar dinerse ya da hava güneşliyse kestaneci gelmez; o gün yazın dondurmacı, gece bozacı, sabah simitçi. Satıcılar *takvimin ve havanın* sesi.
6. Amca düşer; terlik çarpar. Ekranın alt kenarında kestaneci başını sallar, bir tane kestaneyi kartpostala bırakır.
7. Koşu sonu kartı: "Bu koşuda sana Kestaneci Hüsnü eşlik etti, Fatih, 2026 kışı." Kartın üstünde küçük hoparlör: dokununca gerçek kayıt çalar.
8. Ertesi gün güneşli. Kestaneci yok. Oyuncu "Kestaneciyi bir daha ne zaman duyarım?" diye düşünür; kar tahmini olan günde oyunu açar.
9. Canlı yarışta rakibin satıcısı da duyulur: iki satıcı aşağıda birbirine bağırır ("Simiiit!" / "Kestaneee!"), küçük bir sokak düellosu.

**Neden öder / geri gelir:** Her satıcı ayrı kahraman ve ayrı hava/saat koşuluna bağlı; bu yüzden koleksiyon kendiliğinden mevsimsel geri dönüş yaratır ("Bozacıyı ancak kış gecesi duyarım"). Fiyat: satıcı başına 0,99 $; "Mahalle sokağı" (7 satıcı) 3,99 $. Satıcı satın alınınca oyun içinde *mahalleye gelir* (çalışan, satıcı kendisi kapıda belirir; ödeme bir hikâye anı). Ayrıca gerçek etki: gelirin bir payı kaydedilen satıcının kendisine telif olarak gider. Bu bir bağış değil, lisans ödemesidir; Apple kuralına takılmaz, ve "senin aldığın ses Hüsnü Usta'nın sesi, ona da para gidiyor" anlatısı hem yerel hem dünya kitlesine güçlü bir hikâye.

**Neden paylaşır:** Kart üzerindeki sesli çağrı İstanbul'u hiç görmemiş biri için gerçek bir "şehir sesi" hediyesi; Türk oyuncu için çocukluk sokağı. Satıcının gerçek yüzü (izinli fotoğraf, çizgi film kartpostalına çevrilmiş) kartpostala girer.

**Kural / teknik risk:**
- Saha kaydı: her satıcıdan yazılı ses ve görüntü kullanım izni, ücret sözleşmesi. Kayıt çevresindeki marka adı / müzik / başka insan sesi temizlenmeli.
- Dinî motif yok: ezan, mahya vb. arka planda bile olmamalı; kayıtlar bu açıdan elden geçirilir.
- Ses miksi: satıcı "Ambience" otobüsünde, iniş/terlik "SFX"te; satıcı çağrısı iniş anına denk gelirse 150–250 ms ertelenir (kullanıcı daha önce "oyun takılıyormuş gibi" dedi; çağrı asla iniş karesine çakışmamalı). Mobil hedef: yaklaşık −18 LUFS bütünleşik, tepe ≤ −1 dBTP; çağrılar ortam düzeyinin 6–8 dB üstünde, tam isabet notasının altında.
- Telif paylaşımı: satıcılara düzenli ödeme yapmak için basit bir muhasebe gerekir (yıllık toplu ödeme yeterli).
- Hava/saate bağlı görünme oyun dengesine dokunmaz.

**Maliyet:** Saha günü (İstanbul'da 2 gün, kayıtçı + izin + ücret) en pahalı ve en yavaş kalem; satıcı başına kayıt ücreti küçük. Satıcı motoru (hava/saat seçimi, konumlu ses, durak çağrısı) 3–4 gün. 7 satıcı görseli 3–4 gün. Toplam ≈ 2 hafta + saha.

---

## Favorim: Fikir 1 — Gramofoncunun Plakları

Gerekçe:
- **Doğrudan oyunun özüne bağlı.** Fikir 2 ve 3 oyunun yanına bir katman ekliyor; plak ise *zaten var olan ve kullanıcının onayladığı* tam isabet merdivenini uzatıyor. Sesin kendisi beceriyi ölçüyor: şarkıyı ne kadar çaldığın = ne kadar iyi oynadığın. Satılan şey bir hedef, bir avantaj değil.
- **En düşük risk.** Mikrofon, moderasyon, kişisel veri, saha izni yok. Ezgiler kamu malı, tını bizim.
- **Paylaşım kendiliğinden doğar.** Koşunun sesli kartpostalı, oyuncunun yorumunu (temposunu, takılmalarını) taşır; her paylaşım benzersiz.
- **Bir sonraki adım hazır.** "Boş plak" ile oyuncu besteler; Fikir 2'nin sosyal kancası (arkadaşının oyununda senin sesin) moderasyonsuz biçimde buraya gelir: arkadaşın senin besteni çalar.

Önce telefonda denenecek en küçük dilim: tek ücretsiz plak, 8 notalık kısa bir anonim ezgi, iğne takılması; sesli paylaşım ve satın alma sonra.
