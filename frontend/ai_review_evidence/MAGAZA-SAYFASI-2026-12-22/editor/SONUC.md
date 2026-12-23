# Metin onayı — sonuç (2026-12-23)
| Editör | 1. tur | 2. tur | Puan |
|---|---|---|---|
| Türkçe metin | Düzeltip onay | ONAY + 2 küçük düzeltme (işlendi) | 9 |
| App Review | Düzeltip onay | 2 düzeltmeyle ONAY (işlendi) | 9 |
| Pazar / ASO | Düzeltip onay | 2 düzeltmeyle ONAY (işlendi) | 9 |
| Kıvılcım | Düzeltip onay | DÜZELT: 4 madde; puan ve eşleşme cümlesi işlendi, ikisi kısmen ya da hiç alınmadı | 8 |

Koddan doğrulanan ana yanlışlar: tam isabet puan vermiyor (config.ts:198), Cadı'nın büyüsü fazla basınca değil düşünce geliyor, Kedi Defteri'ndeki kediler çatıda değil pencerede, tek iksir renk değiştiriyor.
Kıvılcım'dan alınmayanlar: "Game Center" adını çıkarmak (Apple'ın kendi hizmeti, üçüncü taraf marka değil); "25. kule veya ilerisi" (ilk varan bunu karşılıyor); "Kişisel veri toplanmaz"ı silmek (App Review editörü kodda reklam, analiz, sunucu bulmadı).
2. turdan sonraki son küçük düzeltmeler yeniden okutulmadı (üç editör yeni tur gerekmez dedi).

## Kullanıcı kararı bekleyen (build 49 gerektirir ya da ayrı onay)
1. Oyun içi Cadı satırı: "Fazla basarsan ekranı büyüler." → "Düşerse ekranı büyüler." (karakter.ts; 05 görseli de yeniden çekilir) — YAPILDI 2026-12-23 (kodda; build 49 ile telefona gider)
2. Arkadaş listesi izin metni kapalı özelliği (meydan okuma) anlatıyor (app.json, Info.plist). — YAPILDI 2026-12-23 (kodda; build 49 ile telefona gider)
3. Xcode'da Türkçe dil kaydı yok; mağaza dili İngilizce görünebilir. — YAPILDI 2026-12-23 (kodda; build 49 ile telefona gider)
4. Destek sayfası eski (ayrı depo, herkese açık).
5. Gaz bulutu gizlenen kareler (iki cihaz 01, 03; iPad 02): kalsın mı, gerçek andan mı çekilsin.
