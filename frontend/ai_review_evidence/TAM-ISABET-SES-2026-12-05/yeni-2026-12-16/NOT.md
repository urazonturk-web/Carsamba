# TAM-ISABET yeni adaylar (2026-12-16)
Kullanıcı: "tam isabet için yeni sesler üretelim".

- Önce okunan retler: çay bardağı ting, tavla pulu, zar, Amca "Hah", 18 aday toplu ret; sentetik/ucuz ses sevilmiyor. Kabul edilen: ElevenLabs "iki yükselen pizzicato notası" (A3). Şimdiki ses Free planda üretildi, yayından önce değişmeli (DINLE notu).
- Yön: aynı kalıp ("iki hızlı yükselen nota", gerçek çalgı, kuru), dört çalgı. ElevenLabs v3, 4 istem × 4 aday = 272 kredi (36.717 → yaklaşık 36.445).
  - bağlama: Two quick bright rising plucked notes on a Turkish baglama long-neck lute, clean, close, warm wood resonance, short natural decay, solo instrument, dry, no music, no reverb
  - kanun: Two quick bright rising plucked notes on a Turkish kanun zither, crisp metallic strings, close, short natural decay, solo instrument, dry, no music, no reverb
  - marimba: Two quick bright rising notes on a wooden marimba, soft mallets, warm round wooden tone, close, short natural decay, solo instrument, dry, no music, no reverb
  - arp: Two quick bright rising plucked notes on a concert harp, clear warm strings, close, short natural decay, solo instrument, dry, no music, no reverb, no glissando
- hazirla.sh: oyundaki A3 tarifiyle 8 basamak (kırpım 0,6 sn; +0/2/4/5/7/7/7/7 yarım ton; tahta tık; -16 LUFS) → seri/<aday>/tam-1..8.wav; dinle/<aday>.mp3 = her saniye iniş + sıradaki basamak (8 tam isabet). DINLE.html: şimdiki + 16 aday, sayfa içine gömülü.
- Ham WAV ve seri/ git dışı (.gitignore ai_review_evidence/**/*.wav); hazirla.sh yeniden üretir. Seçilince seri/<aday>/tam-1..8.wav → assets/sounds/tam/.
- Oyuna bağlanmadı; kullanıcı seçimi bekleniyor.
