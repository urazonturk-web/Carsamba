## Claude Code: öncelikli öneriler

Bunlar eksikleri tamamlayabilir; eklenti sayısını artırmak tek başına daha yaratıcı fikir garantisi vermez. Özellikle kedi fikirleri için her öneriyi Byzantion’un bas-tut-bırak zıplama döngüsüne ve önceki retlere göre elemek gerekir.

1. **Game Trend Skills** — [GitHub](https://github.com/malicaki/game-trend-skills). Mobil oyun trend taraması, fikirleri pazar kanıtıyla değerlendirme ve KPI/launch brief’i; **pazar ve fikir üretimi** için. Kurulum: `/plugin marketplace add malicaki/game-trend-skills` ardından `/plugin install game-trend-skills@game-trend-skills`. Güvenilirlik: MIT, fakat GitHub’da **1 yıldız** ve çok yeni; yayıncı bağımsız geliştirici. Risk: trend ve mağaza verisini kaynaklardan ayrıca doğrulayın.

2. **game-development danışman becerisi** — [GitHub](https://github.com/sbenson2/game-development). GDC konuşmaları ve araştırmalara dayalı **oyun hissi, zıplama, sistem ve üretim** değerlendirmesi. Kurulum: depodaki `skills/game-development` becerisini proje becerilerine ekleyin; depoda Claude eklenti yapısı da var. Güvenilirlik: MIT, 216 commit, **1 yıldız**; kaynak izleme yaklaşımı artı. Risk: kaynaklı rehberlik, gerçek telefon oyun testinin yerini tutmaz.

3. **Game-Sound-Effect-for-Claude (`game-sfx`)** — [GitHub](https://github.com/GhazaGG/Game-Sound-Effect-for-Claude). **Ses/juice** için varyasyon, WAV sentezi ve spektrum/seviye kontrolleri. Kurulum: `/plugin marketplace add GhazaGG/Game-Sound-Effect-for-Claude` ardından `/plugin install game-sfx@game-sfx`. Güvenilirlik: MIT, **5 yıldız**. Risk: Expo/React Native entegrasyonu proje ses hattına uyarlanmalı; son karar kulakla dinlenmeli.

4. **game-dev-skills** — [GitHub](https://github.com/ThiagoFdaSLopes/game-dev-skills). Planlama, kod inceleme, test ve performans iş akışı; **denge ve oyun testi disiplinini** tamamlar. Kurulum: `/plugin marketplace add ThiagoFdaSLopes/game-dev-skills` ardından `/plugin install game-dev-skills@game-dev-skills`. Güvenilirlik: MIT, **2 yıldız**; Claude Code’da test edildiğini belirtiyor. Risk: küçük ve yeni; projeye uyarlanmadan otomatik kurallarına güvenmeyin.

5. **gamedev-skills – `game-designer`** — [GitHub](https://github.com/setcodes/gamedev-skills). Motor bağımsız oyun tasarım becerisi; **mekanik tasarım ve sistemleri** gözden geçirmek için. Kurulum: `claude plugin marketplace add setcodes/gamedev-skills` ardından `claude plugin install gamedev-skills@setcode-gamedev-skills`. Güvenilirlik: MIT, **11 yıldız**; tek geliştirici. Risk: koleksiyondaki Blender/Godot becerileri Byzantion’a doğrudan uymuyor; yalnızca `game-designer`’ı kullanın.

6. **simulator-use MCP** — [Proje sitesi](https://simulator-use.dev/) / [GitHub bağlantısı](https://github.com/NoMacOrg/simulator-use). iOS simülatöründe ekranı okuyup dokunma/kaydırma ve XCTest çalıştırma; **tekrarlanabilir mobil test** için. Kurulum: `claude mcp add simulator-use -- npx -y simulator-use mcp`. Güvenilirlik: MIT, açık kaynak. Risk: mevcut simülatör kontrolünüzle örtüşebilir; basılı tutma ve bırakma fiziğini gerçek iPhone’da ayrıca sınamak gerekir.

**“storm” notu:** Bulduğum STORM eklentileri çok bakışlı araştırma ve kaynaklı makale üretimi yapıyor; oyun için özel fikir üretme veya denge aracı olduklarını doğrulayamadım. Bu nedenle kurulum önermiyorum. Önerilmiş katalogdaki **Game Trend Skills** ise gerçek bir depo; ancak henüz çok yeni ve yıldız sayısı düşük.

## Codex’te kurulu olmayan, en fazla üç seçenek

- **Game Trend Skills** — yukarıdaki depo Codex’i de destekliyor; pazar araştırması için ayrıca Codex’e kurulabilir.
- **game-development** — yukarıdaki kaynaklı tasarım/oyun hissi becerisi Codex’te de kullanılabilir.
- **game-sfx** — yukarıdaki ses becerisi Codex’te de kullanılabilir.

Codex’te `game-studio` zaten kurulu olduğu için Donchitos paketini tekrar önermedim. Bu üçü yeni ürün değil; Claude tarafındaki önerilerin Codex’e de taşınabilecek olanlarıdır.

### Kaynaklar

Kurulum ve kapsam bilgileri doğrudan [Game Trend Skills](https://github.com/malicaki/game-trend-skills), [game-development](https://github.com/sbenson2/game-development), [game-sfx](https://github.com/GhazaGG/Game-Sound-Effect-for-Claude), [game-dev-skills](https://github.com/ThiagoFdaSLopes/game-dev-skills), [gamedev-skills](https://github.com/setcodes/gamedev-skills) ve [simulator-use](https://simulator-use.dev/) kaynaklarından kontrol edildi. Star sayıları kontrol anındaki GitHub değerleridir. Son listede proje tercihleri için önceki hafızadan da yararlandım.

