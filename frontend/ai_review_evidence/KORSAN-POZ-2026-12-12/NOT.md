# KORSAN-POZ-2026-12-12 — Korsan oyun içi poz sayfaları (oyuna bağlanmadı)

Kullanıcı onayı: "Evet, 3'ünü çizdir". Kıvılcım'a 3 üretim çağrısı, sayfa başına bir, paralel (gpt-6.2-sol / high).
Girdiler: `karakter-ref.png` (kabul edilen KORSAN-CIZIM sayfası), `siluet-*.png` (Amca pozlarının gri siluetleri, MAFYA-POZ'dan; yalnız poz için).

Çıktılar (1536×1024):
- `korsan-sarj.png` (5×2, 9 kare), şeffaf (%63).
- `korsan-ucus.png` (3×2), şeffaf (%69).
- `korsan-dusus.png` (3×2), #FF00FF zemin; kodla ayıklanmış hâli `korsan-dusus-seffaf.png` (%68).
Önizlemeler: `onizleme-*.jpg`.

Gözlem: Karakter üç sayfada aynı; her karede TEK papağan (omuzda; şarjda kanatlar açılıyor). Tahta bacak ve çizme her karede görünüyor. Düşüş: şapkasız/papağansız iki poz, düz hazine haritası (kırmızı X), iki kanat karesinde uçan papağan, ayrı şapka.

Kusurlar:
- Şarj: 9. karede palto sol komşu hücreye yaklaşıyor (Kıvılcım'a göre taşıyor; kesim bileşen ağırlık merkezine göre ayırıyor).
- Uçuş: yüz tam profil değil, 3/4.
- Düşüş: iki poz da 3/4 görünüme kayıyor (düşüşte sorun değil); magenta ayıklamasında kenarda ince saçak kalabilir.
