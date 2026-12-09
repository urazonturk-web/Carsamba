# Tur 1 · Oynanış ve game feel uzmanı · 4 absürt gelir fikri (2026-12-09)

Bakılan kod: `src/game/kurukafa.ts` (tavla zarı, %10–30, 3–8 iniş), `TerlikFirlat.tsx` (720 ms uçuş, 120 ms çarpma duraklaması, çatlak cam), `pijama.ts` (kapı anı, katman üstü giysi), `karga.ts` (yalnız görsel tünekler), `stops.ts` (15 kulede bir durak, köprüler).
Ortak ilke: para oyunu KOLAYLAŞTIRMAZ. Ya düşüşü büyütür ya da oyuncunun bile bile kendine ceza almasını sağlar. Hepsi telefonda çalışır, sunucu yok.

---

## 1. Kahvehane VAR Odası

**Kanca:** Her düşüşün ağır çekim tekrarı açılır, emekli bir kahvehane yorumcusu düşüşü bir maç pozisyonu gibi ciddiyetle inceler.

**AN (saniye saniye):**
- 0,0 sn: Amca ıskalar, terlik ekrana çarpar, cam çatlar (mevcut akış aynen).
- 0,9 sn: Çatlağın üstüne yeşil-siyah bir "VAR İNCELEMESİ" bandı kayar, arkadan kahvehane uğultusu ve bardağa vurulan kaşık sesi gelir.
- 1,3 sn: Son zıplama %25 hızla geri oynar. Ekranda çizgiler belirir: çıkış açısı, "ideal bırakış" noktası, Amca'nın bıraktığı nokta. Arada kırmızı bir ok: "0,14 sn erken."
- 2,5 sn: Gaz bulutu donar, üstüne bir ölçek çıkar: "Gaz hacmi: yönetmelik sınırında."
- 3,2 sn: Yorumcu sesi (kısık, bıkkın, kesin): "Burada bırakış yok. Ayak çatıyı görmüş, beyin görmemiş."
- 4,0 sn: Hakem kararı damgası tok bir sesle iner: "DÜŞÜŞ GEÇERLİ. İTİRAZ REDDEDİLDİ."
- 4,6 sn: Sonuç kartına geçilir; kartta "Tekrarı kaydet" düğmesi, 6 sn'lik dikey video telefona yazılır.

**Ne satılır, fiyat:**
- "Kahvehane Yorumcusu" kalıcı kilit, 79,99 TL: ağır çekim tekrar, çizgiler, 40 yorum satırı, karar damgaları.
- "Yorumcu değiştir" paketleri, her biri 49,99 TL: tartışmacı taksici (her düşüşte belediyeyi suçlar), her şeyi bilen nalbur ("Bu çatıya bu terlikle çıkılmaz"), apartman yöneticisi (düşüşü tutanakla kayda geçirir).
- Ücretsiz sürümde: her 10 düşüşte bir yorumcu tek satır söyler, sonra "Yorumun devamı kahvehanede" diye kesilir.

**Oyunda nasıl kazanılır/kaybedilir:** Kaybedilmez, satın alınan kalıcıdır. Oyun içinde, belirli düşüş tipleri (zara değip düşmek, durak kulesinde düşmek, köprü üstünde düşmek, ilk zıplamada düşmek) "özel pozisyon" sayılır ve yorumcunun nadir satırlarını açar. Bu satırlar parayla alınmaz, düşerek açılır.

**Neden güler, paylaşır, tekrar öder:** Utanç anı, ciddiyetle analiz edildiğinde komediye döner; oyuncu kötü düşüşünü saklamak yerine gösterir. Video hazır geldiği için paylaşım tek dokunuş. Tekrar ödeme yorumcu paketlerinden; her yorumcu aynı düşüşü başka bir İstanbul tipiyle söyler.

**Apple riski:** Düşük. Kalıcı (non-consumable) satın alma. Video yerel olarak kaydedilir, paylaşım sistem paylaşım sayfasıyla. Gerçek kişi, marka, takım adı yok; "VAR" kelimesi genel bir terim, yine de ekranda "TEKRAR İNCELEME" yazılabilir.

**Yapım maliyeti:**
- Görsel: bant, ok, çizgi, damga (4 küçük görsel). Orta.
- Ses: 1 seslendirmeci × 40 satır (her yorumcu için), kahvehane ortam sesi. Orta-yüksek.
- Kod: koşunun son 2 sn'lik Amca konumunu halka arabellekte tutmak (zaten hesaplanan değerler), ağır çekim yeniden oynatma, ekran kaydı (yerel). Fizik değişmez, yalnız kayıt ve yeniden çizim. Orta.

**Sunucusuz:** Evet. Tekrar telefonda üretilir, video telefona yazılır.

---

## 2. Kuru Fasulye Modu

**Kanca:** Bir tabak kuru fasulye satın alırsın; Amca'nın gazı artık süs değil, bir kuvvettir ve senin aleyhine çalışır.

**AN (saniye saniye):**
- 0,0 sn: Koşu başlamadan Amca çatıda bir tabak fasulyeyi tek kaşıkta bitirir, tabak ses çıkararak yere konur.
- 0,8 sn: Sol üstte bir "BASINÇ" göstergesi belirir, her zıplamada biraz dolar.
- 2,0 sn: Normal zıplamalar, gaz sesi her seferinde bir ton kalınlaşır.
- 6,0 sn: Gösterge kırmızıya varır. Amca havadayken gaz kontrolsüz boşalır: uzun, yankılı bir ses, ekranı yarı kapatan yeşil bulut, Amca havada kısa bir sarsıntıyla yolundan hafifçe sapar (rastgele ileri ya da geri).
- 6,6 sn: Bulut, inilecek kulenin çatısını bir anlığına örter; oyuncu yarı körlemesine iner ya da düşer.
- 7,2 sn: Düşerse terlik yerine boş fasulye tabağı ekrana çarpar.
- Sonuç kartı: "Fasulyeli rekor: 23 kule. Sorumluluk tabağa aittir."

**Ne satılır, fiyat:** "Kuru Fasulye Modu" kalıcı kilit, 49,99 TL. Seçilebilir mod; açık değilken oyun aynen sürer. İçinde ayrı yerel rekor tablosu ve kendi sonuç cümleleri.
Uzantı: "Yanında Turşu" 29,99 TL (basınç daha hızlı dolar, bulut daha büyük, rekor tablosunda ayrı yıldız). Yani oyuncu daha zor olsun diye para öder.

**Oyunda nasıl kazanılır/kaybedilir:** Kaybedilmez. Fasulye rekoru normal rekordan ayrı tutulur, normal sıralamayı bozmaz. 30 kule fasulyeyle geçilirse sonuç kartında "Mide Demirden" unvanı açılır (oyunda kazanılır).

**Neden güler, paylaşır, tekrar öder:** Oyunun omurgası olan gaz şakası, ilk kez oynanışa karışıyor; patlamanın ne zaman geleceği gerilim yaratıyor, geldiği an hem başarısızlık hem şaka. "Fasulyeyle 31 yaptım" arkadaşa meydan okuma cümlesidir. Tekrar ödeme turşu gibi kendine ceza eklentilerinden.

**Apple riski:** Orta-düşük. Kaba mizah beyanı zaten düşünülüyor, bu onu güçlendirir. Avantaj satılmıyor, sadece zorluk; şans kutusu yok.

**Yapım maliyeti:**
- Görsel: tabak (2 hâl), basınç göstergesi, büyük gaz bulutu (mevcut gaz izinin büyütülmüş katmanı). Düşük.
- Ses: 3–4 uzun gaz varyantı, tabak sesi. Düşük.
- Kod: **ONAY İSTER (fizik).** Havadayken hıza küçük yatay itme ekleniyor. Simetrik olmalı (ileri/geri eşit olasılık), yoksa avantaj olur. Bulutun kuleyi örtmesi yalnız görsel. Mod kapalıyken fizik değişmez. Ayrı rekor anahtarı. Orta.

**Sunucusuz:** Evet. Mod ve rekor telefonda.

---

## 3. Taşınma Günü

**Kanca:** Amca'nın sırtına tamamen gereksiz ve ağır bir ev eşyası alırsın; o eşyayla zıplar, düşünce eşya da onunla birlikte düşer ve ekrana terlikten önce o çarpar.

**AN (saniye saniye):**
- 0,0 sn: Koşu başında Amca'nın sırtında iple bağlanmış bir eski tüplü televizyon.
- 0,5 sn: Basılı tuttukça Amca her zamankinden fazla çömelir, televizyon sallanır, ip gıcırdar.
- 1,2 sn: Bırakınca zıplar; gaz sesine televizyonun karıncalı cızırtısı karışır.
- 1,8 sn: İnişte ezilme daha derin, televizyon bir kare geç iner, tok bir "güm" sesi, ekran çok hafif sarsılır.
- 4,0 sn: Iskalar. Amca ile televizyon ayrı ayrı düşer; önce terlik değil televizyon ekrana gelir, büyür, çarpar.
- 4,7 sn: Çatlak bu sefer televizyon ekranının şeklinde; içinde bir saniye karıncalanma, sonra "YAYIN SONA ERMİŞTİR" yazısı.
- Sonuç kartı: "Taşınma iptal. Eşya sigortasız."

**Ne satılır, fiyat:** Eşyalar tek tek, kalıcı, 39,99 TL. Örnekler: tüplü televizyon, çift kapılı eski buzdolabı, misafir odası vitrini (içinde hiç kullanılmamış takım), kat kaloriferi peteği, sehpa üstünde tek bir dantelsiz vazo. Her eşyanın kendi çarpma görseli, sesi ve sonuç cümlesi var.
İsteğe bağlı paket: "Komple Ev" 149,99 TL.

**Oyunda nasıl kazanılır/kaybedilir:** Kaybedilmez. Eşya düşüşte kırılır ama yalnız o koşu için; satın alınan eşya kalıcı (Apple kuralı). Oyunda kazanma yolu: bir eşyayla 15 kule (ilk durak) gidilirse sonuç kartında eşyanın "teslim edildi" damgası çıkar.

**Neden güler, paylaşır, tekrar öder:** Gereksiz bir şeye ciddiyetle para ödemek şakanın kendisi. Buzdolabıyla Boğaz köprüsünden düşen Amca ekran kaydına değer. Her eşya farklı bir ekran kırılması getirir, oyuncu hepsini görmek ister.

**Apple riski:** Düşük. Kalıcı kozmetik satın alma.

**Yapım maliyeti:**
- Görsel: her eşya için sırtta 1 görsel (pijama katmanı yöntemi, poz başına kutu), ekrana gelen büyük görsel, özel çatlak. Eşya başına orta.
- Ses: eşya başına iniş sesi + çarpma sesi. Düşük.
- Kod: pijama katmanı gibi poz üstü çizim; `TerlikFirlat` görselinin eşyaya göre değişmesi. Fizik değişmez. İsteğe bağlı "gerçekten ağır" sürümü (çömelme süresi uzar, şarj yavaşlar): **ONAY İSTER (fizik, zıplamayı zorlaştırır).** Varsayılan teklif yalnız görsel.

**Sunucusuz:** Evet.

---

## 4. Hileli Zar Takımı

**Kanca:** Mahalle kahvesinin hileli zarını satın alırsın; havadaki tavla zarı artık hep senin aleyhine gelir, ama zarın hileli olduğu herkese ilan edilir.

**AN (saniye saniye):**
- 0,0 sn: Koşu başında çatıda bir tavla tahtası kapanır, sesli bir "tak".
- 3,0 sn: Havadaki zar her zamankinden kırmızımsı, kenarında küçük bir kurşun izi.
- 3,4 sn: Amca zara değer. Zar döner, döner, her seferinde aynı yüze düşer, kahvehane arka planından yükselen bir "yaa!" uğultusu.
- 3,8 sn: Sonraki 5 kule daralır (mevcut zar etkisi, yönü sabit).
- 4,5 sn: Ekranın üstüne bir şerit çıkar: "Bu koşu hileli zarla oynanmaktadır."
- Düşüşte terlik yerine zar ekrana gelir, çatlağın ortasına "düşeş" iz bırakır.
- Sonuç kartı: "Zar hileliydi. Sen yine de gittin. Bu durumda hileli olan kim?"

**Ne satılır, fiyat:** Zar takımları, her biri kalıcı 34,99 TL, her biri bir kural bozar:
- Hileli Zar: hep daraltır.
- Kahvehane Zarı: etki iki kat ama yönü rastgele (riski büyütür, avantaj sayılmaz çünkü ortalama değişmez; yine de daraltma tarafı ağır basacak şekilde ayarlanmalı).
- Kapıcının Zarı: zar havada değil, inilecek kulenin tam ortasında durur, ona çarpmamak için ya kısa ya uzun atlamak gerekir.
Her takımın ayrı rozeti ve ayrı yerel rekoru olur.

**Oyunda nasıl kazanılır/kaybedilir:** Kaybedilmez. Hileli zarla belirli kuleye ulaşınca "Kahvehaneden atıldın" unvanı açılır (oyunda kazanılır).

**Neden güler, paylaşır, tekrar öder:** Hile satın alıp hilenin kendine işlemesi ters bir şaka; oyuncu rozetli rekoru gösterir ("hileli zarla 40"). Kumar havası korunur ama kumar yok.

**Apple riski:** Düşük-orta. Zar oyun içi rastgele bir olay; parayla şans kutusu satılmıyor, satılan şey sabit kural. Olasılık metni gerekirse zar takımı ekranında yazılır.

**Yapım maliyeti:**
- Görsel: zar varyantları (3), tavla tahtası, rozetler. Düşük.
- Ses: zar sesi, kahvehane uğultusu. Düşük.
- Kod: **ONAY İSTER (iniş yüzeyi/puan).** `kurukafa.ts` içindeki 50/50 yön, takıma göre sabitlenir; Kapıcının Zarı yerleşimi değiştirir. Ayrı rekor anahtarı. Düşük-orta.

**Sunucusuz:** Evet.

---

## Tek favorim: Kahvehane VAR Odası

Fizik ve puana dokunmadan (onay gerektirmeden) oyunun en sık olayını, düşüşü, satın alınabilir bir gösteriye çeviriyor. Her düşüş paylaşılabilir bir video üretiyor; bu da hem satış hem tanıtım. Mevcut terlik ve çatlak akışının üstüne oturuyor. Kuru, ciddi yüzlü yetişkin mizahına ("Ayak çatıyı görmüş, beyin görmemiş") en çok uyan fikir bu. Yorumcu paketleriyle tekrar ödemeye açık.
