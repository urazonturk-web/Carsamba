# Bulutlu kule: oynanış ve game feel (tur 1, oynanış editörü)

Kod okundu, değiştirilmedi: kurukafa.ts, fener.ts, yagmur.ts, kis.ts, WeatherLayer.tsx, app/index.tsx (onLanding, kurukafa görünürlüğü, fener tetiği, roofWx/bgVariant).
Yağmurlu kule senaryoları tekrar edilmedi. Yıldırım, "Şimşekli Fotoğrafçı" ile birleşebilir (aşağıda).

## 1. Temel kural seti (bütün afetler için ortak)

**Hangi kulede:**
- Zar gibi tohumdan ayrı bir karma ile seçilir (skullHash benzeri, farklı tuz). Kule dizisi ve RNG akışı değişmez.
- 8. kuleden itibaren. Durak kulesi ve bir önceki kule olmaz. Köprü kulesi olmaz.
- Sis bölümünde (17–20) olmaz. Sis zaten bir "olay"; ikisi üst üste binerse ikisi de okunmaz.
- Zar boşluğuna 2 kuleden yakın olmaz. Zar etkisi sürerken (effectLeft > 0) bulut çıkmaz. Kurukafadaki "biri bitmeden öteki çıkmasın" kuralının aynısı.
- İki bulut arası en az 10 kule. Bir durak arasında (15 kule) en çok 1 bulut. Yaklaşık 15–20 kulede bir.
- Tohumla sabit: aynı haritada herkes aynı kulede aynı afeti görür. Yarışta adil kalır.

**Kaç kule önce görünür:**
- 2 kule önce. Kurukafa tanıtımı da "landedId + 2" penceresini kullanıyor; kamera bunu zaten gösteriyor.
- 2 kule kala: gri bir bulut, türü belirsiz. Merak yaratır.
- 1 kule kala: bulut türünü ele verir. Kıvılcım çakar (yıldırım), kar tanesi döker (kar), yanlamasına uzar ve çamaşırları savurur (rüzgar).
- İlk karşılaşmada bir kez kural bandı: "Bulutlu çatı!" / "İnersen başına bir şey gelir." (≤6 kelime kuralı korunur.)

**Oyuncu kaçınabilir mi:**
- Evet. Oyunda zaten çoklu kule zıplaması var (towersCrossed). Bulutlu kuleyi uzun şarjla atlayıp geçmek mümkün.
- Bu iyi bir ikilem: atlamak riskli (uzun mesafe), inmek güvenli ama afeti yaşatır.
- Varsayılan sürümde afet zararsız. O zaman kaçınmanın bir anlamı yok; oyuncu buluta merakla iner. Bu da istenen şey.
- Onaylı (fizik etkili) sürümde kaçınma gerçek bir seçim olur. O yüzden fizik etkisi varsa bulut mutlaka 1 kule önceden türünü göstermeli.

**İnince ne olur:**
- Afet yalnızca Amca çatıya **indikten sonra** başlar. Uçuş sırasında asla başlamaz.
- Oyunda süre baskısı yok. Oyuncu afeti çatıda bekleyerek izleyebilir. Hiçbir afet oyuncuyu çatıdan düşürmez.
- Afet ~2,5 sn sürer. Oyuncu bu sırada basmaya başlarsa afet kısalır ama iptal olmaz; şarj ve fizik etkilenmez.
- Bulut afetten sonra incelip dağılır. Aynı kulede ikinci kez tetiklenmez.

**Varsayılan ödül:** puan yok. Koşu sonu kartında küçük bir satır: "Bugün başına gelen: yıldırım." Rozetler aşağıda; puan eklenirse onay ister.

## 2. Afetler

### 2.1 Yıldırım
**Saniye saniye:**
- 0,0 — Amca iner. Bulut tam üstte, kararır, alt kenarı titrer. Bıyığın uçları hafifçe kalkar.
- 0,6 — Kısa bir statik çıtırtı sesi. Kedi (varsa) kulaklarını yatırır.
- 1,2 — Şimşek Amca'ya değil, çatıdaki TV antenine düşer. Beyaz flaş en çok 120 ms, sıcak tonlu.
- 1,3 — Amca'nın bıyığı diken diken, terliğinden ince bir duman. Amca: "Hah. Kablo yine."
- 1,6 — Gök gürültüsü. Yakın kargalar havalanır (mevcut kargaKacir).
- 2,5 — Bulut boşalmış, incelir, gider. Bıyık 2 zıplama boyunca kabarık kalır.

**Oyuna etkisi:** varsayılan yalnız görsel ve ses.
- [ONAY İSTER: "statik şarj": sonraki tek zıplamada şarj çubuğu %10 hızlı dolar. Zorluk değişir.]
- Görsel alternatif: sonraki zıplamada gaz izi mavi kıvılcımlı olur. Fizik aynı.

**Haksızlık riski:** flaş sıradaki çatıyı kapatırsa oyuncu kör zıplar.
- Önlem: flaş ≤120 ms. Oyuncu flaş anında basılı tutuyorsa flaş %50'ye iner. Flaş sırasında bırakılırsa fizik zaten değişmez.
- Işığa duyarlı oyuncu için ayarlar menüsündeki "azaltılmış hareket" (varsa) flaşı kapatır.

**Ödül:** rozet "Çarpılmadım" (ilk yıldırım). [ONAY İSTER: +2 puan.]
- Şimşek anında Amca havadaysa ayrı rozet "Havada yakalandı". Bu, yağmurlu kuledeki "Şimşekli Fotoğrafçı" kartıyla birleşebilir: aynı an, aynı tetik.

**Çakışma:**
- Gerçek hava yağmurluysa yıldırım ağırlığı artar. Kar yağarken de olur (kar şimşeği gerçek bir olay). Mevsimden bağımsız; arka plan değişmez, yalnız bulut ve flaş.
- Gece: flaş gece daha etkili. Pijama gece modunda flaş yine ≤120 ms.
- Zar ve sis ile 1. bölümdeki aralık kuralı yeterli.

**Kod maliyeti:** 1,5 gün (yerleşim karması + bulut 2 kare + flaş + ses + bıyık katmanı).

### 2.2 Kar (yazın dolu)
**Saniye saniye:**
- 0,0 — Amca iner. Bulut bir kez "pof" diye sarsılır.
- 0,3 — Yalnız bu çatının üstüne lapa lapa kar boşalır. Yan çatılar kuru.
- 0,3–2,0 — Mevcut KARLI AMCA birikimi hızlandırılmış oynar: A → B → C → D kademesi 1,7 sn'de dolar. Burun kızarır, nefes buharı çıkar.
- 2,0 — Amca kar şapkasıyla bir heykel gibi durur. "Tamam. Anladık."
- Kalkışta mevcut silkelenme (×0,35) çalışır. İlk zıplamada kar topağı arkada kalır.

**Mevsim kuralı:**
- Kış ve kar havası: kar.
- Sonbahar ve yağmur: sulu sepken, gri ve yarı saydam.
- İlkbahar ve yaz: dolu. Amca başını mevcut kıyafetle korur; dolu çatıda sekip tıkırdar.
- Arka plan değişmez; yalnız bu kulenin çatısı karlı ya da ıslak çizilir. Çatı kar/yağmur sürümleri zaten var (roofWx).

**Oyuna etkisi:** varsayılan yalnız görsel.
- [ONAY İSTER: buzlu çatı: iniş yüzeyinin kenar payı 1 zıplama için %10 dar. Önermiyorum; kayma hissi haksız gelir.]
- [ONAY İSTER: tersine, "kar saçağı": sonraki iniş yüzeyi 1 zıplama %10 geniş. Ödül olarak çalışır.]
- Görsel alternatif: sonraki 3 inişte ayak izi karda kalır.

**Haksızlık riski:** kar parçacıkları sıradaki kulenin kenarını örterse.
- Önlem: kar yalnız bu çatının genişliğinde düşer, sıradaki kuleye taşmaz. Parçacık sayısı mevcut SNOW listesinin yarısını geçmez.

**Ödül:** rozet "Kardan Amca" (D kademesine ulaşınca). Puan yok.

**Çakışma:** zaten kar yağıyorsa Amca D kademesindeyse ek birikim görünmez. O zaman bulut kar yerine dolu döker. Zar ile yok.

**Kod maliyeti:** 1 gün. Birikim, burun, buhar, silkelenme hazır; yalnız tetik ve yerel parçacık.

### 2.3 Rüzgar (bulut fırtınası)
**Saniye saniye:**
- 0,0 — Amca iner. Bulut yatay uzar.
- 0,4 — Çatıdaki çamaşırlar yatay olur. Mevcut GUST çizgileri yalnız bu kule çevresinde sıklaşır.
- 0,8 — Amca'nın kasketi ya da beresi uçar, sıradaki çatıya düşer. Amca bir eliyle başını tutar.
- 1,5 — Pijama paçaları dalgalanır, kedi pervaza yapışır.
- 2,5 — Rüzgar diner. Kasket sıradaki çatıda bekler; inince kendiliğinden geri takılır.

**Oyuna etkisi:** varsayılan yalnız görsel.
- [ONAY İSTER: sonraki tek zıplamada yatay hız rüzgar yönünde ±%8. Fizik değişir.]
- Bu sürüm seçilirse şart: rüzgar yönü ve gücü zıplamadan önce sabit. Ok, çamaşır açısı ve gaz izinin eğimi ile görünür. Uçuş ortasında değişmez.
- Görsel alternatif: kasket sıradaki çatıya düşer, oyuncunun "kasketi geri al" küçük hedefi olur. Fizik yok.

**Haksızlık riski:** en yüksek afet bu. Fizikli sürümde oyuncu kendi şarjının mı rüzgarın mı suçlu olduğunu ayırt edemez.
- Önlem: fizikli sürümde zıplama yayında silik bir "rüzgar izi" çizgisi. Yine de fizikli sürümü önermiyorum.

**Ödül:** rozet "Kasket kurtarıldı" (sıradaki çatıya inince). Puan yok.

**Çakışma:** gerçek hava lodos ya da poyrazsa bulut rüzgarı aynı yönde eser; ters esmesi kafa karıştırır. Yağmur kıyafetindeki kasket, kış beresi ve gece külahı için ayrı "uçan şapka" karesi gerekir (3 PNG).

**Kod maliyeti:** görsel 1,5 gün. Fizikli sürüm +1,5 gün ve test.

### 2.4 Deprem (ayrı değerlendirme)
**Önerim: bu sürümde koyma.**
- İstanbul'da oynayan herkes için gerçek bir korku. Komik bir sallantı bile hafife alma gibi okunabilir.
- Bulut deprem yapmaz. Mantık kopar; diğer afetlerin "bulut → hava" çizgisini bozar.
- Kulelerin sallanması iniş yüzeyini oynatır. Bu, oyunun en hassas kısmına (iniş) dokunur.

**Mutlaka istenirse en yumuşak hâli:**
- 0,0 — Amca iner. Bulutta değil, çatıdaki çay bardağında hafif bir titreme. Kaşık şıngırdar.
- 0,5 — Kedi tüylerini kabartır, Amca durur, dinler.
- 1,2 — Titreme geçer. Amca: "Geçti." Başka söz yok, şaka yok.
- Kule, kamera, ekran sarsılmaz. Çatlak, yıkıntı, düşen nesne, kaçışan insan yok.
- [ONAY İSTER: her türlü kamera sarsıntısı. Önermiyorum.]
- Ödül, rozet, puan yok. Bir "başarı" yapmak konuyu oyunlaştırır.
- Ayarlarda kapatılabilir olmalı.

**Kod maliyeti:** 0,5 gün. Ama asıl maliyet itibar riski.

### 2.5 Yeni: Kesinti (yalnız gece)
**Saniye saniye:**
- 0,0 — Gece, Amca iner. Bulut uzaktaki trafo direğine küçük bir şimşek atar.
- 0,3 — Mahalle pencerelerinin ışıkları sırayla, soldan sağa söner. Sıradaki kulenin kenar ışığı (SIS_KENAR) yanık kalır.
- 1,0 — Karanlıkta bir pencerede mum yanar. Bir teyze sesi: "Yine mi?"
- 2,5 — Işıklar sağdan sola geri gelir. Bir televizyonun sesi tam ortasından devam eder.

**Oyuna etkisi:** yalnız görsel. Kuleler ve sıradaki çatı kararmaz; yalnız arka plan pencereleri söner.
- [ONAY İSTER: ışıklar gelene kadar sis gibi fener ışığı: kule kararır, basılı tutunca yüz aydınlatır. Sis mekaniğinin tekrarı olur; önermiyorum.]

**Haksızlık riski:** düşük. Önlem: kuleler ve sıradaki çatının kenar ışığı asla sönmez.

**Ödül:** rozet "Mum ışığında" (kesintide zıplarsa). Puan yok.

**Çakışma:** sis bölümüyle aynı his; sis 17–20 dışında zaten. Gece modu (NIGHT_STOP) dışında çıkmaz. Mevsimden bağımsız; pencere ışığı her mevsim sürümünde aynı.

**Kod maliyeti:** 1,5 gün (pencere ışığı maskesi arka plan sürümlerinin hepsinde gerekir: kar, kış, sonbahar, yağmur, normal).

### 2.6 Yeni: Sağanak oluğu
**Saniye saniye:**
- 0,0 — Amca iner. Bulut tek bir kova gibi devrilir.
- 0,2 — Su Amca'ya değil, çatının oluğuna dolar. Oluk taşar, aşağıdaki sokakta bir şemsiye açılır.
- 1,0 — Amca yağmur kıyafetindeyse mont damlar. Değilse pijama ıslanır, kedi kuru bir köşeye çekilir.
- 2,0 — Oluk "glup" diye boşalır. Amca: "Belediye bunu da yapmaz."

**Oyuna etkisi:** yalnız görsel.

**Haksızlık riski:** yok. Yağmur parçacıkları yalnız bu çatıda.

**Ödül:** yok, yalnız gag.

**Çakışma:** yağmurlu kule senaryolarına (Hamsi Leğeni) çok yakın. İkisinden biri seçilmeli. Bu yüzden listede en zayıf aday.

**Kod maliyeti:** 1 gün.

## 3. Özet tablo

| Afet | Fizik/zorluk | Haksızlık riski | Ödül (onaysız) | Maliyet |
|---|---|---|---|---|
| Yıldırım | Yok (onaylı: %10 hızlı şarj) | Düşük, flaş sınırlı | Rozet | 1,5 gün |
| Kar / dolu | Yok (onaylı: geniş saçak) | Düşük | Rozet | 1 gün |
| Rüzgar | Yok (onaylı: ±%8 hız) | Fizikli sürümde yüksek | Rozet | 1,5 (+1,5) gün |
| Deprem | Asla | İtibar riski | Yok | 0,5 gün |
| Kesinti (gece) | Yok | Düşük | Rozet | 1,5 gün |
| Sağanak oluğu | Yok | Yok | Yok | 1 gün |

Bütün sürüm (yıldırım + kar + rüzgar, görsel) yaklaşık 4 gün.

## 4. Favorim: Yıldırım
- Net bir an var: bekle, say, çak. Game feel açısından en güçlü vuruş.
- Fizik değiştirmeden heyecan veriyor.
- "Şimşekli Fotoğrafçı" (yağmurlu kule 1. sırası) ile aynı tetik. İkisi tek sistem olur.
- Bulutun neden o kulede olduğu açık: bulut + anten.

## 5. Bir günlük deneme
- Yalnız yıldırım, yalnız görsel ve ses. Bayrak: EXPO_PUBLIC_BULUT=1 paketinde açık, diğerinde kapalı (VAR denemesindeki gibi).
- Yerleşim: kurukafa karmasının kopyası, yeni tuz, 1. bölümdeki aralık kuralları.
- Görsel: bulut 2 kare (gri, kararmış), anten, flaş için beyaz tam ekran katman (≤120 ms). Bıyık kabarması için mevcut pozun üstüne tek katman.
- Ses: çıtırtı ve gök gürültüsü.
- Puan, rozet, fizik yok.
- Ölçülecek: oyuncu buluta bilerek iniyor mu, yoksa atlayıp geçiyor mu? Flaş sonrası ilk zıplamada düşüş oranı normalden yüksek mi? Yüksekse flaş kısaltılır.
