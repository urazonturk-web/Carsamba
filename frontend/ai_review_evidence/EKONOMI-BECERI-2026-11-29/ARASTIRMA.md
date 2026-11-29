# Jeton ekonomisi, seviye kilidi ve sıralama için beceri araştırması (2026-11-29)

Soru: Hangi Claude/Codex becerisi, ajanı ya da deposu bize şu iki planı doğru kurar?
- Kaç jetonla ne alınır? Belirli bir seviyeye gelmeden alınamayan ürünler.
- Çoklu oyuncu: kim kaçıncı seviyeye kadar geldi?

## Adaylar

| # | Kaynak | Ne yapar | Lisans / durum |
|---|---|---|---|
| 1 | minh190902/gd-skills → `gd-economy-balance` + `gd-pacing-progression` | Kaynak/havuz/harcama Monte Carlo simülasyonu (`economy_sim.py sim/curve/growth`). Kademe fiyat eğrisi kontrolü (×1.2 kuralı). "Sayıları gerçek koddan al" kuralı var. Açılış takvimi ve ilk deneyim planı da yapıyor. | MIT, 2026-11-26 güncel, ★1 (yeni) |
| 2 | fcsouza/agent-skills → `game-economy-design` | Para birimi tablosu, kaynak ve harcama haritası, fiyat eğrisi seçimi, TS ekonomi simülatörü, istismar kontrolü. "Para kazanmayı en son ekle" ilkesi. | MIT, 2026-11-22, ★29 |
| 3 | fagemx/gstack-game → `balance-review` | Ekonomi modeli, ilerleme, para kazanma, puanlama ve zorluk eğrisi denetimi. | MIT, 2026-05-31, ★88 |
| 4 | Donchitos `balance-check` | ZATEN KURULU. Veri dosyası olmadan çalışmıyor ("could not run" kuralı); bu yüzden plan yapmıyor, kurulan planı denetliyor. | MIT |
| 5 | Anthropic Directory → "asodev" eklentisi | App Store tarafı: `monetization-strategy`, `in-app-purchases`, `pricing-availability`. Oyun içi ekonomi yok. | Katalog, topluluk |
| 6 | baxatron-git/claude-game-design-suite | 22 beceri, ekonomi ve ilerleme tasarımcısı var. | Lisans belirtilmemiş, bu yüzden kurulmamalı |

## Çoklu oyuncu ve sıralama
Bunun için bir beceri gerekmiyor. Gereken Apple Game Center: sıralama tablosu ve başarımlar.
- Seçenekler: `expo-game-center`, `react-native-game-services`, ya da yerel küçük bir native modül.
- Expo 54'te Game Center yetkisinin Expo ayarıyla açılamadığı, Apple geliştirici portalından açıldığı raporlanmış (Zenn, Ocak 2026).
- Gerçek zamanlı çoklu oyun (aynı anda iki kişi) ayrı ve çok daha büyük bir iş.

## Kaynaklar
- https://github.com/minh190902/gd-skills
- https://github.com/fcsouza/agent-skills
- https://github.com/fagemx/gstack-game
- https://github.com/Donchitos/Claude-Code-Game-Studios
- https://github.com/baxatron-git/claude-game-design-suite
- https://unpkg.com/expo-game-center@1.0.0/README.md
- https://www.pkgstats.com/pkg:react-native-game-services
- https://zenn.dev/tadaedo/articles/af914fec375ce6
