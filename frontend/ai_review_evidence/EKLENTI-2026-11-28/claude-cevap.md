# Claude'un cevabı: Codex tarafında eksik eklenti/beceri/MCP (2026-11-28)

Yöntem: `~/.codex/config.toml` ile `~/.codex/plugins/cache` okundu. Yerel openai-curated katalog (`~/.codex/.tmp/plugins/.agents/plugins/marketplace.json`, 180 eklenti) tarandı. GitHub depoları `api.github.com` üzerinden curl ile denetlendi (yıldız sayısı / son push tarihi, 2026-11-28 itibarıyla). Hiçbir şey kurulmadı.

Önemli tespit: Codex'te kullanıcı ya da proje becerisi hiç yok. Codex becerileri `.agents/skills` (depo) ve `~/.agents/skills` (kullanıcı) yollarından okuyor. Projede ikisi de yok. Bu yüzden Arda, Ada ve Kıvılcım `frontend/.claude/skills` içindeki becerileri hiç görmüyor: carsamba-studio, brainstorm, design-review, balance-check. Yani atölye kurallarını ve fikir üretme yöntemini bilmeden çalışıyorlar.

## Öneriler (öncelik sırasıyla)

### 1. Proje becerilerini Codex'e açmak (.agents/skills)
- Kaynak: https://learn.chatgpt.com/docs/build-skills (Codex `$REPO_ROOT/.agents/skills` yolunu okur). Beceriler zaten `frontend/.claude/skills` içinde duruyor.
- Neyi çözer: Arda, Ada ve Kıvılcım ilk kez carsamba-studio kurallarını ve brainstorm, design-review, balance-check yöntemlerini görür. Bu da fikir üretimine ve oyun tasarımına doğrudan katkı sağlar. Kedi fikirleri kötü geldiyse ilk eksik büyük olasılıkla bu.
- Kurulum: depo kökünde `mkdir -p .agents && ln -s ../frontend/.claude/skills .agents/skills`. Sembolik bağ kurulamazsa tek tek kopyalanabilir. Ardından Codex'i yeniden başlatmak gerekir.
- Güvenilirlik: kendi dosyalarımız. brainstorm, design-review ve balance-check, Donchitos/Claude-Code-Game-Studios deposundan geliyor (41.269 yıldız, son push 2026-11-09).
- Risk: Donchitos becerileri Claude alt ajanlarına ve `.claude/` yollarına atıf yapıyor olabilir. Codex bunları yok sayar ya da yanlış yorumlar, o yüzden SKILL.md içindeki Claude'a özgü satırlara bir kez bakılmalı. iCloud " 2" kopyası sorunu sembolik bağı da etkileyebilir.

### 2. gamedev-skills / awesome-gamedev-agent-skills (seçili beceriler)
- Kaynak: https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- Neyi çözer: oyun hissi ve juice (`game-feel`: sarsıntı, hit-stop, squash & stretch), denge ve fizik ayarı (`physics-tuning`), ses (`audio-design`), hızlı prototip ve oyun testi (`prototype-fast`), `level-design`, `procedural-gen` (kule üretimi), `input-systems` (bas-tut-bırak), `game-docs`, `puzzle` (hedefli mod).
- Kurulum: depo kökünde `npx skills add gamedev-skills/awesome-gamedev-agent-skills -a codex --skill game-feel --skill physics-tuning --skill audio-design --skill prototype-fast --skill level-design --skill procedural-gen` (komut `.agents/skills/` içine yazar). Önce `--list` ile önizleme yapılabilir. 79 becerinin hepsini kurmak önerilmez; Godot, Unity ve Roblox becerileri gürültü yapar.
- Güvenilirlik: 11.888 yıldız, kuruluş hesabı, son push 2026-11-12. Codex'i açıkça destekliyor.
- Risk: motora bağımsız yazılmış ama örnekler Godot, Unity ve Phaser ağırlıklı. RN/Reanimated'e çevirmek editörün işi. Üçüncü taraf içerik olduğu için SKILL.md'ler kurulmadan önce okunmalı.

### 3. ElevenLabs skills (sound-effects, music)
- Kaynak: https://github.com/elevenlabs/skills (ayrıca resmi MCP: https://github.com/elevenlabs/elevenlabs-mcp)
- Neyi çözer: ses. Şu an hiçbir editörün ses üretme aracı yok. `sound-effects` metinden efekt üretir (zıplama, iniş, kedi, martı, çarşı uğultusu gibi), `music` ise döngü müzik üretir.
- Kurulum: `npx skills add elevenlabs/skills` (yalnızca `sound-effects` ve `music` seçilmeli). `ELEVENLABS_API_KEY` gerekir. Anahtarı kullanıcı kendisi girmeli.
- Güvenilirlik: skills deposu 596 yıldız, son push 2026-11-26. MCP deposu 1.558 yıldız, son push 2026-08-20. İkisi de resmi ElevenLabs kuruluş hesabından.
- Risk: ücretli API, kredi tüketir. Lisans ve ticari kullanım koşulları plana bağlı. Anahtar `.env` dışında hiçbir yere yazılmamalı.

### 4. agent-device (Callstack): Codex'in oyunu kendisinin oynaması
- Kaynak: https://github.com/callstack/agent-device
- Neyi çözer: oyun testi. Arda simülatörde oyunu açıp dokunma ve basılı tutma yapabilir, ekran görüntüsü alabilir, RN render profili çıkarabilir. Böylece fikirleri yalnızca kağıt üzerinde değil, oynayarak eleştirir. Kurulu game-studio içindeki `game-playtest` web/Playwright odaklı, iOS simülatörünü sürmüyor.
- Kurulum: `npm install -g agent-device@latest` (Node 22.12+). MCP için `~/.codex/config.toml` içine `[mcp_servers.agent-device]` ekleyip `command = "agent-device"` ve `args = ["mcp"]` yazılır. Ayrıntı: https://agent-device.dev/docs/agent-setup
- Güvenilirlik: 5.538 yıldız, Callstack (RN çekirdek katkıcısı), son push 2026-11-28.
- Risk: Claude Code da aynı simülatörü kullanıyor. Aynı anda iki ajan simülatörü sürerse çakışır, bu yüzden ayrı bir simülatör (ayrı UDID) verilmeli.

### 5. Callstack React Native eklentileri (Building / Testing React Native Apps)
- Kaynak: https://github.com/callstackincubator/agent-skills
- Neyi çözer: oyun hissini bozan performans sorunları. `react-native-best-practices` becerisi Reanimated, JS thread ve kare düşmesi konularını kapsıyor. Editörler bir efekt ya da animasyon önerirken "bu worklet'te 60 fps kalır mı?" sorusunu sorabilir. Testing paketi agent-device ve dogfood becerilerini getirir (madde 4 ile birlikte düşünülebilir).
- Kurulum: Codex uygulamasında Plugins bölümünde `react native` diye aratıp ilgili paket kurulur (README böyle diyor). Alternatif: `npx skills@latest add callstackincubator/agent-skills --skill react-native-best-practices`.
- Güvenilirlik: 1.723 yıldız, Callstack kuruluş hesabı, son push 2026-10-08.
- Risk: düşük. Kod odaklı olduğu için Ada ve Kıvılcım için gereksiz; daha çok Arda ve kod incelemesi için.

### 6. Figma (openai-curated eklentisi)
- Kaynak: yerel katalogda `figma` (v2.0.13, yayıncı Figma). Skill deposu: https://github.com/openai/skills (`figma-*` becerileri)
- Neyi çözer: görsel ve animasyon. Kıvılcım için `figma-use-motion` ve `figma-implement-motion` becerileri var. Amca pozları, UI ve juice animasyonları Figma'da taslaklanıp koda aktarılabilir, ayrıca FigJam'de fikir tahtası kurulabilir.
- Kurulum: Codex'te `/plugins` açılır, openai-curated altında Figma kurulur ve Figma hesabıyla OAuth yapılır (onayı kullanıcı verir).
- Güvenilirlik: OpenAI curated katalog; openai/skills deposu 29.190 yıldız, son push 2026-10-28. Figma MCP rehberi: 2.242 yıldız, son push 2026-11-27.
- Risk: Figma hesabı gerekir ve bazı MCP özellikleri ücretli Dev/Full koltuk ister. Ekip Figma kullanmıyorsa değeri sınırlı kalır.

### 7. mcp-appstore: mobil pazar ve trend verisi
- Kaynak: https://github.com/appreply-co/mcp-appstore
- Neyi çözer: mobil oyun pazarı ve trend. Arda, App Store ve Google Play'de benzer tek dokunuşlu zıplama oyunlarını (Stick Hero türü) arayıp yorumları ve sıralamaları okuyabilir. Böylece "yaratıcı değil" eleştirisine karşı rakiplerden farklılaşma kanıtlanabilir.
- Kurulum: depoyu klonlayıp `npm install` yapılır, ardından `~/.codex/config.toml` içine `[mcp_servers.appstore]` olarak `node server.js` eklenir (README'deki yola göre).
- Güvenilirlik: zayıf. 78 yıldız, küçük yayıncı, son push 2026-10-22.
- Risk: mağaza kazıma (scraping) yapıyor, bu yüzden hız sınırı ve kırılganlık olabilir. Kod kurulmadan önce okunmalı. Resmi bir alternatif bulamadım; Sensor Tower ve AppMagic için Codex eklentisi katalogda yok.

### 8. Remotion (openai-curated eklentisi)
- Kaynak: yerel katalogda `remotion` (v1.0.3, yayıncı Remotion). Skill deposu: https://github.com/remotion-dev/skills
- Neyi çözer: TestFlight/App Store önizleme videosu ve kurgu sunumları için hareketli taslak. Kıvılcım bir mekanik fikrini 5 saniyelik animasyonla gösterebilir ("kedi şöyle atlar"), bu da kullanıcının fikri yazıdan değil görüntüden yargılamasını sağlar.
- Kurulum: Codex'te `/plugins` açılır, openai-curated altında Remotion kurulur.
- Güvenilirlik: remotion-dev/skills 8.232 yıldız, son push 2026-11-24. OpenAI curated katalogda.
- Risk: Remotion ticari kullanımda şirket lisansı isteyebilir (küçük ekipler genelde ücretsiz). Oyun koduna değil yalnızca sunuma yarar.

Önermediklerim: `test-android-apps` (curated, Android sonra gelecek), OpenAI `speech` becerisi (TTS, oyunda seslendirme yok), `develop-web-game` (openai/skills `.curated` içinde artık yok, game-studio bunun yerini almış) ve `imagegen` (zaten sistem becerisi olarak kurulu).

## Claude Code tarafında da eksik gördüklerim
1. **gamedev-skills: game-feel, physics-tuning, audio-design.** Claude tarafında juice ve fizik ayarı becerisi yok; physics-evidence yalnızca kanıt topluyor. Kurulum: `claude plugin install` yerine seçici kurulum önerilir, yani `npx skills add gamedev-skills/awesome-gamedev-agent-skills -a claude-code --skill game-feel --skill physics-tuning --skill audio-design`. (11.888 yıldız)
2. **Callstack `react-native-best-practices`.** Claude'un yazdığı Reanimated worklet ve kare hızı kodu için. Kurulum: `npx skills@latest add callstackincubator/agent-skills --skill react-native-best-practices`. (1.723 yıldız)
3. **getsentry/MobileBuildMCP (eski adı XcodeBuildMCP).** Xcode derleme, test ve log okumayı yapılandırılmış araç olarak sunar; TestFlight öncesi derleme hatalarında yerleşik simülatör aracını tamamlar. Kurulum: `claude mcp add mobilebuild -- npx -y mobilebuildmcp@latest mcp`. (6.611 yıldız, son push 2026-11-19, Sentry)

## Kaynak URL'leri
- https://learn.chatgpt.com/docs/build-skills (Codex beceri yolları, `$skill-installer`)
- https://learn.chatgpt.com/docs/plugins (eski adı developers.openai.com/codex/plugins; `/plugins` tarayıcısı)
- https://github.com/openai/plugins (8.426 yıldız, son push 2026-11-18)
- https://github.com/openai/skills (29.190 yıldız, son push 2026-10-28)
- https://github.com/Donchitos/Claude-Code-Game-Studios
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://github.com/elevenlabs/skills
- https://github.com/elevenlabs/elevenlabs-mcp
- https://github.com/callstack/agent-device
- https://agent-device.dev/docs/agent-setup
- https://github.com/callstackincubator/agent-skills
- https://github.com/figma/mcp-server-guide
- https://github.com/appreply-co/mcp-appstore
- https://github.com/remotion-dev/skills
- https://github.com/getsentry/MobileBuildMCP
- https://skills.sh/gamedev-skills/awesome-gamedev-agent-skills
