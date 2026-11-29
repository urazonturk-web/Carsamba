# Oyuncu ve test editörü — Amaç + gelir (Claude, 2026-11-29)

Bakış: Otobüste 3 dakika oynayan sıradan oyuncu. Ne görüyor, ne istiyor, ne yaparsak oyunu siliyor? Kaynak numaraları `arastirma.md` listesine işaret ediyor. Satın alma oranları için doğrulanmış kaynak yok; oranlar tahmin.

## 1. Para birimi: oyuncu ne hissetmeli?
- **"Ben yaptım" hissi:** Jeton bir şansın değil, iyi atlayışın sonucu olmalı. Kenara kıl payı inip jetonu aldığımda, kediden daha çok ben sevinmeliyim.
- **Hemen anlaşılmalı:** İlk koşuda ilk jeton geldiğinde tek satırlık bir ipucu yeter: "Jeton: iyi iniş ve cesur atlayış." Açıklama ekranı olmamalı.
- **Ölünce kaybetmemeli:** Toplanan jeton düşünce silinirse oyuncu cezalandırıldığını hisseder ve yeniden başlamak acı verir. Jeton cebinde kalmalı, puan sıfırlanmalı.
- **Kenar jetonu yem değil, seçim olmalı:** Çatı ucundaki jeton beni bilerek risk almaya çağırıyor; kaçırınca hiçbir şey kaybetmiyorum. Jetona uzanırken ölürsem bu benim seçimimdi, oyunun tuzağı değil.

## 2. Dükkân: sıradan oyuncu ne alır?
- **Kendi kedisi:** En güçlü istek kedi defterinde tanıştığım kedinin "benim" olması. Her koşu başında beni bekleyen bir kedi, oyunu açmak için bir sebep.
- **Gülünç olan:** Gaz rengi ve sesi (vapur düdüğü) en ucuz ve en çok gösterilen ürün olur. Öğrenci oyuncu bunu ister, çünkü arkadaşına gösterir.
- **Tanıdık İstanbul:** Simitçi tablası ve kaptan şapkası İstanbullu ve gurbetçi oyuncu için nostalji. Turist için paylaşım kartı çerçevesi bir hatıra.
- **İlk alışveriş erken olmalı:** İlk 10-15 dakikada bir şey alamazsam dükkân bana göre değilmiş gibi gelir. 100 jetonluk kasket bu kapıyı açar.

## 3. Gerçek para: oyuncu neye para verir, neye kızar?
- **Verir (kalıcı, açık):** Bir kez alınan "Jeton kesesi" ya da beğendiği tek bir kıyafet. Crossy Road'da kalıcı karakterler 0,99 $ [1]; Hall'a göre kalıcı ürün "bağ kurduruyor" [2].
- **Verir (destek):** Oyunu seven ve reklam görmeyen oyuncu çayı ısmarlar. Bu zaten var ve kalmalı.
- **Kararsız kalır (ödüllü reklam):** Oyun sonunda "jetonu ikiye katla" teklifi kapatılabilir olduğu sürece kabul edilir. Her ölümde önüme gelirse sinir olurum.
- **Kızar:** "Fiyatı gör" demek için ekranın açılması, ürünün yarısının gizli olması ya da rastgele çıkması. Apple da parayla alınan rastgele ürünlerde olasılıkların gösterilmesini istiyor [12].

### Oyuncuyu oyunu sildirecek şeyler (test listesi)
1. Ölümden sonra reklam ya da bekleme: önceki araştırmanın 1 numaralı kuralı (anında yeniden başlama) bozulur.
2. "Devam etmek için izle ya da öde": Ölüm artık benim suçum olmaz ve rekor tablosu anlamını yitirir.
3. Açılışta, koşu ortasında ya da üst üste satış penceresi. Önceki kural: ilk 3 oyunda satış önerisi yok, oturum başına en fazla bir öneri.
4. Fizik ya da puan avantajı satmak: Parayla alınan rekor, hayalet yarışı ve "Meydan oku" özelliğini öldürür.
5. Jeton ekonomisinin "sıkılması": İlk ürün kolay, sonra fiyatlar 10 kat artıyorsa oyuncu kandırıldığını hisseder. Artış yavaş ve tahmin edilebilir olmalı.
6. Sahte indirim, geri sayım, "arkadaşın aldı" baskısı ya da çocuğu satın almaya iten dil.
7. Satın alımın kaybolması: Telefon değişince ürün gelmiyorsa tek yıldızlı yorum gelir. Geri yükleme şart [12].

## 4. Denge: oyuncu açısından süreler (tahmin)
- **İlk ürün, ilk oturum:** 5-10 koşuda kasket alınmalı. Daha uzun sürerse dükkânı unuturum.
- **Koleksiyonun çoğu, birkaç hafta:** Her gün birkaç koşuyla ayda bir kedi ya da büyük kıyafet ritmi tatmin eder. Günler sürecek bir ürün yalnız uzun hedef olarak, "tam kıyafet" gibi bir üründe kalmalı.
- **Para ödeyen ne alır:** Zaman alır, ustalık almaz. Ödeyenle ödemeyen aynı rekora aynı zorlukla koşmalı.

## 5. Örnekler: oyuncu gözüyle
- **Crossy Road:** Hiç para vermeden oynayabildim ve video izlemek benim seçimimdi [1]. Karakterlerin çoğu oynayarak açıldı.
- **Alto:** iOS'ta tek seferlik ücret ödedim, sonra hiçbir şey satılmadı [6]. Saygı duyulan bir marka bırakıyor, ama ücretsiz oyuncu kazanmıyor.
- **İtibar yakan desen:** Ölüm sonrası ara reklam ve "reklamı kaldır" pazarlığı hiper-casual türde yaygın; analiz edilen 34 oyunun yarısı bu teklifi sunuyordu [11]. Oyuncu bu deseni tanıyor ve aynı türden bir oyun daha sildiği yer burası.

## 6. İlk sürüm: test için en küçük paket
1. Jeton ve sayaç: İlk koşuda tek satırlık ipucu; oyun sonu kartında "bu koşu / kesende" satırı.
2. 6 ürünlü dükkân: İlk ürün 100 jeton; her ürünün oyundaki önizlemesi tek dokunuşla görünür.
3. Bir kedi evlat edinme: Tanıştığın kediyle 5 karşılaşmadan sonra açılır.
4. Tek kalıcı satın alım (jeton kesesi) ve "Satın alımları geri yükle" düğmesi.
5. TestFlight sınaması: 5 kişiye "ilk ürünü kaçıncı koşuda aldın, neyi istedin, neye kızdın?" diye sorulur; ölçüm cihazda kalır.
