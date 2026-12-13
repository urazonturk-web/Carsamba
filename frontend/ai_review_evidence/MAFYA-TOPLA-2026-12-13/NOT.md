# MAFYA-TOPLA (2026-12-13)

Onay: "Evet, para toplama görselini üret". Kıvılcım 1 çağrı: mafya-topla.png (3 kare).

- Kare 1: adam camdaki banknotu koparır, öbür elinde 3 banknot. Kare 2: banknotu iç cebine sokar, sırıtır. Kare 3: ikinci adam tomar sayar.
- Kesim: scripts/mafya-topla-kes.py → assets/characters/mafya/mafya-adam-topla-1/2.png, mafya-adam-say.png, src/game/mafya-topla.ts. Gövde boyu eski adam kareleriyle aynı (495).
- MafyaAdamlar.tsx: silen adam yerine toplayan adam (340 ms'de kopar/cebe sok), bekleyen yerine sayan adam. "Biz bir şey görmedik." balonu kaldı.
- Sim (iPhone 17, Release): sim-kayit-1.mp4, mozaik-1.jpg, topla-yakin.jpg. Mafya düşünce cama banknot yapıştı, adamlar girdi, biri parayı koparıp cebine soktu, öbürü saydı; bitiş kartı açılınca çıktılar.
- Eski mafya-adam-sil-1/2 ve mafya-adam-bekle dosyaları artık kullanılmıyor (mafya-kes.py üretiyor; silinmedi).
