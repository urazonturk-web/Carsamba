# Kaydedilen videolardaki araçlar — 2026-12-11

Kaynak: Facebook kaydedilenler (Chrome, ~80 kayıt) ve Instagram kaydedilenler (Chrome, 210 kayıt; Instagram bölümü aşağıda).
Videoların sesi duyulamadı. Ekrandaki yazılar, açıklamalar ve GitHub bilgileri okundu. Yalnız sözle geçen bir araç atlanmış olabilir.
Yıldız sayıları GitHub'dan bugün alındı. Kurulanlar aşağıdaki "Kurulanlar" bölümünde.

## İşe yarayabilecekler

| Araç | Video | Ne yapıyor | Byzantion için |
|---|---|---|---|
| **mirroir-mcp** — github.com/jfarcand/mirroir-mcp (★527, Apache-2.0) | Aykut Üçeş Ai | Mac'teki iPhone Yansıtma üzerinden gerçek iPhone'u Claude Code'a bağlar: ekranı okur, dokunur, yazar. Varsayılanı salt okuma. | **Yarar.** Oyunu simülatör yerine gerçek telefonda deneyebiliriz (dokunma, ses, performans). Dikkat: ekrandan okunan her şey modele gider; bankacılık uygulamaları engellenmeli. macOS 15+ ister. |
| **Ponytail** — github.com/DietrichGebert/ponytail (★209 bin, MIT) | Ulvi Alper | Claude Code eklentisi. Kod yazmadan önce "gerek var mı, projede zaten var mı" diye sordurur, en kısa kodu yazdırır. | **Belki.** Paralel oturumlar çok kod üretiyor; şişkinliği azaltabilir. Önce tek oturumda denenmeli. Kurulum: `/plugin marketplace add DietrichGebert/ponytail` |
| **Garry Tan istemi** (repo yok) | Alperen Business | "İşi eksiksiz bitir, testi ve belgesiyle yap, geçici çözüm sunma" türü kısa kurallar. | **Belki.** Kurulum yok, CLAUDE.md'ye birkaç satır olarak eklenebilir. |
| **Google Stitch** (web servisi) | Emre Can Öndeş | Yazıyla uygulama ekranı tasarlar. | **Belki.** Menü ve ekran taslakları için fikir verir. Kurulum yok. |

## İşe yaramayanlar ya da gereksizler

| Araç | Video | Neden |
|---|---|---|
| claude-mem — thedotmack/claude-mem (★122 bin) | CeyhunMedia, Vizyon Ajans | Oturumlar arası hafıza. Bizde zaten hafıza dosyaları, GAME_STUDIO.md ve AI_REVIEW.md var; ikinci bir hafıza karışıklık yaratır. |
| OmniRoute — cheaper-inference/OmniRoute (★93 bin) | CeyhunMedia, Vizyon, Grafiksi, Emre Sirolu | Kota dolunca Claude Code'u ücretsiz modellere (Kimi, GLM, DeepSeek) yönlendirir. Kod üçüncü taraflara gider, kalite düşer. Önermiyorum. |
| free-claude-code — Alishahryar1/free-claude-code (★79 bin) | Arif | Aynı fikir (NVIDIA NIM / OpenRouter). Aynı sebeple önermiyorum. |
| Nemotron 3 Ultra + OpenCode | Sayıyla | Claude Code yerine başka ajan. Gerek yok. |
| Headroom (bağlam sıkıştırma; repo adı kesin değil) | CeyhunMedia, Vizyon, Grafiksi | Token tasarrufu. Şu an bir darboğazımız değil. |
| Task Observer, "Claude Code Setup" | CeyhunMedia, Vizyon, Grafiksi | Güvenilir bir repo bulunamadı. Benzer işi zaten `claude-code-setup` eklentisi yapıyor. |
| CLAUDE.md | Grafiksi | Zaten kullanıyoruz. |
| 13 skill listesi (Grill Me, Caveman, Agent Browser, Find Skills, Anti-UI Slop, Web Design Guidelines, Canvas Design, SEO, Video Lens…) | Doruk Yalçınsoy | Bağlantılar yalnız DM ile veriliyor. Tasarım olanlarının karşılığı (`frontend-design`) zaten kurulu, SEO ve video olanlar oyunla ilgisiz. |
| prompts.chat MCP — f/prompts.chat (★180 bin) | Arif | Genel istem kütüphanesi. Oyuna katkısı yok. |
| Claude ↔ Telegram | Emirhan Korlar | Uzaktan kontrol: Claude uygulamasında Remote Control zaten var. |
| Google Opal, Flow, AI Studio, Antigravity | Emre Can Öndeş | Antigravity zaten kurulu. Diğerleri oyunla ilgisiz ya da Türkiye'de kapalı. |
| Rork, Lovable | Adnan Durmuşoğlu | Sıfırdan uygulama kuran servisler. Bizim hazır bir Expo projemiz var. |
| Vibe coding güvenlik kontrolleri | Bartın Taha Bakıcı | Oyunun sunucusu ya da hesabı yok, maddelerin çoğu bize uymuyor. |
| "Claude'u 4. seviyeye çıkar" | Dolunay Özeren | Genel Claude kullanım seviyeleri (bağlayıcılar, otomasyon). Araç adı yok. |
| Sesle bilgisayara iş yaptırma | Okyanusi | Araç adı ekranda yok. Bize gerekmez. |
| Oracle ücretsiz sunucular | Sayıyla | Oyunun sunucusu yok. |

Diğer kayıtlar spor, yemek, oyun haberi ve film önerisi; araçla ilgisi yok.

## Kurulanlar — kurulumu Claude yaptı, kullanıcının onayıyla ("Hepsi üçü", 2026-12-11)
1. **Garry Tan kuralları**: `frontend/CLAUDE.md` açıldı, kurallar kendi sözlerimizle 6 madde olarak yazıldı.
2. **Ponytail 5.3.3**: önce kaynak okundu. Kancalar oturum başında yalnız kendi talimatını ve `git ls-files` ile dosya haritasını ekliyor. Dışarıya veri yalnız webhook adresi verilirse gidiyor; adres boş bırakıldı. Kurulum yerel kapsamda, yalnız bu projede: `claude plugin install ponytail@ponytail --scope local`. Görev tablosu `~/.config/ponytail/band/` altına yerel CSV olarak yazılıyor.
3. **mirroir-mcp 0.55.0**: npm paketi okundu. Kurulumda GitHub sürümünden hazır ikili iniyor ve SHA256 ile doğrulanıyor. Sürüm sabitlendi, kapsam yerel: `claude mcp add --scope local mirroir -- npx -y mirroir-mcp@0.55.0`. Bağlantı testi geçti. Varsayılanı salt okuma; dokunma ve yazma için `permissions.json` ile ayrıca izin vermek gerekiyor.

Açık kalanlar:
- mirroir için Mac'te iPhone Yansıtma açık olmalı, ilk kullanımda macOS Ekran Kaydı ve Erişilebilirlik izni isteyecek. Bu izinleri kullanıcı verir. Gerçek telefonda henüz denenmedi.
- Ponytail ve mirroir yalnız yeni açılan oturumlarda görünür.

## Instagram (210 kayıt, en yeniden eskiye; 154'ü yapay zekâ ya da oyunla ilgili)
Açıklamalar okundu, videolar oynatılmadı. Bağlantıların çoğu "yoruma yaz, DM'den göndereyim" ile verildiği için repo adları GitHub'da arandı. Eşleşmesi kesin olmayanlar "aday" diye yazıldı.

### İşe yarayabilecek yeni adaylar
| Araç | Kayıt | Byzantion için |
|---|---|---|
| **App Store ret kontrolü**. Videoda adı "App Store Compliance" (128 ret kalıbı). Aday repolar: `ilan-uzan/app-store-preflight` (★77), `cruisediary/apple-app-review-skills` (★21) | "Claude Code'u güçlendiren 5 ücretsiz eklenti" | **Yarar.** Oyun TestFlight'ta, App Store başvurusundan önce ret sebeplerini tarar. Hangi reponun kastedildiği kesin değil, kurmadan önce okunmalı. |
| **Claude-Code-Game-Studios**: `Donchitos/Claude-Code-Game-Studios` (★43 bin) | "Kod bilmeden oyun", "Claude'a 77 oyun becerisi" | **Kısmen var.** `frontend/.claude/skills` altında bu türden 16 beceri zaten kurulu (level-design, game-feel, puzzle…). Tamamını kurmak 49 ajan ve 75 beceri getirir, fazlası Godot ve Unity için. Önermiyorum. |
| **Superpowers**: `obra/superpowers` (★336 bin) | 2 ayrı video | **Belki.** Önce soru sorduruyor, sonra plan, uygulama ve denetim yaptırıyor. Bizde claudex-loop ve Kıvılcım bu işi zaten görüyor; çakışabilir. |

### Zaten kurulu ya da bu oturumda kurulan
- Ponytail (Graphify ve Agent Skills ile aynı videoda geçiyor): kuruldu.
- Claudex Loop: `frontend/.claude/skills/claudex-loop` olarak zaten var.
- Claude in Chrome: kullanılıyor.

### İşe yaramayanlar (özet)
- **Oyun ama başka motor:** Godogen, Godot MCP, Unity MCP, godot-ai, opengame, sprite-stacking, threejs-game-skills, coop-anything, rea-games. Byzantion Expo/React Native.
- **Oyun kaynakları:** Game UI Database (menü ve HUD örnekleri, yalnız ilham için), Indie Game Bridge, "0 TL ile oyun" rehberi, Knights of Bloom devlog.
- **Video ve ses:** HyperFrames, FFmpeg, Whisper, YT-DLP, Gemini Neon. Oyunun tanıtım videosu gerekirse bakılabilir.
- **Ajan kalabalığı:** Ruflo (100+ ajan), Paperclip, Agency. Paralel oturum düzenimiz zaten var.
- **Ücretsiz model ve donanım:** Nemotron, DeepSeek Harness, kiralık ekran kartı, Kaggle TPU, Hugging Face modelleri.
- **Genel listeler:** Perplexity, Playwright, Firecrawl, Context7, Figma, Canva, Impeccable, UI UX Pro Max, Claude HUD, find-skills, "700 bin skill" arşivleri. Oyuna doğrudan katkısı yok.
- **Konu dışı:** Raspberry Pi VPN, akıllı TV, internet hızı, fatura, YouTube içerik paketi, Excel.

## Kurulum için yeni onay bekleyen
1. App Store ret kontrolü skill'i. Önce iki aday repo okunacak, uygun olan seçilecek.
2. Superpowers (isteğe bağlı, önce tek oturumda denenmeli).

## App Store ret kontrolü — inceleme (2026-12-11)
Kullanıcı isteği (diğer oturumdan aktarıldı): "App Store kontrolünü kur, Superpowers'ı kurma." Superpowers kurulmadı.

| Aday | İçerik | Ağ ve komut | Karar |
|---|---|---|---|
| `ilan-uzan/app-store-preflight` (★77, MIT) | Tek skill. Apple metnini kelimesi kelimesine alıntılayan kontrol listesi, Python betikleri (`python3 -I`), isteğe bağlı App Store Connect tarayıcı denetimi. Expo ve React Native projelerini açıkça destekliyor. | Tek ağ çağrısı: `check_guidelines_version.py` Apple'ın kurallar sayfasının tarihine bakıyor. Betikler yalnız rapor dosyası yazıyor. Kurulum betiği yok. | **Seçildi** |
| `cruisediary/apple-app-review-skills` (★21) | ~25 skill ve 5 ajan, yalnız markdown. Ağırlık Swift örneklerinde. | Ağ çağrısı yok. `install.sh` dosyaları `~/.claude` altına kopyalıyor. | Daha dağınık, RN desteği zayıf |

İlk kopyalama denemesi izin denetimine takıldı, çünkü onay başka bir oturum üzerinden gelmişti. Kullanıcı bu oturumda doğrudan onay verdi ("Evet, kur"). Skill `frontend/.claude/skills/app-store-preflight` altına kuruldu (kaynak commit 03296c380690, MIT lisansı yanında). Yeni oturumlarda `app-store-preflight` adıyla görünür. Henüz projede çalıştırılmadı.
