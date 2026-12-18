# Editör puanlaması, ikinci tur — Byzantion (2026-12-18)

Kullanıcı: "oyunu puanlatalım" (ikinci tur). İlk tur 16 Aralık'taydı, ortalama 6,5/10: `ai_review_evidence/EDITOR-PUAN-2026-12-16/RAPOR.md` ve editör dosyaları. O günden beri yapılanlar aşağıda.

## Oyun kısaca
- Byzantion: iPhone oyunu, Expo/React Native. Sunucu yok, Türkçe. Şu an TestFlight'ta, App Store'a çıkmadı. Kullanıcı yayına geçmek istemiyor, test ve ekleme sürüyor.
- Oynanış:
  - Tek dokunuş. Basılı tut, şarj olsun, bırakınca karakter bir sonraki İstanbul çatısına zıplar.
  - Tam ortaya iniş "tam isabet" sayılır, seri olarak yükselir.
  - Fazla basınca karakter düşer.
  - Bulutlu kulede fazla beklersen yıldırım çarpar.
  - Kırmızı iksir kuleleri daraltır, mavi genişletir.
  - Hava değişir: kar, yağmur, sonbahar, gece.
  - Ayrıca kediler, kartpostallar, günlük hedef, sıralama ve canlı yarış var.
- Karakterler:
  - Amca (ücretsiz): eşofman, bıyık, terlik. Zıplarken gaz çıkarır; gaz yalnız onda var.
  - Kalıcı satın alınan dört karakter, her biri 79,99 TL:
    - Mafya Babası: çanta bileğine kelepçeli. Düşerse paralar cama yapışır, polis gelir.
    - Süpürgeli Cadı: basılı tutunca çalı döner. Fazla basarsa ekran mavi "BÜYÜ HATASI" ekranına döner.
    - Korsan: papağanı var. Düşerse hazine haritası cama yapışır.
    - Diskodan Çıkamayan Dansçı: afro peruk. Fazla basarsa peruk havada kalır.
  - Satın alınan karakterler yalnız görünüşü değiştirir; zıplama ve puan aynı.
- Sesler: her satılık karakterin kendi zıplama ve uzun atlayış sesi var. Amca'da osuruk var. Tam isabet sesi marimba merdiveni.


## 16 Aralık'tan beri değişenler (git log ve AI_REVIEW.md sonundaki bölümler)
- "Amcaya çay ısmarla" bahşişi tamamen kaldırıldı.
- Karakter kartında "Önizle" (satın almadan şakayı görme), tam isabet yazısı (ilk isabette ve 3'lü seriden sonra), tam kıvam bonusu yalnız inişte, iksir rengi parmak kalkınca sabit.
- Gaz lakabı yalnız Amca'da; satın alınan karakter silinmez; geri yükleme ve fiyat hataları söyleniyor.
- Ses düzeyleri dengelendi; Mafya/Dansçı aşırı basış sesleri düzeltildi; tam isabet sesi marimba; yeni rekor sesi; papağan sesi yumuşatıldı.
- Dar kuleler seyrekleşti (tırmanış tavanı 220). İlk 3 durakta kolay başlangıç (geniş ve yakın kule) TestFlight'ta açık, deneniyor.
- Dansçı ve Mafya'nın uçuşta kaybolma hatası düzeltildi. Paket 150 MB'a indi.
- Karaktere göre oyun sonu lakapları; oyun yazıları sadeleştirildi (kullanıcı yapay zekâ havasını sevmedi).
- Üsküdar kartpostalı yenilendi.
- Tam isabet şeridi ölçüldü: isabetli inişlerin %30'u tam isabet, dar kulede %44 (`ai_review_evidence/TAM-ISABET-OLCUM-2026-12-18/cikti.txt`). Kullanıcı şeridi değiştirmedi.
- Kendi kendine oynayan test botu var (yalnız test paketinde).
- Yeni deneme tanıtım videosu: `ai_review_evidence/VIDEO-DENEME-2026-12-18/cikti/mafya-polis-yazisiz.mp4`.
- TestFlight build 40: 8 dış testçi; şimdiye kadar çökme ve geri bildirim yok.

## Bakılacak yerler (frontend/ klasörüne göre)
- Kod:
  - `app/index.tsx`: ana oyun, büyük dosya; ilgili yerleri ara.
  - `src/game/`: karakterler, hava, iksir, ses, kart ve diğer oyun parçaları.
  - `src/game/karakter.ts`: karakter listesi ve açıklamalar.
  - `src/game/copy.ts`: oyun içi yazılar.
- Kararlar ve geçmiş: `GAME_STUDIO.md` (uzun, KARAR ve RED notları var) ve `AI_REVIEW.md`.
- Görüntü:
  - Mağaza görselleri: `ai_review_evidence/TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/*.png`.
  - Ham ekranlar: `ai_review_evidence/TANITIM-GORSEL-2026-12-15/ham/iphone/*.png`.
  - Klipler: `ai_review_evidence/TANITIM-GORSEL-2026-12-15/klip/`.
  - Cadı: `ai_review_evidence/KARAKTER-SES-2026-12-12/paket/*.jpg` ve `*.mp4`.
  - Video kareleri gerekirse ffmpeg ile çıkarılabilir.
- Mağaza metni: `ai_review_evidence/PAZARLAMA-2026-12-12/APP-STORE-METIN.md` ve `ai_review_evidence/TANITIM-2026-12-15/TANITIM-METINLERI.md`.

## İstenen
Kendi alanına göre oyunu puanla. Her başlık 1–10 puan alsın, sonunda genel puan ver. İlk turdaki kendi alanının dosyasını oku; her başlıkta önceki puanı ve değişimin nedenini yaz. İlk turdaki düzeltmeler gerçekten yapılmış mı, kodda kontrol et.

Her puanın yanına iki şey yaz:
- **Güzel olan:** neden güzel olduğuyla birlikte.
- **Olmamış olan:** nedeniyle ve somut bir düzeltme önerisiyle birlikte.

Her iddiayı dayandığı dosyaya ya da görüntüye bağla. Görmediğin, yalnız tahmin ettiğin şeyi "doğrulanmadı" diye işaretle. Gerçek cihazda oynamadın; bunu unutma.

Sonda şu üç listeyi ver:
- En iyi 3 şey.
- En acil 3 düzeltme.
- Satışı en çok artıracak 1 şey.

## Kısıtlar
Bunlar oyunun kurallarıdır; öneriler bunlara uymalı.
- Fizik, kamera, kule üretimi, skor ve zorluk değişikliği kullanıcı onayı ister. Öneri olarak yazılabilir.
- İçerik:
  - Gaz ve osuruk yalnız Amca'da olur.
  - Teyze, kapıcı, muhtar, martı ve vapur karakteri yok.
  - Din, siyaset, gerçek marka ya da kişi yok.
  - Çocukça ya da müstehcen değil.
- Oyun içi lafların uzunluğu 2–6 kelime olmalı. Düz konuşma olsun, imge ve süs olmasın.
- Hiçbir dosyayı değiştirme. Yalnız kendi rapor dosyanı yaz: `ai_review_evidence/EDITOR-PUAN-2026-12-18/editor-<alan>.md`.
- Türkçe, kısa ve düz cümleler.
