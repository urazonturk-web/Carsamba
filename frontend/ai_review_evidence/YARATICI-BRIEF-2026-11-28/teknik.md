# TEKNİK editör — mercek: en cesur fikrin en ucuz hali

Kısa kod bakışı: `TEKIR_POZ` (index.tsx ~5977) zaten tam bir zıplama döngüsü: hazır, hazırlanma (çömelme), kalkış, havada, iniş, uzanma, tutma, uyuma. `sakin(id)` (mahalle.ts) kuleye teyze/kedi/komşu amca/çocuk atıyor; `ESKI_KOMSULAR_ON=false` ile bağıran komşu amca (`AMCA_SOURCE`) hazır ama kapalı. `KEDI_ADLARI` 12 ad. Yani cesur fikrin parçaları depoda duruyor.

## Adım 1 — Oyuncu hayali
- Ben, çatıların asıl sahibi olan turuncu tekirim.
- Ben, kendi yolunda yürüyen bir kediye bağıran insanları umursamayan kediyim.
- Ben, düşmeyen; yalnız "canı istemeyen" kişiyim.

## Adım 2 — Çılgın liste
1. **Tersine çevir:** Oynanan karakter tekir; amca artık çatıda bağıran bir sakin.
2. **Tersine çevir:** Amca kedinin oyuncağı: şarj boyunca ekranda lazer noktası titrer. *(saçma)*
3. **Gerçek davranış:** Şarj = kedinin kalça sallaması; ne kadar basarsan o kadar sallar.
4. **Sonu değiştir:** Kedi düşmez: kaçırınca alt saçağa iner, yalanır, "Canım istemedi" yazar.
5. **Çatıların sahibi:** İnsanların kulesine inmek "izinsiz giriş"; teyze "pisi pisi", amca "pişt!" der.
6. **Kural bozan kedi:** Kedi 3 kez aynı uzaklığa zıplarsa 4.de kendiliğinden oturur, beklemek zorundasın. *(saçma)*
7. **İki uzak şey:** Kedi + kayıp ilanı: amca koşu sonunda "kedimi gören var mı" ilanı asar.
8. **Gerçek davranış:** Kedi masadan iter: indiğin kuledeki saksıyı iter, aşağıda biri "hoop" der. *(saçma)*
9. **Gece hayatı:** Gece çatılarda 12 kedi toplantı yapar, sen geç kalan kedisin. *(saçma)*
10. **Tersine çevir:** Kartpostal albümü yerine "insanlar defteri": kedinin gördüğü 12 tuhaf insan.
11. **Kural bozan kedi:** Kedi sayacı kendi biriminde sayar: "Balıkçıya 3 kule kaldı".
12. **Sonu değiştir:** Düşüş anında kamera kedi gözüne geçer. (kamera değişmez kuralına çarpar)

## Adım 3 — Puan (Her zıplama / Ekran görüntüsü / Kedi gerçekliği / Ucuzluk)
| # | Z | E | K | U | Top |
|---|---|---|---|---|---|
| 1 | 3 | 3 | 3 | 2 | **11** |
| 2 | 2 | 2 | 2 | 2 | 8 |
| 3 | 3 | 2 | 3 | 3 | **11** |
| 4 | 1 | 3 | 3 | 3 | 10 |
| 5 | 2 | 2 | 3 | 2 | 9 |
| 6 | 1 | 1 | 3 | 2 | 7 |
| 7 | 1 | 3 | 2 | 2 | 8 |
| 8 | 1 | 2 | 3 | 1 | 7 |
| 9 | 1 | 2 | 2 | 1 | 6 |
| 10 | 1 | 2 | 2 | 2 | 7 |
| 11 | 2 | 1 | 2 | 3 | 8 |
| 12 | 1 | 3 | 2 | 0 | 6 |

1 ile 3 berabere; 3, 1'in içinde. 4 ve 5 de 1'in parçası olur.

## Adım 4 — Seçilen: "Çatıların sahibi sensin" (1 + 3 + 4 + 5)
**Tek cümle:** Bu sefer zıplayan amca değil turuncu tekir; amca da çatısında sana bağıran komşu.

**İlk 10 saniye:** 0 sn: Menüde tekir "Oyna" düğmesinin üstünde uyuyor; dokununca gerinir. 1 sn: Oyun, amcanın yerinde tekirle başlar. 2 sn: Bas: tekir çömelir, kalçası sallanır, sallama şarjla hızlanır. 3 sn: Bırak: aynı yay, aynı iniş. 5 sn: Komşu amcanın kulesine iner; amca camdan "Pişt! Hoşt!" diye kolunu sallar. Tekir oturup yalanır. 8 sn: Sayaç "Balıkçıya 4 kule".

**Çekirdek döngü:** (1) Çömel ve salla. (2) Sıçra. (3) İndiğin çatıdaki insanın tepkisini gör. (4) Durakta balıkçının artığı, yeni mahalle.

**Her zıplamada akıldan geçen:** "Şu teyzenin çatısına ineyim, pisi pisi der. Bağıran amcanınkine de inerim; inadına."

**Tatlı an:** Teyze cumbadan uzanıp seni sever; tekir 1 saniye gözlerini kısar (tutma pozu).
**Huysuz an:** Kusursuz inişten sonra tekir kameraya sırtını döner, uzanır; bir sonraki dokunuşa kadar kuyruğu sallanır.

**Koşunun hedefi ve sonu:** Harem iskelesindeki balıkçı. Iskalayınca kedi düşmez: alt saçağa iner (yeni fizik yok; düşüş animasyonunun sonu tekir "iniş" pozuyla örtülür), yalanır, son ekran "Düşmedim. Canım istemedi." Koşu yine biter.

**Yarın neden açarım:** Tekir her gün gelmez. Menüde kediye dokununca %50 gelir, %50 "bugün değil" deyip uyumaya devam eder. Kedi seni seçer.

**Unutulmaz an (game-feel):** Şarjda kalça sallama genliği şarjla büyür (küçük kademe, her döngüde ince tık sesi); kalkışta esneme-basılma 1,3/0,7, inişte geri yaylanma. Ekran sarsıntısı yok.

**En ucuz hali (1 saat):** Bayrak `KEDI_KOSU`. Oyuncu sprite'ı yerine `TEKIR_POZ[1..4]` (hazırlanma→iniş); `gMode` (0/1/2) poz seçer. `ESKI_KOMSULAR_ON` yalnız bu koşuda açık. Sayaç metninde "Harem'e" yerine "Balıkçıya". Fizik, kamera, kule üretimi, çarpışma, puan dokunulmaz. Zor kısım: tekirin çarpışma kutusu amcanınkiyle aynı kalmalı; görsel ölçek ona göre ayarlanır.
**KEEP:** Yeni oyuncu ilk 30 sn içinde bilerek komşu amcanın kulesine iniyor ve bir koşu daha istiyor. **KILL:** "Aynı oyun, başka resim" deniyor ya da kedi ölçeği inişi yanıltıyor.

## Adım 5 — Öz eleştiri
- "Ayrı mod / ayrı ekran" akrabası mı? Kısmen. Harita, duraklar ve ekran aynı; değişen zıplayan. Ayrı menü düğmesi yok, kedi kendisi gelir.
- "Kedi kurtarıcı" değil: amca düşünce kedi devralmaz; tamamen ayrı koşu.
- "Kedi süs" değil: kedi oyunun ta kendisi.
- Risk: amcanın karakteri kaybolur; bu yüzden amca bağıran komşu olarak sahnede kalır.

Kullanılan beceriler: prototype-fast, game-feel, level-design, brainstorm, puzzle.
