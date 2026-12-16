# MAFYA-POLIS (2026-12-16)
- Kullanıcı: "mafya game over olunca iki adam yerine polis çıksın" → sahne önerisi → "Evet, üret".
- Kıvılcım 1 çağrı (brief.md, codex.log; codex ChatGPT.app içinden): mafya-polis.png 1536×1024 şeffaf, 3 kare: şerit geren uzun polis, şerit + "dur" eli, not alan kısa polis (ağzında düdük).
- Yazı/arma/bayrak/silah yok. Kıvılcım notu: 1. karenin eli 2. hücreye taşıyor (kesimde parça bazlı ayrılacak), uzun polisin üst boşluğu dar.
- onizleme.jpg. Oyuna bağlanmadı; kullanıcı kabulü bekleniyor.
- 2. çağrı (kullanıcı: "elinde kelepçe ile tutuklamaya gelen polis olsun"; brief-2.md, codex.log): mafya-polis.png 1536×1024 şeffaf. 1 kelepçeyi havada sallayıp parmakla gösteren uzun polis, 2 açık kelepçeyi öne uzatan uzun polis, 3 düdük çalıp "dur" eli yapan kısa polis (elinde not defteri). Şerit yok. İlk sürüm: mafya-polis-v1-serit.png.
- Kıvılcım notu: ilk iki hücrede şapka üstü boşluk dar, hücre sınırlarında hafif yarı şeffaf izler (kesimde temizlenir).

## Oyuna bağlandı (kullanıcı: "polis ise ortadaki olsun")
- Kesim: scripts/mafya-polis-kes.py → assets/characters/mafya/mafya-polis.png (2. hücre, boy 495), src/game/mafya-polis.ts.
- MafyaAdamlar.tsx: iki adam yerine ortada tek polis, kelepçe çatlak merkezinde; balon "Tutuklusun!" (MAFYA_REPLIK). Giriş/çıkış zamanları aynı.
- Sim (iPhone 17, Release, deneme paketi): sim-kayit.mp4, mozaik.jpg, polis-yakin.jpg. Mafya düştü, cama banknot yapıştı, polis aşağıdan girdi, balon çıktı, bitiş kartında çekildi.
- Eski mafya-adam-topla/say görselleri artık kullanılmıyor (silinmedi).
