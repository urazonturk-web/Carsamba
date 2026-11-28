# Eklenti denetimi — çapraz sorgu (2026-11-28)
Codex'e Claude Code için, Claude'a (alt ajan) Codex için soruldu. Cevaplar: codex-cevap.md, claude-cevap.md. Yıldız ve lisanslar api.github.com ile yeniden doğrulandı.

## En önemli bulgu
- Codex projenin becerilerini hiç görmüyor.
- Codex becerileri yalnız `.agents/skills` (depo) ya da `~/.agents/skills` (kullanıcı) klasöründen okur; ikisi de yok.
- Bu yüzden Arda, Ada ve Kıvılcım carsamba-studio, brainstorm, design-review ve balance-check becerilerinden habersiz.
- Codex'te kurulu olup editör çağrılarında hiç kullanılmayanlar: game-studio, expo, superpowers, build-ios-apps.

## A) Kurulması önerilen (ücretsiz, hesap istemez)
| # | Ne | Kime | Kaynak | Doğrulama |
|---|---|---|---|---|
| 1 | Proje becerilerini Codex'e açmak (sembolik bağ) | Codex | kendi dosyalarımız | — |
| 2 | gamedev-skills: game-feel, physics-tuning, audio-design, prototype-fast, level-design, procedural-gen, puzzle | ikisi | github.com/gamedev-skills/awesome-gamedev-agent-skills | 11.889★, Apache-2.0, 2026-11-12 |
| 3 | react-native-best-practices (Reanimated, kare hızı) | ikisi | github.com/callstackincubator/agent-skills | 1.723★, MIT, 2026-10-08 |
| 4 | MobileBuildMCP (Xcode derleme, test, log) | Claude | github.com/getsentry/MobileBuildMCP | 6.611★, MIT, 2026-11-19 |
| 5 | agent-device (Codex simülatörde oyunu kendisi oynar) | Codex | github.com/callstack/agent-device | 5.538★, MIT, 2026-11-28 |
Not (5): Claude ile aynı simülatörü sürmemesi için ayrı bir simülatör gerekir.

## B) Hesap, ücret ya da lisans isteyen (kullanıcı kararı)
- **ElevenLabs** (ses efekti ve müzik): API anahtarı gerekir, ücretli. elevenlabs/skills, 596★.
- **Figma** (Codex curated): Figma hesabı gerekir.
- **Remotion** (Codex curated, fikir animasyonu ve tanıtım videosu): ticari kullanımda lisans gerekebilir.
- **mcp-appstore** (mağaza verisi): 78★, kazıma yapıyor, kırılgan.

## C) Önerilmeyen
- Codex'in önerdiği küçük depolar:
  - malicaki/game-trend-skills (1★)
  - sbenson2/game-development (1★)
  - GhazaGG/Game-Sound-Effect-for-Claude (5★)
  - setcodes/gamedev-skills (11★)
  - ThiagoFdaSLopes/game-dev-skills (2★)
- simulator-use: Codex'in verdiği depo adresi GitHub'da yok.
- storm: oyuna özgü değil (Codex de önermedi).
- Game Trend Skills: Anthropic kataloğunda var ama depo 1★ ve çok yeni. İstersen katalog kartından denenebilir.
