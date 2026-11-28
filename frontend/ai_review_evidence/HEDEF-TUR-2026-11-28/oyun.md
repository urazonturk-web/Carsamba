# OYUN editörü — hedef turu (2026-11-28)

## A) KAVRAMLAR
1. **Vapura yetiş:** Boğaz'da arka planda giden vapurdan önce her iskeleye var; on iki ayaklık tarifeyi damgalat. (harita/yolculuk + zamana karşı)
2. **Adresi bul:** Amcanın cebindeki mektubu tarifi verilen pencereye ("köprüden sonraki ikinci cumbalı ev") kusursuz inişle teslim et. (bulmaca)
3. **Boğaz'ı ışıt:** Vardığın her durakta sahilde bir lamba kalıcı yanar; gece seferinde Boğaz'ın ışıklı silueti tamamlanır. (koleksiyon/inşa)
4. **Ayak ayak sefer defteri:** Her 15 kulelik ayak bir bölüm, kendi kuralı var ("Kuzguncuk'a yalnız kusursuz iniş", "köprüyü kurukafasız geç"). (bölümlü kampanya)

## B) EN İYİSİ: Vapura yetiş
**Çekirdek döngü**
1. Kalkış düdüğü: "Harem vapuru kalktı."
2. Zıpla; arka planda vapur sabit hızla ilerler, üstte ince şerit (amca simgesi ile vapur simgesi).
3. Seç: kısa, hızlı şarjlarla öne geç mi, sağlam iniş için bekle mi.
4. Durağa vapurdan önce in: bilet damgalanır, sıradaki ayağın vapuru kalkar.

**HEDEF ve KAYBETME:** Hedef, 12 ayağın her birini bir kez vapurdan önce damgalatmak (kalıcı), büyük hedef "Tam sefer": tek koşuda Kadıköy'den Rumeli Feneri'ne hiç vapur kaçırmadan. Düşmek koşuyu bitirir (bugünkü gibi). Vapur önce varırsa o ayağın bileti yanar ama koşu sürer: hedef kaybedilir, puan kaybedilmez.

**Sonsuz modla ilişkisi:** İçinde. Aynı koşu, aynı puan; vapur yalnız tempo katmanı. Gece seferinde (13+) vapur yok, sonsuz koşu saf kalır.

**Tempo (level-design):** Testere dişi. Harem ayağı cömert (öğretir, kaybetmek zor), Üsküdar sıkı, Kuzguncuk yine gevşek (dinlenme), köprü ayakları en sıkı; her tepe öncekinden biraz yüksek. Kurukafa büyütürse hızlanma fırsatı, küçültürse sabır sınavı.

**İlk 60 saniye:** 5. kulede oyuncu arka planda vapuru fark eder; 12. kulede şerit vapuru önde gösterir, oyuncu ilk kez acele eder. 15. kulede amca iner, vapur iki kule geride: "Vapurdan 3,2 sn önce!" Aynı koşuda ikinci vapur kalkar.

**HİSSETTİREN an (game-feel):** "Büyük" kademe, ama kamera ve fizik değişmediği için sarsıntı ve zaman durdurma yok. Onun yerine: bilet ekrana "TAK" diye basılır (1,3'ten 1'e taşmalı yaylanma), çift düdük, Success titreşimi. Bir buçuk saniye sonra vapur amcanın arkasındaki iskeleye yanaşır: kazanmayı oyuncu kendi gözüyle görür.

**Kanca:** Rakip görünür ve sessiz: arka plandaki vapur. Tek dokunuşlu ve şimdiye kadar acelesiz bir oyuna hız mı güven mi kararı ekler. Her zıplama artık bir karar.

## C) EN RİSKLİ VARSAYIM
Zaman baskısı bu şarjlı tek dokunuşa keyif katar, düşüşü haksız hissettirmez.
**Deneme (prototype-fast, 1 saat, geçici bayrak):** Vapur çizimi yok. HUD'da tek sayaç "Vapur: −2,1 sn". Harem ayağının süresi oyuncunun ilk 3 koşudaki ortalamasının %90'ı. Fizik, kamera, kule üretimi aynı.
- KEEP: Oyuncu açıklama almadan sayaca bakıp hızlanır, kaçırınca kendiliğinden yeniden oynar.
- KILL: Harem öncesi düşüş oranı belirgin artar ya da oyuncu "acele ettirdi, düştüm" der.
- RETUNE: Bir tek süre katsayısı değişir.

## D) KULLANDIĞIM BECERİLER
brainstorm, level-design (testere dişi tempo, öğret-geliştir-sına), game-feel (kademe tablosu, taşmalı yaylanma, titreşim; kamera dokunulmaz), prototype-fast (tek soru, KEEP/KILL).
