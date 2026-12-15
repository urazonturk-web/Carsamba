# DISKO-PIST (2026-12-15) — Dansçı "Pist karesi"

Kullanıcı seçimi (Oyun yöneticisi aktardı): "Dansçı için pist karesi olsun bi bakalım". Görsel onayı "Evet, üret" (tek çağrı). Senaryo: KARAKTER-SENARYO-2026-12-13/TUR2-SENTEZ.md madde 1.

## Ne yapıldı
- disko-pist.png (Kıvılcım, 4x2): kare yandan/önden, topuk kalkık, diz kalkık, diz göğüste, iki ayak aynı karede, kareyi göğsüne bastırmış 2 düşüş.
- scripts/disko-pist-kes.py:
  - Duruş (sarj-0) ve uçuş 1-6: HEAD'deki karelere yandan kare, arka (en soldaki) ayakkabının tabanına işlendi; eğim taban kenarından. Altın pantolon pulları turuncuya yakın olduğu için ayakkabı = figürün en alt %12'sine inen büyük bileşen. Yerdeki karelerde taban karenin alt kenarı.
  - Şarj: 0 duruş, 1-3 topuk, 4-6 diz, 7-8 diz göğüste (eski çömelme kareleri kullanılmıyor).
  - Aşırı basış: havadaki tepki kareleri yerine "iki ayak aynı karede" (yalniz katmanı, Cadı'daki gibi). Yazı "Sök şunu ayağımdan." 🪩. İnişte normale döner.
  - Düşüş: kareyi göğsüne bastırmış 2 kare; cama disko topu ve ışıklar aynen.
  - src/game/disko-pist.ts yazılır; disko-pozlar.ts'deki eski dizi kullanılmıyor (not düşüldü).
- Liste açıklaması: "Pistten bir kare söküp ayakkabısına takmış. Fazla basarsan iki ayağı yapışır."

## Sim (iPhone 17, Release)
- sarj-yakin.jpg: duruşta kare ayakkabı altında; uzun basışta diz kalkıyor, kare görünüyor.
- asiri-yakin.jpg: aşırı basış uçuşu, iki ayak aynı karede, yazı.
- dusus-yakin.jpg: kareyi göğsüne bastırıp düşüş. sim-kayit-1/2.mp4, kareler.jpg, kare-ayakkabi.jpg.

## Açık
- İşlenen kare, çizilen pozlardaki kareden ince; 70 px'te fark az.
- Kısa basışta topuk karesi çok kısa görünüyor (şarj eşiği hızlı geçiyor).
- Önden kare (hücre 2) kullanılmadı.

## Düzeltme (2026-12-15, kullanıcı: "göze batabilecekleri düzeltelim")
- Kare kalınlığı 1,8 kat, boyu ayakkabının 1,25 katı; tabana gömülü, boşluk yok (duzeltme-kare.jpg).
- Şarj eşlemesi: topuk 4 kare, diz 3, diz göğüste 1; kısa basışta topuk görünüyor (duzeltme-sarj.jpg).
- Betik kaynağı 136e140~1'e sabitlendi (HEAD kareli olduğundan kare iki kez işleniyordu).

## KALDIRILDI (2026-12-15)
Kullanıcı: "dansçının ayağının altındaki nedir saçma olmamış mı?", seçim "Kareyi tamamen kaldır". Kare valiz/kutu gibi okundu, 70 px'te seçilmedi (ayak-bak.jpg).
Dansçı 5733506 hâline döndü (eski kareler, disko topu düşüşü, genel "Dayanamadı!"). Pist kareleri, disko-pist.ts ve disko-pist-kes.py ~/.Trash/disko-pist-kaldirildi'ye. Sim: kaldirildi-sim.jpg.
