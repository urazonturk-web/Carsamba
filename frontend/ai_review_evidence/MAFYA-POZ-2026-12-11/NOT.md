# MAFYA-POZ-2026-12-11 — Mafya Babası oyun içi poz sayfaları (oyuna bağlanmadı)

Kullanıcı onayı: "Evet, çizdir" (3 sayfa). Kıvılcım'a 3 üretim çağrısı yapıldı, her sayfa için bir tane, paralel (gpt-6.2-sol / high).

Girdiler:
- `karakter-ref.png`: kabul edilen v3 çizimi.
- `siluet-*.png`: Amca'nın oyundaki pozlarının gri siluetleri. Yalnız poz için verildi; Amca'nın yüzü verilmedi, bu yüzden yüz kopyalanmadı.

Kaynak pozlar:
- Şarj: `assets/characters/charge-*-r12`.
- Uçuş: `beden/amca-sayfa-1..6`.
- Düşüş: `beden/amca-dusus-1/2`.

Çıktılar: `mafya-sarj.png` (5×2, 9 kare), `mafya-ucus.png` (3×2), `mafya-dusus.png` (3×2). Hepsi 1536×1024 ve şeffaf. Önizlemeler: `onizleme-*.jpg`.

Gözlem: Karakter üç sayfada da aynı (yüz, kasket, gözlük, takım). Hepsi sağa bakıyor, pozlar siluetleri izliyor.

Kusurlar:
- Şarj:
  - 4–9. karelerde keman kutusu iki kez çizilmiş gibi (biri önde, biri gövdenin arkasında). Kesimde ya da tek karelik düzeltmede ele alınmalı.
  - 9. kare yan hücreye taşıyor.
  - Alt sıranın ayak hizası 11 px yukarıda (Kıvılcım ölçümü); kesim betiği hizalar.
- Uçuş: Yüz bazı karelerde tam profil değil, 3/4'e yakın. Kol açıları siluetten biraz sapıyor.
- Düşüş:
  - B pozunda karanfil sağ yakaya geçmiş.
  - Adamlar don'un ~1,1 katı (istenen 1,4).
  - Adamlar önden bakıyor (camı içeriden siliyor gibi okunuyor; iyi).
  - Kasket, kutu, karanfil ve gözlük ayrı parça olarak çizildi; kodla uçurulabilir.
