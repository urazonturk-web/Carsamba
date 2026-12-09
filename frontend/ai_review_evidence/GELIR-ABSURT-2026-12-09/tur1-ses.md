# Tur 1 — Ses tasarımcısı (2026-12-09)

Çıkış noktası: Amca'nın gazı zaten oyunun en çok konuşulan sesi. `sfx.ts` içinde altı gerçek kayıt var (kısa/orta/uzun), şarj süresine göre seçiliyor (`playFart(charge)`). Aşağıdaki dört fikir bu sesi bir **ürün dünyasına** çeviriyor. Hiçbiri iniş sesi paketi, müzik, plak ya da aile sesi değil. Hiçbiri zıplama fiziğine, puana ya da kameraya dokunmuyor.

---

## 1. Görgü Kursu Sertifikası

**Kanca:** Amca'yı susturmak için para ödersin. Amca susar. Sonra hepsini birden çıkarır.

**AN (saniye saniye):**
- 0 sn: Mağazada resmî bir belge var: "Kamusal Alanda Ses Disiplini — Temel Seviye. Katılımcı: Amca." Altında mühür, imza ve "Devam zorunludur" ibaresi.
- 2 sn: Satın alınca Amca'nın bıyığı düzelir, yakasına bir rozet takılır. İlk zıplamada gaz yok, yalnız boğuk bir "hıhh" ve yanakların şişmesi.
- 5 sn: Köşede bir **basınç saati** belirir (kombi manometresi gibi). Her sessiz zıplamada iğne biraz ilerler, Amca'nın yüzü biraz kızarır, bıyığı titrer.
- 8 sn: 6. zıplamadan sonra Amca'nın içinden belli belirsiz bir kaynama sesi, düdüklü tencere fısıltısı duyulur.
- 11 sn: Saat kırmızıya girer. Ses neredeyse tamamen kesilir, yalnız Amca'nın burnundan nefes ve uzaktan bir martı.
- 13 sn: 10. zıplamada (ya da düşüşte) birikmiş hepsi tek seferde: 3–4 saniyelik, katmanlı, gerçekten utanç verici uzun bir ses. Altına mahallede park hâlindeki üç arabanın alarmı, kaçışan martılar, bir pencerenin kapanma sesi eklenir.
- 17 sn: Ekranın üstünde kuru bir damga: "KURS TAMAMLANAMADI. Sertifika geçerliliğini korumaktadır."
- 19 sn: Basınç saati sıfırlanır, Amca rozetini düzeltir, kurs yeniden başlar.

**Satılan:** Kalıcı (tüketilmeyen) "Görgü Modu" anahtarı, 39,99 TL. Ayarlarda açılıp kapanır; bir kez alınır, hiç kaybolmaz. İsteğe bağlı üst seviye: "İleri Seviye Görgü" (59,99 TL) birikmeyi 20 zıplamaya çıkarır; patlama daha uzun ve mahalleye bir de "kim o?" kapıcı sesi eklenir.

**Kazanma/kaybetme:** Oyunda kazanılmaz, yalnız satın alınır. Oynanışa etkisi sıfır; yalnız ses ve yüz animasyonu değişir. Düşüş birikmiş basıncı erken boşaltır (komik ceza, puan cezası yok).

**Neden güler / paylaşır / tekrar öder:** Satın almanın kendisi şaka: susturmak için para veriyorsun, karşılığında en büyük gaz geliyor. Basınç saati gerilim kuruyor; oyuncu 10. zıplamayı arkadaşına kaydetmek için bekliyor ("dinle şunu, 10 zıplama tuttu"). Tekrar ödeme sebebi ileri seviye; ama asıl gelir "bunu ben de istiyorum" diyen arkadaştan gelir.

**Apple riski:** Düşük. Tüketilmeyen satın alma, "Satın Alımları Geri Yükle" gerekir. Kaba mizah beyanı zaten düşünülüyor. Belge görseli gerçek bir kurumu taklit etmemeli (mühürde kurum adı yok, "Mahalle Ses Disiplin Kurulu" gibi uydurma).

**Yapım maliyeti:** Ses: 1 boğuk "hıhh" (3 çeşit), 1 iç kaynama döngüsü, 1 uzun patlama (mevcut uzun kayıtların katmanlanması + pitch aşağı + 2 araba alarmı + martı kaçışı; telifsiz kaynaktan veya ElevenLabs SFX ile). Görsel: basınç saati, kızaran yüz, rozet, belge. Kod: sayacı tutan küçük durum, `playFart` öncesi bir dal. Toplam 2–3 gün.

**Sunucusuz:** Evet. Tüm sesler pakette, sayaç bellekte, satın alma yalnız StoreKit/yerel doğrulama.

---

## 2. Ses Tapusu

**Kanca:** Kendi sesini kaydet, Amca'nın gazı o olsun; noterden geçmiş gibi bir tapu belgesiyle.

**AN:**
- 0 sn: "Tapu Müdürlüğü — Ses Parseli Tescil Başvurusu" ekranı. Büyük kırmızı kayıt düğmesi, altında "Süre: en fazla 1,5 saniye. Başvuru sahibi sesin kendisine ait olduğunu beyan eder."
- 3 sn: Oyuncu basar, kendi ağzıyla bir ses çıkarır (ağız gazı, "pırt", öksürük, ne isterse). Dalga biçimi ekranda çizilir.
- 5 sn: Uygulama sesi otomatik "amcalaştırır": biraz aşağı çeker, boğuklaştırır, sonuna kısa bir titreşim ekler. Önce ham hâli, sonra işlenmişi çalınır; fark komik.
- 8 sn: Tapu belgesi basılır: parsel şekli oyuncunun dalga biçiminin ta kendisi. "Ada: 14, Parsel: pırt, Cinsi: Hava, Malik: Sen." Islak imza ve damga sesi.
- 11 sn: Oyuna dönülür. İlk zıplamada Amca oyuncunun sesini çıkarır. Şarj süresi sesin hızını değiştirir: kısa basış hızlı ve tiz, tam şarj yavaş ve kalın.
- 14 sn: Sonuç ekranında kuru bir satır: "Bu ses tescillidir. İzinsiz kullanım halinde ne olacağı belli değildir."

**Satılan:** "Tapu Harcı": 1 ses yuvası 49,99 TL (kalıcı). 3 yuvalı "Hisseli Tapu" 99,99 TL: kısa/orta/uzun zıplamaya ayrı ses. Yuvaya istediğin kadar yeniden kayıt yapılabilir; yuva hiç kaybolmaz.

**Kazanma/kaybetme:** Yalnız satın alma. Oynanış etkisi yok. Ayarlardan orijinal gaza dönülebilir.

**Neden güler / paylaşır / tekrar öder:** Arkadaşının sesini kaydedip onun sesiyle oynamak, ona ekran kaydını göndermek: bu oyunun en doğal paylaşım anı. Tapu belgesi ekran görüntüsü tek başına paylaşılır. Tekrar ödeme: ikinci ve üçüncü yuva.

**Apple riski:** Orta-düşük. Mikrofon izni ve açık amaç cümlesi gerekir ("Amca'nın sesi olarak kullanmak için"). Kayıt cihazdan çıkmaz, kullanıcılar arası paylaşım yok; bu yüzden kullanıcı içeriği denetimi (1.2) kapsamına girmez. Çocuk kategorisinde değiliz. Kaydedilen sesin içeriğini oyun denetlemez; kalıcı ama yalnız o cihazda.

**Yapım maliyeti:** Kod en ağır kısım: `expo-audio` ile kayıt, `documentDirectory`'ye yazma, oynatmada `rate`/pitch ile şarja bağlı değişim, basit filtre (önceden işlenmiş ikinci dosya olarak kaydetmek en güvenlisi). Görsel: tapu belgesi + dalga biçiminden parsel çizimi. Ses: damga, ıslak imza. 4–5 gün.

**Sunucusuz:** Evet. Ses dosyası cihazda, yedekleme dahil hiçbir yere gönderilmez (iCloud yedeğinden hariç tutulabilir).

---

## 3. Resmî Spiker

**Kanca:** Her gazı, ağır ve ciddi bir haber spikeri canlı yayında anons eder.

**AN:**
- 0 sn: Ekranın altına eski bir haber bandı kayar: "SON DAKİKA".
- 2 sn: Amca zıplar, gaz çıkar. Bir saniye sessizlik. Sonra tok, ağır, kuru bir erkek sesi: "Saatler on dördü yedi geçiyor. Amca, az önce Karaköy semalarında bir buçuk saniyelik bir açıklama yaptı."
- 6 sn: Sonraki uzun gazda: "Yetkililer açıklamanın içeriği hakkında yorum yapmaktan kaçındı."
- 9 sn: Üst üste üç kısa gazda: "Gelişmeleri sizlere anbean aktarmaya devam ediyoruz."
- 12 sn: Düşüşte, terlik ekrana çarparken: "Az önce aldığımız bilgiye göre Amca yere indi. Yaralı yok. Koku var."
- 15 sn: Tam isabet serisinde spiker sesi gergin, hızlı bir maç anlatıcısına döner; seri bozulunca hemen ciddi haber tonuna geri çekilir: "Pardon. Yayınımız devam ediyor."
- 18 sn: Sonuç ekranında bant: "Amca bugün toplam 37 açıklama yaptı. Kamuoyu bekliyor."

**Satılan:** "Yayın Hakkı" kalıcı paket 59,99 TL (yaklaşık 60 anons satırı). Ek "Gece Bülteni" 29,99 TL: gece bölümünde fısıltı tonlu spiker ("Komşuları uyandırmamak için kısık sesle bildiriyoruz").

**Kazanma/kaybetme:** Yalnız satın alma. Anons sıklığı sınırlı (her 3–5 zıplamada bir, aynı satır 20 dakikada bir tekrarlanmaz), aksi hâlde çabuk sıkar. Müzik/ambiyans anons sırasında 6 dB eğilir (ducking).

**Neden güler / paylaşır / tekrar öder:** Kaba bir sesin üstüne aşırı ciddi bir ses: oyunun onaylı sonuç ekranı tonunun sesli hâli. Tek bir anons klip olarak paylaşılır. Tekrar ödeme: tematik bültenler (kar bülteni, yağmur bülteni, sis bülteni); mevsim kuralıyla uyumlu.

**Apple riski:** Düşük. Gerçek bir spikerin sesi, kanalı ya da logosu kullanılmamalı; ses ya kiralık seslendirme sanatçısı ya da lisanslı TTS. Haber bandında gerçek kanal izlenimi verilmez.

**Yapım maliyeti:** Ses ağırlıklı: 60–80 satır metin yazımı + seslendirme (ElevenLabs ile 1 gün, insan seslendirmeyle 1 hafta), anons kuyruğu ve tekrar önleyici kod, ducking. Görsel: haber bandı. Türkçe/İngilizce iki dil ayrı kayıt ister. 3–4 gün (TTS ile).

**Sunucusuz:** Evet. Tüm satırlar pakette veya satın alımla birlikte uygulama paketinde (On-Demand Resources de olur, yine Apple'ın kendi altyapısı).

---

## 4. Egzoz Muayenesi

**Kanca:** Amca'nın gazı bir motor sınıfına geçer; eski taksi marşı, ilk basışta tutmaz.

**AN:**
- 0 sn: Muayene istasyonu ekranı. Amca bir rampanın üstünde, arkasına bir ölçüm hortumu takılmış. Görevli sesi: "Bas bakayım."
- 3 sn: Oyuncu basılı tutar. Gaz yerine eski bir taksinin marş sesi: "rırırırı..." Şarj ne kadar uzunsa marş o kadar uzun döner.
- 5 sn: Kısa bırakırsa marş tutmaz, kuru bir "pıt" ve bir öksürük duman bulutu. Tam şarj bırakırsa motor tutar: "vrrrom", sonra bir patlak egzoz "PAT!".
- 8 sn: Ekranda emisyon raporu: "Ölçülen değer: 94 desibel. Sınır: 80. SONUÇ: Ağır kusurlu. Geçti."
- 10 sn: Satın alınan "motorlar" arasında: eski taksi (marş tutmaz), dolmuş kornası ile biten uzun gaz, motosiklet (kısa basışta "bırırık"), vapur kazanı (tam şarjda uzun düdük + buhar).
- 13 sn: Oyunda her zıplamada seçili motorun sesi şarja bağlı üç kademede çalar; yeşil gaz izi motora göre egzoz dumanına döner.

**Satılan:** Her motor 24,99 TL, dördü birden "Filo" 69,99 TL. Kalıcı. Muayene raporu ekranı ücretsiz.

**Kazanma/kaybetme:** Satın alma. İstersen 1 motor (motosiklet) 50 tam isabetle kazanılabilir, "satılan şey oynanışla da kazanılır" dengesini kurar.

**Neden güler / paylaşır / tekrar öder:** Şarj süresinin "marş tutacak mı" gerilimine dönüşmesi; kısa basışta marşın tutmaması saf bedensel komedi. Muayene raporu ("Ağır kusurlu. Geçti.") tek başına ekran görüntüsü. Tekrar ödeme: yeni motorlar.

**Apple riski:** Düşük. Gerçek araç markası, model adı, plaka formatı kullanılmaz. "Kozmetik ses" net yazılır.

**Yapım maliyeti:** Ses: motor başına 3 kademe (kısa/orta/uzun) x 2 çeşit = 6 dosya, toplam 24 dosya; çoğu telifsiz kayıt + düzenleme. Mevcut `playFart` zaten şarja göre kademe seçiyor, yalnız ses kaynağı tablosu değişir. Görsel: muayene ekranı, duman izi renkleri. 3 gün.

**Sunucusuz:** Evet. Ses dosyaları pakette.

---

## Favorim: 1. Görgü Kursu Sertifikası

Neden: Satın almanın kendisi şaka (susturmak için para ver, en büyük gazı al). Oyunun kuru-ciddi tonunu tek bir resmî belgeye bağlıyor. Paylaşım anı kendiliğinden kuruluyor (basınç saati dolarken kayda basılır). Oynanışa, fiziğe, puana sıfır etki. Yapımı mevcut altı kayıt ve `playFart` üstüne en ucuz fikir. Sunucu yok, mikrofon izni yok, Apple riski en düşük.
