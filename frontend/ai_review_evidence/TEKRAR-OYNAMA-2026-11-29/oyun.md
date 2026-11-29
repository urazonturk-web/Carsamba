# Oyun tasarımı editörü: Kedi hangi koşulda "bir daha" dedirtir?

Bakış: döngü, ritim ve risk-ödül. Kaynaklar için bkz. arastirma.md.

## 1. Teşhis

1. **Döngü bir saniyeden kısa kapanıyor.** Crossy Road'da ölümden yeni koşuya bir iki dokunuş var; Andy Sum "bir kere daha" hissini buna bağlıyor. Döngü kısaldıkça her ölüm bir "deneme" olur, ceza değil.
2. **Her ölümün tek ve okunur bir nedeni var.** Flappy Bird'de tek değişken basma zamanı; kuş boruya değince neden öldüğünü oyuncu hemen bilir. Juul'a göre oyuncu ancak suçu üstlenince kurtuluşu da kendine yazar.
3. **Risk alma isteğe bağlı ve ödülü görünür.** Snow Bros'ta düşmanı hemen öldürmek yerine kartopunu bekletip zincir kurarsan gökten banknot yağar, ama kısa sürede kaybolur. Oyuncu her ekranda "güvenli mi, büyük mü" seçimini kendi yapar.
4. **Küçük hedef paketi koşuyu yeniden anlamlandırıyor.** Jetpack Joyride ve Alto aynı anda üç hedef açar; aynı parkur, farklı bir niyetle oynanır. Alto ekibi hedefleri bilerek "olumlu" seçti.
5. **Bol kaynak, düşük kota.** Superfrog'da kapıyı açmak için gereken jeton bölümdekinden hep az; oyuncu baskı hissetmeden keşfe çıkar. Fazlası bölüm sonu kumar makinesine gider.
6. **Ustalık ritmi zorlukla birlikte büyüyor.** Super Mario Bros ilk bölümde hiç yazı göstermeden öğretir, sonra aynı hareketi daha sıkışık yerde ister. Sum da Crossy Road'da zorluk eğrisinin uzun vadede tuttuğunu söylüyor.
7. **Kıl payı başarı, kontrol oyuncudayken heyecan veriyor.** Clark (2009) "az kalsın"ın oynama isteğini artırdığını, ama yalnız kontrol oyuncudayken, buldu. Bir yarış oyunu deneyi ise kıl payı kaybın pişmanlık getirdiğini gösterdi; yani kıl payını kazançta göstermek daha güvenli.
8. **Toplananlar oyunun görünüşünü değiştiriyor.** Crossy Road'da yeni karakter dünyanın rengini ve sesini değiştirir. Koleksiyon sadece sayı değil, bir sonraki koşunun nasıl görüneceği.

## 2. Kedi ile eşleme

1. **Ritmi bozmayan kedi:** Kedi hiçbir zaman ölüm ile yeni koşu arasına girmez; oyuncu dokunur, amca başlangıç kulesinde, kedi zaten yanında gerinir. His: "hiç durmadım".
2. **Okunur kedi:** Kedi her zaman ulaşılabilir kulede durur ve ıskada sadece bakar. Oyuncu düşüşün sebebini basış süresinde görür, kedide değil.
3. **Kedi zinciri (risk-ödül):** Kedili kulelere arka arkaya inersen kediler sırayla uyanıp peşinden gelir, zincir sayısı amcanın arkasında görünür. Zincir 3 olunca bir cumbadan iki saniyelik bir ikram uzanır; oyuncu "bir kule daha riske edeyim mi" diye düşünür.
4. **Kedi tek, olumlu hedef:** İki kule ileride bekleyen kedi, görev listesi yerine geçer. Oyuncu ister güvenli kuleye, ister kediye zıplar; kaçırınca hiçbir şey kaybetmez.
5. **Kedi bol, ödül kotası düşük:** Kedi defterinde yeni sayfa için tek kediyle tanışmak yeter, ama çatılarda her zaman birkaç kedi vardır. Oyuncu keşfi baskısız yapar.
6. **Uzakta zor kedi:** İlk kulelerde kediler yakın ve geniş çatılarda; ileride kedi daha dar bacada uyur. Oyuncu ustalaştıkça kedi de "daha çok cesaret ister".
7. **Kenarda irkilen kedi:** Kulenin en ucuna inince kedi zıplar, kısa bir titreşim gelir. Kıl payı kazancın ödülü olur, kaybın değil.
8. **Kedi rengi şehri boyar:** Belli bir kediyle tanışınca o koşuda sabah ışığı, ya da martılar yerine kedilerin sesi duyulur. Koleksiyon bir sonraki koşunun havasını değiştirir.

## 3. Öldürenler

- **Ritmi kesen kedi:** Ölümden sonra kedi konuşması, uzun tost ya da animasyon beklemek döngüyü bir saniyenin üstüne çıkarır.
- **Kurtaran kedi:** Ölümü geri almak risk-ödülü yok eder; düşmenin bedeli kalmayınca dikkatli zıplamanın da anlamı kalmaz. Kullanıcı bunu denedi ve beğenmedi.
- **Kural değiştiren kedi:** "Gri kedide zıplama ters" gibi kurallar oyuncunun öğrendiği tek değişkeni (basma süresi) bulandırır.
- **Zorunlu kedi:** Kediye inmeden puan alamamak, hedefli tur gibi koşuyu bir sınava çevirir.
- **Sürekli kedi:** Her kulede kedi olursa zincir ve keşif değerini kaybeder; kıtlık önemli.
- **Engel kedi:** Kedinin kule yüzeyini kaplaması ya da inişi kaydırması ölümü "haksız" yapar.

## 4. Seçim

1. **Kedi zinciri (3):** Tek dokunuşa yeni kural eklemeden, oyuncuya her kulede küçük bir risk kararı verir. Snow Bros'u tekrar oynatan şey tam bu: güvenli yolla büyük yol arasındaki seçim.
2. **Kenarda irkilen kedi (7):** Kıl payının heyecanını cezasız verir ve kontrol hep oyuncudadır. Çok kısa ve okunurdur, ritmi kesmez.
3. **Ritmi bozmayan, okunur kedi (1 + 2):** Bu bir özellik değil, diğer her şeyin şartıdır. Kedi döngüyü yavaşlatırsa ya da ölümün suçlusu olursa hiçbir kedi fikri tekrar oynatmaz.
