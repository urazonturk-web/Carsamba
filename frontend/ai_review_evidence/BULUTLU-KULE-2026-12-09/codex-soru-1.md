# Bulutlu kule — afet atölyesi (2026-12-09)

## Kullanıcının isteği (aynen)
"şimdi biz sadece bir kule üzerinde oluşan buluta odaklanalım. şimdi oyunda yer yer bir kolonun üzerinde bir bulut belirsin ve o kuleye atlayınca ya yanımıza yıldırım düşsün ya kar yağsın ya çok büyük bir rüzgar olsun gibi doğal afetler olsun hatta deprem bile olabilir. bu fikri bu doğrultuda geliştirmeye çalışın diğer editörlerle de paylaş ve değerlendirme yapıp bana rapor sunun"

## Oyun (koddan)
- Byzantion: İstanbul çatılarında pijamalı, bıyıklı, huysuz Amca. Basılı tut, bırak, zıpla. Kuleden kuleye geçilir; düşünce terlik ekrana çarpıp camı çatlatır, sonuç kartı gelir.
- Her zıplamada gaz sesi ve iz. Kargalar, martılar, pijama gece modu.
- Mevcut olaylar: sis (src/game/fener.ts, "Sis bastı!"), tavla zarı (src/game/kurukafa.ts, 5 zıplama boyunca kuleler ±%20; "Geniş kuleler!/Dar kuleler!" bandı), yağmur ve kar (yagmur.ts, kis.ts, WeatherLayer.tsx, semsiye.ts), ortam olayları (AmbientEvents.tsx).
- Daha önce "yağmurlu kule" için senaryo atölyesi yapıldı: ai_review_evidence/YAGMURLU-KULE-SENARYO-2026-12-09/SENARYOLAR.md. Oradakini tekrarlama, üstüne kur.
- Ton: kuru, absürt, yetişkin mizahı. Çocuksu, duygusal değil. Amca'nın kısa, kuru cümleleri (src/game/copy.ts).

## Sınırlar
- Fizik, zıplama, iniş, çarpışma, kamera, kule üretimi, puan ve zorluk değişiklikleri kullanıcı onayı ister. Her öneride "[ONAY İSTER: …]" ile işaretle ve mümkünse yalnız görsel/sesli bir alternatifini de yaz.
- Oyun haksız olmamalı: oyuncu hiçbir zaman sebebini göremediği bir şeyle düşmemeli. Bulut önceden görünür, oyuncu o kuleye atlayıp atlamamayı seçebilmeli mi? Bunu tartış.
- Her arka plan ve hava görseli kar/kış/sonbahar/yağmur mevsimleriyle uyumlu olmalı.
- Sunucu yok. Dinî motif, Arapça ünlem, gerçek kişi/marka adı, siyaset yok. Deprem gerçek bir travma konusu: hafife alan, can kaybı ima eden bir şey yazma; nasıl ele alınacağını ayrıca değerlendir.
- Uydurma istatistik yok; gerçek oyun örneği verirken emin değilsen [T] yaz.

## Senin rolün: bağımsız ikinci görüş (oyun tasarımcısı)
Depo: /Users/bekirurazonturk/Projeler/Carsamba/frontend (salt okunur; src/game ve app/index.tsx'e bakabilirsin). Bulutlu kule fikrini geliştir: bulutun görünüşü ve haberi, her afetin (yıldırım, kar, rüzgar, deprem + en fazla 2 yeni afet) saniye saniye anı, Amca'nın kuru repliği, oyuna etkisi (onay isteyenleri işaretle), ödül, sıklık. Sonunda favorin ve 1 günlük deneme. Türkçe, düz, kısa cümleler. Yalnız markdown metnini yanıt olarak ver.
