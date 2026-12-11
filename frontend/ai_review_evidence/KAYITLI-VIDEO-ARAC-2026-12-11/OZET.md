# Kaydedilen videolardaki araçlar — 2026-12-11

Kaynak: Facebook kaydedilenler (Chrome, ~80 kayıt). Instagram: henüz okunmadı, Chrome'da oturum kapalı.
Videoların sesi duyulamadı. Ekrandaki yazılar, açıklamalar ve GitHub bilgileri okundu. Yalnız sözle geçen bir araç atlanmış olabilir.
Yıldız sayıları GitHub'dan bugün alındı. Hiçbir şey kurulmadı, indirilmedi.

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

## Kurulanlar (kullanıcı onayı: "Hepsi üçü", 2026-12-11)
1. **Garry Tan kuralları**: `frontend/CLAUDE.md` açıldı, kurallar kendi sözlerimizle 6 madde olarak yazıldı.
2. **Ponytail 5.3.3**: önce kaynak okundu. Kancalar oturum başında yalnız kendi talimatını ve `git ls-files` ile dosya haritasını ekliyor. Dışarıya veri yalnız webhook adresi verilirse gidiyor; adres boş bırakıldı. Kurulum yerel kapsamda, yalnız bu projede: `claude plugin install ponytail@ponytail --scope local`. Görev tablosu `~/.config/ponytail/band/` altına yerel CSV olarak yazılıyor.
3. **mirroir-mcp 0.55.0**: npm paketi okundu. Kurulumda GitHub sürümünden hazır ikili iniyor ve SHA256 ile doğrulanıyor. Sürüm sabitlendi, kapsam yerel: `claude mcp add --scope local mirroir -- npx -y mirroir-mcp@0.55.0`. Bağlantı testi geçti. Varsayılanı salt okuma; dokunma ve yazma için `permissions.json` ile ayrıca izin vermek gerekiyor.

Açık kalanlar:
- mirroir için Mac'te iPhone Yansıtma açık olmalı, ilk kullanımda macOS Ekran Kaydı ve Erişilebilirlik izni isteyecek. Bu izinleri kullanıcı verir. Gerçek telefonda henüz denenmedi.
- Ponytail ve mirroir yalnız yeni açılan oturumlarda görünür.
- Instagram kaydedilenleri incelenmedi, çünkü Chrome'da Instagram oturumu kapalı.
