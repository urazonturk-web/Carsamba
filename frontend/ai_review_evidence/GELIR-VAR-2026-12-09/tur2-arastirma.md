# Tur 2 · Araştırmacı + Eleştirmen (2026-12-09)

Okunan: BRIF.md, TUR2-GOREV.md, tur1-var.md, tur1-gerceustu.md, tur1-oynanis.md, tur1-ses.md, tur1-arastirma.md (benim), tur1-codex.md. Kod değiştirilmedi.
İşaretler: **[K]** kaynaklı (bağlantı var) · **[T]** tahmin/yorum. Gerçek oyun adları yalnız karşılaştırma içindir, Byzantion içeriğine girmez.

Kod teyidi (package.json): yalnız `expo-haptics` kurulu. `expo-battery`, `expo-sensors`, `expo-notifications`, `expo-brightness` YOK. Bunları isteyen her fikir **yeni yerel derleme** ister (OTA güncellemeyle gelmez).

**Tur 1'deki kendi hatamın düzeltmesi:** "Gizli, belgelenmemiş özellik yasak" kuralını 2.5.19 diye yazmıştım; doğrusu **2.3.1(a)**. Gizli sahneler (Dipsiz Düşüş'ün ikinci Amca'sı, Ters Mahalle'nin takma dişi, Büyük Patlama'nın 50. sarışı) inceleme notunda anlatılmalı. [K] [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)

---

## Eleştirmen süzgeci: Apple kuralları fikir fikir

Kural özeti [K, aynı kaynak]: **1.1.6** yanlış cihaz verisi ya da şaka/hile işlevi reddedilir, "eğlence amaçlı" demek kurtarmaz · **2.3.1** gizli/yanıltıcı özellik yok · **2.5.9** ses düğmeleri, sessiz anahtarı ve yerel arayüz davranışını değiştirmek yasak · **2.5.14** kayıt için açık izin ve görünür gösterge · **4.2** asgari işlev · **4.3(b)** osuruk/geğirme uygulamaları "doymuş kategori" · **4.5.4** bildirim, uygulamanın çalışması için zorunlu olamaz; izinsiz tanıtım/satış için kullanılamaz.

| Fikir (sahibi) | En büyük Apple riski | Hüküm |
|---|---|---|
| V.A.R. 3 yorum (VAR yazarı) | Düşük. Çatlak cam "monitör camı" olunca 1.1.6 riski AZALIR (aşağıda A). | Yeşil |
| Düşüş İncelemesi (ben) | Düşük; ilk 3 düşüşte zorunlu izletme oyuncuyu yorar (kural değil, tutma riski). | Yeşil, zorunluluk kalkmalı |
| Çatı Ofsayta Düştü (Codex) | Düşük. | Yeşil |
| Ekran Koruyucu (ben) | **Yüksek-orta, 1.1.6.** Ürünün kendisi "gerçek ekranın" çatladığı varsayımına dayanıyor; reddedilen çatlak ekran şakasıyla aynı aile. | Kırmızı, düşürüyorum |
| Gazın Küresel Etkisi (ben) / Parçalı Gazlı (gerçeküstü) | 4.3(b): mağaza sayfası gazı ana ürün gibi gösterirse. İkisi aynı fikir; gerçeküstü sürümü daha iyi yazılmış. | Sarı, birleşir |
| Büyük Patlama | Düşük. Tek dikkat: "evrenin yaratılışı" dilinde dinî çağrışımlı kelime yok ("yaratıldı" değil "başladı"). | Yeşil |
| Camın İçi | **1.1.6 tuzağı:** iOS pil düzeyini ~%5 adımlarla verir [T, geliştirici gözlemi]; "Pil yüzde on dört" repliği bu yüzden gerçekte üretilemez, uydurulursa "yanlış cihaz verisi" olur. Ses düzeyi okumak yerli modül ister. Sistem uyarısı taklidi yasak. | Sarı → düzeltilince yeşil |
| Bıyık | Düşük. | Yeşil |
| Ses Duvarı | Düşük. | Yeşil |
| Boğaz Yankısı | 4.5.4: izin önce oyunda bir yankı duyulduktan sonra, amaç cümlesiyle istenmeli; bildirim sesi pakette, 30 sn altı [K] [UNNotificationSound](https://developer.apple.com/documentation/usernotifications/unnotificationsound). 4.3(b): "cebinde osuruk bildirimi" mağazada öne çıkarsa. | Sarı |
| Üst Kat | Ahize hoparlörü için ses oturumu "kayıt" kipine geçerse mikrofon izni çıkar; mikrofonu kullanmayan bir izin isteği gerekçesiz izin sayılır (5.1.1) [T]. Ses yazarı bunu zaten "ölçülmeden önerilmez" diye işaretlemiş. | Sarı, ahizesiz yeşil |
| Söz Amca'da | 2.5.9'a girmez (başka uygulamanın sesini kısmak standart "duck" davranışı) ama kısma bırakılmazsa müzik kısık kalır, 1 yıldızlık yorum. Gaz başına kip değiştirme gecikmesi ölçülmedi. | Sarı |
| Oyuncu Değişikliği | Düşük. Fizik onayı küçük. | Yeşil |
| Ters Mahalle | Ekran yönü kilidi açık telefonlarda iOS ekranı kendisi döndürür; oyun ivmeölçerle kendi döndürmesini yaparsa çift dönme hatası [T]. "Çevirmeden oyna" seçeneği şart (inceleyen telefonu çevirmeyebilir: 2.1 "çalışmayan özellik"). | Sarı |
| Dipsiz Düşüş | **1.1.6 kenarı:** "çerçeve tarafında çatlak" + en ağır titreşim + "telefonun dibi" = cihaz hasarı imâsı. Çatlak oyun çerçevesinin içinde kalırsa geçer. | Sarı |
| Küskün Kuleler | "Sesi kısmak kokuyu kısmaz" oyuncuyu ses düğmesiyle oynamaya iter: okumak serbest, ama ses düğmesini oyun girdisi gibi kullanmak 2.5.9'a yaklaşır [T]. Sallama iOS'un "Geri Al" penceresini tetikler. Ayrıca fizik + kule dizisi onayı. | Kırmızı-sarı |
| Terliği Kim Attı (Codex) | Düşük. | Yeşil |
| Yeniden'in Arkası (Codex) | Düşük; oyunun KENDİ düğmesiyle oynuyor (iyi). Gerçek "Yeniden" düğmesi hep çalışmalı (Codex bunu yazmış). | Yeşil |
| Bıyığın Yörüngesi (Codex) | Düşük. | Yeşil |

---

## A) Birleşik VAR ürünü: **"V.A.R. — Monitöre Git"**

**Tek cümle:** Düşünce ekrana parmağınla dikdörtgen çizersin, hakem masası açılır; son zıplamayı ileri geri sararsın (gaz tersten çalar), iki saçma kameradan bakarsın, ofsayt çizgisini kendin çekersin, kararı kendin verirsin; dünya kararına harfiyen uyar, skor asla değişmez.

**AN (≈7 sn, hepsi atlanabilir):**
- 0,00 sn: Terlik cama çarpar, cam çatlar (mevcut akış, 720 ms).
- 0,40 sn: Çatlak camın üstünde soluk kesik dikdörtgen: **"Monitöre gitmek için çiz."** (yalnız ilk 3 düşüşte; sonra ipucusuz).
- 1,10 sn: Oyuncu çizer. Uzun düdük; çatlak cam yana kayar ve bir **yayın monitörünün camı** olduğu anlaşılır. Üst bant: **"V.A.R. · POZİSYONU İZLİYORUZ"**, saat 00:00:04'ten 00:41:17'ye akar. Kulaklıktan fısıltı: **"Hocam bir bak istersen. Bence bir şey var."**
- 2,00 sn: Oyuncu zaman çubuğunu sürükler; Amca son zıplamada ileri geri gider, gaz her geri sarışta TERSTEN çalar. Fısıltı: **"Dur. Orada dur. Gaz çıkmış mı? Çıkmış."**
- 3,00 sn: Kamera düğmesi: **"Kamera 4: Martının sırtı"** ya da **"Kamera 7: Terliğin içi"**. Terliğin içinden bakınca uçuş tersten oynar: **"Burada temas var. Kiminle, onu bilmiyoruz."**
- 3,80 sn: Oyuncu mavi çizgiyi bıyığa, kırmızıyı çatı kenarına sürükler. Çizgi bırakılınca kendi kendine 4 piksel kayar: **"Kalibrasyon otomatik düzeltildi. Senin aleyhine."** Ağır çekimde çatının kiremit altından iki ayakkabı burnu görünür (Codex'in koşan çatısı, burada tek kare sürpriz).
- 4,60 sn: Dört düğme: **DÜŞÜŞ · DÜŞÜŞ DEĞİL · OFSAYT: ÇATI · KULEYİ İHRAÇ ET**.
- 5,20 sn: Dünya uyar (yalnız çizim):
  - DÜŞÜŞ DEĞİL: Amca boşlukta havada asılı kalır, bacak çırpar. Pencereden teyze: **"Hakem satılmış!"**
  - OFSAYT: ÇATI: çatı iki ayağını çıkarıp ekrandan koşarak çıkar; spiker: **"Ofsayt çatıya. Düşüş Amca'ya."**
  - KULEYİ İHRAÇ ET: kule kırmızı kart görür, kayarak çıkar; sonraki koşuda yerinde, yüzünde bant.
  - DÜŞÜŞ: hiçbir şey olmaz; 2 sn sessizlik, tek karga. **"Doğru karar. Kimse fark etmedi."**
- 6,00 sn: Sonuç kartının altında gri, küçük: **"Karar skoru etkilemez. Skor: 14. Değişmedi."** Köşede **"Kaydet (6 sn)"**.

**Ne satılır [T]:** **Hakem Masası 59,99 TL** (jest, masa, zaman çubuğu, 2 kamera, çizgi, 4 karar, 6 sn video). Ek kalıcı paketler: **Kamera paketi 39,99 TL** (Uydu, Bıyık, Gazın gözü, "Kamera 0: bu açıdan kamera yok") · **Kart destesi 29,99 TL** (mor kart, ekose kart, beyaz kart). Ücretsiz: masa açılır, çizgi çekilir, karar düğmeleri **kilit simgesiyle** görünür, kararı oda verir (hep "DÜŞÜŞ"). **Satın alma anı:** kilitli düğmeye basınca düğme titrer: **"Bu kararı vermek istediğini kayıtlara geçirdik. Hakem Masası: 59,99 TL."** Satın alınınca masa engellenen son kararı geriye dönük uygular: Amca o eski düşüşte havada asılı görünür.

**Neyi aldım, neyi attım, neden:**
| Kaynak | Aldım | Attım | Neden |
|---|---|---|---|
| VAR Y2 Monitöre Git | **Omurga:** dikdörtgen jesti, oyuncu hakem, dünya karara uyar, tersten gaz, "senin aleyhine" kalibrasyon, kilitli düğme satışı | Uzun vadeli "kamuoyu" profili ve yumurta (sonra eklenir) | Kullanıcı "VAR hakemi **uygulaması**" dedi; yalnız bu yorumda oyuncu gerçekten hakemlik yapıyor. Basamak 5. |
| VAR Y1 Pozisyonu İzliyoruz | Üst bant, akan saat, karar cümle havuzu, imkânsız kameralar, "Karar skoru etkilemez" | Her düşüşte zorunlu inceleme | Kameralar ve kararlar içerik; pasif sürüm yorar. |
| VAR Y3 Uzatmalar | — | Stüdyo, 3 yorumcu, Dördüncü Sandalye (mikrofon) | En pahalı çizim, mikrofon izni, ayrı ekran. İleride ikinci ürün olabilir. |
| Benim Düşüş İncelemesi | "Terliğin içi"/uydu kamerası, video dışa aktarma, oyunun kendi karelerinden video | İlk 3 düşüşte zorunlu izletme, 11 açı, "yanlış tekrar", "tekrar düşülecek" (ikinci düşüş animasyonu) | Zorunluluk tek dokunuş ritmini bozar; 11 açı yapım şişirir. |
| Codex Çatı Ofsayta Düştü | Koşan çatı kararı ("OFSAYT: ÇATI"), spiker son cümlesi | Kare kare doğru kareyi bulma bulmacası | Bulmaca masayı 4–12 sn hedefinin dışına taşır. |

**1.1.6 çatlak ekran bulgusu VAR'ı nasıl etkiler?** Reddedilen uygulamanın sorunu, ana işlevinin "telefonun gerçekten kırıldığı" yanılsaması olmasıydı [K] [Apple forum](https://developer.apple.com/forums/thread/671065). Byzantion'un çatlağı zaten oyun içi geri bildirim; V.A.R. bunu bir adım daha güvenli yapar, çünkü çatlak cam 0,4 sn sonra yana kayıp **bir yayın monitörünün camı** olduğunu açıkça gösterir: çatlak artık "telefonun" değil, oyunun içindeki bir aygıtın. Kurallar [T]: (1) çatlak hiçbir zaman iOS durum çubuğunun üstüne taşmaz; (2) mağaza görsellerinin ilk üçünde çatlak baş rolde olmaz, VAR görseli **hakem masası + havada asılı Amca** olur; (3) "Görüntü sinyali kaybedildi" gibi şakalar yalnız yayın çerçevesinin içinde, iOS uyarısına benzemeden; (4) Ekran Koruyucu fikri (benim) bu yüzden düşürüldü.

**Diğer riskler:** 2.5.14 sorunu yok (video oyunun kendi karelerinden, ekran kaydı değil). Kararlar rastgele değil oyuncunun seçimi; şans kutusu yok. "V.A.R." genel terim [T, marka taraması önerilir]. **Onay:** yok, eğer tekrar ayrı çizim katmanıysa (oyun kamerası, fizik, puan aynı); dikdörtgen penceresi mevcut 1700 ms kart beklemesinin içinde kalmalı ve yeniden başlatmayı geciktirmemeli (ölçülecek). **Yapım [T]:** 4–5 gün (halka arabellek + masa + 2 kamera + 4 dünya tepkisi + video). **Sunucusuz:** evet. **Basamak:** 5.

---

## B) VAR dışı en güçlü 3 (kendi fikirlerim hariç)

### 1. Büyük Patlama (gerçeküstü)
- **Daha absürt:** İleri sarma sonunda her şey birebir aynı **ama tek bir şey** değişmiş olsun ve kart bunu ciddiyetle söylesin: **"Evren 13,8 milyar yıl geri sarıldı. Sonuç değişmedi. Bir martı artık solak."** (her sarışta havuzdan başka bir anlamsız fark: "Kadıköy 4 metre sola kaydı.", "Amca'nın bıyığında bir kıl eksik."). Oyuncu farkı aramak için tekrar sarar.
- **Daha absürt:** Evreni başlatan ses oyuncunun o koşudaki **en uzun gazının** kaydı olsun (zaten `playFart(charge)` ile hangi kaydın çaldığı biliniyor). "Senin Büyük Patlaman 2. uzun kayıttı."
- **Kesinti:** 6 çağ + dinozor yerine ilk sürümde 3 siluet (sur, buzul, gezegen) + M.Ö. 667 durağı. M.Ö. 667 durağının mevsim sürümleri gerekir (mevsim kuralı); hızlı siluetler mevsimsiz, kullanıcıya sorulmalı.
- **Dil:** "yaratıldı/yaratılış" yerine "başladı/kaynağı tespit edildi" (dinî çağrışım yok).

### 2. Camın İçi (gerçeküstü)
- **Düzelt (1.1.6):** Pil repliği yuvarlanmış gerçek değeri söylesin ("Pil yüzde on beş."), uydurma sayı yok. Ses düzeyi ve parlaklık okuması ilk sürümden çıksın (yerli modül/yeni paket); pil, şarj durumu, saat, oturumdaki düşüş sayısı kalsın. `expo-battery` yeni derleme ister.
- **Daha absürt:** Amca buğuya içeriden parmağıyla **ters yazı** yazsın, oyuncu okumak için zorlansın: skor değil, kuru bir cümle ("SİL ŞUNU"). Oyuncu silince altından ikinci yazı: "BEN DEĞİL, SEN YAZDIN."
- **Kesinti:** Eğme ile kayma ikinci pakete (ivmeölçer = yeni paket + iOS yön kilidi karmaşası).

### 3. Dipsiz Düşüş (oynanış)
- **Kesinti (1.1.6 + maliyet):** "Çerçeve tarafında çatlak" çıkar; alt kenara çarpma oyunun kendi çerçevesi içinde, en ağır titreşim kapatılabilir. Eşyadan kaçınma mini oyunu ilk sürümden çıkar: yalnız kuyu + metre sayacı + katman yazıları + öbür yarımküre + alt kenar. Bu, yeni mekanik onayını "sahne" düzeyine indirir ve 6–8 günü ~3 güne düşürür [T].
- **Daha absürt:** Öbür yarımkürede fırlayan Amca'ya bakan adam aynı bıyıklı, aynı pijamalı başka bir Amca olsun; o da ıskalamış, ters yönde düşüyor; ikisi dünyanın merkezinde karşılaşıp tek kelime eder: **"Sen de mi?"**

(Bunlar dışında güçlü ama seçmediklerim: Bıyık (elde tutma ürünü, gelir zayıf), Boğaz Yankısı (melezin içine alındı), Terliği Kim Attı (melezin içine alındı), Oyuncu Değişikliği (D'de).)

---

## C) Melez: **"Rötarlı Terlik"**
*(Ses: Boğaz Yankısı'nın gecikmesi + yerel bildirim · Codex: Terliği Kim Attı'nın zaman paradoksu · Gerçeküstü: Camın İçi'nin gerçek saat/oyuncu dünyası)*

**Kanca:** Amca'nın fırlattığı terlik artık zamanında gelmiyor; rötar yapıyor, bazen üç koşu sonra, bazen yarın öğlen geliyor, ve bir gün düşüşten ÖNCE geliyor.

**AN (saniye saniye):**
- 0 sn: Iskalama. Amca terliği fırlatır; terlik kameraya doğru gelir, son anda küçülür ve ufukta kaybolur. Cam çatlamaz. Ekranın üstünde havalimanı tabelası tıkırdar: **"TERLİK · 14. KULE → EKRAN · RÖTARLI"**.
- 1 sn: Sonuç kartının köşesinde: **"Tahmini varış: 3 koşu sonra. Gecikmeden dolayı Amca özür dilemiyor."**
- (3 koşu sonra) 0 sn: Yeni bir ıskalama. Bu koşunun terliği her zamanki gibi gelir, cam çatlar. Tam kart açılırken **ikinci bir terlik** çarpar: karlı, buz tutmuş, oysa bu koşu yaz. Alt yazı: **"Ocak ayındaki terliğiniz teslim edildi."** Cam ikinci kez çatlar.
- Gün içinde: oyun kapalı. Yerel bildirim, sesi uzaktan gelen tok bir "tak": **"Salı 14:20'de fırlatılan terlik ulaştı. Rötar: 21 saat."** Oyun açılınca menü ekranının camına (oyun içi çerçeve) terlik yapışmış, Amca menüde onu almaya çalışıyor.
- 10. rötarda: zaman sapar. Koşunun ortasında, Amca henüz zıplarken, ekranın köşesine küçük, stilize bir terlik çarpar (iniş alanı ve kulelerle hiç kesişmeyen kenar şeridinde, saydam). Amca durmadan yukarı bakar: **"Daha atmadım onu."** Koşu sürer; sonunda düşerse kendi terliğini fırlatırken o köşeye bakar ve tam oraya atar. Kart: **"Terlik erken geldi. Amca yetişti."**
- Hiç düşmezse: kart: **"Bir terlik, atılmamış olarak sistemde kayıtlı."** (kaba cümle yok, kuru).

**Ne satılır [T]:** **"Rötar" 44,99 TL**, kalıcı. **Satın alma anı:** Apple onayından sonra ürün kartında tek satır: **"Ürününüz yola çıktı. Rötar: 4 saniye."** 4 saniye sonra kartın (telefonun değil) köşesine bir terlik çarpar, kart kenarı çatlar. İkinci satış: **"Aktarmalı" 24,99 TL**: terlik başka mevsimlerden, başka bir yarımküreden (Dipsiz Düşüş'ün çıkış çatıları), bir kez de Büyük Patlama'dan önce fırlatılmış olarak gelir ("Kalkış: zaman öncesi.").

**Kazanma/kaybetme:** Oynanış, fizik, puan değişmez. Erken gelen terlik yalnız ekran kenarında, saydam, iniş alanıyla kesişmez; ayarda "rötarı yalnız sonuç ekranında göster" seçeneği. Bildirim günde en çok 1, 09:00–21:00, ayrı anahtar; izin verilmezse bütün rötarlar oyun içinde teslim edilir (4.5.4: bildirim zorunlu değil).

**Neden güler / kaydeder / tekrar öder:** Oyunun en bilinen anı (terlik) bir kez "gelmez"; bu beklenti kırılması ilk gülme. İkinci gülme yanlış mevsimden gelen terlik. Üçüncüsü bildirim: toplantıda cepte "terliğiniz ulaştı" yazısı, ekran görüntüsü atılır. Erken gelen terlik 10. rötarda bir kez olur: söylenti doğurur ("10'u bekle"). Tekrar ödeme: Aktarmalı.

**Apple riski:** Orta-düşük. 1.1.6: çatlak yalnız oyunun kendi çerçevesinde ve ürün kartında; bildirim metni ve sesi "ekranınız kırıldı" demez, cam sesi kullanılmaz (tok "tak"). 4.5.4: içerik bildirimi, satış çağrısı yok. 2.3.1: 10. rötar inceleme notunda yazılı. **Onay:** koşu sırasında ekran kenarına gelen erken terlik **onay ister** (koşu ekranına yeni görsel); onaysız sürümde erken terlik yalnız sonuç ekranında.

**Yapım [T]:** Görsel: tabela (tıkırdayan harfler), mevsimli terlik 4 sürümü (kar/kış/sonbahar/yağmur), menüye yapışmış terlik + uzanan Amca (menü yeni arka plan değil, mevcut). Ses: tok "tak", tabela tıkırtısı, bildirim sesi (.caf, 1 sn). Kod: yerel rötar kuyruğu (AsyncStorage), koşu sayacına bağlı teslim, `expo-notifications` (yeni paket, yeni derleme), mevcut `TerlikFirlat` dalına ikinci terlik. **3–4 gün.**
**Sunucusuz:** Evet; kuyruk ve bildirim cihazda.
**Basamak:** 4 (zaman ve mevsim bozulur) → 5 (oyunun dışına, oyuncunun gününe taşar; nedensellik tersine döner).

---

## D) Kullanıcıya sunulacak İLK 5 (VAR hariç)

1. **Büyük Patlama** — Oyunun her zıplamadaki en küçük kaba şakasını evrenin başlangıcına bağlayan, 9 saniyede altyazısız anlaşılan, satın almanın "hiçbir şeyi düzeltmemesi"nin bizzat şaka olduğu en yüksek basamaklı fikir.
2. **Rötarlı Terlik** (melez) — Oyunun imza anını (terlik) bozan tek fikir; ucuz, onaysız sürümü var, oyunun dışına (bildirim) taşan hikâye paylaşımı üretir.
3. **Camın İçi** — Oyun oyuncunun gerçek gece üçünü ve gerçek pilini biliyor; kişisel olduğu için her kaydı farklı, düzeltilmiş hâliyle Apple'dan geçer.
4. **Dipsiz Düşüş** (kesilmiş sürüm) — Ölümü ödüle çeviren ve "Daha aşağısı şarj girişi." ile telefonun kendisine çarpan kapanış; kesintiyle 3 güne iner.
5. **Oyuncu Değişikliği** — Amca'nın yerine giren çamaşır makinesi tek karede anlaşılır, VAR'la aynı futbol dilini konuşur ama başka bir şakadır; fizik farkı yalnız inişte küçük kusur, onayı küçük.

Dışarıda kalanlar ve tek neden: Ekran Koruyucu (1.1.6), Küskün Kuleler (2.5.9 + fizik + kule onayı), Ters Mahalle (yön kilidi hatası + kamera onayı), Söz Amca'da (ölçülmemiş ses oturumu riski, tekrar ödeme yok), Üst Kat (ahizesiz hâli zayıf), Ses Duvarı (iyi ama tek vuruşluk), Parçalı Gazlı / Gazın Küresel Etkisi (4.3(b) vitrini, Büyük Patlama ile gaz-ölçek alanı çakışır), Bıyık (gelirden çok elde tutma), Yeniden'in Arkası ve Bıyığın Yörüngesi (orta-yüksek yapım, kısa ömürlü sahne).

---

## E) Benzer gerçek örnek ve sonucu

**V.A.R. — Monitöre Git**
- Eye of the Match (2026'da duyuruldu, oyuncu VAR hakemi): fragman yayıldı, henüz çıkmadı, gelir yok [K] [Khel Now](https://khelnow.com/gaming/eye-of-the-match-new-virtual-referee-football-game-202603). Ders: "VAR'ı oynamak" kancası tek başına haber; ama ciddi simülasyon. Bizimki saçmalık üreticisi.
- Rocket League gol tekrarında "klip yakala": tek düğmeyle tekrar paylaşımı [K] [Rocket League](https://www.rocketleague.com/news/capture-rocket-league-clips-with-postparty-app/). Ders: tekrar oyunun içinde oynuyorsa paylaşım artar; bizim 6 sn video düğmesi aynı yol, sunucusuz.
- Tekrarın canlı oyundan farklı sonuç göstermesi haber oldu [K] [Kotaku](https://kotaku.com/instant-replay-magically-undoes-rocket-league-goal-1723399815). Ders: "dünya karara uyar ama skor değişmez" gerçek bir oyun hatasının bilerek yapılmış hâli; komik olduğu kanıtlı.
- Çatlak ekran şakası 1.1.6'dan reddedildi [K] [Apple forum](https://developer.apple.com/forums/thread/671065). Ders: çatlağı "monitör camı"na çevirmek riski düşürür.

**1. Büyük Patlama**
- Outer Wilds (2019): zaman döngüsü ve evrenin sonu/başı finali; çok övüldü, BAFTA en iyi oyun [K] [Wikipedia](https://en.wikipedia.org/wiki/Outer_Wilds). Ders: kozmik ölçekte "her şey baştan, ama aynı" anlatısı oyuncuyu çarpar.
- Braid (2008): geri sarma ana mekanik; ticari ve eleştirel başarı [K] [Wikipedia](https://en.wikipedia.org/wiki/Braid_(video_game)). Ders: geri sarmanın kendisi seyirlik.
- Universal Paperclips: ataştan evrene ölçek patlaması, sonunu görmek için oynanır [K] [App Store](https://apps.apple.com/us/app/id1300634274).
- Sonuç [T]: geri sarmayı **ayrı satılan seyirlik** yapan örnek bulamadım; risk, sahnenin bir kez izlenip bitmesi. "Bir martı artık solak" farkı bu yüzden şart.

**2. Rötarlı Terlik**
- Lifeline (2015): gerçek zamanlı bekleme + bildirimle ilerleyen iOS oyunu; App Store ücretli listelerinin üstüne çıktı [K] [Wikipedia](https://en.wikipedia.org/wiki/Lifeline_(video_game)). Ders: "oyun kapalıyken bir şey oluyor" bildirimi para ödenen bir deneyim olabilir.
- Neko Atsume (2014): oyun kapalıyken gelen ziyaretçiler; çok büyük indirme [K] [Wikipedia](https://en.wikipedia.org/wiki/Neko_Atsume). Ders: "sen yokken geldi" merakı geri getirir (ton olarak alınmaz, yalnız mekanik).
- Metal Gear Solid 3: bir patron, konsol tarihi bir hafta ileri alınırsa yaşlılıktan ölür [K] [Wikipedia](https://en.wikipedia.org/wiki/Metal_Gear_Solid_3:_Snake_Eater). Ders: gerçek takvimin oyun nesnesini değiştirmesi efsane anı olur.
- Sonuç [T]: bildirim izni verenler sınırlı; fikir izinsiz de çalışacak biçimde tasarlandı.

**3. Camın İçi**
- Psycho Mantis (1998): oyun, oyuncunun cihaz durumunu okuyup konuşur; oyun tarihinin en akılda kalan anlarından [K] [Wikipedia](https://en.wikipedia.org/wiki/Psycho_Mantis).
- Animal Crossing: gerçek saat ve tarihle yaşayan dünya; seri çok büyük satış [K] [Wikipedia](https://en.wikipedia.org/wiki/Animal_Crossing).
- Boktai (2003): kartuştaki güneş sensörü oynanışa girer; övüldü, satış mütevazı [K] [Wikipedia](https://en.wikipedia.org/wiki/Boktai). Ders: sensör şakası sevilir, tek başına az satar (Spaceteam ile aynı ders).
- iOS pil verisi izinsiz okunur [K] [UIDevice.batteryLevel](https://developer.apple.com/documentation/uikit/uidevice/batterylevel); değer kaba adımlarla gelir [T]. 1.1.6: değer uydurulmaz.

**4. Dipsiz Düşüş**
- Downwell (2015): kuyudan aşağı düşerek oynanan mobil/PC oyunu; övüldü, mobilde başarılı [K] [Wikipedia](https://en.wikipedia.org/wiki/Downwell). Ders: "aşağı düşmek" tek başına oyun olabilir; bizde ölüm ekranının uzantısı.
- Psycho Mantis'in titreşimle cihazı oynatması [K] (yukarıda). Ders: titreşimle biten dördüncü duvar kapanışı hatırlanır.
- Çatlak ekran reddi [K] (yukarıda). Ders: "telefonun dibi" kapanışı çatlaksız yapılmalı.

**5. Oyuncu Değişikliği**
- I Am Bread (2015): oyuncu bir dilim ekmek; video paylaşımında yayıldı [K] [Wikipedia](https://en.wikipedia.org/wiki/I_Am_Bread).
- Octodad: Dadliest Catch (2014): sıradan işi saçma bir bedenle yapmak; çok satan bağımsız oyun [K] [Wikipedia](https://en.wikipedia.org/wiki/Octodad:_Dadliest_Catch).
- Behold the Kickmen: spor parodisi tek başına küçük satar [K] (tur1). Ders: ikame şakası oyunun içinde mod olunca daha verimli; tek dokunuş korunmalı.
