# Korsan ses paketi — ElevenLabs Sound Effects istemleri (her biri 3 aday)

Kural: gerçek melodi, marka, kişi, silah sesi yok. Kuru, gerçekçi, tek olay; müzik yok, arka plan yok.
Dosyaları `elevenlabs/` klasörüne şu adlarla koy: `<kod>-1.mp3`, `<kod>-2.mp3`, `<kod>-3.mp3`.

| Kod | Süre | İstem (İngilizce, olduğu gibi) |
|---|---|---|
| tahta | 0.5 s | A single dry knock of a wooden peg leg landing on a clay roof tile, short and hollow, no reverb, no music |
| bot | 0.5 s | One heavy old leather boot stepping down onto a clay roof tile, single dull thud, no reverb, no music |
| papagan-taklit | 1.0 s | A parrot perfectly imitating a short human fart sound, then one small proud squawk, dry close recording, no music |
| papagan-kac | 1.5 s | A startled parrot squawking loudly and flapping its wings as it flies away, dry, no music |
| harita | 0.6 s | An old thick parchment map slapping flat against a glass window, one wet paper slap, no music |

Toplam 15 üretim. Gaz için ayrı üretim yok: oyundaki mevcut gaz sesi kalır, papağan taklidi ardından gelir.

## Erişim yoklaması (2026-12-12, kullanıcı: "api anahtarı olabilir mi diye diğer çalışma sayfalarına sor, codex dahil")
Sorulanlar: oyun yöneticisi, kardeş ses oturumu, kitap serisi, çizgi film, Chatterbox oturumları ve Kıvılcım. Anahtar değeri istenmedi; parola deposu taranmadı.
- Hiçbir yerde ElevenLabs API anahtarı yok (kabuk dosyaları, proje betikleri, Kıvılcım ortamı: tanımsız).
- Önceki ElevenLabs sesleri sitede elle üretilip indirildi (kitap, film, büyük olasılıkla tam isabet).
- ElevenLabs Starter aboneliği 31 Ekim'de iptal; hesap "Pay as you go" -> her üretim ücretli.
- Kıvılcım'da Runway ses efekti aracı var (runway_generate_sound_effect); Runway kredisi harcar.

## ElevenLabs hesap kontrolü (2026-12-12, kullanıcı Chrome'da giriş yaptı)
- Plan: Free ("Pay as you go"), 804 / 10.000 kredi kullanılmış.
- Ses efektleri, plan karşılaştırma tablosu: Free = ayda 50 üretim, ek üretim $0.07, ticari kullanım "Personal use only", iptalden sonra haklar sürmez, yalnız MP3. Starter ($6/ay) ve üstü = "Commercial", WAV 48 kHz.
- Sonuç: Free planda üretilen ses efekti satılan bir uygulamada kullanılamayabilir (hukuki görüş değil, sitedeki tabloya göre). Starter 31 Ekim'de iptal edildiyse, 6 Aralık'ta üretilen tam isabet sesi (A3) da bu durumda olabilir: ayrıca kontrol edilmeli.
- Hiçbir şey üretilmedi, ödeme yapılmadı.

## Tam isabet sesinin kaynağı (2026-12-12, kullanıcı: "ilk önce ilk seslerin nerede üretildiğini kontrol et")
- ElevenLabs > Sound Effects > History: "December 5" altında A ("two quick ascending pizzicato notes, bright plucked strings, short happy game reward", v3, 4 x 2.0 s) ve B-E istemleri. Yani A3 bu hesapta, 5 Aralık'ta üretildi. Yerel dosyalar (TAM-ISABET-SES-2026-12-05/elevenlabs/*.mp3) 5 Aralık 22:38'de indirilmiş (karantina işareti var, kaynak adresi kaydı yok).
- Faturalar: 28 Eylül $7,20 ödendi (Starter dönemi), 28 Ekim $0 (ücretsiz plana geçiş). 5 Aralık'ta hesap Free plandaydı.
- Sonuç: tam isabet sesi Free planda üretildi; plan tablosuna göre Free ses efektleri "Personal use only". Ayrıca Free planda üretimler Explore sayfasında başkalarıyla paylaşılabiliyor (üretim kutusunun altındaki not). Hukuki görüş değildir; ElevenLabs koşullarının kesin metni okunmadı.

## Starter ile üretim (2026-12-12, kullanıcı: "Starter'a geç, yeniden üret", aboneliği kendisi başlattı)
- Plan: Starter aylık, 383,37 TL (KDV dahil), yenileme 12 Ocak 2027. Ses efektleri tabloda "Commercial".
- Ayarlar: SFX v3, döngü kapalı, süre Auto, istem etkisi %30, istem iyileştirme açık. Her istem 4 aday, istem başına 68 kredi.
- Tam isabet: aynı istem ("two quick ascending pizzicato notes, bright plucked strings, short happy game reward") -> tam-isabet/elevenlabs/A-1..4.wav. A-5.wav: aynı adla gelen fazladan bir indirme; ses diğerlerinden farklı ama kimliği bugünkü üretim (Starter). WAV 48 kHz.
- Korsan: 5 istem (yukarıdaki tablo) x 4 aday -> korsan/elevenlabs/<kod>-1..4.wav (tahta 1 s, bot 2 s, papagan-taklit 4 s, papagan-kac 5 s, harita 2 s).
- Dinleme: tam-isabet/dinle-tam-isabet.mp3 (ilk ses eski A3, karşılaştırma için) ve korsan/dinle-korsan.mp3; zamanlar yanındaki .txt dosyalarında. Baş/son sessizlik kırpıldı, tepe -1 dB.
- Henüz oyuna bağlanmadı; kullanıcı seçimi bekleniyor.

## Dinleme düzeni (2026-12-13, kullanıcı: "adayları ve hangi sesin yerine geçeceklerini tek tek ayrı ayrı düzenle")
- Tek karışık dosya kaldırıldı. Yerine DINLE/ klasörü: her ses yuvası ayrı klasör (simdiki.mp3 + aday-N.mp3) ve DINLE/index.html (sesler gömülü, tarayıcıda açılır).
- Yuvalar: 1 tam isabet (tam_1-8) | 2 Korsan iniş tahta bacak (land) | 3 Korsan iniş bot (land) | 4 papağan gaz taklidi (yeni) | 5 papağan kaçar (yeni, düşüşte) | 6 harita cama yapışır (terlik çarpma yerine).

## Yeniden kontrol (2026-12-13, oyun yöneticisi iletti; kullanıcı: "e zaten starter plandayız")
- Faturalar: 28 Eylül $7,20 (Starter) | 28 Ekim $0 (Free'ye geçiş) | 12 Aralık 16:43 $7,20 (Starter yeniden; kullanıcı 12 Aralık'ta bu oturumda başlattı). Abonelik sayfası: "Starter plan", yenileme 12 Ocak 2027.
- Sonuç: Hesap bugün Starter'da, bu doğru. Ama 28 Ekim-12 Aralık arası Free'deydi; tam isabet A3 5 Aralık'ta bu aralıkta üretildi. Starter'a dönüş geriye dönük üretimleri kapsıyor mu, ElevenLabs koşulları okunmadan bilinmiyor (hukuki görüş değil).
- 12 Aralık 16:43 sonrası üretilenler (tam isabet A-1..5, Korsan 1. ve 2. tur, papağan) Starter'da üretildi.
- Ödeme ya da plan değişikliği yapılmadı.
