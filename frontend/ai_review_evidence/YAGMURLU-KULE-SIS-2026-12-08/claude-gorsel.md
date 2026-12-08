# Görsel yönetmen notu — Yağmur bulutlu kule ve yeni sis (2026-12-08)

Not: `sis-bekleyis-cizgisiz.jpg` klasörde yok; şimdiki sisi `oyun-17.jpg` üzerinden değerlendirdim (düz koyu örtü + Amca'nın çevresinde ışık halkası).

## A) Yağmur bulutlu kule

**1. Islak karşılama.** Bulut: kule genişliğinin 1,4 katı, kalın konturlu, şişkin, kurşun grisi (#5E6470) çizgi film bulutu, altı koyu. Çatının ~110 pt üstünde, hafif sağa-sola salınır (±4 pt, 3 sn). Yağmur kodla: 14–18 kısa çizgi (2×14 pt, açık mavi-beyaz, %70), buluttan çatıya düşer; kiremit üzerinde küçük sıçrama halkaları. Siluet ve çizgi perdesi iki kule önceden okunur. İniş: 0,0 sn büyük sıçrama (8 damla yay çizer) + "şlap"; 0,15 sn Amca'nın omuzları büzülür, bere ıslanıp düşer (sprite); 0,4 sn kedi tüyleri kabarır, yan kuleye kaçar; 0,8 sn Amca silkelenir, damlalar saçılır. Yeni PNG: bulut, Amca ıslak, kedi kabarık = 3; gerisi kod.

**2. Peşe takılan bulut (favori).** Bulut ve yağmur 1 ile aynı. Fark inişte: 0,0 sn sıçrama; 0,3 sn bulut "fark eder" (iki küçük göz açılır, kırpar); 0,6 sn kuleden kopar, Amca'nın başının 80 pt üstüne yerleşir. Sonraki 3 zıplama boyunca yalnız Amca'nın üstüne yağar, onu yay boyunca izler (120 ms gecikmeyle). Amca bekleyişte yukarı bakıp homurdanır; kedi Amca'dan 1 kule uzakta yürür. Islak tabanlı her inişte çatıda koyu ayak izi kalır. **Tam isabet** gelirse Amca kafasını sallar, bulut sıkılmış sünger gibi büzülüp "pof" diye dağılır, üstünden kısa bir güneş huzmesi geçer. Oynanış etkisi yok (fizik değişikliği istenirse ayrıca onay). Yeni PNG: bulut (gözsüz/gözlü 2 kare), Amca ıslak = 3; yağmur, iz, huzme kod.

**3. Gökkuşağı ödülü.** Bulut aynı ama yağmur seyrek. Bu kuleye tam isabet: yağmur 0,3 sn'de kesilir, bulut beyazlar, buluttan bir sonraki kuleye yarım gökkuşağı yayı (kodla 5 renkli SVG yay, açılıp 1,5 sn'de söner) çizilir; normal inişte 1'deki gibi ıslanma. Yeni PNG: bulut 2 hal = 2.

**Favori: 2.** Bulut bir "karakter" olur ve olay inişte bitmeyip 3 zıplama sürer; tam isabet ile ondan kurtulmak oyuncuya görünür bir amaç verir.

## B) Yeni sis

Tüm ekranı örten koyu katmanı kaldırıp yerine **3 katman** + hafif genel ton (siyah %15, şimdiki karartmanın yarısından az). Işık halkası kalır ama küçük ve yumuşak (yarıçap ~110 pt, %40).

| Katman | PNG | Konum | Hız | Saydamlık | Paralaks |
|---|---|---|---|---|---|
| Arka bant | 1024×384, yatay döşenebilir, sol-sağ kenarı eşleşen tek parça sis bandı; üst-alt kenarı 60 px yumuşak geçiş | Karşı kıyı ile su arası | 6 pt/sn | %55 | 0,2 |
| Orta lekeler | 4 ayrı leke, 520×220, düzensiz, kenarları geniş yumuşak (iç ~%80, kenar 0), içinde 2 ton gri-beyaz doku | Çatı hizası, aralarda boşluk | 12–16 pt/sn (her leke farklı) | %60–75 | 0,6 |
| Ön tül | 2 ince uzun parça, 700×120 | Amca boyu hizası, ara sıra geçer | 22 pt/sn | %30 | 1,0 |

Her an çatıların ~%50–60'ı açık, kalanı yarı örtülü; hiçbir çatı tamamen kaybolmaz.

Kod: arka bant iki kopya yan yana; `translateX = withRepeat(withTiming(-1024, {duration: 1024/6*1000, easing: Easing.linear}), -1, false)`. Orta lekeler ayrı `useSharedValue`; ekran dışına çıkınca sağdan yeniden girer (rastgele y ±30 pt). Canlılık için her leke `scale` 1→1,06 ve `opacity` ±0,08 nefes alır (`withRepeat(withSequence(...), -1, true)`, 9–13 sn, fazı farklı). Paralaks: kamera kaymasını katsayıyla `translateY/translateX`'e ekle. Giriş/çıkışta lekeler kayarak gelir/gider; düz "fade" yok.

## Mevsim kuralı

Sis ve bulut tek beyaz/gri kaynaktan değil, **mevsim başına ayrı PNG** ile gelir:
- **Kış/kar:** sis soğuk mavi-beyaz, ön tülde kodla seyrek kar taneleri; bulutun üstünde kar şapkası, yağmur yerine yavaş kar (Amca ıslanmak yerine beyaz pudralanır).
- **Sonbahar:** sis hafif sıcak bej; bulutun kenarına takılı 2 yaprak, yağmurla birkaç yaprak düşer.
- **Yağmur:** sis daha koyu kurşun, bulut daha büyük ve koyu, damlaları daha kalın.
- **Normal:** yukarıdaki tarif.

Toplam: sis 3×4, bulut 2×4 PNG; sürümler hazır olmadan bağlanmaz.
