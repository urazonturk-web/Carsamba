# Tur 1 — Ses ve haptik (ses tasarımcısı)

Kaynak: BRIF.md, src/game/sfx.ts, mahalleSes.ts, amcaSesi.ts, assets/sounds/, app/index.tsx içindeki Haptics çağrıları. Kod değişmedi.

## Bugünkü durum (koddan)
- Sesler: charge, land, multi, record, fall, terlik, tam_1..8 (ödül merdiveni), 6 gaz kaydı (Pixabay, aPebble), kapalı mahalle sesleri.
- Gaz her zıplamada çalıyor (0,55–0,6). Tam isabette 80 ms sonra nota biniyor. Ortam zaten dolu.
- `playsInSilentMode: false`. Telefon sessizdeyse hiç ses yok. Haptik ise sürüyor.
- Oyun içi ses düğmesi haptiği kapatmıyor. Haptik ayrı bir kanal gibi davranıyor.
- Haptik bugün: iskele = Success, durak = Medium, ölüm/terlik = Heavy, bazı uyarılar = Warning. Ağır olanlar zaten "kötü olay" anlamı taşıyor.
- Ders: mahalle sesleri "takılma" ve "zamanlama" yüzünden kapatıldı. 14 ek oynatıcı yükü hissedildi. Afet sesleri bu hatayı tekrarlamamalı.
- Amca'nın konuşan sesi yok. Yazılı diyaloglar da reddedildi. Sesli tepki ancak sözsüz olabilir.

## Genel kurallar
1. Ses asla tek uyarı değil. Oyuncuların bir kısmı sessizde oynuyor. Bulut önce gözle okunmalı; ses ve haptik süs.
2. Uzaktan haber sesi bulut ekrana girdiğinde bir kez çalar. Döngü yok. Seviye vapur düdüğü kadar kısık (≈0,12–0,15).
3. Afet anı = bulutlu kuleye iniş. Sıra: land → 120–200 ms sonra afet sesi. Tam isabet notası korunur; afet onu bastırmaz, arkasından gelir.
4. Aynı anda en fazla: gaz + bir iniş/ödül sesi + bir afet sesi. Afet penceresinde gaz sesi bir kademe kısılır (oynatıcı volume ×0,6). Bus yok; düz volume ayarı yeter.
5. Yeni dosya sayısı az: afet başına 1–2 dosya, POOL=1. Toplam en fazla 8 yeni oynatıcı. Mono, 22,05 kHz, tepe −1 dB, kısa (≤2,5 sn).
6. Haptik seyrek ve kısa. Uzun titreşim yok. Heavy yalnız ölüm/terlikte kalsın ki afet onunla karışmasın.

## Bulut: uzaktan haber
- Yıldırım bulutu: çok uzak, alçak bir gürleme (1,2 sn, yumuşak bitiş). Şimşek yok, sadece "orada bir şey var".
- Kar bulutu: ses yok. Kar sessizdir; sessizliğin kendisi işaret. İstenirse ince bir rüzgar fısıltısı (0,08).
- Rüzgar bulutu: 1,5 sn kabaran uğultu, sonra söner.
- Haptik: bulut koşuda ilk kez göründüğünde tek Light tık. Sonrakilerde yok. Yoksa her bulut telefonu dürter.
- Sessiz modda: yalnız o ilk Light tık kalır. Yeter.

## Yıldırım
- Uyarı: inişten önce bulutun içinde yanıp sönen ışık (görsel). Ses yok.
- An: önce şimşek görüntüsü. Yıldırım "yanımıza" düşüyorsa çatırtı neredeyse anında gelir (0–80 ms). Bu gerçekçi: yakın düşüşte gecikme yok.
- Ardından 0,4–0,8 sn sonra uzun gürleme kuyruğu. Oyunda gerçek gecikme (km başına ≈3 sn) çok uzun; sıkıştırılmış hâli yeter.
- Komik ayar: çatırtıdan sonra kısa bir sessizlik (≈250 ms), sonra gaz sesinin tek bir kısık "pıt"ı. Amca'nın korkusu kendi sesiyle söylenir. Kelime yok.
- Haptik: çatırtıda Rigid (ya da Medium) + 120 ms sonra Light. İki darbe, bitti. Heavy değil.
- Dosyalar: `yildirim-catirti.wav` (0,4 sn), `gok-gurultu.wav` (2,2 sn). İkisi de kodla sentezlenebilir (gürültü patlaması + süzgeçli uzun gürültü + yankı).
- Erişilebilirlik: şimşek parlaması ekranı tümden beyazlatmasın; ışığa duyarlı oyuncular için kısa ve kısmi olsun. Bu görsel ekibin işi ama sesle birlikte zamanlanıyor.

## Kar
- An: dünya susar. Gaz ve iniş sesleri 2–3 zıplama boyunca alçak geçiren süzgeçten geçmiş gibi duyulur. expo-audio'da canlı süzgeç yok [T]; bu yüzden `land-kar.wav` adında boğuk bir "kırt" (kar çiğneme) ve gaz volume ×0,6 ile taklit edilir.
- Komik ayar: gaz sesi karda yine çalar ama ardından çok kısık bir "fşş" buhar sesi. Soğukta gaz da buhar çıkarır.
- Haptik: inişte Soft. Kar yumuşak düşer; titreşim de yumuşak.
- Dosyalar: `kar-inis.wav` (0,3 sn), `buhar.wav` (0,4 sn). Sentezlenebilir.
- Mevcut kar havası (kis.ts) ile çakışma: zaten karlı mevsimdeyse kar bulutu yeni bir ses değil, sadece yoğunluk. Ses tekrar etmesin.

## Rüzgar
- An: 1,5 sn uğultu kabarır, iniş sesi uğultunun altında kalır.
- Gaz sesi rüzgarda nasıl değişir: rüzgar süresince her zıplamada gaz normal çalar, 300 ms sonra aynı ses çok kısık (0,2) bir kez daha gelir. "Rüzgar geri getirdi" şakası. Tamamen sesle yapılır; fizik değişmez.
- Alternatif: gaz playbackRate 0,9 ve perde düzeltmesiz; ses uzar, sarkar [T: expo-audio'nun perde seçeneği cihazda doğrulanmalı].
- Rüzgar yatayda itecekse [ONAY İSTER: zıplama/fizik]. Yalnız ses ve görsel alternatifi: pijama paçası ve bıyık savrulur, uğultu çalar, fizik aynı.
- Haptik: uğultunun başında Light, ortasında Light. İki tık "esinti" hissi verir. Sürekli titreşim yok.
- Dosya: `ruzgar-ugultu.wav` (1,6 sn). Sentezlenebilir (süzgeçli gürültü + yavaş dalga).

## Deprem — ses açısından değerlendirme
- Bence ses ve haptikle deprem yapılmamalı. Gerekçe:
  - Gerçek depremi en çok çağrıştıran şeyler tam da ses ve titreşim: alçak gümbürtü, cam/bardak şıngırtısı, uzun titreşim. Oyunun elindeki araçlar bunlar.
  - Uzun ya da artan titreşim, telefonların deprem uyarısına benzeyebilir [T: Android deprem uyarısı sistemi var; desenini doğrulamadım]. Oyuncu bir an gerçek uyarı sanabilir. Bu kabul edilemez.
  - Türkiye'deki oyuncuların önemli bir kısmı için bu ses yakın bir anı. Komedi bunu taşıyamaz.
- Yine de tutulacaksa en yumuşak hâli:
  - Adı "deprem" olmasın. "Kule sallantısı" gibi tek kuleye ait, yerel bir şey olsun.
  - Gümbürtü yok, cam/bardak/avize sesi yok, siren yok, alarm yok.
  - Ses: tek kulenin kiremitleri "tıkır tıkır" (3–4 tahta tık, 0,5 sn). Komik, küçük, mekanik.
  - Haptik: en fazla iki Light tık. Uzun veya artan desen yok. Heavy yok.
  - Amca'nın tepkisi yok; durum hafif tutulur.
- Öneri: deprem yerine aşağıdaki "Dolu"yu koyun.

## Yeni 1: Dolu
- An: kiremitlere ve Amca'nın başına yağan sert tıkırtı. 1 sn, sık tıklar, sonra seyrekleşir.
- Komik ayar: bir tık diğerlerinden yüksek ve "tonk" sesli; Amca'nın kafasına düşen. Terlik sesiyle karışmasın diye daha ince.
- Haptik: 3 hızlı Light tık (60–80 ms arayla). Ritmik, kısa, oyuncak gibi.
- Dosya: `dolu.wav` (1,1 sn). Sentezlenebilir (rastgele kısa tıklar, tahta/kiremit rengi).
- Sessiz modda: 3 Light tık tek başına bile "dolu" diye okunuyor. Haptik açısından en iyi afet bu.

## Yeni 2: Boğaz hortumu (su hortumu)
- An: uzakta dönerek gelen ıslık + uğultu. Doğrudan kuleye değmez, arkadan geçer.
- Ses: 2 sn, sesi soldan sağa geçen bir uğultu hissi. expo-audio'da kanal kaydırma yok [T]; geçiş dosyanın içine stereo olarak yazılabilir (bu tek stereo dosya olur).
- Haptik: Light → Medium → Light. Yaklaşıp uzaklaşma.
- Fizik etkisi istenirse [ONAY İSTER: fizik]. Ses/görsel hâli: hortum geçer, Amca'nın pijama üstü havalanır, iniş aynı.
- Rüzgar'a çok yakın. İkisinden biri yeter; ben Dolu'yu tercih ederim.

## Amca'nın sesli tepkisi
- Kelime yok. Yazılı ve sesli diyaloglar reddedildi; tekrar denemek riskli.
- Sözsüz tek ses: kısa bir "hıh" ya da burun çekme. Yerel TTS (iiih/hooyt'ta kullanılan yol) ile üretilebilir. Ama o sesler "takılma" ile birlikte reddedildi.
- Benim önerim: Amca'nın tepkisi zaten var olan sesle verilsin: gaz sesi. Yıldırımda kısa korkmuş "pıt", karda buharlı gaz, rüzgarda geri gelen gaz. Yeni ses kimliği gerekmez, karakter tutarlı kalır.
- Sözsüz insan sesi ayrı bayrakla, varsayılan kapalı gelsin.

## Karışım tablosu (kısa)
| Olay | Ses düzeyi | Gecikme | Gaz etkisi | Haptik |
|---|---|---|---|---|
| Bulut görünür | 0,12 | 0 | yok | ilk kez Light |
| Yıldırım | çatırtı 0,6, gürleme 0,45 | 120 ms / +0,5 sn | sonrasında tek kısık pıt | Rigid + Light |
| Kar | iniş 0,5, buhar 0,25 | 150 ms | 2–3 zıplama ×0,6 | Soft |
| Rüzgar | 0,4 | 120 ms | yankı 0,2, 300 ms | Light ×2 |
| Dolu | 0,45 | 150 ms | yok | Light ×3 |
| Kule sallantısı (deprem yerine) | 0,35 | 150 ms | yok | Light ×2 en fazla |

Ölüm anı her zaman kazanır: afet sesi çalıyorsa terlik çarpmasında durdurulur (stopSfx).

## Yeni sesler nereden
- Öncelik: kodla sentez. Mevcut charge/land/terlik böyle yapıldı; lisans yok, indirme yok. Gök gürültüsü, rüzgar, dolu, kar çiğneme, buhar sentezle iyi sonuç verir.
- İkinci yol: ElevenLabs ses efekti üretimi (tam isabet notaları böyle yapıldı, kullanıcı kabul etti). Üretilmiş sayılır. Kullanım koşulları hesap türüne bağlı [T]; kullanıcı onayı gerekir.
- Üçüncü yol: Pixabay (gaz sesleri gibi) ya da yalnız CC0 lisanslı kayıt. İndirme ve lisans için kullanıcı onayı şart. LICENSE dosyasına eşleme yazılmalı.
- Kullanıcıya önce 2–3 aday dinletilmeli. Gaz sesinde ilk sentez reddedilmişti; komik ağırlığı olan sesler gerçek kayıt istiyor olabilir. Doğa sesleri için sentez yeterli.

## Sessiz modda ne olur
- Telefon sessizde: oyun sesi yok (bugünkü ayar). Haptik devam eder. Bu yüzden her afetin ayırt edici bir haptik deseni var: yıldırım iki sert, kar bir yumuşak, rüzgar iki hafif, dolu üç hızlı.
- Oyun içi ses kapalı: haptik bugün kapanmıyor. Bu afetlerde de öyle kalsın; ayrı "titreşim" ayarı yoksa haptik az ve kısa tutulmalı.
- Sistem haptiği kapalıysa: yalnız görsel kalır. Tasarım buna dayanmalı; bulut ve afet tamamen gözle okunmalı.

## Riskler
- Takılma: ses dosyaları uygulama açılışında değil, ilk bulut ihtimali olan koşuda bir kez yüklenmeli. POOL=1.
- Zamanlama: setTimeout zinciri uzarsa ses görüntüden kayar. Afet sesi görüntünün başladığı karede tetiklenmeli; gecikmeler 200 ms'yi geçmesin (gürleme kuyruğu hariç).
- Tekrar: her afet koşuda nadiren gelmeli. Aynı gürleme üst üste duyulursa şaka söner. Yıldırım için 2 gürleme çeşidi yeter.

## Favorim
Yıldırım. Ses ve haptik açısından en net an: şimşek, çatırtı, kısa sessizlik, Amca'nın korkmuş tek "pıt"ı. Tamamen sentezlenebilir, sessizde iki sert tıkla bile okunur. İkinci tercihim Dolu (haptikte en iyisi). Deprem ses ve titreşimle yapılmamalı.
