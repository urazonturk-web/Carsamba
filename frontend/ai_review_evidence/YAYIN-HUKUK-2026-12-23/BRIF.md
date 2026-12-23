# Yeniden puanlama ve hukuk taraması — ortak brif (2026-12-23)

Kullanıcı: "diğer editörlere puanlat tekrar. ayrıca herhangi bir yasal ve hukuksal bir eksiğimiz var mı araştırın".

## Oyun
- Byzantion ("Byzantion: Çatıda Amca"): Türkiye'de yaşayan BİREYSEL (şirketsiz) geliştiricinin ücretsiz, reklamsız, tek dokunuş iPhone/iPad oyunu. Arayüz yalnız Türkçe; mağaza metni Türkçe + İngilizce (UK, US).
- Basılı tut, bırak, zıpla. Bıyıklı eşofmanlı Amca İstanbul çatılarında zıplar; her zıplayışta gaz çıkarır (çizgi mizah). Gerçek İstanbul havası (Apple WeatherKit), 12 kartpostal, 12 kedi, günün hedefi.
- Game Center: rekor ve haftalık sıralama, arkadaşa meydan okuma, 2 dk canlı yarış (GKMatch; sohbet yok). Arkadaş listesi iznine metin var.
- Satın alma: tek seferlik, yalnız görünüş. 4 karakter (Mafya Babası, Cadı, Korsan, Dansçı) 199,99 TL; Gölge 39,99 TL. Geri yükleme var. Şans kutusu, abonelik, reklam, hesap, takip, analitik, geliştiriciye ait sunucu YOK.
- Kayıtlar telefonda (AsyncStorage). Hava için sabit İstanbul koordinatı; kullanıcı konumu alınmaz.

## 22 Aralık'taki puanlamadan beri değişenler
- Mağaza sayfası TASLAK olarak dolu: 3 dilde metin, 7 iPhone + 7 iPad görseli, build 50, inceleme notu, elle yayın. Metinler: ai_review_evidence/MAGAZA-SAYFASI-2026-12-22/. Görseller: ai_review_evidence/TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9 ve ipad-13 (İngilizce sayfalar da Türkçe başlıklı görselleri kullanıyor; 01, 03 ve iPad 02'de gaz bulutu çizilmedi).
- Yaş 13+ (kaba mizah "Frequent"). İçerik hakları beyanı girildi. Ücretsiz; Çin hariç 174 ülke (Apple Afganistan ve Fas'ı çıkarıyor). Mac ve Vision Pro kapalı. Telif satırı dolu. App Privacy: Data Not Collected.
- Build 49-50: inceleyiciye deneme havası gösterme hatası düzeldi; Cadı düşünce kristal küre, Mafya düşünce karanlık kodes sahnesi.
- Hâlâ eksik: AB Digital Services Act beyanı, inceleme iletişim bilgisi, 5 satın almanın ve 2 sıralama tablosunun sürüme eklenmesi, destek sayfasının güncellenmesi. Build 50 gerçek telefonda uzun denenmedi. Dış test geri bildirimi az.
- Hedef gönderim: 28-30 Aralık 2026.

## Hukuk için kaynak bilgisi
- Görseller yapay zekâyla üretildi (OpenAI görsel üretimi) ve elle/kodla işlendi. Bir kısım kod da yapay zekâyla yazıldı; ilk iskelet Emergent adlı araçla kuruldu.
- Sesler: 6 gaz sesi Pixabay (assets/sounds/LICENSE-PIXABAY.md); papağan, Mafya, Cadı, Dansçı ve tam isabet sesleri ElevenLabs ücretli Starter; kalanı kodla sentez.
- Yazı tipi: SpaceMono (OFL). Kütüphaneler: React Native/Expo (MIT, Apache, BSD, ISC); iOS: SDWebImage, libavif, libdav1d, libwebp, hermes. Oyunun içinde açık kaynak lisans bildirimi YOK.
- Destek/gizlilik sayfası (herkese açık): https://urazonturk-web.github.io/byzantion-destek/ — kaynak ~/Projeler/byzantion-destek/index.html. Bilinen eskilik: Open-Meteo artık mağaza paketinde kullanılmıyor, "tea card" ifadesi eski.
