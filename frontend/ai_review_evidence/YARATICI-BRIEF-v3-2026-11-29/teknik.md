# TEKNİK editörü — En cesur kuralın bugünkü kodla en ucuz hali

Mercek: kedi zaten var (`rehberId`, `sicra()`, `kediDurum()`). Kural iniş listesine ve puana bağlanırsa `jump.ts` değişmez.

## 1. On fikir (T1 karar değişir mi · T2 iyi/kötü kestirilemez mi · T3 koşuda çok kez mi · ucuz 1-3)

| # | Fikir | T1 | T2 | T3 | Ucuz |
|---|---|---|---|---|---|
| 1 | İniş yüzeyi kuralı: **Tente kedinin elinde** — kedi kulenin tentesini açar (kule uzar) ya da toplar (kule kısalır). | E | E | E | 1 |
| 2 | Puan kesinleşme kuralı: **Kedinin bildiği çatılar** — puan yalnız kedinin de bastığı kuleye kadar kesinleşir. | E | E | E | 1 |
| 3 | Kedinin kulesi dar üretilir. | E | H | E | 2 |
| 4 | Kedi yanındayken kenar inişi %50 düşürür. | E | E | E | 2 |
| 5 | Kedi `scaledPlatforms` etkisini tetikler. | E | E | E | 1 |
| 6 | Kedi "tam" bölgesini taşır. | E | E | E | 1 |
| 7 | Kedi denizde salı sallar. | E | E | H | 2 |
| 8 | Kedi yarış hayaleti olur. | E | H | E | 2 |
| 9 | Kedi şarj göstergesini örter. | E | H | E | 1 |
| 10 | Kedi kargayı kovalar. | H | E | E | 2 |

6 rehbere kayıyor, 5 kediyle bağsız, elendi. 1 ve 2 en cesur (iniş yüzeyi ve kayıp kuralı).

## 2. Fikir A — Tente kedinin elinde

- **Tek cümle:** Kedinin oturduğu kulede tente var; sen basmaya başladığında kedi ipi çeker, tente ya açılıp kuleyi öne uzatır ya da toplanıp kuleyi kısaltır.
- **Kural:** Karar şarjın başında (`onPressIn`) verilir: %60 açar (iniş yüzeyi önden +%30 genişlik), %40 toplar (önden −%25). Kuyruk dik ise açma %80, kulak geri ise toplama %80. Kedi her 2-3 kulede bir öne geçer (`sicra()`).
- **Okuma:** Şarj boyunca (0-0,45 sn) tente görünür şekilde açılır/kapanır; kedi "tutma" pozunda (poz 6) ipi dişler.
- **İyi an:** Kısa kaldın; tente açıldı, ucuna kondun.
- **Kötü an:** Tam ölçtün, tente toplandı, ayak boşluğa.
- **Hedef/son:** Aynı; her kedili kulede mesafe yeniden okunur.
- **Adalet riski:** İki halde de iniş mümkün olmalı. Çözüm: `rehberHedef()` tenteyi iki halde de `inisPenceresi()` ile dener; ikisinde de pencere ≥ `REHBER_PENCERE_MIN` değilse kedi o kuleyi seçmez.
- **Kod (en ucuz hali, ~60 satır):**
  - `src/game/rehber.ts`: `TENTE_ON`, saf `tenteliListe(list, id, k)` (kopya liste; `id` kulesinin `width`'ini `k` ile değiştirir). Desen: `kurukafa.ts` `scaledPlatforms`.
  - `app/index.tsx` worklet, `findFootLanding` çağrısından önce: `landList` → `tenteliListe(landList, rehberId.value, tente.value)`. Aynı listeyi `dususKesin` da kullanmalı.
  - `onPressIn`: `tente.value = withTiming(acar ? 1.3 : 0.75, { duration: 300 })`.
  - Gri kutu: kedinin kulesinin önünde `width`'i `tente`ye bağlı tek renkli dikdörtgen.
- **1 saat KEEP/KILL:** KEEP: oyuncu kedili kulelerde şarjı ortalama %8+ daha geç bırakır (tenteyi izliyor). KILL: düşüşlerin yarısından çoğu tentenin toplandığı zıplamada.

## 3. Fikir B — Kedinin bildiği çatılar

- **Tek cümle:** Puanın kesinleşmesi için kedinin de o çatıya varması gerekir; düşersen yalnız kesin puan kalır.
- **Kural:** Kedi senin arkandan her inişinde en çok bir kule zıplar (asla iki). %25 durup yalanır. Kedi senin kulene varınca o ana kadarki puan kesin. Düşünce rekor ve skor = kesin puan.
- **Okuma:** Sayaç yanında iki sayı: kesin (yeşil) / havada (soluk). Kedi kuyruğu dik = bu iniş gelir; uzanma pozu = yalanacak.
- **İyi an:** Tam düşmeden önce kedi kulene konar, 9 puan kesinleşir.
- **Kötü an:** Üç çift atlayış yaptın, kedi iki kez yalandı, düşünce 14 puan buhar oldu.
- **Hedef/son:** Hız ile güvence arasında seçim. Son kart: "Kesin 42 · Havada 9".
- **Adalet riski:** Çocuk puan kaybını sert bulur. Çözüm: kedi 3 kuleden fazla geride kalamaz (lastik bant: o zaman yalanmaz); durağa inişte puan her zaman kesinleşir.
- **Kod (~40 satır):**
  - `src/game/rehber.ts`: `KESIN_ON`; açıkken TUTTUM kurtarışı kapalı (`kediHak.value = 0`), çünkü kural düşüşü affetmez.
  - `onLanding` (`app/index.tsx`): `else if (rehberId.value !== landedId) sicra(landedId, 150)` dalı yerine `sicra(Math.min(rehberId.value + 1, landedId), 150)`; %25 atla. `sicra` içine `setTimeout(950)`: kedi `landedId`'e vardıysa `kesinRef.current = scoreRef.current`.
  - `onGameOver`: `scoreRef.current = kesinRef.current` ile rekor yaz. Durak dalında (`after > before`) `kesinRef` güncelle.
- **1 saat KEEP/KILL:** KEEP: kedili koşuda çift atlayış oranı düşüşten hemen önce azalır (oyuncu kesinleştirmeyi bekliyor). KILL: oyuncu iki sayıyı ayırt etmiyor.

## 4. Öz eleştiri

- A'da kedi yol göstermez; tente ödül de ceza da olabilir. B mama/haraç değil, kedi bir şey toplamaz. Kurtarış B'de bilerek kapatılıyor.
- "Aynı çatı" ile örtüşme yok: çarpışma, itme, kule paylaşımı yok. Yasak adlar kullanılmadı.

Beceriler: brainstorm, game-feel, puzzle, balance-check, prototype-fast
