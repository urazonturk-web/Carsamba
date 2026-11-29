# Oyun tasarımı editörü — Amaç + gelir (Claude, 2026-11-29)

Zemin: Zıplama fiziği değişmiyor ve ölüm oyuncunun suçu olarak kalıyor. Zorunlu görev, bekletme ve kurtaran kedi yok. Kaynak numaraları `arastirma.md` dosyasındaki listeye işaret ediyor.

## 1. Para birimi: **Jeton** (eski İstanbul vapur jetonu)
- **Neden jeton:** Ortası delik, pirinç renkli eski vapur jetonu hem İstanbul'a ait hem de bir bakışta para olarak okunuyor. "Mama" ya da "hamsi" seçmedik, çünkü mama toplama daha önce denendi ve beğenilmedi; jeton bir görev değil, iyi atlayışın yan ürünü.
- **Kural:** Jeton yalnız ustalıktan gelir, puandan ayrıdır ve ölünce kaybolmaz. Koşu boyunca topladığın her şey cebinde kalır.
- **Kusursuz iniş, +1:** Kule ortasına tam inince çatı kiremidinden küçük bir jeton "tın" sesiyle sekip sayaca uçar. Seri kusursuzda 3.'den itibaren +2.
- **Kıl payı kenar inişi, +3:** Ayak kulenin son %12'lik payına inerse (kodda `ratio <= 0.12 || ratio >= 0.88`) kenarda bir jeton parlar. Amca kollarını açıp sallanırken jeton ayağının dibinden alınır, kedi varsa irkilir.
- **Zor atlayış, kule başına +2:** Tek sıçrayışta iki ya da daha fazla kule geçilirse (`towersCrossed >= 2`) her ek kule için jeton havada iz bırakarak sayaca akar. Üç ve üzeri kulede "ohbe" anıyla birlikte +5 bonus.
- **Belirli yerler: kenar jetonu:** Bazı kulelerin çatı ucunda (kabaca 6-8 kulede bir) önceden görünen bir jeton durur. Ona ulaşmak için bilerek uzun basıp kenara inmen gerekir; kaçırırsan ceza yok. Bu, önceki araştırmadaki isteğe bağlı risk ve ödül koşuluna (Snow Bros) uyuyor.
- **Kedili kule, +2 (kedi başına koşuda bir kez):** Kediye yakın inince kedi uyanır ve patisiyle bir jetonu amcaya doğru iter. Kedi yalnız seyirci; inişi kolaylaştırmaz.
- **Rekor kulesi, +10:** Rekor bayrağı olan kuleyi geçince küçük bir jeton yağmuru olur. Ritmi bozmaması için bu an 0,6 saniyeyi geçmemeli.
- **Ekranda:** Sağ üstte küçük bir jeton sayacı olur; oyun sonu kartında "Bu koşu: 23 jeton · Kesen: 412" satırı çıkar. Yeniden başlama düğmesi yine anında gelir.

## 2. Dükkân: "Mahalle Bakkalı" (gardırop + kedi köşesi)
- **İlke:** Her şey yalnız görünüş; fiyat açıkça yazılı, rastgele kutu yok. Her ürün oyunda bir anı süslüyor (iniş, kenar, gaz, paylaşım kartı) ve ürünü oyuncu o anda görüyor.
- **Kedi nasıl amaç olur: "evlat edin":** Kedi defterindeki bir kediyle 5 kez karşılaşınca kedi "seni tanıyor" olur ve jetonla evlat edinilebilir. Evlat edinilen kedi başlangıç kulesinde bekler, istersen amcanın omzunda ya da sepetinde gelir; temiz inişte kuyruk kaldırır, kenarda irkilir, fizikte hiçbir şey değişmez.
- **Uzun hedef:** Bütün kedileri evlat edinmek ve mahalleyi tamamlamak, sonsuz zıplamaya bir "koleksiyon" amacı ekliyor. Crossy Road'da karakterler bu işi görüyor ve Hall karakterin bağ kurdurduğunu söylüyor [2].

### İlk 10 ürün (jeton fiyatları ilk tahmin; denge için bkz. bölüm 4)
| # | Ürün | Tür | Fiyat | Neden "bunu istiyorum" |
|---|---|---|---|---|
| 1 | Yağmur kasketi her havada | Şapka (mevcut çizim) | 100 | İlk koşularda alınabilir; "ilk alışverişi" öğretir. |
| 2 | Gündüz pijaması (gece külahı + terlik) | Aksesuar (mevcut çizim) | 200 | Komik gece anını her zaman görmek; sıfır yeni çizim. |
| 3 | Gaz rengi: turşu yeşili | Efekt | 250 | Oyunun mizah imzası; arkadaşa gösterilir. |
| 4 | Gaz sesi: vapur düdüğü | Ses | 300 | Duyulunca güldürür; hayalet yarışta fark edilir. |
| 5 | Vapur kaptanı şapkası | Şapka | 400 | Boğaz kimliği; paylaşım kartında statü. |
| 6 | Kart çerçevesi: eski vapur bileti | Paylaşım | 400 | Rekoru paylaşan için farklılaşma. |
| 7 | İlk kedi evlat edinme (Tekir) | Kedi | 600 | Defterde tanıştığın kedi senin olur; her koşu başında seni bekler. |
| 8 | Kediye atkı | Kedi aksesuarı | 250 | Kendi kedini süslemek; ucuz ve sevimli. |
| 9 | Simitçi tablası (başta simit tepsisi) | Aksesuar | 800 | İstanbul ikonu; kenara inişte tepsi sallanır. |
| 10 | Tam kıyafet: simitçi | Kıyafet (tüm pozlar) | 1.500 | Uzun hedef; en pahalı ve en görünür ürün. |

## 3. Gerçek para
- **Jeton paketi satma (ilk sürümde):** Hipster Whale jeton satmaktan vazgeçip karakteri doğrudan sattı [2]. Biz de aynısını yapıyoruz: gerçek parayla ürünün kendisi ya da kalıcı bir hızlandırıcı satılıyor, jeton paketi satılmıyor.
- **"Jeton kesesi" (kalıcı x2 jeton), ~1,99-2,99 $ (≈59,99-99,99 TL, tahmin):** Alto'nun Android sürümündeki jeton ikileyiciyle ve Crossy Road'un 3,99 $'lık paketiyle aynı mantık [1][7]. Bir kez alınır, geri yüklenir ve hiçbir şeyi kilitlemez.
- **Doğrudan ürün, 0,99 $ (≈29,99 TL):** Dükkândaki her ürünün yanında "jetonla" ve "hemen al" seçenekleri olur. Crossy Road'da karakterler 0,99 $ [1].
- **Kurucu paketi, ~4,99 $ (tahmin):** Yalnız parayla alınan "Kurucu" kaptan kıyafeti, jeton kesesi ve çay rozeti birlikte verilir. Satış ilk 3 ay sürer, sahte geri sayım kullanılmaz.
- **Sezon ve kartpostal setleri, set başına 1,99 $:** Her yeni durak ya da mevsim için 3 parçalı kalıcı set satılır. Aynı parçalar jetonla tek tek de alınabilir.
- **Ödüllü reklam (ikinci adım):** Oyun sonunda isteğe bağlı "jetonları ikiye katla" teklifi olur, günde en fazla 3 kez ve dirilme olmadan. Kaynakların önerdiği aralık günde 1-5 [16][17].
- **"Reklamı kaldır":** Zorunlu reklam olmadığı için kaldırılacak bir şey yok. Bu yüzden satılmaz; ödüllü reklamı seven oyuncu için jeton kesesi zaten aynı işi görür.
- **ASLA:** Parayla ya da reklamla dirilme ya da "devam et" yok; her ölümde ara reklam, enerji ya da bekleme süresi, sahte indirim olmaz. Fizik ya da puanı etkileyen ürün, parayla açılan rastgele kutu ve süresi dolan para da olmaz.

## 4. Denge (hepsi tahmin; ilk sürümde ölçülmeli)
- **Varsayım:** Ortalama bir koşu ~15-25 kule sürer ve 10-20 jeton getirir; gerçek koşu uzunluğu bilinmiyor, ölçülmeli. Usta oyuncu kenar ve çoklu atlayışla bunun 2-3 katını kazanır, bu da ustalığı ödüllendirir.
- **İlk ürün:** 100 jetonluk kasket, ilk oturumda 5-10 koşuda (kabaca 10-15 dakika) alınır. Erken bir alışveriş, dükkânı ve koleksiyon amacını öğretir.
- **Çoğu:** İlk 10 ürün toplam ~4.800 jeton tutar. Günde 10 koşuyla bu ~3-4 hafta eder; jeton kesesiyle süre yarıya iner. Para ödeyen oyuncu yalnız zamanı kısaltır, ustalık ya da puan satın almaz.

## 5. Örnekler
- **Crossy Road (iyi örnek):** Karakter koleksiyonu, yolda jeton, saatli hediye, 0,99 $ karakterler ve isteğe bağlı video var; hiç para vermeden oynanabiliyor [1]. Ödül makinesi rastgele, ama makineye jetonla giriliyor [5].
- **Alto (iyi örnek):** iOS'ta ücretli, reklamsız ve satın alımsız; jetonla yalnız oynayarak kazanılan eşyalar alınıyor [6]. Saygın marka bu sadelikten geliyor.
- **Stack ve Spring Ninja (Ketchapp):** Bas-bırak türünde görünüş listesi olağan [8]; Ketchapp'in modeli reklama dayalı [10]. Byzantion'un farkı mekanikte değil; adı olan kedilerde, İstanbul duraklarında ve kandırmayan bir dükkânda.

## 6. İlk sürüm (en fazla 5 madde)
1. Jeton: kusursuz, kenar, çoklu kule, kedi ve rekor kulesi kaynakları; sayaç ve oyun sonu satırı.
2. Mahalle Bakkalı: mevcut çizimlerle 6 ürün (kasket, pijama, iki gaz, kart çerçevesi, kediye atkı).
3. Kedi evlat edinme: bir kedi (Tekir), 5 karşılaşma ve 600 jeton; başlangıç kulesinde bekler.
4. Tek kalıcı satın alım: "Jeton kesesi" (x2, ~1,99 $); çay ısmarla olduğu gibi kalır.
5. Ölçüm: koşu başına jeton ve ilk alışveriş zamanı cihazda sayılır; fiyatlar buna göre ayarlanır.
