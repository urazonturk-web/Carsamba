# CADI-DUSUS (2026-12-15) — Cadı ters düşüş

Kullanıcı: "düşüş çizimini de üret ... düşüşte cadı sopanın üstünde değil de altında ters dönsün, cadı aşağı düşsün, sopası ekrana fırlasın". Görsel onayı "Evet, üret" (tek çağrı).

## Ne yapıldı
- cadi-dusus.png (Kıvılcım, 3 hücre): 1 süpürgenin altında ters asılı, 2-3 baş aşağı çırpınma.
- scripts/cadi-dusus-kes.py: kareleri keser, cadi-dusus-1..3.png yazar, cadi-pozlar.ts CADI_DUSUS'u 3 kareye çıkarır. Ölçek eski düşüş boyuna (860 px) eşit; 2-3 baştan (alt kenar) hizalı.
- Oyun: düşüş kesinleşince 320 ms ters asılı kare, sonra 2/3 döngüsü (110 ms). Cama artık yalnız çalı değil süpürgenin tamamı fırlar (eski cadi-supurge.png).
- ChargePoses: düşüş katmanı sayısı karakterin kare sayısından (Cadı 3, diğerleri 2).

## Sim (iPhone 17, Release)
- dusus-yakin.jpg: asılı → bırakma → baş aşağı düşüş. mozaik.jpg, sim-kayit.mp4: süpürge cama, şapka süzülüyor.

## Açık
- Kıvılcım notu: 2-3'te yüz ters çizilmemiş (beden baş aşağı, yüz düz). 70 px'te çizgi film gibi okunuyor; kullanıcı isterse yeniden çizim ayrı onay.
- Süpürge elinden kayınca cama çarpması oyun bitince başlıyor (arada ~0,5 sn süpürge görünmez).

## Düzeltme (2026-12-15, kullanıcı: "göze batabilecekleri düzeltelim")
- Yüz: 2-3 Kıvılcım'a yeniden çizdirildi (yuz/, onay "Evet, üret", tek çağrı); yüz de ters, saç aşağı sarkıyor. Ölçek saç genişliğinden asılı kareye eşit; üç kare alt kenardan (baş) hizalı. duzeltme-kareler.jpg, duzeltme-yuz-sim.jpg.
- Süpürge: cadı bıraktığı anda (asılı kareden düşüşe geçiş) elinden kalkıp elindeki boydan büyüyerek cama uçar; ses ve titreşim çarpmada. Düşüş ekran dışında kesinleşirse (bırakma görünmez) eskisi gibi oyun bitişinde aşağıdan fırlar. duzeltme-supurge.jpg, sim-kayit-duzeltme.mp4.
