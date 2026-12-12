# CADI-POZ-2026-12-12 — Süpürgeli Cadı oyun içi poz sayfaları (oyuna bağlanmadı)

Kullanıcı onayı: "Evet, 3'ünü çizdir". Kıvılcım'a 3 üretim çağrısı, her sayfa için bir tane, paralel (gpt-6.2-sol / high).
Girdiler: `karakter-ref.png` (kabul edilen CADI-CIZIM sayfası), `siluet-*.png` (Amca'nın oyundaki pozlarının gri siluetleri, MAFYA-POZ'dan; yalnız poz için).

Çıktılar (1536×1024):
- `cadi-sarj.png` (5×2, 9 kare) — Kıvılcım şeffaflık veremedi, #FF00FF zemin. Kodla ayıklandı: `cadi-sarj-seffaf.png` (%67 şeffaf).
- `cadi-ucus.png` (3×2) — şeffaf (%71).
- `cadi-dusus.png` (3×2) — #FF00FF zemin; ayıklanmış hali `cadi-dusus-seffaf.png` (%69).
Önizlemeler: `onizleme-*.jpg`.

Gözlem: Karakter üç sayfada aynı. Her karede TEK süpürge (Mafya'daki çift kutu hatası yok). Şarjda süpürge elde dik, 4–9'da el şapkayı bastırıyor. Uçuşta 2–5 yan oturuş + yeşil kıvılcım, 1 ve 6 ayakta. Düşüşte 2 şapkasız poz, kameraya gelen süpürge, 3 şapka (düz, sola, sağa).

Kusurlar:
- Şarj: alt sıranın taban hizası 13–14 px yukarıda (kesim betiği hizalar); bazı karelerde birden çok diş görünüyor.
- Uçuş: 2–5'te kol/bacak açıları siluetten sapıyor; 1 ve 6 neredeyse aynı.
- Düşüş: A pozunun yüzü hafif sağa dönük; magenta ayıklamasında kenarlarda ince saçak kalmış olabilir (oyun boyutunda kontrol edilecek). Şapkalar büyük çizildi; kodda ölçeklenir.
