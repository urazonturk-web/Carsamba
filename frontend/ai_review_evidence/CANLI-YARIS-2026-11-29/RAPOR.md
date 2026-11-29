# CANLI YARIŞ v1 (TEST RAKİBİ) — 2026-11-29

## Ne yapıldı
- Yeni `src/game/canli.ts`: kurallar saf fonksiyon. Doğuş kulesi = max(0, min(düşen, rakip) − 1). Kedi: 4. kuleye ilk inen alır; sahibi düşerse rakibe geçer; sahibi olmayan 9/13/17/21. kuleye kıl payı inerse (oran ≤ 0,12 veya ≥ 0,88, index.tsx iniş sınıfıyla aynı eşik) çalar. 25. kuleye ilk inen kazanır.
- Test rakibi (bot): yalnız `__DEV__`. Fizik yok; [t, tür, kule, oran] olayı üretir (LAUNCH → 600–900 ms LAND, %15 FALL → 700 ms RESPAWN). Oyuncuda kedi varken balık kulesinde bazen 0,92 oranla çalmayı dener.
- Rakip girişi olay akışı (`rc.canli.rivalLog`). 2. aşamada GKMatch mesajları aynı diziye yazılacak. Oynatma 800 ms gecikmeli; sıçramanın sonu gelmeden LAUNCH oynatılmaz.
- EV_RESPAWN artık olaydaki kuleye koyar (eski hayalet kayıtlarında kule = 0, davranış aynı).
- Ortada doğuş (yalnız canlı yarış): `initWorld(seed, startAt)` kuleleri aynı tohumla 0'dan aynen üretir, startAt−1'den öncesini atar; amca, kamera, lastLandedId startAt kulesinde. startAt = 0 yolu eskisiyle aynı.
- Görsel: rakip amca eski hayalet çizimiyle (opaklık 0,9, etiket "TEST RAKİBİ"). Kedi = rehber tekirin oturan pozu (yeni görsel yok). Balık tabelası = RN View + 🐟, cephede.
- HUD: üstte 0..25 şeridi, iki oyuncu, balık kuleleri, kedi işareti, "Sen X/25 · Rakip Y/25". Süre yok.
- Sonuç kartı: kazanan + "Kedi sende bitirdi" / "Kedi rakipte kaldı" / "Kedi kimsede değil". Jeton/puan yok.
- Menü: "Canlı yarış (test)" yalnız `__DEV__`. BUILD_TAG "CANLI YARIS v1 (TEST RAKIBI)" (yalnız `__DEV__`).
- `CANLI_OTO` (kanıt pilotu) kapalı bırakıldı; çekimlerde açıktı.

## Kanıt
- Kural testi: `node test_canli_kurallar.cjs` → 26/26 GEÇTİ.
- tsc: yalnız eski `src/theme.ts` hataları (bu işle ilgisiz).
- Simülatör (iPhone 17, BA7ED582): mevcut Release uygulamasına `expo export:embed --dev true` paketi kondu (Debug derlemesi bilgisayar yavaş olduğu için ExpoModulesMacros taramasında zaman aşımına düştü). Paket içinde BUILD_TAG = 1.
  - 01 menü + BUILD_TAG
  - 02 iki amca, kedi 4. kulede bekliyor
  - 03 kedi bende, peşimde
  - 04 7. kuleden düştüm, rakip 3'te → 2. kulede doğdum, kedi rakibe geçti (aynı harita)
  - 05 balık tabelası, kedi rakipte (rakibin yanında)
  - 06 rakip kıl payı indi, kediyi aldı
  - 07 sonuç: Kazandın, "Kedi rakipte kaldı"
  - 08 sonuç: "Kedi sende bitirdi" (önceki çekim; rakip adı o çekimde kısalıyordu, sonra düzeltildi)

## Açık / risk
- Telefonda denenmedi. Simülatör uygulaması Release + geliştirme paketi (gerçek Debug derlemesi değil).
- 3→5 gibi kule atlayan iniş 4. kuleye "iniş" sayılmaz; kedi 4'te kalır.
- Doğuştan sonra skor sayacı 0'dan başlar (yarışta skor kullanılmıyor).
- Kurallar iki cihazda ayrı hesaplanıyor; 2. aşamada çakışma (iki taraf aynı anda kedi) için tek hakem gerekir.
- Kurukafa/karanlık gibi mevcut olaylar canlı yarışta da açık.
