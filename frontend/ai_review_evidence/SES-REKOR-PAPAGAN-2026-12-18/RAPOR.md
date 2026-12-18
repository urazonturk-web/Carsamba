# Rekor ve papağan sesi — 2026-12-18

Kaynak: Gemini dinleme turu (GEMINI-SES-2026-12-17): record.wav "yeni rekor için sönük", papağan "tiz, uzun oyunda kulak yorar".
Kullanıcı iki adaydan "Rekor A, papağan A" seçti (dinleme: dinle-rekor-papagan.m4a).

- Rekor A: tam-1, tam-3, tam-5, tam-8 marimba notaları 90 ms arayla, ardından record.wav (380 ms). Yeni dosya assets/sounds/rekor.wav, yalnız oyun sonu yeni rekorda (app/index.tsx). record.wav öteki yerlerde (durak, kural bandı, galibiyet, uzak düdük) değişmedi.
- Papağan A: highshelf 3,5 kHz −4 dB + lowpass 9 kHz, sonra LUFS eskiye eşitlendi (sfx.ts düzey tablosu geçerli kalsın).
- Ölçüm (ffmpeg ebur128, LUFS / tepe dBFS): record −10,8/−1,4 → rekor −11,0/−1,5. Papağan kısa −20,1, kısık −18,2, orta −18,1, uzun −16,0 (eskiyle ±0,1).
- Spektral merkez (aspectralstats): papağan orta 3793 → 3296 Hz, uzun 3218 → 2758 Hz.
- Eski dosyalar: eski/. Adaylar: aday/.
- Cihazda/telefonda dinlenmedi; kullanıcı seçimi dinleme dosyasından.

## Simülatör kontrolü
- Release sim derlemesi (TEST_BOT=1, KARAKTER=korsan, SINIR=8, ASIRI=0.2): rekor.wav ve yeni papağan dosyaları pakette (SHA eşleşti).
- Bot Korsan'la oynadı, skor 8'de oyun sonu ekranı geldi, çökme yok (sim-korsan-oyun-sonu.png).
- Simdeki kayıtlı rekor 96 olduğu için "yeni rekor" dalı bu turda TETİKLENMEDİ; rekor.wav'ın çaldığı sim'de görülmedi.
- Sim log'unda coremedia err=-12864 satırları var; önceki turlarla karşılaştırma yapılmadı, bu değişiklikten mi bilinmiyor (oynatıcılar err=0 ile oluştu).
