# Tur 1 — Oynanış editörü: yağmurlu kule senaryoları (2026-12-09)

Odak: tek dokunuş korunarak oyuncuya yeni bir KARAR veren yağmurlu kule. Üç senaryo üç ayrı karar türü dener: **zamanlama** (şimşek), **açgözlülük/süre** (leğen), **nereye inmeli** (şemsiyeci). Brifteki üç eski fikir (peşe takılan bulut, kaygan kiremit, oluk vapuru) tekrarlanmadı.

Ortak kurulum: kulenin tepesinde küçük, tombul, kurşuni bir bulut; altında yalnız o kuleye yağan ince yağmur sütunu; kiremitlerden damla sıçraması. Bulut kule ekrana girdiği anda görünür, Amca o kuleye inene kadar oyuncunun düşünmek için birkaç saniyesi olur. Oyun bekleyeni cezalandırmaz; bu yüzden her senaryoda beklemenin kendi bedeli ya da süresi var.

---

## 1. Şimşek Pozu

**Sahne.** Sıradaki kule sağdan girer: bulutun altında, bacanın yanında eğri bir paratoner. Bulut kendi ritmiyle "nefes alır": önce içi üç kez arızalı ampul gibi titrer (tık-tık-tık, kısa ve tok bir ses), sonra paratonere sarı bir şimşek iner, her şey bir an beyaz-sıcak bir ışıkla aydınlanır, ardından gök gürler. Bu döngü yaklaşık 2,5 saniyede bir, hep aynı ritimde tekrarlanır; oyuncu iki döngüyü izleyince ritmi kavrar. Şimşek asla Amca'ya düşmez, hep paratonere iner; tehlike değil, flaştır. Amca şimşek anında havadaysa oyun yarım saniye donar: siyah-beyaz, köşesi kıvrık bir kartpostal karesi çıkar; Amca kollarını açmış, atkısı uçuşan bir siluet, altında "Byzantion, Aralık" yazısı. Kare kayarak kenara çekilir, oyun kaldığı yerden sürer. Amca şimşek anında çatıdaysa daha küçük bir şaka olur: bıyığı ve kaşları statikten diken diken kabarır, kedi kuyruğu fırça gibi olur, ikisi kameraya bakar. Şimşeği kaçırırsa hiçbir şey olmaz, sadece normal bir zıplamadır.

**Karar.** Basılı tutma süresi hem mesafeyi hem kalkış anını belirliyor. Havada olma anını şimşeğe denk getirmek için oyuncu "ne zaman basmaya başlayayım?" diye düşünmek zorunda: uzak kuleye uzun şarj gerekir, yani titremeye daha erken başlamalı. Mesafe ile ritmi aynı parmakta birleştirmek yeni bir beceri; oyunun geri kalanında hiç olmayan bir "müzik" hissi verir.

**Ödül / bedel.** Havada yakalanan şimşek: kartpostal + "+2" (puan değişikliği, **onay ister**). Çatıda yakalanan: sadece görsel şaka. Kaçırmak bedelsiz; bu yüzden haksız düşüş yok, yalnız açgözlülük (ritme uymak için şarjı zorlamak) oyuncunun kendi riski.

**Neden akılda kalır.** Her oyuncu kendi "uçan Amca" kartpostalını alır ve bu kare doğrudan ekran görüntüsü olarak paylaşılmaya hazırdır.

**Gereken.** PNG: paratoner 1, şimşek 2 (kalın/ince), kartpostal çerçevesi 1, kabarık bıyık+kaş katmanı 1, kedi fırça kuyruk 1 → ~6. Ses: ampul titremesi, şimşek çatlaması, uzak gök gürültüsü (Boğaz yankılı), deklanşör "çık". Kod: bulut ritim sayacı, şimşek anında Amca durumunu (havada/çatıda) okuma, yarım saniyelik donma + kare kaydırma. Zorluk: **orta**.

**Risk.** Flaş ekranı tamamen beyazlatırsa iniş noktası kaybolur: flaş kısa (≤120 ms), sıcak tonlu ve yarı saydam olmalı, kuleler ve gölge görünür kalmalı. Donma, oyuncunun iniş algısını bozmamalı: donma yalnız kalkıştan sonra ve inişten önce olur, sonra fizik aynen devam eder. Işığa duyarlı oyuncular için ayarlarda "flaşı yumuşat" seçeneği düşünülmeli. Performans: tam ekran beyaz katman ucuzdur; kartpostal için gerçek ekran görüntüsü almak yerine o anki sahne çizimini tek kare olarak kopyalamak yeterli.

---

## 2. Bakır Leğen

**Sahne.** Yağmurlu kulenin çatısının tam ortasında, tam isabet noktasında, kocaman bakır bir leğen durur; pencereden bir teyze yarı beline kadar sarkıp onu oraya yerleştirmiştir, "damlıyor" diye söylenir. Yağmur leğene düştükçe su seviyesi gözle görülür üç kademede yükselir: dip, yarı, ağzına kadar. Her kademede leğenin sesi değişir (tın-tın, tıp-tıp, ağır bir lop). Amca kendi çatısında beklerken kedi leğene bakar, kulaklarını geri yatırır; kedi suyu sevmez. Leğen ağzına kadar dolunca bir "kap kap kap" sallanması başlar ve yaklaşık 1,5 saniye sonra teyze uzanıp leğeni içeri çeker; pencere kapanır, çatı sıradan bir çatıya döner. Oyuncu leğen yarıyken inerse Amca'nın ayakları suya girer, ürperir, bir ayağını silker; normal tam isabet. Ağzına kadar doluyken inerse koca bir şelale fışkırır, teyzenin penceresine kadar sıçrar, teyze kızgın bakar ama leğeni geri vermez; "Leğen dolu!" yazar. Ama kedi sırılsıklam olur, Amca'ya kırgın bir bakış atar, silkelenir ve teyzenin penceresine kurumaya gider.

**Karar.** Beklemek ya da gitmek. Leğen doldukça ödül büyür, ama dolduğu anda süre başlar (teyze leğeni alacak) ve dolu leğene inmek kediyi, yani koşudaki tek "düşüşten kurtarma" sigortasını kaybettirir. Oyuncu kendine sorar: "Kedim hâlâ yanımda mı, kullanmadım mı? Rekoruma ne kadar kaldı?" Aynı kule, koşunun durumuna göre farklı oynanır.

**Ödül / bedel.** Yarı leğen: normal tam isabet. Dolu leğen: tam isabet ×2 (**onay ister**) ve kedi kaybı; kedi 5 kule sonra kurumuş, kabarık tüylerle geri döner (kedi kuralı değişikliği, **onay ister**). Leğeni ıskalamak (ortaya inmemek) normal iniş, bedel yok.

**Neden akılda kalır.** Kedinin o kırgın bakışı ve teyzenin "bak işte!" yüzü, oyuncunun kendi açgözlülüğünü komik bir aile sahnesine çevirir.

**Gereken.** PNG: leğen 3 kademe 1+3, uzanan teyze kolu 1, şelale sıçraması 2 kare, ıslak kedi 1, kabarık kurumuş kedi 1 → ~9. Ses: üç ayrı damla tınısı, şelale, teyzenin kısa homurtusu (kelimesiz), kedi miyavı. Kod: leğen seviye sayacı, tam isabet bölgesine leğen durumu bağlamak, kedinin geçici ayrılma/dönüş durumu. Zorluk: **orta**.

**Risk.** Leğen tam isabet noktasını kapatmamalı; iniş yüzeyi aynı kalmalı (leğen görsel olarak ayağın altına "girer", çarpışma değişmez). Seviyeler küçük ekranda okunmayabilir: su yüzeyi açık mavi bir parıltı çizgisiyle kalın gösterilmeli, ses de seviyeyi söylemeli. Kedi kaybı haksız hissettirmemeli: kedinin kulak yatırması önceden uyarır. Performans sorunu yok.

---

## 3. İlk Damlada Şemsiyeci

**Sahne.** İstanbul'da yağmurun ilk damlasıyla şemsiyecinin bitivermesi bilinen bir şakadır; bu kule o şakadır. Bulut kulenin üstüne gelir gelmez çatının sol kenarında, bacanın dibinde, kolunda bir deste katlı şemsiye taşıyan küçük bir seyyar satıcı belirir; şemsiyeleri sallar, sahneye "şemsiye, şemsiye" diye kısa bir mırıltı düşer. Satıcı çatının en uç köşesinde durur, yani Amca'nın ona ulaşması için kenara, tehlikeli bölgeye inmesi gerekir. Amca o kenara inerse satıcı bir şemsiyeyi açıp eline tutuşturur, Amca homurdanarak alır. Sonraki üç zıplamada Amca şemsiyeyle uçar: şemsiye inişte hafif paraşüt gibi açılır, inişi yumuşatır ve kenara düşen bir inişi çatıya geri çeker. Ama şemsiye yüzünü kapattığı için bu üç zıplamada tam isabet ateşi yanmaz. Üçüncü zıplamada bir rüzgâr şemsiyeyi ters çevirir, Amca elindeki iskelete şaşkın şaşkın bakar ve bir sonraki çatıda onu kediye bırakır; kedi iskeletin altına sığınır. Oyuncu ortaya inerse satıcı omuz silker, Amca ıslanarak normal oyuna devam eder.

**Karar.** Nereye ineceğini seçmek: kenar (riskli, ıskalarsan düşersin, ama sonraki üç zıplama güvenli) ya da orta (güvenli, tam isabet şansı korunur, ama koruma yok). Oyunda ilk kez "bu inişte kasıtlı olarak ortayı hedeflememe" kararı doğar; zor bir bölümün (sis, dar kuleler zarı) hemen önüne konursa karar daha da anlamlı olur.

**Ödül / bedel.** Şemsiye: 3 zıplama boyunca kenara yakın inişlerde yumuşak düzeltme (fizik değişikliği, **onay ister**), bu sürede tam isabet puanı yok (**onay ister**). Bedel: şemsiyeye ulaşmak için riskli kenar inişi.

**Neden akılda kalır.** Herkesin yaşadığı "yağmur başladı, şemsiyeci zaten oradaydı" anı ve ters dönen şemsiyeye bakan Amca'nın yüzü tanıdık ve paylaşılasıdır.

**Gereken.** PNG: satıcı 2 poz (sallıyor/uzatıyor), Amca şemsiyeli 2 poz (uçuş/iniş), ters dönmüş şemsiye iskeleti 1, kedi şemsiye altında 1 → ~6. Ses: şemsiye açılma "fıp", rüzgâr, satıcı mırıltısı (kelimesiz ya da tek kelime), şemsiye ters dönme "plak". Kod: satıcının kenar bölgesi tetiklemesi, 3 zıplamalık şemsiye durumu, iniş düzeltmesi ve tam isabetin kapatılması. Zorluk: **orta–zor** (iniş düzeltmesi fizik ayarı ister).

**Risk.** Kenar bölgesi çok dar olursa haksız düşüş artar: satıcının durduğu kenar bölgesi normal çatı payının içinde, ama tam kenardan biraz içeride olmalı. Şemsiyeli Amca'nın silueti büyüyünce iniş noktası okunmayabilir: şemsiye iniş sırasında yukarı kalkmalı, ayaklar ve gölge açık kalmalı. Satıcı bir insan figürü; mevcut teyze/kedi/karga üslubuna uyan çizgi film tarzında, gerçek bir kişiyi andırmadan çizilmeli. Performans sorunu yok.

---

## Favorim: Şimşek Pozu

Üçü arasında oyuna gerçekten yeni bir beceri katan tek senaryo bu: oyuncu ilk kez yalnız "ne kadar basayım" değil, "ne zaman basmaya başlayayım" diye düşünüyor ve mesafeyi bulutun ritmine oturtuyor. Bu karar tek dokunuşla kendiliğinden çıkıyor; yeni düğme, yeni kural anlatımı gerekmiyor, iki döngü izlemek yetiyor. Hiçbir haksız düşüş riski yok, çünkü şimşeği kaçırmanın bedeli sıfır; tek risk oyuncunun kendi açgözlülüğü. Ödülü de oyunun en paylaşılabilir şeyi: kişiye özel, köşesi kıvrık bir "uçan Amca" kartpostalı. Bakır Leğen koşu ortasında daha derin bir ikilem kuruyor ama kedi kuralına dokunduğu için onayı daha zor; Şemsiyeci ise en komik sahne ama fizik ayarı gerektiriyor. Şimşek Pozu en az onayla, en hızlı denenebilecek olanı.
