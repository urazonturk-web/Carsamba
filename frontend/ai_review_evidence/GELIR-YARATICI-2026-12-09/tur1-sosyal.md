# Tur 1 — Sosyal / topluluk editörü (2026-12-09)

Odak: bir oyuncunun aldığı ya da kazandığı şeyin başka oyunculara dokunması. Davet ödülü yok. Her fikirde satın alma, mahallede olan bir olay olarak kurgulandı; ödeme ekranı yalnız onaylama aracıdır.

---

## 1. Askıda Çay

**An (saniye saniye)**
1. Oyuncu "Amcaya çay ısmarla" köşesine gelir; çaycı çırağı tepside iki bardakla durur: "Biri Amcaya, biri askıya mı?"
2. "Askıya bırak"a basar; Apple onayı biter bitmez çırak bardağı mahalle kahvesinin camındaki askı panosuna asar, pano hafifçe sallanır, bardak tıngırdar.
3. Oyuncu yalnız iki şey seçer: hangi hava için (yağmur, kar, lodos, fark etmez) ve hazır bir not ("Üşüme Amca", "Bir soluklan", "Kar yağıyor, yavaş"). Serbest yazı yok.
4. Günler sonra Ankara'da ya da Lizbon'da tanımadığı biri, gerçek İstanbul'da kar yağarken oyunu açar ve 23. kuleye zıplar.
5. Çatının kenarında küçük bir tabure ve üstünde buğusu tüten ince belli bir bardak görür; altında not kartı: "Kadıköy'den biri bıraktı: Kar yağıyor, yavaş."
6. Amca inince oyuncu basmadığı sürece 1 saniye durur, bardağı alır, hüpletir; bıyığı buğulanır, "Hıh." der. Zıplamaya etkisi yok, yalnız an.
7. Ekranın altında tek düğme belirir: "Bardağı geri yolla" (tek dokunuş, bedava). Dokunursa çaycının boş bardağı tepsiye koyduğu "tık" sesi çalınır.
8. Askıyı bırakan oyuncuya bildirim gider: "Çayın içildi. Kar altında, 23. kulede, Ankara'dan bir Amca. Bardak geri geldi."
9. Oyuncu kahvenin camına bakınca askıda boş bardaklar dizisini görür; her biri bir şehir ve hava etiketi taşır: "Lizbon · yağmur", "İzmir · lodos".
10. 10 bardak dolunca kahveci camın üstüne kendi el yazısıyla bir tabela asar (oyuncunun kahvesine özel). Tabelanın kartpostalı paylaşılabilir: "Benim çaylarım 10 şehirde içildi."

**Neden öder / geri gelir**
- Mevcut "çay ısmarla" desteği şu an tek yönlü bir bağış hissi veriyor; askı onu bir başkasına ulaşan, geri dönüşü olan bir şeye çevirir. Para, iyilik hikâyesi için verilir, avantaj için değil.
- Geri gelme nedeni bildirimdir: "çayın içildi" mesajı oyuncuyu kahveye, oradan da oyuna döndürür. Kar ya da yağmur günü askıların içilme hızı artar; gerçek hava oyuna yeniden çağırır.
- Alan taraf için de dönüş nedeni var: bir çay bulan oyuncu, kendisine bırakılanı biliyor; "ben de bırakayım" isteği doğal olarak doğar (zorlama yok, ödül yok).

**Neden paylaşır**
- İçen taraf: çatıda bulunan ikramın ekran görüntüsü kendiliğinden paylaşılır ("oyunda biri bana çay bırakmış").
- Bırakan taraf: kahve camındaki şehir etiketli bardak dizisi ve 10'luk tabela kartpostalı. Askıda ekmek / askıda çay geleneği Türkiye'de zaten bilinen ve sevilen bir şey; dünya kitlesi için de "Istanbul's suspended tea" kendini anlatan bir hikâye.

**Kural riski**
- Apple 3.1.1: hediye etmeye izin var, ama hediye edilen şey uygulama içi satın almaya uygun olmalı, iadesi yalnız alana değil satın alana yapılır ve takas edilemez. Burada alıcı somut bir ürün almıyor; satın alan oyuncu bir tüketilebilir ürün alıyor (askı + kendi kahve camı koleksiyonu), karşı tarafa giden yalnız bir görsel an. Tasarım bu çizgide tutulmalı: alıcıya kalıcı bir eşya ya da para birimi verilmez.
- Bağış kuralı: "askı" bir hayır kurumuna bağış gibi sunulmamalı; metin "oyunda birine çay bırak" olmalı, "yardım" ya da "bağış" kelimesi kullanılmamalı.
- Kötüye kullanım: serbest metin yok (hazır notlar), konum yalnız semt/şehir düzeyinde ve oyuncu kapatabilir; kimlik yok. Çocuk kullanıcı riski düşük çünkü iletişim kanalı yok, "geri yolla" tek yönlü bir sinyal.
- Askılar boş kalabilir (az satış dönemi): sunucu bekleyen askıyı ancak gerçekten bir oyuncu bulunca harcar; bulunmazsa sıra uzar, kaybolmaz. Bırakanın "içildi" bildirimi bazen günler sürebilir; bu beklenti metinde söylenmeli.
- Sahte "içildi" üretmemeli: sistem dürüst kalmalı, aksi halde güven ve hikâye ölür.

**Maliyet**
- Sunucu gerekir ama küçük: bekleyen askı kuyruğu (hava etiketi, not kimliği, şehir) + içilme olayı + bildirim. CloudKit herkese açık veritabanı ya da tek bir küçük sunucusuz işlev yeter. Push bildirimi için mevcut altyapı yoksa eklenmeli.
- Sanat: tabure + bardak + buğu, kahve camı askı panosu, 10'luk tabela. Ses: hüpletme, bardak tıkı (kullanıcının "satılan şey ses olabilir" tohumuyla da uyumlu: bardak sesi kahvede duyulur).
- Fizik/puan/kamera değişikliği yok; Amca'nın 1 saniyelik çay duruşu oyuncu dokunursa iptal olur.

---

## 2. Çamaşır İpi Rekoru

**An (saniye saniye)**
1. Oyuncu bir koşuda 47. kuleye kadar gelir ve düşer; terlik camı çatlatır.
2. Menüde karşı pencereden Teyze uzanır: "Rekorunu ipe asayım mı?" Oyuncunun en iyi kulesine iki çatı arasına bir çamaşır ipi gerilir.
3. İpe ne asılacağı satın alınan şeydir: Amca'nın çizgili pijaması, kocaman bir fanila, renkli yün çoraplar, Teyze'nin el örgüsü yeleği, havada uçuşan kâse peçetesi. Her takımın kendi rüzgâr sesi var (pijamanın "flap"ı ile yün çorabın "fıs"ı farklı).
4. Bu ip, Game Center arkadaşlarının oyununda tam o kulede görünür: arkadaş 46. kuleden zıplarken iki çatı arasında oyuncunun pijamasını görür, mandalda küçük bir isim etiketi sallanır.
5. Arkadaş ipi geçerse Amca havada pijamaya takılır gibi bir an çeker (yalnız görsel), çamaşır yere uçar; ekranda "Ayşe'nin pijamasını indirdin" yazar.
6. Ayşe'ye bildirim gider: "Mehmet senin pijamanı 48. kulede indirdi." Ayşe'nin menüsünde Teyze camdan bağırır: "Pijaman sokakta!" ve ip boş sallanır.
7. Ayşe ipi yeniden asmak için rekorunu geçmek zorunda; yeni rekorda Teyze yeni ipi daha yukarıya gerer.
8. Gerçek İstanbul'da lodos estiği günlerde bütün ipler sallanır; çok güçlü lodosta bazı çamaşırlar kendiliğinden uçar ve bir arkadaşın penceresine konar: "Lodos, Ayşe'nin çorabını senin balkonuna getirdi." Bu çorap, sahibine "geri ver" diye bir dokunuşla gönderilebilir.
9. Her mevsimde ip üstü farklı (karda çamaşırlar donar ve kaskatı durur, yağmurda damlar), yani aynı ürün dört mevsimde dört ayrı görünüm verir.

**Neden öder / geri gelir**
- Kozmetik ama yalnız sende değil, arkadaşının yolunda duruyor. "Ne giydiğin" yerine "neyin ipte asılı olduğu" mahalle mizahına oturuyor: insanlar komik çamaşırı arkadaşlarına göstermek için alır.
- Geri gelme: "pijaman indirildi" bildirimi en güçlü rekabet çağrısıdır, ama kıyas tablo değil bir mahalle sahnesi. Lodos günleri ayrıca kendiliğinden bir dönüş nedeni.
- Avantaj yok: ip rekoru gösterir, zıplamayı değiştirmez.

**Neden paylaşır**
- "Pijamanı indirdim" anının ekran görüntüsü / kısa kaydı kendiliğinden arkadaş grubuna gider; aynı mizah dili Türkiye'de herkesin bildiği bir mahalle sahnesi.
- Lodosun çorabı balkona getirmesi rastlantısal ve komik; paylaşılan "bak ne geldi" anı.

**Kural riski**
- Apple: arkadaşlara görünen kozmetik sorun değil; satın alan kendisi için alıyor, hediye yok. Ücretli ürün yalnız görünümdür.
- Arkadaş grafiği: Game Center arkadaş listesine erişim izni ister; reddedilirse ip yalnız hayalet yarış rakiplerinde görünür. Ad gösterimi Game Center takma adıyla sınırlı.
- Kötüye kullanım: sahte rekorla rakibin ipini indirme. Rekorlar Game Center'dan gelir; uç değerler (fizik olarak imkânsız skor) istemci tarafında yok sayılmalı.
- Bedensel mizah sınırı: iç çamaşırı esprisi Teyze'nin bakış açısından, sevimli ve kapalı kalmalı (fanila, pijama, yün çorap); küçük kullanıcılar için uygun.
- Fizik/kamera: ipe takılma anı yalnız görsel olmalı; hız ya da yay değişirse "onay ister".

**Maliyet**
- Sunucu az: Game Center arkadaş skoru zaten var; ek olarak oyuncunun seçtiği çamaşır takımının kimliği ve "indirildi" olayları için küçük bir kayıt (CloudKit herkese açık veritabanı yeter). Bildirim için push gerekir.
- Sanat: ip, mandal, her takım için 4 mevsim varyantı (kar/kış/sonbahar/yağmur kuralıyla uyumlu), uçuşma animasyonu, takım başına bir rüzgâr sesi.

---

## 3. Vapur Seferi (mahallenin ortak hedefi)

**An (saniye saniye)**
1. Menüde Boğaz'ın üstünde bir vapur iskelede bekliyor; bacası tüter, gişenin üstünde bir tabela: "Sıradaki sefer: Üsküdar → Ortaköy. Kalkış için 1.000.000 kule."
2. Dünyanın her yerindeki oyuncuların zıpladığı her kule vapuru bir kürek darbesi kadar ileri iter; menüde vapur gerçek zamanlı olarak yavaşça ilerler, dalgaların üstünde.
3. Oyuncu gişeye dokunur; gişedeki memur bilet kesme zımbasını "çıt" diye vurur. Bilet satın alınır ve oyuncunun Amca'sı (kasketiyle, kedisiyle) güvertedeki bir banka oturur, simit atar martılara.
4. Bedava oynayanlar da vapuru iter; biletsizler iskelede el sallar, biletliler güvertededir. Kimse dışarıda bırakılmaz, bilet yalnız "yolcu olmak"tır.
5. Gerçek İstanbul'da sis varsa vapur yavaşlar ve her birkaç dakikada bir bütün oyuncuların menüsünde aynı anda kalın, uzun bir sis düdüğü çalar. Karda güverte beyazlaşır, yağmurda yolcuların şemsiyeleri açılır.
6. Sefer tamamlandığında vapur Ortaköy'e yanaşır; o an oyunu açık olan herkesin ekranında aynı anda vapur düdüğü üç kez öter ve iskeleye yolcular iner.
7. Biletliler o seferin kartpostalını alır: sefer numarası, tarih, o günün gerçek havası ve güvertedeki Amca kalabalığı içinde kendi Amca'sı işaretli. Bu kartpostal başka hiçbir zaman çıkmaz.
8. Yolcu, düdük sesini kendi oyununda tam isabet sesi olarak kullanma hakkı kazanır (her sefer başka bir düdük: eski buharlı, yeni dizel, sisli gün düdüğü).
9. Sonraki sefer başka iki iskele arasında başlar; seferler kartpostal semtlerini takip eder, böylece semt durakları ile ortak hedef birbirine bağlanır.

**Neden öder / geri gelir**
- Bilet "bir şeye ortak olmak" için alınır: o seferin yolcusu olmak, o günün havasında, tek seferlik kartpostal ve tek seferlik düdük. Kullanıcının "satılan şey ses olabilir" tohumu burada kendiliğinden bir hikâyeye bağlanıyor: ses, vapurda olduğunun kanıtı.
- Geri gelme: vapurun nerede olduğunu görmek, varış anında düdüğü canlı duymak, sisli günde ortak düdük. Gerçek hava her gün sefere farklı bir ruh hâli verir.
- Her oyuncunun her kulesi sayıldığı için bedava oyuncunun da katkısı görünür; topluluk duygusu ödeme duvarına dönüşmez.

**Neden paylaşır**
- "Vapur yanaşıyor, 2 dakika kaldı" anı: herkes aynı anda bekler, arkadaşa "aç oyunu, düdük çalacak" yazılır. Bu, davet ödülü değil gerçek bir canlı olay.
- Sefer kartpostalı tarih ve hava taşıdığı için koleksiyon ve övünç nesnesi ("5. sefer, karlı gün, ben oradaydım").

**Kural riski**
- Apple: bilet tüketilebilir ya da sefer başına tek seferlik ürün; ödül kozmetik ve ses. Şans unsuru yok, olasılık göstermeye gerek yok. Hediye yok.
- "Süreli fırsat" baskısı: sefer bitmek üzereyken "son bilet" baskısı yapılmamalı; biletler sefer boyunca açık kalır, sayaç sahte aciliyet üretmemeli.
- Kötüye kullanım: bot/hileli kule sayıları vapuru şişirebilir. Sunucu oyuncu başına makul üst sınır uygular (bir koşudan gelen kule sayısı fizik olarak sınırlı).
- Eşzamanlı düdük bildirim olarak değil yalnız oyun açıkken çalmalı; gece saatlerinde ses varsayılan kapalı (gece pijama anıyla uyumlu).
- Düdük sesinin tam isabet sesi olarak kullanımı ses değişikliğidir, fizik/puan değişmez.

**Maliyet**
- Sunucu gerekir: küresel kule sayacı (yüksek yazma sıklığı; istemci kuleleri biriktirip koşu sonunda tek seferde yollar), sefer durumu, yolcu listesi (yalnız kimlik + Amca görünümü). Küçük bir sunucusuz sayaç ya da CloudKit herkese açık kayıt + toplama yeter; canlı varış anı için menüde düzenli yoklama yeterli, sürekli bağlantı gerekmez.
- Mevcut gerçek hava altyapısı yeniden kullanılır.
- Sanat: vapur, iskeleler (kartpostal semtleriyle aynı), güverte kalabalığı (Amca görünümleri yeniden kullanılır), sefer kartpostalı şablonu, düdük sesleri.

---

## Tek favorim: Askıda Çay

Neden: satın almanın kendisi bir iyilik hikâyesi ve bu hikâye İstanbul'un gerçek bir geleneğinden geliyor; dünyanın hiçbir oyununda bu yok. Mevcut "Amcaya çay ısmarla" kutusunun üstüne kurulduğu için ürün dili zaten oyunda var, sıfırdan para birimi ya da dükkân gerekmez. Gerçek havayla bağlantılı (kar gününe bırakılan çay), avantaj satmaz, iki tarafın da paylaşacağı bir an üretir (bulan: "bana çay bırakmışlar"; bırakan: "çayım 10 şehirde içildi"). Sunucu ihtiyacı üç fikrin en küçüğü: bir kuyruk ve bir bildirim.
