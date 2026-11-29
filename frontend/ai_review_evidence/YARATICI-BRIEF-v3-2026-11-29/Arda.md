## OYNADIM:

Belirtilen UDID’de `com.urazonturk.carsamba` uygulamasını açtım ve 12 saniye bekledim. Sahne doğrudan açıldı; ayrı bir “Oyna” düğmesi görmediğim için oyun alanında, farklı sürelerle 12 basılı tutma denemesi yaptım. İlk kısa denemelerden sonra oyun sonu ekranı belirdi; sonraki denemelerde koşu yeniden başladı ve bir uzun basışta sayaç 8’e ulaştı. Kediyi görsel olarak çatılarda izledim; denemeler sırasında zıplama kararını değiştiren açık, tutarlı bir kedi kuralı seçemedim.

Koddaki dokunma-bırakma akışı basılı süreyi zıplama gücüne çeviriyor. `rehber.ts` ise kediyi güvenli hedefe götüren mevcut bir davranış içeriyor; aşağıdaki fikirler bunu tekrarlamıyor. Bir hatırlatma: önceki kurtarma yönü, düşüşte kaybı koruma isteğiyle çelişiyor; onu adaylara almadım.

**Fikirler** — sıra: zıplama kararı değişir mi / iyi-kötü ve kestirilemez mi / her koşuda sık mı? Ucuz deneme: 1–3.

1. **Kalkış kuralı:** Tekir’in sıradaki sıçrayışı bazen amcanın kalkışını hafif kısaltır, bazen uzatır; **E/E/E · 2**.
2. **Çatı kenarı kuralı:** Kedi iniş çatısında kuyruğuyla dar bir bölümü kaplar; amca iniş noktasını diğer açık bölüme göre seçer; **E/E/E · 2**.
3. **Komşu çatı kuralı:** Tekir’in atladığı çatının saçağı bir sonraki inişte bazen sekme, bazen kayma alanı olur; **E/E/E · 3**.
4. **Bekleme kuralı:** Kedi amca bekledikçe çatıda yer değiştirir; kalkış noktası daralır ya da genişler; **E/E/E · 2**.
5. **Rüzgâr kuralı:** Kedi tüyünü kabartınca kısa süreli rüzgâr çıkar; aynı basış başka mesafeye götürebilir; **E/E/E · 2**.
6. **Çatı ritmi kuralı:** Tekir’in inişinden sonra çatı kısa süre sallanır; erken basış yakın, geç basış uzak inişe elverir; **E/E/E · 3**.
7. **Sıçrama izi kuralı:** Kedi bazen patisini bıraktığı çatıda sekme izi, bazen kaygan iz bırakır; oyuncu sonraki atlayışı ona göre ayarlar; **E/E/E · 2**.
8. **Kule genişliği kuralı:** Tekir bazı çatılarda alanı daraltır, bazılarında geriye çekilip geniş iniş payı bırakır; **E/E/E · 2**.
9. **Kedi temposu kuralı:** Kedi hızlı atladığında oyuncunun sonraki basış penceresi daralır, ağırdan aldığında genişler; **E/E/E · 2**.
10. **Çatı yankısı kuralı:** Tekir’in inişi çatıyı bazen ileri, bazen geri titreştirir; oyuncu bırakma anını bu görsel işarete göre seçer; **E/E/E · 3**.

**En iyi iki aday**

- **Kalkış kuralı:** Kedinin görünür sıçrayışı bir sonraki zıplamanın mesafesini bazen artırır, bazen azaltır. İlk prototip oranı: **%50 kısa / %50 uzun**, etki en çok bir sonraki atlayışta ve yaklaşık **±%8 mesafe**. Oyuncu Tekir’in kuyruğunun kalkış yönünden yaklaşan etkiyi okur. İyi an: kısa basışla normalde erişilmeyen çatıya varmak. Kötü an: alışılmış basışın kısa kalması. Hedef hâlâ Harem’e kule kule ulaşmak; düşüş koşuyu bitirir. Adalet riski: görünür işaret ile sonuç uyuşmazsa haksız hissedilir; etki kalkıştan önce gösterilmeli, karşı yönlerde dengelenmeli. **1 saatlik deneme:** gri alanda işaret ve iki mesafe varyantı; KEEP, oyuncu işareti görüp basışını değiştiriyor ve başarısızlığı anlayabiliyorsa; aksi hâlde KILL.

- **Çatı kenarı kuralı:** Tekir’in kuyruğu iniş çatısının bir kenarını bazen kapatır, bazen geri çekilir; iniş hedefi oyuncunun kararını değiştirir. Prototipte **%60 açık alan / %40 daralan alan**; her 2–3 inişte yeniden seçim. Kuyruğun kıvrımı açık tarafı gösterir. İyi an: dar taraftan kusursuz iniş. Kötü an: seçenek azaldığı için kuleyi ıskalama. Hedef ve kayıp kuralı değişmez. Adalet riski: küçük ekranda alan okunmazsa; iniş yüzeyi en az ayak genişliğinde kontrastla çizilmeli. **1 saatlik deneme:** tek çatı üstünde iki iniş penceresi; KEEP, çocuk ve yetişkin oyuncu basışını işarete göre ayarlıyor ve etkiyi açıklayabiliyorsa.

**Öz eleştiri:** İki finalist de “aynı çatıya sığma” fikrini yinelemiyor. Kedi kurtarmıyor, yol göstermiyor, ödül toplatmıyor; etkisi yalnız poz veya tepki değil, zıplama/iniş kararını değiştiriyor. Oranlar prototip başlangıç varsayımıdır, dengelenmiş sonuç değil.

**Beceriler:** brainstorm, balance-check, prototype-fast, carsamba-studio, physics-evidence. 