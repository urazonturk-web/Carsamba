# Tur 2 · Oynanış ve game feel uzmanı (2026-12-09)

Okunan: `BRIF.md`, `TUR2-GOREV.md`, altı `tur1-*.md`. Maliyet ve onay için bakılan kod: `app/index.tsx` (8.132 satır; oyun döngüsü `useFrameCallback` ile UI iş parçacığında, ~220 `useSharedValue`; düşüş akışı ~2.780–2.806. satırlar), `src/game/TerlikFirlat.tsx`, `RigAmca.tsx`, `sfx.ts`, `kurukafa.ts`, `cay.ts`, `CayKart.tsx`, `ShareCard.tsx`, `modules/byzantion-gamecenter/src/index.ts`, `package.json`. Kod değiştirilmedi.

## 0 · Koddan çıkan, bütün fikirleri etkileyen 7 gerçek

1. **Düşüşten sonra 1,7 sn'lik hazır bir pencere var.** `goBekle` = `TERLIK_KART_MS` (1.700 ms) boyunca "yeniden" dokunuşu zaten kapalı. Düşüş sonrası jest (V.A.R. dikdörtgeni, buğu silme, "geri sar") bu pencereye **yeni bekleme eklemeden** oturur; yanlışlıkla yeniden başlatma çakışması olmaz.
2. **Tekrar (replay) altyapısı yok ama ucuz.** Amca'nın konumu (`px`, `py`), pozu (`RigAmca` tek bir `poz` paylaşılan değeriyle çiziliyor), kule dizisi (`platforms.value`) ve gaz zaten her karede hesaplanıyor. Son ~2 sn'yi UI iş parçacığında sabit boyutlu bir halka arabelleğe yazmak yarım gün; ayrı bir katmanda yeniden çizmek (`RigAmca`'ya ikinci bir `poz` beslemek, 3 kule, gaz izi) 1,5–2 gün. **V.A.R., Büyük Patlama ve Terliği Kim Attı aynı arabelleği kullanır**: biri yapılınca öbürlerinin kod maliyeti yarıya iner.
3. **Uygulama içinde video çıkarma YOK.** Yerel modülde yalnız `shareSnapshot` var (kartın dikdörtgenini tek görüntü olarak alıp iOS paylaş sayfasını açıyor). Tur 1'deki "6–9 sn dikey video kaydet" vaatlerinin hepsi (V.A.R., Büyük Patlama, Uzatmalar, Düşüş İncelemesi) ya yeni bir yerel video kodlayıcı (AVAssetWriter + kare kare görüntü, 2–3 gün, 60 fps riski) ya da ReplayKit (2.5.14: izin + görünür gösterge) ister. **Önerim:** 1. sürümde video yok; "Kaydet" = karar kartının tek karesi (`shareSnapshot`, çeyrek gün). Video, oyuncunun kendi iOS ekran kaydıyla. Bu, maliyet tablolarından 2–3 gün düşürür.
4. **Satın alma altyapısı hazır.** `storeProducts / storePurchase / storeRestore / onStoreUpdate` StoreKit modülü çalışıyor (çay). Yeni kalıcı ürün = App Store Connect'te yeni kimlik + `cay.ts` benzeri küçük dosya: ürün başına ~yarım gün.
5. **Pil zaten okunuyor.** `GameCenter.battery()` ve `batteryMood` var. Camın İçi'nin pil/şarj replikleri yeni paket istemez (ama mevcut pil esprisiyle çakışmaması gerekir).
6. **Yeni yerel paket = yeni derleme (OTA ile gitmez).** Kurulu değil: `expo-sensors` (eğme, sallama, ters çevirme), `expo-notifications` (Boğaz Yankısı), parlaklık ve ses düzeyi okuma. iOS'ta sessiz anahtarı herkese açık bir API ile okunamaz: "Sesi kısmışsın" türü replikler güvenilir yazılamaz. `expo-haptics` var.
7. **Ses ucuz.** `sfx.ts` gazı üç kademeden seçiyor, kayıtlar kodla süzgeçten geçirilip yeni sürüm (boğuk, ters, yankılı) üretilebilir; mahalle sesleri (ıslık, alkış, panjur, karga) hazır ama kapalı.

---

## A · Birleşik V.A.R. ürünü: **"V.A.R. Masası"** (Video Amca Radarı)

**Kanca:** Düştüğün anda çatlak camın üstüne parmağınla dikdörtgen çizersin, çatlak cam bir monitörün camı olur; son zıplamanı kare kare geri sarar, ofsayt çizgisini kendin çekersin, tekrarda gerçekte olmamış saçma bir şey bulursun ve kararı sen verirsin. Dünya kararına uyar, skor asla.

### Neyi aldım
| Kaynak | Aldığım parça | Neden |
|---|---|---|
| tur1-var Yorum 2 "Monitöre Git" | Oyuncu hakemdir; dikdörtgen jesti; zaman çubuğu; 4 karar; dünya karara uyar (havada asılı Amca, yürüyüp giden kule); "Kalibrasyon otomatik düzeltildi. Senin aleyhine."; satın alınınca son engellenen kararın **geriye dönük** uygulanması | Kullanıcının sorusu "VAR hakemi **uygulaması**" idi; oyuncu yönetince 5. basamak. Jest, tek dokunuşa ikinci bir hareket ekler ama koşuya dokunmaz. |
| Codex "Çatı Ofsayta Düştü" | **Tekrarda gizli saçmalık**: kare kare ilerletince çatının altından iki ayak çıkar, çatı Amca'dan önce koşar; çizgiyi "çatının ayağından" çekersin | Yorum 2'nin masasında incelenecek bir şey yoktu; bu, oyuncuya **bulma** hazzı verir. "Ofsayt çatıya. Düşüş Amca'ya." en iyi tek satır. |
| Araştırma "Düşüş İncelemesi" | **Tekrar yalan söyler** (bir tekrarda Amca başarıyla iner, sonra kendi isteğiyle aşağı yürür); "Gaz önde. Gaz ofsaytı."; satın alma anının kendisinin incelenmesi ("Paranın çıkış açısı kurala uygun.") | Tekrarın yalanı, arabellekten ucuzca üretilir (aynı kare dizisine başka poz). |
| tur1-var Yorum 1 | Karar havuzundan en iyi 8 cümle; "Karar skoru etkilemez. Skor: 14. Değişmedi." satırı; ücretsiz sürümün **"Görüntü sinyali kaybedildi. Karar: kararsız."** kesintisi; kamera açıları (martı, terliğin içi, "Kamera 0: Bu açıdan kamera yok") **sonraki ek paket** olarak | En kuru yumruk skorun değişmemesi; kesinti ücretsiz vitrinin en komik hâli. |

### Neyi attım
- **Yorum 3 "Uzatmalar"** bütünüyle: 3 yorumcu × 4 poz + 5 stüdyo hâli + 60 seslendirme + mikrofon izni; en pahalısı ve oyuncu yalnız izliyor. "Dördüncü Sandalye" (kendi sesin) iyi ama ayrı bir ürün ve mikrofon izni Apple incelemesinde ek soru.
- **Her düşüşte zorunlu inceleme** (Yorum 1 ve araştırmanın "ilk 3 düşüşte zorunlu"su): oyunun ritmi "düş → 1,7 sn → yeniden". Zorunlu 4–10 sn tören, 20. düşüşte nefret edilir. V.A.R. yalnız oyuncu çizince açılır.
- **Kamuoyu meta sistemi, hakem profili, yumurta, hayalet itiraz:** ölçülmeden yazılacak çok kod; yalnız teyzenin tek bağırışı ve "%50 → %3" göstergesi kalıyor (tek sayı, kalıcı değil).
- **Uygulama içi video** (bkz. 0.3): ilk sürümde tek kare paylaşım.
- **Uydu, mikroskop, geçmiş kamerası, stüdyo yorumcu ses paketi, düdük paketi, kart matbaası:** ek paket listesine; ilk üründe yok.
- **"VAR" kelimesi tek başına:** ekranda her zaman "V.A.R. · Video Amca Radarı".

### AN (saniye saniye)
- **0,00 sn:** Iskalama. Terlik 0,72 sn'de cama çarpar, cam çatlar (mevcut akış, aynen).
- **0,80 sn:** Çatlağın dört köşesinde soluk, kesik çizgili bir dikdörtgen ipucu yanıp söner (ilk 3 düşüşte); her zaman sağ altta küçük bir kulaklık simgesi ve **"Monitöre git"** (gizli jest yasağı, 2.5.19, ve erişilebilirlik için düğme de var).
- **1,1 sn:** Oyuncu dikdörtgeni çizer. Uzun düdük; çatlak cam bir monitör çerçevesine oturur, kenarında **"V.A.R. · POZİSYONU İZLİYORUZ"**, sağ altta saat 00:00:04 ... 00:41:17 akar. Kulaklıktan fısıltı: **"Hocam bir bak istersen. Bence bir şey var."**
- **2,0 sn:** Oyuncu zaman çubuğunu sürükler; Amca son zıplamada ileri geri gider, **gaz sesi geri sarınca tersten çalar**. Fısıltı: **"Dur. Orada dur."**
- **3,0 sn:** Belli bir karede tekrarın yalanı görünür (her incelemede havuzdan biri): ya çatının altından iki ayak çıkar ve çatı iki adım koşar, ya gaz bulutu Amca'dan 4 kare önce kenarı geçmiştir, ya Amca bu tekrarda başarıyla iner ve sonra kendi isteğiyle aşağı yürür. Fısıltı: **"Bunu canlıda görmedik."**
- **3,8 sn:** Oyuncu kırmızı çizgiyi sürükleyip bırakır; çizgi kendi kendine 4 piksel kayar: **"Kalibrasyon otomatik düzeltildi. Senin aleyhine."**
- **4,5 sn:** Dört düğme: **DÜŞÜŞ · DÜŞÜŞ DEĞİL · ÇATIYA OFSAYT · KULEYİ İHRAÇ ET**.
- **5,2 sn:** Damga sesi, dünya karara 1,5 sn uyar. "DÜŞÜŞ DEĞİL": Amca boşlukta havada asılı kalır, bacakları çırpar; pencereden teyze: **"Hakem satılmış!"** Gösterge **"Kamuoyu %50 → %3"**. "ÇATIYA OFSAYT": çatı ellerini kaldırır gibi iki saçağını kaldırır, **"Ofsayt çatıya. Düşüş Amca'ya."** "KULEYİ İHRAÇ ET": kule kırmızı kart görür, kayarak ekrandan çıkar. "DÜŞÜŞ": 2 sn tam sessizlik, tek karga: **"Doğru karar. Kimse fark etmedi."**
- **6,7 sn:** Sonuç kartı, altında küçük gri: **"Karar skoru etkilemez. Skor: 14. Değişmedi."** Kartın köşesinde **"Kararı paylaş"** (tek kare: monitör, çizgi, damga).

### Satış, fiyat, satın alma anı
- **V.A.R. Masası**, kalıcı, **59,99 TL [T]**.
- **Ücretsiz vitrin:** ilk inceleme baştan sona tam. Sonrakilerde masa açılır, oyuncu çizgiyi çeker, ama karar düğmelerinin üstünde **önceden görünen** küçük kilit vardır (aldatma sayılmasın). Kilitli düğmeye basınca hakem omuz silker, monitör karlanır: **"Görüntü sinyali kaybedildi. Karar: kararsız."**
- **Satın alma anı (şaka):** kilitli düğme titrer; satın alma kartı açıkken arkada hakem kulaklığını takmış, parmağıyla masaya tıklar (tık sesi). Onay gelince ekrana önce **"Satın alma pozisyonu inceleniyor..."** sonra **"ONAYLANDI. Paranın çıkış açısı kurala uygun."** ve masa, **en son engellenen kararı geriye dönük uygular**: kart kapanmadan önceki düşüşün Amca'sı birden havada asılı belirir.
- **Sonraki ek paketler [T]:** Kamera Açıları 39,99 TL (martı, terliğin içi, Kamera 0) · Kart Destesi 29,99 TL (mor kart, ekose kart: Amca katlayıp cebine koyar).

### Kazanma / kaybetme
Satın alınan kaybolmaz. Karar asla skoru, rekoru, Game Center skorunu, devam hakkını değiştirmez. Tekrarın yalanları oynayarak açılır: zara değip düşmek "zar da ofsaytta" yalanını, durak kulesinde (15'in katı) düşmek "çatı koşar" yalanını açar.

### Neden güler / kayıt atar / tekrar öder
- **Güler:** Türkiye'nin en ciddi tartışma töreni, huysuz bir amcanın çatıdan düşmesine uygulanır; oyuncu gücü ele geçirir ve hemen kötüye kullanır ("Düşüş değil"), dünya bu yalanı uygular, skor kılını kıpırdatmaz. Tersten çalan gaz, bedensel şakayı oyuncunun parmağına verir.
- **Kayıt:** "Çatının ayakları var, ofsayt çatıya verdim" ve havada asılı Amca; tek kare bile anlaşılır, maç akşamı atılır.
- **Tekrar öder:** kamera açıları ve kart destesi; her yeni açı eski düşüşü yeniden komik yapar.

### Apple ve 1.1.6 "çatlak ekran" bulgusu V.A.R.'ı nasıl etkiliyor
Reddedilen uygulamanın sorunu, **ana içeriğinin** gerçek telefon ekranı kırılmış gibi görünen bir şaka olmasıydı (1.1.6: yanlış cihaz verisi / şaka işlevi). Byzantion'da çatlak, bir oyun olayının sonucu; V.A.R. bu riski **azaltır**, çünkü çatlak camı görünür bir **monitör çerçevesinin** içine koyar: çatlak artık açıkça oyunun içindeki bir nesne. Şartlar:
1. V.A.R. açılınca çatlak her zaman çizilmiş bir çerçevenin (monitör kenarı, "V.A.R." bandı) içinde kalır; çerçeve ekranın en dış kenarına, Dynamic Island ve ana çubuk bölgesine değmez.
2. Mağaza ekran görüntülerinin ilk 3'ünde çatlak baş rolde olmaz; V.A.R. görüntüsü **masa + ofsayt çizgisi + karar damgası** ile gösterilir.
3. Hiçbir sistem arayüzü (durum çubuğu, pil uyarısı, sistem bildirimi) taklit edilmez.
4. Ürün açıklaması: "Düşüş sonrası tekrar ve hakemlik sahnesi. Skoru etkilemez." Avantaj vaadi yok (2.3.1).
5. Dikdörtgen jesti ve tekrarın gizli yalanları inceleme notunda anlatılır (2.5.19).
Yan etki: Tur 1'deki **çatlağı telefonun kendisine taşıyan** fikirler (araştırmanın Ekran Koruyucu'su, benim Dipsiz Düşüş'ümün "çerçeve tarafında çatlak" sonu, Camın İçi'nin Kalın Cam'ı) riski artırır; aşağıda buna göre puanlandı.

### Yapım maliyeti (gerçekçi, tek kişi)
| İş | Gün |
|---|---|
| Halka arabellek (son 2 sn: `px`, `py`, `poz`, gaz izi, 3 kule) UI iş parçacığında | 0,5 |
| Tekrar katmanı (`RigAmca`'ya ikinci `poz`, kendi ölçeği; oyun kamerasına dokunmaz) + zaman çubuğu + tersten gaz | 2 |
| Dikdörtgen tanıma (gesture-handler, 4 köşe kaba) + "Monitöre git" düğmesi, `goBekle` penceresinde | 0,5 |
| Masa arayüzü, çizgi, kalibrasyon kayması, 4 düğme, damga, kamuoyu sayısı | 1 |
| Dünya tepkileri (asılı Amca, kule kayarak çıkar, çatı saçak kaldırır, karga) | 1 |
| 3 tekrar yalanı (koşan çatı, önde gaz, iniş sonra yürüme) | 1 |
| Ürün kimliği + kilit + geriye dönük karar + `shareSnapshot` kartı | 1 |
| **Toplam kod** | **~7 gün** |
| Görsel (Kıvılcım): monitör çerçevesi, bant, hakem kutusu (2 poz), ayaklı çatı (mevsim kuralı: kar/kış/sonbahar/yağmur sürümleri), kırmızı kart, damga | 1 çağrı turu + kullanıcı kabulü |
| Ses: düdük, kulaklık cızırtısı, damga, tık; tersten gaz bedava | 0,5 |
| Uygulama içi video (istenirse, sonraki sürüm) | +2–3 |

### Onay gereksinimi
- **Fizik, puan, zıplama:** değişmez. Onay gerekmez.
- **Kamera:** oyun kamerası değişmez; ama yeni bir **tekrar kamerası** (ayrı çizim katmanı) ekleniyor. Brif kuralı gereği **onay ister** olarak işaretliyorum (risk düşük, yalnız sonuç ekranında).
- **Düşüş sonrası akış:** 1,7 sn penceresine jest ve düğme ekleniyor; pencere uzamıyor. **Kullanıcıya gösterilir.**
- **Yeni görseller:** Kıvılcım + kullanıcı kabulü; ayaklı çatı mevsim sürümleriyle.

**Sunucusuz:** Evet. **Basamak:** 5 (oyuncu oyunun hakemi, dünya yalana uyar), tekrarın yalanı 4.

---

## B · Başkalarının en güçlü 3 fikri (benimkiler hariç) ve önerdiğim değişiklik

### B1 · Büyük Patlama (Gerçeküstü)
Neden güçlü: en küçük şakayı (gaz) evrenin en büyük olayına bağlıyor; satın alma bilerek boşa ("Sonuç değişmedi."); Byzantion adına M.Ö. 667 göndermesi.
- **Daha absürt (ekleme):** geri sarma yalnız son düşüşü değil, **o oturumdaki bütün düşüşleri** tersten oynatır: ekranda 7 Amca aynı anda yukarı, sırtüstü uçar, 7 terlik camdan sökülüp geri döner. İleri sarmada hepsi **aynı sırayla yeniden düşer**: **"Bugünkü 7 düşüşün iade edildi. Hepsi yeniden gerçekleşti."** (Arabellek son 5–7 düşüşü saklar; mantığın sonu, 3→4.)
- **Daha yapılabilir (kesinti):** Çağlar Paketi ilk sürümde yok; çağlar 4 siluet katmanı (sur, iskele, buzul, gezegen), yalnız **M.Ö. 667 durak karesi** tam çizim ve mevsim kuralıyla 5 sürüm. Video yok, tek kare "Büyük Patlama: kaynağı tespit edildi." kartı paylaşılır. V.A.R.'ın arabelleğini paylaşırsa **3 gün**.
- Onay: yok (sonuç ekranında ayrı çizim). Apple: dinî yapı silueti yok.

### B2 · Camın İçi (Gerçeküstü)
Neden güçlü: 5. basamak; oyun oyuncunun gerçek anına sızıyor ("Saat üç buçuk. İkimiz de yatmalıyız. Önce sen."); bıyığın cama ezilmesi bedensel.
- **Daha absürt (ekleme):** Amca buğulu camın **içinden parmağıyla yazı yazar**, yazı oyuncuya **ters** görünür: önce skoru, sonra **"TERS YAZIYORUM ÇÜNKÜ İÇERİDEYİM"**. Oyuncu buğuyu silerse yazı da silinir, Amca yeniden yazar, bu kez daha küçük ve daha kızgın. 10. düşüşte camın içinden kendi terliğini çıkarıp camı **içeriden** silmeye çalışır.
- **Daha yapılabilir (kesinti):** eğme ve kayma ilk sürümde yok (`expo-sensors` = yeni derleme); "ses kapalı" ve "parlaklık en düşük" replikleri yok (sessiz anahtar güvenilir okunamaz, parlaklık okuma yeni modül ve araştırmanın FlexBright uyarısı). Pil/şarj `battery()` ile hazır, saat ve oturum sayısı bedava: **~25 replik, 2,5 gün**. Kalın Cam (üst üste biriken çatlak) çıkarılır: 1.1.6 riskini büyüten tek parça.
- Onay: sonuç ekranına silme etkileşimi kullanıcıya gösterilir; buğu 3 sn'de kendiliğinden açılır. Mevcut `batteryMood` esprisiyle aynı cümleyi kurmamalı.

### B3 · Üst Kat (Ses)
Neden güçlü: en ucuzu (yaklaşık 3 gün, yeni paket yok), İstanbul apartman kavgası kaba mizahın içinde; kulaklıkta oyuncu gerçekten yukarı bakar.
- **Daha absürt (ekleme):** düellonun sonunda, düşüşte **üst kattan bir terlik iner**: ekranın üst kenarından aşağı doğru gelir, camı Amca'nın terliğinden önce, ters yönden çatlatır. Altyazı: **"Üst kat da terlik atıyor. Bu apartmanda herkes atıyor."** 3. düelloda tavandaki vuruşlar **oyuncunun dokunuş ritmini taklit eder** (oyuncu nasıl basılı tuttuysa üst kat o sürelerle vurur): oyuncu kendi parmağını tavandan duyar.
- **Daha yapılabilir (kesinti):** ahize hoparlörü fikri tamamen çıkar (mikrofon izni riski); "yukarıdan" ses önceden işlenmiş dosya. Toz ve sıva yalnız üst kenarda, iniş alanına düşmez. Gaz kademesini zorlayan dal yalnız ses dosyası seçer, fizik ve şarj değişmez.
- Onay: yok (ses, titreşim, kenar parçacığı). Güçlü titreşim kapatılabilir.

Elenenler ve kısa neden: **Boğaz Yankısı** güzel ama `expo-notifications` + izin + yeni derleme, ve bildirimdeki gaz sesi "toplantıda çaldı" şikâyetine açık. **Bıyık** elde tutma için iyi, ama mevsim kuralıyla 15 arka plan görseli. **Parçalı Gazlı / Gazın Küresel Etkisi** güçlü satır ("Rüzgâr kuzeydoğudan, Amca'dan") ama 2. sunumdaki "bulut" ile karışma riski ve iki uzman aynı fikri yazmış. **Ekran Koruyucu** doğrudan 1.1.6 bölgesinde. **Terliği Kim Attı?** çok iyi bir döngü videosu, V.A.R. ile aynı tekrar altyapısını ve aynı "tekrar" tonunu paylaşıyor; aynı sunumda ikisi birbirini zayıflatır. **Yeniden'in Arkası** tek seferlik keşif, tekrar ödeme yok.

---

## C · Melez fikir: **"Alt Kattakiler"**

Birleştirilen: **Dipsiz Düşüş** (oynanış: düşüş bitmez, ekranın kenarına kadar gider) + **Üst Kat** (ses: boğuk komşu düellosu, ses ekranın dışından gelir) + **Camın İçi** (gerçeküstü: Amca telefonun içinde olduğunu bilir) + **Terliği Kim Attı?** (zaman: önceki sen, şimdiki sene tepki verir).

**Kanca:** Düştüğün her Amca ekranın alt kenarının hemen altında, telefonun içinde birikir; yeni koşuda alttan tavana vurur, sen gaz çıkardıkça boğuk gazla cevap verir, sayıları arttıkça insan kulesi kurup alt kenardan kafalarını uzatır ve seni seyreder.

**AN (saniye saniye):**
- **0 sn (1. düşüş):** Iskalama, terlik, çatlak (mevcut akış). Amca boşlukta kaybolmaz: ekranın alt kenarına kadar düşer, **küt**, telefon ağır titrer; alt kenarın hemen üstünde 6 piksellik bir bıyık ucu kalır.
- **Yeni koşu, 2 sn:** Yeni Amca ilk gazını çıkarır. Alttan, boğuk, kalın üç vuruş: **"tok. tok. tok."** Alt kenardan ince toz yükselir. Altyazı: **"Alt kat: önceki sen."**
- **5 sn:** Yeni Amca'nın her gazına alttan, boğuk ve biraz daha uzun bir gaz cevap verir. Yeni Amca bir an aşağı bakar, bıyığını düzeltir.
- **3. düşüşten sonra:** Alt kenarda üç bıyık ucu. Aralarında alt kenardan çıkan balonlar: **"Sen niye düştün?"** · **"Sen de düştün."** · **"Ben ilk düşendim, saygı."**
- **7. düşüşten sonra:** Alttakiler insan kulesi kurar; en üstteki Amca'nın kafası alt kenardan 40 piksel yükselir, kollarını kavuşturup yeni koşuyu izler. Yeni Amca ıskalarsa alttakiler kenara çekilip yer açar: **"Biz demiştik. Gel, yer var."**
- **12. düşüşten sonra:** En alttaki Amca ekranın altından **yukarı** bir terlik fırlatır; terlik camı aşağıdan, ters yönden çatlatır. **"Alttan da atılıyormuş."**
- **Oturum kapanınca** (uygulama 10 dk arka planda): dönüşte alt kenar boş, tek bir terlik kalmış. **"Alt kat boşaltıldı. 12 Amca evine gitti. Hepsi aynı eve."**
- **Sonuç kartı satırı:** **"Bugün alt katta 9 kişiydiniz. Hepiniz sendiniz."**

**Ne satılır, fiyat, satın alma anı:** **"Alt Kat"**, kalıcı, **49,99 TL [T]**. Satın al'a basınca düğme aşağı doğru **çekilir**, ekranın alt kenarından bir el onu içeri alır; boğuk bir ses: **"Aldım."** Altyazı: **"Alt kattan biri satın aldı. Sen olabilirsin."** Ek paket [T] 24,99 TL: **"Yan Daire"**: sağ kenarda duvara bardak dayamış bir Amca, yalnız nefes sesi; her gazda **"Duydum."** yazısı.

**Kazanma / kaybetme:** Alttakilerin sayısı yalnız oynayarak (düşerek) artar, parayla Amca satılmaz. Rekor koşusunda alttakiler alttan boğuk alkışlar. Hiçbir şey oyunu kolaylaştırmaz; alt kenar şeridi kulelerin iniş yüzeylerine değmez. Ayarlardan kapatılır, satın alınan kaybolmaz.

**Neden güler / ekran kaydı / tekrar öder:**
- **Güler:** oyuncunun kendi başarısızlıkları birikip ona seyirci olur ve yorum yapar; bu her oturumda daha kalabalık, daha ukala. Kaba ses (alttan boğuk gaz), kuru söz ("Hepiniz sendiniz."), ölçeğin mantık sonuna kadar büyümesi.
- **Kayıt:** "10 Amca alt kenardan kafa uzatıp beni izliyor" ve ters terlik karesi; altyazısız anlaşılır. Kulaklıkla alttan gelen vuruş, "kulaklıkla dene" dedirtir.
- **Tekrar öder:** Yan Daire (sağ kenar), sonra Üst Kat (üst kenar): telefonun dört kenarı dört komşu. Her kenar ayrı ürün.

**Apple riski:** Düşük-orta. Alt kenar şeridi ana çubuk (home indicator) bölgesinin **üstünde** kalır, sistem arayüzüne benzemez, dokunma almaz (`pointerEvents="none"`). Ters çatlak stilize ve çerçeve içinde; mağaza görüntüsünde baş rol değil. Güçlü titreşim kapatılabilir.

**Yapım maliyeti:** Görsel: bıyık ucu ve kafa (mevcut `RigAmca` kırpımı ve pozlarıyla, yeni çizim az), insan kulesi (rig tekrarı, 3 poz), ters terlik (mevcut terlik görseli, döndürülmüş). Yeni arka plan yok, mevsim kuralı uygulanmaz (kışta alttakilerin bıyığında kar, mevcut kar katmanından bedava). Ses: mevcut 6 gaz kaydının boğuk sürümü (süzgeç + 2–4 yarım ton aşağı), 3 vuruş, boğuk alkış (mahalle alkışından). Kod: oturum düşüş sayacı, alt şerit katmanı, gaz anında alttan cevap kuyruğu, eşik balonları, uygulama durumu dinleyicisi, Haptics. **3–4 gün, yeni paket yok, yeni derleme gerekmez.**

**Onay:** Fizik, puan, kamera yok. Oyun ekranına kalıcı bir kenar katmanı eklendiği için görsel değişiklik **kullanıcıya gösterilir**.

**Sunucusuz:** Evet; sayaç ve alttakiler cihazda.
**Absürtlük basamağı:** 4 (ölümler birikir, ölçek mantık sonuna gider) → 5 (telefonun alt kenarı bir kat, düşen sen sana tavandan vurur).

---

## D · Kullanıcıya sunulacak İLK 5 (V.A.R. dışı)

| Sıra | Fikir | Kaynak | Gün (gerçekçi) | Onay | Tek cümle gerekçe |
|---|---|---|---|---|---|
| 1 | **Büyük Patlama** | Gerçeküstü (+ B1 eki) | 3 (V.A.R. arabelleğiyle) / 4,5 (tek başına) | Yok | En yüksek ölçek şakası, satın almanın boşa olduğu açıkça söylenir ("Sonuç değişmedi."), onay istemez ve V.A.R.'ın tekrar altyapısını bedavaya kullanır. |
| 2 | **Alt Kattakiler** | Melez (oynanış + ses + gerçeküstü + Codex) | 3–4 | Görsel gösterilir | Yeni paket istemeden oyuncunun her düşüşünü ona seyirci yapıyor; her oturumda büyüyen tek fikir ve "telefonun dört kenarı dört komşu" ile tekrar satışı en net olan. |
| 3 | **Camın İçi** | Gerçeküstü (+ B2 kesintisi) | 2,5 | Etkileşim gösterilir | Pil okuma zaten kodda olduğu için en ucuz 5. basamak; "Saat üç buçuk, önce sen" türü replikler kişisel, ters yazı eki görsel kanıt üretir. |
| 4 | **Üst Kat** | Ses (+ B3 eki) | 3 | Yok | En ucuz ve en fiziksel şaka (oyuncu gerçekten yukarı bakar), İstanbul apartman kavgası tam yetişkin tonunda; Alt Kattakiler ile aynı ses altyapısını paylaşır. |
| 5 | **Ses Duvarı** | Ses | 3 | Yok (arka plan katmanı; kamera sarsıntısı eklenmez) | Tam şarjlı gazın sesten hızlı gitmesi ve 0,9 sn sonra gelmesi saf komedi zamanlaması; satın alma onayının da 1 sn geç "güm" diye gelmesi satın almanın kendisini şaka yapıyor. |

Not: Benim Dipsiz Düşüş'üm ilk 5'te değil: 6–8 gün, yeni küçük oyun döngüsü ve kamera onayı istiyor, sonu (telefonun gövdesine çatlak) 1.1.6'ya yaklaşıyor; en iyi parçası ("düşüş ekranın kenarına kadar gider") Alt Kattakiler'e taşındı. Oyuncu Değişikliği (çamaşır makinesi) ise fizik onayı istiyor ve V.A.R. ile aynı sunumda ikinci futbol şakası olur.

**Ortak altyapı sırası önerisi:** halka arabellek (V.A.R.) → Büyük Patlama aynı arabelleği kullanır; boğuk gaz sürümleri (Alt Kattakiler) → Üst Kat aynı dosyaları kullanır. Böylece ilk 5'in ikisi ikinci yapıldığında maliyetinin yaklaşık yarısına iner.
