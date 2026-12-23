# GÜNCEL DURUM — 2026-11-07 (sürüm notu S-2026-11-07; önceki dosya: `backups/GAME_STUDIO-2026-11-07-oncesi.md`)

> Tek bakış. Aşağıdaki tarihsel kayıtlar değişmedi; bu blok yalnız üstte durum özetidir. Koordinasyon: Claude Code "Çarşamba yöneticisi" = üretim/uygulama; Codex "Kıvılcım — Çarşamba Oyun Koordinatörü" = editoryal/teşhis ve bağımsız denetim. Kullanıcı = yön, para, hesap, yayın kararları.

**Aşama:** iPhone'da Expo Go ile oynanan Expo/React Native prototipi. **Kabul edilmiş ve dokunulmaz:** atlama fiziği, kamera akışı, dar (üçgen tepeli) çatı silueti.
**Kod durumu:** `app/index.tsx` etiketi `R068-DIAG` — `FRAME_DIAG=true`, `HOUSE_ROOF_MASK_DIAG=false`, `HOUSE_GRAD_FIXED=true`, `PERF_PROBE=false`, `HOUSE_AB_FROZEN=false`, `USE_FIXED_PANEL_COURSE=false`. Son commit 25 Eylül (`792174d`); R055–R069 değişiklikleri commit edilmemiş çalışma ağacında. R070 kod teslimi **yok**.

**Ana sorun — iPhone takılması (AÇIK):**
- R069-B (çatı maskesi kapalı, 14 Eki) olumsuz; 16 Eki geri alındı. Maske hipotezi desteklenmedi.
- 20 Eki Instruments: 98,5 sn'de 9 hitch, toplam 641,73 ms, en uzun 266,69 ms. Temsilî olay (~63. sn): yüzey 127,48 ms geç kuyruğa giriyor; render 6,5 ms / GPU 7,4 ms bunu açıklamıyor → gecikme **uygulama güncellemesi → yüzey teslimi** arasında. Oyun kodu / React Native / Expo Go / sistem ayrımı yapılamadı. Kanıt: `~/Documents/Codex/2026-09-09/referenced-chatgpt-conversation-this-is-an/shared/CARSAMBA_R070_PERFORMANCE_DIAG_BRIEF.md` + aynı dizindeki `CARSAMBA_R070_*.xml`.
- Orijinal `Carsamba-20Ekim.trace` artık yok (Downloads'ta bulunamadı). Bu Mac'te tam Xcode yok; `xctrace` bu ortamda çalışmıyor.
- Kural: kör optimizasyon yok; tek değişkenli deney, önce/sonra ölçüm, olumsuzsa geri al.

| İş | Sahip | Durum | Sıradaki adım |
|---|---|---|---|
| R070-A: aynı kod, Expo Go **geliştirme modu** (8082) vs **`--no-dev --minify`** (8083) karşılaştırması | Claude Code (hazırlık) → kullanıcı (iPhone denemesi) → Kıvılcım (bağımsız değerlendirme) | HAZIR, cihaz sonucu bekleniyor | `scripts/start-expo-prod-test.sh` ile 8083 QR → ≥2 dk oyun + ekran kaydı + his |
| R070-B: fark yoksa Expo Go vs ayrı iOS development build | Kullanıcı kararı (Apple hesabı/imzalama) | BEKLİYOR (R070-A sonucuna bağlı) | Hesap/imzalama koşulları kullanıcıya sunulacak; hiçbir hesap işlemi başlatılmadı |
| Diyalog entegrasyonu (`dialog-mizah/entegrasyon-teslimi-2026-09-18.md`: bildirim + sonuç ekranı satırı) | Claude Code (uygulama), teknik kararlar kullanıcı/Kıvılcım | AÇIK — 7 teknik soru yanıtsız, koda girmedi | Takılma işinden sonra; önce 7 soru (özellikle 5: tek satır mı rotasyon mu) |
| 4 kullanılmayan `assets/environment/kolon-*` dosyası | Kullanıcı kararı | AÇIK | Tut/arşivle kararı; kod bunlara atıf yapmıyor |
| Commit (R055–R069 + bu not) | Kullanıcı onayı | BEKLİYOR | Commit/push/deploy yalnız ayrı açık onayla |

**Sıradaki tek adım:** R070-A cihaz denemesi (aşağıdaki "REVIZYON-070-A" bölümüne ve kullanıcıya verilen adım listesine bakın). Fark net değilse sonuç "belirsiz" yazılır; yeni kod değişikliği yapılmaz.

---

TESLIM_HAZIR: GORSEL-008 R11 entegrasyonu — src/game/character-pose.ts + assets/characters/*-r11.png, rapor AI_REVIEW.md 2026-09-21i; iPhone cihaz kabulü bekliyor
TESLIM_HAZIR: ANTIGRAVITY GORSEL-008 R12 QA — AI_REVIEW.md; R12 iPhone değerlendirmesi bekliyor
TESLIM_HAZIR: GORSEL-008 R12 entegrasyonu — src/game/character-pose.ts + assets/characters/*-r12.png, rapor AI_REVIEW.md 2026-09-21j; %8 küçük iPhone kabul testi bekliyor
TESLIM_HAZIR: Carsamba Studio Skill — .claude/skills/carsamba-studio/SKILL.md; çalışma düzeni standardize edildi.
TESLIM_HAZIR: GORSEL-011 ChatGPT İstanbul arka planı ve kolon entegrasyonu — src/game/column-variant.ts + assets/environment/{istanbul-background-v1,column-wide-v1,column-tall-v1,column-medium-v1}.png, rapor AI_REVIEW.md 2026-09-22a; iPhone görsel kabulü bekliyor.
TESLIM_HAZIR: GORSEL-011 iPhone test reddi düzeltmesi — app/index.tsx (eski brick/tower/cap her normal platformda gizlendi, çatı ayağı + tile dolgu eklendi, debug paneli otomatik açılmıyor), rapor AI_REVIEW.md 2026-09-22b; iPhone görsel kabulü ve gerçek açılış süresi ölçümü bekliyor.
TESLIM_HAZIR: GORSEL-011B çatı adası tasarımı — app/index.tsx (roof-island sprite katmanları + assets/environment/roof-island-{wide,tall,medium}-v1.png; tile/roofStub/düz-renk kaldırıldı), rapor AI_REVIEW.md 2026-09-22c; iPhone görsel kabulü bekliyor.
TESLIM_HAZIR: GORSEL-012 tek parça mahalle arka planı — app/index.tsx (master-neighborhood-v1.png arka plan; GORSEL-011/011B ve GORSEL-004A per-platform baca katmanları kaldırıldı, platformlar sade kapaklı-kolon görünümüne döndü), rapor AI_REVIEW.md 2026-09-22d; iPhone görsel kabulü bekliyor. Not: chimney-top.png'nin de kaldırılması bir yorum kararıdır, geri alınabilir (bkz. rapor).
TESLIM_HAZIR: GORSEL-012 cihaz reddi düzeltmesi — app/index.tsx (A: gökyüzü/çatı iki-kutu kırpma, B: uzun kahverengi platform gövdesi kaldırıldı - yalnız kısa kapak kaldı, C: poseOverride donmasına karşı otomatik sıfırlama + dev düğmeleri taşındı), rapor AI_REVIEW.md 2026-09-22e; iPhone cihaz kabulü hâlâ gerekli.
TESLIM_HAZIR: GORSEL-013 dikey ana kaynak kompozisyon düzeltmesi — app/index.tsx (master-portrait-istanbul-v1.png tek parça arka plan, iki-bantlı çözüm kaldırıldı; dinamik platform kapağı tamamen saydam), rapor AI_REVIEW.md 2026-09-22f; iPhone cihaz kabulü hâlâ gerekli.

## GORSEL-014 / OYUN_AKISI-001 — yeni zorluk bantları (sayısal), 2026-09-22

Kök neden bulgusu: `CONFIG.gapLate.max`/`CONFIG.heightVarLate` önceden `procedural-course.ts`'in gerçek gap/height üretim formülünden TAMAMEN KOPUKTU (yalnız nadir bir dünya-sınırı fallback dalında kullanılıyordu) — gerçek üst sınır kodda sabit 300 (gap, "uzun" sınıf) ve 150 (yükseklik rise/drop) olarak yazılıydı. Bu turda iki sabit `CONFIG.gapLate.max`/`CONFIG.heightVarLate`'e BAĞLANDI (artık gerçekten kontrol ediyorlar) ve değerleri yükseltildi.

| Parametre | Eski (aktif, kopuk) | Yeni (aktif) | Daha önce reddedilen | Kaynak |
|---|---|---|---|---|
| Gap "uzun" sınıf üst sınırı (t=1, geç oyun) | 300 (sabit, config'den bağımsız) | **340** (`CONFIG.gapLate.max`) | 380 (2026-09-16'da "floaty" diye reddedildi) | `procedural-course.ts` `gMax = lerp(240, CONFIG.gapLate.max, t)` |
| Gap "uzun" sınıf alt sınırı | 220 | 220 (değişmedi) | — | aynı satır |
| Yükseklik rise/drop azami büyüklüğü (t=1) | 150 (sabit, config'den bağımsız) | **220** (`CONFIG.heightVarLate`) | 300 (aynı 2026-09-16 reddi) | `procedural-course.ts` `swing = lerp(100, CONFIG.heightVarLate, t)` |
| Yükseklik rise/drop minimum büyüklüğü | 100 | 100 (değişmedi) | — | aynı satır |

Güvenlik: her iki değer de mevcut, DEĞİŞMEYEN erişilebilirlik kelepçesi (`safeMax = min(gMax, reachableGap)`, gerçek `jumpVelocity`/`flightGravity` ile hesaplanır) tarafından hâlâ sınırlanıyor — yeni tavan yalnız "daha büyük TEKLİF edilebilir" demek, "garanti aşılır" değil. Node ile gerçek kod çalıştırılarak doğrulandı (60 platformluk simülasyon): geç-oyun (id>40) gap aralığı 114.3–339.9 (tavan fiilen ulaşılıyor), yükseklik farkı aralığı -216.8..+139.5.

İlk iniş hâlâ öğrenilebilir: `warmupTowers=3` ve `noNarrowBeforeId=6` dokunulmadı — ilk 3 kule hâlâ yalnız geniş/orta genişlikte, kısa boşluklu (`gapEarly.min`–`warmupGapMax`=110–260), dar (cat=2/short) varyant 6. platforma kadar hiç çıkmıyor.

Kamera: `cameraAnchorMin` 0.31→**0.35**, `cameraAnchorMax` 0.31→**0.42** (oyuncu artık x=%35–%42 bandında, önceden ikisi eşitti/sabitti). `cameraSmoothingX` 1(anlık)→**0.18** (yumuşak takip).

Web önizlemede (390×844) 8 gerçek başarılı iniş boyunca doğrulandı — bkz. AI_REVIEW.md 2026-09-22g.

TESLIM_HAZIR: GORSEL-014 / OYUN_AKISI-001 Spring Ninja dönüşümü — app/index.tsx + src/game/config.ts + src/game/procedural-course.ts (kamera x=%35-42 bandı + yumuşak takip, arka plan parallax, gerçek çatı-baca platform sanatı, gap/height zorluk tavanları yükseltildi — bkz. tablo yukarıda), rapor AI_REVIEW.md 2026-09-22g; iPhone cihaz kabulü hâlâ gerekli.

## OYUN_AKISI-002 / GORSEL-015 — ortak zemine köklenme, kamera dead-zone, sayısal tablolar — 2026-09-22

### Asset kapak Y ↔ fizik Y eşlemesi
Fiziksel platform Y'si artık BAĞIMSIZ örneklenmiyor; seçilen asset (cat: 0=uzun,1=orta,2=kısa) ve genişliğinden TÜRETİLİYOR. Her asset kendi TABANIYLA ortak `ROOFTOP_GROUND_Y=150` (dünya birimi) üzerinde duruyor; kapağı bu tabandan `(h-capTopPx)*scale` kadar yukarıda, `scale=width/capWidthPx`.

| cat | varyant | h (px) | capWidthPx | genişlik aralığı | topY min | topY max |
|---|---|---|---|---|---|---|
| 0 | uzun | 756 | 223 | 76-96 (widthWide) | -174.0 | -112.3 |
| 1 | orta | 556 | 225 | 56-68 (widthMedium) | -16.6 | 12.1 |
| 2 | kısa | 408 | 224 | 38-46 (widthNarrow) | 70.0 | 80.6 |

(60 platformluk gerçek-kod simülasyonundan ölçüldü; `outputs/gorsel-014-rooftop-platforms/rooftop-measured.json` ile aynı ölçüm tablosu, artık `procedural-course.ts`'de `ROOFTOP_ASSET_GEOMETRY` olarak TEK kaynak.) Web DOM'da (390×844) kapak-üst ekran Y'si ile fiziksel `towerCap` referansı arasındaki fark 7 örnekte ≤0.43px (alt-piksel yuvarlama).

### Erişilebilirlik tablosu (tam şarj, en kötü durum genişlik kombinasyonu, gerçek `jump.ts` ile hesaplandı)
| Geçiş | En kötü reachableGap (world birim) |
|---|---|
| uzun→uzun | 644.7 |
| uzun→orta | 712.2 |
| uzun→kısa | 749.0 |
| orta→uzun | 618.5 |
| orta→orta | 690.6 |
| orta→kısa | 729.4 |
| kısa→uzun | 604.9 |
| kısa→orta | 682.7 |
| kısa→kısa | 723.6 |

Tüm 9 geçiş pozitif ve gerçek gap tavanının (340, geç oyun) çok üzerinde — hiçbir geçiş fiziksel olarak imkânsız değil.

### Kamera — dead-zone eşiği/yumuşatma
`cameraDeadZoneRight=0.64`: oyuncu ekranın solundaki her yerde SERBEST (kamera tepki vermiyor); yalnız oyuncunun ekran kesri 0.64'ü aşacağı an kamera `deadZoneX = px - 0.64*W/s` hedefine `cameraSmoothingX=0.18` ile yumuşak yaklaşıyor. `cameraStartFraction=0.42` yalnız oyun başlangıcı/yeniden başlatma anındaki TEK SEFERLİK kare için kullanılıyor. Eski `cameraAnchorMin/Max/cameraRevealRight` (NEXT/NEXT+1 kule bakışı, her karede platform havuzunu tarıyordu, kimlik değişiminde ani hedef sıçraması riski taşıyordu) tamamen kaldırıldı.

### Performans ölçümü (web, 390×844, 36 zıplama denemesi — 22 başarılı iniş)
`frame p50/p95`: 16.7ms / 17.4-18.2ms aralığında kaldı (60Hz bütçesi ~16.7ms). `dropped` (>25ms kare) sayacı 2'de sabit kaldı (yalnız ilk sayfa yüklemesinden, 36 zıplama boyunca YENİ düşme eklenmedi). Bu web/masaüstü ölçümüdür, gerçek iPhone performansını temsil etmez — panel `DEBUG_MODE` altında, varsayılan KAPALI.

**Gerçek iPhone testi yapılmadı.** Bu satırlar yalnız web önizleme ölçümleridir.

TESLIM_HAZIR: OYUN_AKISI-002 / GORSEL-015 ortak zemine köklenme + dead-zone kamera — app/index.tsx + src/game/config.ts + src/game/procedural-course.ts (platform Y artık asset kapak seviyesinden türetiliyor, kamera dead-zone modeli, 2 katmanlı gerçek paralaks, debug-only p50/p95/dropped sayaçları — tüm tablolar/ölçümler yukarıda), rapor AI_REVIEW.md 2026-09-22h. Web görsel kanıt + ölçümler mevcut (22/36 başarılı iniş, kapak hizası ≤0.43px, erişilebilirlik tablosu 9/9 pozitif, perf p95≤18.2ms). Gerçek iPhone testi YAPILMADI — kullanıcı kabulü bu satırda iddia edilmiyor, cihaz onayı bekliyor.

## OYUN_AKISI-002 düzeltme turu — "BG_OVERSCAN is not defined" incelemesi — 2026-09-22

Kod tabanında düzeltilecek gerçek bir hata YOKTU. `BG_OVERSCAN` hiçbir kaynak dosyada yok (OYUN_AKISI-002 sırasında `BG_FAR_OVERSCAN` olarak yeniden adlandırılmış, geçiş tamamlanmış ve final teslimde zaten doğrulanmıştı). Kullanıcının gördüğü hata, bu chat oturumunun paylaşılan tarayıcı sekmelerinden birinin ESKİ/ARA bir koddan kalan önbelleklenmiş konsol kaydıydı. 7 sekmenin tamamı yeniden yüklendi, ekran görüntüsüyle hatasız çalıştığı doğrulandı; bundle içeriği fetch ile bağımsız olarak kontrol edildi (güncel semboller var, eski semboller yok). Kısa bir test uçuşunda iki arka plan katmanı (uzak %6, yakın %32 oranında, ayarlanan değerlerle birebir) doğru çalıştığı ölçüldü. `tsc`/`expo export --platform ios` tekrar çalıştırıldı, ikisi de başarılı. Kapsam SHA-256: bu turda hiçbir dosya değişmedi.

TESLIM_HAZIR: OYUN_AKISI-002 hata incelemesi (BG_OVERSCAN) — kod değişmedi, 7/7 sekme hatasız doğrulandı (ekran görüntüsü + bağımsız bundle fetch), iki arka plan katmanı ölçülen oranlarla (0.06/0.32) doğru çalışıyor, rapor AI_REVIEW.md 2026-09-22i. GORSEL-015'in fizik/kamera/asset/tasarımı bu turda değişmedi. Gerçek iPhone testi hâlâ yapılmadı.

## GORSEL-015 iPhone reddi — GÖRÜNÜR ROTA + GERÇEK ÇATI TABANI düzeltmesi — 2026-09-22

Önceki "GORSEL-015 tamam" sonucu bu kararla GEÇERSİZ sayılıyor. Kullanıcının ekran kanıtıyla bildirdiği iki somut regresyon (hedef görünmüyor / baca tabanları havada) birlikte kök nedenine inilip düzeltildi:

1. **GÖRÜNÜR ROTA:** Kamera-Y'nin kare döngüsündeki takip hedefi (`focusY`) yanlışlıkla sabit `0`'a kilitliydi, o an durulan platformun gerçek yüksekliğini (`baseY.value`) hiç okumuyordu — `baseY.value`'ya düzeltildi. Ayrıca başlangıç platformu ve ondan sonraki ilk iki üretilen kule artık "uzun" (cat 0) olamıyor, yalnız orta boy (kullanıcının "uzun varyantı başlangıçta kullanma" talimatı).
2. **GERÇEK ÇATI TABANI:** Eski arka plan "near" katmanı ekran-uzayında sabitliydi, kamera Y'siyle hiç hareket etmiyordu — bu yüzden baca tabanları bazen banda gömülü bazen boşlukta kalıyordu. Yerine, platformlarla AYNI kamera dönüşümünü paylaşan, dünya-uzayında `ROOFTOP_GROUND_Y`'yi (her assetin tabanının cebirsel olarak TAM oturduğu ortak dünya-Y) kapsayan opak bir "ground band" eklendi — örtüşme artık tesadüfi değil, matematiksel garanti.

Doğrulama: web 390×844'te başlangıç ekranı + 4 ardışık başarılı iniş (kısa→orta→orta→**uzun**) ekran görüntüleriyle kanıtlandı; uzun platforma inişte bile karakter ekranın üst kenarına itilmiyor (eski regresyonun tam tersi davranış gözlendi). `tsc`/eslint (26 hata, sabit baseline) /`expo export --platform ios` temiz. Tam detay ve ekran görüntüsü kanıtları: AI_REVIEW.md 2026-09-22j.

**Gerçek iPhone testi bu turda YAPILMADI, kullanıcı talimatı gereği TESLIM_HAZIR eklenmiyor.** Cihaz kabulü bekleniyor.

## GORSEL-016 / OYUN_AKISI-003 — yeni Bosphorus arka planı + Spring Ninja karakter kalibrasyonu — 2026-09-23

Yeni onaylı gündüz arka planı (`bosphorus-rooftop-day-master-v1.png`) devreye alındı, eski `istanbul-parallax-portrait-v1.png` bu turda kullanılmadı. Karakter, Spring Ninja'nın UZUN referans videosundan (`ScreenRecording_09-12-2026 17-48-03_1.MP4`, 1320×2868) gerçekten ölçülerek küçültüldü: iki idle karede ayak(yay tabanı)-baş oranı ~%7.0 ölçüldü, `GLOBAL_VISUAL_SCALE` 0.92→0.42'ye indirildi (yalnız render, foot pivot/collision dokunulmadı). Duman sistemi bu turda dokunulmadı (GORSEL-017'de tamamen kaldırıldı, aşağı bakın). Detay ve ölçüm tablosu: AI_REVIEW.md GORSEL-016 bölümü (not: bu bölüm GORSEL-017 talebiyle kesintiye uğradığı için AI_REVIEW.md'ye ayrı yazılmadı, ölçümler bu satırda ve kod yorumlarında (character-pose.ts) kayıtlı).

**Gerçek iPhone testi YAPILMADI. Kullanıcı talimatıyla bu adım GORSEL-017 tarafından hemen takip edildi, TESLIM_HAZIR eklenmedi.**

## GORSEL-017 / OYUN_AKISI-004 — panel tabanlı İstanbul çatı sahnesi (panel-01..04) — 2026-09-23

Önceki ayrı-render edilen kolon/pillar sistemi (rooftop-{short,medium,long}-v1.png + prosedürel kule üretimi) bu teslimde TAMAMEN devre dışı (kod silinmedi, `USE_FIXED_PANEL_COURSE` bayrağıyla kapatıldı). Yerine, kullanıcı onaylı 8 panelden panel-01..04 kullanılarak SABİT, tekrar etmeyen 11 platformluk bir rota kuruldu (`src/game/panel-course.ts`) — her platform, panellerin kendi boyalı krem baca kapaklarından biri; ayrı çizilen/havada duran asset yok. panel-05..08 kopyalandı (`assets/environment/gorsel-017/`) ama hiçbir kodda `require()` edilmiyor — sonraki bölüm için hazır, bu turun kapsamı dışında.

**Ölçüm yöntemi:** her panelin 941×1671 pikselini grid-crop'layıp gözle okuyarak 3'er bacanın krem tabla piksel sınırları çıkarıldı (AI_REVIEW.md'de tam tablo). Tüm tablalar TEK standart collision genişliğine (`STANDARD_TABLA_WIDTH=64` dünya birimi) eşlendi — görsel genişlik pikselden değil, karakterin yeni ayak açıklığıyla (%55-65 hedefi) BİRLİKTE seçildi.

**Karakter:** `GLOBAL_VISUAL_SCALE=0.6625` — canlı DOM ölçümüyle doğrulandı: idle boy = ekranın **%11.0**'i (hedef %10-12 ✓), ayak açıklığı/tabla oranı hesapla **%57.5** (hedef %55-65 ✓). Fiziksel foot pivot, collision, jump/landing formülleri, footSoles, kamera formülü, procedural reachability formülü DOKUNULMADI.

**Rota seçimi ve görünürlük:** panel-01'in 3. bacası (P2'nin ilk bacasına 475 birimlik bir düşüşle bağlanacaktı) kapsam dışı bırakıldı — kamera-anchor matematiğiyle hesaplanan hedef ekran-Y'si 844'ü aşıyordu (ekran dışı hedef regresyonu). Kalan 11 geçişin TÜMÜ için hedef ekran-Y'si [309,779] aralığında (390×844 içinde, güvenli marj) VE gerekli şarj [0.08,0.884] aralığında (c=1 tavanının altında, güvenli marj) — hem görünürlük hem erişilebilirlik matematiksel olarak doğrulandı, canlı testte de 10/10 ardışık başarılı iniş elde edildi.

**Bilinen sınırlama (şeffafça belirtiliyor):** kilitli kamera-anchor formülü + kilitli jump fiziği + panel resimlerinin SINIRLI (sonsuz olmayan) dikey kapsamı birlikte, HER ölçek değerinde sıfır-boşluk garantisi vermiyor (matematiksel olarak kanıtlandı — bkz. AI_REVIEW.md). Panellerin kendi ortalama gökyüzü/çatı tonundan örneklenen iki düz-renk güvenlik şeridi (üstte/altta, her panelin dünya-uzay konumunda) eklendi; canlı testte yalnız başlangıç bacasında (P1-C, panelin alt kısmına yakın) altta ince bir kahverengi şerit görülüyor — kırmızı/bozuk bir fallback değil, panelin kendi ortalama çatı rengiyle örtüşen bir dolgu.

**Duman:** `ColumnSmokeBack/Front`, `ColumnSmokeMountProbe`, `useColumnSmokeClock` çağrıları ve her zaman görünen "[smoke-debug]" paneli tamamen kaldırıldı (kod dosyası silinmedi, sadece render/tetikleme yok).

**İniş sıkışması:** `landPulse` artık `ChargePoses`'a bağlı — 35ms sıkışma + 75ms hafif yukarı toparlanma + 80ms yerleşme (toplam 190ms), yalnız görsel `scaleY/scaleX`, fiziksel py/vx/vy'ye dokunmuyor.

**Doğrulama:** `tsc` temiz (yalnız önceden var olan theme.ts hataları), `eslint` 24 hata (baseline'dan DÜŞÜK — duman kaldırma bazı worklet-mutasyon uyarılarını da götürdü), `expo export --platform ios` başarılı. Web 390×844'te başlangıç + düşük (P3-C) + orta (P2-A) + yüksek (P1-A) iniş ekran görüntüleri alındı, tam 10 ardışık başarılı iniş bir turda kanıtlandı.

**iPhone'da kullanıcının bakması gereken üç nokta:**
1. Panel geçiş dikişleri (panel-01→02→03→04 arası dikey bir çizgi/hafif ton farkı) gerçek cihazda ne kadar göze batıyor.
2. P1-C'nin (başlangıç bacası) altındaki ince kahverengi güvenlik şeridi gerçek cihazda "kırık" mı yoksa "kabul edilebilir" mi okunuyor.
3. Karakterin yeni küçük boyu ve iniş sıkışma animasyonu gerçek dokunmatik/60Hz hissi ile birlikte nasıl hissettiriyor (web synthetic-press testinde ölçülemeyen bir şey).

**Gerçek iPhone testi bu turda YAPILMADI. Kullanıcı talimatı gereği TESLIM_HAZIR eklenmedi.** Commit/push/deploy/PR yapılmadı; ilgisiz hiçbir değişiklik sahiplenilmedi/silinmedi.

## GORSEL-017 HOTFIX-01 — çizim-iniş hizası + debug temizliği — 2026-09-23

Kullanıcının gerçek iPhone ekran kanıtındaki üç somut hata düzeltildi. Fizik/jump/footSoles/collision/kamera/R12 dokunulmadı -- yalnız çizim-hizalama verisi ve debug-görünürlük kapıları değişti.

1. **Karakter tabla merkezinde durmuyordu:** 11 bacanın piksel ölçümleri (panel-course.ts) baştan, gerçek RGB piksel geçişleriyle (gözle ızgara okuma değil) yeniden yapıldı -- eski ölçüm bacanın açılı 3D üst yüzü ile gölgeli ön yüzünü karıştırıyordu. En büyük düzeltme ~29 ekran-px (P3-B). Spawn'da (fizik varyansı yok) yeni hizalama 3.2 ekran-px içinde (hedef ±2px'e çok yakın). İniş-sonrası hizalama doğal atış hassasiyetine göre değişir (mevcut collision toleransı dahilinde, bu hotfix'in dokunmadığı bir alan).
2. **İnce dikey sınır/dolgu çizgileri:** panel dışı dolgu artık düz renk değil, panelin kendi gerçek kenar piksellerinden örneklenmiş, dikişsiz bir görsel; panel-panel arası alt-piksel yuvarlama boşluğu 2 birimlik örtüşmeyle kapatıldı.
3. **Debug overlay'ler DEBUG_MODE kapalıyken görünüyordu:** charge-yüzde kutuları, "Son basış" telemetrisi ve art-timing paneli `__DEV__` yerine artık `DEBUG_MODE && __DEV__`'e bağlı -- `__DEV__` her dev-client/Expo-Go derlemesinde (gerçek iPhone dahil) daima `true` olduğu için bunlar cihazda hep görünüyordu.

Doğrulama: `tsc` temiz, `eslint` 24 hata (baseline, regresyon yok), `expo export --platform ios` başarılı, web 390×844'te `DEBUG_MODE=false` iken 4 temiz ekran görüntüsü (başlangıç + düşük/orta/yüksek iniş, debug overlay yok). Tam 11-nokta piksel-fark tablosu ve yöntem: AI_REVIEW.md HOTFIX-01 bölümü.

**Gerçek iPhone testi bu turda YAPILMADI. Kullanıcı talimatı gereği TESLIM_HAZIR eklenmedi.** Commit/push/deploy/PR yapılmadı.

## GORSEL-017 ROLLBACK-01 — panel entegrasyonu varsayılan akıştan çıkarıldı (acil kurtarma) — 2026-09-23

Kullanıcının HOTFIX-01 sonrası çektiği yeni bir gerçek iPhone videosu, panel entegrasyonunun (GORSEL-017 ve HOTFIX-01) cihazda hâlâ bozuk olduğunu kanıtladı: başlangıçta uzun gri yükleme alanı, alt bölgede dikey renkli ezilme şeritleri, okunur hedef olmadan dekor içine düşme, 0 skorla hızlı game over — GORSEL-017 öncesi durumdan DAHA kötü. Bu, hotfix ile yamanacak bir durum değil; **panel entegrasyonu tamamen varsayılan akıştan çıkarıldı.**

**Ne yapıldı:** `app/index.tsx`'teki tek bayrak, `USE_FIXED_PANEL_COURSE`, `true`'dan `false`'a çevrildi. Bu, oyunu GORSEL-017'den ÖNCEKİ son çalışan duruma (GORSEL-016: yeni Bosphorus arka planı + küçültülmüş Spring-Ninja karakteri + prosedürel/reference course + eski rooftop-chimney render sistemi) geri döndürüyor. Ayrıca GORSEL-017'de eklenen iniş-sıkışma (landing squash) animasyonu da devre dışı bırakıldı (`ChargePoses`'a `landPulse` artık geçirilmiyor) — "önce temel oyun güvenilir olsun" talimatı gereği.

**Ne SİLİNMEDİ:** panel-01..08 görselleri, `src/game/panel-course.ts`, `assets/environment/gorsel-017/edges/` kenar-şeridi görselleri, app/index.tsx'teki panel render/collision dallanması — hepsi kodda DURUYOR, sadece `USE_FIXED_PANEL_COURSE=false` olduğu için hiçbiri çalışmıyor. Görsel/collision mimarisi gerçek cihazda yeniden tasarlanıp kanıtlanana kadar bu bayrak `true` yapılmamalı.

**Fizik/charge/collision/footSoles/procedural-course/kamera/R12'ye YENİ bir değişiklik yapılmadı** — yalnız GORSEL-017'nin kendi eklediği iki şey (panel entegrasyonu ve landing squash) geri alındı.

Doğrulama (web 390×844, `DEBUG_MODE=false`): başlangıç ekranı temiz (gri yükleme yok, dikey şerit yok), 3 ardışık başarılı atlayış, bir game-over ve "Play Again" ile restart — hepsi eski prosedürel akışta sorunsuz. `tsc` temiz, `eslint` 24 hata (baseline, regresyon yok), `expo export --platform ios` başarılı.

**Değişen dosyalar:** `app/index.tsx` (`USE_FIXED_PANEL_COURSE = false`, `landPulse` prop kaldırıldı — ikisi de tek satırlık, cerrahi değişiklik).

**iPhone'da kullanıcının bakması gereken iki nokta:**
1. Başlangıç ekranının artık gri yükleme alanı veya dikey renk şeridi GÖSTERMEDİĞİ, doğrudan eski Bosphorus arka planı + çatı sahnesiyle açıldığı.
2. Birkaç atlayışın normal şekilde çalıştığı (hedefin okunur olduğu, dekor içine düşme olmadığı) ve bir game-over sonrası "Play Again"in oyunu düzgün yeniden başlattığı.

**Gerçek iPhone testi bu turda YAPILMADI. Kullanıcı talimatı gereği TESLIM_HAZIR eklenmedi ve kabul iddiasında bulunulmuyor.** Commit/push/deploy/PR yapılmadı; `git reset`/`checkout .`/stash temizliği yapılmadı, önceki görevlerin alakasız değişiklikleri geri alınmadı.

## ACIL KURTARMA-02 — çelişki: ROLLBACK-01 bayrağı yeterli değildi, gerçek kök neden bulundu — 2026-09-23

**Çelişki:** ROLLBACK-01, `USE_FIXED_PANEL_COURSE=false` yaparak "son çalışan GORSEL-016 durumuna dönüldüğünü" iddia etmişti. Kullanıcının YENİ bir gerçek iPhone kaydı bunun YANLIŞ olduğunu kanıtladı: ilk ~20 saniye ekranın büyük kısmını kaplayan düz kahverengi boş alan, çatıların yalnızca ekranın altında dar bir şeritte belirmesi, hedefin geç/düzensiz görünmesi. **Sebep:** ROLLBACK-01 yalnızca panel bayrağını kontrol etti, aktif render ağacını satır satır incelemedi. `USE_FIXED_PANEL_COURSE=false` olduğunda AÇILAN GORSEL-015/016 kodu (ground-band + near-image tiles) kendisi bozuktu — bu bug GORSEL-017'den ÖNCE, GORSEL-016 arka planı değiştirildiğinde girmiş ve hiç tam ekran görüntüsüyle doğrulanmamıştı (o doğrulama GORSEL-017 talebiyle kesintiye uğramıştı). Yani rollback'in döndüğü "son çalışan durum" aslında hiç doğrulanmamış, baştan bozuk bir durumdu.

**Gerçek kök neden (render ağacı okunarak bulundu, tahmin edilmedi):** `groundBandStyle` (düz terracotta degrade dikdörtgen) dünya-Y=-650'de başlıyor, bu da başlangıç platformunun yüksekliğinde ekranın yalnızca ~%19 aşağısına denk geliyor — ekranın geri kalan ~%81'i ya bu düz renk ya da onu KISMEN örten near-image tile'ları (bandın 3800 birimlik yüksekliğinin yalnızca 229 birimini kaplıyorlar). Dünya-container'ın çocukları (ground band dahil) ekran-uzayındaki TEK arka plan katmanının (bgFarStyle, İstanbul silüetini içeren) ÜSTÜNE çiziliyor — yani silüet oradaydı, sadece kahverengi bant onu görsel olarak KAPATIYORDU. Ayrıca aynı arka plan görseli (MASTER_NEIGHBORHOOD_SOURCE) 9 KEZ (1 far + 8 near-tile) aynı anda render ediliyordu ("çoklu arka plan kopyası").

**Düzeltme:** `app/index.tsx`'te ground-band + near-image tile render bloğu `{false && (...)}` ile kapatıldı (silinmedi). Artık varsayılan akışta TEK arka plan katmanı var: `bgFarStyle` (tüm sahneyi tek, cover-fit bir görüntü olarak gösteren, kamera-Y'den bağımsız, sabit konumlu katman) — silüet/deniz her zaman ekranın üst-orta kısmında, çatılar alt bölgede doğal olarak.

**Bilinen, bu turun kapsamı dışında tavizi:** rooftop-chimney sprite'ları artık ayrı bir "ortak zemin" dokusuna gömülü değil (o zemin GORSEL-015'te tam bu amaçla eklenmişti) — bacalar artık kendi asset'lerindeki çatı dokusuyla deniz üzerinde duruyor gibi görünebilir. Bu, "önce kurtarma, yeni tasarım yok" önceliği gereği kabul edilen, şeffafça belirtilen bir taviz; collision/kamera/fizik davranışını DEĞİŞTİRMİYOR.

Doğrulama: web 390×844, `DEBUG_MODE=false`, TAZE bir sekmede (paylaşılan sekmenin konsol arabelleği eski "React is not defined" kalıntısı gösteriyordu — GERÇEK değil, bu oturumun daha önce belgelenen önbellek artefaktı): temiz başlangıç (silüet görünür, kahverengi boşluk yok), 3 ardışık başarılı iniş, bir game-over ve "Play Again" restart — hepsi temiz. `tsc` temiz, `eslint` 24 hata (baseline), `expo export --platform ios` başarılı.

**Değişen dosya:** yalnız `app/index.tsx` (ground-band/near-tile render koşulu `{false && (...)}`'a çevrildi; kod satırları silinmedi).

**iPhone'da kullanıcının bakması gereken iki nokta:**
1. Başlangıç ekranında İstanbul/Bosphorus silüetinin (Galata Kulesi, camiler) SÜREKLİ görünür olduğu, altında geniş düz kahverengi bir alan OLMADIĞI.
2. Baca/çatı platformlarının artık suyun üzerinde biraz "asılı" görünebileceği (bu turun bilinçli, bildirilen tavizi) ama hedefin her zaman okunur ve atlanabilir olduğu.

**Gerçek iPhone testi bu turda YAPILMADI, kullanıcı doğrulaması olmadan kabul iddiası yapılmıyor.** TESLIM_HAZIR eklenmedi. Commit/push/deploy yapılmadı; yeni görsel/oyun tasarımı denemesi yapılmadı.

## GORSEL-016 KONTROLLÜ GÖRSEL SABİTLEME — bacalar çatı/ev kütlesine bağlandı — 2026-09-23

ACIL KURTARMA-02'nin bıraktığı tek görsel eksik (bacaların deniz üzerinde küçük kopuk çatı parçaları gibi durması) düzeltildi. Her aktif collision bacanın ARKASINA, aynı x konumunda, `pointerEvents="none"` tek bir dikdörtgen "ev gövdesi" eklendi (`PlatformView` içinde, yeni `houseSupportStyle`) — baca kendi asset'inin bittiği yerden (`p.topY + (asset.h-asset.capTopPx)*scale`, rooftop sprite'ının zaten kullandığı AYNI ölçek formülü) başlayıp aşağı doğru 700 dünya birimi uzanıyor, böylece her kamera durumunda ekranın altına taşıyor ve yeni bir dikiş göstermiyor. Renk: `colors.platform`→`colors.platformShade` degrade (bacaların kendi terracotta tonu, yeni asset yok).

**Neden yeniden büyük bir "ground band" değil:** ACIL KURTARMA-02'nin düzelttiği bug tam olarak buydu (tek, ekranın çoğunu kaplayan düz bant). Bu sefer destek PER-PLATFORM (yalnız `p.width*1.7` genişliğinde, platformun kendisiyle birlikte havuzdan geri dönüştürülüyor) — asla tam ekran genişliğinde tek bir şerit olmuyor, İstanbul silüeti/deniz her zaman üst-orta bölgede açık kalıyor.

**Dokunulmayan:** charge, fizik, collision, footSoles, procedural course, kamera, jump matematiği, platform x/y/width değerleri, R12 assetleri. Destek objesi hiçbir yerde collision/kamera/hedef ölçümü için okunmuyor -- yalnız `platforms.value[index]`'in zaten var olan x/topY/width/cat alanlarını okuyup çiziyor.

Doğrulama: web 390×844, `DEBUG_MODE=false` (kısa bir süre Game Over'ı güvenilir tetiklemek için `true` yapılıp geri döndürüldü, `grep` ile doğrulandı). Başlangıç + score 1 + score 3 ekran görüntülerinde silüet sürekli görünür, sıradaki hedef okunur, her baca altı kendi ev gövdesine bağlı. 3 ardışık başarılı iniş + game-over + "Play Again" restart temiz. `tsc` temiz, `eslint` 24 hata (baseline), `expo export --platform ios` başarılı.

**Değişen dosya:** yalnız `app/index.tsx` (`PlatformView` içine `houseSupportStyle` + `styles.houseSupport` + `HOUSE_SUPPORT_HEIGHT` sabiti eklendi; `PlatformView`'a `useTheme()` çağrısı eklendi).

**Gerçek iPhone testi bu turda YAPILMADI, kullanıcı doğrulaması olmadan kabul iddiası yapılmıyor.** TESLIM_HAZIR eklenmedi. Commit/push/deploy yapılmadı.

## RED — GORSEL-016 KONTROLLU GORSEL SABITLEME REDDEDILDI, geri alindi — 2026-09-23

Bir onceki teslim (yukaridaki "GORSEL-016 KONTROLLU GORSEL SABITLEME" bolumu) kullanicinin bagimsiz 390x844 browser denetiminde REDDEDILDI: `houseSupportStyle`'in urettigi sekil ev/cati gibi degil, her bacanin altinda duz kahverengi genis bir dikdortgen olarak gorundu. Kullanici yeni bir gorsel deneme ISTEMEDI, yalniz geri alma istedi.

**Yapilan:** `houseSupportStyle`, `HOUSE_SUPPORT_HEIGHT` sabiti, ona bagli `Animated.View`/`LinearGradient` JSX'i, `styles.houseSupport` ve `PlatformView`'a eklenen `useTheme()` cagrisi TAMAMEN kaldirildi. `app/index.tsx` simdi tam olarak ACIL KURTARMA-02 sonrasindaki (bu teslimden onceki) haline dondu: tek Bosphorus arka plan katmani (`bgFarStyle`), surekli gorunur siluet, yalniz mevcut `rooftop-{long,medium,short}-v1.png` baca/cati sprite'lari -- per-platform duz destek veya kahverengi alan yok.

**Dokunulmayan (bu turda da):** charge, fizik, collision, footSoles, procedural course, kamera, jump matematigi, platform koordinatlari, R12 assetleri. GORSEL-017 panel/edge-strip/ground-band/tekrar-arka-plan kodu hala kapali (silinmedi, yalniz render edilmiyor) -- bu turda da geri getirilmedi.

Dogrulama: web 390x844, TAZE sekmede, `DEBUG_MODE=false` -- baslangic ekran goruntusu ACIL KURTARMA-02'nin kabul edilen gorunumuyle birebir esleşiyor (siluet ust-ortada, bacalar kendi sprite'lariyla, kahverengi dikdortgen yok). `tsc` temiz, `eslint` 24 hata (baseline), `expo export --platform ios` basarili.

**Degisen dosya:** yalniz `app/index.tsx` (onceki turun ekledigi kod kaldirildi, net satir sayisi onceki teslimden ONCEKI haline dondu).

**Gercek iPhone testi bu turda YAPILMADI, kullanici dogrulamasi olmadan kabul iddiasi yapilmiyor.** TESLIM_HAZIR eklenmedi. Commit/push/deploy yapilmadi.

## Gorsel prova: cephe assetiyle ev govdesi (yalniz 1. ve 2. platform) - 2026-09-24

ACIL KURTARMA-02 oynanisi kilitli. Kullanicinin verdigi seffaf cephe PNG'si `assets/environment/facade/facade-v1.png` yoluna kopyalandi ve YALNIZ `p.id <= 1` (baslangic + ilk sonraki hedef) platformlarinin mevcut rooftop sprite'inin ALTINA cizildi (sprite'in arkasinda, pointerEvents none). Gradient/dikdortgen/CSS destek yok. Fizik, collision, footSoles, procedural uretim, platform koordinatlari, kamera, jump/charge, R12, arka plan katmanlari, GORSEL-017 ve duman DEGISMEDI.
Hizalama: cephe kornis genisligi = sprite'in opak taban genisligi; merkezler ayni x; kornis ust kenari sprite'in son opak satirinin ~0.3px (1.5 sprite-px) ustune biniyor, sprite'in ARKASINDA kalir (yukari tasma/ortme yok). DOM olcumu (390x844, DEBUG kapali): 1. platform cephe merkezi 249.3 = sprite taban merkezi 249.3; kornis ust 668.2 vs sprite opak alt 668.35.
Dogrulama: tsc temiz (yalniz onceden var olan theme.ts), eslint 24 (baseline), iOS export basarili, baslangic ekrani iki platformda cephe gorunuyor. Gercek iPhone testi YAPILMADI, kabul iddiasi yok. Commit/push/deploy yok.

## GORSEL-018 duzeltme: cephe her gorunen platformun altinda - 2026-09-24

Red nedeni: cephe yalniz p.id<=1 ve pool index<2 ile sinirliydi. Kapi kaldirildi; `facade-v1.png` artik her platformun mevcut rooftop sprite'inin arkasinda, sprite'in opak taban genisligi/merkezine gore olceklenerek cizilir (yuksek/uzun bacada sprite'in kendi olcegiyle daha uzun, dar/kisa olanda daha kisa; medium ~200-238 px, long ~278 px, ekranin yarisindan az). Gradient/CSS dikdortgen/yeni zemin yok; oynanis, fizik, collision, footSoles, procedural x-y, kamera, jump/charge, R12, arka plan, GORSEL-017, duman degismedi.
Dogrulama (390x844, DEBUG kapali, DOM): olculen 7 platform (medium x6, long x1): yatay merkez farki <=0.6 px, korniş ust kenari sprite'in son opak satirinin 0.23-0.32 px ustunde (sprite arkasinda gizli). Short varyanti bu oturumda uretilmedi (ilk 6 platformda cikmiyor), ayni formul kullaniliyor. tsc yalniz onceden var olan theme.ts, eslint 24 (baseline), iOS export basarili. iPhone kabulu yok. Commit/push/deploy yok.

## GORSEL-018 tum-cephe entegrasyonu RED, geri alindi - 2026-09-24

Cephe render'i tamamen kaldirildi (`app/index.tsx`: facade sabitleri, `facadeStyle`, platform basina facade Image ve kosullari). Oyun ACIL KURTARMA-02 gorunumune dondu. `assets/environment/facade/facade-v1.png` SILINMEDI, taslak icin duruyor. Fizik/collision/footSoles/procedural x-y/kamera/jump-charge/R12/arka plan degismedi; yeni oyun entegrasyonu yapilmadi.
Onay icin proje disi STATIK taslak (kod degil): `~/Documents/Codex/carsamba-taslak/taslak-390x844.png` (+@2x). Ust: Bosphorus silueti; alt dortte bir: birbirine bagli alcak cati/ev dokusu; bacalar (mevcut rooftop sprite'lari) cati dokusunun icinden yukseliyor, ayri ev kulesi yok; karakter ilk bacada. tsc yalniz onceden var olan theme.ts, iOS export basarili. iPhone kabulu yok. Commit/push/deploy yok.

## GORSEL-020 RooftopDistrict (uygulama) - 2026-09-24

ACIL KURTARMA-02 uzerine tek, dekoratif, dunya-uzayinda RooftopDistrict katmani: `assets/environment/district/rooftop-district-v1.png` (1024x311 RGBA, GORSEL-019 referansinin alt cati bandindan, ayna-tekrarli => dikissiz). `app/index.tsx`: DISTRICT_* sabitleri, districtStyle0/1 (camX'e gore floor tile), world container'da platform sprite'lari USTUNDE / karakter ALTINDA 2 Animated.View. Kamera donusumuyle 1:1 (parallax yok); tile'lar camX'e gore yeniden konumlanir => sinirsiz (100+ atlayis). Cati cizgisi dunya Y=92 (en yuksek inis kapagi ~80.6'nin altinda: inis yuzeyi hicbir zaman ortulmez); bacanin kendi kiremit/tugla tabani district icinde gizlenir, govde+kapak catidan cikar. Gradient/CSS/yeni zemin/cephe yok. Fizik/collision/footSoles/procedural/kamera/jump-charge/R12/arka plan/GORSEL-017/duman degismedi.
Kanit: `~/Documents/Codex/carsamba-gorsel020/baseline-yanyana.png` (once) ve `district-yanyana.png` (sonra; baslangic, skor 4 orta, skor 9 uzun-baca-goren 390x844, ayni teknik/Playwright+Chrome). Gorsel denetim: gorunen tum baca govdeleri catidan cikiyor; su ustunde asili ada/kule yok. Bilinen: district icinde referanstan kalan kisa baca kutukleri oyun bacasi gibi okunabilir; ayna simetrisi hafif tekrar (kediler); sadece alt bant, uzun bacalar catiyi fazla asar (govde cati ustunde uzun). FPS (Chrome headless, 300 kare): p50/p95 16.7ms, dusen kare 0, district ac/kapali ayni. tsc yalniz onceden var theme.ts, eslint 24, iOS export basarili. iPhone kabulu yok.

## GORSEL-020 duzeltme (2 kusur) - 2026-09-24

(1) rooftop-district-v1 yeniden uretildi: referans x440-853, y1592-1844 kirpimi (dekor baca, kedi, hali, tekrarli motif yok; yalniz kiremit cati, ev cephesi, pencere/camasir), ayna-cift 826x252. (2) Alt gerilmis serit kaldirildi: asset dogal oraninda render (esnetme yok), DISTRICT_SCALE 1.9 ile 252px = 479 dunya birimi (kisa bacada bile ekran altini kapsar). RooftopDistrict world-Y (92), 1:1 kamera, tile mantigi ayni; tile1'e 1.5 birim ust uste binme (ayna kenarlari ayni => gorunmez) ile alt-piksel kil cizgisi kapatildi. Fizik/collision/prosedural/kamera/jump-charge/R12 degismedi.
Kanit: `~/Documents/Codex/carsamba-gorsel020/district-yenilenmis-yanyana.png` (baslangic, skor 4, skor 9), `seam-flight-montaj.png` (ucus sirasinda 6 kare; tile araligi 24 olcumde -1.0..-0.9 px = ust uste binme, bosluk yok). FPS 300 kare p50/p95 16.7ms, dusen 0 (district ac/kapali ayni). tsc yalniz theme.ts, eslint 24, iOS export basarili. Not: cati bandi ust kenari duz kesim; cepheler/camasir ayna simetrisiyle tekrar edebilir. iPhone kabulu yok. Commit/push/deploy yok.

## KAMERA-021 (2026-09-24) — yatay kamera takibi
- Degisiklik: src/game/config.ts `cameraDeadZoneRight` 0.64 -> 0.30, `cameraStartFraction` 0.42 -> 0.30. Fizik/sarj/collision/footSoles/procedural/dikey kamera dokunulmadi.
- Ayni seed, 390x844, 9 ardisik inis. Baseline: karakter x ~%64.9, gorunen sonraki platform 0,0,1,0,0,1,0,0. Sonra: karakter x %30.9 (sol-orta bant), gorunen sonraki platform 2,2,3,2,2,2,2,1,2. camX monoton (1414.7 -> 3508.5, geriye gitmiyor).
- Kanit: ~/Documents/Codex/carsamba-kamera021/ (baseline/after montaj-7inis.png, *-rows.json).
- FPS p50 16.7ms, dropped 0 (Playwright/Chrome). tsc: theme.ts disinda yeni hata yok. iOS export basarili. DEBUG_MODE=false.
- Not: 7. inisteki tek "1" uzun bosluk; gercek iPhone kabulu iddia edilmiyor. Commit/push yok.

## REVIZYON-022 (2026-09-24) — asset-hazir kapisi, kamera Y sonumleme, iniş toleransı, yükseklik seviyeleri
1. Asset-hazir: `assetsReady = gameReady && background && district && character` (hata olursa serbest). Hazir olana dek opak `asset-ready-cover` ve dokunma katmani kapali (`onStartShouldSetResponder`). RooftopDistrict ilk Image'ina onLoad eklendi. Yerel: kapak 0.6 s civari, sonra ilk oyun karesi.
2. Kamera Y: hedef (`baseY` tabanli tY) AYNI; takip `cameraSmoothTimeY=0.16 s` kritik sonumlu (smooth-damp), overshoot yok (66 birimlik adimda max asim ~0). Eski exp 0.08: %90 icin 28 kare, yeni 19 kare; ilk 3 karede daha yumusak baslangic. DEAD fazi eski lerp.
3. Iniş toleransı: `footSoles` degismedi; `findFootLanding` artik iki tabanin toplam genisliginin >= `landingMinSoleOverlap` (0.55) kadari kapakta ise kabul. Kapak 64 -> merkezden ~±22 dunya birimi (≈±14 px ekran) icinde iniyor; tek taban (~0.5) yetmez. Testler (390x844): merkez iniş; ±14 icerde iniş; ±24 ve ±32 (sol/sag kenar) DUSTU.
4. Kolon kapak genisligi sabit 64 (`FIXED_CAP_WIDTH`). 10 kademe yukseklik (`HEIGHT_LEVELS` -104..58), ziyaret edilmemis seviyeye oncelikli yurume, ardisik en az 2 seviye (~40 birim) fark; sprite en yakin dogal boyda secilir ve dikey gerilir (yukseklik = ROOFTOP_GROUND_Y - topY + capTop*scale). Gap tavani ilk 20 kulede 190->300, "long"'dan sonra long yok. 500 seed x 20 iniş: min 9, ort 9.996 farkli seviye, ayni yukseklik tekrari 0, ulasilamaz 0, maks sarj 0.69.
- Dokunulmayanlar: jump/charge, R12, RooftopDistrict gorunum/world-Y, yatay kamera (KAMERA-021).
- Kanit: ~/Documents/Codex/carsamba-revizyon022/ (montaj-ilk-frame, montaj-kamera-alcak-yuksek/yuksek-alcak, montaj-kenar, live20.json, edge.json). Ayni seed 20 iniş canli 20/20 iniş (DOM geri beslemeli). FPS p50 16.7 ms, dropped 0. tsc temiz (theme.ts haric), iOS export OK, DEBUG_MODE=false. eslint: eskiden beri var olan react-hooks "cannot be modified" (shared value yazimi) sinifi; yeni camVY yazimlari ayni sinifta.
- Gercek iPhone kabulu iddia edilmiyor. Commit/push/deploy yok.

## REVIZYON-023 (2026-09-24)
1. Erisim: 021->022 gap-tavani daraltmasinin yarisi geri verildi (`GAP_RESTORE.fraction=0.5` procedural-course.ts; 022=0, 021=1). Sabit kapak 64 ve 10 kademe korundu. Ilk 20 inis (ayni seed) 022 vs 023 tablosu: ~/Documents/Codex/carsamba-revizyon023/tablo-022-vs-023.md. DURUST NOT: tavan cogu inista baglayici degil; 500 seed ort. gap 173.3 -> 176.3, ilk 20 seed'de sadece 6 inis degisti (gap +2..+19). "Belirgin daha atlanabilir" hedefi bu ayarla karsilanmiyor; talep yonu (gap mi, hold ihtiyaci mi) netlestirilmeli. Ayrica ard arda >=220 gap 2 -> 28/10000.
2. Acilis: modul yuklenirken Asset.loadAsync + expo-image prefetch (master, district, 3 sprite, 9 poz). Hazir kapisi artik 9 pozun TAMAMI + uc sprite + district + arka plan; onceden ilk poz yetiyordu (pop-in kaynagi). Kapak: bulanik statik Bogaz + bagli cati (StartCover, canli baslangic kamerasiyla ayni yerlesim), taban rengi soluk #EAF1F5 yerine #4f9ec4 (root, splash, html). HUD/ipucu hazir olana dek gizli; kapak 220 ms fade. Yapay timeout yok.
- Yerel olcum: kapak ~0.7-0.9 s; ilk canli karede siluet+deniz+cati+karakter birlikte. Web'de bundle oncesi beyaz kare dev sunucu kabugu; iPhone'da splash rengi degisti ama yerel yeniden native build gerekir. iPhone yukleme suresi olculmedi.
- Kanit: serit-normal.png (zaman damgali), serit-cpu4x.png, live20.json (20/20 inis + ilk 5 acc), FPS 16.7 ms/0 drop, iOS export OK. iPhone kabulu yok; commit/push/deploy yok.

## REVIZYON-024 (2026-09-24) — 023 reddedildi, iki duzeltme
1. 023 gap degisikligi TAMAMEN geri alindi (GAP_RESTORE silindi). 022 course duzeni birebir: 20 inis icin gap/mesafe/hold 022 tablosuyla ayni (sim dogrulamasi: identical=True). Yalniz cizilen+collision kapak 64 -> 68 (`FIXED_CAP_WIDTH`), ayni merkez etrafinda simetrik; uretim matematigi `LAYOUT_CAP_WIDTH=64` ile ayni. Not: 021'in erken kapak ortalamasi ~71 (022: 64); farkin yarisi ~3.5 -> 68 (=021 baslangic kulesi). Bu kural mutlak olarak kucuk (+%6) bir genislemedir; daha belirgin istenirse `FIXED_CAP_WIDTH` tek sabit. Karakter, footSoles, %55 esik, gap, fizik degismedi. Tablo: ~/Documents/Codex/carsamba-revizyon023/tablo-022-vs-024.md. Canli 20/20 inis; ilk 5 inis montaji montaj-ilk5-inis-024.png (karakter kapak ustunde, merkez hatasi 1-4 birim).
2. Native splash: app.json expo-splash-screen -> assets/images/splash-bosphorus-blur.png (oyun ici StartCover ile ayni yerlesimde bulanik Bogaz+cati, 1170x2532), resizeMode cover, backgroundColor #4f9ec4. ETKISI ANCAK yeni iOS native build / dev client ile gorulur; Expo web ve mevcut build'de degismez. Web seridi (serit-024-web.png) iPhone kaniti DEGILDIR; bundle oncesi beyaz kare web dev kabugudur. Onizleme: splash-onizleme.png.
- FPS 16.7/0 drop, iOS export OK. iPhone kabulu yok; commit/push/deploy yok.

## REVIZYON-025 (2026-09-24)
Kapak daraltmasi tamamen geri alindi: `FIXED_CAP_WIDTH` 68 -> 71 (021 atolye degeri; 022 64). Cizilen sprite ve collision ayni sabitten, ayni merkez etrafinda; uretim duzeni `LAYOUT_CAP_WIDTH=64` ile 022'yle birebir (gap/mesafe/topY/hold ayni, sim dogrulandi), 023 gap buyutmesi yok. Ilk 5 hedef: mesafe 205/233/214/251/178, gorunen gap 134/162/143/180/107 (022: 141/169/150/187/114). Tablo: ~/Documents/Codex/carsamba-revizyon023/tablo-022-024-025.md, montaj: montaj-ilk5-inis-025.png. Canli 20/20 inis, merkez hatasi 0.7-3.2. Not: gorunen gap kapak genisledikce 7 birim azalir (mesafe ayni). iOS export OK, FPS 16.7/0 drop. iPhone kabulu yok; commit/push/deploy yok.

## REVIZYON-025 DENETIM (2026-09-24) — kod DEGISMEDI
- Commit gecmisi: HEAD 7b8bd6b (2026-09-16) rooftop sprite oncesi duz kolon donemi (widthWide 76-96, Medium 56-68, Narrow 38-46); cati/baca sprite'lari, KURTARMA-02, KAMERA-021 vb. commit'lenmemis calisma agacinda. "022 oncesi calisir surum" icin kaynak snapshot'i YOK; yalniz kod metni (bu oturum), docs ve ~/Documents/Codex/carsamba-kamera021/baseline-*.png var.
- Bulgu: eski kapak genisligi TEK SABIT DEGILDI; kategoriye gore rastgele: uzun 76-96, orta 56-68, kisa 48-58, baslangic kulesi 68. "~71" ilk 20 kulenin agirlikli ORTALAMASI (hesap), hic uygulanmis bir sabit degil. Ayni seed'te 022 oncesi ilk 5 kapak: 63.8/61.0/80.8/58.5/67.8; merkezler 264.5/555.2/861.2/1044.9/1324.6; mesafeler 230/291/306/184/280 (022: 205/233/214/251/178). Yani 022 oncesi ile simdi arasindaki asil fark kapak genisligi degil kurs duzeni (022 gap/yukseklik).
- Kapak gorunen genisligi = collision genisligi = width*0.62 px (sprite olcegi width/capWidthPx, sprite toplam 102.9 px @71). Simdi 44.0 px; 022 oncesi baslangic 42.2 px. Montaj: audit-eski-vs-simdi.png; tablo audit-ilk5-tablo.md.
- Kural geregi (kesin eski deger yok): hicbir deger degistirilmedi. Eksik veri: (1) kullanicinin begendigi videodaki surumun kimligi/tarihi, (2) o surumun commit/snapshot'i, (3) sabit mi kategori-rastgele mi istendigi. Kategori-rastgele genislik geri gelirse 022 merkezleri/gap'leri korunamaz (reach clamp genislige bagli) -- karar gerekir.

## REVIZYON-026 (2026-09-24) — kolon uretimi pre-022'ye geri donus
- `src/game/procedural-course.ts`: 022 ureteci (10 kademeli HEIGHT_LEVELS, mask yurumesi, LAYOUT/FIXED_CAP_WIDTH 64/68/71, gap tavani 190->300, long-sonrasi-215, gap streak 1) tamamen kaldirildi. Geri gelenler: kategori mantigi (warm 0.62/0.38, id<=2 orta, sonra lerp agirliklari, noNarrowBeforeId), CONFIG.widthWide 76-96 / Medium 56-68 / Narrow 48-58 ile rand() genislik, rootedTopY yukseklik (cat+genislikten turetilir), gap sinif araliklari + MAX_SAME_GAP_CLASS_STREAK=2, eski donus alanlari. `app/index.tsx`: baslangic kulesi x:0, genislik widthMedium.max(68), topY rootedTopY(1,68); StartCover ayni degerlerle; splash PNG bu baslangic yerlesimiyle yeniden uretildi.
- KAYNAK: HEAD 7b8bd6b jeneratoru rootedTopY/chimney oncesi duz kolon donemidir (calisan sprite surumu degil). Begenilen calisan surum = commit'lenmemis pre-022 calisma agaci; bu oturumdaki kod metninden yeniden kuruldu (referans: ~/Documents/Codex/carsamba-revizyon023/procedural-course-pre022-referans.ts; 022 yedegi: procedural-course-022-yedek.ts). Dogrulama: gercek dosya vs referans, 300 seed x 40 kule, 0 fark; ayni seed ilk 5: merkez 264.5/555.2/861.2/1044.9/1324.6, kapak 63.8/61/80.8/58.5/67.8, mesafe 230/291/306/184/280 (kamera021 baseline ile ayni kurs). Canli 20/20 inis (DOM geri beslemeli), olculen mesafeler tabloyla uyumlu. Tablo: tablo-026-ilk20.md; montaj montaj-ilk5-eski-vs-026.png (ust: gercek eski baseline, kamera 0.64; alt: teslim, kamera 0.30 - yalniz kamera farki).
- Korunanlar: RooftopDistrict, R12, jump/charge, footSoles, %55 esik, KAMERA-021, dikey sonumleme, preload/splash/cover.
- FPS: bu makinede bos sayfada bile rAF 33.3 ms (host 30 fps sinirli, yuk 5.5); uygulama olcumu 33.3 = bos sayfayla ayni, uygulamaya ozgu dusus yok ama 60 fps kaniti bu turda alinamadi. iOS export OK. iPhone kabulu yok; commit/push/deploy yok.

## REVIZYON-027 (2026-09-24) — kurs uretimi 7b8bd6b'ye GERCEK geri donus (026 gecersiz)
- `src/game/procedural-course.ts`: ilk satirlardan `generateProceduralPlatform` sonuna kadar dosya `git show 7b8bd6b:frontend/src/game/procedural-course.ts` ile BAYT BAYT AYNI (diff bos). Altina "REVIZYON-027" basligiyla yalniz render destegi eklendi: ROOFTOP_ASSET_GEOMETRY, ROOFTOP_GROUND_Y, PlatformVisualType/classifyPlatformVisualType (rand okumaz; uretimi etkilemez). rootedTopY, HEIGHT_LEVELS, gap tavani/streak, 022-026 mantigi yok.
- `src/game/config.ts`: 7b8bd6b'nin EFEKTIF kurs degerleri geri: widthNarrow 38-46 (GORSEL-016'nin 48-58'i kalkti), EXPERIMENTAL gapLate.max 260 (340 idi), heightVarLate 180 (220 idi). Diger kurs anahtarlari zaten HEAD ile aynidir. Fizik/footSoles/%55 esik/kamera degismedi. Risk: narrow (38-46) kapak %55 tabana esiginde dar (merkez toleransi kucuk).
- `app/index.tsx` (yalniz render+baslangic): baslangic kulesi HEAD'deki gibi {x:0,topY:0,width:widthWide.max(96),cat:0}; makeNextPlatform yalniz visualType ekler; baca sprite yuksekligi artik fiziksel topY'den turer (kapak=topY, dogal olcek; govde RooftopDistrict cizgisine kadar en fazla 2.2x uzar); RooftopDistrict cizgisi dunya-Y sabit yerine ekranda sabit satir (camY'yi dikey izler, yatayda 1:1), artik platform sprite'larinin ARKASINDA (rastgele topY +-320 alcak kapaklari gizlemesin diye); StartCover/splash buna gore.
- Dogrulama: gercek uretici vs 7b8bd6b, 500 seed x 60 kule: 0 fark. Ilk 20 tablo: ~/Documents/Codex/carsamba-revizyon027/tablo-ilk20-7b8bd6b.md. Canli 20/20 inis; ilk 5 montaj montaj-ilk5-inis.png; karakter gorunen kapaga basiyor. Baslangicta yalniz ilk hedef ekranda; 2. ve 3. hedef kendi inislerinden once gorunuyor (yatay kamera 021 dokunulmadi). Yedek: carsamba-revizyon027/yedek/.
- FPS: host rAF 30 fps siniri (bos sayfa da 33.3) -> 60 fps kaniti yok. iOS export OK. iPhone kabulu yok; commit/push/deploy yok.
- FPS duzeltme: host yuku dusunce yeniden olcum p50 16.7 ms / 0 drop (idle+jump).

## ACIL iPHONE RESTART HATASI (2026-09-24)
- Degisen tek dosya/bolum: `app/index.tsx` -> `districtStripTop` (REVIZYON-027'de eklenmisti): duz ok fonksiyonundan `function ... { "worklet"; }`'a. Baska hicbir kurs/kamera/fizik/gorsel girdisi degismedi.
- Kanit: babel-preset-expo + react-native-worklets 0.10.1 ile derlenen gercek `app/index.tsx` ciktisinda tum worklet `__closure` listesi cikarildi; UI-thread'de cagrilan tek non-worklet JS fonksiyonu `districtStripTop`'ti (districtStyle0/1 useAnimatedStyle'lari camX/camY her degistiginde UI thread'de cagiriyordu). Native'de bu "Tried to synchronously call a non-worklet function" hatasidir; web tek thread oldugu icin Playwright'ta gorunmez (maskelenme). Fix sonrasi ayni derleme `districtStripTop.__workletHash` uretiyor. Diger yakalanan fonksiyonlar (poseOpacity, findFootLanding, jumpVelocity, advanceFlight, generateProceduralPlatform, classifyPlatformVisualType, mulberry32Step) zaten worklet; runOnJS ile cagrilanlar (onGameOver, onLanding, setGameReady, setCoverMounted) yasal.
- DURUST SINIR: hata gercek cihazda/simulatorde yeniden uretilemedi (Xcode lisansi kabul edilmemis -> simctl calismiyor; Metro cihaz logu yok). "Restart'ta Expo Go'ya dusme"nin bu hatadan kaynaklandigi kod kanitli en guclu aday; cihazda dogrulanmadi. Web'de Game Over->Play Again x6 hatasiz (console'da yalniz eski pointerEvents uyarisi).

## iPHONE REVIZYON-028 (2026-09-24) — render koordinat sistemi + genislik referansi denetimi
- KOK NEDEN (dikey ayrisma): REVIZYON-027'de RooftopDistrict cizgisi ekranda sabit bir satira (camY'yi izleyen `districtStripTop`) baglanmisti; platform sprite'lari ise dunya katmaninda (worldStyle) kaydi -> kamera hareket edince cati bandi ekranda durur, kapaklar kayar. Ayrica sprite govde yuksekligi `camY.value`'ya bagliydi (her karede uzuyor/kisaliyor). Olcum (390x844, 8 inis, ~1060 kare): 027'de district top sabit 627.5 px, (sprite top - district top) kareden kareye 6.23 px kayiyor; 028'de district 487-622 px arasinda kamerayla birlikte hareket ediyor, goreli kayma 0.00 px. Yerlesik karakter tabani - kapak ust farki tum dinlenme karelerinde 0.5-0.8 px (sabit).
- DEGISEN: yalniz `app/index.tsx` render: `DISTRICT_TOP_Y=92` dunya-Y (districtStyle0/1 translateY sabit dunya degeri), `DISTRICT_ROOT_Y=132` sabit dunya-Y (baca govdesi yuksekligi artik kamera terimi icermez), `districtStripTop`/`groundOffset`/PlatformView `camY` proplari kaldirildi, StartCover ayni dunya degerlerinden, splash PNG yeniden uretildi. District platformlarin ARKASINDA kalir (rastgele topY +-320'de alcak kapaklar gorunsun). Kurs/fizik/collision/%55/kamera/R12/asset dokunulmadi.
- GENISLIK REFERANSI (somut): `backups/2026-09-16-liked-randomized-course-geometry-tightened/` (README: "kullanicinin oynayip begendigi durum") ile `git show 7b8bd6b` procedural-course.ts, config.ts, landing.ts BAYT BAYT AYNI. Bu snapshot ve 09-14/09-22 snapshot'larinda widthWide 76-96, Medium 56-68, Narrow 38-46, footSoles, playerWidth, CHARACTER_WIDTH*0.8 ayni; su anki calisma agaciyla tek fark landing.ts: eski = herhangi bir taban kapakla ortusurse inis, simdi = taban toplaminin >= %55'i (REVIZYON-022). 027 zaten bu snapshot'in uretecini+genislik degerlerini geri getirdi; yani "eski genislik" sayilari kanitli olarak AYNI, daralma hissi %55 esiginden geliyor (yasak listesinde, degistirilmedi). 027'nin yanlis kaynagi degil eksik kaynagiydi: begenilen durum SADECE uretec degil, landing.ts idi. Hicbir genislik/collision sayisi degistirilmedi. Karar gerekirse: landingMinSoleOverlap (config.ts) 0.55 -> eski davranis icin ~0.0x.
- Kanit: ~/Documents/Codex/carsamba-revizyon028/ (montaj-alcak-yuksek-alcak.png, al-w027.json vs al-w028.json). iOS export OK, FPS 16.7/0. iPhone'da dogrulanmadi; commit/push/deploy yok.

## ESKI INIS HISSI GERI DONUS (2026-09-24)
- `src/game/landing.ts` = `backups/2026-09-16-liked-randomized-course-geometry-tightened/landing.ts` = `git show 7b8bd6b:frontend/src/game/landing.ts` (uc kaynak birebir; diff bos). Kural: iki taban araligindan (`CONFIG.footSoles`) HERHANGI biri kapakla gercek (right >= p.x && left <= p.x+width) ortusurse inis kabul. `%55` (REVIZYON-022) kalkti; `config.ts`'ten yalniz `landingMinSoleOverlap` satiri silindi (baska hicbir anahtar). Kapak/collision genisligi, kurs, fizik, kamera, R12, district, restart worklet duzeltmesi degismedi.
- Once/sonra kenar tablosu (gercek findFootLanding, kapak 65.47): ~/Documents/Codex/carsamba-inis-eski/tablo-kenar-inis.md. Canli 390x844: %55 iken +-36/44/52 hepsi DUSTU; eski kuralla hepsi INDI; merkez iki durumda iner. Hareket montaji montaj-hareket-5inis.png (8/8 inis). Scope SHA-256 karsilastirmasi: yalniz landing.ts ve config.ts degisti.
- Iniş alani artik cok genis: ofset 60'ta (%0.7 ortusme) bile kabul; bu eski snapshot'in gercek kuralidir. iPhone'da dogrulanmadi; commit/push/deploy yok.

## REVIZYON-030 (2026-09-25) — render/asset/kamera kompozisyonu
- Deniz-cati tek sahne: bg dikeyde dunyaya kilitli, district ustu feather + bg'nin boyali catilarina karisim; kolonlar soguk/desature district'e karsi sicak, ek yumusak kontur; dikey kamera yalniz render duzeyinde ekstra yumusatildi. Fizik/jump/charge/collision/footSoles/course/landing/kamera hedefi/restart worklet degismedi. Detay ve olcum: AI_REVIEW.md REVIZYON-030.
TESLIM_HAZIR: REVIZYON-030 — deniz/cati gecisi + kolon okunurlugu + render kamera yumusatma, ~/Documents/Codex/carsamba-revizyon030/hareket/montaj-hareket.png; iPhone/Android dogrulamasi bekliyor, commit/push/deploy yok.

## REVIZYON-030A (2026-09-25) — restart render kamera guvenligi
- initWorld worklet'inde camY atandigi yerde camYR=camY, camVYR=0, camYSeen=camY, camYRReady=1 eklendi. Baska hicbir sey (hedef, anchor, fizik, jump, landing, course, asset) degismedi. Detay: AI_REVIEW.md REVIZYON-030A.
TESLIM_HAZIR: REVIZYON-030A — restart'ta render kamera (camYR) camY ile ayni anda snap; iOS export OK, DEBUG_MODE=false; commit/push/deploy yok.

## REVIZYON-031 (2026-09-25) — TESLIM_HAZIR
- Degisen dosya: yalniz `app/index.tsx` (asset eklenmedi/degismedi). (1) Deniz/cati: district ustunde dunyaya kilitli soguk ufuk pusu (LinearGradient, yalniz camX izler). (2) Baca/kolon: kok noktasina (DISTRICT_ROOT_Y) temas golgesi. (3) Kapak okunurlugu: yalniz inis kapagina ince/hafif (3px, dusuk opaklik) ust-acik/alt-koyu kenar (topY/p.width'ten okur, yazmaz). (4) Kamera: `RENDER_CAM_SMOOTH_Y` 0.14 -> 0.05 (yalniz render camYR).
- Dokunulmadi: jump, charge, landing/footSoles, skor, collision, kamera hedef/anchor, kurs, RNG sirasi, visualType, smoke debug, restart.
- Test: tsc / expo export (ios, web) bu oturumda onay gerektigi icin CALISTIRILMADI; kod incelemesi yapildi. Risk: boxShadow/LinearGradient native'de web'den farkli gorunebilir; 0.05 ile kamera daha sert hissedebilir; kapak seridi cok belirginse opacity dusurulur.
- iPhone testi: 5+ inis oyna; kapak her arka planda (gok/deniz/cati) seciliyor mu, bacalar catiya oturuyor mu, deniz-cati gecisi tek sahne mi, karakter ve sonraki hedef ayni koridorda mi kontrol et.
- Code review duzeltmesi: (a) eski tam kolon boxShadow konturu (contourStyle) kaldirildi; yalniz cati-duzlemi temas golgesi kaldi. (b) Ufuk pusu camX telafisinden arindirildi; dunya icinde sabit X — deniz/district ile ayni koordinat sistemi.
- Mobil guvenlik duzeltmesi (son): tek dev pus View'i (left -2000, width 30000) kaldirildi; yerine districtStyle0/districtStyle1 ile eslesen iki normal genislikte (DISTRICT_TILE_W x 90) tekrarlayan pus karosu kondu. Ayni translateX/translateY (dunya koordinati), ayni dikey yerlesim (DISTRICT_TOP_Y-34) ve ayni gradient; dev native gradient yuzeyi yok. Yalniz `app/index.tsx` pus bolumu degisti.
- Dogrulama (onceki tur, dev pus ile): tsc yalniz onceden var olan theme.ts hatalarini veriyor; iOS Expo export geciyor. Karolu pus icin tsc/export bu oturumda CALISTIRILMADI. iPhone testi kullanicida.
TESLIM_HAZIR: REVIZYON-031 — kolon konturu kaldirildi, ufuk pusu dunyaya sabit; commit/push yok.

## REVIZYON-032 (2026-09-25) — baca/cati temasi + render koridor kadrajlama
- Degisen dosya: yalniz `app/index.tsx` (asset degismedi; rooftop-district-v2*.png onceden untracked).
- (A) Render-only baca sacak (eave) kirpmasi + cati-temas islemi: baca sprite'i cati duzlemine yerel olarak birlesir. Collision platformlari tasinmadi/boyutlanmadi; R031 parlak kapak kenari korundu.
- (B) Render-only koridor kadrajlama ofseti: CHARGING/AIRBORNE'da oyuncu + sonraki 1-2 erisilebilir kapak okunur koridorda kalir; camY'ye yazilmaz, fizik kamerasi degismez; restart'ta camYR snap'i korunur; idle/inista asiri duzeltme yok.
- Degismeyenler (invariants): jump, charge, landing/footSoles, collision, skor, kamera hedef/anchor/config, olum esigi, restart, procedural geometri, RNG sirasi, visualType, smoke.
- Test: iOS Expo export GECTI (dist). tsc: yalniz onceden var olan `src/theme.ts` hatalari (116,126) kaliyor. Cihaz dogrulamasi BEKLIYOR.
- Risk: sacak kirpmasi sprite'a ozgu; farkli cat/yukseklikte kucuk dikis gorunebilir. Koridor ofseti cok yuksek ziplamada kamerayi beklenenden erken oynatabilir.
- iPhone kabul adimi: 10+ inis oyna, en az 3 tanesini tam sarjli yuksek ziplama yap; bacalar catiya oturuyor mu ve karakter ile sonraki kapaklar ayni ekranda okunuyor mu kontrol et.
TESLIM_HAZIR: REVIZYON-032 — render-only baca sacak kirpmasi + cati-temas islemi ve render-only koridor kadrajlama; iOS export gecti, theme.ts hatalari onceden var, cihaz kabulu bekliyor; commit/push/deploy yok.

## REVIZYON-033 (2026-09-26) — haze inceltme + koridor hedef gorunurlugu
- Karar/kapsam: R032 iPhone review'u sonrasi yalniz render/gorsel. Haze daha ince, dusuk opakliklı, iki katmanli; koridor ilk hedefi oncelikli tutuyor, ikinciyi sigarsa ekliyor.
- Degisen dosya: `app/index.tsx`. Asset yok. Fizik/camY/skor/olum/procedural/RNG/R032 snap ve baca kirpmasi degismedi.
- Test: iOS export gecti; tsc yalniz onceden var olan `src/theme.ts` hatalari. Cihaz kabulu bekliyor.
- Risk: haze opakligi/koridor hissi cihazda ince ayar isteyebilir.
- iPhone kabul adimi: 10+ inis, 3+ yuksek ziplama; birlesim yumusak mi, hedef kapaklar erken gorunuyor mu bak.
TESLIM_HAZIR: REVIZYON-033 — render-only haze inceltme + koridor hedef gorunurlugu (app/index.tsx, AI_REVIEW.md); iOS export gecti, theme.ts hatalari onceden var, cihaz kabulu bekliyor; commit/push yok.

## REVIZYON-034 (2026-09-26) — karar/kapsam
- Kapsam yalniz render: yatay render kadraj koridoru (camXR), hafif arka plan canlandirma (wash 0.26->0.14 + ince gradyan), baca tabani cati-paleti tinti, eave golgesinin yumusatilmasi. Kahverengi lekeler smoke degil (smoke kapali), eave golgesiydi. Fizik/kamera hedefleri/course/RNG degismedi. Detay ve kanit: AI_REVIEW.md.
TESLIM_HAZIR: REVIZYON-034 — render-only yatay kadraj + arka plan/baca uyumu + leke duzeltmesi (app/index.tsx, AI_REVIEW.md); cihaz kabulu bekliyor; commit/push yok.

## REVIZYON-035 (2026-09-26) — kamera sertligi + kolon gorunurlugu + HUD
- Kok neden: R034 camXOff/R033 camFrameOff hedefleri phase degisince hizla 0'a donuyor (tau 0.07/0.12s) ve taban kamera henuz yetismediginden render kamerasi geri tepiyordu; hizli karelerde kolonlar bu yuzden silik gorunuyor. baseTint alt %32'de kolon govdesini cati rengine eritiyordu.
- Degisen dosya: yalniz `app/index.tsx`. (1) Y/X offset asimetrik dt-tabanli: giris hizli (Y 0.1s, X 0.14s), birakma yavas (Y 0.35s, X 0.6s). (2) camXR ratchet: bir hayatta render X geri gitmez; start/restart'ta mevcut snap (camXR = camX) korunur, camX'ten 400+ geride kalirsa da snap. (3) baseTint: yukseklik %32 -> %20, alfa 0.2 -> 0.07; kontur/koyu golge eklenmedi. (4) HUD: score/best rengi hudText, hafif beyaz textShadow.
- Sahne/haze/R034 arka plan canlandirma degismedi. Ilk hedef onceligi degismedi.
- Invariants: fizik, jump, charge, collision, landing/footSoles, skor, olum esigi, camX/camY hedef+config, procedural geometri, RNG, platform verisi, restart, smoke dokunulmadi.
- Test: iOS Expo export GECTI; git diff --check temiz; tsc yalniz eski `src/theme.ts` hatalari (116, 126).
- Risk: X ratchet nedeniyle nadiren oyuncu sol kenara yakin kalabilir (kamera sola gitmez); yavas birakma yuksek ziplama sonrasi kadraji biraz "asili" tutabilir. Tint/textShadow degerleri goz karari.
- iPhone kabul adimi: 10+ inis, 3+ tam sarjli yuksek ziplama; kamera phase degisiminde geri tepiyor mu, kolonlar hizli karelerde okunuyor mu, bacalar cephe/deniz/gokte ayirt ediliyor mu, score/best gokte okunuyor mu; restart'ta kamera aninda oturuyor mu.
TESLIM_HAZIR: REVIZYON-035 — render-only kamera yumusatma (asimetrik easing + X ratchet), kolon tint azaltma, HUD okunurlugu; export gecti, cihaz kabulu bekliyor; commit/push yok.

## REVIZYON-036 (2026-09-26) — karar/kapsam
- Kapsam yalniz render: (1) R034/R035 kamera yama zinciri kaldirildi, camXR/camYR icin tek dt-tabanli kritik sonumlu takipci (hiz/ivme sinirli, koridor yalniz hedefi belirler, X icin 400'luk snap yok). (2) Yuksek/dar kolonlarda eave ile cati arasindaki gercek bosluk, sprite ailesinin kendi dokusundan konnektor ile kapatildi; yakin platformlarda cizilmez. (3) Kahverengi flu bant kaynagi (havada yuzen eave golgesi) konnektorle giderildi; ColumnSmoke kapali kalir. (4) R035 HUD, R033/R034 arka plan korundu.
- Degismeyenler: fizik, jump, charge, collision, landing/footSoles, skor, olum esigi, camX/camY hedefleri/config, procedural geometri/RNG, platform verisi, restart. Yeni asset yok. Kanit ve olcumler AI_REVIEW.md'de.
- Bekleyen: iPhone kabul testi (Android dogrulanmadi).
TESLIM_HAZIR: REVIZYON-036 — render-only tek kamera takipcisi + cati-baca konnektoru (app/index.tsx, src/game/render-camera.ts, AI_REVIEW.md); cihaz kabulu bekliyor; commit/push yok.

## REVIZYON-037 (2026-09-28) — iPhone R036 reddi sonrasi sade render
- R036 konnektor sistemi ve serbest `baseShadow`/`baseTint` katmanlari kaldirildi; videodaki kahverengi hayalet dikdortgenleri uretebilecek bu ek render katmanlari artik yok.
- Baca sprite'lari dogal en-boy oranina dondu; 2.2x dikey germe kaldirildi. Her platform ayni kuralla bagimsiz bir kucuk cati adasi olarak ciziliyor.
- Kamera: X yalniz oyuncu + ilk hedefi izleyen monoton, hiz/ivme sinirli takipci. Y, kalkista kompozisyonu kilitliyor; ucusta yalniz gercek kadraj ihlalinde yavas duzeltme yapiyor; iniste ham yeni platform hedefine tek kritik-sonumlu gecis yapiyor.
- Degismeyenler: jump/charge, collision/landing, skor, olum esigi, camX/camY oyun kamerasi hedefleri, procedural geometri/RNG, platform verisi ve restart davranisi.
- Deterministik R037 simulasyonu (60/30 FPS): X geri kare 0, Y yon degisimi 0, ucus ici Y drift 0px, oyuncu genis guvenli alan disi 0; gercek inis adimlari %2 toleransa 0.62-0.63s'de oturuyor.
- Test: iOS Expo export GECTI; worklet declaration-order regresyon testi PASS; `git diff --check` temiz. `tsc` yalniz onceden var olan `src/theme.ts` 116/126 hatalarini veriyor.
- Cihaz kabulu bekliyor; commit/push/deploy yok.
TESLIM_HAZIR: REVIZYON-037 — R036 hayalet konnektor/overlay katmanlari kaldirildi, dogal baca adalari + ucus-kilitli yumusak render kamera hazir; iPhone testi bekliyor.

## REVIZYON-038 (2026-09-28) — R037 iPhone reddi
- Yeni cihaz kaydi R037'nin iki varsayimini curuttu: kahverengi dikdortgenler devam etti ve sabit Y kompozisyonu uzun dususlerde oyuncuyu ekran altina tasidi.
- Baca renderi platform basina uc gizli/gorunur native image agacindan tek image agacina indirildi (42 -> 14). Havuz slotu cat degistirirken iOS'un eski kirpilmis yuzeyi tutmasina yol acan kategori gecisi kaldirildi. Tum platformlar ayni orta cati-adasi siluetini kullanir.
- Ucus Y kamerasi artik sabit degil: oyuncu + ilk hedef koridorunu tek, hiz/ivme sinirli ve `smoothTimeYFlight=0.30` olan takipciyle yumusak izler. Ikinci hedef, offset zinciri ve ani snap eklenmedi.
- Fizik, jump/charge, collision/landing, skor, course/RNG ve oyun kamerasi camX/camY degismedi.
- iOS export ve worklet regresyon testi gecti; tsc yalniz eski theme.ts hatalari.
TESLIM_HAZIR: REVIZYON-038 — tek baca render katmani + uzun dususu yumusak izleyen kamera; iPhone kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-038A (2026-09-28) — acilis blokaji
- R038 uc baca render agacini teke indirdi, ancak `assetsReady` kaldirilan `rooftop1` ve `rooftop2` onLoad sinyallerini beklemeye devam ediyordu. Bu nedenle cover hic kapanmiyor ve responder dokunma kabul etmiyordu.
- `assetsReady` yalniz gercekte render edilen `rooftop` sinyalini bekleyecek sekilde duzeltildi. iOS export ve worklet testi gecti; fizik degismedi.
TESLIM_HAZIR: REVIZYON-038A — iPhone acilis kapisi duzeltildi; cihaz yeniden yukleme testi bekliyor.

## REVIZYON-039 (2026-09-28) — kolonlari dunya cati hattina baglama
- R038A iPhone videosunda atlama/kamera iyi; tek kalan baskin sorun cati adalarinin yuksek topY degerlerinde havada durmasi.
- Her platforma, kendi gutter altindan `DISTRICT_ROOT_Y` dunya cati hattina uzanan tek opak duvar destegi eklendi. Destek baca sprite'inin arkasinda kardes View; nested image, alpha/gradient, kategori havuzu veya yeni asset yok.
- Fizik/collision/topY/genislik/course/RNG/kamera degismedi. iOS export ve worklet testi gecti; tsc yalniz eski theme.ts hatalari.
TESLIM_HAZIR: REVIZYON-039 — opak tek-parca cati destegi; iPhone gorsel kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-040 (2026-09-28) — tek desenli kolon govdesi + daha yumusak kamera
- Kanit: `ScreenRecording_09-28-2026 13-13-50_1.MP4`. R039 yuksek platformlari zemine bagladi ancak duz bej destek, boyali baca/catiyla ayni nesne gibi gorunmedi; orta/alcak platformlarda destek ya cok kisa ya da yoktu. Ek bulgu: destek genisligi platformlar arasinda ince cubuk/genis blok gibi tutarsiz algilaniyordu.
- Yeni asset: `assets/environment/chimney-masonry-support-v1.png`; mevcut baca/cati resminin sicak, elde boyanmis siva-tugla dilinden uretilen opak ve dikey tekrar edilebilir duvar dokusu.
- Tum platform destekleri ayni kuralda: baca gutter altindan baslar, en az 26 world-unit gorunen boyun birakir, yuksek platformlarda `DISTRICT_ROOT_Y+44` seviyesine uzanir; genislik baca govdesine yaklasacak sekilde `max(20, p.width*0.84)`. Destek tek sibling View icinde `resizeMode=repeat` dokudur; alfa gradyani/nested connector/kategori gecisi yok.
- Kamera yalniz render katmaninda yumusatildi: X smooth 0.20s, stand Y 0.32s, flight Y 0.38s; hiz 520 ve ivme 2600 ile sinirli. Simulasyonda geri X=0, Y yon degisimi=0, ucus-guvenli-alan ihlali=0; gercek inis adimlari %2 toleransa ~0.95-0.97s'de oturuyor.
- Degismeyenler: jump/charge, collision/landing, score, olum, course/geometri/RNG, platform topY/width, camX/camY oyun kamerasi ve restart.
- Test: iOS Expo export PASS (yeni asset pakette), worklet regression PASS, render-camera simulasyonu PASS, diff-check temiz. `tsc` yalniz onceden var olan `src/theme.ts` 116/126 hatalarini veriyor.
TESLIM_HAZIR: REVIZYON-040 — ayni desenli opak platform govdesi + belirgin yumusatilmis render kamera; iPhone kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-041 (2026-09-28) — kolonlari arka plan catisina gomme + ilk-kare doku + kamera v2
- Kullanici kabulu: kahverengi hayalet yuzey duzeldi ve atlama hissi basarili; bunlar sabit tutuldu. Red: ayri cati-adasi sprite'i nedeniyle oynanabilir kolonlar arka plan catisindan kopuk, support texture gec aciliyor, kamera halen sert.
- Gorsel mimari: per-platform `rooftop-medium-v1` cati adasi tamamen render agacindan kaldirildi. Her oynanabilir yuzey artik yalniz ince cap-rim + tek desenli duvar govdesi. Govde district'ten ONCE cizilir ve alt ucu district resmi tarafindan ortulur; boylece yuksek/orta/alcak kolonlar ayni arka plan cati dokusunun icinden cikiyormus gibi birlesir. Collision/topY/width degismedi.
- Asset gecikmesi: support texture PRELOAD_MODULES ve `assetsReady` kapisina eklendi; `fadeDuration=0`. Texture 1024x1535/2.7MB'dan ekranda yeterli 256x384/206KB'ye indirildi. Oyun dokunun `onLoad` sinyali gelmeden dokunma kabul etmez.
- Kamera: ilk deneme (0.28/0.44/0.48s, accel 1300) sentetik test penceresinde buyuk inisleri tamamlayamadi ve REDDEDILDI. Nihai ayar X 0.24s, stand-Y 0.36s, flight-Y 0.43s, maxSpeed 470, maxAccel 1800. 60/30 FPS simulasyonu: X geri=0, Y yon degisimi=0, ucus guvenli alan ihlali=0, buyuk inis yerlesmesi ~1.07-1.10s.
- Degismeyenler: jump/charge, landing/collision, score, death, procedural course/RNG, oyun kamerasi camX/camY ve kahverengi hayalet duzeltmesindeki tek-yuzey ilkesi.
- Test: iOS Expo export PASS (48 asset; eski 3 rooftop asset artik bundle'da yok), worklet regression PASS, diff-check temiz. TSC yalniz eski `src/theme.ts` 116/126 hatalari.
TESLIM_HAZIR: REVIZYON-041 — cati adasi kaldirildi, shaft district arkasina gomuldu, doku ilk-kare kapisinda ve kamera ikinci testte kabul edildi; iPhone testi bekliyor, commit/push/deploy yok.

## REVIZYON-042 (2026-09-28) — bitmap kolonu kaldirma + tam-sarj kamera hedefi
- Kanit: `ScreenRecording_09-28-2026 14-19-35_1.MP4` (96.46s, 1320x2868, ~59.9fps). R041 cati adasini kaldirdi ve ghost duzeltmesini korudu; ancak sari/kahverengi kolon malzemesi arka plan cephesinden farkli kaldi, yeni pool slotlarinda bitmap sonradan acildi ve tam sarj apeksinde kamera hedefi normal atlayistan daha buyuk adim yapti.
- Kolon: ayrik bitmap texture tamamen kaldirildi. Govde artik aninda cizilen, district cephe paletindeki LinearGradient + iki seyrek tugla izi; yeni asset/decode/onLoad yok. Alt kisim district'in arkasinda kalmaya devam eder, ayri cati adasi geri getirilmedi.
- Kamera: X/Y ham koridor hedefleri 0.08s target ramp'tan geciyor; fizik kamerasi degil yalniz render hedefi. AIRBORNE koridoru %12-%90'a genisletildi; tam sarj apeksi normal basistan daha buyuk kamera emri uretmiyor, uzun dusus guvenligi korunuyor.
- Ilk hedef-ramp adayi 0.18s buyuk inisleri 1.2s test penceresinde tamamlayamadi ve REDDEDILDI. Nihai 0.08s: 60/30 FPS'te X geri=0, Y yon degisimi=0, guvenli-alan ihlali=0, peak Y accel ~1298/1238 u/s2, inis settle ~1.17s.
- Atlama/charge/collision/landing/score/course/RNG/camX-camY ve ghost duzeltmesi degismedi.
- Test: iOS export PASS (47 asset, support bitmap artik bundle'da yok), worklet regression PASS, camera sim PASS, diff-check temiz; tsc yalniz eski theme.ts 116/126.
TESLIM_HAZIR: REVIZYON-042 — senkron cephe-paleti kolon + yumusatilmis tam-sarj kamera hedefi; iPhone kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-043 (2026-09-29) — mimari baca/bina silueti + konfor kamerasi
- Kanit: `ScreenRecording_09-29-2026 10-40-00_1.MP4` (50.91s, 1320x2868, ~59.9fps). R042'de bitmap gecikmesi/ghost yok ve jump korunuyor; fakat support district arkasinda oldugu icin alcaklar kayboluyor, uzunlar tek genislikli acik renk cubuk gibi gorunuyor. Video phase-correlation en sert dikey arka plan kaymalarini inis/phase cevresinde gosterdi.
- Mimari duzeltme: support katmani district'in ONUNE alindi; hicbir alcak platform saklanamaz. Her govde: gercek collision genisliginde siva shaft, alt %42'de genisleyen cephe kaidesi, district kiremit paletinde +24u genis baca-dibi/roof collar ve gercek landing topY'de ayni renkte 8u baca kapagi. Yalniz 115u+ uzun govdelerde kucuk mavi-yesil cephe acikligi var; boylece uzunlar direk degil dar bina/baca kulesi okur. Tum parcalar senkron View/Gradient; asset gecikmesi yok.
- Kamera: konfor onceligiyle X/standY/flightY 0.30/0.44/0.50s, maxSpeed 400, maxAccel 1100, target ramp 0.18s. Ucus koridoru %12-%90 korunur; tam sarj normal sarjdan buyuk apex kamera komutu uretmez.
- Gercek render QA: Expo web 390x844 acilip iki tur gorsel kontrol edildi. Ilk turda alt collar baglantisi ve gorunurluk PASS, yuksek govde hala direk gibi -> reddedildi; ikinci turda top cap + lower pedestal + uzun-govde penceresi sonrasi tum pool platformlari gorunur ve catiyla alt/ust malzeme baglantili.
- Sim 60/30 FPS: X backward=0, Y reversal=0, airborne unsafe=0; peak Y accel 629/608 u/s2; settle 1.58/1.60s. Atlama/charge/collision/landing/score/course/RNG/camX-camY degismedi.
- Test: iOS ve web export PASS, worklet regression PASS, camera sim PASS, diff-check temiz; tsc yalniz eski theme.ts 116/126.
TESLIM_HAZIR: REVIZYON-043 — mimari platform govdesi ve belirgin yumusak kamera; iPhone kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-044 (2026-09-29) — onaylı mimari görsel sistemi + kamera yumuşatma
- Karar: 29 Eylül 11:39 videosundaki 6 sorun (yapıştırılmış çubuk kolonlar, düz kiremit rafı, kısa/orta kolonların cepheyle kaybolması, uzun kolonlardaki mavi pencereler, aynı cap/collar tekrarı, sert dikey kamera) için onaylanmış revizyon uygulandı.
- Kod kapsamı yalnız `app/index.tsx` (PlatformSupportView + stilleri, silh* yardımcı fonksiyonları) ve `src/game/render-camera.ts` (Y eksenine özel yumuşatma sabitleri). Kanıt: scope SHA-256 karşılaştırması bu ikisi dışında hiçbir dosyayı değiştirmedi.
- Kilitli alanlara (jump/charge, landing/footSoles, skor/restart/kamera HEDEF mantığı, procedural course, karakter animasyonu) dokunulmadı.
- Detaylı kök neden, ölçüm ve kanıt: AI_REVIEW.md REVIZYON-044.
- Kanıt klasörü: ~/Documents/Codex/carsamba-revizyon044/ (once-sonra-kolon.png, kisa-orta-uzun-siluet.png, montaj-v2_seedA.png, montaj-v2_seedB.png, scan1-grid.png).
TESLIM_HAZIR: REVIZYON-044 — onaylı mimari platform gövdesi (kısa/orta/uzun siluet, raf/pencere kaldırıldı) + Y-ekseni özel yumuşatılmış render kamerası; iPhone görsel kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-045 (2026-09-29) — İstanbul mimari uyumu + tam şarj kamera tepe sınırı
- Kanıt/karar: 29 Eylül 13:27 iPhone kaydı + arka plan dikey hareket proxy ölçümü (p90 38.7→31.3, p99 48.0→42.3, max 49.6→47.9 px/s) R044'ün iyileştirdiğini ama iki sorunun kaldığını gösterdi: (1) kolonlar koyu endüstriyel kahverengi + tekrarlayan dikey yiv nedeniyle boru/anten gibi duruyor, dar-uzun kolonlar saç teli gibi inceliyor; (2) tam şarj/büyük yükseklik farkındaki en sert kamera tepesi hâlâ göz yoruyor.
- Kod kapsamı yalnız `app/index.tsx` (PlatformSupportView paleti/oranları) ve `src/game/render-camera.ts` (Y ekseni iniş-öncesi harmanlama). Kilitli alanlara (jump/charge, landing/footSoles, score/restart, procedural course/RNG, karakter, kamera X ekseni/hedef mantığı, normal zıplama hissi) dokunulmadı; scope SHA-256 karşılaştırması bunu doğruladı.
- Detaylı kök neden, ölçüm ve kanıt: AI_REVIEW.md REVIZYON-045.
- Kanıt klasörü: ~/Documents/Codex/carsamba-revizyon045/ (once-sonra-kolon-r045.png, kisa-orta-uzun-dar-genis.png, sonra/montaj-final_seedA.png, sonra/montaj-final_seedB.png, sonra/scan2-grid ekran görüntüleri).
TESLIM_HAZIR: REVIZYON-045 — kolon paleti İstanbul cephesine uyumlu + dar-uzun kolonlar için minimum gövde genişliği + id-tabanlı yiv çeşitliliği, tam şarj/büyük iniş kamera tepesi iniş-öncesi harmanlama ile düşürüldü (ayrıntı AI_REVIEW.md); iPhone görsel kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-046 (2026-09-29) — tam şarj yatay kadraj + kolon/çatı gerçek mimari birleşim
- Kaynak: kullanıcının ScreenRecording_09-29-2026 14-15-45_1.MP4 kaydı (59.47 sn, 1320×2868, ~59.88 fps) doğrudan Python/OpenCV ile karelere ayrılıp incelendi (video araçları yoktu, opencv-python-headless kuruldu).
- R045'ten TAMAMLANAN: koyu kahverengi palet sıcak ocre/terracotta tona geçti; dar-uzun kolonların hairline'lığı azaldı; id-tabanlı yüzey çeşitliliği eklendi; dikey kamera sarsıntısı azalmış görünüyor.
- R045'te EKSİK KALAN (videodan doğrulandı, ~22.30 sn karesi): tam şarj/çoklu-kule atlayışında karakter ekranın ~90%'ına dayanıyor, apex'te ileride HİÇBİR platform görünmüyor; kök neden bulundu: kamera koridoru "duran kuleden sonraki İLK platform"u hedefliyor, ama çoklu-kule atlayışında gerçek iniş noktası çok daha ileride -- koridor asla o kadar ileri bakmıyor. Kolonlar: palet ısındı ama taban hâlâ ayrı bir kama/pill şekli olarak çatının önüne yerleştirilmiş duruyordu.
- Kod kapsamı yalnız `app/index.tsx` (X kamera bloğu + PlatformSupportView) ve `src/game/render-camera.ts` (xFlightBlend/xLead* sabitleri). Kilitli alanlara (jump/charge, landing/footSoles, score/restart, procedural course/RNG, karakter, dünya koordinatları/zorluk) dokunulmadı; scope SHA-256 karşılaştırması R045 taban hash'leriyle birebir eşleşti.
- Detaylı kök neden, ölçüm ve kanıt: AI_REVIEW.md REVIZYON-046.
- Kanıt klasörü: ~/Documents/Codex/carsamba-revizyon046/ (video-frames/, apex-video-vs-render.png, x-r045-full.json, x-r046-full.json, sonra/scan-grid.png, once-sonra kolon görselleri).
TESLIM_HAZIR: REVIZYON-046 — tam şarj kadrajı vx-tabanlı sürekli lead ile düzeltildi (gerçek render: max ekran-x %105→%74, 75% üstü süre 29-45 kare→0), kolon tabanı ayrı kama yerine çatıya gömülen occlusion/collar birleşimine dönüştü; iPhone görsel kabul testi bekliyor, commit/push/deploy yok. Kullanıcının Spring Ninja referans videosu geldiğinde kamera akış/parallax oranları ayrıca kalibre edilecek (bu turda "Spring Ninja ile birebir" iddiası yok).

## REVIZYON-047 (2026-09-30) — kolonların çatıya mimari birleşimi
- Kaynak: kullanıcının ScreenRecording_09-30-2026 10-40-51_1.MP4 kaydı (95.1 sn, 1320×2868, ~57.8 fps) doğrudan Python/OpenCV ile incelendi.
- Doğrulanan: R046 yatay kamera düzeltmesi ÇALIŞIYOR -- 21.8-23.2 sn çoklu kule atlayışında karakter sağ kenardan çıkmıyor. Bu turda X kamerasına/xFlightBlend'e dokunulmadı.
- Açık sorun (video karelerinde doğrulandı, 31.2-34.0/47.6-51.0/88.8-91.2 sn): uzun kolonlar düz, tek renkli, çatıdan bağımsız bej boru gibi; kısa kolonlar çatı üstüne bırakılmış kutu gibi; R046'nın yüzey lekesi/korniş detayları gerçek telefon ölçeğinde (muhtemelen düşük kontrastlı ekran koşulunda) neredeyse görünmüyordu.
- Uygulanan: yalnız `app/index.tsx` `PlatformSupportView` -- korniş çizgileri kalınlaştırıldı/koyulaştırıldı, R046'nın soluk "leke" yerine kenarlıklı bir "tamir izi" şeridi, taban-çatı geçiş gradyanı çok daha koyu/erken başlıyor, metal geçiş bileziği kalınlaştırılıp kenarlıklandı, görsel kutu çatı hattının birkaç birim altına gömülüyor (`ROOF_PLANT_DEPTH`, yalnız görsel -- collision/topY/width dokunulmadı).
- Dikey kamera "pompalama" şikayeti (47.8-50.3 sn) videodan faz-korelasyonla ölçüldü: bu pencerede arka plan/skyline dikey hareketi ölçüm gürültüsü seviyesinde (<0.5px), net bir "hızlan-sonra-dur" artefaktı YOK -- fayda kanıtlanamadığı için Y render kamerası (src/game/render-camera.ts) bu turda DEĞİŞMEDİ (dosya R046 ile bayt bayt aynı).
- Kilitli alanlara (jump/charge, landing/footSoles, score/restart, procedural course/RNG, karakter, dünya koordinatları/zorluk, X kamera/xFlightBlend) dokunulmadı; scope SHA-256 karşılaştırması R046 taban hash'iyle doğrulandı (yalnız app/index.tsx değişti, render-camera.ts aynı).
- Detaylı ölçüm ve kanıt: AI_REVIEW.md REVIZYON-047.
- Kanıt klasörü: ~/Documents/Codex/carsamba-revizyon047/ (video-frames/, once-sonra-uzun-kolon.png, once-sonra-kisa-kolon.png, sonra-grid.png, sonra-grid-seedB.png, x-r047-full.json).
TESLIM_HAZIR: REVIZYON-047 — kolon/çatı birleşimi güçlü kontrastlı korniş+tamir izi+koyu taban gradyanı+kenarlıklı metal bilezik ile yeniden kuruldu, R046'nın X kamera kazanımı ve yatay kadraj bozulmadı, Y kamerası ölçümle gerekçesiz bulunduğu için değiştirilmedi; iPhone görsel kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-048 (2026-10-01) — çatı ve oynanabilir kolonları tek yapı haline getirme
- Kaynak: kullanıcının onayladığı `REVIZYON_048_TASK.md` + ScreenRecording_10-01-2026 10-35-42_1.MP4 (95.1 sn benzeri, 1320×2868) 18/34/62. saniyeleri doğrudan incelendi -- R047 gerçek cihazda reddedilmişti: kolonlar denizin üstünde asılı/çatıdan kopuk.
- KÖK NEDEN (ölçülerek bulundu, varsayılmadı): `DISTRICT_ROOT_Y` sabiti (`DISTRICT_TOP_Y+40`=132) `rooftop-district-v2.png` asset'i için hiç yeniden ölçülmemiş eski bir değerdi. Asset'in gerçek kiremit/saçak (eave) çizgisi piksel piksel ölçüldü (6 farklı x kolonunda tutarlı): kaynak y≈71-81 (orta 78) → dünya Y = 92+78×1.9 = 240, yani 132 DEĞİL. ~108 dünya biriminin (zoom 0.62'de ~67 ekran px) sistematik hatası her kolonun gerçek çatı çizgisinin ~67px YUKARISINDA bitmesine, yani videoda görülen "boru suyun üstünde asılı" görüntüsüne doğrudan sebep oluyordu.
- DÜZELTME 1 (koordinat): `DISTRICT_ROOT_Y = DISTRICT_TOP_Y + 148` (240) -- ölçülen gerçek saçak çizgisiyle eşleşiyor.
- DÜZELTME 2 (mimari, yalnız gölge/kontrastla yetinmedi): her platformun kendi `p.x/p.width/p.id`'sinden türeyen, kolonun GERÇEKTEN üstüne oturduğu küçük bir "bina" eklendi -- kemerli/yuvarlak köşeli bir kiremit çatı başlığı (DISTRICT_ROOT_Y'ye -- yani artık doğru saçak çizgisine -- oturuyor) ve altında id-hash'ten pencereli bir cephe duvarı (520 birim aşağı uzanıyor, kamera her zaman altını görür). Büyük tekrarlanan district görseli arkada aynen kalıyor; kolonun ÇEVRESİNDEKİ, oyuncunun asıl baktığı birleşim artık yalnızca platformun kendi verisinden geliyor, tekrarlayan resmin hangi karesi arkada olursa olsun hizası bozulmuyor.
- Kilitli alanlara (jump/charge, landing/footSoles, score/restart, procedural course/RNG, karakter, R046/R047 X/Y kamera davranışı) dokunulmadı; scope SHA-256 karşılaştırması bunu doğruladı (yalnız `app/index.tsx`, `render-camera.ts` R047 ile bayt bayt aynı).
- Detaylı ölçüm, önce/sonra kanıtı: AI_REVIEW.md REVIZYON-048.
- Kanıt klasörü: ~/Documents/Codex/carsamba-revizyon048/ (video-frames/, once-sonra-ucgen.png, prova2-grid.png, sonra-grid-seedB.png, x-r048-full.json).
TESLIM_HAZIR: REVIZYON-048 — DISTRICT_ROOT_Y ölçülerek düzeltildi (132→240) ve her platforma p.x/width/id'den türeyen kendi çatı-başlığı+cepheli "bina" eklendi; kolon artık çatıya gömülü/bağlı, suyun üstünde asılı değil; iPhone görsel kabul testi bekliyor, commit/push/deploy yok.

> [GEÇERSİZ/PROVISIONAL — 2026-10-01] Codex görsel incelemesi bu TESLIM_HAZIR'ı reddetti: eklenen 520 birimlik opak bej cephe blokları boyalı pencere/balkon/çamaşır detaylarını örtüyor, turuncu yuvarlak çatı başlıkları ayrı yapıştırılmış şekil gibi duruyor -- "tek yapı" hissi yerine görsel bütünlüğü BOZUYOR. Yukarıdaki satır düzeltme tamamlanana kadar geçersiz sayılmalı. Devamı için aşağıdaki REVIZYON-048 (yeniden çalışma) bölümüne bak.

## REVIZYON-048 — yeniden çalışma (2026-10-01, Codex reddi sonrası)
- Codex görsel incelemesi haklıydı: eklenen 520 birimlik opak bej `buildingFacade` ve turuncu `buildingRoof` district görselinin pencere/balkon/çamaşır ipi detaylarını geniş düz dikdörtgenlerle örtüyordu, çatı başlığı ayrı yapıştırılmış bir şekil gibi duruyordu. Bu, "tek yapı" hissi yerine görsel bütünlüğü BOZUYORDU.
- Karar: `buildingRoofStyle`/`buildingFacadeStyle`/`buildingWindowStyle` ve bunların JSX/stil tanımları TAMAMEN GERİ ALINDI. Yalnız ölçülmüş `DISTRICT_ROOT_Y` düzeltmesi (132→240, bkz. yukarıdaki REVIZYON-048 girişi) KORUNDU -- bu tek sabit zaten (R047'nin mevcut dar şaft+koyu taban+bilezik tasarımıyla birlikte) kolonun çatı/cepheye ulaşmasını sağlıyor, hiçbir pencere/balkon örtülmeden.
- Aynı seed'de (1700001200000) yeni önce/sonra kanıtı: `~/Documents/Codex/carsamba-revizyon048/once-sonra-duzeltme.png` -- tüm pencere/panjur/çamaşır ipi detayları korunuyor, kolon tabanı artık çatı/cepheye kadar uzanıyor, boşlukta asılı kalmıyor.
- Bu, R048'in hedeflediği "modüler bina" mimarisinin TAM karşılığı DEĞİL -- yalnızca ölçülmüş koordinat düzeltmesi + R047'nin mevcut dar şaft tasarımı. Görsel bütünlüğü koruyan, ölçülerek doğrulanmış, GERÇEKTEN iyileşen tek geçerli aday budur; daha iddialı bir "tek yapı" tasarımı bu turda BAŞARILAMADI ve tekrar denenmedi (zaman/risk nedeniyle, kullanıcının "başaramazsan geri al" talimatı izlendi).
- Testler yeniden çalıştırıldı: tsc temiz, worklet regresyonu+güvenliği PASS, FPS p50 16.7ms/0 drop (2 tekrar), Play Again 5/5, `git diff --check` temiz, iOS export PASS, `DEBUG_MODE=false`. Scope SHA-256: yalnız `app/index.tsx` değişti (yalnız `DISTRICT_ROOT_Y` sabiti), `render-camera.ts` R047 ile bayt bayt aynı.
TESLIM_HAZIR: REVIZYON-048 (düzeltilmiş) — opak "bina" eklentisi tamamen geri alındı; tek geçerli/doğrulanmış değişiklik ölçülmüş `DISTRICT_ROOT_Y` düzeltmesi (132→240), pencere/balkon/çamaşır detayları korunuyor, kolon artık çatıya ulaşıyor; "tek yapı" mimarisi bu turda tam başarılamadı, iddia edilmiyor; iPhone görsel kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-049 (2026-10-01) — kolonu çatının doğal parçası gibi gösterme (A/B taslak sonrası)
- Kaynak: `REVIZYON_049_HAZIRLIK.md` + ScreenRecording_10-01-2026 12-10-59_1.MP4, 10/18/34. saniyeler doğrudan incelendi. R048'in düzeltmesi (yalnız `DISTRICT_ROOT_Y`) pencereleri kurtarmıştı ama kolonlar hâlâ: 10sn kısa platform çatının önüne asılmış kutu, 18sn uzun kolon pencere/balkon önünden geçen ayrı dikme, 34sn hem uzun hem kısa kolonun altında sert yatay koyu bitiş + ince metal taban olarak görünüyordu.
- Mimari neden (prep doc'ta da belirtilen): sabit tekrarlayan district resmi ile prosedürel p.x/topY kolonları ayrı üretiliyor; çatı sırtı/saçak konumu platform konumuna göre türemiyor.
- ÖNCE, koda dokunmadan A/B görsel taslak: `~/Documents/Codex/carsamba-revizyon049/ab-mockup-karsilastirma.png` -- aynı kırpma üzerinde (A) dar yerel yama (örtüşen 3 blob, "balon kümesi" gibi okunuyor, ikna edici değil) ve (B) modüler kiremit kümesi (district'in kendi kiremit renginde/şeklinde 3 küçük yuvarlak "fıçı kiremit", gerçek komşu kiremitlerle aynı aile) karşılaştırıldı. B açıkça daha ikna ediciydi.
- B uygulandı: `PlatformSupportView`'daki düz metal "flashing collar" kaldırıldı, yerine SADECE şaftın kendi (zaten hesaplanan) genişliğinden türeyen 3 kiremit-kubbe View'i (`supportTile`/A/B/C) eklendi -- yeni asset yok, RNG yok, mount/unmount kategorisi yok (hep monte, yalnız boyut/konum sürekli değişiyor).
- Uygulama sırasında KENDİ render kontrolümde 2 hata yakalayıp düzelttim (teslim etmeden önce): (1) ilk deneme kiremit boyutunu doğrudan şaft genişliğiyle orantılı yaptı, geniş platformlarda kiremitler gerçek çatı bandından (ölçülen ~30-57 dünya birimi) çok daha büyük çıktı ve pencere/panjur sırasına kadar uzandı -- mutlak birimde kelepçelendi (20-32 birim). (2) `DISTRICT_ROOT_Y` R048'de doğru ölçülmüşken, eski `+26`/`ROOF_PLANT_DEPTH(7)` tamponları (toplam 33 birim) hâlâ duruyordu -- bunlar YANLIŞ sabit (132) zamanından kalma telafi tamponlarıydı; doğru sabitle (240) birlikte kiremitleri saçak çizgisinin 33 birim ALTINA, pencere/korniş bandına itiyorlardı. Tampon `+4`'e, `ROOF_PLANT_DEPTH` 7'den 2'ye düşürüldü.
- Aynı seed/kırpma önce(R048-fixed)/sonra(R049) kanıtı: `once-sonra-r049.png`; yakın plan: `impl3-zoom17.png`, `impl3-zoom02.png`, `impl3-low3.png` -- kiremit kümesi artık saçak/gutter çizgisinde, pencere/balkon/çamaşır detayları hâlâ tam görünür.
- AÇIK KALAN, raporlanan sınır: çok yüksek zıplamalarda (uçuş ortası, henüz inmemiş), şaftın UZUN ORTA bölümü hâlâ pencere/balkon bandını düz, kesintisiz bir dikdörtgen olarak kesiyor -- bu, yalnızca BAZ-ÇATI birleşimine odaklanan bu turun kapsamı dışında (prep doc da bunu "yalnız Y koordinatıyla çözülemez" diye ayrı işaretlemişti); düzeltilmedi, iddia edilmiyor.
- Kilitli alanlar (jump/charge/collision/score/kamera/procedural/RNG) dokunulmadı; scope SHA-256 karşılaştırması R048-fixed taban hash'iyle birebir eşleşti (yalnız `app/index.tsx`, `render-camera.ts` aynı).
- Testler: tsc temiz, worklet regresyonu+güvenliği PASS, FPS p50 16.7ms (3 tekrarda, ara sıra tekil host blip), Play Again 5/5, `git diff --check` temiz, iOS export PASS, `DEBUG_MODE=false`.
TESLIM_HAZIR: REVIZYON-049 — A/B görsel taslak sonrası modüler kiremit kümesi (B) uygulandı, düz metal bilezik kaldırıldı, pencere/balkon/çamaşır korunuyor, kolon tabanı artık saçak çizgisinde; uçuş-ortası uzun şaftın pencere bandını kesmesi AÇIK KALAN, ayrı bir sorun olarak raporlanıyor (bu turun kapsamı değildi); iPhone görsel kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-050 (2026-10-01) — iniş kamerası "donma+sıçrama" iddiası: ölçüm turu, KOD DEĞİŞİKLİĞİ YOK
- Kaynak: ScreenRecording_10-01-2026 12-33-43_1.MP4 (R049'un son düzeltmesinden ÖNCE çekilmiş; bu kaydın çatı/kolon görseli bu nedenle R049 için kanıt sayılmıyor). Codex iddiası: ~39.55 sn ve ~84.02 sn civarında 1-2 neredeyse donuk kare, ardından 24-29px kamera "yakalama" sıçraması.
- Hipotez (görevde açıkça ispatlanmamış olarak işaretlenmişti): inişte `vx.value=0` olması, `xFlightBlend`'i aynı karede 0'a düşürüp X kamerasında ani bir sıçramaya yol açıyor olabilir; ayrıca uçuş/iniş takip parametrelerinin (900→400, 0.20→0.30) bu konuda payı olabilir.
- Yöntem: video native çözünürlükte kare kare çıkarıldı (`~/Documents/Codex/carsamba-revizyon050/video-frames/`, her iki zaman penceresi için 120'şer kare); karakter/HUD/martı riskinden uzak sabit bir şerit (`gray[200:650,0:1320]`) üzerinde `cv2.phaseCorrelate` ile kare-kare arka plan hareketi ölçüldü; bayt-birebir kopya kare kontrolü yapıldı; gerçek `src/game/render-camera.ts` kodu `ts.transpileModule`+`vm` ile yüklenip inişin olduğu kare dizisi (vx sıfırlanması + xFlightBlend düşüşü dahil) simüle edildi.
- BULGU 1 (X hipotezi DOĞRULANMADI): her iki zaman penceresinde de ölçülen X ekseni kümülatif kayması ihmal edilebilir düzeyde (~0.38px toplam, 39.55sn penceresi). Gerçek kodla en kötü senaryo simülasyonu (tam şarjlı uçuş → iniş anında vx sıfırlanması) bile kamera POZİSYONUNDA süreksizlik üretmiyor -- yalnızca HIZDA ani bir düşüş var (611→400, ardından düzgün -1100 birim/sn² ivmeyle yavaşlama), ama pozisyon karede ~5.5-6.5 birim düzgün artmaya devam ediyor; "donup sonra sıçrama" paterni simülasyonda da YOK. Tek yönlü ileri-kelepçe (`if (tX < camXRTarget.value) tX = camXRTarget.value;`) zaten geriye sıçramayı engelliyor.
- BULGU 2 (39.55sn, Y ekseni): gerçek, düzgün (süreksizlik yok) ~21.6px kümülatif Y kayması yaklaşık 1 saniyede ölçüldü. Bu, R044/045/047'den beri VAR OLAN, kasıtlı uzun iniş-yerleşme tasarımının (`smoothTimeYStand`/`maxSpeedY`/`maxAccelY`/`targetSmoothTimeY`, ~35 dünya birimlik bir iniş adımı için settle≈2.1sn, tepe hız≈21px/sn, tek tümsekli düzgün ivme eğrisi, faz geçişinde kink yok) gerçek kod simülasyonuyla birebir eşleşiyor -- yeni/farklı bir hata değil.
- BULGU 3 (84.02sn): bu pencerede ölçülen kümülatif Y kayması yalnızca ≈1.7px -- iddia edilen 24-29px büyüklükle UYUŞMUYOR. t=84.058'de düşük güvenirlikli (resp 0.71) tekil bir sıçrama, o karenin görüntüsünde karakterin sakin durduğu ve ölçüm şeridinde bir MARTI geçtiği görülerek açıklandı -- muhtemelen kuş geçişi kaynaklı ölçüm gürültüsü, gerçek bir kamera olayı değil.
- BULGU 4 (genel): her iki 2 saniyelik pencerede de, iniş anlarıyla sınırlı olmayan, YAYGIN bir "sıfıra yakın korelasyon" kare paterni bulundu -- içeriğin efektif ~30fps güncelleme ritmine sahip olmasıyla tutarlı (her 60fps karede bir öncekiyle neredeyse aynı arka plan). Bu, VAR OLAN düzgün ~1sn'lik kamera yumuşatmasının "önce donuyor sonra yakalıyor" gibi ALGILANMASINA, oyun-kamerası kodunda bir kusur olmasa bile, kayıt/çerçeve hızı tarafından katkıda bulunabilir.
- SONUÇ: Görevin kendi talimatı gereği ("Etki doğrulanmazsa keyfi parametre değiştirme, dürüstçe raporla") -- X hipotezi ölçümle REDDEDİLDİ, 39.55sn'deki Y hareketi VAR OLAN kasıtlı tasarımla eşleşiyor (yeni hata değil), 84.02sn'deki iddia edilen büyüklük ölçümle DOĞRULANMADI (muhtemelen gürültü). Bu nedenle `src/game/render-camera.ts` ve `app/index.tsx` kamera bloklarında HİÇBİR KOD DEĞİŞİKLİĞİ YAPILMADI. Scope SHA-256 karşılaştırması bunu doğruluyor: tur başı/sonu hash'leri birebir aynı.
- Açık risk: bu video R049'un son çatı/kolon düzeltmesinden ÖNCE çekildiği için, R049 sonucu bu kayıtla doğrulanmış sayılmaz (ayrı konu). Eğer kullanıcı/Codex YENİ bir (R049 sonrası) kayıtta aynı "donma+sıçrama" hissini yine bildirirse, bu artık bir ölçülebilir hata değil, bir his/ürün kararı (ör. iniş yerleşme süresini kısaltma) olarak ele alınmalı -- ayrı bir revizyon gerektirir.
- Geri dönüş yolu: gerekmiyor -- kod zaten değişmedi; `~/Documents/Codex/carsamba-revizyon050/yedek/` R049-son durumuyla bayt bayt aynı.
- Canlı web kontrolü: `localhost:8081` üzerinde oyun açıldı, R049 kiremit kümesi çatı/saçak hizasında doğru göründü, görsel regresyon yok; manuel kısa test ek bir şey ortaya koymadı (asıl kanıt yukarıdaki video ölçümü ve gerçek-kod simülasyonu).
- Testler: tsc temiz, worklet regresyonu PASS, iOS export PASS, `DEBUG_MODE=false`, `git diff --check` temiz (zaten hiçbir dosya değişmedi).
TESLIM_HAZIR: REVIZYON-050 — iddia edilen iniş kamerası "donma+sıçrama" olayı native-çözünürlük video ölçümü ve gerçek-kod simülasyonuyla incelendi; X ekseni (`vx`/`xFlightBlend`) hipotezi REDDEDİLDİ (ölçülen dx ihmal edilebilir, en kötü senaryo simülasyonunda bile pozisyon süreksizliği yok); 39.55sn'deki Y hareketi VAR OLAN kasıtlı iniş-yerleşme tasarımıyla eşleşiyor; 84.02sn'deki iddia edilen büyüklük doğrulanamadı (muhtemelen martı kaynaklı ölçüm gürültüsü); etki doğrulanamadığı için KOD DEĞİŞİKLİĞİ YAPILMADI (görevin kendi talimatı gereği); iPhone görsel kabul testi bekliyor, commit/push/deploy yok.

## REVIZYON-051 (2026-10-02) — çatı/kolon bütünlüğü: bağımsız inceleme + görsel yön taslakları (KOD DEĞİŞMEDİ)
- Görev: önceki küçük eklemeleri çözüm saymadan mevcut durumu incele; alçak/orta/yüksek kolon için kolonun çatı+cepheyle tek yapı gibi okunduğu taslaklar hazırla; en az iki mimariyi karşılaştır; görsel yön seçilmeden uygulamaya geçme. Kod değişikliği yok (scope SHA-256 tur başı/sonu aynı).
- Neden başarısız (R043–R049): (1) Derinlik hatası — kolon ayağı saçak/oluk çizgisine (çatının ÖN kenarına) oturtulup her şeyin ÖNÜNE çiziliyor; gerçek bir baca/kule çatının eğiminden çıkar, ayağını öndeki kiremitler örter. Biz ayağı kiremitlerin üstüne yapıştırıyoruz → "çıkartma" okunuyor; bilezik/kiremit kümesi yalnız bu ekleme yerini süslüyor. (2) Malzeme/biçim — boyalı sahnede sıva, pencere, kat, gölge var; kolon özelliksiz degrade çubuk; 300px'lik çubuğun mimari karşılığı yok (boru okunuyor). (3) İki ayrı koordinat sistemi — tekrar eden district resmi kolon konumunu bilmiyor; kolon resmin rastgele bir yerine (kiremit, oluk, çatısız orta bölüm) düşüyor. (4) Gerçek üretim dağılımı (8 seed × 120 kolon, gerçek `procedural-course.ts`): kolonların ~%37'sinin tepesi district üst kenarının, ~%12'si saçağın altında; ayrıca district karosunun ~%23'ü (kaynak x≈318–506, balkonlu orta bölüm) çatısız — tek bir "ayak" kuralı hepsini karşılayamaz.
- Mimariler: M1 "arkaya al" (yalnız katman sırası) — orta/yüksekte ayak kusursuz ama tepesi çatı kenarının altındaki %37 kolon gizlenir → oynanış için kabul edilemez. M2 "önde bina + kendi kiremit eteği" — her yükseklikte çalışır ama birleşim yine yapıştırma okunuyor, etek boyalı kiremitleri kapatıyor (R048/R049'un büyük hali). M3 ÖNERİ "hibrit": gövde = boyalı sıva + kat kuşağı + dar pencere + taş taçlık (iniş yüzeyi düz/açık kalır); ayak = district'in AYNI resminden kolon genişliğinde yerel kırpma (gerçek kiremit pikselleri ayağı örter); yüksekliğe göre 4 sürekli durum: kule (eğimden çıkar) / çatı katı (saçağa yakınsa cephe sıvasının yukarı devamı, oluk iki yanda biter) / cumba (saçak altı veya çatısız bölümde korkuluk altı, taş konsollu) / çatısız bölümde korkuluk arkasından çıkış.
- M3'ün asset gereksinimi (Görsel atölye, ayrı onay): kolon gövde modülleri (taçlık, kat modülü, çatı katı, cumba) district üslubunda yeniden çizilmeli; district'in çatısız orta bölümüne net bir taş korkuluk üst hattı eklenmeli (taslakta prova edildi; pencere/balkon/çamaşır korunuyor).
- Taslaklar: `~/Documents/Codex/carsamba-revizyon051/` — `1-taslak-alcak-orta-yuksek.png`, `2-mimari-karsilastirma.png`, `3-tam-ekran-telefon.png`, `4-cesitlilik-seridi.png` (üretici: `mockup.py`, `sweep.py`, `boards.py`). Taslaklar gerçek R049 ekran görüntüsü + gerçek district asset'i üzerine PIL montajıdır; oyunda render edilmedi, iPhone'da görülmedi.
- Bekleyen karar: kullanıcı görsel yönü seçmeli (M3 öneriliyor). Seçilmeden uygulama yok.
TESLIM_HAZIR: REVIZYON-051 — çatı/kolon bütünlüğü için bağımsız inceleme, 3 mimari karşılaştırması ve alçak/orta/yüksek + çeşitlilik taslakları ~/Documents/Codex/carsamba-revizyon051/ içinde; kod değişmedi; kullanıcının görsel yön seçimi (M3 öneri) ve Görsel atölye asset onayı bekleniyor.

## REVIZYON-052 (2026-10-02) — tüm parkurda çatı–platform görsel sistemi: TASARIM teslimi (kod/asset değişmedi)
- Kaynak: `REVIZYON_052_TASK.md` + Codex tasarım notu `PLATFORM_VISUAL_SYSTEM.md`. Kullanıcı R051'in üç yükseklik taslağını yetersiz buldu; bu tur parametrik kural + gerçek veriyle sınır kapsaması. R051 nihai çözüm olarak sunulmuyor.
- Karar önerisi: her platform aynı veriden (`x, topY, width, id, visualType`) üretilen **tek ön-plan modülü**: boyanmaz iniş taşı `[x,x+w]×[topY,topY+7]` → modülün kendi kiremit saçağı (genişlik = w) → oluk + konsol → gövde `max(30, 0.74·w)`, kâgir sıva + köşe taşı, 150 birimlik dikey tekrar, kadraj altına kesintisiz. Arka mahalle aynı resim, %16 hava perspektifiyle geride; modül ona bağlanmaz. Pencere yok (platform genişliği district'in tek penceresinden dar; ölçek bozuyordu, ilk denemede düzeltildi).
- Spring Ninja'dan alınan ilke: kapak gövdeden geniş/farklı malzeme (ölçülen oran 0.85), gövde kesintisiz, okunurluk renk farkından (RGB 38.8 → eşik). Estetik kopyalanmadı.
- Neden eski yöntem bozuluyor (1600 gerçek platform): tepe %65.1 district üstünde, %24.5 kiremit bandında, %10.4 saçak altında; %21.9 çatısız bölümde; oturmuş karelerin %86.4'ünde ekleme yeri ekranda — tek boyalı hatta organik bağlanma geometrik olarak mümkün değil.
- A/B: R051-M3 hibrit tek karede mahalleye daha ait görünüyor ama platformların %45'i özel mod (korkuluk asset'i, çatı katı, cumba) istiyor → öneri tek kurallı modül. Bedel: görünen cephe detayının %12–24'ünü örtüyor (eski %0–8) — açık risk, kullanıcı kararı.
- 20 durum (ilk platform A/B, erken/geç, topY ±320/0, genişlik 38/96, 3× çıkış/iniş, yakın/uzak boşluk, 2–4 görünen, çatısız bölüm, karo dikişi, saçak altı, kısmi kenar, baca): kopuksuz gövde ESKİ 2/20 → YENİ 20/20; iniş yüzeyi her ikisinde 20/20; cephe örtme yeni en çok %24.4 (eşik 25; genel kural 0.78→0.74 ile düzeltildi, id yaması yok).
- Görsel atölye için modül listesi ve tekrar/uzatma kuralları: `~/Documents/Codex/carsamba-revizyon052/out/4-modul-asset-sartnamesi.png` ve rapor §4.
- Kanıt: `~/Documents/Codex/carsamba-revizyon052/` (`REVIZYON_052_RAPOR.md`, `out/0…7-*.png`, `out/cases.json`). Önizlemeler statik oturmuş kare; iPhone/Android görülmedi, uçuş/Game Over/Play Again render edilmedi.
- Bekleyen karar: kullanıcı görsel yönü seçmeli (öneri: tek kurallı ön-plan modülü; cephe örtme ödünleşimi kabul mü?). Kod entegrasyonu ancak bundan sonra.
TESLIM_HAZIR: REVIZYON-052 TASARIM — parametrik ön-plan modül kuralı, 20 durumlu gerçek-veri panosu, 2 seed + geç oyun tam ekran, etiketli sınır durumları, A/B (M3 vs öneri), modül/asset şartnamesi ~/Documents/Codex/carsamba-revizyon052/ içinde; kod/asset değişmedi; kullanıcının görsel yön seçimi bekleniyor.

## REVIZYON-053 TASARIM (2026-10-02) — çatı ile platform gerçekten tek yapı: iki sahne mimarisi (kod/asset değişmedi)
- Kaynak: `REVIZYON_053_TASK.md`. Kullanıcı R052'yi görsel olarak kabul etmedi (dar kuleler evlerin ÖNÜNDE ayrı duruyor). R052'nin 20/20 maskesi bu hatayı geçer saymaz.
- Aynı gerçek veriyle (R052'nin 20 durumu + seed A/B + geç oyun S2) iki yön karşılaştırıldı:
  - **D1 — parkurdan üretilen ön-plan mahalle (ÖNERİLEN):** her platform bir binanın teras çatısı. İniş taşı tam `x/topY/width`; altında oynanamaz ön kiremit eğimi (trapez), oluk ve cephe. Cephe genişliği komşu boşluklardan (en az 44 birim sokak kalır). Kat modülleri eski district bitmap'inden taşındı (kepenk, kemerli pencere, balkon, çamaşır, boru). Eski resim orta-plana itildi (0.45 ölçek, pus, parallax); aynı derinlikte rakip çatı çizgisi yok.
  - **D2 — parkura uyarlanan bitmap segmentleri (BAŞARISIZ):** dar platformda ev eziliyor; yüksekte ayna-tekrar bariz; eşit ölçekte ev karakterden küçük kalıyor. Yalnız geniş platformda kabul edilebilir. Görev ölçütüne göre başarısız sayıldı, D1'e dönüldü.
- Görsel değerlendirme (maskeye dayanmadan): 1x telefon ekranında D1'de karakter bir evin teras çatısında duruyor; teras, kiremit ve cephe aynı binaya ait okunuyor. R052'deki "önde direk" hissi yok. Su, silüet ve vapurlar daha çok görünüyor.
- Taşınan / kaybolan ayrıntılar: kepenkli/kemerli pencere, balkon, çamaşır, oluk ve boru taşındı. Sarmaşık ve özgün kompozisyon (ortadaki balkonlu cumba, uzun ip) ön planda kayboldu; yalnız orta-planda küçük hâlde duruyor.
- Açık konular:
  - modüller ham kırpma (hale, tekrar);
  - alçak kamerada orta-plan ayna-tekrarı kalabalık;
  - sokak ≈27 px, hedef seçilebilirliği cihazda görülmeli;
  - uçuş kamerası, Game Over/Play Again ve iPhone/Android doğrulanmadı;
  - kullanıcı henüz görselleri incelemedi.
- Gerekli iş (D1 seçilirse): Görsel atölyeden modüler set (kiremit eğim köşe/orta, oluk, en az 8 cephe kat modülü, boru, baca) ve ayna-tekrarsız orta-plan mahalle şeridi; sonra render entegrasyonu.
- Kanıt: `~/Documents/Codex/carsamba-revizyon053/REVIZYON_053_RAPOR.md` ve `out/` (`1a/1b` panolar, `2a/2b/2c` 1x tam ekran, `3` GIF + film şeridi, `4` sınır durumları, `5` ayrıntı A/B, `cases053.json`).
TASARIM_ACIK: REVIZYON-053 TASARIM — D1 (parkurdan üretilen ön-plan bina, teras çatı = iniş yüzeyi) önizlemede "tek bina" okumasına ulaştı; D2 (bitmap segmentleri) başarısız. Kullanıcının görsel incelemesi ve Görsel atölye modüler seti bekleniyor; kod/asset değişmedi, commit/push yok.

## REVIZYON-054 (2026-10-02) — ev ve oynanabilir kolon aynı mimari malzemeden (KOD UYGULANDI)
- Kaynak: `REVIZYON_054_TASK.md`. Kullanıcı: "aynı evdeki desenler neyse kolonlarda da o olmalı." R052/R053 reddedildi; bu tur kod revizyonu yetkilendirildi.
- Karar: her platform, district resminin KENDİ pikselleri ve KENDİ ölçeğiyle (1 kaynak px = 1.9 dünya birimi, gerilme yok) kurulan bir ev:
  - **Çatı:** district'in ana çatı kiremidi, tek parça ve kesintisiz; district'in kendi kalça eğimiyle (47/40) iki yandan kesilmiş trapez. Mahya = mevcut iniş kapağı (tam `p.x/p.topY/p.width`).
  - **Oluk:** district oluğu.
  - **Cephe:** district sıvasının ölçülen tonu/lekesiyle üretilmiş sıva + district'ten alınan gerçek kat dilimleri (kapalı kepenk + kırmızı örtü, taş kemerli pencere, açık kepenk + denizlik, balkon). Dilimlerdeki sıva pikselleri ortak sıvayla değiştirildi (dikdörtgen hale yok); ip izi temizlendi.
  - **Genişlik:** kalça payı komşu boşluklardan (en az 30 birim sokak); dikey kat fazı id hash'inden; cephe ekran altına iner.
  - **Arka sıra:** sabit district aynı malzeme, %90 ölçek, X parallax 0.85, %22 pus — aynı derinlikte ikinci çatı çizgisi yok; pencere/balkon/çamaşır/deniz/silüet korunuyor.
- Kaldırılan: R044–R049 `PlatformSupportView` (bej şaft, korniş/flüt, kiremit kümesi) ve `silh*` yardımcıları, `DISTRICT_ROOT_Y`, `ROOF_PLANT_DEPTH`.
- Görsel değerlendirme (kendi incelemem, maskeye dayanmadan): canlı oyunda ve 20 durumluk panoda çatı–kolon–cephe arka evlerle aynı kiremit, sıva, pencere ve ölçekte; R052'nin "önde direk" ve R053'ün "farklı malzemeli bina" okuması yok.
- Açık konular:
  - kırmızı örtülü kat sık tekrar ediyor (4 kat tipi);
  - çok yüksek platformda ev dar uzun apartman gibi okunuyor;
  - `chimney` tipinin ayrı görseli yok (eskisi gibi);
  - iPhone'da görülmedi.
- Değişen dosyalar: `app/index.tsx`; yeni `assets/environment/district/house/house-{roof-tiles,gutter,facade-column}.png`.
- Geri dönüş: `~/Documents/Codex/carsamba-revizyon054/yedek/app/index.tsx` geri kopyala, `assets/environment/district/house/` klasörünü kaldır.
- Kanıt: `~/Documents/Codex/carsamba-revizyon054/out/` (`live2/` canlı oyun A/B, `1a/1b` panolar, `2a/2b/2c` 1x tam ekran, `cases054.json`).
TESLIM_HAZIR: REVIZYON-054 — oynanabilir platformlar artık district evinin kendi kiremit/kalça/oluk/sıva/pencere malzemesiyle aynı ölçekte kurulan evler; arka mahalle aynı malzemeyle bir sıra geride; fizik/kamera/parkur kodu bayt bayt aynı; canlı web oyunu ve 5× Play Again doğrulandı. iPhone görsel kabulü kullanıcı kaydıyla bekleniyor; commit/push yok.

## POPUP-001 PLAN (2026-10-02) — Silgi Kaçışı ilk oynanabilir prova (uygulamadan önce)
- Kaynak: `POPUP_WORLD_FIRST_PLAYABLE_TASK.md`; yön 05 Silgi Kaçışı + 04 fiziksel pop-up evler. Konsept PNG'leri yalnız referans; oyuna konmayacak.
- Geri dönüş: `app/index.tsx` içinde tek geliştirici anahtarı `VISUAL_MODE: "popup" | "istanbul"`. "istanbul" R054 render ağacının aynısını çizer; R054 asset'leri silinmez. Ek yedek: `~/Documents/Codex/carsamba-popup001/yedek/` + mevcut snapshot (doğrulandı: arşivdeki `app/index.tsx` = tur başı dosya).
- Katmanlar (popup modu, hepsi pointerEvents none):
  1. Sayfa göğü: düz renk gradyan + yarım-ton nokta dokusu (tekrar eden küçük PNG), çizgi roman güneş/bulut PNG'leri yavaş parallax.
  2. Silgi hikâyesi: sol tarafta sayfanın silinip kurşun kalem eskizine döndüğü şerit + sallanan silgi ve kırıntılar — EKRAN-UZAYINDA ama dünya katmanının ARKASINDA; karakteri/platformu/boşluğu fiziksel olarak hiçbir boyutta örtemez. Sayaç/takip/ölüm yok.
  3. Arka sayfa çizimi: tepeler, servi, kırmızı çatılı küçük evler — tek tekrar eden karo, dünyaya Y-kilitli, X parallax.
  4. Ön plan pop-up ev (havuz slotu başına, hep monte): çatı = sol kalça + orta tekrar (tam `p.width`) + sağ kalça; karton duvar sütunu (pencere/kepenk/çiçeklik, dikey tekrar), sağ karton yan yüz, beyaz kesik kenar, kat izi, sayfaya düşen gölge, sayfa zeminine ayak/tab; sabit dünya `PAGE_FLOOR_Y`'de sayfa zemini.
  5. İniş kapağı (`PlatformView`), karakter, HUD, Game Over aynı.
- Asset'ler kodla üretilecek (PIL, çizgi roman: koyu kontur, düz renk, yarım-ton) ve `assets/popup/` altında ayrı katmanlar olarak durur; düşük çözünürlük, az yüzey.
- Dokunulmayacak: `src/game/*` (fizik, charge, landing, course, RNG, render-camera), kamera blokları, Play Again akışı.
- Test: TypeScript, worklet, iOS export, canlı web (sabit seed A/B: başlangıç, iniş dizisi, uzun sıçrayış, Game Over/Play Again), R054 ile aynı seed/viewport önce-sonra, src/game hash.

## POPUP-001 (2026-10-02) — Silgi Kaçışı ilk oynanabilir prova: TESLİM
- Uygulandı (plan yukarıda): `app/index.tsx` içinde geliştirici anahtarı `VISUAL_MODE` (şu an `"popup"`). `"istanbul"` yapılınca R054 render ağacı değişmeden çizilir; R054 asset'lerinin hiçbiri silinmedi. Anahtar bu turda iki yönde de canlı oyunda denendi.
- Sahne katmanları (popup):
  - çizgi roman gök, güneş ve bulut (yavaş parallax);
  - arka sayfa çizimi: tepeler, servi, küçük kırmızı çatılı evler (tekrar eden karo, dünyaya Y-kilitli, X parallax 0.5);
  - solda silinmiş sayfa şeridi (kurşun kalem eskiz + silgi kırıntıları) ve sallanan silgi. İkisi de dünya katmanının ARKASINDA, dokunmayı almıyor (pointerEvents none); karakteri, platformu veya boşluğu hiçbir cihazda örtemez. Sayaç, takip ve ölüm yok;
  - ön planda her platform bir karton pop-up ev: kendi kiremit çatısı (kalça | tam `p.width` | kalça), karton duvar (kepenk, çiçeklik, kemerli pencere), katlanmış sağ yan yüz, beyaz kesik kenar, sayfaya düşen gölge, kat izi, sayfa zeminine yapışık iki tab. İniş kenarı mevcut kapak (tam `p.x/topY/width`).
- Asset'ler kodla üretildi (`assets/popup/*.png`, 9 dosya, toplam ≈0.5 MB). Konsept PNG'leri oyuna konmadı.
- Değişmeyen: `src/` altındaki her dosya SHA-256 aynı. Ayrıca `app/index.tsx` içindeki parkur üretimi, `initWorld`, düşüş/Game Over, kamera, `worldStyle`, giriş ve `PlatformView` blokları yedekle metin olarak aynı. Aynı seed'de iki modda skorlar ve Game Over anları birebir aynı çıktı.
- Görsel değerlendirme:
  - çatı kenarı her karede seçiliyor; karton yan yüz, gölge ve tab'lar pop-up okumasını veriyor; karakter kimliği korunuyor;
  - zayıf yanlar: yüksek platformlar (topY −320) çok katlı dar karton kuleye dönüşüyor (fizik geometrisi sabit); renk dünyası konsept 05'ten sade; arka sayfa ve duvar varyasyonu az (tek duvar sütunu, tek tepe karosu).
- Kanıt: `~/Documents/Codex/carsamba-popup001/out/` — `1a/1b-once-sonra-seed*.png` (canlı, aynı seed R054/popup), `1c-popup-seed12345.png`, `popup/` ve `istanbul/` ham kareleri, `perf_playagain.json`.
- iPhone'da görülmedi.
TESLIM_HAZIR: POPUP-001 — Silgi Kaçışı pop-up ilk oynanabilir prova, `VISUAL_MODE` anahtarıyla R054'e anında dönüş; src/ değişmedi; canlı web + iOS export + 5× Play Again geçti; kullanıcının iPhone denemesi bekleniyor; commit/push yok.

## POPUP-002 (2026-10-03) — onaylı Pop-up arka planın oyuna uyarlanması
- Kapsam: yalnız Popup arka planı. Platform/çatı, fizik, kamera, parkur ve RNG değişmedi; `VISUAL_MODE` İstanbul anahtarı çalışıyor.
- Kaynak: onaylı `background-target.png` (850×1850).
- Denenen ve BIRAKILAN yol (A): gök ve manzara ayrı ayrı dikişsiz yatay karolara bölündü, ardından 4 karoluk "uzun şerit" yapıldı. Dikiş görünmüyordu ama:
  - köprü, kasaba ve yelkenli ~343 px ekran periyodunda yineleniyordu;
  - uzun şeritte de dağ silüeti ve orman dizisi 610 kaynak px'te tekrar ediyordu;
  - su ve kıyıda klon lekeleri, bazı evlerde silme izleri vardı.

  Kullanıcının iki QA notu da bu sonuçları doğruladı; A oyun asset'i olarak kabul edilmedi.
- Seçilen yol (B, kullanıcının önerisi):
  - onaylı resim TEK ekran-sabit mat olarak kullanılıyor: yatayda kaymaz ve döşenmez, ekran yüksekliğine oturur, yanlardan taşar;
  - kamerayla yalnız küçük, sınırlı bir dikey kayması var (en fazla 56 px);
  - resmin gömülü bulut ve kuşları temizlendi; hareket eden bulutlar aynı resimden kesilen 3 ayrı sprite, kuşlar mevcut `AmbientBirds`, güneş mevcut sprite;
  - sayfa zemini dünyaya bağlı ve kâğıt rengi (#f2d2a9); manzarayı önden örtüyor. Resmin kendi sayfa ve çiçek bandı kullanılmadı (tek sahiplik).
- Görsel değerlendirme: kalite onaylı resimle birebir; tekrar, klon izi veya çift kuş yok; aynı ekranda her bulut tek kopya. Ödünleşim: uzak manzara yatayda sabit kaldığı için derinlik hissi yalnız bulut ve kuş hareketinden geliyor.
- Açık risk: koyu HUD skor yazısı ("0 / BEST") koyu mavi gökte zor okunuyor. HUD bu turun kapsamı dışında; ayrı karar gerekiyor (açık renk veya gölgeli skor).
- Kanıt: `~/Documents/Codex/carsamba-popup002/out/`
  - `1-once-sonra-canli.png`;
  - `live2/` (canlı kareler);
  - `motion/popup2-A-vs-B-karsilastirma.png`, `motion/popup2-A-vs-B-hareket.gif`;
  - `motion/popup2-ardisik-12-ekran.png` (A'nın tekrar kanıtı).
- Değişen dosyalar: `app/index.tsx`; yeni `assets/popup/popup2-backdrop-full.jpg`, `popup2-cloud-{a,b,c}.png`. Eski `popup-back-hills.png` ve `popup-cloud-1.png` dosyada duruyor, artık kullanılmıyor.
- Geri dönüş: `~/Documents/Codex/carsamba-popup002/yedek/index.tsx`; İstanbul için `VISUAL_MODE = "istanbul"`.
TESLIM_HAZIR: POPUP-002 — onaylı Pop-up arka plan ekran-sabit tek mat + ayrı hareketli bulut/kuş + dünyaya bağlı sayfa zemini olarak entegre edildi; döşeme/tekrar yolu kalite gerekçesiyle bırakıldı; src/ ve oyun blokları değişmedi; iPhone'da görülmedi; HUD okunurluğu açık risk; commit/push yok.

### POPUP-002 kabul düzeltmesi (2026-10-03) — HUD/ipucu okunurluğu (yalnız Popup dalı)
- Sorun: yeni koyu mavi gökte koyu skor (#204653), `BEST` ve `Hold to charge` ipucu okunmuyordu; skor için ölçülen kontrast 2.0:1. Bu, yeni arka planın doğrudan regresyonuydu.
- Düzeltme (`app/index.tsx`, yalnız `POPUP` iken uygulanan ek stiller):
  - skor ve `BEST`: beyaz metin + sıkı koyu gölge; boyut ve konum aynı;
  - ipucu: beyaz metin, küçük yarı saydam koyu zemin üzerinde.
- İstanbul modu aynı stilleri kullanmaya devam ediyor; dünya, fizik, kamera, parkur ve platformlar değişmedi.
- Ölçülen kontrast: skor/BEST 5.0:1 (WCAG AA), ipucu 11.3:1.
- Kanıt: `~/Documents/Codex/carsamba-popup002/out/2-hud-once-sonra.png` (başlangıç / uçuş / Play Again, önce-sonra) ve `out/live3-hud/`.
TESLIM_HAZIR: POPUP-002 (HUD düzeltmesi) — Popup HUD ve ipucu koyu gökte okunur; tsc/iOS export geçti; iPhone kontrolü bekleniyor; commit/push yok.

## ISTANBUL-GERIDONUS-001 (2026-10-05) — kullanıcı kararı: İstanbul (R054) görünümü yeniden etkin
- Karar: son Pop-up oyun içi görünümü, onaylanan pop-up konseptinin kitaptan/sayfadan yükselen bütüncül dünyasını karşılamadı. Kaydedilmiş İstanbul (R054) görünümü yeniden açıldı.
- Değişiklik: yalnız `app/index.tsx` satır 157 → `const VISUAL_MODE = "istanbul" as "popup" | "istanbul";`. `as` yazımı, TypeScript'in sabit karşılaştırmayı daraltıp hata vermesini önlüyor; davranışa etkisi yok.
- Pop-up denemesi KORUNDU:
  - kod: `PopupHouseView`, popup katmanları, HUD stilleri;
  - asset'ler: `assets/popup/`;
  - belgeler: POPUP-001/002 kayıtları;
  - yedekler: `~/Documents/Codex/carsamba-popup00{1,2}/`, `~/Documents/Codex/carsamba-istanbul-geridonus-001/yedek/index-popup-active.tsx`.
  - Hiçbir şey silinmedi.
- Pop-up'ı yeniden açmak için aynı satırı `"popup" as "popup" | "istanbul"` yapmak yeterli.
- Fizik, kamera, parkur, karakter ve puanlama değişmedi.
- Kanıt: `~/Documents/Codex/carsamba-istanbul-geridonus-001/out/istanbul-geridonus-canli.png` (başlangıç, uçuş, Game Over, Play Again).
TESLIM_HAZIR: ISTANBUL-GERIDONUS-001 — İstanbul R054 görünümü tek satırlık anahtarla etkin; Pop-up korunuyor; tsc/iOS export/canlı web/Play Again geçti; commit/push yok.

## REVIZYON-055 (2026-10-05) — İstanbul: kamera önden bakış, düşüş kapsamı, katman birliği
- Kaynak: `REVIZYON-055-BRIEF.md` + iPhone kaydı `ScreenRecording_10-05-2026 13-56-18_1.MP4` (42,7 s, 59,8 fps). Kareler: `~/Documents/Codex/carsamba-revizyon055/video/w1..w5`.
- DOĞRULANAN BULGULAR (video + kod + ölçüm):
  1. 15,95–16,65 s uzun atlayışta iniş evi ~1 s boyunca kadrajda yok; 17,0 s'de sağ kenardan giriyor, 17,35 s'de iniş. Kodda render kamerası X ve Y'de yalnız "duran platformdan sonraki İLK platform"u hedefliyordu.
  2. Gerçek parkur fizik simülasyonu (8 seed × 120 kalkış × 5 şarj): sabit basışlı atlayışların %23,1'i ilk platformu aşıp daha ileriye iniyor. Kalkıştan iniş evinin sonuna kadarki mesafe tipik olarak 651 dünya birimi, ekran ise 629.
  3. 33,1–34,9 s: kalkış evi soldan çıkarken sağda yalnız alt şeritte çatılar kalıyor; karakter düşüp Game Over oluyor. Ev görünümleri havuzda her zaman monte; ölçümle komşu platformlar arası en büyük düşüş 203 dünya birimi, ekranın görünen alt payı 449. Yani ilerideki evler ekran dışında değil; kadrajın en altında, aynı malzemeli arka çatı bandına karışıyorlar.
  4. Play Again ve başlangıç doğru çalışıyor; yükleme veya unmount hatası kanıtı yok.
- HİPOTEZ (doğrulanmadı): videodaki evlerin alt %5–10'a inmesi, ardışık hızlı atlayışlarda Y kamerası henüz oturmadan yeni atlayış başlamasından kaynaklanıyor olabilir. Simülasyon her atlayışı oturmuş kadrajdan başlattığı için bu durumu üretmedi.
- UYGULANAN (yalnız `app/index.tsx`, yalnız render kamerası ve arka bant):
  1. **Kamera:** kalkışta, fiziğin kendi `advanceFlight` + `findFootLanding` adımları salt-okunur tekrarlanarak gerçek iniş evi bulunuyor (`predictLandingTarget`); ıskalamada yörüngenin en yakın geçtiği ev seçiliyor.
     - X koridoru bu evi R046 hız önden bakışıyla birlikte hedefliyor;
     - hızlı uçuş takibi, hedefin kadraj dışında kalan payına göre kesintisiz devreye giriyor;
     - Y uçuş hedefi aynı evin yüksekliği.
     - Hedef kalkışta sabitleniyor (uçuş ortasında değişip sıçrama yapmıyor); ileri-monoton kelepçe ve iniş/Game Over kameraları aynı.
  2. **Görsel birlik (tek kontrollü aday):** arka İstanbul çatı bandı ölçek 0,90 → 0,78, X parallax 0,85 → 0,80, pus %22 → %30. Aynı malzeme iki derinlikte artık farklı pencere boyunda okunuyor ("bir sokak geride"). Oynanabilir evler değişmedi.
- Değişmeyen: jump/charge/landing/score, procedural course/RNG, fizik kamerası (camX/camY), karakter. `VISUAL_MODE` anahtarı ve Pop-up yolu korunuyor.
- Kanıt (`~/Documents/Codex/carsamba-revizyon055/`):
  - `out/1-once-sonra-pano.png` (normal, uzun, ıskalama/düşüş, Game Over → Play Again; canlı web 390×844);
  - `out/3-arka-bant-once-sonra.png`;
  - `out/cmp*_*.png` (uçuş boyunca 5 kare + oturma);
  - `sim/*.json`;
  - `out/perf_playagain.json`.
- Sonuç ve açık konular:
  - uzun atlayışta hedef artık daha erken görünüyor (simülasyon: iniş öncesi tipik 0,58 → 0,72 s, en kötü %10'luk dilim 0,45 → 0,63 s);
  - canlı tam şarj örneklerinde fark küçük, çünkü R046 ileri bakışı zaten vardı; asıl kazanç orta-yüksek şarjda;
  - görsel birlik ölçülü bir iyileşme; "tek şehir" kabulü kullanıcı gözüne bağlı;
  - iPhone'da görülmedi.
- Geri dönüş: `~/Documents/Codex/carsamba-revizyon055/yedek/index.tsx` geri kopyalanır (R054 İstanbul hâli).
TESLIM_HAZIR: REVIZYON-055 — gerçek iniş tahminine dayalı render-kamera önden bakışı + arka bant derinlik adayı; fizik/parkur/puan değişmedi; tsc/worklet/iOS export/canlı web/5× Play Again geçti; iPhone kabulü bekliyor; commit/push yok.

## REVIZYON-056 (2026-10-06) — kamera hız nabzı + arka çatı bandı A/B
- Kaynak: `REVIZYON-056-BRIEF.md` + iPhone kaydı `ScreenRecording_10-06-2026 13-42-11_1.MP4` (53,6 s, 54,1 fps).
- DOĞRULANAN:
  1. Video (alt bölge faz-korelasyonu, 0,1 s pencereler): tek uçuş içinde yatay ekran hızı inip yeniden artıyor. 13,2–14,4 s: −320 → −362 → −274 → −328 → −219 … −149 → −236 → −285 pt/s.
  2. Gerçek kod simülasyonu (8 seed, şarj 0,75/0,9/1,0; ilk platformu aşan 1132 iniş): R055 X kamerası inişlerin **%68,2**'sinde uçuş içinde yeniden hızlanıyor. Neden: kare kare değişen koridor ve kadraj dışı payına bağlı hızlı takip harmanı. Hedef sınırları ve takip limitleri uçuş içinde sürekli değiştiği için kamera yavaşlayıp tekrar hızlanıyor.
- UYGULANAN:
  - **Kamera:** kalkışta tek bir yatay hareket planlanıyor. Başlangıç mevcut render hedefi, bitiş iniş evinde durunca kameranın isteyeceği kadraj; hareket beşinci dereceden yumuşak eğriyle (iki uçta hız ve ivme sıfır) tahmin edilen uçuş süresinin %62'sinde tamamlanıyor. Tek sınır: oyuncu ekranın sol %12'sinden dışarı itilmiyor. Uçuş sırasında ikinci bir yumuşatma filtresi yok.
  - Y kamerası, fizik kamerası ve parkur/zıplama/iniş/puan değişmedi.
- Kamera ölçümü (simülasyon, önce → sonra):

  | Ölçüt | R055 | R056 |
  |---|---|---|
  | Uçuşta yeniden hızlanma | %68,2 | %0 |
  | İniş sonrası dahil yeniden hızlanma | %68,2 | %0 |
  | Hedef görünürlüğü p10 | 0,617 s | 0,650 s |
  | Hedef görünürlüğü p50 | 0,717 s | 0,733 s |
  | Oyuncu en sol konumu | 0,179 | 0,179 |

  Normal şarjda (0,25–0,5) her iki sürümde de yeniden hızlanma %0 ve görünürlük aynı.
- **Arka çatı bandı A/B** (aynı seed/basış, canlı web 390×844):
  - Kapalıyken oynanabilir evler denize ve uzak İstanbul'a karşı belirgin.
  - Ancak kamera alçaldığında uzak resmin alt kenarı bitiyor ve evlerin altında düz mavi boşluk kalıyordu (kanıt: `out/off_low/`).
  - Çözüm: uzak resmin kendi boyalı çatı şeridi aşağıya aynalanıp pus ve bulanıklıkla düşük kontrastlı silüete çevrildi (`assets/environment/bosphorus-low-silhouette.jpg`). Oynanabilir cephe yeniden kullanılmadı.
  - Silüetle boşluk kalmadı (`out/off_sil/`), bu yüzden **band kapalı aday etkinleştirildi**: `SHOW_BACK_DISTRICT = false`.
- Değişen dosyalar: `app/index.tsx`; yeni `assets/environment/bosphorus-low-silhouette.jpg`.
- Geri dönüş:
  - R055 band görünümü: `SHOW_BACK_DISTRICT = true` (tek satır);
  - tüm tur: `~/Documents/Codex/carsamba-revizyon056/yedek/index.tsx` geri kopyalanır.
  - Pop-up anahtarı korunuyor.
- Açık: tepe yatay kamera hızı biraz daha yüksek (örnek tam şarjda 557'ye karşı 480 pt/s), ama tek tepe. Silüetin aynalı alt kısmı yansıma gibi okunabilir. Fotoğrafik deniz ile çizilmiş evlerin dil farkı bu turun kapsamı dışında. iPhone'da görülmedi.
- Kanıt (`~/Documents/Codex/carsamba-revizyon056/out/`):
  - `1-ab-arka-bant.png`;
  - `2-kamera-hiz-profili.png`;
  - `3-kamera-canli-once-sonra.png`;
  - `off_low/` ve `off_sil/` (silüetten önce/sonra);
  - `perf_playagain.json`;
  - ayrıca `../sim/xcam_profile*.{cjs,json,txt}`, `../video/flow.json`.
TESLIM_HAZIR: REVIZYON-056 — kalkışta planlanan tek yatay kamera hareketi uçuş içi yeniden hızlanmayı %68,2 → %0 indirdi (R055 erken hedef görünürlüğü korundu); arka çatı bandı kapalı + düşük kontrastlı uzak silüet aday olarak etkin; tsc/worklet/iOS export/canlı web/5× Play Again geçti; iPhone kabulü açık; commit/push yok.

## REVIZYON-057 (2026-10-06) — kamera geçişi: iniş sonrası sert durmanın giderilmesi
- Kaynak: `REVIZYON-057-BRIEF.md` + iPhone kaydı `ScreenRecording_10-06-2026 14-56-30_1.MP4` (88,9 s, 59,9 fps). Kullanıcı: "kamera geçişleri çok sert". R056 cihazda başarılı sayılmadı.
- Video ölçümü: oynanabilir ev bölgesinde (y 1500–2750) Lucas-Kanade köşe izleme; en büyük yer değiştiren yarı = oynanabilir evler (uzak katman ~0,06 kayıyor). Zamanlar 0,33 s'lik montajdan (±0,17 s).

  | Geçiş | Kalkış | Tepe | İniş / Game Over | İzleme |
  |---|---|---|---|---|
  | Normal | ≈30,6 s | — | ≈31,5 s | X hızı ≤47 pt/s, sorun yok; güvenilir |
  | Tam basış | ≈24,8 s | ≈25,3 s | ≈25,85 s | −45, −205, −399, −343, −294, **−90**, −25 pt/s; uçuş içinde sert yavaşlama; MAD p90 49 |
  | Uzun | ≈33,9 s | — | ≈35,0 s | −359 … −236 → **−69**; MAD p90 95 (bu pencere daha az güvenilir) |
  | Ölüm | ≈21,5 s | — | Game Over 23,0 s | 492 tepe, yumuşak sönüm; MAD p90 7 |

- Kök neden (gerçek kod simülasyonu: R055/R056 aynı seed/basış; 60, 30, 120 fps; 50/100/150 ms takılma): başarılı inişlerde en sert frenin (> 2000 pt/s²) 31 örneğinin
  - 24'ü inişten ~0,2 s sonra takipçinin hızı tek karede sıfırlaması (`stepRenderAxis` hedefi geçmeme kuralı),
  - 7'si iniş karesinde hız sınırı basamağı (örn. 305 → 248 pt/s).
  - İkisinin ortak nedeni: inişte takipçinin uçuş sınırlarından (hız 900, ivme 3400) duruş sınırlarına (400 / 1100) tek karede geçmesi.
- TEK DÜZELTME (`app/index.tsx`): planlı bir uçuş indikten sonra X takipçisinin hız/ivme/yumuşatma sınırları duruş değerlerine 0,5 s'de sürekli devrediliyor (`CAM_HANDOFF_S`). Hedef, önden bakış, plan, Y kamerası, fizik ve parkur aynı.
- Sonuç:
  - Simülasyonda (başarılı inişler): sert durma 60 / 30 / 120 fps'te %5 / 8,5 / 4,6 → %0. Durma freninin p95'i 3648 / 2206 / 6572 → 1260 / 1254 / 1262 pt/s². 150 ms takılmada ve inişe yakın 100 ms takılmada da sert durma %0.
  - Hedef görünürlüğü (p10 / p50 0,65 / 0,77 s), oyuncu güvenliği ve yeniden hızlanma (%0) R056 ile aynı.
  - Canlı web (aynı seed/basış, ekran akışı + ev izleme): R056'da 1000 ms basışta inişte ~70 → 0 pt/s tek adımda duruş; R057'de 0'a yumuşak sönüm (`out/1-canli-kamera-hiz-once-sonra.png`).
- Açık / çözülmeyen:
  - Uçuş ortasındaki "hızlı tepe → yavaşlama" şekli (R056 planı: 0,45 s'de ~530 pt/s, sonra ~350 pt/s sınır düzlüğü) değişmedi. Videoda 25,3 s'deki sert yavaşlama kısmen bundan kaynaklanıyor olabilir. Planı inişe kadar uzatmak denendi; ek fayda ölçülmedi, görünürlük düştü, uygulanmadı.
  - Ölüm geçişindeki ikinci hareket (simülasyonda ölümlerin ~%15'i) bu turda değiştirilmedi.
  - Gerçek iPhone hissi doğrulanmadı.
- Geri dönüş: `~/Documents/Codex/carsamba-revizyon057/yedek/index.tsx` geri kopyalanır (R056 hâli). Arka bant/silüet ve Pop-up anahtarları değişmedi.
TESLIM_HAZIR: REVIZYON-057 — inişte kamera takip sınırlarının sürekli devri ile iniş sonrası sert durma giderildi (simülasyonda sert durma %0, fren p95 ≈ 3× düştü; canlı web grafiğinde doğrulandı); hedef görünürlüğü ve oyuncu güvenliği korundu; uçuş içi tepe-yavaşlama şekli açık risk; iPhone kabulü bekliyor; commit/push yok.

## REVIZYON-058 — Spring Ninja yatay kamera ve uzak görüş (2026-10-08)
TESLIM_HAZIR — gerçek iPhone kabul testi bekleniyor. Spring Ninja 10-07 12-18-45 kaydının 26–50s bölümünde 0.5s aralıkla seçilen 47 oyun karesinde karakter merkezi aynı x=422px/1320px (%32.0) ölçüldü; 10-08 13-10-35 Carsamba kaydında uzun atlayışta karakter sağa kayıp kamera sonra yetişiyor. Render X artık her canlı karede karakteri %32 çıpasında tutuyor; tahmini iniş/şarj hızına bağlı X planı ve iniş sonrası handoff kaldırıldı. Görüş zoom'u 0.62→0.40: mevcut karakterin ekran yüksekliği hesabı %11→~%7.1; çatılar da aynı dünya ölçeğinde küçülür. Y render kamerası ve jump/charge/collision/score/RNG/course geometrisi değişmedi. iOS export ve worklet regresyonu PASS, git diff --check PASS; tsc yalnız önceden mevcut src/theme.ts 116/126 tip hatalarını bildiriyor. Önceki app/index.tsx ve config.ts kopyaları shared/backups/camera-spring-2026-10-08 altında. Commit/push yok. iPhone kabulü: kısa ve tam basışlarda karakterin x~%32'de kalmasını, ileriye görüşü, çatının okunurluğunu ve arka plan boşluğu olmamasını kontrol et.
## REVIZYON-059 (2026-10-08) — iki oyun kamera karşılaştırması / sabit dikey düzlem
Kaynak: `ScreenRecording_10-08-2026 15-32-18_1.MP4` (0–~90 sn Carsamba, ~97–162 sn Spring Ninja). Karşılaştırma görseli: `~/Documents/Codex/2026-09-09/referenced-chatgpt-conversation-this-is-an/shared/camera-r059-comparison.jpg`.

- R058'in yatay kadrajı videoda yön olarak doğru: oyuncu yaklaşık ekranın sol üçte birinde kalıyor. Yine de Spring Ninja'nın dinamik/ölçek eşdeğerliği tek kayıtla tam kanıtlanmış değil.
- Açık hata: Carsamba'nın uzak arka planındaki köşeler 14–21,5 sn örneklerinde 0,2 sn başına yaklaşık 5–26 native px dikey kayıyor; Spring Ninja'nın 110–117,5 sn'deki aynı tür sahne referansları çoğu oyuniçi örnekte ~0 px. Spring'in sahne geçişi/overlay kareleri ölçümden ayrı tutulmalı. Bu, R058'de korunmuş render-Y takipçisinin sonucuydu.
- Tek kod düzeltmesi: `app/index.tsx` içindeki görünen `camYR` her hayatın başında/yeniden başlatmada ayarlanıyor ve hayat boyunca sabit kalıyor. Önceki render-Y hedef/iniş tahmin yolu ile artık kullanılmayan iç Y takipçisi kaldırıldı. Dünya fiziği, atlayış, çarpışma, şarj, skor, kamera X, platform üretimi ve RNG korunuyor. Iskalama sonrası Game Over eşiği şimdi sabit **görünür** Y kadrajının altına göre çalışıyor; ölümün ekranda tutarlı anda görünmesi için bu bilinçli zamanlama farkı var.
- Kadraj güvenlik hesabı (440×956 logical örneği; zoom 0,40): izin verilen en yüksek/alçak kule tepelerinde ayak ekran yüksekliği sırasıyla %53,6 / %80,4; maksimum dikey fırlatma apeksinde en yüksek kule üzerindeki ayak %29,4. Bu, yalnız analitik sınır kontrolüdür; gerçek iPhone kabulü değildir.
- Testler: iOS `expo export` PASS (1588 modül), worklet sırası regresyonu PASS, `git diff --check` PASS. `tsc --noEmit` yalnız önceden bilinen `src/theme.ts:116,126` hatalarını veriyor. Önceki `index.tsx`/`config.ts` kopyaları `shared/backups/camera-fixed-y-2026-10-08/` altında.
- Açık: iPhone'da tam şarj, yüksek/alçak kule, ölüm ve Play Again görüntüsü kontrol edilmeli. Çatı/kolonun resim dili ve arka plan uyumu bu kamera düzeltmesiyle çözülmüyor. Commit/push yapılmadı.

## REVIZYON-060 (2026-10-12) — iPhone takılmaları: teşhis ve dar düzeltme
- Kaynak: `ScreenRecording_10-12-2026 11-24-50_1.MP4` (95,7 s, 4780 kare, değişken kare hızı). Zoom 0,40, sabit render-Y, %32 yatay çıpa ve atlama hissi korunuyor. Çatı/kolon sanatına dokunulmadı.
- Video ölçümü (kare PTS + boşluk boyunca dünya kayması):
  - 59 boşluk > 100 ms.
  - Durağan anlardaki boşluklar (11–13 s, 51,99 s, 85 s, 92 s …) değişken kare hızlı kaydın normal davranışı: ekran değişmediği için kaydedici kare yazmıyor. Bunlar takılma değil.
  - Hareketli boşluklarda (29,70 / 72,51 / 65,49 / 45,51 / 79,76 s; 150–317 ms) dünya yalnız ~12 px kaymış. Komşu hızla (~740 px/s) bu tam bir 60 fps karesi (17 ms) eder. Kaydedici kare atsaydı ~110–230 px kayma olurdu. Yani bu anlarda **görüntü gerçekten donmuş**. 36,15 ve 26,25 s'de kayma 0.
  - Hepsi uzun atlayışların alçalma bölümünde; iniş veya skor anında değil.
- Kök neden (kod + simülasyon + web vekil ölçümü; iPhone profili DEĞİL):
  - Havuz görünümleri platformu dizi indeksiyle okuyordu (`platforms.value[index]`). Arkada kalan platform listeden atılınca (`slice`) tüm indeksler kayıyor ve ortalama 4,74, temizlikte 8–9 slotun tamamı başka platforma geçiyordu. Her slot ~15 görünümün yerleşim özelliklerini (width/height/left/top) aynı karede değiştiriyordu.
  - Zoom 0,40 + %32 çıpada kalkış platformu, oyuncu ~572 dünya birimi ötesine geçince temizleniyor; bu da uzun atlayış alçalmasıyla birebir örtüşüyor.
  - Web'de ≥ 100 stil değişikliği olan karelerin %28–50'si > 33 ms, genel oran %0,9.
  - Ayrı değerlendirilenler:
    - kamera/arka plan yalnız transform güncelliyor;
    - asset çözümleme ön yüklemede ve havuzdaki Image'lar hep monte;
    - `dt` sınırı (1/30) donmayı üretmiyor, yalnız sonrasında dünyanın tek kare ilerlemesine yol açıyor;
    - iniş setState'i zamanlamayla uyuşmuyor.
- DÜZELTME (`app/index.tsx`, yalnız render): havuz slotu = `platform.id % POOL` (`slotPlatform`); ev komşuları kimlikle (`platformById`). Temizlik hiçbir slotu değiştirmiyor, yeni platform tek slot değiştiriyor. Liste en fazla 10 platform (simülasyon, havuz 14), çakışma yok.
- Önce → sonra (canlı Expo web, aynı seed/basış; web iPhone değildir):

  | Ölçüt | Seed A | Seed 31337 |
  |---|---|---|
  | Kare başına stil değişikliği p99 | 65 → 26 | 59 → 26 |
  | Uçuş içi ≥ 100 değişiklikli kare | 3 → 0 | 2 → 0 |
  | > 33 ms kare | 11 → 10 | 12 → 7 |
  | > 100 ms kare | 0 → 0 | 0 → 0 |
  | Kare süresi p50 / p95 | 16,7 / 16,8 ms | 16,7 / 16,8 ms |

  Kalan ≥ 100 değişiklikli kareler yalnız Game Over / Play Again sıfırlaması. Aynı seed'de önce/sonra ekran görüntüleri aynı; farklar ekran görüntüsü zamanlaması kaynaklı.
- Testler: `tsc` 0 hata, worklet PASS (`slotPlatform`/`platformById` worklet), iOS export PASS, `git diff --check` temiz, 5× Play Again 5/5, `DEBUG_MODE=false`, telemetri eklenmedi. Jump/charge/collision/score/procedural/RNG ve `src/` değişmedi.
- Geri dönüş: `~/Documents/Codex/carsamba-revizyon060/yedek/app/index.tsx` geri kopyalanır.
- Kalan risk:
  - **Gerçek iPhone'da doğrulanmadı;** kök neden iPhone UI-thread profili ile kanıtlanmadı.
  - Popup modunda ev çizim sırası (z) id sarmasında değişebilir; İstanbul'da evler arası sokak boşluğu olduğu için görünmez.
TESLIM_HAZIR: REVIZYON-060 — uçuş ortası görüntü donmaları (video: 150–317 ms, dünya yalnız 1 kare ilerliyor) platform temizliğinde tüm havuz slotlarının yeniden yerleşimine bağlandı; kimliğe göre slot eşlemesiyle temizlikte slot değişimi sıfırlandı; web vekil ölçümünde uçuş içi güncelleme patlamaları 0; iPhone doğrulaması bekliyor; commit/push yok.

## REVIZYON-061 (2026-10-12) — kısa/yarım basışta takılma ve "kule kaybolma"
- Kaynak: `ScreenRecording_10-12-2026 12-20-18_1.MP4` (75,89 s, 4549 kare). Kare aralığı tamamen düzenli: p50 = p95 = 16,67 ms, > 33 ms boşluk 0. R060'taki 150–317 ms donmaların aynısı bu kayıtta yok.
- Ölçülen (video, kare kare):
  1. **Kule kaybolması bulunamadı.** Her karede ön plan ev çatı profili, kamera kaymasıyla hizalanıp karşılaştırıldı. 0,5–75,8 s'de ≥ 14 sütunluk çatı sıçramalarının hepsi Game Over kartı veya Play Again sıfırlaması (7,7 / 13,7 / 14,2 / 21,1 / 24,9 / 28,8 / 35,6 / 56,6 s). Uçuş içinde hiçbir kule kaybolmuyor, yeniden oluşmuyor veya başka konuma geçmiyor (`video/ev_0_45.png`, `ev56.png`, `pop_*.png`).
  2. **Gerçek kare atlaması var.** Kayıt 60 fps düzenli, ama ön plan kare başına kayması (LK izleme) hareket sırasında 11,1 → 0 → 22,2 px deseni gösteriyor: 43 uçuşta hareketli karelerin %13'ünde görüntü güncellenmemiş, sonraki kare iki adım ilerlemiş. Kısa uçuşlarda (0,2–0,4 s) bu oran %27–46.
  3. **Kalkışta yetişme:** 43 kalkışın 23'ünde ilk hareketli kare 2–4 adım birden ilerliyor (≈ 17–50 ms kayıp).
  4. **R060'tan önce de vardı:** R060 girdi kaydında (11-24-50) aynı ölçümle oran %16,7. R060 bu kusuru getirmedi.
- Kök neden (kod okuma + Reanimated 4.5.1 kaynağı + web'de render sayımı; iPhone profili DEĞİL):
  - Her inişte `setScore`, geliştirme yapısında her bırakmada `setLastJump` ana bileşeni yeniden çiziyor; bu da memo'suz 14 havuz evini yeniden render ediyordu.
  - Web sayımı: bırakma başına 14, iniş/ölüm başına 14 ev render'ı (R059 yedeğinde de aynı).
  - Bu evlerin animasyonlu stilleri her render'da yeniden oluşan fonksiyonlara (`geom`, `colPos`) bağlı. Reanimated `useAnimatedStyle` bağımlılığı closure değerlerinden kurduğu için her render'da ev başına ~13 mapper durdurulup UI thread'de yeniden başlatılıyor.
  - Kalkış ve inişin birbirine yakın olduğu kısa atlayışlarda bu iş kısa uçuşun büyük kısmına denk geliyor; tam basışta uzun uçuşa yayılıyor. Bu, kullanıcı tarifiyle uyumlu.
- DÜZELTME (`app/index.tsx`, en dar): `PlatformHouseView`, `PopupHouseView`, `PlatformView` → `React.memo`. Props'ları SharedValue, memo'lu StyleSheet ve sabit `useCallback`'ler; görünüm, geometri ve davranış aynı. Fark 20 satır.
- Önce → sonra (canlı Expo web, aynı seed, kısa/orta basış 250–350 ms; web iPhone değildir):

  | Ölçüt | Önce | Sonra |
  |---|---|---|
  | Ev render'ı / bırakma | 14 | 0 |
  | Ev render'ı / iniş | 14 | 0 |
  | > 33 ms kare, seed A | 7 | 2 |
  | > 33 ms kare, seed 31337 | 4 | 0 |
  | İniş sonrası 150 ms'de yavaş kare | 5/9 | 0/8 |
  | > 100 ms kare (ilk 1 s hariç) | 0 | 0 |
  | Kare süresi p50 / p95 | 16,7 / 16,8 ms | 16,7 / 16,8 ms |

  - Kule sürekliliği: web screencast'te (1295 kare) çatı sıçraması yalnız Game Over/Play Again'de. Aynı seed'de önce/sonra kareler aynı platform ve evleri gösteriyor; farklar Playwright basış süresi sapmasından iniş noktasının değişmesi.
- Testler: `tsc` 0, worklet PASS, babel iOS OK, `expo export --platform ios` PASS, `git diff --check` temiz, 5× Play Again 5/5, `DEBUG_MODE=false`. Geçici render sayacı kaldırıldı. Zoom 0,40, %32 çıpa, sabit Y, zıplama/şarj/çarpışma/puan/parkur/RNG ve `src/` değişmedi.
- Geri dönüş: `~/Documents/Codex/carsamba-revizyon061/yedek/index.tsx` (R060 hâli) geri kopyalanır.
- Kalan risk:
  - **Gerçek iPhone'da doğrulanmadı;** kare atlamasının tamamının bu nedene bağlı olduğu iPhone profiliyle kanıtlanmadı.
  - Kalan atlamalar başka kaynaklı olabilir: GPU kompozisyon yükü veya ProMotion 120 Hz / kayıt 60 Hz örnekleme.
  - Ana bileşendeki az sayıdaki stil (`puCloudStyle`, `puLift` vb.) yeniden render'da hâlâ yeniden kuruluyor.
TESLIM_HAZIR: REVIZYON-061 — videoda kule kaybolması yok (ölçüldü); kısa basıştaki takılma her kalkış/inişteki 14 ev yeniden render'ı ve ~180 Reanimated mapper'ının UI thread'de yeniden kurulmasına bağlandı; havuz görünümleri memo'landı; web'de olay başına ev render'ı 14 → 0 ve iniş sonrası yavaş kare 5/9 → 0/8; iPhone doğrulaması bekliyor; commit/push yok.

## REVIZYON-062 (2026-10-12) — havada duran iniş çizgileri (kök neden bulundu) + kısa basış ritmi
- Kaynak: `REVIZYON-062_HAZIRLIK.md` + `ScreenRecording_10-12-2026 13-34-15_1.MP4` (51,9 s, kare aralığı düzenli). 11,6–12,2 s kareleri (`~/Documents/Codex/carsamba-revizyon062/video/s119.png`, `out/11_9_kanit.png`): karakter suyun üstünde ince cap çizgisinde duruyor, sağda iki çizgi daha var. Alttaki "evler" oynanabilir evler değil; uzak arka planın boyalı çatı silüeti. **Oynanabilir evler çizilmiyor ya da ilk konumlarında donmuş durumda.**
- KÖK NEDEN (kod + derleme çıktısıyla doğrulandı; cihazda debug konturu yapılamadı):
  - Reanimated 4.5.1 `mappers.ts` `extractInputs`, bir stil mapper'ının girdilerini yalnız updater'ın `__closure`'ındaki SharedValue / dizi / düz nesnelerden topluyor; iç içe worklet fonksiyonunun içine bakmıyor.
  - `PlatformHouseView`'in 13 animasyonlu stili `platforms`'u yalnız iç `geom()` / `colPos()` fonksiyonu üzerinden okuyordu. Gerçek babel-preset-expo iOS derlemesinde (`closure_check.cjs`) **R060 ve R061'de 13/13 updater'ın closure'ında hiçbir SharedValue yok**; bu stiller ilk çalışmadan sonra hiç güncellenmiyor.
  - `PlatformView` (cap) 3/3 ve `PopupHouseView` 10/10 updater `platforms`'a doğrudan abone; bu yüzden cap'ler hareket ediyor, evler etmiyor.
  - R060 ve öncesinde her kalkış/iniş render'ı mapper'ları yeniden başlattığı için evler o anlarda tazeleniyor ve hata büyük ölçüde gizleniyordu (R061'e girdi olan 12-20-18 kaydında havada çizgi yok).
  - R061'in `React.memo`'su bu yeniden başlatmayı kaldırınca evler ilk konumlarında kaldı. **Hata kodda R061'den önce de vardı; R061 onu görünür kıldı.**
  - Web'de yeniden üretilemedi (R061 web karelerinde evler hizalı); web Reanimated yolu cihazdan farklı davranıyor. Bu yüzden web görüntüsü bu hatanın kanıtı ya da çözümü sayılmadı.
- DÜZELTME (`app/index.tsx`, yalnız `PlatformHouseView`): `geom(list)` ve `colPos(k, list)` artık listeyi parametre olarak alıyor; her updater `platforms.value`'yu doğrudan geçiriyor. Derleme sonrası 13/13 updater `platforms`'a abone. Geometri formülleri aynı. Fark 39 satır (yorum dahil).
- Kısa/yarım basış ritmi (ayrı sonuç):
  - Yeni kayıtta kalkışta yetişme (ilk hareket karesi ≥ 2 adım) 2/18. Önceki kayıtta 23/43 idi; R061'in kalkış render'ını kaldırmasıyla uyumlu.
  - Uçuş içi yinelenen kare oranı %29, ama bu kayıtta oynanabilir evler çizilmediği için LK ölçümü farklı bir katmanı (cap, karakter, uzak silüet) izledi. Önceki %13–14 ile **karşılaştırılamaz**, regresyon kanıtı değil.
  - Cihaz UI/JS profili yok. Varsayımla ikinci optimizasyon eklenmedi.
- Testler: `tsc` 0, worklet PASS, `expo export --platform ios` PASS (1588 modül, çıkış 0), `git diff --check` temiz, 5× Play Again 5/5, kare süresi p50 16,7 ms. `src/` ve fizik/kamera/parkur/RNG bloklarına dokunulmadı.
- Geri dönüş: `~/Documents/Codex/carsamba-revizyon062/yedek/index.tsx` (R061). R060 dahil önceki sürümlerde evler yalnız render anlarında güncelleniyordu.
- Açık: iPhone doğrulaması yok; aynı koşullu cihaz A/B ve UI/JS profili hâlâ gerekli. Popup modunun ana bileşen stillerinde (`puLift` vb.) aynı iç içe fonksiyon kalıbı var; İstanbul modunda kullanılmıyor, dokunulmadı.
TESLIM_HAZIR: REVIZYON-062 — havada çizgi hatasının kök nedeni kanıtlandı (ev stillerinin mapper'ı platforms'a abone değildi; memo öncesi render'lar gizliyordu) ve 13/13 updater'ı doğrudan aboneye çeviren render düzeltmesi yapıldı; kısa basış ritmi ayrı ölçüldü, video karşılaştırması bu kayıtta geçersiz; iPhone kabulü bekliyor; commit/push yok.

## REVIZYON-063 (2026-10-13) — kısa/yarım basış görüntü ritmi: teşhis (kod DEĞİŞMEDİ)
- Kaynak: `ScreenRecording_10-13-2026 11-01-03_1.MP4` (61,1 s, 3545 kare; oyun ~21 s sonrası). Bu kayıtta değişken kare hızı var: 21 s sonrası 41 PTS boşluğu (33–183 ms).
- **Ev–cap hizası doğrulandı:** 26–27, 34–35, 57–58 s ve diğer örneklerde (`~/Documents/Codex/carsamba-revizyon063/video/hiza.png`) her iniş çizgisi kendi evinin çatısında; havada tek başına çizgi yok. R062'nin 13/13 SharedValue aboneliği derleme kontrolüyle yerinde.
- Ölçüm (19 uçuş, PTS ile; Game Over/bekleme hariç):
  - Her karede üç katman ayrı izlendi (`layers.py`): ön plan evler, arka mahalle, uzak silüet. Karakterin dikey konumu kırmızı eşofman maskesiyle ayrıca izlendi (`chary.py`).
  - Uçuş türü süreden: kısa < 0,45 s (9), yarım (4), tam > 0,85 s (6).

  | Tür | Uçuş | İç kare | Sabit kalan kare | PTS boşluğu |
  |---|---|---|---|---|
  | Kısa | 9 | 125 | 7 | 2 |
  | Yarım | 4 | 147 | 17 | 0 |
  | Tam | 6 | 397 | 50 | 15 |

- Kesin bulgular:
  1. **Oyun zamanı kaybı yok.** Karakterin uçuş parabolüne serbest uydurulan ivme, temiz uçuşlarda fiziğin beklenen değerinde (3000 px/s²): oyun/duvar zamanı 0,994 / 1,004 / 1,057 / 1,005; > 0,3 s uçuşların medyanı 1,004. Ev katmanının toplam kayması da ≈ 1,00. Oyun döngüsü 33 ms'den uzun donmuyor (dt sınırı 1/30 olduğu için uzun donma oyun zamanı kaybettirirdi).
  2. **Sabit kalan kareler tüm katmanlarda aynı anda ve birebir aynı:** ev, arka, uzak katman ve karakter birlikte duruyor (piksel farkı 0,00). Sonraki karede hepsi 2 adım birden ilerliyor. Yani oyun durumu hesaplanıyor, yalnız o kare ekrana/kayda düşmüyor.
  3. **Kalkışta 3 adımlık ilk kare** (19 uçuşun 8'i: kısa 4/9, yarım 3/4, tam 1/6). 3 adım, dt sınırının izin verdiği 2 adımı aşıyor. Bu, en az iki oyun karesinin hesaplanıp gösterilmediği anlamına geliyor (UI hesap donması değil, sunum/kayıt kaybı). Kısa ve yarım basışta daha sık; şikâyetle uyumlu.
  4. Codex'in 26,55–26,60 s adayı: bu aralıkta tüm katmanlar kare başına düzenli 12,4 px ilerliyor; donma yok. Gerçek sabit kareler 26,668–26,785 s'de, iniş öncesinde.
- Kanıtlanamayan:
  - Sunulmayan karelerin cihaz kompozisyonundan mı, ekran kaydedicisinin örneklemesinden mi kaynaklandığı videoyla ayırt edilemiyor.
  - Kalkış/iniş anındaki React commit'i (geliştirme yapısında `reportJump`/`setLastJump`, inişte `setScore`) ile ilişkisi bir **hipotez**.
  - Cihaz UI/JS profili yok, aynı cihazda A/B yapılamadı.
- Bu yüzden kural gereği **optimizasyon eklenmedi; `app/`, `src/`, `assets/` SHA-256 tur başıyla aynı.**
- Testler (kod aynı): `tsc` 0, worklet PASS, `expo export --platform ios` çıkış 0, 5× Play Again 5/5, web kare süresi p50 16,7 ms. `closure_check`: 13/13 + 10/10 + 3/3 abonelik.
- Geri dönüş: değişiklik yok (R062 yedeği `~/Documents/Codex/carsamba-revizyon062/yedek/`).
- iPhone'da tek sonraki adım: aynı oyunu geliştirme yerine üretim modunda (`npx expo start --no-dev --minify`, dev menüsü kapalı) aç, ekran kaydında 8–10 kısa/yarım basış yap. Kalkışta 3 adım sıçrama ve sabit kareler kaybolursa neden geliştirme yükü/React commit'idir ve dar bir düzeltme yapılır. Sürerse kayıt örneklemesi/kompozisyon tarafı Xcode Instruments (Core Animation FPS) ile ölçülmeli.
TESLIM_HAZIR: REVIZYON-063 (teşhis) — ev–cap hizası doğrulandı; kısa/yarım basış takılmasının oyun zamanı kaybı değil, hesaplanan karelerin gösterilmemesi olduğu ölçüldü (kalkışta 3 adım, sabit kare tüm katmanlarda eşzamanlı); kök neden cihaz verisi olmadan kanıtlanamadığı için kod değiştirilmedi; tek sonraki adım üretim modunda iPhone kaydı; commit/push yok.

## REVIZYON-064 (2026-10-13) — üretim modunda iniş sonu takılması: teşhis, kod DEĞİŞMEDİ — ENGEL
- Kaynak: `ScreenRecording_10-13-2026 12-03-22_1.MP4` (47,26 s, 2627 kare; oyun ~7 s'den sonra).
- **Üretim modu doğrulaması (kısmi):**
  - Videonun 0–7 s'si iPhone kamerasıyla Terminal'deki QR'ı tarıyor; pencere başlığı `npm exec expo start --lan --port 8082 --go --…`, adres `exp://192.168.1.132:8082`.
  - 8082'yi dinleyen süreç PID 6650, başlangıç 11:59:21, komut `expo start --lan --port 8082 --go --no-dev --minify`.
  - Manifest `launchAsset` URL'si `dev=false&minify=true`.
  - Metro istek logu okunamadı; kullanıcının Terminal penceresine bu oturumdan erişim yok. 8081'de ayrıca dev sunucusu da açık. Bu nedenle "bu kayıt üretim paketiyle oynandı" yüksek olasılıklı ama log ile kesinleşmedi.
- Ölçüm (R063 yöntemi; ev/arka/uzak katman LK + karakter y + PTS; `~/Documents/Codex/carsamba-revizyon064/video/`):

  | Tür | Uçuş | İç kare | Sabit kalan kare | Kısmi ilerleyen PTS boşluğu | Tam ilerleyen PTS boşluğu |
  |---|---|---|---|---|---|
  | Kısa | 4 | 31 | 1 | 1 | 0 |
  | Yarım | 4 | 167 | 17 | 0 | 0 |
  | Tam | 11 | 853 | 116 | 43 | 1 |

  1. **Takılma tam basış uçuşlarında yoğun.** 44 PTS boşluğunun 43'ü tam uçuşlarda; kısa/yarım uçuşlarda neredeyse yok.
  2. **Boşlukta oyun da ilerlemiyor.** 33–83 ms'lik PTS boşluklarının 43/44'ünde ev katmanı, arka plan ve karakter yalnız ~1 adım ilerliyor; beklenen 2–5 adım değil (örnek 21,968 s, 67 ms: `out/bosluk_21_97.png`). Kaydedici kare kaçırıp oyun devam etseydi sonraki kare daha büyük adım atardı. Bu yüzden boşluklar yalnız kayıt zamanlaması değil, **o anda ekran/oyun saati de ilerlemiyor**.
  3. Karakter parabolü PTS zamanıyla uydurulduğunda tam uçuşlarda oyun/duvar zamanı 0,91–0,98 çıkıyor; yarım uçuşlarda 0,99–1,00. Tam uçuşlarda ~%2–9 oyun zamanı kaybı ölçümle uyumlu.
  4. **"İniş sonu" yoğunlaşması ölçülmedi:** tam uçuşlarda boşluklar kalkıştan inişe eşit dağılıyor (5 dilimde 11 / 7 / 7 / 10 / 9), sabit kareler de (24 / 25 / 23 / 21 / 23).
  5. Ev–cap hizası korunuyor (havada çizgi yok).
- Hipotez (kanıtlanmadı): PTS boşlukları R062'den sonraki iki kayıtta (R063: 41, R064: 39) var. R062 öncesi iki kayıtta (12-20-18, 13-34-15) > 33 ms boşluk yok. R062'de ev stilleri `platforms`'a abone oldu (spawn/cleanup'ta 14 × 13 stil çalışıyor). Ancak boşluk sayısı (~4 / tam uçuş) platform listesi değişim sayısıyla (~2 / uçuş) uyuşmuyor; videolar eş koşullu değil (dev / no-dev, farklı oturum). **Neden olarak sunulmadı.** Web bu davranışı yeniden üretmiyor.
- Karar: kök neden doğrulanmadığı için **kod değiştirilmedi** (`app/`, `src/`, `assets/` SHA-256 tur başıyla aynı). Fizik, şarj, skor, parkur ve kamera korunuyor.
- **ENGEL:** iPhone UI/JS kare profili olmadan bu boşluğun nedeni (UI thread işi, kompozisyon, ReplayKit kaydının display link'i yavaşlatması) ayırt edilemiyor.
> [DÜZELTME — 2026-10-13, kullanıcı gözlemi] Kullanıcı takılmayı iPhone ekranında oynarken doğrudan görüyor; sorun ekran kaydına özgü DEĞİL. Aşağıdaki "ekran kaydı KAPALI tekrar oyna / ReplayKit kaynaklı mı" ayrımı gereksinimi kaldırıldı. Kayıt yalnız kare zamanı ve görsel örnek olarak kullanılıyor. Devam: REVIZYON-064 (devam) bölümü.
- Tek uygulanabilir sonraki cihaz adımı: iPhone'u Mac'e kabloyla bağla, Xcode → Open Developer Tool → Instruments → "Animation Hitches" şablonunu seç, hedef Expo Go. Aynı `--no-dev --minify` sunucusunda **ekran kaydı KAPALI** 60 s boyunca 10 tam basış yap ve trace'i kaydet. Hitch'ler tam uçuşlarda görünüyorsa ve "Commit/Render" aşamasındaysa UI iş yükü, görünmüyorsa ReplayKit kaydı kaynaklıdır. Trace ile R062 abonelik maliyeti doğrudan sınanabilir.
REVIZYON-064 ENGEL — ölçüm teslim edildi (tam uçuşlarda içerik + oyun saati birlikte duran 33–83 ms boşluklar, iniş sonuna özgü değil); üretim modu manifest/süreçle yüksek olasılıkla doğrulandı ama log ile kesinleşmedi; kök neden cihaz profili gerektiriyor; kod değişmedi; commit/push yok.

## REVIZYON-064 (devam, 2026-10-13) — kullanıcı gözlemi kabul; cihaz ölçüm aracı hazır — ENGEL (cihaz verisi bekleniyor)
- Kullanıcı takılmayı iPhone ekranında oynarken doğrudan görüyor; **sorun ekran kaydına özgü değil.** "Kayıt kapalı tekrar oyna" gereksinimi kaldırıldı. Video yalnız kare zamanı ve görsel örnek olarak kullanılıyor.
- Ek bulgu (gerçek parkur + fizik simülasyonu `~/Documents/Codex/carsamba-revizyon064/sim/list_events.cjs`): uçuş sırasında platform listesi (spawn/cleanup) değişim sayısı tam uçuşta ort. 2,78; yarımda 1,29; kısada 0,38. Web'de 600 ms basışlı 10 tam atlayışta 40 değişim (4/uçuş). iPhone kaydında tam uçuş başına PTS boşluğu ~3,9. Sayılar yakın, ama yarım uçuşlarda (1,3 değişim) boşluk görülmedi; **eşleşme nedensel kanıt değil.**
- Değişen kod (`app/index.tsx`, **yalnız teşhis; normal oyunda kapalı**):
  - `PERF_PROBE` (false): oyunun kendi UI-thread kare geri çağrısından kare aralıklarını sayar; JS-thread rAF boşluklarını ayrıca ölçer. Ekranın üstünde 3 satır gösterir:
    - toplam/uçuş içi > 25 ms ve > 40 ms kare, en büyük kare;
    - uçuştaki liste değişimi ve "liste değişiminin olduğu/sonraki karede takılma" sayısı;
    - JS thread > 25 ms.
  - `HOUSE_AB_FROZEN` (false): tek değişkenli A/B. Evler `platforms` yerine yalnız hayat başında bir kez yazılan bir SharedValue okur (R061 davranışı; evler bilerek yanlış görünür). R062 aboneliğinin maliyetini ayırmak içindir.
  - İkisi false iken davranış R062 ile aynı: kilitli bloklar (`makeNextPlatform`, airborne fizik) metin olarak aynı; `closure_check` 13/13 + 10/10 + 3/3; fark 77 satır (sayaçlar + overlay).
- Web doğrulaması (yalnız aracın çalıştığını gösterir; iPhone kanıtı değil): 8083 portunda ayrı sunucu, 10 × 600 ms.

  | Sürüm | Uçuş içi > 25 ms | Liste değişimi (uçuş) | Listeye yakın takılma |
  |---|---|---|---|
  | A (canlı evler) | 0 / 930 kare | 40 | 0 |
  | B (dondurulmuş evler) | 1 / 929 kare | 40 | 0 |

  Web bu takılmayı üretmiyor.
- Not: kullanıcının 8081 Metro sunucusu kaynak değişikliklerini almıyordu (servis edilen paket eski). Cihaz testinden önce 8082 sunucusu **yeniden başlatılmalı**.
- **Eksik ölçüm (ENGEL nedeni):** iPhone'da aynı oyunda A/B sayaç değerleri.
- **Cihaz adımları:**
  1. `app/index.tsx`'te `PERF_PROBE = true`, `HOUSE_AB_FROZEN = false` yap; 8082'yi kapatıp `npx expo start --lan --port 8082 --go --no-dev --minify` ile yeniden başlat; Expo Go'da aç.
  2. 10 tam basış (uzun bas) + 10 yarım basış; Game Over olursa Play Again. Üstteki 3 satırın fotoğrafını çek (A).
  3. `HOUSE_AB_FROZEN = true` yap, sunucuyu yeniden başlat, aynı 20 basışı yap, fotoğraf (B; evler bilerek kayık görünür).
  4. İkisini de `false`'a geri al.
- Yorum kuralı:
  - "uçuş > 25 ms" B'de belirgin düşerse neden R062 ev aboneliğinin liste değişimindeki iş yüküdür; dar düzeltme (yalnız değişen slotun güncellenmesi) yapılır.
  - Düşmezse ve "listeye yakın takılma" düşükse neden başka bir UI-thread işi; JS satırı yüksekse JS thread'dir. Bu durumda sonraki araç: Xcode Instruments → Time Profiler + Animation Hitches, hedef Expo Go, aynı 20 basış.
- Geri dönüş: `~/Documents/Codex/carsamba-revizyon064/yedek/index.tsx` (R062 hâli). Bayraklar false iken oyun davranışı değişmiyor.
- Testler: `tsc` 0, worklet PASS, `expo export --platform ios` çıkış 0, `git diff --check` temiz, 5× Play Again 5/5 (8083), kare süresi p50 16,7 ms.
REVIZYON-064 ENGEL (devam) — kullanıcı gözlemi kabul edildi (takılma gerçek); kök neden için cihazda tek değişkenli A/B sayacı (PERF_PROBE / HOUSE_AB_FROZEN, varsayılan kapalı) eklendi; eksik olan yalnız iPhone A/B sayaç değerleri; düzeltme bu veriye bağlı; commit/push yok.

### REVIZYON-064 — A koşulu hazır (2026-10-13)
- Değişen dosya: yalnız `app/index.tsx`, tek satır: `PERF_PROBE = true` (satır 167). `HOUSE_AB_FROZEN = false` (satır 168) değişmedi. Önceki hâlle fark yalnız bu satır (`diff` ile doğrulandı). Bu ayar yalnız ölçüm overlay'ini ve sayaçları açar; oyun mantığı, evler ve kamera aynı. `closure_check` 13/13 + 10/10 + 3/3; `DEBUG_MODE=false`.
- Kontroller: `tsc` 0, worklet PASS, babel iOS OK, `expo export --platform ios` çıkış 0 (1588 modül).
- Açılış kontrolü: web 8083'te overlay görünüyor, evler hizalı, sayfa hatası yok (`~/Documents/Codex/carsamba-revizyon064/out/A_acilis_web.png`). Bu yalnız açılış kontrolü; iPhone ölçümü değil.
- Sunucu durumu:
  - Kullanıcının 8082 oturumu (PID 6650, `--no-dev --minify`, 11:59'dan beri) hâlâ açık ve **güncel kodu sunuyor**. iOS üretim paketi indirildi: overlay metni var, `HOUSE_AB_FROZEN` dalı sabit-false olarak paketten atılmış. Yeniden başlatma gerekmiyor.
  - Manifest: `exp://192.168.1.132:8082`, `dev=false&minify=true`.
  - Benim başlattığım 8083 yalnız web/dev doğrulaması için ve bu oturuma bağlı; kullanıcının Terminal'inde kalıcı değil, telefonda kullanılmamalı.
- Kullanıcı adımı: Expo Go'yu tamamen kapatıp aynı 8082 QR'ı ile yeniden aç (üstte 3 satırlık sayaç görünmeli). Görünmezse tek komut, aynı Terminal penceresinde Ctrl+C sonrası: `npx expo start --lan --port 8082 --go --no-dev --minify`.
- B koşulu açılmadı (A sonucu bekleniyor). Hazır adımlar:
  - B için `HOUSE_AB_FROZEN = true`;
  - geri alma: `cp ~/Documents/Codex/carsamba-revizyon064/index-064-probe.tsx app/index.tsx` (iki bayrak false) ya da tam R062 hâli için `~/Documents/Codex/carsamba-revizyon064/yedek/index.tsx`.

### REVIZYON-064 — A sonucu (iPhone, 2026-10-13, `ScreenRecording_10-13-2026 12-57-13_1.MP4`, 154,6 s)
- Sayaç değerleri native üst banttan bağımsız okundu (`~/Documents/Codex/carsamba-revizyon064/videoA/ust_band.png`, 12–154 s'de 10 an). Codex okumasıyla 20/150 s aynı; 80 s'de doğru değerler UI 3712 / uçuş 2117 (Codex 3743 / 2136 okumuştu).
- Son değerler (154 s):

  | Sayaç | Değer |
  |---|---|
  | UI kare | 7433 |
  | UI > 25 ms | 171 (> 40 ms: 139), en büyük 158 ms |
  | Uçuş kare | 4507 |
  | Uçuş > 25 ms | 131 (%2,9) |
  | Uçuşta liste değişimi | 179 |
  | Listeye yakın takılma | 119 |
  | JS > 25 ms | 171 |

- Sayaç tanımları (koddan):
  - Değerler uygulama açılışından beri birikimli; Play Again sıfırlamıyor.
  - UI sayaçları yalnız oyun çalışırken artıyor (`running`); Game Over ekranı sayılmıyor.
  - "Listeye yakın takılma": > 25 ms'lik kare, son liste değişiminin olduğu kare ya da sonraki kare (`pFrames − pListFrame ≤ 1`). Uçuş dışındaki liste değişimleri de pencereyi açıyor, ama yalnız uçuştakiler "liste değişimi(uçuş)"a sayılıyor.
  - JS sayacı RN'de rAF da ana thread display link'ine bağlı olduğu için UI takılmalarını da içeriyor (171 = 171). **Bağımsız JS kanıtı değil.**
- Taban oran kontrolü:
  - Her değişim 2 kare pencere açıyor; uçuş karelerinin ~%7,9'u pencere içinde. Takılmalar bağımsız olsaydı ~13,6 "yakın" beklenirdi; gözlenen 119 (~8,8×).
  - Uçuştaki liste değişimlerinin %66'sı takılmayla sonuçlanıyor.
  - 20 s'lik pencerelerde oran sabit (ör. 40–60 s: 22 takılma / 31 değişim / 19 yakın).
- Sınırlar (nedensellik değil):
  - (1) Pencere, değişimin kendi karesini de içeriyor. Uzun kare sonrası kamera daha çok ilerleyip spawn eşiğini geçebilir; bu ters yönlü bir ilişki ihtimali ve A sayacı bu iki durumu ayırmıyor.
  - (2) Toplam (uçuş dışı dahil) liste değişimi sayılmadı; taban kaba.
  - Tek değişkenli B bu ilişkinin R062 ev aboneliğinden gelip gelmediğini ayıracak.
- Basış türü dağılımı (video, kamera hareket segmentinin süresine göre; ardışık hızlı atlayışlar birleşebilir, yaklaşık): 64 uçuş = 55 tam (> 0,85 s), 4 yarım, 5 kısa. A ağırlıkla tam basış içeriyor; kısa/yarım basış için A'nın istatistiği zayıf. B aynı karışımla (çoğu tam basış) alınmalı.

### REVIZYON-064 — B koşulu hazır
- Değişen dosya: yalnız `app/index.tsx` satır 168 `HOUSE_AB_FROZEN = true` (A ile fark tek satır; `PERF_PROBE = true` aynı). Sayaç tanımları A ile birebir aynı.
- **Uyarı:** B'de oynanabilir evler bilerek yanlış konumda/donuk (iniş çizgileri havada görünür). Bu bir ölçüm koşulu; oyun görseli değil.
- Kontroller: `tsc` 0, worklet PASS, `expo export --platform ios` çıkış 0 (1588 modül). Web 8083 açılışta `[AB: EVLER DONDURULMUS]` etiketi ve havada çizgiler görünüyor, hata yok (`out/B_acilis_web.png`).
- Sunucu: kullanıcının 8082 oturumu (PID 6650, `--no-dev --minify`) B paketini sunuyor (indirilen iOS paketinde "EVLER DONDURULMUS" metni var). Yeniden başlatma gerekmiyor.
- Kullanıcı adımı: Expo Go'yu tamamen kapatıp 8082 QR'ı ile yeniden aç; sayacın sonunda `[AB: EVLER DONDURULMUS]` yazısı görünmeli. A'dakine yakın sayıda tam ve yarım basışla ~150 s oyna ve kaydet.
- Geri alma (B sonrası, sayaç kapalı R062 davranışı): `cp ~/Documents/Codex/carsamba-revizyon064/index-064-probe.tsx app/index.tsx`. Kalıcı performans düzeltmesi B ölçümüne kadar yapılmayacak.

### REVIZYON-064 — B sonucu (iPhone, 2026-10-13, `ScreenRecording_10-13-2026 15-17-25_1.MP4`, 170,15 s)
- Sayaçlar native üst banttan bağımsız okundu (`~/Documents/Codex/carsamba-revizyon064/videoB/ust_band.png`). Codex'in 30/90/150/165 s okumaları doğru. Son okunabilir an (169,5 s): UI 8413 kare / > 25 ms 39 (> 40 ms 33) / max 167; uçuş 4762 kare / **> 25 ms 0** / uçuşta liste değişimi 219 / yakın takılma 0; JS > 25 ms 155. Etiket `[AB: EVLER DONDURULMUS]` tüm anlarda görünüyor.
- A ile karşılaştırma:

  | | A (evler aboneli) | B (evler donuk) |
  |---|---|---|
  | Süre | 154,6 s | 170,2 s |
  | Uçuş kare | 4507 | 4762 |
  | Uçuşta > 25 ms | 131 (%2,9) | 0 |
  | Uçuşta liste değişimi | 179 | 219 |
  | Listeye yakın takılma | 119 | 0 |
  | UI > 25 ms (tümü) | 171 | 39 |

- Sınırlar:
  - Sayaçlar birikimli ve iki oturumun süresi/sahnesi farklı; aynı tohumlu tekrar değil.
  - Uçuş karışımı farklı: A 64 segment (55 tam / 4 yarım / 5 kısa), B 49 segment (41 tam / 1 yarım / 7 kısa). İkisi de ağırlıkla tam basış; **yarım basış için iki ölçüm de zayıf.**
  - B, ev mapper'larını değil ev alt ağaçlarının yeniden düzenlenmesini (layout) de kaldırıyor; B, maliyetin "ev stillerinin liste değişiminde güncellenmesi"nde olduğunu gösteriyor, mapper hesabı ile native layout payını ayırmıyor.
  - Videodan çıkarılan "sıfır adım" kare oranı A %18 (708/3889), B %21 (785/3687): bu video ölçütü A/B'yi ayırmıyor; kanıt olarak uygulama içi sayaç kullanıldı.
  - B'de uçuş dışı UI > 25 ms 39 kaldı (Game Over/Play Again/kalkış çevresi); bu turda incelenmedi.
- Sonuç: B, R064 A'daki uçuş takılmalarının R062 ev aboneliğiyle (her liste değişiminde 14 evin tamamının yeniden stillenmesi) ilişkili olduğunu tek değişkenli olarak destekliyor.

### REVIZYON-064 — Dar düzeltme: liste değişiminde yalnız değişen evler (2026-10-13)
- Önce B görünümü kaldırıldı: `HOUSE_AB_FROZEN = false`, `PERF_PROBE = false` (ölçüm overlay'i nihai oyunda kapalı; teşhis kodu bayrak arkasında kaldı).
- Neden (Reanimated 4.5.1 kaynağından): her `platforms.value` değişiminde 14 evin 13 stil updater'ı yeniden çalışıyordu. `houseStyle` her seferinde yeni bir `transform` dizisi döndürdüğü için `shallowEqual` hiç geçmiyor; yani her spawn/cleanup'ta 14 evin kökü `updateProps` ile (width + transform) yeniden düzenleniyordu.
- Değişiklik (`app/index.tsx`, yalnız `PlatformHouseView` + `useAnimatedReaction` import'u):
  - Her evde tek bir `useAnimatedReaction` `platforms`'a abone; slotun geometrisini (id, x, topY, width, kalça payı r) hesaplıyor.
  - Değer gerçekten değiştiyse slot'a özel `houseGeom` SharedValue'ya ilkel kopya yazıyor; değişmediyse hiçbir şey yazmıyor.
  - 13 ev stili artık `platforms` yerine `houseGeom.value`'yu doğrudan okuyor (R062 kuralı korunuyor: SharedValue updater'ın kendi closure'unda).
  - Reaction stillerden önce tanımlı; mapper'ı aynı karede onlardan önce çalışıyor.
  - Cap (`PlatformView`), fizik, charge, çarpışma, parkur/RNG ve kamera değişmedi.
- Kontroller:
  - `closure_check_064`: ev stilleri 13/13 `houseGeom`, 0 `platforms`; reaction prepare `platforms` aboneli; `PlatformView` 3/3, `PopupHouseView` 10/10 değişmedi.
  - Aynı sahne hizası (web 8083, sabit tohum, 12 basış 250–1400 ms, Play Again dahil): her rAF karesinde her görünür cap'in altında aynı merkez/aynı üst Y'de ev var mı? Düzeltme: 2535 kare, 37602 cap gözlemi, **0 hizasız**, en büyük fark 0,005 px. Kontrol (B dosyası): 14074 hizasız — ölçüm hatayı yakalıyor (`align_web.py`).
  - Karşılaştırılabilir iş yükü (aynı tohum/girdi, geçici sayaçlı kopyalar): `houseStyle` updater çalışması R062 **784 → düzeltme 106 (−%86)**. DOM'a giden ev stil değişikliği her iki sürümde aynı (2023), yani görsel çıktı aynı. Web kare süresi p50/p95 16,7/16,8 ms (web takılmayı zaten üretmiyor; cihaz kanıtı değil).
  - `tsc`: `app/index.tsx` 0 hata (yalnız dokunulmamış `src/theme.ts` 116/126'daki eski 3 hata), worklet PASS, `expo export --platform ios` çıkış 0, `git diff --check` temiz, Play Again 5/5 (hata yok).
  - Kullanıcının 8082 sunucusu (PID 5253, `--no-dev --minify`) yeni kodu sunuyor; iOS paketinde B etiketi yok.
- Geri alma:
  - R062 davranışı (sayaç kapalı): `cp ~/Documents/Codex/carsamba-revizyon064/index-064-restored-before-fix.tsx app/index.tsx`.
  - Düzeltme kopyası: `index-064-fix.tsx`.
- **Kalan iPhone kabul sınırı:** Düzeltmenin cihazda takılmayı giderdiği henüz ölçülmedi. Web takılmayı üretmediği için web sonucu kabul değil. Kabul için: aynı 8082 oturumuyla, ağırlıkla tam ve mümkünse daha çok yarım basışla ~150 s oyun. Gerekirse `PERF_PROBE = true` ile (ev aboneliği düzeltilmiş hâliyle) aynı sayaç; hedef uçuşta > 25 ms ve "yakın takılma"nın B düzeyine (≈0) inmesi ve kullanıcının hissinin düzelmesi.

TESLIM_HAZIR: REVIZYON-064 — B (evler donuk) uçuşta > 25 ms 0/4762 ve yakın takılma 0 (A: 131 ve 119); B görünümü kaldırıldı, evler yalnız geometrisi değişen slotta yeniden stilleniyor (houseStyle çalışması 784→106, aynı sahne her karede 0 hizasız cap). Overlay kapalı; tsc(app)/worklet/iOS export/Play Again geçti. iPhone kabulü bekleniyor; commit/push/deploy yok.

## REVİZYON DENETİMİ — R062 / R063 / R064 (2026-10-13, kalıcı kural: `shared/CLAUDE_COORDINATION_PROTOCOL.md` "Her yeni oyun videosunda revizyon denetimi")
Kaynaklar:
- Kullanıcı istek metinleri (R062 hazırlık + görev, R063 görev, R064 görev/düzeltme/A/B mesajları).
- Bu dosyadaki ve `AI_REVIEW.md`'deki kayıtlar, `app/index.tsx` farkı, ölçüm klasörleri `~/Documents/Codex/carsamba-revizyon06{2,3,4}/`.

**Eski `TESLIM_HAZIR` satırları tamamlanma kanıtı sayılmadı. R062, R063 ve R064 satırları kodun/teşhisin teslimini gösteriyor; iPhone kabulünü değil.**

Durum anahtarı:
- ✅ yapıldı (kanıtı var)
- ◐ kısmen
- ✗ yapılmadı
- 📱 kod/web'de var, cihazda doğrulanmadı

### R062 — havada iniş çizgileri + kısa/yarım basış ritmi
| İstek | Durum | Kanıt / eksik nedeni |
|---|---|---|
| (a) Karakterin bastığı çizgi aynı id'li evin çatısında; havada tek çizgi yok | ✅ cihazda (R062 kodu için) | R063 videosu 26–27/34–35/57–58 s; R064 12-03-22 ve A videoları: havada çizgi yok. Kök neden derleme çıktısıyla kanıtlandı (13/13 abonelik). |
| 11,9 s çizgilerini id/slot/x/topY ile eşleştir, cihazda geçici debug konturu/id etiketi | ◐ | Derleme analizi + web ile yapıldı; cihazda kontur/etiket yapılmadı. Neden: kök neden kodla kesinleşti, cihaz aracı o turda yoktu. Artık gerek yok: hata cihazda görünmüyor. |
| R060 yedeğiyle karşılaştır; hata R061 öncesinde var mıydı | ✅ | Hata R060'ta da kodda vardı, render yeniden başlatmaları gizliyordu. |
| (b) Kısa/yarım basış ritmi ayrı ölçülsün, düzeltme varsa kanıtlansın | ◐ → R064'e taşındı | Ölçüldü; R062'de ritim düzeltmesi yapılmadı. R062'nin aboneliği sonradan uçuş takılmasının kaynağı çıktı (R064 A/B). |
| Aynı seed/koşulda R060–R061 cihaz A/B, UI/JS profili | ✗ (R064'te farklı biçimde ◐) | R062'de cihaz aracı yoktu. R064'te A/B sayacıyla yapıldı (R062 ev aboneliği vs donuk ev). R060/R061 sürümleri cihazda karşılaştırılmadı; artık gerekli değil. |
| Fizik/kamera/parkur korunacak; tsc/worklet/export/Play Again | ✅ | Kayıtlarda; bu turda da korunuyor. |

### R063 — kısa/yarım basış görüntü ritmi
| İstek | Durum | Kanıt / eksik nedeni |
|---|---|---|
| Ev–cap hizasını tüm ilgili karelerde bağımsız doğrula | ✅ cihaz videosu | `revizyon063/video/hiza.png` |
| PTS ile kısa/yarım/tam uçuşları ayır, katmanları ayrı izle | ✅ | `layers.py`, `chary.py`; 19 uçuş. |
| Kayıt tekrarı ile oyun donmasını ayır | ◐ | Oyun zamanı kaybı yok (ivme 1,00); sabit kareler tüm katmanlarda eşzamanlı. Kayıt mı kompozisyon mu, videoyla ayrılamadı. Kullanıcı sonradan takılmayı ekranda gördüğünü bildirdi (R064 düzeltmesi), yani kayıt artefaktı değil. |
| Gerçek iPhone UI/JS verisi veya cihaz A/B | ✗ (R063) → ✅ (R064 A/B) | R063'te araç yoktu; R064'te eklendi. |
| Kalkışta 3 adımlık ilk kare (R063 bulgusu, kısa/yarımda sık) | ◐ 📱 | Aynı yöntemle A videosunda 11/64 uçuş (yarım 3/4, tam 8/55, kısa 0/5), B'de 1/49 (kısa 1/7). Ev aboneliği bunu da açıklıyor gibi; ancak B'de yarım basış yalnız 1 olduğu için **yarım basış için kanıt yetersiz.** |
| Kök neden kanıtlanmadan optimizasyon ekleme | ✅ | R063'te kod değişmedi. |

### R064 — üretim modunda iniş sonu takılması
| İstek | Durum | Kanıt / eksik nedeni |
|---|---|---|
| Videonun `--no-dev --minify` sunucusundan geldiğini manifest/log ile doğrula | ◐ | Manifest `dev=false&minify=true`; süreç komut satırı doğrulandı. Metro istek logu okunamadı (kullanıcının Terminal'i). Şu an 8082 = PID 5253, `--no-dev --minify`. |
| Karakter, ev/cap ve arka planın birlikte durup durmadığını kare düzeyinde göster | ✅ | 12-03-22 analizi: tam uçuşta tüm katmanlar ve oyun saati birlikte duruyor. |
| "İniş sonu"na özgülük | ✗ (ölçüm aksini gösterdi) | Takılmalar uçuş boyunca eşit dağılıyor. Kullanıcı algısı "iniş sonu"; ölçüm bunu doğrulamadı. Açık bir çelişki değil: uçuş sonu en dikkat çeken an olabilir. |
| Kullanıcı gözlemini kabul et, kayıt-kapalı tekrar şartını kaldır | ✅ | Kayıtlar düzeltildi. |
| Cihazda risksiz sayaç + tek değişkenli A/B | ✅ cihaz | A: uçuş > 25 ms 131/4507, listeye yakın 119. B: 0/4762, 0. |
| Normal ev hizasını geri getir (B'yi bırakma) | ✅ kod + web 📱 | `HOUSE_AB_FROZEN = false`; web'de her karede 0 hizasız cap. Cihazda yeni kodla video yok. |
| Yalnız değişen slot/ilgili evleri güncelleyen dar düzeltme | ✅ kod + web 📱 | `houseGeom` + `useAnimatedReaction`. Aynı sahnede houseStyle çalışması 784→106, görsel çıktı aynı. **iPhone'da takılmanın gittiği ölçülmedi.** |
| Overlay nihai oyunda kapalı | ✅ | `PERF_PROBE = false`; 8082 iOS paketinde B etiketi yok. |
| iOS export, worklet, Play Again, aynı sahne hizası, karşılaştırılabilir performans | ✅ (web/derleme) | Cihaz performansı karşılaştırması yok (📱). |
| Fizik/charge/çarpışma/parkur/kamera sabit | ✅ | Değişiklik yalnız `PlatformHouseView` içinde. |

### Açık maddeler — somut nedenleri
1. **Düzeltmenin iPhone etkisi ölçülmedi.**
   - Neden: düzeltme bu turda yazıldı; henüz cihaz oturumu yok.
   - Web takılmayı hiç üretmediği için web yerine geçmez.
2. **Yarım basış örneklemi zayıf** (A: 4, B: 1 yarım uçuş).
   - Neden: kullanıcı ağırlıkla tam basış oynadı ve test talimatı yarım basış sayısı istemedi (benim talimat eksiğim).
3. **Uçuş dışı UI > 25 ms** (B'de 39/8413) incelenmedi.
   - Olası kaynaklar Game Over/Play Again/kalkış. Ayıracak ölçüm: aynı sayaçta faz bazlı (STANDING/CHARGING/DEAD) dağılım; şu an yalnız uçuş ayrılıyor.
4. Kayıt videosundaki "sıfır adım" oranı A ve B'de benzer (%18/%21).
   - Bu video ölçütü takılmayı ayırmıyor. Cihaz kabulünde sayaç birincil kanıt; video yalnız destek.
5. Üretim modu Metro logu ile kesinleşmedi.
   - Etki küçük: paket içeriği curl ile doğrulanabiliyor ve doğrulandı.

### Sonraki revizyona taşınan kabul ölçütleri (R065 için)
- **K1 — performans (iPhone, düzeltilmiş kod):**
  - Sayaçlı varyant hazır: `~/Documents/Codex/carsamba-revizyon064/index-064-fix-probe.tsx` (yalnız `PERF_PROBE = true`; closure kontrolü 13/13 `houseGeom`).
  - ≥ 120 s, en az 20 tam ve **en az 15 yarım/kısa** basış.
  - Kabul:
    - uçuşta > 25 ms ≤ %0,3 uçuş karesi (B düzeyi ≈ 0);
    - "listeye yakın takılma" ≤ 2;
    - kullanıcının hissi: tam ve yarım basışta takılma yok.
  - Sayaç açık olsa da kapalı oyunla aynı ev kodu kullanılır.
- **K2 — hiza (iPhone):** aynı oturumun videosunda havada tek çizgi yok; her iniş çizgisi kendi evinin çatısında; spawn anlarında evin 1 kare geride kalması görünmüyor.
- **K3 — kalkış sıçraması:** kısa/yarım basışta ilk hareket karesinde ≥ 2,5 adım oranı A'daki 11/64 seviyesinin belirgin altında (hedef ≤ 1/20). Ölçüm R063 `analyze.py` ile.
- **K4 — korunacaklar:** fizik/charge/çarpışma/skor/parkur/RNG, zoom 0,40 / %32 çıpa / sabit render Y, R062 ev–cap hizası, overlay kapalı nihai oyun.
- **K5 — K1 başarısızsa:** kalan takılma uçuşta mı, liste değişimine yakın mı; faz bazlı sayaç ekle. Liste dışıysa Instruments (Animation Hitches + Time Profiler, hedef Expo Go). Varsayımla ikinci optimizasyon yok.

Durum: R064 **kod teslim edildi; iPhone kabulü AÇIK** (K1–K3). Yukarıdaki R064 `TESLIM_HAZIR` satırı yalnız kod/test teslimini ifade eder.
TESLIM_HAZIR: REVİZYON DENETİMİ R062–R064 — istek bazlı tablo yazıldı; açık: düzeltmenin iPhone etkisi (K1), cihaz hizası (K2), yarım basış kalkış sıçraması (K3); ölçüm varyantı hazır, oyunda overlay kapalı; commit/push/deploy yok.

## REVIZYON-064 — C videosu denetimi ve Expo zinciri onarımı (2026-10-13, `ScreenRecording_10-13-2026 15-56-00_1.MP4`, 262,4 s)
**Revizyon denetimi (kalıcı kural):** Bu video R064 dar düzeltmesinin iPhone kabulü **DEĞİL**. K1–K3 hâlâ açık.
- Kanıt:
  - Native üst bant 20 s: UI 465 kare / uçuş 189 kare. Yani uygulama 15:56'da QR ile **yeni açılmış** (video başında Kamera QR okutuyor); eski oturum devam etmiyor.
  - Buna rağmen etiket `[AB: EVLER DONDURULMUS]` (20…260 s). 260 s: uçuş 8050 kare, > 25 ms 0, liste 355, yakın 0; UI > 25 ms 43/13507.
  - Bu, B koşulunun ikinci bağımsız tekrarı (R064 B ile tutarlı); düzeltmenin ölçümü değil.
- **Zincir teşhisi (neden eski B paketi geldi):**
  1. Kullanıcının 8082 sunucusu (PID 5253, 15:12'de B için başlatılmış) manifestte telefonun gerçekten yüklediği URL'yi veriyordu: `…entry.bundle?platform=ios&dev=false&…&transform.bytecode=1&…&unstable_transformProfile=hermes-stable`.
  2. Bu URL 16:05'te hâlâ B paketini döndürdü: "EVLER DONDURULMUS" var, md5 `ee2b0efa…`. Diskteki dosya 15:35:43'ten beri düzeltilmiş sürümdü. Dosya değişikliğinden sonra 4 deneme (32 s) boyunca paket değişmedi; Metro bu paket varyantını yenilemiyordu.
  3. **Benim hatam:** Önceki teslimde "8082 yeni kodu sunuyor" doğrulaması `transform.bytecode`/`unstable_transformProfile` parametresi olmayan başka bir URL ile yapıldı. O URL güncel kodu verdi; telefonun yüklediği URL ise kontrol edilmedi. Bundan sonra doğrulama **yalnız manifestin `launchAsset.url`'si** ile yapılacak.
  4. Ek risk: Mac'in LAN adresi 192.168.1.132 → 192.168.1.104 oldu; eski QR (`exp://192.168.1.132:8082`) artık erişilemez.
  5. Ek risk: Web testlerim sırasında 15:30–15:35 arasında `app/index.tsx` kısa süre B/sayaçlı kopyalarla değiştirildi ve aynı diski kullanan 8082 bunları da gördü. C oturumu 15:56'da açıldığı için bu pencereyle ilgili değil, ama ölçüm sırasında kullanıcı sunucusunun dosyasını değiştirmemek gerekir. Bundan sonra web A/B testleri ayrı bir kopya dizinde yapılacak.
- Onarım:
  - PID 5253 durduruldu.
  - Uygulamanın Terminal panelinde (`expo 8082 iOS` sekmesi) `npx expo start --lan --port 8082 --go --no-dev --minify --clear` başlatıldı (önbellek boş, yeniden derleme). QR / adres: `exp://192.168.1.104:8082`.
  - Manifest `hostUri 192.168.1.104:8082`; `launchAsset.url` aynı bytecode/hermes-stable varyantı.
  - O URL'den indirilen iOS paketi (6 075 031 B, md5 `8a30544a…`): `EVLER DONDURULMUS` 0, `R064: EV SLOT KAPISI` 1, sayaç metni ("liste degisimi") var, `houseGeom` worklet kodu var.
- **Geçici ölçüm durumu (K1 için):**
  - `app/index.tsx` = `PERF_PROBE = true`, `HOUSE_AB_FROZEN = false` (B kesin kapalı).
  - Sayaç satırının sonuna sürüm etiketi `[R064: EV SLOT KAPISI]` eklendi (yalnız overlay metni). Ev kodu nihai oyunla aynı.
  - Kopya: `~/Documents/Codex/carsamba-revizyon064/index-064-fix-probe.tsx`.
  - **K1 ölçümü bitince `PERF_PROBE = false` yapılacak** (nihai: `index-064-fix.tsx` + etiket satırı).
- Kontroller: `closure_check_064` 13/13 `houseGeom`, `app/index.tsx` tsc 0, worklet PASS, `git diff --check` temiz. Fizik/charge/çarpışma/parkur/kamera değişmedi.
- Kullanıcı adımı (K1–K3 tek test):
  1. iPhone'da Expo Go'yu uygulama değiştiriciden tamamen kapat.
  2. Kamerayla `expo 8082 iOS` sekmesindeki **yeni** QR'ı okut (ya da Expo Go'da `exp://192.168.1.104:8082`).
  3. Sayacın sonunda `[R064: EV SLOT KAPISI]` yazdığını ve ilk satırın küçük sayılardan başladığını gör. `EVLER DONDURULMUS` görürsen dur.
  4. Ekran kaydıyla ≥ 120 s oyna: en az 20 tam, en az 15 yarım/kısa basış.
  5. Kaydı gönder.
REVIZYON-064 C denetimi — ENGEL değil, ÖLÇÜM BEKLENİYOR: C videosu B'nin tekrarı, kabul değil; 8082 bayat bytecode paketi sunuyordu (benim doğrulamam yanlış URL'yi kontrol etmişti) ve IP değişti; sunucu --clear ile yeni IP'de yeniden açıldı, telefonun yükleyeceği paket düzeltme + sayaç + B kapalı olarak doğrulandı; K1–K3 açık; commit/push/deploy yok.

## REVIZYON-065 (2026-10-13) — R064 dar düzeltmesi iPhone'da BAŞARISIZ; neden araştırması ve ayrıştırıcı sayaç
Kaynak: `ScreenRecording_10-13-2026 16-58-32_1.MP4` (183,3 s, 10027 kare; PTS medyan 16,67 ms, > 25 ms PTS boşluğu 482). Doğru paket: tüm oyunda `[R064: EV SLOT KAPISI]`, B etiketi yok.

### Bağımsız doğrulama
- Üst bant (`~/Documents/Codex/carsamba-revizyon065/videoD/ust_band.png`): Codex okumaları 30/60/90/120/150/175 s'de birebir doğru.
- Son okunabilir an (182 s): UI 8394 kare / > 25 ms 212 (> 40 ms 175) / max 179; uçuş 4958 kare / **> 25 ms 164 (%3,31)** / uçuşta liste 220 / **yakın 142**; JS > 25 ms 209.

| | A (R062, 14 ev aboneli) | B (evler donuk) | D (R064 dar düzeltme) |
|---|---|---|---|
| Uçuş kare | 4507 | 4762 | 4958 |
| Uçuşta > 25 ms | 131 (%2,9) | 0 | 164 (%3,3) |
| Liste değişimi (uçuş) | 179 | 219 | 220 |
| Yakın takılma | 119 | 0 | 142 |
| Değişim başına yakın takılma | %66 | %0 | %65 |
| Uçuş türleri (video) | 55 tam / 4 yarım / 5 kısa | 41 / 1 / 7 | 56 / 9 / 14 |
| Kalkışta ilk kare ≥ 2,5 adım | 11/64 | 1/49 | **15/79** (kısa 4/14, yarım 3/9, tam 8/56) |

- K2 hiza: 14–182 s arasında 14 s aralıklı 13 karede (`videoD/hiza_montaj.png`) her iniş yüzeyi kendi evinin çatısında, havada çizgi yok. **Kare düzeyinde (spawn anı) doğrulanmadı.**

### Denetim — istek bazlı durum
| İstek | Durum | Kanıt / neden |
|---|---|---|
| R064 K1: uçuşta > 25 ms ≤ %0,3, yakın ≤ 2 | ✗ BAŞARISIZ | %3,31; yakın 142. Düzeltme değişim başına takılma oranını değiştirmedi (%66 → %65). |
| R064 K2: hiza (cihaz) | ◐ | 13 örnek karede hizalı; spawn anında kare düzeyinde doğrulanmadı. |
| R064 K3: kısa/yarım kalkış sıçraması ≤ 1/20 | ✗ | 7/23 kısa+yarım; toplam 15/79. B'de 1/49, yani kalkış sıçraması da ev güncellemesiyle ilişkili görünüyor. |
| K1 test koşulu (≥ 120 s, ≥ 20 tam, ≥ 15 yarım/kısa) | ✅ | 183 s; 56 tam, 23 yarım/kısa. |
| R064 düzeltmesi "yalnız değişen evler" (kod) | ✅ kod / ✗ etki | Kod istenen şeyi yapıyor (cihazda hiza bozulmadı), ama takılmayı gidermiyor. |
| Önceki R064 TESLIM_HAZIR | geçersiz (performans için) | Cihaz kanıtı olmadan verilmişti; bu kayıtla performans iddiası düşürüldü. |

### Neden etkisiz oldu — önceki varsayım ve test yöntemi açığı
- **Önceki varsayım (yanlış):** maliyet, liste değişiminde yeniden stillenen ev sayısıyla (14 × 13) orantılıdır; değişmeyen evleri susturmak takılmayı giderir.
- **Cihaz sonucu bunu çürütüyor:**
  - D'de değişim başına yalnız ~1,9 ev yazılıyor (web sayımı: 784 → 106 houseStyle çalışması), ama değişim başına takılma oranı A ile aynı (%65–66).
  - Maliyet, değişmeyen 12 evin (R062'de yalnız transform dizisi yeni olduğu için yeniden gönderilen, değerleri aynı stiller) güncellenmesinde değil. **Gerçekten değişen evin güncellenmesinde.** Bu, A ve D'de var, B'de yok.
- **Test yöntemi açıkları:**
  1. B tek değişkenliydi ama iki şeyi birlikte kaldırdı: değişmeyen evlerin boş güncellemesi ve değişen evin gerçek güncellemesi. Ben bunu "14 evin tamamı" diye yorumladım; B bu iki payı ayırmıyordu.
  2. Web'deki karşılaştırma ölçütü (mapper çalışma sayısı) JS iş miktarını ölçtü; native commit/düzen/mount maliyetini ölçmedi. Web takılmayı hiç üretmediği için web metriği düzeltmenin etkisini kanıtlayamazdı.
  3. Cihazda ölçmeden `TESLIM_HAZIR` yazdım.
- **Kod kanıtı (Reanimated 4.5.1):**
  - `staticFeatureFlags`: `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS: false`. Bu durumda her `updateProps` `performOperations → commitUpdates` yolundan gidiyor: shadow tree klonu, Yoga düzeni, mount. Bayrak Expo Go'nun derlenmiş native kodunda; Expo Go'da değiştirilemez.
  - Değişen bir evin güncellemesi düzen özellikleri içeriyor: kök width; facade top; 3 kolon left/top; çatı bandı width/height; kırpma left/top; kalça çizgisi left/height; oluk top/width.
  - Bu ev alt ağacı derin: 2200 pt yüksek `overflow: hidden` facade, 3 LinearGradient, 3 görsel, döndürülmüş kırpma maskeleri.
  - Görünme/kaybolmada evin genişliği 0 ↔ fw ve opaklığı 0 ↔ 1 arasında değişiyor.
  - B'de cap'ler de her değişimde width içeren güncelleme yapıyordu ve takılma yoktu. Yani "bir düzen commit'i olması" tek başına yetmiyor; maliyet ev alt ağacına özgü. **Hangi parçası olduğu henüz kanıtlanmadı.**
- Instruments: Xcode var ama lisans kabul edilmemiş (`xctrace` çalışmıyor; `sudo xcodebuild -license` kullanıcı işlemi). Ayrıca App Store Expo Go'su hata ayıklanabilir olmadığından Time Profiler'ın işleme bağlanması büyük olasılıkla mümkün değil. Bu yüzden uygulama içi ayrıştırıcı sayaç kullanıldı.

### Uygulanan ayrıştırıcı ölçüm (R065 sayacı; ev/oyun davranışı aynı)
- `PERF_PROBE` içinde yeni sayaçlar:
  - **faz**: > 25 ms takılmaları bekle / şarj / uçuş / ölü ayrımı;
  - **uçuştaki takılmanın önceki karedeki olayı**: ev-görün (slot boş → geometri), ev-kaybol, ev-kay/boy (geometri → geometri), ev yazmayan liste değişimi, olaysız;
  - her olay türünün uçuştaki sayısı (oran = takılma/olay).
- Ev etiketi reaction'ın `react` tarafında; mapper girdisi değil. `closure_check`: 13/13 stil `houseGeom`, prepare yalnız `platforms`.
- Gösterge etiketi `[R065: FAZ/EV OLAY SAYACI]`.
- Web 8083 (10 × 600 ms): uçuşta 40 liste değişimi → 25 ev-görün, 15 ev-kaybol, 20 ev-kay/boy olayı; ev yazmayan liste değişimi 0. Hiza: 2547 kare, 37778 cap, 0 hizasız.
- Kontroller: `app/index.tsx` tsc 0, worklet PASS, iOS export çıkış 0, `git diff --check` temiz.
- 8082 (`expo 8082 iOS` sekmesi, 192.168.1.104) manifest `launchAsset` paketi: `FAZ/EV OLAY` 1, `EV SLOT KAPISI` 0, `EVLER DONDURULMUS` 0.
- Fizik/charge/çarpışma/parkur/RNG/kamera değişmedi.
- Yedekler:
  - `~/Documents/Codex/carsamba-revizyon065/yedek/index-064-fix-probe.tsx` (önceki hâl);
  - `index-065-probe.tsx` (şimdiki);
  - nihai oyun için `PERF_PROBE = false`.
- Yeni tahmini optimizasyon yapılmadı.

### Yorum kuralı (bir sonraki iPhone kaydı için)
- Takılmalar **ev-görün ve ev-kaybol** olaylarında yüksek oranlı, ev-kay/boy olaylarında düşükse: maliyet görünürlük geçişinde (genişlik 0 ↔ fw, opaklık, alt ağacın ilk düzeni). Ekranda olmayan kaybolma da takılıyorsa maliyet çizim değil, commit/düzen tarafında.
- Üçü de benzer oranlıysa: maliyet herhangi bir düzen değişikliğinde ev alt ağacının yeniden düzenlenmesinde.
- "Olaysız" takılmalar baskınsa: ev dışı bir neden var; bu durumda faz satırına bakılır.

### Kullanıcı kararı gerekebilecek geniş seçenekler (uygulanmadı)
Sayaç sonucu ev alt ağacının düzen maliyetini doğrularsa:
1. **Expo Go içinde kal, evleri düzensiz güncelle:**
   - Ev alt ağaçları bir kez sabit boyutta kurulur; spawn/cleanup'ta yalnız transform/opacity (düzen dışı özellik) değişir. Örneğin genişlik sınıfları ve kırpma transform ile yapılır.
   - Orta ölçekli görsel yeniden yapılanma; R062 hizası yeniden doğrulanmalı.
2. **Geliştirme yapısına (expo-dev-client) geç:**
   - Instruments/Time Profiler ile gerçek profil alınabilir; Reanimated native bayrakları (`IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS` vb.) denenebilir.
   - Apple geliştirici kurulumu ve Xcode lisansı gerekir; iş akışı değişir.
3. **Evleri tek bir çizim yüzeyinde (ör. Skia) çizmek:** en büyük değişiklik; ayrıca kanıt gerektirir.

### Sonraki kabul ölçütleri (taşınan)
- **K1:** Uçuşta > 25 ms ≤ %0,3 ve yakın takılma ≤ 2; ≥ 120 s, ≥ 20 tam + ≥ 15 yarım/kısa. Şimdilik açık; önce neden ayrımı yapılacak.
- **K1a (bu tur):** R065 sayacıyla iPhone kaydında üç olay türünün takılma/olay oranı ve faz dağılımı okunur. Neden sınıfı yukarıdaki kurala göre seçilir. Seçilen sınıf için **tek** düzeltme seçeneği kullanıcıya sunulur.
- **K2:** Spawn anında kare düzeyinde hiza: ilk görünen evin çatısı ilk karesinde cap ile aynı yerde.
- **K3:** Kısa+yarım kalkış sıçraması ≤ 1/20.
- **K4:** Fizik/charge/çarpışma/parkur/RNG/kamera ve R062 hizası korunur; nihai oyunda gösterge kapalı.
REVIZYON-065 ENGEL değil, ÖLÇÜM BEKLENİYOR — R064 dar düzeltmesi iPhone'da başarısız (uçuş %3,31, değişim başına takılma A ile aynı); neden: maliyet değişen evin native güncellemesinde, sayı ölçeğinde değil; ayrıştırıcı faz/ev-olay sayacı eklendi, telefona giden paket doğrulandı; K1–K3 açık; commit/push/deploy yok.

## REVIZYON-066 (2026-10-13) — R065 sayacı: maliyet "ev görünme" olayında; kök neden adayı expo-linear-gradient CPU yeniden çizimi; tek değişkenli dar deney
Kaynak: `ScreenRecording_10-13-2026 17-38-22_1.MP4` (182,5 s, 9890 kare). Etiket `[R065: FAZ/EV OLAY SAYACI]` doğru. Kullanıcı: titreme sürüyor.

### R065 isteklerinin denetimi
| İstek | Durum | Kanıt / neden |
|---|---|---|
| Önceki videoyu bağımsız analiz (basış türü, kalkış, hiza) | ✅ | R065 kaydı (D videosu). |
| Neden etkisiz — varsayım ve yöntem açığı | ✅ | R065 kaydı; bu tur sayaçla doğrulandı (maliyet değişen evde). |
| Ayrıştırıcı ölçüm (faz / ev olayı) | ✅ cihaz | Bu video. |
| Instruments | ✗ | Xcode lisansı kabul edilmemiş (`sudo xcodebuild -license`); App Store Expo Go'su Time Profiler'a muhtemelen kapalı. Değişmedi. |
| K1 (uçuş > 25 ms ≤ %0,3, yakın ≤ 2) | ✗ | 190/5117 = %3,7; yakın 155. Kod bilerek değişmemişti (yalnız sayaç). |
| K1a (olay türü oranları) | ✅ | Aşağıda. |
| K2 kare düzeyinde hiza | ◐ | 13 örnek karede hizalı (`videoE/hiza_montaj.png`); spawn anında kare düzeyi hâlâ yok. Spawn sağ kenarın 500 birim ötesinde ekran dışı olduğu için evin ilk karesi ekranda görülemez; ölçüt aşağıda yeniden tanımlandı. |
| K3 kısa/yarım kalkış sıçraması ≤ 1/20 | ✗ | kısa 4/10, yarım 12/21, tam 7/53. |
| Overlay nihai oyunda kapalı | ⏸ ölçüm sürüyor | `PERF_PROBE = true`, ölçüm turu. |

### Bağımsız sayım (üst bant `videoE/ust_band.png`)
| t | Uçuş kare | > 25 ms | Liste | Yakın | ev-görün | ev-kaybol | ev-kay/boy | olaysız |
|---|---|---|---|---|---|---|---|---|
| 20 s | 98 | 5 | 4 | 3 | 2/2 | 1/2 | 0/1 | 2 |
| 60 s | 1270 | 60 | 69 | 48 | 36/36 | 11/35 | 0/20 | 13 |
| 120 s | 3091 | 124 | 151 | 101 | 76/78 | 23/75 | 0/45 | 25 |
| 180 s | 5053 | 190 | 232 | 154 | 117/119 | 33/115 | 0/65 | 40 |
| 182,5 s | 5117 | 190 | 232 | 155 | 117/119 | 33/115 | 0/65 | 40 |

- Uçuş takılmalarının dökümü tutarlı: 117 + 33 + 0 + 0 + 40 = 190.
- Faz: bekle 44 / şarj 1 / uçuş 190 / ölü 0; toplam 235 = UI > 25 ms.

### Eşleştirme mantığının denetimi
- **Zaman yönü:**
  - Kare N'nin geri çağrısında spawn/cleanup `platforms`'u değiştirir (`pListFrame = N`).
  - Mapper'lar aynı karede, geri çağrılardan sonra çalışır; ev reaction'ı `pHouseFrame = N` yazar.
  - Takılma, kare N+1'in geri çağrısının **başında** `timeSincePreviousFrame` ile ölçülür. Bu, kare N'nin mapper/commit/mount işini içeren aralıktır; koşul `pFrames − pHouseFrame ≤ 1` pratikte yalnız "fark = 1" olur.
  - Olay, ölçülen uzun aralıktan **önce** oluyor.
- **Ters nedensellik:**
  - Uzun bir aralık (N−1→N) büyük dt ile kare N'de spawn'ı tetikleyebilir. Ama o takılma kare N'de ölçülür ve N−1'in olayına bakar, kendi sonucuna değil.
  - Uzun karenin olayı tetiklemesi bu yüzden eşleşmeyi şişiremez.
  - 117/119 (%98) "olaydan sonraki aralık uzun" demektir. Olaysız karelerde taban oran 40 / ~4880 ≈ %0,8.
- **Aynı karede çakışma (önemli sınır):**
  - Öncelik görün > kaybol > kay/boy. Spawn'da yeni ev görünür ve sol komşunun kalça payı (r) değişir; cleanup'ta ev kaybolur ve sağ komşu değişir.
  - Bu yüzden "kay/boy" olayları neredeyse hep görün/kaybol ile aynı karede; **"ev-kay/boy 0/65" boyutlanmanın ucuz olduğunu KANITLAMAZ.**
  - Kaybol karelerinde de bir komşu boyutlanıyor: %29 oran "kaybol + komşu boyutlanması"dır.
- Ortak neden ayrımı: spawn'ın kendisi (parkur üretimi, cap güncellemesi) B'de de vardı ve takılma 0'dı. Takılma ev görselinin güncellenmesine bağlı.
- Ekran dışı: spawn görünen sağ kenarın 500 dünya birimi ötesinde, cleanup sol kenarın 260 birim gerisinde. Görünme/kaybolma ekran dışında oluyor; maliyet ekrana piksel çizmek değil.

### Kök neden adayı (kod kanıtı)
- `expo-linear-gradient` 57.0.1 iOS (`ios/LinearGradientLayer.swift`):
  - `CAGradientLayer` değil; `needsDisplayOnBoundsChange = true`.
  - Her sınır (bounds) değişiminde `display()` → `UIGraphicsBeginImageContextWithOptions(bounds.size, …, 0.0)` ile gradyanı **ana thread'de CPU'da** ekran ölçeğinde (3×) bitmap'e çiziyor.
  - Boyut 0 ise çizimi atlıyor.
- Ev cephesindeki iki gradyan 2200 pt yüksek, genişlik evin %18 / %28'i. Örneğin fw ≈ 300 birimde (54 + 84) × 3 px × 6600 px ≈ 2,7 Mpx (~11 MB). Ebeveyn ölçeği (zoom 0,40) bitmap boyutunu küçültmüyor.
- Desen bu mekanizmayla birebir uyumlu:
  - **Görün %98:** Boş slot genişlik 0 → fw; iki dev gradyan sıfırdan çiziliyor, komşu da yeniden çiziliyor.
  - **Kaybol %29:** Giden evin gradyanları 0 boyuta iniyor (çizim yok); yalnız komşu yeniden çiziliyor.
  - **B %0:** Ev boyutları hiç değişmiyordu.
  - **R064 düzeltmesi etkisiz:** Değişen ev yine yeniden boyutlanıyordu.
- Uyarı: Expo Go native modülü derlenmiş hâliyle geliyor; node_modules sürümüyle aynı kod varsayıldı (SDK eşleşmesi).
- **Bu bir aday; cihaz deneyi kanıtlayacak.**

### Tek değişkenli dar deney (uygulandı, geri alınabilir)
- `HOUSE_GRAD_FIXED = true` (yeni bayrak; `false` = R065 düzeni).
- Üç cephe gradyanı (ışık, gölge, saçak) sabit 16 birimlik bir kutuda çiziliyor. Evin genişliği bu kutuya yalnız `scaleX` transform'u olarak geçiyor; düzen özelliği değil. Böylece gradyan layer'larının sınırı hiç değişmiyor ve yeniden çizim olmuyor.
- Yatay doğrusal gradyanın gerilmesi görüntüyü değiştirmez. Saçak dikey gradyan; yatay gerilmesi de aynı.
- Ev geometrisi, cap, fizik, charge, çarpışma, parkur/RNG, kamera değişmedi.
- R065 sayacı aynı (karşılaştırılabilir). Etiket `[R066: GRADYAN SABIT KUTU]`.
- Kontroller:
  - Web 8083 sabit tohum: her görünür evde gradyan kutuları eski yüzde düzeniyle aynı yer/boyutta, en büyük fark **0,004 px** (`grad_box_web.py`, 4 sahne × 7 ev).
  - Hiza 2456 kare / 36522 cap, 0 hizasız.
  - `closure_check` 16/16 stil `houseGeom`.
  - `app/index.tsx` tsc 0, worklet PASS, iOS export çıkış 0, Play Again 5/5 hata yok, `git diff --check` temiz.
- 8082 (`expo 8082 iOS` sekmesi, 192.168.1.104) manifest `launchAsset` paketi: `GRADYAN SABIT KUTU` 1, `EVLER DONDURULMUS` 0, sayaç var.
- Yedekler (`~/Documents/Codex/carsamba-revizyon066/`):
  - `yedek/index-065-probe.tsx` (önceki);
  - `index-066-gradfix-probe.tsx` (şimdiki).
  - Geri alma: `HOUSE_GRAD_FIXED = false`.

### iPhone test planı ve kabul ölçütleri
Aynı koşul: Expo Go'yu tamamen kapat, 8082 QR'ı, ≥ 150 s, ≥ 20 tam + ≥ 15 yarım/kısa basış, ekran kaydı.
- **K1 (performans):** uçuşta > 25 ms ≤ %0,3 uçuş karesi ve yakın takılma ≤ 2.
- **K1b (mekanizma):** ev-görün takılma oranı %98 → ≤ %5 ve ev-kaybol %29 → ≤ %5.
  - K1b geçer ama K1 geçmezse kalan neden "olaysız"/diğer sınıflarda aranır.
  - K1b geçmezse gradyan hipotezi çürür. Sonraki aday ev alt ağacının düzen commit'i olur; bunun için önceden yazılmış seçenekler aşağıda.
- **K2 (hiza):** Spawn ekran dışında olduğundan ölçüt: her yeni evin ekrana **girdiği** ilk karelerde çatı ve cap aynı konumda. Kayıtta yeni evin sağ kenardan girdiği en az 5 an kare kare incelenir. Ek ölçüt: gradyan ışık/gölge şeritleri evin kenarlarında, kaymasız.
- **K3:** kısa+yarım kalkış sıçraması ≤ 1/20 (R065: 16/31). Ölçüm `analyze.py`.
- **K4:** fizik/charge/çarpışma/parkur/RNG/kamera ve R062 hizası korunur; nihai oyunda `PERF_PROBE = false`.
- **Kullanıcı hissi:** titreme yok.

### Deney başarısız olursa geniş seçenekler (kullanıcı kararı; uygulanmadı)
1. **Ev alt ağacını sabit boyutlu kurmak** (Expo Go'da kalır): tüm ev parçaları bir kez sabit genişlikte; ev farkı scaleX/translate ile.
   - Bedel: çatı/kolon dokuları gerileceği için görünüm değişir.
   - Orta iş; hiza yeniden doğrulanır.
2. **Geliştirme yapısı (expo-dev-client):**
   - Instruments, Reanimated native bayrakları ve native modül sürüm kontrolü mümkün olur.
   - Bedel: Apple geliştirici hesabı ve Xcode lisansı; her native değişiklikte yeniden derleme; QR akışı değişir.
3. **Evleri tek bir çizim yüzeyinde (Skia) çizmek:**
   - Bedel: büyük yeniden yazım ve yeni bağımlılık; hiza ve görsel yeniden kabul.
REVIZYON-066 ENGEL değil, ÖLÇÜM BEKLENİYOR — R065 sayacı takılmayı ev-görün olayına bağladı (117/119, taban %0,8; zaman yönü doğru, çakışma sınırı kayıtlı); kök neden adayı expo-linear-gradient'in boyut değişiminde CPU bitmap yeniden çizimi; tek değişkenli HOUSE_GRAD_FIXED deneyi uygulandı (web görsel fark 0,004 px, hiza 0); K1/K1b/K2/K3 iPhone'da açık; commit/push/deploy yok.

## REVIZYON-066 — iPhone sonucu (2026-10-14, `ScreenRecording_10-14-2026 12-11-21_1.MP4`, 215,5 s, 12 503 kare)
Kod değişmedi. Etiket `[R066: GRADYAN SABIT KUTU]` tüm oyunda. Kanıt klasörü `~/Documents/Codex/carsamba-revizyon067/videoF/`.

### Bağımsız sayaç (üst bant `ust_band.png`)
| t | UI kare / > 25 ms | Uçuş kare / > 25 ms | Liste | Yakın | ev-görün | ev-kaybol | ev-kay/boy | olaysız | JS > 25 ms |
|---|---|---|---|---|---|---|---|---|---|
| 30 s | 1201 / 4 | 618 / 0 | 31 | 0 | 0/16 | 0/15 | 0/11 | 0 | 31 |
| 60 s | 2762 / 4 | 1569 / 0 | 79 | 0 | 0/41 | 0/38 | 0/23 | 0 | 76 |
| 120 s | 6168 / 4 | 3483 / 0 | 173 | 0 | 0/89 | 0/86 | 0/39 | 0 | 162 |
| 212 s | 11350 / 4 | 6598 / 0 | 289 | 0 | 0/151 | 0/142 | 0/74 | 0 | 287 |
| 215 s | 11508 / 4 | 6720 / 0 | 295 | 0 | 0/154 | 0/145 | 0/77 | 0 | 292 |

- UI > 25 ms toplam 4; hepsi "bekle" fazında, max 72 ms.
- R065 aynı ölçütle: uçuş 190/5117, ev-görün 117/119, ev-kaybol 33/115.

### İstek bazlı denetim
| Madde | Durum | Kanıt / sınır |
|---|---|---|
| K1 uçuş > 25 ms ≤ %0,3, yakın ≤ 2 | ✅ cihaz | 0/6720, yakın 0 (R065: %3,7 / 155). |
| K1b ev-görün/kaybol takılma ≤ %5 | ✅ cihaz | 0/154, 0/145 (R065: %98 / %29). Gradyan kök neden adayı cihazda doğrulandı: tek değişken `HOUSE_GRAD_FIXED`. |
| K2 yeni ev ekrana girişte çatı–cap hizası | ✅ örneklem / ◐ tam kapsam | Uzun uçuşlardan 14 an × 4 kare (`k2_a.png`, `k2_b.png`; 10,6–123,4 s): sağ kenardan giren her evde çatı ve gövde birlikte; havada tek cap çizgisi yok. Her giriş karesi incelenmedi. Video küçültmesinde 8 pt'lik cap ince; çatı üstüyle 1–2 px'lik fark bu ölçekte ayırt edilemez. |
| K3 kısa/yarım kalkış ≥ 2,5 adım ≤ 1/20 | ◐ ölçüt sınırında | Aşağıda; yöntem önceki videolardan farklı, doğrudan karşılaştırılamaz. |
| Kullanıcı hissi (titreme yok) | 📱 açık | Kullanıcı beyanı yok. Video sınırı aşağıda. |
| Nihai oyunda overlay kapalı | ⏸ | Ölçüm turu; `PERF_PROBE = true` duruyor. Kabul sonrası `false`. |
| Fizik/charge/çarpışma/parkur/RNG/kamera | ✅ | R066'da yalnız ev gradyan görünümleri değişti. |

### K3 yöntemi ve sonucu
- Tam çözünürlüklü LK'nin tüm videoda çalıştırılması kullanıcı isteğiyle durduruldu (9 dk, sonuç yok).
- Yerine:
  1. 1/6 ölçekte ev bandı `phaseCorrelate` ile hızlı segmentleme (`fast.py`, 141 s);
  2. süresi ≥ 0,2 s ve adımı ≥ 3 px olan 37 kısa/yarım aday;
  3. her adayın kalkışı çevresinde −3…+10 karede eski tam çözünürlük LK yöntemi (`k3.py`, `k3.json`).
- Sonuç:
  - 37 adaydan 22'sinde pencere içinde hareket bulundu; 2'sinde adım tahmini geçersiz (1–2 px). **Geçerli 20 kalkışta ilk kare ≥ 2,5 adım: 1/20** (206,29 s; 33 ms PTS boşluğuyla çakışıyor).
  - Önceki ölçümler: R065 16/31, R064 D 7/23 (kısa+yarım).
- Sınırlar:
  - 15 aday pencerede hareketsiz çıktı. Düşük çözünürlüklü segmentlemenin zamanlaması kaydı; seçim önyargılı olabilir.
  - Tam videonun bütün kalkışları sayılmadı.
  - **K3 ölçüt eşiğinde (1/20) ve kısmi örneklemli; tam kabul için açık.**
- **Ek bulgu (öznel akıcılık için önemli):**
  - Uçuş içinde ve kalkışta yaygın "0 adım + 2 adım" deseni var (ör. 12,4 → 0 → 24,8 px), PTS düzenli 16,7 ms.
  - Aynı dönemde uygulama UI sayacı uçuşta tek > 25 ms kare göstermiyor.
  - Olası nedenler (ayrılmadı):
    - ProMotion (120 Hz) ekranda 60 Hz güncellenen oyun ile 60 fps ekran kaydının faz vuruşu;
    - uygulama karesinin compositor'a geç teslimi (UI geri çağrısı zamanında ama sunum kaçmış).
  - Video bu ikisini ayıramaz; kayıt "yinelenen kare" gösterse bile bu ekranda görülen titreme kanıtı değildir. Kullanıcının gözle değerlendirmesi gerekir.
- JS sayacı: JS > 25 ms 292/12128 (%2,4) ve UI'dan bağımsız artıyor (R065'te UI ile birlikte artıyordu). Oyun hareketi UI thread'de olduğu için UI karesini etkilemiyor. Kaynak (ör. gösterge metninin 500 ms'lik React güncellemesi) incelenmedi; sayaç kapanınca yeniden ölçülmeli.

### Önceki revizyon açıklarının durumu
- R064 K1 (başarısız) ve R065 K1/K1b: kök neden expo-linear-gradient'in boyut değişiminde CPU bitmap yeniden çizimi. R066 ile kapandı.
- R064'teki "14 evin hepsi" varsayımı yanlıştı (R065 kaydı).
- R063/R064 kalkış sıçraması: R066'da hedefli örneklemde 1/20. B ve R066 düzeyleri birbirine yakın; ev gradyan çizimiyle ilişkili olduğu destekleniyor, ama yöntem farkı nedeniyle kesin değil.
- K2 spawn ilk karesi tanımı R066'da "ekrana giriş" olarak düzeltildi; örneklem düzeyinde geçti.

### Açık kabul ölçütleri (taşınan)
- **K3 tam:** Aynı tam çözünürlük yöntemiyle en az 30 kısa/yarım kalkışta ≥ 2,5 adım ≤ 1/20. Daha hızlı yol: kalkış anlarını uygulama sayacından almak (kod değişikliği; kullanıcı onayıyla).
- **His:** Kullanıcı ekranda (kayıt kapalıyken de olabilir) titreme görmüyor. Görüyorsa, 120 Hz / 60 Hz sunum farkını ayırmak için tek değişkenli bir deney önerilir (ör. kayıt açık/kapalı his karşılaştırması ya da display link hızı ölçümü). Fizik/kamera değişmez.
- **Kapanış:** Kabul sonrası `PERF_PROBE = false`. `HOUSE_GRAD_FIXED = true` kalır; `HOUSE_AB_FROZEN` ve teşhis kodunun temizliği ayrı ve onaylı bir adım.
TESLIM_HAZIR: REVIZYON-066 — iPhone'da K1 (uçuş > 25 ms 0/6720) ve K1b (ev-görün 0/154, ev-kaybol 0/145) geçti, K2 örneklemde geçti (14 giriş anı × 4 kare); K3 hedefli 20 kalkışta 1/20 (eşikte, kısmi örneklem) ve kullanıcı hissi açık; kod değişmedi; commit/push/deploy yok.

## REVIZYON-067 (2026-10-14) — kalan mikro-titreme: kullanıcı beyanı ve tek değişkenli A/B (gösterge açık / kapalı)
### R066 kabul denetiminin açıkları ve yeni beyan
- **Kullanıcı beyanı:** Gerçek oynayışta, ekran kaydı kapalıyken de zaman zaman küçük titremeler görülüyor. Bu, R066'daki "his açık" maddesini **başarısız** yapıyor.
- R066 sayacının ölçtüğü şey: UI geri çağrıları arasında > 25 ms aralık. Uçuşta 0/6720 olması 16,7 ms'nin altındaki/üstündeki küçük düzensizlikleri (ör. 20–25 ms kareler, sunumu kaçan kareler) **ölçmez.** Bu sonuç kalan mikro-titremeyi inkâr etmez.
- Açık maddeler:
  - K3 eşikte ve kısmi örneklem (1/20);
  - K2 tam kapsam değil;
  - kullanıcı hissi başarısız;
  - videoda düzenli PTS ile "0 + 2 adım" deseni (neden ayrılmadı);
  - JS > 25 ms 292 (gösterge kaynaklı olabilir; ölçülmedi).
- Korunan: `HOUSE_GRAD_FIXED = true` (R066 ağır takılma düzeltmesi), fizik/charge/çarpışma/parkur/RNG/kamera, R062 hizası.

### Deney (tek değişken)
- A = R066 paketi (`PERF_PROBE = true`): 5 satırlık gösterge, 500 ms `setTxt` React güncellemesi, JS rAF ölçüm döngüsü, UI-thread sayaçları ve ev olay etiketleri.
- B = aynı kod, `PERF_PROBE = false`.
  - Gösterge, `setTxt`, JS rAF döngüsü ve tüm UI-thread sayaçları kapalı.
  - Tek ekleme, paketi tanımak için bir kez çizilen sabit etiket `R067-B: SAYAC KAPALI` (hiç güncellenmez).
  - `HOUSE_GRAD_FIXED = true` aynı.
- Kare aralığı histogramı (8/16/24 ms) bu A/B'ye **eklenmedi**: ayrı bir ölçüm değişkeni olur ve B'nin "ölçüm yükü yok" koşulunu bozar. B sonucuna göre sonraki adım olarak planlanacak.
- Fark yalnız `app/index.tsx`: `PERF_PROBE` satırı, `BUILD_TAG` sabiti ve etiket görünümü (11 satır).
- Yedekler (`~/Documents/Codex/carsamba-revizyon067/`):
  - `yedek/index-066-A-overlay-on.tsx` (A);
  - `index-067-B-overlay-off.tsx` (B).
  - Geri alma: `PERF_PROBE = true`.
- Kontroller:
  - `app/index.tsx` tsc 0, worklet PASS, `closure_check` 16/16 `houseGeom`, iOS export çıkış 0, `git diff --check` temiz.
  - Web 8083: etiket görünüyor, gösterge yok; hiza 2458 kare / 36546 cap 0 hizasız; gradyan kutu farkı ≤ 0,004 px; Play Again 5/5 hata yok.
- Telefona giden paket (8082, PID 4929, `exp://192.168.1.105:8082`, manifest `launchAsset` bytecode/hermes-stable URL'si, md5 `7f269122…`):
  - `R067-B: SAYAC KAPALI` 1;
  - gösterge metinleri (`liste degisimi`, `ev-gorun`, `GRADYAN SABIT KUTU`) 0;
  - `EVLER DONDURULMUS` 0;
  - `houseLightFixed`/`houseShadeFixed` var, `houseGeom` var.
  - `/status` 200.

### Test ve kabul
- Kullanıcı adımı: Expo Go'yu tamamen kapat → 8082 QR (`expo 8082 iOS` sekmesi) → sol üstte yalnız `R067-B: SAYAC KAPALI` yazmalı (sayaç satırları yok). Kayıt kapalı 2–3 dk oyna; sonra ister kayıtla ≥ 120 s, ≥ 20 tam + ≥ 15 yarım/kısa basış.
- Kabul:
  - **His:** B'de küçük titreme A'ya göre belirgin azalmış ya da yok (kullanıcı beyanı).
  - **K3:** kısa/yarım kalkışta sıçrama ≤ 1/20.
  - **K2:** yeni evin girişinde çatı–cap hizası.
  - **K4:** fizik/kamera/parkur aynı.
- B'de sayaç olmadığı için takılma sayıları ölçülmez; B'nin kanıtı his + video.

### B işe yaramazsa — sonraki ölçüm planı (bugün kanıtlanmış neden DEĞİL)
1. **Kare aralığı histogramı** (ayrı değişken):
   - UI geri çağrısında `timeSincePreviousFrame` için ≤ 12 / 12–20 / 20–25 / > 25 ms kovaları ve ardışık uzun-kısa çiftleri.
   - Ekranda yeniden çizim yapmadan tutulur; yalnız Game Over ekranında bir kez gösterilir.
   - Amaç: 120 Hz display link'te 8,3 ms'lik aralıkların ve 60 Hz'te 16,7 / 33 ms dağılımının görülmesi.
2. **120 Hz / 60 Hz ayrımı:** Expo Go'da `CADisableMinimumFrameDurationOnPhone` ve ProMotion durumu histogramdan okunur.
   - Kare aralıkları 8,3 ms katlarında dağınıksa (8/16/25 karışık), oyun hızı ekran yenilemesiyle hizalanmıyor demektir.
   - Bu durumda bir sonraki deney: aynı fizik adımıyla yalnız sunum düzgünleştirmesi ya da sabit 60 Hz kilidi. Kullanıcı onayıyla.
3. **Geç compositor teslimi:** UI geri çağrısı zamanında olduğu hâlde ekrana geç düşen kareler uygulama içinden ölçülemez. Ancak Instruments "Animation Hitches" ile ayrılır: Xcode lisansı + bağlı iPhone; Expo Go App Store derlemesinde kısıtlı olabilir. Gerekirse expo-dev-client kararı (kullanıcı onayı).
REVIZYON-067 ENGEL değil, ÖLÇÜM BEKLENİYOR — kullanıcı kayıt kapalıyken de mikro-titreme görüyor (R066 his maddesi başarısız; UI > 25 ms 0 bunu dışlamaz); tek değişkenli B = gösterge/ölçüm kapalı (`R067-B: SAYAC KAPALI`) hazır ve telefona giden paket doğrulandı; HOUSE_GRAD_FIXED korunuyor; commit/push/deploy yok.

## REVIZYON-068 (2026-10-14) — R067-B sonucu ve Game Over'da gösterilen kare/sıçrama tanılaması
### Denetim
| Madde | Durum | Kanıt / sınır |
|---|---|---|
| R066 ağır takılma düzeltmesi (`HOUSE_GRAD_FIXED = true`) | ✅ korunuyor | Kodda ve 8082 paketinde `houseLightFixed`/`houseShadeFixed` var. |
| R067-B: gösterge kapalıyken his | ✗ (kullanıcı beyanı) | Gerçek oynayışta titreme sürüyor. Göstergenin (500 ms `setTxt`, JS rAF, UI sayaçları) kaldırılması titremeyi gidermedi. |
| R067-B paketinin telefonda açıldığı | ◐ | Sunucu tarafında doğru: 2026-10-14'te 8082 (PID 4929, `exp://192.168.1.105:8082`) manifest `launchAsset` paketi md5 `7f269122…`, `R067-B: SAYAC KAPALI` 1, gösterge metinleri 0. **Telefonda etiketin görüldüğü kullanıcıdan doğrulanmadı.** |
| R066 K2 / K3 | ◐ | Örneklem düzeyinde (K2 14 an × 4 kare; K3 hedefli 20 kalkışta 1/20). Tam kapsam yok. |
| Mikro-titreme nedeni | ✗ bilinmiyor | UI > 25 ms 0/6720 alt-eşik düzensizlikleri ölçmüyor. Video "0 + 2 adım" deseni neden olarak ayrılmadı. 120/60 Hz ve geç compositor teslimi **hipotez**. |

### R068 ölçüm yöntemi (kod; oyun davranışı aynı)
- `FRAME_DIAG = true` (yeni bayrak). `PERF_PROBE = false` (R067-B ile aynı). `HOUSE_GRAD_FIXED = true`. Etiket `BUILD_TAG = "R068-DIAG"`: bir kez çizilen sabit metin.
- Mevcut frame callback'in sonunda, `camXR` güncellemesinden sonra:
  1. **Uçuş kare aralığı kovaları** (`timeSincePreviousFrame`): ≤ 12 / 12–20 / 20–25 / > 25 ms.
  2. **"bekle + sıçra"**: render kamerasının ekran adımı, `|ΔcamXR| × zoom` px.
     - Bir önceki uçuş karesinde ortalamanın %35'inin altında, bu karede %160'ının üstündeyse sayılır. Ortalama: uçuş içi üstel hareketli ortalama (α = 0,1, kalkışta sıfırlanır).
     - İlk 6 örnek zaman damgasıyla saklanır: iki karenin aralığı (ms), iki kamera adımı, ortalama, karakterin ekran X adımı `|Δ(px − camXR)| × zoom` ve ekran Y adımı `|Δpy| × zoom`.
  3. **kısa → uzun çift**: ≤ 12 ms aralığı ≥ 20 ms aralığın izlediği uçuş kare çiftleri (120 Hz display link ile 60 Hz sunum karışması için).
- Sonuçlar uygulama açılışından beri birikimli; Play Again sıfırlamaz.
- UI thread yalnız SharedValue yazar. JS yalnız `onGameOver` anında bir kez okur, Game Over kartında küçük metin olarak gösterir ve `console.log("[R068-DIAG]", …)` yazar.
- **Ölçüm yükü:**
  - Uçuş karesi başına ~15 SharedValue okuma/yazma; örnek yakalandığında küçük bir dizi kopyası (en fazla 6 kez).
  - Sürekli JS render yok; Game Over başına bir `setState`.
  - Yük cihazda ölçülmedi; R066 sayacından (her karede ~10 SV + reaction etiketleri, 5 satırlık 500 ms render) daha düşük.
- **Ayrıştırma mantığı:**
  - Uygulama kendi adımlarında "bekle + sıçra" ya da kısa→uzun çift görüyorsa, düzensizlik uygulamanın kare döngüsünde (display link zamanlaması).
  - Uygulama adımları düzgün (12–20 ms, desen 0) ama ekranda/videoda yinelenen kare görülüyorsa, düzensizlik oyun döngüsünün dışında (sunum/compositor) aranır.
- Yakalayıcı sınırları:
  - Fizik adımı her karede dt ile ilerlediği için "aynı konum" ancak çok kısa bir kare aralığında olur. 8,3 ms'lik (120 Hz) bir kare adımı ortalamanın ~%50'si olur ve %35 eşiğine takılmaz; bunu kısa→uzun çift sayacı yakalar.
  - Desen yakalayıcısı web'de tetiklenerek doğrulanamadı: tarayıcı rAF'ı vsync'ten kısa kare üretmiyor.
- Değişen dosya yalnız `app/index.tsx` (R067-B'ye göre ~80 satır).
- Yedekler (`~/Documents/Codex/carsamba-revizyon068/`):
  - `yedek/index-067-B.tsx` (R067-B);
  - `index-068-diag.tsx` (şimdiki).
  - Geri alma: `FRAME_DIAG = false` (etiket R067-B'ye döner).

### Testler (web / derleme; iPhone doğrulaması değil)
- `app/index.tsx` tsc 0, worklet PASS, `closure_check` 16/16 `houseGeom`, iOS export çıkış 0, `git diff --check` temiz.
- Web 8083 sabit tohum, 30 basış (150–1500 ms: kısa/yarım/tam), 12 Game Over + Play Again:
  - her Game Over'da tanı metni görünüyor ve konsola yazılıyor, hata yok (`R068_gameover_web.png`);
  - örnek: "ucus 2414 kare: ≤ 12ms 0 | 12–20 2414 | 20–25 0 | > 25 0; bekle+sicra 0 | kisa->uzun cift 0".
- Yapay ana thread gecikmesi enjekte edilmiş web koşusu (kod değişmeden): 1171 uçuş karesinin 105'i > 25 ms kovasına düştü. Kovalar düzensiz karede çalışıyor.
- Ev giriş/çıkışı ve hiza: 2455 kare / 36442 cap, 0 hizasız. Gradyan kutuları R066 ile aynı (≤ 0,004 px). Play Again 5/5 (`perf.py`), hata yok.
- Telefona giden paket (8082 manifest `launchAsset`, md5 `d350652b…`): `R068-DIAG` var, `kisa->uzun cift` var; `R067-B` etiketi, eski gösterge metinleri ve `EVLER DONDURULMUS` yok; `houseLightFixed` var.

### Açık riskler
- R067-B'nin telefonda açıldığı kullanıcı tarafından teyit edilmedi. R068'de etiket `R068-DIAG` sol üstte görülmeli.
- Tanılama yalnız uygulamanın kendi kare döngüsünü görür. Geç compositor teslimi ya da ekran yenileme hızı uyuşmazlığı uygulama adımları düzgünken de olabilir; o durumda Instruments (Xcode lisansı + bağlı iPhone; Expo Go kısıtlı) ya da expo-dev-client gerekir (kullanıcı kararı).
- K2/K3 tam kapsam açık.

### Kabul / sonraki karar
- Tek cihaz testi: Game Over kartındaki R068 satırları birkaç tam/yarım/kısa basışlı oyundan sonra (≥ 2 dk) fotoğraflanır; kullanıcı aynı oturumda titremeyi görüp görmediğini belirtir.
- Yorum:
  - ≤ 12 ms kovası ve kısa→uzun çiftler yüksekse: oyun 120 Hz display link'te düzensiz aralıkla çalışıyor. Sonraki dar deney sunum hızını sabitlemek ya da adımı yumuşatmak olur (onaylı; fizik formülü değişmez).
  - Hepsi 12–20 ms ve desen 0 ise: uygulama döngüsü düzgün; neden sunum tarafında. Instruments/dev-client kararı.
  - 20–25 / > 25 kovaları doluysa: UI thread iş yükü; R065 tarzı olay eşleştirmesine dönülür.
- Kök neden kanıtlanmadan kamera/oyun davranışı değişmez.
REVIZYON-068 — ÖLÇÜM BEKLENİYOR: R067-B gösterge kapalıyken titreme sürdü (kullanıcı beyanı; telefonda etiket teyidi yok); R068-DIAG Game Over'da gösterilen düşük maliyetli kare aralığı/bekle+sıçra/kısa→uzun tanılaması eklendi, web ve paket doğrulandı, desen yakalayıcı web'de tetiklenemedi (sınır kayıtlı); fizik/kamera/parkur değişmedi; commit/push/deploy yok.

### REVIZYON-068 — R067-B kullanıcı teyidi (2026-10-14)
- Kullanıcı, titremeyi gördüğü sürümün sol üst etiketinin kesin olarak `R067-B: SAYAC KAPALI` olduğunu doğruladı.
- Sonuç:
  - R067-B cihaz deneyi gerçekten **başarısız**.
  - Ölçüm göstergesi/sayaç yükü (500 ms `setTxt`, JS rAF döngüsü, UI-thread sayaçları) mikro-titremenin nedeni **değil**.
  - Yukarıdaki denetimdeki "telefonda etiket teyidi yok" maddesi kapandı.
- Kalan adaylar (kanıtlanmadı): uygulama kare döngüsündeki aralık düzensizliği (120/60 Hz), geç sunum/compositor teslimi, UI thread'de 25 ms altı iş yükü.
- Tanı R068-DIAG ile sürüyor. Telefonda sol üst etiket `R068-DIAG` olmalı. Sonuç Game Over kartındaki R068 satırlarından okunacak.

## REVIZYON-069 hazırlığı (2026-10-14) — R068 cihaz sonucu: uygulama döngüsü düzenli, görüntüde dur–sıçra var (KOD DEĞİŞMEDİ)
Kaynak: `ScreenRecording_10-14-2026 14-33-04_1.MP4` (R068-DIAG). Kullanıcı titremeyi oynarken de hissediyor; kayıt artefaktı olarak ele alınmadı.

### R068 denetimi
| İstek | Durum | Kanıt / sınır |
|---|---|---|
| Paket/QR/BUILD_TAG teyidi | ✅ | 8082 manifest `launchAsset` md5 `d350652b…`, `R068-DIAG`; kullanıcı videosunda R068 sürümü. |
| Uçuş kare aralığı kovaları + bekle+sıçra + kısa→uzun, Game Over'da tek gösterim | ✅ cihaz | Kullanıcı okuması: ~52 s 1383 uçuş karesi, ~100 s 3004; hepsi 12–20 ms; ≤ 12 / 20–25 / > 25 = 0; bekle+sıçra 0; kısa→uzun 0. |
| Web/araç testleri | ✅ | R068 kaydı. |
| Mikro-titreme nedeni | ✗ bilinmiyor | Aşağıda. |
| **R068 tanılamasının kör noktası** | — | Kovalar ve desen yakalayıcı uygulamanın kendi kare döngüsünü ölçüyor. Bu döngünün zaman damgası vsync'e kuantize (aşağıda). Kare ekrana geç düşse de sonraki geri çağrı zamanında gelir. **Sonucun 0 olması sorun yok demek değildir.** R068 yorum kuralındaki "hepsi 12–20 ms ve desen 0 → neden döngü dışında (sunum)" dalı gerçekleşti. |

### Bağımsız video ölçümü (görüntü kanıtı)
- 23–50 s, tam çözünürlük LK (R063–R066 ev bandı yöntemi; `~/Documents/Codex/carsamba-revizyon069/videoG/win.py`, `holds.py`).
- Hareketli bölümde PTS ≈ 16,7 ms olan 876 iç karenin **74'ünde (%8,4)** ev katmanı bir karede **tam 0 px**, sonraki karede **tam 2 adım** (ör. 10,14 → 0,00 → 20,24 px; 7,98 → 0 → 15,99).
- Kullanıcının ROI ölçümü (151/1586) ile aynı yönde.
- Yorum: Sonraki karedeki adım tam 2,00 kat. Uygulama iki kareyi de hesaplamış, ama aradaki kare ekranda/kayıtta yer almamış. Oyun saati kaybı yok.
- Örnekler 23,4–24,6 s ve 26–28 s'de yoğun; kullanıcının gözle fark ettiği 23–24 s ile uyumlu.

### Kod ve resmî kaynak araştırması — UI geri çağrısı düzenliyken neden dur–sıçra olabilir
1. **Zaman damgası vsync'e bağlı:** `react-native-worklets/apple/worklets/apple/AnimationFrameQueue.mm` ve `react-native-reanimated/apple/.../PlatformDepMethodsHolderImpl.mm` kare zaman damgasını `CADisplayLink.targetTimestamp` (karenin gösterilmesi hedeflenen an) olarak veriyor.
   - `useFrameCallback`'in `timeSincePreviousFrame` değeri hedeflenen vsync'lerin farkı ve geri çağrı atlanmadıkça ~16,7 ms.
   - Fizik dt'si de bundan geliyor. Bu yüzden oyun durumu her karede düzgün ilerliyor; o kare zamanında sunulmazsa ekranda "aynı kare + sonra 2 adım" görülür.
   - Display link `preferredFramesPerSecond = 120` istiyor. Ölçülen aralıklar 60 Hz gösteriyor; Expo Go'nun iPhone'da 120 Hz anahtarını (`CADisableMinimumFrameDurationOnPhone`) açmadığı **varsayılıyor**, doğrulanmadı.
2. **Apple hitch modeli** (Tech Talk 10855 "Explore UI animation hitches and the render loop"; 10856 "Find and fix hitches in the commit phase"):
   - Hitch, karenin beklenenden geç ekrana gelmesidir.
   - **Commit hitch:** uygulama sürecinde commit son tarihi kaçırılır.
   - **Render hitch:** render server'da çizim kareye yetişmez.
   - İkisi de uygulamanın display-link geri çağrısını atlatmak zorunda değildir.
3. **Bu oyundaki commit yolu** (Reanimated 4.5.1):
   - `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS = false`; her kare `performOperations → commitUpdates` (shadow tree klonu + düzen + mount) ana thread'de.
   - Uçuşta her karede güncellenenler: dünya kabının transform'u (`worldStyle`), arka planın transform'u + sabit width/height (`bgFarStyle`), karakter stilleri.
   - `groundBandStyle` (`left` her kare) bağlı bir görünüm olmadan çalışıyor; katman `{false && …}` ile kapalı.
   - Uçuşta React commit'i yok: skor inişte, "PERFECT" kapanışı inişten 750 ms sonra.
   - Bu yüzden Reanimated'in "React commit sırasında commit'i bekletme" mekanizması (`shouldReanimatedSkipCommit`) %8'lik sık deseni açıklamaya yetmiyor; ancak dışlanmadı.
4. **Render tarafındaki aday:** Her evde iç içe iki döndürülmüş, `overflow: hidden` çatı kırpma kutusu var: `styles.houseRoofClipL` / `houseRoofClipR`, satır 2423/2425, 1200 × 1200 birim, ±hip açısı.
   - Ekranda ~7 ev → ~14 eksen dışı kırpma. Core Animation'ın döndürülmüş katmanda sınıra kırpmayı ekran dışı geçişle yapması render maliyetini artırabilir.
   - Bu bir **hipotez**: cihazda ölçülmedi, Apple belgesinden bu kurulum için doğrulanmadı.
5. **Piksel yuvarlama:** Dünya ve arka plan transform ile taşınıyor (Yoga düzen yuvarlaması transform'a uygulanmıyor); ev/cap konumları da transform. Yuvarlama 0/2 adım deseni üretmez; düşük olasılık.
6. **Farklı thread'lerde güncellenen katmanlar:** Uçuşta hareket eden katmanların hepsi aynı UI-thread mapper geçişinde güncelleniyor (dünya, arka plan, karakter). Desen ev bandında tek başına değil, ama bu kayıtta yalnız ev bandı ölçüldü. Katmanlar arası faz farkı **ölçülmedi**.

### Açık hipotezler (hiçbiri kanıtlanmadı)
- **H1 render hitch:** döndürülmüş kırpma maskeleri ve büyük yarı saydam katmanların GPU/render server maliyeti.
- **H2 commit hitch:** ana thread'de her kare Fabric commit + mount; geri çağrı süresi < 16,7 ms olsa bile CA commit'inin son tarihi kaçırması.
- **H3 60 Hz içerik / ProMotion ekran sunum fazı:** display link 60 Hz'de; ekranın değişken yenilemesiyle faz kayması.
- **H4 React commit bekletmesi:** uçuşta React commit'i olmadığından düşük olasılık.

### Önerilen sonraki tek değişkenli A/B (uygulanmadı; onay bekliyor)
- **Değişken:** yalnız çatı kırpma maskeleri. Yeni bayrak `HOUSE_ROOF_MASK_DIAG`.
  - `true` iken satır 2026 ve 2028'deki iki görünüm stiline `{ overflow: "visible" }` eklenir (`styles.houseRoofClipL/R` aynı kalır).
  - Görünüm, transform, layer sayısı, fizik, kamera, parkur, gradyan düzeltmesi aynı.
  - Etiket `R069-B: MASKE KAPALI` (`BUILD_TAG`); `FRAME_DIAG` açık kalır (kontrol olarak 12–20 ms beklenir).
- **Bilinçli görsel bozulma:** çatı yüzü dış band dikdörtgeniyle kırpılır (kalça üçgenlerinin köşeleri dolar). Yalnız ölçüm koşuludur, oyuna bırakılmaz.
- **A:** mevcut R068-DIAG. **B:** R069-B. Aynı iPhone, kayıt açık ve kapalı his.
- **Ölçütler:**
  1. Video dur–sıçra oranı (aynı `win.py`/`holds.py`, uçuş dolu ≥ 25 s pencere): A %8,4 tabanına göre B ≤ %3 ise H1 (maske render maliyeti) güçlü biçimde desteklenir. Değişmezse H1 zayıflar.
  2. Kullanıcı hissi: B'de titreme belirgin azaldı mı.
  3. R068 kovaları B'de de 12–20 ms (kontrol).
- **B olumluysa:** maskesiz ama aynı görünümde çatı (ör. önceden kesilmiş çatı yüzü görseli) için dar bir görsel düzeltme ayrıca önerilir; R062 hizası korunur.
- **B olumsuzsa:** commit/render ayrımı için Instruments "Animation Hitches" (Xcode lisansı `sudo xcodebuild -license` + kabloyla iPhone; Expo Go App Store derlemesinde izin sınırlı olabilir) ya da expo-dev-client kararı. H3 için 120 Hz anahtarı yalnız dev-client'te denenebilir.
- Kaynaklar:
  - Apple Tech Talk 10855 https://developer.apple.com/videos/play/tech-talks/10855
  - Apple Tech Talk 10856 https://developer.apple.com/videos/play/tech-talks/10856
  - Apple "Optimizing ProMotion refresh rates for iPhone 13 Pro and iPad Pro" https://developer.apple.com/documentation/quartzcore/optimizing_promotion_refresh_rates_for_iphone_13_pro_and_ipad_pro
REVIZYON-069 hazırlık — KOD DEĞİŞMEDİ: R068 sayaçları 12–20 ms / desen 0 iken video 23–50 s'de %8,4 tam 0 + 2 adım; sayaç targetTimestamp'e kuantize olduğu için sunum gecikmesini göremez; H1–H4 açık; önerilen tek değişkenli A/B: çatı kırpma maskeleri kapalı (R069-B), onay bekliyor; commit/push/deploy yok.

## REVIZYON-069 (2026-10-14) — tek değişkenli cihaz A/B: çatı kırpma maskeleri kapalı (R069-B)
> **UYARI — GEÇİCİ ÖLÇÜM SÜRÜMÜ, NİHAİ TASARIM DEĞİL:** R069-B'de çatı yüzleri yamuk değil dikdörtgen görünür (kalça köşeleri dolu). Bu yalnız maskelerin render maliyetini ölçmek içindir; oyunda bırakılmayacak.

### Denetim (başlangıç)
- R068 istek/teslim: R069 hazırlık kaydında denetlendi (sayaç/etiket/Game Over tek gösterim ✅; sayacın sunum gecikmesine kör noktası kayıtlı).
- Kod durumu doğrulandı: `app/index.tsx` tur başında `~/Documents/Codex/carsamba-revizyon068/index-068-diag.tsx` ile birebir aynı. Bayraklar: `PERF_PROBE = false`, `FRAME_DIAG = true`, `HOUSE_GRAD_FIXED = true`, `HOUSE_AB_FROZEN = false`.

### Değişiklik
- Değişen dosya: yalnız `app/index.tsx`.
- **Tek değişken:** yeni `HOUSE_ROOF_MASK_DIAG = true` ve `ROOF_MASK_OFF = { overflow: "visible" }`. Yalnız iki çatı kırpma görünümünün stil dizisine eklenir:
  - `<Animated.View style={[styles.houseRoofClipL, ROOF_MASK_OFF, clipLStyle]}>`
  - `<Animated.View style={[styles.houseRoofClipR, ROOF_MASK_OFF, clipRStyle]}>`
- `styles.houseRoofClipL/R` tanımları, döndürmeler, görünüm/katman sayısı, dış bant kırpması (`houseClip`), gradyan düzeltmesi, R068 ölçeri, fizik/charge/çarpışma/skor/parkur/RNG ve kamera aynı.
- Etiket: `BUILD_TAG = "R069-B: MASKE KAPALI (cati koseleri GECICI bozuk, olcum)"`.
- Fark: R068'e göre 9 satır.
- **Geri dönüş:** `HOUSE_ROOF_MASK_DIAG = false` (etiket R068-DIAG'a döner) ya da `cp ~/Documents/Codex/carsamba-revizyon069/yedek/index-068-diag.tsx app/index.tsx`. B kopyası `index-069-B.tsx`.

### Testler (web / derleme — iPhone doğrulaması değil)
- `app/index.tsx` tsc 0 (yalnız dokunulmamış `src/theme.ts` eski hataları), worklet PASS, `closure_check` 16/16 `houseGeom`, iOS export çıkış 0, `git diff --check` temiz.
- **Aynı sahne web A/B** (`mask_ab_web.py`, sabit tohum, 3 sahne, 2× piksel):
  - B dosyadaki R069-B. A aynı karede DOM'da yalnız 14 evin `houseRoofClipL/R` kutularına `overflow: hidden` geri verilerek elde edildi. Yapı kontrolü: 1200 px + `rotate`, 14/14 kutu.
  - Fark piksellerin %0,73–0,74'ü; yalnız kalça köşesi üçgenlerinde (`web_AB0..2.png`: sol A, orta B, sağ fark kırmızı). Kalan küçük farklar hareket eden martılar.
  - İlk koşuda betik, RN-web `<Image>` sarmalayıcısı yüzünden yanlış iki kutuyu kırptı (A'da çatılar kayboldu); yapı kontrolü eklenerek düzeltildi. Geçersiz ilk çıktının üzerine yazıldı.
- Geometrik hiza: 2468 kare / 36700 cap, 0 hizasız. Gradyan kutuları R066 ile aynı (≤ 0,004 px).
- Play Again 5/5, hata yok. R068 Game Over tanısı 12/12 Game Over'da görünüyor (web: uçuş 2414 kare, hepsi 12–20 ms).
- **Web sınırı:** Tarayıcı CSS kırpmasını farklı bir motorla çizer. Web, maske maliyetini ya da iPhone'daki dur–sıçrayı ölçemez; yalnız görsel kapsamı ve oyunun bozulmadığını gösterir.

### Telefona giden paket
- 8082 (PID 4929, `exp://192.168.1.105:8082`, `/status` 200), manifest `launchAsset` (bytecode/hermes-stable), md5 `ac1363fa…`:
  - `R069-B: MASKE KAPALI` 1;
  - R068 ölçer metni (`kisa->uzun cift`) 1;
  - `R067-B` / eski gösterge / `EVLER DONDURULMUS` 0;
  - `houseLightFixed` var.

### Ölçüt (A = R068-DIAG videosu `14-33-04`, 23–50 s %8,4)
- B videosunda aynı `win.py`/`holds.py` ile uçuş dolu ≥ 25 s pencerede dur–sıçra ≤ %3 ve kullanıcı titremenin belirgin azaldığını söylerse H1 (maske render maliyeti) güçlü destek alır.
- Değişmezse H1 zayıflar; sonraki adım Instruments Animation Hitches ya da dev-client kararı.
- R068 kovaları kontrol olarak yine 12–20 ms beklenir.
- Kullanıcı hissi bu kayıtta iddia edilmiyor.

### iPhone'da tek adım
Expo Go'yu tamamen kapat → `expo 8082 iOS` sekmesindeki QR → sol üstte `R069-B: MASKE KAPALI (cati koseleri GECICI bozuk, olcum)` görünmeli → ≥ 2 dk oyna (kısa/yarım/tam), ekran kaydı açık → his + Game Over R068 satırları + video.
REVIZYON-069 — ÖLÇÜM BEKLENİYOR: R069-B (yalnız iki çatı kırpma maskesi kapalı, geçici görsel bozulma) uygulandı; web aynı sahne A/B farkı yalnız kalça köşeleri (%0,74), hiza 0, Play Again 5/5, export 0; telefona giden paket R069-B; cihaz sonucu bekleniyor; commit/push/deploy yok.

## REVIZYON-069 kapanış / açık performans sorunu (2026-10-16)
- R069-B iPhone denemesi olumsuz: kullanıcı takılmanın devam ettiğini ve dikdörtgenleşen çatı tepelerinin kötü göründüğünü bildirdi. `HOUSE_ROOF_MASK_DIAG=false` ile önceki çatı biçimi geri alındı. 2026-10-16 videosunda `R068-DIAG` etiketi ve eski üçgen tepeler görüldü; oyun açılıyor/oynanıyor, fakat kullanıcı takılmayı hâlâ hissediyor.
- Önceki `ÖLÇÜM BEKLENİYOR` kaydı tarihsel kayıt olarak kalır; R069-B artık kabul adayı değildir. Tek çatı maskesi hipotezi desteklenmedi. Fizik/charge/kamera/procedural course değiştirilmedi.
- Sıradaki adım: sunum/commit/render gecikmesini iPhone'da yerel profiler ile ayır. Bu Mac'te yalnız Xcode Command Line Tools var; `xctrace` çalışmıyor. Tam Xcode kurulmadan Instruments sonucu iddia etme; yeni bir rastgele optimizasyonla sorunu kapatma.

## R070-A ortam engeli (2026-11-07, Claude Code yöneticisi — devam oturumu)
- Doğrulama: `app/index.tsx` bayrakları üstteki GÜNCEL DURUM bloğuyla aynı (`BUILD_TAG` → `R068-DIAG`). Üst blok "aşağıdaki REVIZYON-070-A bölümü"ne atıf yapıyor ama böyle bir bölüm yazılmamıştı; bu kayıt onun yerini tutar. Commit'lenmemiş `app/index.tsx`, `src/game/config.ts`, `character-pose.ts`, `launch.json`, `AI_REVIEW.md` ve izlenmeyen dosyalar olduğu gibi bırakıldı.
- 8083 süreci ayakta değildi. `scripts/start-expo-prod-test.sh` yeniden çalıştırıldı (LAN IP artık `192.168.1.209`; eski kayıtlardaki `.105` geçersiz) ama Expo "Starting project" adımında CPU %0'da 3+ dk takıldı; durduruldu.
- **Kök neden:** `~/Documents` iCloud Drive ile eşitleniyor ve `frontend/node_modules` içindeki 49.995 dosyanın 49.299'u buluta boşaltılmış (dataless yer tutucu; yerelde 139 MB). Watchman günlüğünde `Resource deadlock avoided`. `brctl download` + paralel okuma ile indirme dakikada ~35 dosya — pratik değil. `app/`, `src/`, `assets/`, `scripts/` tamamen yerelde.
- Önceki oturumun 8083 beklemesi de büyük olasılıkla bu nedenle; R070-A cihaz denemesi bu çözülmeden yapılamaz. Oyun kodu değişmedi.
- Önerilen çözüm (kullanıcı onayı bekliyor): boşaltılmış `node_modules` → `node_modules.icloud-eski` adına taşınır (silinmez), `npm ci` ile `package-lock.json`'dan aynı sürümler yeniden kurulur, sonra 8083 başlatılır. Kalıcı önlem (ayrı karar): depoyu iCloud dışına almak ya da `node_modules`'ü eşitleme dışı bırakmak.
- **Çözüm uygulandı (kullanıcı onayıyla, 2026-11-07 ~20:00):** boşaltılmış klasör `node_modules.icloud-eski` adıyla kenara taşındı (silinmedi; yalnız yerel `.git/info/exclude`'a eklendi), `npm ci` lockfile'dan 841 paketi 6 sn'de kurdu: 49.995 dosya, 0 dataless; Expo 57.0.19 / RN 0.86.3 / Reanimated 4.5.1 aynı. `package.json`/lockfile değişmedi.
- 8083 ayakta (`exp://192.168.1.209:8083`, `/status` running). Manifest `launchAsset`: `dev=false&minify=true`, hermes bytecode. Paket 6,09 MB, md5 `45436273…`: `R068-DIAG` var; `R069-B` ve `EVLER DONDURULMUS` 0.
- R070-A ÖLÇÜM BEKLENİYOR: iPhone'da Expo Go tamamen kapatılıp 8083 QR'ı okutulacak; ≥2 dk kısa/yarım/tam basış, ekran kaydı + his (8082 geliştirme moduna göre fark). Sonuç net değilse "belirsiz" yazılır; kod değişmez.
- **2026-11-08 cihaz sonucu — R070-A ENGELLENDİ:** iPhone'daki Expo Go App Store'dan SDK 58.0.0'a güncellenmiş; proje SDK 57 olduğu için "Project is incompatible with this version of Expo Go" ekranı. Eski Expo Go iOS'a kurulamıyor; bu yüzden 8082 geliştirme modu da artık açılmaz (A tabanı da kayboldu). SDK 58 = RN 0.88.1 / React 19.3.0 (SDK 57: RN 0.86.3 / React 19.2.3). Seçenekler: (1) projeyi SDK 58'e yükseltmek (bağımlılık değişikliği; oyun kodu aynı kalır ama RN sürümü ayrı bir değişken olur), (2) development build (Apple hesabı/imzalama + tam Xcode). Kullanıcı kararı bekleniyor; hiçbir yükseltme yapılmadı.
- **2026-11-08 karar — SDK 58'e yükseltildi (kullanıcı onayı):** oyun kodu değişmedi; ayrıntı ve testler `AI_REVIEW.md` "SDK-58 yükseltmesi". 8082 (geliştirme) ve 8083 (üretim) SDK 58 ile ayakta. Yeni taban: önce aynı kodun SDK 58'de takılıp takılmadığı, sonra 8082↔8083 farkı. SDK 57 ölçümleri artık doğrudan karşılaştırılamaz. Commit yok.
- **2026-11-08 video (SDK 58, 8082 geliştirme):** takılma sürüyor (video dur+sıçra %7,3; SDK 57 tabanı %8,4). 20 tur, ort. skor ≈ 7, 6 tur 0. Sıradaki: aynı ölçüm 8083 üretim modunda. Ayrıntı `AI_REVIEW.md`.
- **2026-11-08 R070-A SONUÇ:** üretim modu (8083) dur+sıçra %7,9 ≈ geliştirme (8082) %7,3 → mod farkı yok; takılma sürüyor. R070-B (development build: Apple hesabı/imzalama + tam Xcode) kullanıcı kararı bekliyor. Kod değişmedi, commit yok.
TESLIM_HAZIR: R070-A — geliştirme/üretim modu iPhone karşılaştırması tamamlandı (fark yok, %7,3 vs %7,9; kanıt AI_REVIEW.md "R070-A sonucu"); kullanıcı kararı bekliyor: R070-B development build.
- **2026-11-08 R070-B hazırlık:** `R070B-HAZIRLIK.md` yazıldı. Xcode 27.2 artık kurulu ve `xctrace` çalışıyor (önceki "tam Xcode yok" kaydı güncel değil); eksikler: CocoaPods, Xcode'da Apple ID (ücretsiz Personal Team yeterli), iPhone Geliştirici Modu, kişisel bundle ID. Plan: B0 yerel Release derleme (60 Hz) → B1 yalnız 120 Hz izni; her biri video + Instruments. Kullanıcı adımları ve onay bekleniyor; hiçbir hesap işlemi/kurulum yapılmadı.
- **2026-11-10 R070-B:** B0 Release derlemesi (`com.urazonturk.carsamba`, Personal Team) telefona kuruldu; kullanıcı profil güveni bekleniyor. B0 = yerel derleme + 120 Hz izni (Expo şablonu varsayılanı); B1 = aynı derleme 120 Hz kapalı. Kod değişmedi, commit yok. Ayrıntı `AI_REVIEW.md`.
- **2026-11-10 R070-B B0 SONUÇ:** yerel Release derleme (Expo Go yok, 60 Hz) dur+sıçra %8,7 ≈ Expo Go %7,3–7,9 → Expo Go neden değil. Sıradaki: Instruments Animation Hitches izi (yerel derleme, kullanıcı oynarken). Kod değişmedi, commit yok.
- **2026-11-10 Instruments sonucu:** sunumda yalnız ~%1,5–2 kare kaçırma, ama videoda %8,7 içerik takılması → güncellemeler bir kare geç uygulanıyor (Reanimated commit yolu en güçlü aday). Öneri B1: tek ayar `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS=true`, yerel derleme; kullanıcı onayı bekliyor.
- **2026-11-10 ölçüm yöntemi kararı:** kontrol testi, iOS ekran kaydının 60 Hz içerikte kendisinin "dur + çift adım" ürettiğini gösterdi (%0–56 patlamalı; 120 Hz içerikte %0). Video metriği takılma ölçüsü olarak bırakıldı; birincil metrik Instruments sunum aralıkları (B0 tabanı ≈ %2 geç kare, ~0,9/sn) + kullanıcı hissi. Sıradaki aday deneyler: (1) 120 Hz kare isteği, (2) offscreen pass azaltma (çatı kırpmaları). Kod değişmedi, commit yok.
- **2026-11-10 render deneyleri:** R071-A (yuvarlak köşe kırpmaları kaldırıldı, görüntü aynı) ve çatı maskeleri ölçüm amaçlı kapalı denendi. İkisi birlikte oyun sırasında render'ı ~10 → ~8,8 ms indirdi; ne geç kare oranı ne de takılma belirgin değişti. Çatı maskesi geri alındı (kabul edilmiş siluet aynı), R071-A açık. Kalan ~9 ms render'ın kaynağı bilinmiyor; sıradaki adım Xcode'da "Color Offscreen-Rendered / Blended Layers" ile görsel teşhis. Commit yok.
- **2026-11-10 render teşhisi:** Xcode "Color Offscreen-Rendered" ile oyunun tüm ekranının her karede ekran dışı çizildiği görüldü; bisect kaynağı görsel katmanlarına daralttı (arka plan, karakter, ev cepheleri). Fotoğraflar/Safari'de görseller normal → sorun bizim görsel katmanı kurulumumuza özgü. Ölçek ve expo-image tek başına neden değil. Sıradaki: yerel teşhis modülüyle katman özelliklerini tek tek denemek (kullanıcı kararı). Kod R071-A durumunda, commit yok. Ayrıntı `AI_REVIEW.md`.
- **2026-11-10 R075 — render kök nedeni çözüldü:** React Native, kırpan görsel kutularının içindeki her görsele maske takıyordu (95 katman, her karede ekran dışı çizim). Görseller kırpmasız (`NoClipImage`) çizilince render p90 11,3 → 6,7 ms, p99 14,4 → 8,1 ms, 120 Hz bütçesini aşan kare %41 → %1. Görüntü aynı (kullanıcı onayı). Kalan ~%2 geç kare uygulama güncellemelerinden (render değil). Kod R075 durumunda, commit kullanıcı onayı bekliyor.
TESLIM_HAZIR: R075 — görsel maskesi kaldırıldı, render maliyeti yarıya indi (Instruments: AI_REVIEW.md "R075 sonucu"); kullanıcı kararı bekliyor: his testi + commit; sonraki hedef uygulama güncelleme takılmaları / 120 Hz denemesi.
- **2026-11-10 R075 kullanıcı hissi:** "biraz akıcı" (Instruments render iyileşmesiyle tutarlı; kalan ~%2 geç kare uygulama güncellemelerinden).
- **2026-11-10 R076 kararı:** kullanıcı hissi "daha akıcı" (R075'e göre); Instruments'ta geç yüzey %2,14 → %0,62, commit yolu payı %44 → %16 (resmî hitch sayısı tek koşuda arttı, oynanış farkıyla belirsiz). R076 (R075 + `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS=true`) çalışma sürümü olarak tutuluyor. Commit kullanıcı onayı bekliyor.
- **2026-11-10 KAMERA-HIS-001 / R077:** kullanıcının "karakter yerinde zıplıyor, kolonlar hareket ediyor" şikâyeti ölçüldü (Spring Ninja'da da karakter x'i sabit; fark arka planın kaymasında: SN zemini kolonlarla 1:1, bulutlar ~yarı hız; bizde deniz/silüet ~%8 ve kenarda duruyordu). R077 deneme: arka plan aynalı karolarla sınırsız, %45 hızda kayıyor → kullanıcı: "daha iyi". Karar bekleyen: kalıcı döşenebilir katman görselleri (gök+silüet, deniz) üretimi. Commit yok.

## GORSEL-DEG-001 — kolon/ev yapıları bağımsız değerlendirme (2026-11-10)
Görseller: `side-session-notes/.../carsamba-kolon-degerlendirme/` (oyun ekranı, yakın plan, Spring Ninja karşılaştırması). Değerlendirenler birbirinin puanını görmeden yanıtladı.

| Başlık | Oyun yöneticisi | Kitap oturumu | Film yöneticisi |
|---|---|---|---|
| Arka planla üslup uyumu | 7 | 6 | 7 |
| İniş yerinin okunurluğu | 5 | 4 | 4 |
| İşçilik / detay | 5 | 6 | 5 |
| Çeşitlilik | 4 | 4 | 4 |
| **Genel** | **6** | **5** | **5** |

Üçünün ortak bulguları: (1) ön plan–arka plan ayrımı yok (kuleler arkadaki evlerle aynı ton/değer/netlik) → hedef kule kalabalıkta kayboluyor; (2) iniş noktası belirsiz (sivri tepe, arka plan çatılarıyla aynı kiremit tonu); (3) düz, gölgesiz, düşük çözünürlüklü ve tekrar eden cephe dokusu (dikiş/kesik izleri, kiremitte beyaz parlama çizgileri, alt uç belirsiz); (4) çeşitlilik yok.
Ortak öneriler (çatı silueti korunarak): koyu dış kontur + tek yön kenar gölgesi, arka plan evlerine atmosferik soluklaştırma; mahya vurgusu + daha doygun kiremit (+ şarj sırasında hedef tepe parıltısı); 3–4 sıva rengi ve cephe modülü, yüksek çözünürlüklü dikişsiz doku. Ek: "Hold to charge" yazısı kulelerin üstünde okunmuyor.
Karar bekleyen: önce kodla yapılabilecek hızlı deneme (kontur/gölge/arka plan soluklaştırma/mahya vurgusu) mı, yoksa Görsel atölyesinden yeni cephe varlıkları mı.
- **2026-11-10 GORSEL-018 şartnamesi:** `GORSEL-SARTNAME-2026-11.md` yazıldı — yüksek çözünürlüklü ve dikeyde dikişsiz cephe (4 sıva rengi × 3 modül, 350×1400 px), beyaz parlamasız ve daha doygun kiremit (1215×118) + mahya vurgusu, iki yatayda dikişsiz arka plan katmanı (A gök+silüet 3840×2000 ~0,15–0,2 hız; B deniz 3840×1500 ~0,45), daha soluk arka mahalle şeridi; kontur/gölge/parıltı kodda. Çatı silueti ve oynanış sabit. Üretim/harcama kararı kullanıcıda.
TESLIM_HAZIR: GORSEL-018 şartname — `frontend/GORSEL-SARTNAME-2026-11.md`; kullanıcı kararı bekliyor: görsel üretimini kim/nasıl yapacak.
- **2026-11-10 GORSEL-018 iletimi:** kullanıcı Codex'e iletilmesini istedi; doğrudan araç yok → yapıştırılacak metin `CODEX-MESAJI-GORSEL-018.md` hazırlandı.
- **2026-11-10 GORSEL-018 gönderildi:** kullanıcının isteğiyle mesaj computer use ile Codex "Kıvılcım — Çarşamba Oyun Koordinatörü" sohbetine yapıştırılıp gönderildi (16:55); Kıvılcım düşünmeye başladı. Yanıt/örnek görseller bekleniyor.
- **2026-11-10 17:07 GORSEL-018 onayı:** Kıvılcım tutarı önceden belirsiz kredi/kullanım için onay istedi; kullanıcı yalnız iki örnek görseli (krem sıva + yeşil panjurlu cephe, beyaz parlamasız kiremit) onayladı. Mesaj gönderildi: tüm sete geçmeden yeniden kullanıcı onayı beklenecek.
- **2026-11-10 GORSEL-018 deneme:** kullanıcı üslup yönünü onayladı; iki örnek (cephe + kiremit) dikişsiz hâle getirilip bayrakla (`GORSEL018_TRIAL`) telefona kuruldu; nihai kabul bekleniyor. Ayrıntı AI_REVIEW.md.
- **2026-11-10 GORSEL-018 deneme sonucu:** kullanıcı telefonda yeni cephe + kiremidi **beğendi** (üslup ve iki örnek kabul). Açık: kalan cephe varyantları (renk × modül), arka plan katmanları (A/B), kodla kontur/gölge, R077 ayna izinin kalıcı katmanlarla giderilmesi.
- **2026-11-10 17:41 GORSEL-018 tam set isteği** Kıvılcım'a gönderildi (kalan cephe renk×modül + A/B arka plan katmanları + arka mahalle). Kredi: Kıvılcım önce çağrı sayısını ve sırasını yazacak, kullanıcı onayı olmadan üretmeyecek. Commit 0d966ef (`visual/r077-g018` dalı).

- 2026-11-10 GORSEL-018: kullanıcı yalnız 11 cephe çağrısını onayladı (3 renk panjurlu + 4 renk balkonlu + 4 renk kilim/çamaşır ipli); onay Kıvılcım'a iletildi. Arka plan katmanları (3 çağrı) ayrı onay bekliyor.
- 2026-11-10 GORSEL-018 11 cephe teslim kontrolü: 11/11 geldi, 724×2172 RGB (oran 1:3, şartname 1:4; 350 genişliğe inince dönem 1050). Keskinlik eski kolondan 1,4–3,5× iyi; dikiş testi çoğunda temiz. Sorunlar: (1) kat ritmi tutmuyor (pencere 4 kat, krem/pembe balkon 5 kat, kilim düzensiz); (2) krem-balkon ve krem-kilim sıvası okra çok yakın; (3) gri-mavi-kilim diğer gri-mavilerden açık ve sol üstte ışık lekesi var, dikişte ton sıçraması. Kanıt: ai_review_evidence/GORSEL-018-11-cephe-kontakt.jpg. Oyuna bağlanmadı; kullanıcı kararı bekleniyor.
- 2026-11-10 GORSEL-018 12 cephe entegrasyonu (kullanıcı: "Düzeltip oyuna bağla"): krem-balkon/krem-kilim sıvası kabul edilen krem tonuna (253,202,128), gri-mavi-kilim diğer gri-mavilere (141,163,181) çekildi; ışık lekesi düşük frekans dengelemeyle yumuşatıldı; her cephe 30 satır sarmal geçişle dikişsizleştirildi, 350×1035 döşeme. 12 hücreli tek atlas (4200×1340 JPEG, 2,1 MB) `g018/facade-atlas-g018.jpg`. Kod: `FACADE_ATLAS` bayrağı; tohumlu varyant (houseHash tuz 4, önceki kuleyle aynı ham seçim engellenir), varyant başına dönem ve sakin duvar başlangıçları; 4. kolon eklendi (kısa dönem kapsaması). Etiket "G018 12 CEPHE + R077". tsc (index.tsx temiz) ve worklet testi PASS. Kat ritmi farkı (4/5 kat) kaynakta kaldı. İşleme betiği oturum scratchpad facades.py.
- 2026-11-11 G018 12 CEPHE telefon testi (ScreenRecording 11-11-2026 13-13-09, 104 sn): kullanıcı "öncesine göre çok daha iyi olmuş". Kareler: dört renk ve üç modül komşu kulelerde karışık dağılıyor, kopya kule hissi yok, oluk pencere kesmiyor. Kalan: kuleler hâlâ arka mahalleyle yakın tonda; kontur/gölge ve iniş parıltısı (şartname 5) sıradaki aday. Commit bekliyor.
- 2026-11-11 GORSEL-018 kontur + parıltı (kullanıcı seçimi): `KONTUR_PARILTI` bayrağı. Kule kenar konturu 1,8→3 birim, renk #3a281c→#2a1b12; sağ gölge geçişi 0,30→0,40 + sağ kenarda 7 birimlik koyu şerit (0,26). Şarj sırasında bir sonraki kulenin (standingPlatformId+1) tepesinde sıcak dikey parıltı: tek öğe, yalnız opaklık (0,35+0,55×şarj) ve transform değişir, kule başına ek eşleyici yok. Etiket "G018 KONTUR + PARILTI". tsc (index.tsx) temiz, worklet testi PASS. Telefon testi bekliyor.
- 2026-11-11 Hedef parıltısı kaldırıldı (kullanıcı: yalnız bir sonraki kulede yandığı için 2+ kule atlamada anlamsız; "Kaldır, kontur kalsın"). Ayrı bayrak `HEDEF_PARILTI=false`; kontur/gölge (`KONTUR_PARILTI`) açık. Şarja göre tahmini iniş parıltısı nişan yardımı olacağı için önerilmedi. Etiket "G018 KONTUR".
- 2026-11-11 ANALIZ-2026-11-11 (kullanıcı: görsel eksikler + "neden oynasınlar"): üç bağımsız editör (sanat, tasarım, pazar) raporu ai_review_evidence/ANALIZ-2026-11-11/editor-*.md; sentez rapor.html, yayın https://claude.ai/artifact/LW26jeGvpH6gD4jYPAtPgm. Ortak bulgular: karakter küçük (~%5), ses/juice yok, oyun sonu kartı İngilizce+debug, turlar arası birikim yok, kuleler Akdeniz havası. Öneri: Faz 1 (Türkçe kart, debug temizliği, büyük +N), Faz 2 (ses, juice, karakter 1,5×), Faz 3 imza kanca (önerilen: semt/gün yolculuğu + vapura atla). Kıvılcım'a aynı soru gönderildi (CODEX-MESAJI-ANALIZ-2026-11-11.md), yanıt shared/ANALIZ-2026-11-11-kivilcim.md bekleniyor. Kod değişmedi.
- 2026-11-11 FAZ1 (kullanıcı: "Faz 1'e başla"): `FAZ1_UI` bayrağı. HUD "BEST"→"REKOR"; ipucu koyu hap içinde "Basılı tut… bırak, zıpla!"; sürüm etiketi HUD'dan kaldırıldı, yalnız sonuç kartının altında soluk; R068 tanı metni kartta gösterilmiyor (sayaçlar çalışmaya devam ediyor). Yeni Türkçe sonuç kartı: kilim baklava şeridi, büyük skor, "YENİ REKOR!" rozeti ya da "Rekor N · X puan kaldı", konuşma balonunda bağlama göre espri (rekor / rekora 1–3 kala / skor ≤2 / diğer; art arda aynı satır yok), "Bir daha" düğmesi. Çoklu kule atlamada 60 pt "+N" ve ünlem (Oha! / Maşallah! / Efsane! / Mahalle ayakta!), 1 sn ekranda. Espri havuzu src/game/copy.ts: onaylı D6-2 + D6-4; TASLAK satırlar (dialog-mizah Ton A/B/C + 2 yeni rekor satırı + ünlemler) kullanıcı onayı bekliyor, `QUIP_DRAFTS=false` ile yalnız onaylılar. Etiket "FAZ1 TR ARAYUZ + G018 KONTUR". tsc (index.tsx, copy.ts) temiz, worklet testi PASS.
- 2026-11-11 FAZ1 telefon testi (ScreenRecording 14-12-13): kullanıcı "+N puan güzel olmuş"; "Oha" fazla kaba, kelime yerine emoji. Ünlemler emojiye çevrildi: 2 kule 👏, 3 🔥, 4 🤩, 5+ 🧿🔥 (40 pt, gölgesiz). Diğer FAZ1 öğeleri hakkında yorum yok.
- 2026-11-11 Kullanıcı: roket emojisi de olabilir / kendi emojimizi üretebiliriz; espriler "hepsi birbirinden kötü, yapmasak da olabilir". Emojiler: 2 👏, 3 🔥, 4 🚀, 5+ 🧿🚀. Espri balonu `QUIP_ON=false` ile gizlendi (havuz kodu duruyor); kart: skor + rekor/fark + "Bir daha". Kıvılcım'ın ANALIZ-2026-11-11 raporu geldi (shared/ANALIZ-2026-11-11-kivilcim.md): ek bulgu aynalı arka planda çift köprü (kare-15) → katman A/B önerisi (3 görsel çağrısı, ayrı onay); sonuç kartında "rekora N kaldı" önerisi FAZ1'de var.
- 2026-11-11 KARAR (kullanıcı): "Espri olmasın." Sonuç kartında espri satırı yok (`QUIP_ON=false` kalıcı). Havuz kodu src/game/copy.ts'de pasif duruyor; yeniden açılması ancak yeni, oyuna bağlı bir yazım turu ve kullanıcı seçimiyle. Diyalog entegrasyonu teknik soru 5 bu kararla kapandı.
- 2026-11-11 FAZ2 (kullanıcı: "başlayalım"): (a) `FAZ2_SQUASH` — GORSEL-017'deki görsel iniş esnemesi (ayak pivotlu, 190 ms) yeniden açıldı; (b) `FAZ2_DUST` — her yeni kuleye inişte 6 parçalı bej/kiremit toz bulutu (420 ms, tek öğe); (c) `CHAR_SIZE_TRIAL=1.4` — karakter aynı ayak pivotu etrafında 1,4× çiziliyor (fizik/çarpışma aynı); (d) ses: expo-audio ~58.0.11 eklendi (app.json eklentisi mikrofon/arka plan kapalı, pod install), 5 ses kodla sentezlendi (assets/sounds: charge, land, multi, record, fall; üçüncü taraf örnek yok, lisans/maliyet yok). Olaylar: şarj başı/bitişi, yeni kuleye iniş, çoklu atlama, düşüş ya da yeni rekor (vapur düdüğü). Sessiz anahtarına uyar, müzikle karışır. Sentez betiği oturum scratchpad sfx.py. Etiket "FAZ2 SES + TOZ+ESNEME, KARAKTER x1.4". tsc temiz, worklet testi PASS.
- 2026-11-11 FAZ2 telefon testi (ScreenRecording 14-39-15, 113 sn): kullanıcı "sesler makul, karakter boyutu iyi, toz ve esneme hissediliyor, takılma yok; sesler bazen gelmiyor". Ses izi şablon eşleştirmeyle çözüldü: 40 şarjın hepsi duyuluyor; 9 zıplamada iniş sesi yok — 6'sı aynı kuleye kısa sekme (skor değişmiyor, iniş sesi yalnız yeni kulede çalıyordu), 3 düşüşte (skor 4, 18, 28) düşüş sesi yok, 1 skorlu inişte "tak" yok. Neden: play() bekletilmeyen seekTo(0)'dan önce çağrılıyordu. Düzeltme: ses başına 2 oynatıcı (sırayla), play() seek bittikten sonra; "tak" artık her iniş temasında (UI iş parçacığından runOnJS). Karakter 1,4× kabul.
- 2026-11-11 OSURUK-2026-11-11 (kullanıcı fikri: zıplarken osuruk sesi + uçak izi gibi bulut, inişte kesilsin). Üç bağımsız editör (tasarım, sanat, pazar): koşullu evet — tekrar yorgunluğu, kamusal alan utancı, marka ("osuruk oyunu") ve yaş derecesi riski; öneri: varsayılan kapalı, açılabilir "Gaz Modu", şarja bağlı büyüklük, 5–6 ses havuzu, krem pofuduk bulut (B), iz yalnız geride ve kısa ömürlü, inişte kesilir. Benim önerim: önce kodla sentez ses + 6 bulutluk iz ile bayraklı deneme. Rapor: https://claude.ai/artifact/3Fx1nDWF6khwjEb9zUFTcq ; ayrıntı ai_review_evidence/OSURUK-2026-11-11/. Kıvılcım'a soruldu (CODEX-MESAJI-OSURUK-2026-11-11.md), yanıt bekleniyor. Kod değişmedi.
- 2026-11-11 GAZ DENEME (kullanıcı: "Evet, deneme yap"): `FART_TRIAL` bayrağı, her zıplamada açık (deneme). Ses: 5 kodla sentezlenmiş çizgi film osuruğu (assets/sounds/fart-s1/s2 kısa, m1/m2 orta, l1 uzun), bırakılan şarja göre grup seçilir, art arda aynısı çalmaz; inişte ve oyun sonunda susar. İz: 6 bulutluk sabit havuz (B "pofuduk kesik iz"), kalça hizasında gövdenin biraz gerisinden doğar, kalkışta 55 ms, sonra 105 ms aralıkla; 650 ms'de büyüyüp söner; boyu şarja bağlı (0,6–1,4); inişte tümü 140 ms'de "pof" (1,6×, sönme). Yalnız transform/opaklık; her bulut 4 sabit daire (kırpma maskesi yok). Saat yalnız bulut ekrandayken işler. Etiket "GAZ DENEME + FAZ2". tsc temiz, worklet testi PASS. Sentez betiği oturum scratchpad fart.py.
- 2026-11-11 GAZ DENEME telefon testi (ScreenRecording 14-56-54): kullanıcı "gaz görüntüsü osuruk gibi olmamış, ses osuruk sesi değil". Karelerde bulutlar karakterin yanında birkaç piksellik soluk noktalar (kutu 44 birim, krem, denizde kayboluyor). v2: bulut kutusu karakter boyunun %45'i, açık sarı-yeşil loblar + zeytin kenar ve gölge + açık vurgu (çizgi film gaz bulutu), ilk bulut 1,5× patlama, 800 ms ömür, daha opak. Ses v2: "kapak çırpma" modeli — saniyede 40–110 düzensiz darbe, her darbe 220–330 Hz sönümlü rezonans (telefon hoparlörünün verebildiği bant), nefes gürültüsü, kesik boşluklar ve "pfft" kuyruğu; enerji %58–64'ü 150–600 Hz. Önizleme ai_review_evidence/OSURUK-2026-11-11/osuruk-v2-dinle.wav. Etiket "GAZ DENEME v2 + FAZ2".
- 2026-11-11 GAZ v2 telefon testi (ScreenRecording 15-04-35): kullanıcı "gaz çıkışı güzel, ama kıçtan çıkmalı, biraz yukarıdan çıkıyor; ses istediğim ses değil". Karelerde en yeni bulut göğüs-omuz hizasında. v3: çıkış noktası boyun %42'si → %27'si, gövdeden geri kayma %16 → %11. Ses için sentez yerine gerçek kayıt seçenekleri kullanıcıya soruldu.
- 2026-11-11 GAZ v3: kullanıcı ses için "Ücretsiz lisanslı kayıt" seçti ve 6 dosyanın indirilmesini onayladı. Pixabay, aPebble "Fart 3–8" (Pixabay Content License: ücretsiz, ticari serbest, atıf gerekmez) yerleşik tarayıcıdan indirildi; boşluklar kırpıldı, tepe −1 dB, mono 22,05 kHz → assets/sounds/fart-s1/s2 (0,33/0,49 sn), m1/m2 (0,65/0,49), l1/l2 (0,87/0,86). Lisans notu assets/sounds/LICENSE-PIXABAY.md. Şarja göre grup: <0,35 kısa, <0,85 orta, üstü uzun. Kodla sentezlenen osuruklar kaldırıldı. Etiket "GAZ DENEME v3 GERCEK SES + FAZ2".
- 2026-11-11 GAZ v3 telefon testi (ScreenRecording 20-26-33): kullanıcı "daha iyi olmuş" (gerçek ses kayıtları + kalçadan çıkış). Açık karar: deneme her zıplamada açık; editörlerin önerisi varsayılan kapalı / açılabilir "Gaz Modu" ya da seyrek tetik (Kıvılcım). Commit bekliyor.
- 2026-11-11 KARAR (kullanıcı): "Her zıplamada kalsın." Gaz (ses + iz) her zıplamada açık; Gaz Modu kilidi/seyrek tetik yapılmayacak. Not: yayından önce App Store yaş derecelendirme anketinde "kaba mizah" beyanı gözden geçirilmeli (editör uyarısı).
TESLIM_HAZIR: GORSEL-018 12 cephe + kontur, FAZ1 Türkçe arayüz/sonuç kartı, FAZ2 ses/toz/esneme/karakter 1,4×, GAZ v3 (her zıplamada) — frontend/app/index.tsx, src/game/{sfx,copy}.ts, assets/sounds/, g018/facade-atlas-g018.jpg; telefonda kabul edildi, dal oyun/faz1-faz2-gaz commit; main birleştirme ve push kullanıcı onayı bekliyor.
- 2026-11-11 FAZ2 kalanları (kullanıcı: "faz 2'nin kalanlarını da yapalım"): (a) `FAZ2_HALO` — karakterin çevresinde ince sıcak-beyaz hale: aynı pozun 4 renklendirilmiş (tintColor) kopyası 9 sprite px kaydırmalı, pozun kendi animasyonlu görünümü içinde (ek eşleyici yok, gölge/offscreen yok); etiket "FAZ2 HALE + GAZ". (b) Şarjda yüz ifadesi: 3 ifade (gerginlik, ıkınma, "patlamak üzere") için Kıvılcım brief'i CODEX-MESAJI-FAZ2-IFADE-2026-11-11.md + baş referansları ai_review_evidence/FAZ2-IFADE-2026-11-11/; gönderim bilgisayar başka oturumda meşgul olduğu için bekliyor; üretim maliyeti kullanıcı onayına tabi.
- 2026-11-11 21:01 FAZ2-IFADE brief'i Kıvılcım'a gönderildi (computer use); maliyet bildirimi ve örnek ifade bekleniyor.

- 2026-11-12 11:01 FAZ2-IFADE: Kıvılcım 1+2 çağrı planı ve "kredi tutarı görünmüyor" notu verdi; kullanıcı "Evet, 1 çağrı" dedi, onay Kıvılcım'a iletildi (yalnız %50 örneği). Kullanıcı videosu 10-48-42: yüzde değişiklik yok — beklenen, ifade henüz üretilmedi.
- 2026-11-12 11:04 FAZ2-IFADE %50 örnek geldi (Kıvılcım, 1254² kaynak). Claude Code kontrolü: 516/1254 ölçek + (1,0) kaydırma ile siluet IoU 0,97; eski-yalnız 3088 px, yeni-yalnız 1929 px (169758 içinde, ince kontur farkları). Poza doğrudan bindirme temiz, boyun ekleminde iz yok. Kanıt: ai_review_evidence/FAZ2-IFADE-2026-11-11/karsilastirma-050.jpg. Oyuna bağlanmadı; kullanıcı kabulü bekleniyor.
- 2026-11-12 11:16 FAZ2-IFADE %75 ve %100 geldi (kullanıcı onayıyla 2 çağrı). Claude Code kontrolü: ölçek 0,41; siluet IoU 075=0,961 (087 pozunda da 0,961), 100=0,94 (şişen yanaklar bilerek taşıyor). Bindirme temiz; çene altında 502. satır sınırında çok ince bir ek izi var, bağlarken yumuşatılacak. Kanıt: karsilastirma-tum.jpg, zoom-075-100.jpg. Oyuna bağlanmadı; kullanıcı kabulü bekleniyor.
- 2026-11-12 11:35 FAZ2-IFADE bağlandı (kullanıcı: "Evet, bağla ve kur"): character-pose.ts FAZ2_IFADE=true; %50/%62 pozlarına 050, %75/%87 pozlarına 075, %100 pozuna 100 yüzü. Yeni dosyalar assets/characters/charge-{050,062,075,087,100}-r12-ifade.png (üst 502 px baş, alt 36 px yumuşak geçiş; tuval/pivot aynı). Fizik, kamera, çatı dokunulmadı. tsc: oyun dosyaları temiz (src/theme.ts eski hataları ayrı). Release BUILD SUCCEEDED, telefona kuruldu (seq 3976), etiket "FAZ2 IFADE + HALE + GAZ". Kullanıcı testi bekleniyor.
- 2026-11-12 11:38 Kullanıcı videosu 11-35-49 (yorumsuz): sonuç kartı etiketi "FAZ2 IFADE + HALE + GAZ" (doğru paket). 12 şarjın başı/sonu karşılaştırıldı: şarj sonunda ıkınma (kapalı göz, kızarık yanak) ve tam şarjda fal taşı göz + balon yanak görülüyor; kısa şarjlarda eski yüz kalıyor (beklenen). Kanıt: ai_review_evidence/FAZ2-IFADE-2026-11-11/video-1135-sarj-basi-sonu.jpg.
- 2026-11-12 FAZ2-IFADE kullanıcı kararı: "Kalsın". FAZ2_IFADE=true ve FAZ2_HALO=true kalıcı.
TESLIM_HAZIR: FAZ2 tamam — hale + şarj yüz ifadeleri (050/075/100) telefonda doğrulandı, kullanıcı kabul etti (2026-11-12).
- 2026-11-12 YOL-2026-11-12: "nasıl devam edelim" için 4 bağımsız görüş (tasarım, sanat, pazar, Kıvılcım) alındı; birleşik rapor ai_review_evidence/YOL-2026-11-12/rapor.html. Öneri: 1) Faz 2 kapanışı (ses aç/kapa, görünen ad Çarşamba, iCloud kopyaları, commit), 2) görselsiz "yolculuk" denemesi (15 kulede durak + semt adı + gün tonu + iskele hedefi), 3) TestFlight betası (ücretli Apple hesabı kararı). Kullanıcı kararı bekleniyor.
- 2026-11-12 11:49 Faz 2 kapanışı (kullanıcı: "Evet, başla"): sağ üstte kalıcı ses aç/kapa düğmesi (🔊/🔇, carsamba.sfxMuted.v1; kapalıyken tüm sesler durur). Kullanıcı kararı: ürün adı "Çarşamba" olmayacak, yeni ad belirsiz; görünen ad değiştirilmedi. iCloud kopyaları (kare-3 2.jpg, kontakt 2.jpg) silindi. Release BUILD SUCCEEDED, telefona kuruldu (seq 4024). Telefon testi bekleniyor.
- 2026-11-12 YAPI-2026-11-12: "etap mı sonsuz mu, hangi özellikler" için 4 görüş (tasarım, sanat, pazar, Kıvılcım) alındı; dördü de melez: sonsuz koşu + duraklar, kayıt noktası yok. Rapor: ai_review_evidence/YAPI-2026-11-12/rapor.html. Öneri: 1. deneme duraklı sefer (görselsiz), 2. günün haritası. Kullanıcı kararı bekleniyor (iskele durağı, durak bonusu, semt sırası).
- 2026-11-12 DURAK SEFERİ v1 (kullanıcı: "Evet, başla"; YAPI raporundaki önerilen ayarlar): src/game/stops.ts (DURAK_SEFER=true). Duraklar kule 10/25/40/55 (Karaköy, Galata, Sirkeci, Eminönü İskelesi = vapura yetiştin), sonra her 15 kulede "Gece seferi N". Durakta oyun durmaz: 1,4 sn semt tabelası + vapur düdüğü + gökyüzü tonu bir adım (sabah→gece, yalnız arka plan). Puan bonusu yok. Zorluk durak başına basamak (t=durak/4); durak kulesi geniş, alçak fark (≤70), orta aralık. Sonuç kartı: "En uzak durak" + "X'e N kule kaldı". En uzak kuleye REKOR bayrağı (carsamba.farthestTower.v1). Fizik/kamera/siluet aynı. Sim 3000 tohum (DURAK-2026-11-12/sim_sonuc.txt): dar kule %1,6→30,6 kademeli, nefes kulesi %100 geniş, negatif aralık 0. Worklet testi PASS (./stops eklendi). Release BUILD SUCCEEDED, telefona kuruldu (seq 4032), etiket "DURAK SEFERI v1". Telefon testi bekleniyor.
- 2026-11-12 DURAK SEFERİ v2: kullanıcı (video 12-23-01) "atlayış olarak değil, baştan 15. kolona vardığında durak yazsa daha tutarlı olur" -> FIRST_STOP=15; duraklar 15/30/45/60 (iskele), sonra her 15. Tabelada "N. kule" yazıyor. Not: skor çoklu atlama bonusu yüzünden kule sayısından büyük; duraklar kule sayısına bağlı. Sim ve worklet testi PASS. Release kuruldu, etiket "DURAK SEFERI v2 (15 KULE)".
- 2026-11-12 Kullanıcı videosu 12-28-59 (yorumsuz): etiket "DURAK SEFERI v2 (15 KULE)" doğru. 7 turun skorları 24, 0, 14, 10, 14, 20, 22+: hiçbir tur 15. kuleye (Karaköy) varmadı; kart "Henüz durağa varmadın · Karaköy'e 3 kule kaldı" doğru çalışıyor. Tabela, gök tonu ve bayrak bu kayıtta görülemedi (durak yok).
- 2026-11-12 Kullanıcı kararı: "Böyle kalsın" — ilk 15 kule kolaylaştırılmayacak; durak 15. kulede, zorluk aynı.
- 2026-11-12 GÜNÜN HARİTASI v1 (kullanıcı: "tamamdır devam edelim"; YAPI raporunun 2. denemesi): src/game/daily.ts (DAILY_MAP=true). Yerel tarihten FNV tohumu -> o gün herkes aynı çatılar. Sonuç kartında "📅 Günün haritası · 12 Kasım" / "🎲 Serbest oyun" düğmesi; günlük modda HUD "GÜNÜN REKORU" + tarih etiketi, rekor ve en uzak kule (REKOR bayrağı) güne özel (carsamba.daily.v1, JSON); gün değişince sıfırlanır. Serbest mod rekoru ayrı kalır. Test: aynı gün aynı harita, farklı gün farklı (sim_gunluk.cjs); worklet PASS; tsc temiz. Release kuruldu, etiket "DURAK v2 + GUNUN HARITASI v1". Not: Çizgi film yöneticisi oturumundan kule görünümü revizyon önerisi geldi; kullanıcı onayı bekleniyor.
- 2026-11-12 Düzeltme (Adel & Alpi kitap serisi oturumu): Çizgi film yöneticisinden gelen kolon revizyonu isteği geçersiz (kullanıcı mesajı yanlış oturuma yazmıştı). Hiçbir madde uygulanmadı.
- 2026-11-12 GÖRÜNÜM REV (kullanıcı: "Üçünü de yap"): GORUNUM_REV=true. (1) arka plan yıkaması 0,14->0,26 (biraz soluk), (2) roof-tiles-g018-canli.png (doygunluk x1,22, parlaklık x1,06, üst 5 satır mahya vurgusu; PIL ile, üretim yok) + merkez şeridi (beyaz çizgi, merkez puanı 0) gizli, (3) ekran altında %16 yumuşak koyu geçiş. Siluet, fizik, kamera aynı. Web önizleme önce/sonra: ai_review_evidence/GORUNUM-2026-11-12/once-sonra.jpg. Release kuruldu, etiket "GUNLUK + DURAK + GORUNUM REV". Telefon testi bekleniyor.
- 2026-11-12 GÜNÜN HARİTASI v2: kullanıcı (video 12-58-57) "serbest oyun / günün oyun sekmelerini kendin değiştiremiyorsun, oyunu başlatmak ya da bir daha oynamak zorunda kalıyorsun" -> tur başında (skor 0, ilk zıplamadan önce) skorun altında "🎲 Serbest | 📅 12 Kasım" sekmesi; dokununca harita hemen değişir. Sonuç kartındaki düğme de duruyor. Web önizlemede iki yön denendi. Release kuruldu, etiket "GUNLUK v2 SEKME + DURAK + GORUNUM".
- 2026-11-12 Kullanıcı kararı: "günlük mod işini pek beğenmedim, bu oyun tekrara düşmemeli" -> DAILY_MAP=false (sekme ve kart düğmesi yok; her tur yeni rastgele harita). Kod duruyor. Release kuruldu, etiket "DURAK + GORUNUM (GUNLUK KAPALI)".
- 2026-11-12 Kullanıcı videosu 13-09-46 (yorumsuz, 44 sn): mod sekmesi ve kart düğmesi yok (günlük kapalı sürüm doğru). 6 tur: 11, 8, 0, 0, 4, 6; hiçbiri 15. kuleye varmadı (en iyi: Karaköy'e 9 kule kaldı). 12-28 ve 13-09 kayıtlarında toplam 13 turun hiçbiri ilk durağa ulaşmadı; tabela/gök tonu/bayrak telefonda hâlâ görülmedi.
- 2026-11-12 Kullanıcı videosu 13-15-13: ilk kez duraklara varıldı (skor 66): "Karaköy · 15. kule", "Galata · 30. kule" tabelaları ve kart "En uzak durak: Galata · Sirkeci'ye 11 kule kaldı" doğru. Bulgular: gök tonu ölçümde çok zayıf (mavi ~%5 ısındı), REKOR bayrağı görülmedi (web testinde çiziliyor ama çok küçüktü), tabela alt satırı "+N" yazısıyla üst üste biniyordu. Düzeltme v3: ton katmanları güçlendirildi (0,20/0,30/0,36/gece 0,50), bayrak 54 px direk + 14 pt yazı, mahyanın ucunda; tabela alt satırı tabelanın içinde, tabela görünürken "+N" %34'e iniyor.
- 2026-11-12 Kullanıcı: "ses tuşu önce telefonun sesini, sonra kendi sesini açıp kısıyor". Neden: expo-audio her ses bitince iOS ses oturumunu kapatıyor (keepAudioSessionActive yoksa deactivateSession); oturum kapalıyken donanım tuşları zil sesini değiştirir. Düzeltme: oyuncular keepAudioSessionActive:true + açılışta setIsAudioActiveAsync(true). Sessiz anahtarına uyma aynı. Release kuruldu, etiket "DURAK v3 + SES OTURUMU + GORUNUM". Telefon testi bekleniyor.
- 2026-11-12 Kullanıcı videosu 13-21-50 (yorumsuz, 95 sn): ses tuşu düzeltmesi tutuyor — ses ayarında "Zil Sesi" göstergesi yok, yalnız medya ses çubuğu. Karaköy durağına iki turda varıldı (skor 36 ve 46+); Karaköy sonrası gök ölçümde ısındı (gök R 110->116, B 122->115; deniz açıldı), göz kararı fark ediliyor ama hafif. REKOR bayrağı bu kayıtta ekrana girmedi: bayrak şimdiye kadarki en uzak kulede (önceki kayıtta ~33. kule) ve bu turlar oraya yaklaşmadı. Kanıt: DURAK-2026-11-12/video-1321-ton.jpg.
- 2026-11-12 Kullanıcı: "Evet, commit et" — duraklı sefer v3, görünüm revizyonu, ses oturumu düzeltmesi, (kapalı) günün haritası kodu ve YAPI/DURAK/GORUNUM kanıtları commit edildi. Push yok.
- 2026-11-12 Kullanıcı: "push" — terminalde GitHub kimliği yok; GitHub Desktop "Push origin" ile gönderildi. origin/main = 79a0a88 (git ls-remote ile doğrulandı). Bu satır commit edilmedi.
- 2026-11-12 İSKELE ANI + GECE (kullanıcı: "geliştirmeye devam edelim"): 60. kule Eminönü İskelesi'nde altın tabela (2,6 sn), çift vapur düdüğü, kilim renklerinde 22 parça konfeti (~1,9 sn, yalnız transform/opaklık), başarı titreşimi; diğer duraklarda orta titreşim. İskeleden sonra gece tonunda gökte 18 yıldız (tek katman, opaklık). Web önizlemede geçici tetikleyiciyle denendi (tabela + konfeti + gece görüldü), tetikleyici kaldırıldı. Release kuruldu, etiket "ISKELE ANI + GECE YILDIZ + SES". Kullanıcıya Apple Developer kayıt adımları anlatıldı (iPhone'da Apple Developer uygulaması → Enroll, bireysel).
- 2026-11-12 KARTPOSTAL ALBÜMÜ v1 (kullanıcı seçimi): src/game/postcards.ts (POSTCARDS_ON=true). 5 kartpostal (Karaköy, Galata, Sirkeci, Eminönü İskelesi, Gece seferi) mevcut Boğaz arka planından PIL ile kırpıldı + krem çerçeve (assets/postcards/, yeni üretim yok). Bir durağa ilk kez varınca açılır (carsamba.postcards.v1); tabelada "· 📮 yeni kartpostal", sonuç kartında "📮 Yeni kartpostal: X" ve "📮 Kartpostallar n/5" düğmesi; albümde kilitliler "? · N. kule". Web önizlemede geçici tetikleyiciyle denendi, kaldırıldı. Release kuruldu, etiket "KARTPOSTAL ALBUMU v1". Not: önceki turlarda varılan duraklar geriye dönük açılmaz; albüm boş başlar.
- 2026-11-12 Kullanıcı videosu 14-40-46 (yorumsuz): albüm akışı telefonda çalışıyor. Karaköy (skor 34) tabelası "15. kule · 📮 yeni kartpostal", sonuç kartında yeni kartpostal satırı, albümde Karaköy açık (1/5), kilitliler "30/45/60/75. kule". Kanıt: DURAK-2026-11-12/video-1440-kartpostal.jpg.
- 2026-11-12 Kullanıcı: "Evet, ikisini de" — iskele anı + gece yıldızları ve kartpostal albümü commit + push.
- 2026-11-12 İSTANBUL ANLIK OLAYLARI v1 (kullanıcı seçimi): src/game/AmbientEvents.tsx (AMBIENT_ON=true). Oyun sürerken ilk 6-12 sn sonra, sonra her 18-32 sn'de bir 3-5 martılık sürü 7,5 sn'de ekranı geçer (gök bandı %10-24, kanat çırpma scaleY, yön rastgele; kuleler önde). Martı görseli Boğaz arka planındaki martıdan gök mavisi ayıklanarak çıkarıldı (assets/environment/ambient/marti.png, üretim yok). 40-70 sn'de bir uzaktan vapur düdüğü (record.wav, ses 0,14). Fizik/puan değişmedi. Web önizlemede sürü görüldü. Release kuruldu, etiket "ISTANBUL OLAYLARI v1 (MARTI)". Kedi/çamaşır olayı yapılmadı (temiz kesilmiş görsel yok).
- 2026-11-12 Kullanıcı videosu 15-04-00 (yorumsuz, 3 dk): martı sürüleri telefonda görülüyor (ör. skor 24, 33, 18-20 ve 26 karelerinde 3-5 martılık sürüler), arka plandaki çizili martılarla uyumlu; ufuk çizgisine yakın uçuyorlar. Karaköy iki kez tetiklendi. Kanıt: OLAY-2026-11-12/video-1504-gokyuzu.jpg.
- 2026-11-12 Kullanıcı: "Evet, ikisini de" — martı sürüsü ve uzak vapur düdüğü commit + push.
- 2026-11-12 FARK-2026-11-12: "benzerlerinden ayıran" için 4 görüş (tasarım, sanat, pazar+web, Kıvılcım). Ortak teşhis: kostümlü Jump Jump, gaz süs, içerik 15. kuleden sonra. Öneriler: A gaz kurtarışı (havada tek itiş, fiziğe dokunur; tasarım+pazar), B patlama eşiği (tam şarjda son an penceresi, fizik aynı; sanat+tasarım yedeği), C çatı postası (Kıvılcım). Önerim: önce B, sonra A anahtarla. Rapor: ai_review_evidence/FARK-2026-11-12/rapor.html. Kullanıcı kararı bekleniyor.
- 2026-11-12 PATLAMA EŞİĞİ v1 (FARK raporu B; kullanıcı: "Evet, başla"): OVERCHARGE=true. Tam şarja (0,45 sn) ulaşınca 500 ms "son an" penceresi; amca titrer ve hafifçe şişer (ChargePoses strain, yalnız transform). Pencerenin son %40'ında bırakmak "Tam kıvam! +2 👌" (+2 puan, güçlü titreşim). Pencereyi kaçırınca amca en yüksek güçle kendiliğinden fırlar: "Dayanamadı! 💨", gaz bulutu 2,2x, uyarı titreşimi. Fırlatma hızı yine jumpVelocity(c), fizik aynı. Fırlatma kodu doLaunch(endedAt, mode) worklet'ine toplandı (parmak kalkınca + pencere dolunca). Web önizlemede dokunma olaylarıyla denendi: 1400 ms basılı tut -> "Dayanamadı!", 850 ms -> "Tam kıvam! +2" (skor 6->8). Release kuruldu, etiket "PATLAMA ESIGI v1 (500ms)". Telefon testi bekleniyor.
- 2026-11-12 Apple Developer Program onaylandı (e-posta 16:50, sipariş W1460748286). Eski 7 günlük profil ~/Library/Developer/Xcode/UserData/eski-profiller/ altına alındı; yeniden derlemede yeni profil: oluşturma 2026-11-12, bitiş 2027-11-12 (1 yıl). Aynı ekip kimliği (6L6XYSRG28). Telefona kuruldu. 17 Kasım imza sorunu çözüldü.
- 2026-11-12 HIKAYE-2026-11-12: 5 görüş (anlatı, tasarım, sanat, pazar+isim araması, Kıvılcım); 4/5 buharlı vapur. Birleşik öneri "Son Vapur": amca son buharlı vapurun ateşçisi, buhar içinde kaldı (şarj=kazan basıncı, Tam kıvam=kaptanın sözü, Dayanamadı=supap, iz=baca dumanı); her tur aynı akşam 19.40; gece seferinde ters köşe "Bu kez yolu sen gösterdin." Açılma: saat/vapur/düdük ilk turda, kart arkaları, birikimli parçalar. İsim önerisi Son Vapur (eşleşme bulunamadı). App Store Connect kaydı isim kararına kadar beklemede (form açık, Create basılmadı). Rapor: ai_review_evidence/HIKAYE-2026-11-12/rapor.html.
- 2026-11-12 Kullanıcı kararı: "Son Vapur" adı "çok basit", daha esprili (İngilizce olabilir) isim istendi; ardından "hikayeyi beğenmedim" — buharlı vapur/ateşçi hikâyesi reddedildi. Yeni yön soruldu.
- 2026-11-12 HIKAYE2-2026-11-12 (komik gizem, düğün yok): 4 görüş. Seçenekler: 1 Martı takma dişi kaptı (anlatı+mizah ayrı ayrı; isim Toot Pursuit / Tooth or Dare / Dişini Sıkan Amca), 2 Gökteki senet (gaz iziyle göğe yazı; Air Mail/Hava Postası), 3 Tut Amca (Uncle Tut), 4 Simit nerede (Kıvılcım). Önerim 1 + Toot Pursuit. Rapor: ai_review_evidence/HIKAYE2-2026-11-12/rapor.html.
- 2026-11-12 Kullanıcı: 2. tur komik gizem seçeneklerinin hiçbirini seçmedi ("hiçbiri"). Hikâye ve isim açık.
- 2026-11-12 HIKAYE3-2026-11-12 (büyük gizem, gaz bağımsız, ton gizem): 4 görüş. A Kule Nerede? (Galata yok, gölgesi var, amca geri inşa ediyor; Who Took Galata?), B Haritada olmayan mahalle (3 kaynak; Çatıköy/Off the Map; varyant Yukarı Mahalle), C Yer değiştiren ev (Wrong Address), D Sürü (Flock of Stone). Önerim A. Rapor: ai_review_evidence/HIKAYE3-2026-11-12/rapor.html.
- 2026-11-12 Kullanıcı: 3. tur büyük gizem seçeneklerinin de hiçbirini seçmedi ("hiçbiri"). Yöntem değişikliği: kısa tek cümlelik çok farklı fikir listesiyle yön bulma.
- 2026-11-12 HIKAYE4-2026-11-12 (tohum: beklenen büyük İstanbul depremi, hassasiyet çerçeveli): 4 görüş birleşti — deprem gösterilmez/adı geçmez; A Kim ışığı yaktı? (pencere/lamba işaretleri, final Buradayız), B Çatıdaki emanetler (anahtar/çanta komşu zinciri). Önerim A + B gündüz katmanı, isim Kim Işığı Yaktı? / Who Lit the City?. Uyarılar: mağazada deprem kelimesi yok, farkındalık iddiası yok, düdük gizem nesnesi değil. Rapor: ai_review_evidence/HIKAYE4-2026-11-12/rapor.html.
- 2026-11-12 Kullanıcı: "İstanbulun ilk adı nedir araştıralım". Bulgu: bilinen en eski ad Lygos (Yaşlı Plinius; MÖ 13.-11. yy, muhtemelen Trak yerleşimi, Sarayburnu; anlamı bilinmiyor), sonra Byzantion (Megaralılar, MÖ ~667/660), Augusta Antonina (kısa süre), Konstantinopolis / Nova Roma (330), Kostantiniyye, İstanbul (1930 posta kanunuyla tek resmi ad). App Store'da Lygos adlı oyun yok (yalnız bir iş uygulaması). İsim/hikâye adayı olarak sunuldu.
- 2026-11-12 KARAR (kullanıcı): oyunun adı "Byzantion" ("byzantion işte bu"). App Store'da aynı adlı oyun bulunamadı; aynı adlı bir masa oyunu var (Byzantion: The Justinian Era). Hikâye henüz açık.
- 2026-11-12 App Store Connect kaydı oluşturuldu: Byzantion (iOS, Türkçe, bundle com.urazonturk.carsamba, SKU byzantion-ios-001). Görünen ad Byzantion, ikon amcanın %100 yüzü (bordo zemin), ITSAppUsesNonExemptEncryption=false. Arşiv + yükleme: ARCHIVE SUCCEEDED, EXPORT SUCCEEDED (dSYM uyarıları zararsız). Apple işliyor.
- 2026-11-12 TestFlight: derleme 1.0.0 (1) Validated, iç test grubu "Ekip" (otomatik dağıtım açık) oluşturuldu, kullanıcı test eden olarak eklendi; davet e-postası 18:41 geldi. Dış test (arkadaşlar) henüz açılmadı.
- 2026-11-12 Kullanıcı: "TestFlight da oyun açıldı, her şey tamam" — Byzantion 1.0.0 (1) TestFlight üzerinden telefonda çalışıyor.
- 2026-11-12 Kullanıcı: "Evet, ikisini de" — patlama eşiği, Byzantion adı/ikon, FARK ve HIKAYE raporları commit + push.
- 2026-11-12 PATLAMA v1 (KIRLI AMCA) — kullanıcı: "çok basınca adam patlasın boka bulansın" → seçenek "b": aşırı basışta (zorunlu fırlatma) kahverengi patlama + "PATLADI! 💩"; amca o koşu boyunca lekeli kalır, başının üstünde 3 sinek döner; yeniden başlayınca temizlenir. Koşu devam eder, fizik/kamera değişmedi. Bayrak: SPLAT_ON (app/index.tsx), lekeler ChargePoses `dirty`. Web önizlemede patlama, popup, lekeler ve sinekler görüldü; Release telefona kuruldu. Commit yok.
TESLIM_HAZIR: PATLAMA v1 (KIRLI AMCA) telefonda — kullanıcı onayı bekleniyor.
- 2026-11-12 Kullanıcı: "Beğendim, commit" — PATLAMA v1 (KIRLI AMCA) commit edildi (push yok).
- 2026-11-13 Dış TestFlight (kullanıcı: "iki arkadaşıma göndermek istiyorum", "sen yap"): 1.0.0 (2) (PATLAMA v1 dahil) yüklendi; dış grup "Arkadaşlar" açıldı, test bilgisi (açıklama, geri bildirim e-postası, iletişim) kaydedildi, giriş gerekmez; derleme Beta App Review'a gönderildi (Waiting for Review). Genel bağlantı: https://testflight.apple.com/join/rTMbjKcS (en fazla 10 kişi; inceleme onaylanınca çalışır).
TESLIM_HAZIR: Dış TestFlight bağlantısı hazır — Apple beta incelemesi bekleniyor.
- 2026-11-14 Apple beta incelemesi: 1.0.0 (2) "Approved"; genel bağlantı https://testflight.apple.com/join/rTMbjKcS artık çalışır (0/10 test eden).
- 2026-11-14 GAME CENTER v1 (kullanıcı: Google/Facebook/Instagram/Apple ile giriş + arkadaş skorları istedi; seçenekler sunuldu, "Game Center ile başla"): yerel Expo modülü `modules/byzantion-gamecenter` (Swift, GameKit) — açılışta Apple hesabıyla otomatik giriş, serbest oyunda her koşu sonu skoru `byzantion.rekor` tablosuna gönderilir (günün haritası gönderilmez), oyun sonu kartında "🏆 Arkadaşlarla sıralama" düğmesi (Apple'ın sıralama ekranı, varsayılan Arkadaşlar). Entitlement `com.apple.developer.game-center` (app.json + ios). App Store Connect: klasik skor tablosu "Rekor" (ID byzantion.rekor, tamsayı, en iyi skor, yüksekten düşüğe, Türkçe ad "Rekor", ek " puan"). Instagram girişi Meta tarafından kapatıldığı için yok; Google/Facebook girişi Apple ile Giriş zorunluluğu ve sunucu gerektirdiği için ertelendi. Release derleme başarılı; fizik/kamera/çatı değişmedi.
TESLIM_HAZIR: GAME CENTER v1 telefonda (Release kurulu) — kullanıcı denemesi bekleniyor; arkadaşlar için build 3 TestFlight yüklemesi onay bekliyor.
- 2026-11-14 Kullanıcı: "Denedim, yükle" — 1.0.0 (3) (GAME CENTER v1) TestFlight'a yüklendi, "Arkadaşlar" grubuna eklendi; Apple incelemesi istemeden doğrudan "Testing" oldu (test notu Türkçe, test edenlere otomatik bildirim açık). İki arkadaş 1.0.0 (2)'yi kurmuştu (iPhone 15 Plus, iPhone 13).
TESLIM_HAZIR: GAME CENTER v1 arkadaşlara gönderildi — 1.0.0 (3) TestFlight'ta "Testing".

## ZORLUK KADEMESİ 1 — 2026-11-14
- İstek: "bir kademe zorlaştıralım oyunu" (bir arkadaş oyunu kolay buldu; "her ikinci kolonu kaldır" fikri, boşluk zıplama menzilini aşacağı için yerine bu yapıldı).
- Değişen (yalnız kule dizilimi, `src/game/config.ts` `ZORLUK_KADEMESI`): geniş kule 76-96 → 70-90, orta 56-68 → 52-64 (dar 38-46 aynı); dar kule oranı 0.05→0.42 yerine 0.15→0.50, geniş 0.55→0.20 yerine 0.45→0.15; ilk dar kule 6 yerine 4. kuleden sonra; ısınma 3 yerine 2 kule; yükseklik farkı erken 220→250, geç 180→210.
- Değişmeyen: zıplama fiziği, kamera, çatı silüeti, kule boşlukları (gapEarly/gapLate), başlangıç kulesi (startTowerWidth 96, kamera başlangıcı aynı).
- Simülasyon sonucu (`ai_review_evidence/ZORLUK-2026-11-14/sim_zorluk.cjs`, çıktı `sim_zorluk_cikti.txt`; 30 koşu × 90 kule, gerçek kod, eski = git HEAD): ulaşılamayan zıplama eski 0/2700, yeni 0/2700. Ortalama basış penceresi ~%5-7 daraldı (ör. 1-14. kule 72.0 → 67.2 ms, 46-59. kule 67.5 → 64.0 ms). Dar kule oranı ör. 46-59. kulede %29 → %36. 40 ms'den dar pencere %0.3 → %1.6; en dar pencere 32 → 14 ms (7. kule, dar ve 218 birim yukarıda; nadir).
- Cihazda test edilmedi. Geri alma: `ZORLUK_KADEMESI = false`.
TESLIM_HAZIR: ZORLUK KADEMESİ 1 — kule dizilimi bir kademe zorlaştı, fizik aynı; simülasyonda tüm zıplamalar yapılabilir; telefonda denenmedi.
- 2026-11-15 Kullanıcı: "Evet, kur" — ZORLUK KADEMESİ 1 Release olarak iPhone'a kuruldu (etiket "ZORLUK 1 + GAME CENTER", paket içeriği strings ile doğrulandı).
TESLIM_HAZIR: ZORLUK KADEMESİ 1 telefonda — kullanıcı denemesi bekleniyor; commit edilmedi.
- 2026-11-15 Kullanıcı ZORLUK KADEMESİ 1'i beğenmedi → `ZORLUK_KADEMESI = false` (kule dizisi HEAD ile aynı, sim doğrulandı; telefondaki sürüm hâlâ zor olan).
- 2026-11-15 Rapor: kolay ilk durak + Kurukafa güçlendirmesi + iki kişilik online, Codex ikinci görüşüyle: `ai_review_evidence/KURUKAFA-ONLINE-2026-11-15/RAPOR.md`. Kod yazılmadı.
TESLIM_HAZIR: KURUKAFA-ONLINE-2026-11-15 — rapor `ai_review_evidence/KURUKAFA-ONLINE-2026-11-15/RAPOR.md`; kullanıcı kararı bekleniyor (kolay ilk durak, kurukafa %10/%20 ve süre/zıplama, online A/B).
- 2026-11-15 KOLAY İLK DURAK (kullanıcı: "Evet, yap"): `src/game/config.ts` `ILK_DURAK_KOLAY` + `EASY_START`, `procedural-course.ts` içinde yalnız 1-14. kule için: dar kule yok, geniş kule ağırlığı 0.70, yükseklik farkı en fazla 160, boşluk üst sınırı 300. 15. kuleden sonrası, fizik, kamera, silüet aynı. Simülasyon (`ai_review_evidence/KURUKAFA-ONLINE-2026-11-15/sim_kolay_basla_cikti.txt`, gerçek kod, eski = git HEAD): 1-14. kule ort. basış penceresi 72.0 → 75.7 ms, en dar 37 → 50 ms, ulaşılamayan 0; 15-45. kule 72.0 → 72.0 ms (aynı dağılım). Worklet sıra testi PASS. Release derlendi, iPhone'a kuruldu (etiket "KOLAY ILK DURAK + GAME CENTER", paket içeriği doğrulandı). Commit edilmedi.
TESLIM_HAZIR: KOLAY İLK DURAK telefonda — kullanıcı denemesi bekleniyor; commit edilmedi.
- 2026-11-16 Kullanıcı: telefonda ilk 15 kule "bazen kolay bazen hâlâ zor". Analiz (`ai_review_evidence/KURUKAFA-ONLINE-2026-11-15/sim_ilk15_analiz_cikti.txt`, `sim_ilk15_varyant_cikti.txt`, W=402, gerçek kod): zor zıplamalar = uzun boşluk (ort. 236 vs 146) + daha yüksekteki hedef (dy −61 vs +64) + orta kule (64 vs 86); uzun basış gerektiği için hata payı oransal olarak küçülüyor. Varsayımla (basış hatası %8) 14 kuleyi düşmeden geçme tahmini: şu an %30, öneri C (yalnız geniş kule + boşluk ≤220 + yükseklik ±100) %62. Kodda yeni EASY_START alanları (mediumWeight, maxClimb) eklendi, değerleri mevcut davranışla aynı; öneri uygulanmadı.
TESLIM_HAZIR: İLK15-ANALİZ — öneri C kullanıcı kararı bekliyor.
- 2026-11-16 Kullanıcı: "Evet, C'yi kur" — EASY_START = yalnız geniş kule, boşluk ≤220, yükseklik farkı ±100 (tırmanış ≤100). Sim (kodun kendisi, `sim_ilk15_C_kodda_cikti.txt`): pencere p10/p50 72/82 ms, ulaşılamayan 0, tahmini 14 kuleyi düşmeden geçme %62 (varsayım: basış hatası %8). 15. kuleden sonrası, fizik, kamera, silüet aynı. Worklet testi PASS. Release iPhone'a kuruldu (etiket "KOLAY ILK DURAK C + GAME CENTER", paket doğrulandı). Commit edilmedi.
TESLIM_HAZIR: KOLAY İLK DURAK C telefonda — kullanıcı denemesi bekleniyor; commit edilmedi.
- 2026-11-16 Kullanıcı: "C seçeneğini beğenmedim A seçeneğini uygulayalım" — EASY_START = yalnız geniş kule; boşluk ≤300, yükseklik ±160 (ilk kolay sürümle aynı). Sim (kodun kendisi, `sim_ilk15_A_kodda_cikti.txt`): pencere p10/p50 65/75 ms, ulaşılamayan 0, tahmini 14 kuleyi düşmeden geçme %35 (varsayım: basış hatası %8). Worklet testi PASS. Release iPhone'a kuruldu (etiket "KOLAY ILK DURAK A + GAME CENTER"). Commit edilmedi.
TESLIM_HAZIR: KOLAY İLK DURAK A telefonda — kullanıcı denemesi bekleniyor; commit edilmedi.
- 2026-11-16 Rapor: yeni güzergâh (Kadıköy → Anadolu sahili → 1. Köprü → Avrupa sahili güneye → Eminönü), köprü geçişi algısı, Codex ikinci görüşüyle: `ai_review_evidence/GUZERGAH-2026-11-16/RAPOR.md`. Tespit: arka plan zaten Üsküdar çatılarından karşıya bakıyor. Kod yazılmadı.
TESLIM_HAZIR: GUZERGAH-2026-11-16 — rapor `ai_review_evidence/GUZERGAH-2026-11-16/RAPOR.md`; kullanıcı kararı bekleniyor (durak listesi, köprü adı, kutlama yeri, kartpostal sıfırlama, görsel aşamalar).
- 2026-11-16 Güzergâh revizyonu (kullanıcı: 1. köprü "Boğaziçi Köprüsü"; Avrupa'da kuzeye 2. köprü, Anadolu'ya dön, 3. köprüden Avrupa'ya): 12 duraklı liste, final Rumeli Feneri (180. kule), Codex ikinci görüşüyle — `ai_review_evidence/GUZERGAH-2026-11-16/RAPOR.md` REVİZYON bölümü. Kod yazılmadı.
TESLIM_HAZIR: GUZERGAH-2026-11-16 REVİZYON — üç köprülü liste; kullanıcı onayı bekleniyor.
- 2026-11-16 GÜZERGÂH 3 KÖPRÜ v1 (kullanıcı: "Evet, geçir"): `src/game/stops.ts` 12 durak (Harem, Üsküdar · Kız Kulesi, Kuzguncuk, Beylerbeyi, Ortaköy, Arnavutköy, Bebek, Rumeli Hisarı, Kanlıca, Beykoz, Anadolu Kavağı, Rumeli Feneri), FINAL_STOP 12, zorluk tavanı DIFFICULTY_CAP_STOP 4 (zorluk eğrisi HEAD ile aynı, 400 kule kontrol edildi). Köprüler: Boğaziçi (61-74), Fatih Sultan Mehmet (121-134), Yavuz Sultan Selim (166-179). Köprü ayağında tabela "Sıradaki: … 🌉", köprü üstünde "Anadolu ━━ Avrupa" ilerleme şeridi, varışta kısa kutlama (çift düdük, "Avrupa yakasına geçtin!" / "Anadolu yakasına döndün!"), finalde konfeti + "Karadeniz'e ulaştın!". Gökyüzü: 1-4 sabah, 5-8 öğle, 9-10 ikindi, 11 gün batımı, 12+ gece (yıldızlar artık yalnız finalden sonra). Kartpostal albümü 12 kart, yeni kayıt anahtarı v2 (sıfırlandı), görseller geçici (eski çatı kırpıntıları). Yeni görsel yok. Worklet testi PASS, tsc proje dosyalarında yeni hata yok. Release iPhone'a kuruldu (etiket "GUZERGAH 3 KOPRU + KOLAY A"). Commit edilmedi.
TESLIM_HAZIR: GÜZERGÂH 3 KÖPRÜ v1 telefonda — kullanıcı denemesi bekleniyor; commit edilmedi.
- 2026-11-16 Erken gün batımı (kullanıcı isteği): `skyStepForStops` 0-1 sabah, 2 öğle, 3 ikindi, 4 (Beylerbeyi + Boğaziçi Köprüsü) gün batımı, 5 Ortaköy'den gece. Pijama anı raporu (Codex ikinci görüşüyle): `ai_review_evidence/PIJAMA-2026-11-16/RAPOR.md` — öneri A (gece külahı + terlik + çatı kapısı), görsel kabul bekliyor; kod yazılmadı.
TESLIM_HAZIR: PIJAMA-2026-11-16 — erken gün batımı kodda; pijama raporu kullanıcı kararı bekliyor (A/B, görsel üretimi).
- 2026-11-16 PIJAMA-A görsel şartnamesi (kullanıcı: "Evet, A ile"): `GORSEL-SARTNAME-PIJAMA-2026-11.md` — gece külahı (~420×360), ev terliği (~320×110), çatı kapısı kapalı/açık (~600×760). Ölçüm: 9 şarj pozunda baş tepesi aynı yerde (y=1, x 181–417), ayaklar en fazla ~16 px kayıyor → tek külah + tek terlik yeterli. Üretim/harcama kararı kullanıcıda; görsel kabul olmadan bağlanmaz.
TESLIM_HAZIR: PIJAMA-A şartname — `GORSEL-SARTNAME-PIJAMA-2026-11.md`; görsel üretimi için kullanıcı kararı bekleniyor.
- 2026-11-16 PIJAMA-A brief'i Kıvılcım'a gönderildi (`CODEX-MESAJI-PIJAMA-A-2026-11-16.md`, computer use). Kıvılcım planı: toplam 4 görsel çağrısı; önce yalnız gece külahı için 1 örnek çağrısı + amca üstünde önizleme. Çağrı başına kredi/ücret görünmüyor. Kullanıcı onayı bekleniyor.
- 2026-11-16 PIJAMA-A gece külahı örneği geldi (Kıvılcım, 1 çağrı, kullanıcı onaylı): `shared/PIJAMA-A-preview/gece-kulahi-SOURCE.png` (1354×1161 RGBA, kenarlar şeffaf). Claude Code kontrolü: 420×360'a küçültülüp x=48, y=−116 ile 9 pozun hepsine bindirildi (`ai_review_evidence/PIJAMA-2026-11-16/kulah-9-poz.jpg`, `kulah-050-yakin.jpg`): baş sabit olduğu için her pozda aynı yerde, çizgi dili uyumlu, ponpon kulak arkasında. Not: külah saçın biraz üstünde duruyor; entegrasyonda ~10-15 px aşağı alınabilir. Oyuna bağlanmadı; kullanıcı kabulü ve kalan 3 çağrı onayı bekleniyor.
- 2026-11-16 Kullanıcı: "külah havada duruyor gibi". Yeniden üretim yok; yerleşim değişti: külah 530×454, x=20, y=−80 (önce 420×360, x=48, y=−116). Varyantlar `kulah-varyant.jpg`, `kulah-varyant2.jpg`; seçilen `kulah-9-poz-v2.jpg`, `kulah-050-yakin-v2.jpg`. Şartname güncellendi.
- 2026-11-16 Kullanıcı: "külah önde kalmış… tam tersi istikamete doğru çekilsin" → külah 70 px geriye: x=−50, y=−75 (530×454). Kanıt kulah-varyant3.jpg, kulah-9-poz-v3.jpg. Şartname güncellendi.
- 2026-11-16 PIJAMA-A kalan 3 görsel geldi (Kıvılcım, 3 çağrı, kullanıcı onaylı): terlik.png (2140×735), cati-kapisi-kapali.png ve cati-kapisi-acik.png (1114×1412), hepsi RGBA, kenarlar şeffaf. Kıvılcım terliği "bazı pozlarda beyaz ayakkabı açıkta" diye hazır saymadı ve 1 ek çağrı önerdi. Claude Code kontrolü: ek üretim gerekmiyor — terlik ayakkabı genişliğinin 1,35 katına ölçeklenip 18 px geriye, 4 px aşağı konunca 9 pozda beyaz kalmıyor (`terlik-9-poz-d.jpg`, `terlik-dene-*.jpg`). Kapılar uyumlu; önizlemede amcanın başı kapı çerçevesini aşıyor → oyunda kapı amcadan ~%30 daha uzun ölçeklenecek. Önizleme: `pijama-ani-onizleme.jpg`, `pijamali-amca-3-poz.jpg`. Oyuna bağlanmadı; kullanıcı kabulü bekleniyor.
- 2026-11-16 Kullanıcı: "terliğin yerleşimi ayakkabılarla aynı olmalı, tam yerleşmemiş". Çift terlik görselinden öndeki tam terlik ayıklandı (`terlik-tek.png`, yeni üretim yok); her ayakkabıya ayrı terlik, ayakkabının kendi konumunda; boyut bütün pozlarda sabit (arka 1,34×, ön 1,32× ayakkabı genişliği), yalnız konum pozla değişir. Poz başına yerleşim `terlik-yerlesim.json`; açıkta beyaz: 7 pozda 0, 087'de 6 px, 100'de 24 px (görünmez düzeyde). Kanıt `terlik-9-poz-v3.jpg`, `terlik-v3-yakin-*.jpg`, `pijamali-amca-5-poz-v2.jpg`.
- 2026-11-16 Kullanıcı: "Biraz daha düzelt" → seçim: "terlikler büyük" + "henüz oturmamış". Terlik küçültüldü (ön 182 px, arka 158 px genişlik, ayakkabıdan yalnız dış kontur kadar büyük; önce ~202/167), topuk ayakkabı topuğuna, taban ayakkabı tabanına hizalı; boyut pozlar arası sabit, konum poz başına (`terlik-yerlesim.json`). Açıkta beyaz: 0-11 px (100 pozunda 49 px, topuk kenarı). Kanıt `terlik-v5-yakin-*.jpg`, `terlik-9-poz-v5.jpg`, `pijamali-amca-5-poz-v3.jpg`.
- 2026-11-16 PİJAMA ANI v1 (kullanıcı: "Evet, bağla"): `src/game/pijama.ts` (PIJAMA_ON, görseller, külah kutusu x=−50 y=−75 530×454, poz başına terlik kutuları, zamanlama), `ChargePoses.tsx` her poza külah+2 terlik katmanı (opaklık `pajama`), `app/index.tsx`: gecenin ilk inişinde (NIGHT_STOP=5, Ortaköy) çatı kapısı belirir (kapalı→açık), amca soluklaşıp girer, 0,72 sn'de pijama + leke temizliği, çıkar, kapı kaybolur; toplam ~1,3 sn, yalnız 1,1 sn dokunma kilidi; yeni koşuda eşofmana döner. Görseller `assets/characters/pijama/`, `assets/environment/pijama/`. Fizik/kule/kamera aynı. TELEFON DENEMESİ için `PIJAMA_TEST_EARLY=true`: kapı anı 15. kulede (ilk durak) oynar; kabulden sonra false. Worklet testi PASS, tsc proje dosyalarında yeni hata yok. Release iPhone'a kuruldu (etiket "PIJAMA DENEME (15. KULE)", görseller pakette). Cihazda henüz görülmedi; commit edilmedi.
TESLIM_HAZIR: PİJAMA ANI v1 telefonda (deneme: 15. kule) — kullanıcı denemesi bekleniyor; commit edilmedi.
- 2026-11-16 Kullanıcı: "denemem için 73. kuleden başlat". `TEST_START_TOWER = 73` (src/game/pijama.ts): her koşu 73. kule kimliğiyle başlar (gökyüzü gün batımı, Boğaziçi Köprüsü sonu, zorluk o kuleye göre); en uzak kule rekoru bu modda kaydedilmez. `PIJAMA_TEST_EARLY=false`: kapı anı yine Ortaköy'de (75. kule). Etiket "PIJAMA DENEME (73. KULEDEN)". Worklet testi PASS, tsc temiz. Release iPhone'a kuruldu. Kabulden sonra TEST_START_TOWER=0 yapılacak. Commit edilmedi.
- 2026-11-16 Video 11-25-15 incelemesi (`ai_review_evidence/PIJAMA-2026-11-16/video-11-25-15/`): kapı amcanın indiği noktada ve sivri çatı tepesinin üstünde havada duruyordu; kapı anı çalıştı (kapı açıldı, amca girdi, külahla çıktı). Kullanıcı: "kapı kuleyi ortalasa daha iyi, adam bir iki adımla içeri girer ve tekrar aynı yerine gelir". PİJAMA v2: kapı kule ortasında, evlerin arkasında çizilir ve boyunun %32'si çatı tepesinin altına iner; amca 2 adımla (görüntü kayması + adım sıçraması, fizik aynı) kapıya yürür, girer, pijamayla çıkar, 2 adımla indiği yere döner; toplam ~1,7 sn, dokunma kilidi 1,54 sn. Worklet testi PASS, tsc temiz. iPhone'a kuruldu (etiket "PIJAMA v2 DENEME (73. KULEDEN)"). Commit edilmedi.
- 2026-11-16 Video 11-32-10 (`video-11-32-10/kapi-ani.jpg`): kapı ortada ve yürüme çalıştı, ama %32 gömülünce görünen kapı amcadan kısa kaldı (baş kapının üstünden taşıyordu). Kullanıcı: "kapı adamın boyutunda olmalı, ilk kapı boyutu daha iyiydi". PİJAMA v3: DOOR_HEIGHT_RATIO 1.3→1.45, DOOR_SINK 0.32→0.1 (görünen kısım ≈ amcanın 1,3 katı, ilk sürümdeki gibi). iPhone'a kuruldu (etiket "PIJAMA v3 DENEME (73. KULEDEN)"). Commit edilmedi.
- 2026-11-16 Video 11-48-52: kullanıcı "evet daha iyi olmuş" — PİJAMA v3 kabul edildi (kapı kule ortasında, amca boyunda, 2 adım gir/çık). Deneme modu kapatıldı: TEST_START_TOWER=0, PIJAMA_TEST_EARLY=false; kapı anı normal oyunda Ortaköy'de (75. kule). Etiket "PIJAMA ANI + GUZERGAH".
TESLIM_HAZIR: PİJAMA ANI v3 kabul edildi — normal sürüm telefona kuruluyor; commit edilmedi.
- 2026-11-16 KURUKAFA v1 mantığı (kullanıcı: "şimdi kurukafaya da başlayalım"; kararlar %20, 5 zıplama, görsel Kıvılcım): `src/game/kurukafa.ts` (KURUKAFA_ON=false — görsel kabul edilene kadar kapalı), `app/index.tsx`: kurukafa 10 kulelik bloklarda bir (16. kuleden sonra, durak kulelerinin yanında yok; yer ayrı karmayla, RNG akışı/kule dizisi değişmez), merkezden merkeze zıplamanın yay tepesinin 120 birim üstünde; uçarken 34 birim yakınına gelince alınır (yörünge değişmez); 50/50 iniş yüzeyi ×1,2 / ×0,8, 5 iniş; kulelerin tepesinde altın/kırmızı şerit, skorun altında "💀 Geniş/Dar kuleler · N" sayacı, alınca "Kurukafa! Kuleler büyüdü/küçüldü". Simülasyon (`ai_review_evidence/KURUKAFA-2026-11-16/sim_kurukafa.cjs`, gerçek kod): ortalama 12,6 kulede bir, en erken 19. kule; her kurukafa alınabiliyor ve alan basış bir kuleye iniyor; alma penceresi ort. 124 ms basış; ×0,8'de 15-100. kule ulaşılamayan 0 (ort. pencere 60 ms, en dar 23), ×1,2'de 0 (75 ms). Worklet testi PASS, tsc temiz.
- 2026-11-16 Kurukafa görseli (Kıvılcım, 1 çağrı, kullanıcı onaylı): `shared/KURUKAFA-preview/kurukafa.png` 1254² RGBA. Sapma: görsel araç gece külahını kurukafaya da eklemiş (Kıvılcım bildirdi). 48 px gündüz/gece önizleme: `ai_review_evidence/KURUKAFA-2026-11-16/kurukafa-48px-gunduz-gece.jpg` — iki gökte de okunuyor. Kullanıcı kararı bekleniyor (külahlı kabul / yalın için 1 çağrı).
- 2026-11-16 Kullanıcı kurukafayı külahlı hâliyle kabul etti ("Evet, kabul"). Bağlandı: `assets/environment/kurukafa/kurukafa.png` (256² kırpılmış), KURUKAFA_ON=true, süzülme ±5 birim + ±8° sallanma, çizim 110 dünya birimi (~44 nokta). Deneme için TEST_START_TOWER=16 (etiket "KURUKAFA DENEME (16. KULEDEN)"); kabulden sonra 0.
- 2026-11-16 Kullanıcı: "random olsun" → seçim: çıkış yeri + yükseklik + etki + süre. KURUKAFA v2: her boşlukta bağımsız olasılık 0,105 (bazen art arda, bazen uzun süre yok; 0,08'de ölçülen 16,5 kulede bir → 0,105 ile ~12,6 hesap), yay tepesinin 30-170 birim üstünde rastgele yükseklik (tohumla sabit), alınca rastgele %10-30 büyüme ya da küçülme, rastgele 3-8 iniş. Sayaç/tabelada oran ve kalan zıplama. Sim (`sim_kurukafa_rastgele_cikti.txt`, 0,08 ile): alınabilen %99,9, alıp bir kuleye inilebilen %98,1 (yüksek olanlar riskli); ×0,7'de 15-100. kule ulaşılamayan 0 (ort. 56,6 ms, en dar 22), ×1,3'te 0 (78,4 ms). Worklet PASS, tsc temiz.
- 2026-11-16 Video 12-42-57 (`ai_review_evidence/KURUKAFA-2026-11-16/video-12-42-57/`): amca kurukafaların yanından geçiyor ama alamıyor; bazen kurukafalar art arda. Kullanıcı: "değince alması lazım", "peş peşe de çıkmasın". KURUKAFA v3: toplama artık kurukafa dairesi (çizim boyunun 0,42'si = 46 birim) ile amcanın çizilen gövdesi (ayaktan 210 birim yukarı, yarı genişlik 29) değince; yükseklik başa göre yeniden ayarlandı (merkez yayının 180-330 birim üstü); olasılık 0,2 + en az 4 kule ara. Sim (50 tohum, ONLY_SKULL): 13,4 kulede bir, hepsi alınabilir ve alan basış bir kuleye iniyor, alma penceresi ort. 193 ms basış. Worklet PASS, tsc temiz.
- 2026-11-16 KURUKAFA v3 iPhone'a kuruldu (etiket "KURUKAFA v3 DEGINCE (16. KULEDEN)"). Commit edilmedi.
- 2026-11-16 Kartpostal raporu (kullanıcı: "vardığımız durakta karakterimizin oradaki bir fotoğrafı gibi"): `ai_review_evidence/KARTPOSTAL-2026-11-16/RAPOR.md`, Codex + bağımsız tasarım editörü + Claude Code; üçü de B: Kıvılcım 12 semt manzarası (amcasız) + kodla bizim amca (yeni "poz veren" tek poz), gece kartları pijamalı; ~15-19 çağrı, adım adım onay; önce poz + 2 pilot kart. Kod/görsel yok.
TESLIM_HAZIR: KARTPOSTAL-2026-11-16 raporu — kullanıcı kararı bekleniyor (B ve ilk adım: poz için 1 çağrı).
- 2026-11-16 KARTPOSTAL-POZ (Kıvılcım, 1 çağrı, kullanıcı onaylı): `shared/KARTPOSTAL-preview/amca-poz.png` 1073×1466 RGBA, kenarlar şeffaf. Claude Code kontrolü (`ai_review_evidence/KARTPOSTAL-2026-11-16/amca-poz-karsilastirma.jpg`, oyundaki 000 pozuyla yan yana): yüz, bıyık, saç, burun, kulak, bordo eşofman + beyaz şeritler, beyaz spor ayakkabı tutarlı; 3/4 dönük, simit elde, hafif gülümseme. Oyuna bağlanmadı; kullanıcı kabulü ve sonraki adım (2 pilot manzara: Kız Kulesi gündüz, Ortaköy alacakaranlık) bekleniyor.
- 2026-11-16 KARTPOSTAL-PILOT (Kıvılcım, 2 çağrı, kullanıcı onaylı): `shared/KARTPOSTAL-preview/kart-02-uskudar-kizkulesi.png`, `kart-05-ortakoy.png` (1499×1049, amcasız, yazısız). Claude Code birleşimi (önizleme, oyuna bağlanmadı): `ai_review_evidence/KARTPOSTAL-2026-11-16/pilot-kart-02*.jpg` (amca sağda, aynalanıp Kız Kulesi'ne dönük, kart boyunun %68'i, ayak gölgesi), `pilot-kart-05*.jpg` (amca solda, pijamalı: külah başa göre ölçeklendi, terlikler ayakkabılara oturtuldu); krem çerçeve + kodla durak adı/tarih. Kullanıcı kabulü bekleniyor; sonra kalan 10 manzara (10 çağrı) ve oyuna bağlama.
- 2026-11-16 Kullanıcı: "hep aynı şekilde olmaz… her durak için kartpostal". Etkinlik planı (Codex + anlatı editörü + Claude Code): `ai_review_evidence/KARTPOSTAL-2026-11-16/RAPOR-ETKINLIK.md` — 12 durağa 12 farklı etkinlik (esneme, martı simidi kaçırır, kedi, çay, pijamalı kumpir, çilek, salep, olta, yoğurt, çeşme, balık ekmek, fenerde uyku) + kart arkası notları; 22 çağrı, 3 paket (7/7/8). Kullanıcı onayı bekleniyor (1. paket 7 çağrı).
- 2026-11-16 KARTPOSTAL-PAKET1 (Kıvılcım, 7 çağrı, kullanıcı onaylı): 4 amca pozu (amca-01-harem esneme, 02-uskudar martı simidi kaçırıyor, 03-kuzguncuk kucağında kedi, 04-beylerbeyi çay + el sallama) + 3 manzara (kart-01-harem, kart-03-kuzguncuk, kart-04-beylerbeyi). Claude Code kontrolü: 4 pozda karakter tutarlı (yüz, bıyık, eşofman, ayakkabı). Birleşik önizleme (`ai_review_evidence/KARTPOSTAL-2026-11-16/paket1-kartlar.jpg`, `kart-01..04*.jpg`, betik `kart_birlestir.py`). Not: Kuzguncuk'ta amca basamakta çömelmiş gibi duruyor (oturduğu basamak çizilmedi). Oyuna bağlanmadı; kullanıcı kabulü ve 2. paket onayı (7 çağrı) bekleniyor.
- 2026-11-16 KARTPOSTAL-PAKET2 (Kıvılcım, 7 çağrı, kullanıcı onaylı): pijamalı 4 poz (05 Ortaköy kumpir, 06 Arnavutköy çilek, 07 Bebek oturmuş salep, 08 Rumeli Hisarı olta + kovada balık; külah/terlik çizimde) + 3 gece manzarası (06 Arnavutköy, 07 Bebek, 08 Rumeli Hisarı + FSM). Kontrol: karakter tutarlı, külah/terlik bizim tasarıma uyuyor. Önizleme `paket2-kartlar.jpg`, `kart-05..08*.jpg`. Not: Bebek'te amca görünmez bankta oturuyor (bank çizilmedi). Oyuna bağlanmadı; kabul + 3. paket onayı (8 çağrı) bekleniyor.
- 2026-11-16 KARTPOSTAL-PAKET3 (Kıvılcım, 8 çağrı, kullanıcı onaylı): pijamalı 4 poz (09 Kanlıca pudra şekerli yoğurt + beyaz bıyık, 10 Beykoz sürahi + esneme, 11 Anadolu Kavağı balık ekmek, 12 Rumeli Feneri kayada battaniyeye sarılı uyku, terlikler önde) + 4 gece manzarası (09 Kanlıca iskelesi, 10 Beykoz taş çeşme, 11 Anadolu Kavağı + Yoros + YSS Köprüsü, 12 Rumeli Feneri yanan fener). Önizleme `paket3-kartlar.jpg`, 12'si birden `tum-12-kart.jpg`. "Zzz" kodla. Not: uzun alt başlık (Yavuz Sultan Selim Köprüsü) önizleme kutusundan taşıyor, oyunda kısaltılacak/kaydırılacak. Kartpostal görsel üretimi tamam (toplam 1+2+7+7+8 = 25 çağrı); oyuna bağlanmadı.
TESLIM_HAZIR: KARTPOSTAL 12 kart görselleri — `ai_review_evidence/KARTPOSTAL-2026-11-16/tum-12-kart.jpg`; kullanıcı kabulü ve oyuna bağlama onayı bekleniyor.
- 2026-11-16 KARTPOSTAL v2 bağlandı (kullanıcı: "Evet, bağla"): 12 birleşik kart `assets/postcards/v2/kart-01..12.jpg` (1200×840, amca + gölge pişirilmiş; 12'de "Zzz"), `src/game/postcards.ts` her kartta ad + alt başlık + arka not. Albüm: kartlar 10:7, dokununca büyük kart (damga: ad + alt başlık; altında "not" ve "— Amcadan selamlar"). Varışta yeni kart: sağ üstte eğik küçük kart ~1,6 sn (oyun durmaz, dokunma kilidi yok). Eski 5 çatı kırpıntısı artık kullanılmıyor (dosyalar duruyor). Deneme: TEST_START_TOWER=13 (etiket "KARTPOSTAL v2 + KURUKAFA (13. KULEDEN)"). Worklet PASS, tsc temiz.
- 2026-11-16 Video 13-45-25 (`ai_review_evidence/KURUKAFA-2026-11-16/video-13-45-25/`): 4 kurukafa alındı — 2 büyüdü (%21, %12), 2 küçüldü (%26, %17); rastgele çalışıyor ama etki ekranda okunmuyor (sayaç küçük, şerit ince). Kullanıcı: "hala ilk başlarda çok dar kolonlar var", "kurukafa sanki hep uzatma veriyor", "aktif olduğunda yazı/emoji/ibare olmalı". Değişiklik: dar kule 30. kuleden (Üsküdar) önce yok (noNarrowBeforeId 29, önce 6); etki sürerken amcanın başının üstünde süzülen rozet (geniş: altın "⬅️➡️ N", dar: kırmızı "➡️⬅️ N"), skor altı sayaç büyütüldü ("💀 GENİŞ/DAR kuleler %x · N zıplama"), kule şeridi 12 birim + beyaz kenar. Worklet PASS, tsc temiz.
- 2026-11-16 Kullanıcı: "evet daha iyi olmuş" (kurukafa rozeti + dar kule 30) → deneme başlangıcı kapatıldı (TEST_START_TOWER=0). Kurukafa etkisi artık harita tohumu + kule kimliğinden (aynı haritada herkese aynı etki).
- 2026-11-16 Kullanıcı ekran görüntüsü (14:04): albümde kartpostallar kutunun sol üstünde minicik görünüyordu. Neden (çıkarım, cihazda doğrulanmadı): albüm resim kutusuna eklenen overflow:hidden kırpması. Düzeltme: kırpma kaldırıldı, albüm/büyük kart/varış kartı resimleri expo-image (contentFit fill) ile çiziliyor.
- 2026-11-16 MEYDAN OKUMA v1 (kullanıcı: "2 kişi oynayabilmek", seçim "İkisi de" → önce meydan okuma): `src/game/meydan.ts`; oyun sonu kartında "⚔️ Meydan oku" (paylaşım: "KOD-PUAN", örn. 1K9Z0QX-37 + açıklama, Game Center adıyla) ve "🔑 Kod gir" (kod girilince aynı harita tohumuyla başlar, skor altında "⚔️ Hedef N", sonunda "Geçtin/Berabere/Geçemedin", "Aynı haritada tekrar", "Serbest oyuna dön"). Sunucu yok. Etiket "MEYDAN OKUMA v1 + KARTPOSTAL FIX". Worklet PASS, tsc temiz.
- 2026-11-16 Video 14-10-33 (`ai_review_evidence/MEYDAN-2026-11-16/video-14-10-33/`): kullanıcı "kod nerede yazıyor" — kod yalnız paylaşım mesajındaydı; kullanıcı mesajın tamamını kod kutusuna yapıştırdı. MEYDAN v2: oyun sonu kartında kesik çizgili kutuda "Bu haritanın meydan okuma kodu" + kod (seçilebilir); kod kutusu açıklaması "kodu yaz ya da mesajın tamamını yapıştır". Ayrıştırıcı tam mesajdan kodu buluyor (node testi: 1PS9WXB-32 → tohum 3735928559, hedef 32). Etiket "MEYDAN OKUMA v2 (KOD GORUNUR)".
- 2026-11-16 Video 14-14-28 (`ai_review_evidence/MEYDAN-2026-11-16/video-14-14-28/son-kare.jpg`): oyun sonu kartında 7 alt alta düğme + 2 bilgi kutusu. Kullanıcı: "kodun yanında kopyalama işareti olmalı", "oyun bittikten sonraki ekran çok karışık". OYUN SONU SADE: skor + rekor, tek bilgi şeridi (durak · sonraki durak ya da meydan okuma sonucu; yeni kartpostal varsa altında), büyük "Bir daha" (meydan okumada "Aynı haritada tekrar" + altında "🎲 Serbest oyuna dön" bağlantısı), tek sıra 4 ikon (⚔️ Meydan oku, 🔑 Kod gir, 🏆 Sıralama, 📮 n/12), en altta "Harita kodu XXXX-N" + 📋 kopyala (✓ geri bildirim). Kopyalama yeni paket indirmeden yerel modüle eklendi (`modules/byzantion-gamecenter`: Swift `copyText` → UIPasteboard). tsc temiz.
- 2026-11-16 ARKADAŞA MEYDAN OKUMA v1 (kullanıcı: "meydan okumayı arkadaş listesiyle mi yapsak", sonra "similatörle deneyelim"): yerel modüle Game Center sıra tabanlı maç (GKTurnBasedMatch) eklendi — `challengeFriend` (Apple arkadaş seçme ekranı; maça {seed, score, from} yazılır, sıra arkadaşa geçer), `loadChallenges`, `finishChallenge` (cevap skoru + kazanan/kaybeden, maç biter), `removeChallenge`, olaylar `onChallenge` / `onChallengeResult` (GKLocalPlayerListener). Oyun: "⚔️ Meydan oku" → seçim "👥 Game Center arkadaşı" / "📤 Kodu paylaş"; gelen meydan okuma üstte bildirim + oyun sonu kartında mor "… sana meydan okudu · Oyna ›"; oynanınca ilk skor maça yazılır; arkadaşın sonucu kartta "… senin N puanını oynadı: M — seni geçti/geçemedi". Kod yolu duruyor. Kurukafa etkileri tohumdan (adil). Cihazda/simülatörde henüz denenmedi. tsc temiz.
- 2026-11-16 ARKADAŞA MEYDAN OKUMA v1 iPhone'a kuruldu; simülatör (iPhone 17, iOS sim) Release derlemesi kuruldu ve açıldı (ilk derleme sırasında Mac aşırı yüklendi, simülatör dondu; kapatılıp yeniden açıldı). Sıradaki: kullanıcı simülatörde ikinci Apple hesabıyla Game Center'a girer, iki hesap arkadaş olur, telefondan meydan okuma gönderilir.
- 2026-11-16 Kullanıcı: "TestFlight'a yükle" — 1.0.0 (4) (CFBundleVersion 4, CURRENT_PROJECT_VERSION 4) arşivlendi ve yüklendi; işlendikten sonra "Arkadaşlar" dış grubuna eklendi, Türkçe test notu yazıldı (emojisiz), "Automatically notify testers" açık; durum "Testing" (beta incelemesi beklemeden). İçerik: arkadaşa meydan okuma (Game Center sıra tabanlı) + harita kodu, kurukafa, üç köprülü güzergâh, pijama anı, 12 kartpostal, kolay ilk durak, sade oyun sonu. Commit edilmedi. Sonraki yükleme build 5 olmalı.
TESLIM_HAZIR: TestFlight 1.0.0 (4) arkadaşlarda — meydan okuma iki cihazda denenmeyi bekliyor; commit edilmedi.
- 2026-11-16 Video 15-09-26 (`ai_review_evidence/MEYDAN-2026-11-16/video-15-09-26/kilit-kareler.jpg`): oyun 60 puana, Üsküdar'a kadar oynandı; kurukafa rozetleri/şeritleri ve "Kuleler %14 büyüdü / %23 küçüldü" görünüyor; Üsküdar kartpostalı açıldı (3/12). Meydan oku → "Game Center arkadaşı" → Apple ekranı açıldı (2 oyuncu: Siz + "Otomatik Eşleşme"), "1 Oyuncu Davet Et" ile Game Center arkadaş listesinden biri seçildi, "Davet Edildi" ve oyunda "⚔️ Meydan okuma gönderildi!" — gönderme tarafı çalışıyor. Gözlem: ekranda "Otomatik Eşleşme / Oyunu Başlat" seçeneği var (yabancıyla eşleşebilir); davet edilen kişi oyunu (TestFlight) kurmamışsa oynayamaz. Karşı tarafın almadığı/oynadığı henüz görülmedi.
- 2026-11-16 Kullanıcı: "Evet, kaldır" — Game Center davet ekranında matchmakingMode = .inviteOnly (otomatik eşleşme/yabancı yok). Etiket "ARKADASA MEYDAN OKUMA v2 (YALNIZ DAVET)".
- 2026-11-16 Kullanıcı: "meydan okumada direk arkadaş listesi açılmalı ve oradan meydan okuma gönderilmeli". MEYDAN v3: ⚔️ Meydan oku → oyun içi "Kime meydan okuyalım?" listesi (Game Center arkadaşları, `loadFriends`; ilk seferde iOS arkadaş listesi izni — NSGKFriendListUsageDescription eklendi, app.json + Info.plist); bir arkadaşa "Gönder ›" → `challengePlayer` (GKMatchRequest.recipients + GKTurnBasedMatch.find + endTurn) Apple ekranı açılmadan gönderir; altta "📤 Kodu paylaş". Önceki Apple davet ekranı yolu kodda duruyor ama kullanılmıyor. Etiket "MEYDAN OKUMA v3 (ARKADAS LISTESI)". tsc temiz.

- 2026-11-16 MEYDAN OKUMA v4: Kullanıcı videosu 15-26 — Rekor tablosunda 2 arkadaş (AndreBentSkammelsrud, Dege) görünürken "Kime meydan okuyalım?" listesi boş geldi. Neden: `GKLocalPlayer.loadFriends` yalnız oyuna arkadaş izni vermiş arkadaşları döndürür. Düzeltme: liste artık loadFriends + Rekor tablosu (byzantion.rekor) arkadaş sıralaması + son oynanan oyuncuların birleşimi (kendisi hariç). BUILD_TAG "MEYDAN OKUMA v4 (REKOR ARKADASLARI)". Commit yok.
TESLIM_HAZIR: MEYDAN-v4 — arkadaş listesi Rekor tablosu arkadaşlarıyla dolduruluyor (modules/byzantion-gamecenter, app/index.tsx); telefonda kullanıcı denemesi bekleniyor.
- 2026-11-16 MEYDAN OKUMA v5: Kullanıcı isteği — arkadaş listesinde önce Rekor sıralamasındaki arkadaşlar (sıra numarasına göre), sonra diğer arkadaşlar/son oynananlar; sıralamadakilerin altında "🏆 En yüksek: N puan". BUILD_TAG "MEYDAN OKUMA v5 (SIRALAMA + PUAN)". Commit yok.
TESLIM_HAZIR: MEYDAN-v5 — sıralama arkadaşları önce + en yüksek puan (modules/byzantion-gamecenter, app/index.tsx); telefonda kullanıcı denemesi bekleniyor.
- 2026-11-16 ONLINE YARIŞ değerlendirmesi: Kullanıcı fikri (aynı haritada 3 dk, düşen baştan, sonunda puan/uzaklık). Codex + bağımsız Claude planlama editörü görüşü alındı. Ortak öneri: önce asenkron "hayalet yarış" (mevcut turn-based meydan okumaya zıplama kaydı eklenir), sonra canlı oda; kazanan = tek koşuda en uzak kule. Kod değiştirilmedi. Rapor: ai_review_evidence/ONLINE-YARIS-2026-11-16/RAPOR.md.
TESLIM_HAZIR: ONLINE-YARIS-RAPOR — ai_review_evidence/ONLINE-YARIS-2026-11-16/RAPOR.md; kullanıcı kararı bekleniyor (hayalet mi canlı mı, kazanan ölçütü, düşünce baştan mı son duraktan mı).
- 2026-11-16 HAYALET YARIŞ v1: Kullanıcı "Yes, ghost race" dedi. Diğer iki karar sorulmadan varsayılanla kuruldu: kazanan = tek koşuda en uzak kule (eşitlikte en iyi koşu puanı), düşünce baştan (kullanıcının kendi fikri). Yeni: src/game/yaris.ts; oyun sonu kartında "🏁 3 dk yarış"; alt şeritte sayaç + sen/rakip kule; düşünce 0,7 sn sonra baştan; süre bitince sonuç kartı (Arkadaşına gönder / Kendi hayaletinle tekrar / Yeni yarış / Kapat). Kayıt: [t, tür, kule, oran] olayları; Game Center challengePlayer'a race alanı, yeni finishChallengeRace. Yarışta pijama kapısı yerine anında pijama, kartpostal kartı ve konfeti yok. BUILD_TAG "HAYALET YARIS v1". Telefona kuruldu, cihazda görülmedi; commit yok.
TESLIM_HAZIR: YARIS-v1 — hayalet yarış (src/game/yaris.ts, app/index.tsx, modules/byzantion-gamecenter); kullanıcı denemesi ve kazanan/düşüş kararlarının onayı bekleniyor.
- 2026-11-16 HAYALET YARIŞ v2: Kullanıcı "pijama giymesi değiştirilmemeli, ikisi için de aynı süre geçecek" -> yarışta da kapı anı aynen oynuyor (anında pijama kaldırıldı). Hayalet amca da gece durağından sonra pijamalı görünür. BUILD_TAG "HAYALET YARIS v2 (PIJAMA KAPISI)". Telefona kuruldu; commit yok.
TESLIM_HAZIR: YARIS-v2 — yarışta pijama kapısı geri geldi, hayalet pijamalı (app/index.tsx); kullanıcı denemesi bekleniyor.
- 2026-11-16 HAYALET YARIŞ v3: Simülatörde ölçüldü, sayaç kulede beklerken ve düşünce de akıyor (2:57→2:53→2:44→2:37). Kullanıcı "Make it 2 minutes" -> RACE_MS 120 sn; tüm yazılar "2 dk yarış"; yarışta "Basılı tut…" ipucu gizlendi (alt şeritle çakışıyordu). BUILD_TAG "HAYALET YARIS v3 (2 DAKIKA)". Telefona kuruldu; commit yok.
TESLIM_HAZIR: YARIS-v3 — 2 dakikalık yarış (src/game/yaris.ts, app/index.tsx, Swift davet metni); kullanıcı denemesi bekleniyor.
- 2026-11-16 HAYALET YARIŞ v6 (SOLUK AMCA): Kullanıcı "diğer oyuncunun soluk şeklini görelim, sadece ismi gözüküyor". Simülatörde doğrulandı: (1) amca görseli çizilmiyordu — RN Image + ChargePoses yolu yerine açık boyutlu kutu içinde expo-image (CachedImage) duruş pozu, %50 saydam; (2) aynı kulede dururken hayalet senin amcanın tam arkasında kalıyordu — duruyorken biraz geride çiziliyor; isim etiketi büyütüldü (28). Kanıt: ai_review_evidence/ONLINE-YARIS-2026-11-16/sim-soluk-amca.png. Test için geçici 15 sn süre kullanıldı, 120 sn'ye geri alındı (pakette 12e4 doğrulandı). Telefona kuruldu; commit yok.
TESLIM_HAZIR: YARIS-v6 — hayalet amca soluk görünüyor (app/index.tsx); kullanıcı denemesi bekleniyor.
- 2026-11-16 AÇILIŞ MENÜSÜ v1: Kullanıcı "oyunun ilk açılışında bir menü olmalı, hemen oyun açılıyor". Oyun açılınca sahne arkada, ortada kart: BYZANTION başlığı, "Amcayla İstanbul çatılarında", rekor, (varsa) gelen meydan okuma, "▶ Oyna", "🏁 2 dk yarış", alt sıra Kod gir / Sıralama / Kartpostal. Menü açıkken dokunma ve skor göstergesi kapalı. Oyun sonu kartına "🏠 Ana menü" bağlantısı. Yeni görsel yok. Simülatörde görüldü (ai_review_evidence/ONLINE-YARIS-2026-11-16/sim-acilis-menusu.png). BUILD_TAG "ACILIS MENUSU v1". Telefona kuruldu; commit yok.
TESLIM_HAZIR: MENU-v1 — açılış menüsü (app/index.tsx); kullanıcı kabulü bekleniyor.
- 2026-11-16 SES DÜĞMESİ: Kullanıcı "sağ üstteki sesi kapatma düğmesi çok belirsiz". Yuvarlak soluk 🔊 yerine yazılı hap düğme: koyu zeminde "🔊 Ses açık", kapalıyken kırmızı zeminde "🔇 Ses kapalı". Simülatörde iki durum görüldü (ai_review_evidence/ONLINE-YARIS-2026-11-16/sim-ses-dugmesi.png). BUILD_TAG "ACILIS MENUSU v2 (SES DUGMESI)". Telefona kuruldu; commit yok.
TESLIM_HAZIR: SES-DUGMESI — yazılı ses düğmesi (app/index.tsx); kullanıcı kabulü bekleniyor.
- 2026-11-16 TASARIM RAPORU (menü / oyun sonu / ses simgesi): Kullanıcı "o simgeyi değiştirelim, diğer editörlerle menü ve game over ekranının tasarımına çalışın, rapor sunun". Codex + bağımsız Claude tasarım editörü. Ortak: amca menüde görünmeli, oyun sonu hâlâ kalabalık (9 öğe), yarış sonunda duygu yok, emoji yerine tek renkli simgeler; ses için SF Symbols hoparlör (expo-symbols kurulu). Kod değiştirilmedi. Rapor: ai_review_evidence/TASARIM-MENU-2026-11-16/RAPOR.md.
TESLIM_HAZIR: TASARIM-RAPOR — ai_review_evidence/TASARIM-MENU-2026-11-16/RAPOR.md; kullanıcı kararı bekleniyor (ses simgesi A/B/C, kodla iyileştirme paketi, logotip).
- 2026-11-16 TASARIM v1 (kullanıcı "Yes, build it all"): Ses düğmesi iOS hoparlör simgesi (expo-symbols, zaten kurulu; dokununca "Ses açık/kapalı" yazısı). Menü: BYZANTION gökyüzünde, kart küçük, amca ve kuleler görünür, altın REKOR rozeti, "Sıralama", "Kartpostal 0/12", sürüm etiketi menünün altında. Oyun sonu: 9 öğeden 5'e — skor, rekor, tek satır durak, Bir daha, tam genişlik Meydan oku, 2 dk yarış + Sıralama, Ana menü; harita kodu + kopyala meydan okuma penceresine taşındı (kullanıcının eski "kopyala" isteği korunuyor). Yarış sonu: sonuç başlığı (Kazandın! yeşil / X kazandı kırmızı), yan yana sütunlar, kazanan altın kenar, Ana menü bağlantısı, arkadaki skor ve ipucu gizli. Emojiler tek renkli iOS simgeleri. Simülatörde görüldü (ai_review_evidence/TASARIM-MENU-2026-11-16/yeni-*.png). Test için geçici 15 sn yarış kullanıldı, telefondaki pakette 120 sn (12e4) doğrulandı. Telefona kuruldu; commit yok.
TESLIM_HAZIR: TASARIM-v1 — menü, oyun sonu, yarış sonu, ses simgesi (app/index.tsx); kullanıcı kabulü bekleniyor.
- 2026-11-16 "TASARIM SIKICI" raporu: Kullanıcı yeni tasarımı sıkıcı buldu, "diğer editörlerle paylaştın mı?" diye sordu → Codex + bağımsız Claude sanat yönetmeni. Ortak teşhis: jenerik pencere, hareket yok, amca kopuk, düz sistem yazısı. Ortak öneri: A "kartpostal ve posta damgası" (sayarak artan skor, düşen YENİ REKOR damgası, eğik kartpostal, amcanın ifadeli kafası çıkartma, iPhone hazır yazı tipleri; yeni görsel/indirme yok); ilk adım yalnız oyun sonu kartı. Kod değiştirilmedi. Rapor: ai_review_evidence/TASARIM-MENU-2026-11-16/RAPOR-2-canlilik.md.
TESLIM_HAZIR: TASARIM-RAPOR-2 — ai_review_evidence/TASARIM-MENU-2026-11-16/RAPOR-2-canlilik.md; kullanıcı kararı bekleniyor (yön A/B/C, önce oyun sonu mu üç ekran mı).
- 2026-11-16 KARTPOSTAL OYUN SONU v1 (kullanıcı "Yes, game-over first"): Oyun sonu kartı kartpostal oldu — hava postası şeridi, kesik çizgili kenar, -2° eğim, "İstanbul'dan selamlar" (Snell Roundhand), daktilo yazılı skor 0'dan sayarak artıp "pop", el yazısıyla durak satırı (Noteworthy), sağ üstte Galata kartpostalından pul, sol üstte amcanın skora göre ifadeli kafası (rekor: şaşkın 100, düşük: uykulu 000, orta: yan bakış 050; mevcut pozlar), rekorda düşüp seken "BYZANTION · YENİ REKOR · 16 KASIM" posta damgası. Eylemler: Bir daha + 3 yuvarlak simge (Meydan oku, 2 dk yarış, Sıralama) + Ana menü. iPhone hazır yazı tipleri; yeni görsel/indirme yok. Simülatörde normal ve rekor hâli görüldü (ai_review_evidence/TASARIM-MENU-2026-11-16/kartpostal-*.png). Telefona kuruldu; commit yok.
TESLIM_HAZIR: KARTPOSTAL-OYUN-SONU-v1 — app/index.tsx; kullanıcı kabulü bekleniyor (beğenilirse aynı dil menü ve yarış sonuna).
- 2026-11-16 KARTPOSTAL v2 (kullanıcı "Yes, carry it over"): Menü ve yarış sonu da kartpostal dilinde. Menü: hava postası şeridi, kesik kenar, +1,5° eğim, el yazısıyla "Sevgili amca, bugün hangi durağa?", daktilo "Rekor N", bilet çentikli "Oyna", lacivert "2 dk yarış", yuvarlak simgeler (Kod gir, Sıralama, Kartpostal), Galata pulu; kart küçültüldü, amca görünür. Yarış sonu: "2 dakikalık sefer", daktilo sonuç başlığı, iki küçük eğik kartpostal (Sen / 👻 rakip), kazanana "KAZANDI" damgası; bilet "Arkadaşına gönder", yuvarlak "Hayaletinle tekrar" / "Yeni yarış", Ana menü. Oyun sonu "Bir daha" da bilet çentikli. Simülatörde menü, rekor ve hayalet-kazandı hâli görüldü (ai_review_evidence/TASARIM-MENU-2026-11-16/kartpostal-uclu.png). Test için geçici 15 sn; telefon derlemesinden önce kaynak 120 sn'ye geri alındı (yaris.ts doğrulandı). Telefona kuruldu; commit yok.
TESLIM_HAZIR: KARTPOSTAL-v2 — menü + yarış sonu kartpostal (app/index.tsx); kullanıcı kabulü bekleniyor.

### YARIŞTAN ÇIKIŞ — 2026-11-16
Kullanıcı: "2 dakikalık oyundan çıkmak istediğimde çıkış yapamıyorum". Yarış sırasında sol üstte X düğmesi (ses düğmesinin aynası). Dokununca "Yarıştan çıkılsın mı?" sorusu; soru açıkken yarış saati durur. "Devam et" kaldığı yerden sürer, "Çık" yarışı sonuçsuz kapatıp ana menüye döner (arkadaş yarışında sonuç gönderilmez). Simülatörde iki yol da denendi (ai_review_evidence/ONLINE-YARIS-2026-11-16/sim-yaristan-cik.png). Telefona kuruldu, BUILD_TAG "KARTPOSTAL v2 + YARIS CIKIS"; telefonda denenmedi, commit yok.
TESLIM_HAZIR: YARIS-CIKIS — yarış sırasında X ile çıkış (app/index.tsx); kullanıcı telefonda denemesi bekleniyor.

### YARATICI FİKİRLER — 2026-11-17
Kullanıcı: gerçek zamanlı İstanbul havası + yaratıcı fikirler, editörlerle rapor. Codex + Claude editörü danışıldı. Ortak öneri: 1) gerçek saat/gün batımı/ay evresi, 2) yalnız görsel hava katmanı (veri kaynağı: Apple WeatherKit önerildi, Open-Meteo ücretsiz katmanı ticari değil), 3) pil = amcanın şarjı. Rapor: ai_review_evidence/YARATICI-FIKIR-2026-11-17/RAPOR.md. Kod değişikliği yok.
TESLIM_HAZIR: YARATICI-FIKIR — gerçek hava ve İstanbul fikirleri raporu (ai_review_evidence/YARATICI-FIKIR-2026-11-17/RAPOR.md); kullanıcı hangi fikirlerle başlanacağını seçecek.

### GERÇEK İSTANBUL v1 — 2026-11-17
Kullanıcı: "bu şekliyle kaydedelim … ilk üçünü yapalım". Önce mevcut durum commit edildi (b01bf04, push yok). Sonra raporun ilk üç adımı:
1) Gerçek saat: gün doğumu/batımı İstanbul için internetsiz hesap (src/game/istanbul.ts); gökyüzü en az gerçek saatin tonunda (gece ise koşu baştan gece, ay ve yıldızlarla). Gece skor yazısı açık renk.
2) Ay evresi + dolunay yakamozu (src/game/WeatherLayer.tsx SkyWeather).
3) Hava katmanı (yalnız görünüş): yağmur, kar, sis, kapalı, lodos, poyraz; menü kartında "17 Kasım · Kapalı · 15°"; günün ilk "Oyna"sında tek satır. Kaynak şimdilik Open-Meteo (anahtarsız, TestFlight denemesi); App Store'dan önce WeatherKit'e geçiş için hesap onayı gerekir. Çevrimdışı: son kayıt (6 saat), yoksa açık hava.
4) Pil = amcanın şarjı: Game Center modülüne battery() (UIDevice, izin istemez); pil %15 altı -> menüde balon + ilk oyunda "Senin şarjın da bitiyor, benim de…"; şarjda -> "Şarja takıldık, çay demleniyor."
Deneme: menüdeki hava satırına dokun -> hava türleri; uzun bas -> gece+dolunay+pil az, tekrar -> şarjda, tekrar -> kapalı.
Fizik/kamera/çatı değişmedi. Simülatörde gerçek hava (kapalı 15°), yağmur, kar, sis, lodos, gece+dolunay+yakamoz, pil balonu görüldü (ai_review_evidence/GERCEK-ISTANBUL-2026-11-17/). Telefona kuruldu, BUILD_TAG "GERCEK ISTANBUL v1 (HAVA+AY+PIL)"; telefonda denenmedi; bu değişiklikler commit edilmedi.
TESLIM_HAZIR: GERCEK-ISTANBUL-v1 — gerçek saat/ay/hava/pil (src/game/istanbul.ts, src/game/WeatherLayer.tsx, app/index.tsx); kullanıcı telefonda denemesi ve WeatherKit kararı bekleniyor.

### AÇILIŞ v2 + PİL %21 — 2026-11-17
Kullanıcı (video 10-52-11): "oyun açılışında küçük bir ekran açılıyor sonra kapanıyor, ilk 2 saniye kötü gözüküyor". Kare kare: iPhone açılış ekranı (SplashScreen.storyboard) görseli 100×100 noktalık bir kutuda gösteriyordu; ardından eski, oyundan farklı ölçekli bulanık bir geçiş görseli (StartCover) geliyordu. Düzeltme: açılış ekranı yalnız gökyüzü rengi #70c7f2 (görsel kutusu kaldırıldı; tam ekran görsel denemesi simülatörde açılış ekranında çizilmedi), yükleme örtüsü aynı renk, sahne+menü 420 ms'de belirir. ios/ git'te izlenmiyor (storyboard + colorset değişikliği yalnız yerelde).
Kullanıcı ayrıca: pil uyarısı %15 değil %21 altında (iPhone %20'de Düşük Güç Modu soruyor).
Simülatörde açılış kayıtla kontrol edildi; sistemin açılış anlık görüntüsü simülatörde biraz daha doygun mavi görünüyor (≈0,3 sn), telefonda denenmedi. Telefona kuruldu, BUILD_TAG "ACILIS v2 + PIL %21"; commit yok.
TESLIM_HAZIR: ACILIS-v2 — düz gökyüzü açılışı + pil %21 (app/index.tsx, ios/frontend/SplashScreen.storyboard); kullanıcı telefonda açılışı denemesi bekleniyor.

### AÇILIŞ v3 (DİREKT MENÜ) — 2026-11-17
Kullanıcı (video 11-14-07): "direk menü ekranı açılmalı". Videoda: mavi açılış -> menüsüz çıplak arka plan karesi -> tekrar mavi -> menü yavaşça. Düzeltme: iPhone açılış ekranı otomatik kapanmıyor (expo-splash-screen preventAutoHide), sahne+menü hazır olunca (assetsReady, 2 kare sonra) 250 ms geçişle kapanıyor; yükleme örtüsü anında kalkıyor; menü kartının giriş animasyonu kaldırıldı. Güvenlik: 6 sn'de açılış ekranı her durumda kapanır. Simülatör kaydında çıplak arka plan karesi yok; açılış mavisi içinde kısa bir ton geçişi kalıyor (sistem anlık görüntüsü). Telefona kuruldu, BUILD_TAG "ACILIS v3 DIREKT MENU"; telefonda denenmedi; commit yok.
TESLIM_HAZIR: ACILIS-v3 — açılış ekranından doğrudan menü (app/index.tsx); kullanıcı telefonda denemesi bekleniyor.

### AÇILIŞ v4 (ROZET) — 2026-11-17
Kullanıcı: "mavi ekranda hem byzantion yazsın hem de karakterimizin sadece kafa fotoğrafı olsun; boş mavi ekran güzel değil". Açılış ekranına (ios/frontend/SplashScreen.storyboard) oyundaki amca sprite'ından (charge-000-r12.png) kırpılmış kafa, krem zeminli kahverengi çerçeveli yuvarlak rozet (AmcaRozet.imageset, 150 pt) + "BYZANTION" (system black 42, krem, gölgeli) + "Amcayla İstanbul çatılarında". Yeni çizim yok; mevcut onaylı sprite kullanıldı. Simülatörde: sistemin ilk anlık görüntüsünde rozet çizilmiyor (simülatöre özgü), hemen ardından rozet + yazı görünüyor, sonra menü (ai_review_evidence/ACILIS-2026-11-17/acilis-rozet.png). Telefona kuruldu, BUILD_TAG "ACILIS v4 ROZET"; telefonda denenmedi; commit yok (ios/ git'te izlenmiyor).
TESLIM_HAZIR: ACILIS-v4 — açılış ekranında amca rozeti + BYZANTION (ios/frontend/SplashScreen.storyboard, AmcaRozet.imageset); kullanıcı telefonda denemesi bekleniyor.

### HAVA DAMGASI VİRGÜL + HAFİF YAĞMUR — 2026-11-17
Kullanıcı: "15°'nin önünde eksi işareti var, yanlış anlaşılabiliyor" + "İstanbul'da yağmur mu var?". Open-Meteo 11:15: WMO 80 (hafif sağanak), 0,1 mm, 14,9°; saatlik 12-13 arası 0,2-0,3 mm. El yazısı fontunda "·" ayıracı eksi gibi görünüyordu -> virgül ("17 Kasım, Hafif yağmurlu, 15°"). WMO 51/53/56/61/80 artık "Hafif yağmurlu" ve üçte bir damla. Simülatörde görüldü (ai_review_evidence/GERCEK-ISTANBUL-2026-11-17/8-hafif-yagmur-virgul.png). Telefona kuruldu, BUILD_TAG "ACILIS v4 + HAVA VIRGUL"; commit yok.
TESLIM_HAZIR: HAVA-VIRGUL — damga ayıracı virgül + hafif yağmur (src/game/istanbul.ts, WeatherLayer.tsx); kullanıcı telefonda denemesi bekleniyor.

### APPLE HAVA (WeatherKit) v1 — 2026-11-17
Kullanıcı: "apple'da bir kez açıyorsak tamam" -> kaynak Apple WeatherKit. Yerel: ByzantionGameCenterModule.swift istanbulWeather() (WeatherService, sabit İstanbul koordinatı, konum izni yok); frontend.entitlements com.apple.developer.weatherkit. Xcode -allowProvisioningUpdates App ID'ye WeatherKit'i ekledi; imzalı pakette ve profilde yetki var. JS: fromApple/mapAppleCondition (src/game/istanbul.ts); Open-Meteo yalnız yedek (OPEN_METEO_FALLBACK=true; App Store'dan önce false). Menüde " Weather" atfı (dokununca Apple yasal sayfası). Önbellek anahtarı v2. Telefona kuruldu, BUILD_TAG "APPLE HAVA v1 + ACILIS v4"; telefon kilitli olduğundan Apple verisinin geldiği DOĞRULANMADI (menüde " Weather" görünürse geliyor). Commit yok.
TESLIM_HAZIR: APPLE-HAVA-v1 — WeatherKit kaynağı + atıf (modules/byzantion-gamecenter, src/game/istanbul.ts, app/index.tsx); telefonda " Weather" görünüp görünmediği bekleniyor.

### MEVSİM RAPORU — 2026-11-17
Kullanıcı: mevsime göre kıyafet (yaz atlet+uzun paçalı don, kış mont) + kar/yağmur/rüzgâr izleri arka plan ve kolonlarda; editörlerle değerlendirme. Codex + Claude editörü danışıldı. Ortak öneri: takvim + sıcaklık eşiği (≥26 atlet, ≤7 mont), kıyafet koşu başında sabit; 1) kodla hava izleri (kar kapağı maskeden, buz sarkıtı, ıslak kiremit, yaprak), 2) kış baş katmanı (bere+atkı, 1-2 görsel), 3) yaz gövdesi 2 pozluk deneme (baş+ayak geri yapıştırma). Rapor: ai_review_evidence/MEVSIM-2026-11-17/RAPOR.md. Kod değişikliği yok.
TESLIM_HAZIR: MEVSIM-RAPOR — mevsim kıyafeti ve hava izleri raporu (ai_review_evidence/MEVSIM-2026-11-17/RAPOR.md); kullanıcı hangi adımla başlanacağını seçecek.

### MEVSİM İZLERİ v1 (rapor 1. adım) — 2026-11-17
Kullanıcı: "1. adımla başla". Kodla, yeni görsel yok: mevsim kuralı seasonFor (takvim; >=26 °C yaz, <=7 °C kış) src/game/istanbul.ts. Kolonlar (PlatformHouseView roofWx): kar -> çatı yüzünde kar örtüsü (çatı kırpması içinde, iniş çizgisinin altında) + saçakta kar şeridi + buz sarkıtları; yağmur -> ıslak kiremit (koyulaşma + parlama şeridi) + cephede hafif ıslaklık. SkyWeather: yaz açık günde köşede güneş + sıcak parıltı, kış açık günde serin ton. PrecipLayer: sonbaharda sarı/turuncu yaprak, ilkbaharda erguvan yaprağı (seyrek). Deneme döngüsüne mevsim girdileri eklendi (menü satırına dokun). Simülatörde kar, yağmur, yaz, sonbahar görüldü; iniş kenarı (kiremit kapağı) her durumda seçiliyor (ai_review_evidence/MEVSIM-2026-11-17/mevsim-ozet.jpg). Fizik/kamera/çarpışma değişmedi. Telefona kuruldu, BUILD_TAG "MEVSIM IZLERI v1 + APPLE HAVA"; telefonda denenmedi; commit yok.
TESLIM_HAZIR: MEVSIM-IZLERI-v1 — kodla kar/yağmur/mevsim izleri (app/index.tsx PlatformHouseView, src/game/WeatherLayer.tsx, src/game/istanbul.ts); kullanıcı telefonda denemesi bekleniyor; sıradaki adım (kış başlığı) görsel onayı ister.

### KIŞ BAŞLIĞI (bere + atkı) — 2026-11-17
Kullanıcı: "Evet, bere ve atkı". Kıvılcım'a 2 görsel çağrısı (CODEX-MESAJI-KIS-BASLIK-2026-11-17.md): shared/KIS-preview/kis-bere.png 1484×1060 RGBA (çam yeşili örgü, krem ponpon), kis-atki.png 1717×916 RGBA (krem-kahve ekose). Claude Code yerleşim ölçümü (516 px poz tuvali): bere genişlik 500, sol 15, üst -100; atkı genişlik 560, sol -15, üst 395. Kıvılcım'ın ilk taslağı (bere 400/-60, atkı 440) bere küçük-yüksek, atkı çeneden kopuk çıktı; düzeltildi. 0–475. satırlar 9 pozda aynı olduğundan bere her poza oturur; atkı 000/050/100/100-ifade önizlemelerinde boyna oturuyor (ai_review_evidence/KIS-BASLIK-2026-11-17/bere-atki-onizleme.jpg). Oyuna BAĞLANMADI — kullanıcı kabulü bekleniyor. Plan: kışın (seasonFor) bere+atkı; gece kapısında külah bereyi değiştirir, atkı kalır.
TESLIM_HAZIR: KIS-BASLIK — bere ve atkı görselleri + yerleşim önizlemesi (ai_review_evidence/KIS-BASLIK-2026-11-17/); kullanıcı kabulü bekleniyor, kabul olmadan oyuna bağlanmayacak.

### KIŞ BERE + ATKI BAĞLANDI — 2026-11-17
Kullanıcı: "Evet, bağla". Görseller assets/characters/kis/ (2× çözünürlük: bere 1000×714, atkı 1120×598); kutular src/game/kis.ts (bere x15 y-100 500×357, atkı x-15 y395 560×299, 516 px poz tuvali). ChargePoses: winter katmanı (atkı + bere; bere opaklığı = winter × (1 − pijama) -> gece kapısında külah bereyi değiştirir, atkı kalır). winterWear koşu başında (restart) ve koşu başlamadan mevsim değişince ayarlanır; koşu ortasında değişmez. Simülatörde kış denemesinde amca bere+atkıyla karlı çatıda (ai_review_evidence/KIS-BASLIK-2026-11-17/oyunda-kis.png). Fizik/çarpışma değişmedi. Telefona kuruldu, BUILD_TAG "KIS BERE+ATKI + MEVSIM IZLERI"; telefonda denenmedi; commit yok.
TESLIM_HAZIR: KIS-BAGLANDI — kış bere+atkı katmanı (src/game/kis.ts, src/game/ChargePoses.tsx, app/index.tsx, assets/characters/kis/); kullanıcı telefonda denemesi bekleniyor.

### KARLI AMCA RAPORU — 2026-11-17
Kullanıcı: bere/burun/bıyık/kıyafette kar, zıplarken dökülme; yaratıcı fikirler, editörlerle. Codex + Claude editörü danışıldı. Ortak öneri: kar yalnız kar yağarken, beklerken birikir/inişte artar, kalkışta silkelenip dökülür (tempo mizahı); kademeler bere→kaş/bıyık→burun/atkı→kar şapkası; tek kar katmanı (9 poz katmanına değil). Sıra: 1) inişte beyaz kar pufu, 2) birikme + kalkışta silkelenme, 3) burun kızarması + ağız buharı. Kayma görüntüsü önerilmedi. Hepsi kodla; isteğe bağlı 1 görsel (bere kar şapkası). Rapor: ai_review_evidence/KARLI-AMCA-2026-11-17/RAPOR.md. Kod değişikliği yok.
TESLIM_HAZIR: KARLI-AMCA-RAPOR — karlı amca fikir raporu (ai_review_evidence/KARLI-AMCA-2026-11-17/RAPOR.md); kullanıcı başlangıç adımını seçecek.

### KARLI AMCA v1 — 2026-11-17
Kullanıcı: "Evet, üçünü yap" (rapor sırası). Kodla, yeni görsel yok:
1) İnişte kar pufu: karlı çatıda iniş tozu beyaz (DUST_SNOW).
2) Biriken kar + silkelenme: snowAmt 0..1 (yalnız kar yağarken; beklerken +0,02/0,5 sn ≈25 sn'de dolar, inişte +0,06, yağmıyorsa erir). Kademeler (src/game/kis.ts SNOW_A–D): ponpon+bere tepesi → kaş+bıyık → burun+atkı → kar şapkası. Kar yığını = yüzeye gömülü 3 daire + ince kontur; her poz katmanında (baş 9 pozda aynı yerde; normal ve ifadeli yüzde masaüstü önizlemeyle kalibre: ai_review_evidence/KARLI-AMCA-2026-11-17/kar-yerlesim-onizleme.png). Kalkışta karın %65'i dökülür + 8 tane dünyada yerçekimiyle savrulur (SHED_FLAKES).
3) Burun kızarması (soğukta yavaş artar, ifadesiz pozlarda) + ağızdan buhar (kalkışta "hıh" + beklerken 3 sn'de bir).
Hata ve düzeltmeler: (a) JS'ten okunan snowAmt bayattı -> birikme UI thread'inde (runOnUI); (b) kar opaklığı iç içe worklet'ten okunduğu için abone olmuyordu (R062 kuralı) -> her stil SharedValue'yu doğrudan okuyor; (c) ilk topaklar yassı/süzülüyordu -> 3 daireli yığın + yeniden kalibre.
Simülatörde kar+kış denemesinde amcada birikmiş kar görüldü (karli-amca-yakin.png); kalkış silkelenmesi, buhar ve inişte kar pufu simülatörde ayrıca görüntülenmedi (zıplama gerekir) -> telefonda denenmeli. Fizik/çarpışma değişmedi. Telefona kuruldu, BUILD_TAG "KARLI AMCA v1 + KIS"; commit yok.
TESLIM_HAZIR: KARLI-AMCA-v1 — biriken kar, silkelenme, kar pufu, burun, buhar (src/game/kis.ts, src/game/ChargePoses.tsx, app/index.tsx); kullanıcı telefonda denemesi bekleniyor.

### MEVSİM ARKA PLANI — 2026-11-17
Kullanıcı (video 12-39-20): "arka planlar eskisi gibi duruyor, sadece kolonlarda mevsimsel hareket yapıyoruz; tutarlılığa aykırı". Videoda: kolonlar karlı, arkadaki şehir/mahalle çatıları yaz renginde. Düzeltme: onaylı arka plan (bosphorus-rooftop-day-master-v1.png + bosphorus-low-silhouette.jpg) renk işlemiyle türetilen 3 varyant (scripts/mevsim-arkaplan.py; yeni çizim yok): kar (kiremit çatılar ve üst yüzler beyaz, ağaçlar karlı, genel gri-soğuk), sonbahar (yeşiller kahve-turuncu), kış (yeşiller solgun, soğuk-soluk). assets/environment/mevsim/*.jpg (master ~450 KB, alt ~140 KB). Asıl görselin üstüne aynı yerleşimle 0,7 sn geçişle biner (BG_SCROLL_TEST karo yolu). Seçim: kar yağıyorsa kar, değilse mevsim (ilkbahar/yaz asıl görsel). Bugün (kasım) gerçek mevsim sonbahar -> arka plan sonbahar varyantında. Simülatörde kar denemesinde tüm sahne karlı (ai_review_evidence/MEVSIM-ARKAPLAN-2026-11-17/). Telefona kuruldu, BUILD_TAG "MEVSIM ARKA PLAN + KARLI AMCA"; commit yok.
TESLIM_HAZIR: MEVSIM-ARKAPLAN — arka planın kar/sonbahar/kış varyantları (assets/environment/mevsim/, scripts/mevsim-arkaplan.py, app/index.tsx); kullanıcı telefonda denemesi bekleniyor.

### ŞEMSİYE DEĞERLENDİRMESİ — 2026-11-17
Kullanıcı: lodos/poyraz olmayan yağmurlu havada amcanın elinde şemsiye, düşüşe geçerken açılsın. Codex + Claude editörü danışıldı. Karar önerisi: el gösterilmez, şemsiye başa bağlı ayrı katman; vy>0'da ani açılma, inişte kapanma; "süzülme" algısına karşı yarı ters dönen kumaş; karda yok; önce kodla prototip, sonra 2–3 Kıvılcım görseli (ayrı onay). Kod değişmedi.
TESLIM_HAZIR: SEMSIYE-RAPOR — ai_review_evidence/SEMSIYE-2026-11-17/RAPOR.md; kullanıcının prototip onayı bekleniyor.

### ŞEMSİYE PROTOTİPİ — 2026-11-17
Kullanıcı: "Evet, prototip yap". Kodla çizilmiş şemsiye (görsel yok): src/game/semsiye.ts (koşul + ölçüler), src/game/ChargePoses.tsx (Umbrella katmanı amcanın arkasında), app/index.tsx (umbMode/umbOpen/umbFlip). Yağmur + lodos/poyraz yok → kapalı şemsiye sırtta (kıvrık sap sol omuz üstünde); düşüşün ilk karesinde (vy>0) 150 ms'de "pat" açılır (hafif yağmurda düşüş kalkış hızının %45'ine varınca); düşüş hızlandıkça kumaş yassılaşıp ters döner; inişte sallanır, 0,3 sn sonra kapanır. Karda yok. Fizik/kamera/çarpışma değişmedi; tip kontrolü ve worklet sıra testi geçti. Simülatörde kapalı/açık/ters hâller görüldü (ai_review_evidence/SEMSIYE-2026-11-17/durumlar.png; 3. kare eski küçük ölçüde yarı ters hâl). Gerçek zıplamada açılma anı yalnız ölüm düşüşünde kısmen görüldü; telefonda denenmedi. SEMSIYE_TEST=false (yalnız gerçek yağmurda çıkar).
TESLIM_HAZIR: SEMSIYE-PROTOTIP — kodla şemsiye prototipi telefona kuruldu; kullanıcının yağmurlu günde (ya da menüdeki hava deneme dokunuşuyla) "süzülüyor mu" algı testi bekleniyor.

### ŞEMSİYE İPTAL — 2026-11-17
Kullanıcı: "şemsiye iptal, şapka takıp mont giyinsin". SEMSIYE_ON=false (kod duruyor, hiç çizilmiyor); telefona "SEMSIYE IPTAL" etiketiyle kuruldu. Elde tutulan şemsiye önizlemesi (ai_review_evidence/SEMSIYE-2026-11-17/elde-onizleme.png) uygulanmadı. Sıradaki: yağmurda şapka + mont; Kıvılcım görsel çağrıları kullanıcı onayı bekliyor.
TESLIM_HAZIR: SEMSIYE-IPTAL — şemsiye kapatıldı; yağmur şapkası + mont için Kıvılcım onayı bekleniyor.

### YAĞMUR KIYAFETİ DENEMESİ — 2026-11-17
Kullanıcı: "Evet, gönder" (3 Kıvılcım çağrısı). Gelen: yagmur-sapka.png (kahverengi yün kasket), yagmur-mont-000/100.png (zeytin yeşili fermuarlı kapüşonlu mont; tuval ölçeği büyük, 516'ya indirildi). Claude Code birleştirmesi: özgün baş (0–479. satır) ve ayakkabılı alt şerit (son 150 satır) özgün pozdan geri yapıştırıldı, kapüşonun ense arkası korundu; 100 pozunda ölçek 0,99 ve (-4,-4) kayma ile hizalandı. Kanıt: ai_review_evidence/YAGMUR-KIYAFET-2026-11-17/karsilastirma.png. Bilinen kusur: 100 pozunda dizdeki şerit deseni özgünden biraz farklı. Oyuna bağlanmadı.
TESLIM_HAZIR: YAGMUR-KIYAFET-DENEME — kasket + 2 pozluk mont önizlemesi; kullanıcının kabulü ve kalan 7 poz için onayı bekleniyor.

### YAĞMUR MONTU 9 POZ — 2026-11-17
Kullanıcı: "Evet, 7 pozu iste" (7 Kıvılcım çağrısı). 012–087 geldi (tuvaller büyük ölçekli, 516'ya indirildi). Birleştirme yöntemi değişti: özgün poz temel alındı, üstüne yalnız montun yeşil bölgesi (+kontur) bindirildi; özgün yumruklar önde. Böylece yüz, çene, eşofman altı ve ayakkabılar piksel olarak özgün (önceki "baş+alt şerit yapıştırma" çene ve dizde dikiş bırakıyordu). Hizalama: scripts/yagmur-mont-hizala.py (ölçek 1,00–1,02, kayma ≤10 px; ai_review_evidence/YAGMUR-KIYAFET-2026-11-17/hizalama.json), birleştirme: scripts/yagmur-mont-birlestir.py. Sonuç: ai_review_evidence/YAGMUR-KIYAFET-2026-11-17/mont-XXX-birlesik.png, dokuz-poz.png. Oyuna bağlanmadı.
TESLIM_HAZIR: YAGMUR-MONT-9POZ — kasket + 9 pozluk mont hazır (ai_review_evidence/YAGMUR-KIYAFET-2026-11-17/dokuz-poz.png); kullanıcının kabulü ve oyuna bağlama onayı bekleniyor.

### YAĞMUR KIYAFETİ BAĞLANDI — 2026-11-17
Kullanıcı: "Evet, bağla". src/game/yagmur.ts (YAGMUR_ON, 9 montlu poz + kasket, RAIN_CAP_BOX x -22 y -103 564×338), src/game/ChargePoses.tsx (montlu poz özgün pozun üstüne opaklıkla biner, kasket başta; gece külahı kasketi, yağmur da kış beresini gizler; atkı kalır), app/index.tsx (rainWear: İstanbul'da yağmur varken 1, koşu başında belirlenir; katman ilk yağmurdan sonra takılı kalır). Varlıklar: assets/characters/yagmur/. Fizik/pivot/tuval değişmedi; tip kontrolü ve worklet sıra testi geçti. Simülatörde menüde ve oyunda görüldü (ai_review_evidence/YAGMUR-KIYAFET-2026-11-17/sim-menu-yagmur.png). Telefona "YAGMUR KASKET + MONT" etiketiyle kuruldu; telefonda denenmedi.
TESLIM_HAZIR: YAGMUR-KIYAFET — yağmurda kasket + mont oyuna bağlandı ve telefona kuruldu; kullanıcının telefonda denemesi bekleniyor.

### FİKİR + GELİR RAPORU — 2026-11-18
Kullanıcı: yeni fikirleri ve para kazanmayı editörlerle değerlendir. Codex + Claude editörü danışıldı. Ortak: paylaşım kartpostalı 1 numara; lodos vapur iptali, gece yarısı amcası, sokak sesleri evet; teyzenin sepeti hayır. Gelir: sürüm 1 ücretsiz, reklamsız, takipsiz; "Amcaya çay ısmarla" + kıyafet satışı; ödüllü reklam günde ~1.000 aktif oyuncudan sonra; abonelik ve ücretli uygulama hayır. Rapor: ai_review_evidence/FIKIR-GELIR-2026-11-18/RAPOR.md. Kod değişmedi.
TESLIM_HAZIR: FIKIR-GELIR-RAPOR — ai_review_evidence/FIKIR-GELIR-2026-11-18/RAPOR.md; kullanıcının hangi işle başlanacağı kararı bekleniyor.

### PAYLAŞIM KARTPOSTALI — 2026-11-18
Kullanıcı: "Paylaşım kartpostalı" (FIKIR-GELIR raporunda iki editörün 1 numarası). Oyun sonuna "Paylaş" düğmesi; açılan kartpostal: ulaşılan semtin kartpostal görseli (yoksa Galata), amcanın ifadeli kafası, "İstanbul'dan selamlar", skor, "Üsküdar'a kadar geldim", posta damgası (gerçek İstanbul havası + saat), BYZANTION alt bilgisi. "Gönder" kartın ekrandaki dikdörtgenini yerel modülle JPEG'e çevirip iOS paylaşım sayfasını açar (yeni paket yok; modules/byzantion-gamecenter shareSnapshot). Mesaj: skor + semt + TestFlight bağlantısı (App Store'a çıkınca mağaza bağlantısı yapılacak, src/game/ShareCard.tsx SHARE_LINK). Dosyalar: src/game/ShareCard.tsx, src/game/stops.ts (reachedLine), app/index.tsx. Simülatörde paylaşım sayfası açıldı, görüntü ~300 KB (ai_review_evidence/PAYLASIM-2026-11-18/). Telefona "PAYLASIM KARTPOSTALI" etiketiyle kuruldu; WhatsApp'a gerçek gönderim telefonda denenmedi.
TESLIM_HAZIR: PAYLASIM-KARTPOSTALI — telefona kuruldu; kullanıcının WhatsApp ile denemesi bekleniyor.

### HAVA GÖRSELLERİ + GÖRSEL PUAN RAPORU — 2026-11-18
Kullanıcı: pus ve diğer hava görsellerini editörlerle değerlendir, oyuna görsel puan verilsin. Geçici HAVA_GALERI (gündüz + 4 sn'de hava değişimi) ile simülatör görüntüleri alındı, sonra kapatıldı. Codex 7,5/10, Claude editörü 6,5/10. Ortak: sis fazla beyaz ve yanlış yerde yoğun; kar en iyi; kapalı/açık ayırt edilemiyor; rüzgâr çizgileri ve yağmur düz/opak, skorun üstünden geçiyor; kök sorun gökyüzünün arka plana gömülü olması. Rapor: ai_review_evidence/HAVA-GORSEL-2026-11-18/RAPOR.md. Oyun kodu değişmedi.
TESLIM_HAZIR: HAVA-GORSEL-RAPOR — ai_review_evidence/HAVA-GORSEL-2026-11-18/RAPOR.md; kullanıcının hangi düzeltmeyle başlanacağı kararı bekleniyor.

### MEYDAN OKUMA = 2 DK YARIŞ — 2026-11-18
Kullanıcı: "meydan okuma tam verimli olmuyor; 2 dakkalık oyunu kaldırıp meydan okumanın içine yerleştirelim". Menüdeki "2 dk yarış" → "Meydan oku · 2 dakika"; oyun sonundaki "2 dk yarış" düğmesi kaldırıldı, "Meydan oku" artık 2 dakikalık seferi başlatır (startMeydan + açıklama bildirimi). Sefer sonu kartı "2 dakikalık meydan okuma", "Arkadaşına gönder" hayaletle gider; gelen/sonuç metinleri "meydan okudu" diliyle. Eski puanlı meydan okumalar ve "Kod gir" çalışmaya devam ediyor. Simülatörde menü ve başlangıç görüldü (ai_review_evidence/HAVA-GORSEL-2026-11-18/meydan-*.png). Telefona "MEYDAN OKUMA = 2 DK" etiketiyle kuruldu; iki telefon arasında gönderim denenmedi.
TESLIM_HAZIR: MEYDAN-2DK — meydan okuma = 2 dk sefer, telefona kuruldu; kullanıcının denemesi bekleniyor.

### SİS v2 — 2026-11-18
Kullanıcı: "Evet, sisle başla" (HAVA-GORSEL raporu). src/game/WeatherLayer.tsx: saf beyaz bant kaldırıldı; serin mavi-gri (212,222,228) tam ekran kademeli örtü — gök üstü 0,46, siluet 0,56, uzak deniz 0,44, yakın deniz 0,27, mahalle 0,13, alt 0,08 (dünyanın arkasında: kuleler/amca/iniş yüzeyi örtülmez) + siluet ve deniz hizasında yavaş kayan iki sis bandı (46 sn / 29 sn, üst üste elipslerle yumuşak kenar). Simülatörde gündüz doğrulandı (ai_review_evidence/HAVA-GORSEL-2026-11-18/sis-once-sonra.jpg). Geçici HAVA_GALERI kapatıldı. Telefona "SIS v2 + MEYDAN 2 DK" etiketiyle kuruldu; telefonda denenmedi.
TESLIM_HAZIR: SIS-v2 — yeni sis telefona kuruldu; kullanıcının görmesi ve sıradaki hava düzeltmesi kararı bekleniyor.

### YAĞMUR + RÜZGÂR v2 — 2026-11-18
Kullanıcı: "Yağmur ve rüzgâr" (HAVA-GORSEL raporu). src/game/WeatherLayer.tsx: yağmur 3 derinlikte (uzak ince/kısa/yavaş, orta, yakın kalın/hızlı/seyrek), yarı saydam (0,2–0,52); yağmurda gök gri degrade (aşağı doğru hafifler); rüzgâr çizgileri kısa, iki ucu sivri yarı saydam degrade, hafif eğik, 3 dalga hâlinde, skor bandından (%6–21) geçmez; rüzgâr tonu yalnız gök/deniz/uzak katmanda (mahalleye inerken söner); poyrazda yaprak yok; yapraklar yaprak biçiminde. app/index.tsx: skor HUD zIndex 35 (yağış 30 skorun arkasında). Simülatörde gündüz görüldü (ai_review_evidence/HAVA-GORSEL-2026-11-18/yagmur-ruzgar-once-sonra.jpg; rüzgârın son belirginlik ayarı simülatörde ayrıca görülmedi). Telefona "YAGMUR + RUZGAR v2" etiketiyle kuruldu. Yapılmadı: çatıda yağmur sıçraması, kiremitte ıslak parlama.
TESLIM_HAZIR: YAGMUR-RUZGAR-v2 — telefona kuruldu; kullanıcının görmesi bekleniyor.

## FIKIR-PUAN — yeni fikirler ve oyunun puanı (2026-11-20)
Codex ve Claude editörü yeni fikir verdi ve oyunu puanladı (Codex 8/10, Claude editörü 7/10). Rapor: ai_review_evidence/FIKIR-PUAN-2026-11-20/RAPOR.md. Kod değişmedi.

TESLIM_HAZIR: FIKIR-PUAN-RAPOR — ai_review_evidence/FIKIR-PUAN-2026-11-20/RAPOR.md; kullanıcının hangi fikirle başlanacağı kararı bekleniyor.

## CIHAZ-BOYUT — farklı iPhone/iPad boyutlarında ekran denetimi (2026-11-20)
12 simülatörde menü/oyun/oyun sonu görüntüleri ve tablo. Bulgular: yağmur kıyafeti hava geç gelince çıkmıyor (hata), iPad yatayda arka plan bozuk, iPhone Duo kapalıda ses düğmesi kayıp, açılış uyarısı skoru örtüyor. Rapor: ai_review_evidence/CIHAZ-BOYUT-2026-11-20/RAPOR.md. Kod değişmedi.

TESLIM_HAZIR: CIHAZ-BOYUT — ai_review_evidence/CIHAZ-BOYUT-2026-11-20/RAPOR.md; kullanıcının hangi düzeltmeyle başlanacağı ve iPad kararı bekleniyor.

## YAGMUR-KIYAFET-DUZELTME (2026-11-20)
Hava uygulama açıldıktan sonra gelince yağmur kıyafeti hiç görünmüyordu. Düzeltme: ChargePoses `rain` değeri her zaman verilir, görseller yeni `rainLayers` ile bağlanır (src/game/ChargePoses.tsx, app/index.tsx). iPhone 17e simülatöründe sıfır kurulumla doğrulandı (ai_review_evidence/CIHAZ-BOYUT-2026-11-20/duzeltme-17e-sifir-kurulum.png); telefona "YAGMUR KIYAFET DUZELTME" kuruldu.

TESLIM_HAZIR: YAGMUR-KIYAFET-DUZELTME — telefona kuruldu; kullanıcının telefonda görmesi ve iPad kararı bekleniyor.

## IPAD-DIKEY-KILIT (2026-11-20)
Kullanıcı: "Dikeye kilitle". iPad yalnız dikey + tam ekran (app.json ios.requireFullScreen ve infoPlist; ios/frontend/Info.plist). iPad mini simülatöründe döndürerek doğrulandı. Telefon davranışı değişmez.

TESLIM_HAZIR: IPAD-DIKEY-KILIT — app.json + Info.plist; iPad simülatöründe doğrulandı, commit bekleniyor.

## AMCA-SESI-LAKAP + OZEL-GUN-ORNEK (2026-11-20)
Kullanıcı: "Evet, 1 ve 2den başla, görselleri de iste". Hanım arıyor bildirimi, iç ses balonu, lakap damgası (src/game/amcaSesi.ts, app/index.tsx, src/game/ShareCard.tsx); telefona "HANIM + IC SES + LAKAP" kuruldu. Kıvılcım 4 örnek görsel (yılbaşı/cadı şapkası, halı silkeleyen teyze, uyuyan kedi): ai_review_evidence/OZEL-GUN-2026-11-20/. Metinler TASLAK.

TESLIM_HAZIR: AMCA-SESI-LAKAP — ai_review_evidence/OZEL-GUN-2026-11-20/RAPOR.md; kullanıcının metinleri telefonda onayı ve 4 örnek görselin kabulü bekleniyor.

## OZEL-GUN + MAHALLE (2026-11-20)
Kullanıcı: "Kabul, devam et". Özel gün takvimi + yılbaşı/cadı şapkası, kulelerde teyze ve kedi (iniş tepkileri, kedi defteri sayacı); telefona "OZEL GUN + TEYZE + KEDI". Kıvılcım tur 2: 8 görsel geldi, kabul bekliyor. Kural eklendi: Arapça/dinî ünlem yok.

TESLIM_HAZIR: OZEL-GUN-MAHALLE — ai_review_evidence/OZEL-GUN-2026-11-20/RAPOR.md; kullanıcının telefonda görmesi ve tur 2 görsellerinin kabulü bekleniyor.

TESLIM_HAZIR: OZEL-GUN-TUR2 — 8 görsel bağlandı (başlıklar, komşu amca/çocuk, gerinen/gri kedi, kedi defteri); telefona "OZEL GUN v2 + KOMSULAR + KEDILER"; kullanıcının telefonda görmesi bekleniyor.

TESLIM_HAZIR: VIDEO-2026-11-20 — ai_review_evidence/VIDEO-2026-11-20/RAPOR.md; Hanım/balon/kedi düzeltmeleri telefona kuruldu, kullanıcının denemesi bekleniyor.

## DIYALOG-v2 (2026-11-20)
Kullanıcı: "diyaloglar güzel olmamış… diğer editörlere de videoyu göstererek değerlendirmelerini iste". Codex + Claude editörü videoyu ve diyalogları değerlendirdi; yeni set (iç ses, Hanım, teyze/komşu amca/çocuk, kedi, özel günler, lakap) koda yazıldı; balon kenar kırpması ve öğretici yazı (ilk 3 koşu) düzeltildi. Rapor: ai_review_evidence/VIDEO-2026-11-20/DIYALOG-v2.md.

TESLIM_HAZIR: DIYALOG-v2 — ai_review_evidence/VIDEO-2026-11-20/DIYALOG-v2.md; telefona "DIYALOG v2" kuruldu, kullanıcının metinleri telefonda görmesi bekleniyor.

TESLIM_HAZIR: YARATICI-SES-2026-11-21 — ai_review_evidence/YARATICI-SES-2026-11-21/RAPOR.md; kullanıcının hangi fikirle başlanacağı ve balon/komşuların kapatılması kararı bekleniyor.

TESLIM_HAZIR: ORAN-2026-11-21 — ai_review_evidence/ORAN-2026-11-21/RAPOR.md; kullanıcının cumba planına ve 3 görsellik Kıvılcım isteğine onayı bekleniyor.

TESLIM_HAZIR: CUMBA-TEYZE — ai_review_evidence/ORAN-2026-11-21/cumba/ (3 görsel + oran karşılaştırması); kullanıcının kabulü ve ölçek seçimi (1,0 / 1,4) bekleniyor.

TESLIM_HAZIR: CUMBA-TEYZE-BAGLANDI — telefona "CUMBALI TEYZE (YAZISIZ)"; yazılı diyaloglar kapalı; kullanıcının telefonda görmesi bekleniyor.

TESLIM_HAZIR: TEYZE-KEDI-SABIT-BOY — ai_review_evidence/VIDEO-2026-11-21/RAPOR.md; telefona kuruldu, kullanıcının denemesi bekleniyor.
TESLIM_HAZIR: SIRALAMA-KILIT-DUZELTME — Sıralama (Game Center) açılınca oyun sonu kartının kitlenmesi: iOS 26 için GKAccessPoint; rapor ai_review_evidence/VIDEO-2026-11-21b/RAPOR.md; telefonda Sıralama → Bir daha denemesi kullanıcıda.
TESLIM_HAZIR: KEDI-CUMBA + PENCERE-x1.4 — kedi cumbanın pervazında, cephe pencereleri 1,4 kat; rapor ai_review_evidence/VIDEO-2026-11-22/RAPOR.md; kullanıcı telefonda görsel kabul verecek.
TESLIM_HAZIR: KEDI-PERVAZ + KARGA-GORSEL — kedi gövdesi cumba pervazına oturtuldu (ai_review_evidence/VIDEO-2026-11-22b/kedi-pervaz-onizleme.jpg); Kıvılcım 4 karga pozu teslim etti (ai_review_evidence/KARGA-2026-11-22/), kullanıcı kabulü bekleniyor, oyuna bağlanmadı.
TESLIM_HAZIR: KARGALAR — korkuluk/ip/pervazda kargalar, amca inince havalanır; rapor ai_review_evidence/KARGA-2026-11-22/RAPOR.md; telefonda havalanma ve performans videosu kullanıcıda.
TESLIM_HAZIR: KARGA-ERKEN + KURUKAFA-RASTGELE — kargalar 1. kuleden, kurukafa 4. kuleden rastgele ve etki sürerken yenisi yok; rapor ai_review_evidence/KARGA-2026-11-22/RAPOR.md; telefonda video kullanıcıda.
TESLIM_HAZIR: KARGA-UST-KAT — kargalar yalnız üst katlarda (KARGA_MAX_Y 450); rapor ai_review_evidence/KARGA-2026-11-22/RAPOR.md; havalanma için telefonda video kullanıcıda.
TESLIM_HAZIR: KARGA-KONUP-KALKMA — kargalar tünekte kalıcı, amca yakına inince havalanıp başka kuleye konuyor, uzaktakiler amcaya dönük; rapor ai_review_evidence/KARGA-2026-11-22/RAPOR.md; telefonda video kullanıcıda.
TESLIM_HAZIR: REPO-VIDEO-RAPOR + CLAUDEX-KURULUM — dürüst repo raporu ai_review_evidence/REPO-VIDEO-2026-11-23/RAPOR.md; Claudex Loop projeye kuruldu, ölçüm planı CLAUDEX-DENEME.md; ilk deneme özelliği kullanıcıdan bekleniyor.
TESLIM_HAZIR: OYUN-SONU-KUCUK-KART — Claudex Loop pilotu 1. özellik: kart %52,6→%38,4, toast çakışmaları giderildi; plan/kayıt ai_review_evidence/OYUN-SONU-2026-11-23/ (PLAN.md, PLAN-REVIEW-LOG.md, delta.patch); telefonda kullanıcı videosu bekleniyor.
TESLIM_HAZIR: KARGA-CESITLILIK — kargalarda kişilik (hemen/geç/cesur), değişken uçuş (süre, yay, dalgalanma, kanat çırpma, konuş sıçraması), ileri/geri/gider hedefleri, yeni gelenler, zamanlaması farklı baş dönüşleri; plan/kayıt ai_review_evidence/KARGA-VARYASYON-2026-11-23/; telefonda kullanıcı videosu bekleniyor.
TESLIM_HAZIR: KARGA-CESITLILIK-KABUL — kullanıcı "Beğendim"; Claudex pilotu ara sonucu 2/3 özellik 0 düzeltme turu (ai_review_evidence/REPO-VIDEO-2026-11-23/CLAUDEX-DENEME.md).
TESLIM_HAZIR: MAHALLE-SESLERI — kusursuz inişte ıslık/alkış, kıl payında "ıııh", büyük zıplamada "hööyt", düşüşte panjur, karga kalkışında gaklama; kodla sentez + yerel Chatterbox; plan/kayıt ai_review_evidence/MAHALLE-SES-2026-11-23/; telefonda kullanıcı dinleyecek.
TESLIM_HAZIR: MAHALLE-SESLERI-KAPALI — kullanıcı sesleri reddetti ve takılma hissetti; sesler ve oynatıcıları kapatıldı; Claudex pilotu kesin sonuç ai_review_evidence/REPO-VIDEO-2026-11-23/CLAUDEX-DENEME.md.
TESLIM_HAZIR: AMCA-BEDEN-DILI — inişten sonra silkele (kusursuz), denge (kıl payı), oh be (3+ kule) pozları; kıyafet açıkken çıkmaz; plan/kayıt ai_review_evidence/AMCA-BEDEN-2026-11-23/; oh be ve kıyafet durumu simülatörde doğrulanamadı, telefon videosu bekleniyor.

TESLIM_HAZIR: KARGA-DONGU-2026-11-23 — kargalarda periyotsuz bekleme (yem/bakış), kaçış zinciri kırıldı, amca tepki pozuna yerleşme; ai_review_evidence/KARGA-DONGU-2026-11-23/RAPOR.md; telefonda kullanıcı videosu bekleniyor.

TESLIM_HAZIR: AMCA-DUSUS-2026-11-23 — düşüş kesinleşince iki karelik "eyvah" çırpınması; ai_review_evidence/AMCA-DUSUS-2026-11-23/RAPOR.md; telefonda kullanıcı videosu bekleniyor.

TESLIM_HAZIR: VIDEO-2026-11-23e — oyun başında havada kalan osuruk dumanı giderildi (restart duman durumunu sıfırlıyor); ai_review_evidence/VIDEO-2026-11-23e/RAPOR.md.

TESLIM_HAZIR: AMCA-DUSUS-YAGMUR-2026-11-23 — yağmurda da "eyvah" çırpınması (yağmurluklu 2 kare); ai_review_evidence/AMCA-DUSUS-2026-11-23/RAPOR.md; şemsiyeli/kış/pijama düşüşü hâlâ eski görünüm.

TESLIM_HAZIR: AMCA-DUSUS-KIS-2026-11-23 — kışta da "eyvah" çırpınması (bere + atkılı 2 kare); ai_review_evidence/AMCA-DUSUS-2026-11-23/RAPOR.md; pijama/şemsiye/özel şapka düşüşü hâlâ eski görünüm.

TESLIM_HAZIR: AMCA-DUSUS-DIGER-2026-11-23 — pijama ve özel gün aksesuarlarıyla düşüş, şemsiyeli kareler (şemsiye kapalı olduğundan pasif); ai_review_evidence/AMCA-DUSUS-2026-11-23/RAPOR.md.
TESLIM_HAZIR: KAR-CEPHE-2026-11-24 — kar yağan günde kış cephesi (yapraksız dallar, kuru saplar, kar), assets/.../facade-atlas-g018-kar.jpg, kanıt ai_review_evidence/KAR-CEPHE-2026-11-24/; kullanıcı atlası kabul etti, telefon videosu bekleniyor.
TESLIM_HAZIR: MEVSIM-MAHALLE-2026-11-24 — yağmur ve karda çamaşırsız cephe, şallı çaylı teyze, kazaklı/bereli komşular, üşüyen/ıslak kediler; kanıt ai_review_evidence/MEVSIM-MAHALLE-2026-11-24/; ikinci aşama (karsız kış, sonbahar) kullanıcı kararı bekliyor.
TESLIM_HAZIR: CEPHE-CESIDI-2026-11-24 — kış/sonbahar cepheleri + 24 hücre (kat karışımı, panjur rengi, kilim deseni); kanıt ai_review_evidence/MEVSIM-CEPHE-2026-11-24/; yağmur/kar kilimleri ve FACADE_STARTS düzeltmesi kullanıcı kararı bekliyor.
TESLIM_HAZIR: TUTARLILIK-2026-11-24 — kar/yağmur/kışta kilimsiz cepheler, temiz arka plan (kedi/kilim/çamaşır yok), üşüyen kedide titreme ve nefes; denetim listesi ai_review_evidence/TUTARLILIK-2026-11-24/DENETIM-LISTESI.md; telefon videosu bekleniyor.
TESLIM_HAZIR: TEYZE-BOYU-2026-11-25 — şallı cumba teyzesi pervaz ortasından %85'e küçültüldü (kalın şal pencereyi dolduruyordu); kanıt ai_review_evidence/TUTARLILIK-2026-11-24/teyze-serin-kucultme.png; telefonda denenecek.
TESLIM_HAZIR: CESIT-SAKIN-2026-11-25 — cumbada 3 yeni kadın (çiçek sulayan, örgü ören, sofra bezi silken; her biri 2 poz) ve 4 yeni kedi (smokin, beyaz, üç renk, oturan tekir) oyuna bağlandı; kanıt ai_review_evidence/CESIT-SAKIN-onizleme.jpg; kış/yağmur hâlleri (14 çizim) kullanıcı kararı bekliyor.
TESLIM_HAZIR: CESIT-SAKIN-2-2026-11-25 — 3 yeni kadının kalın giyimli çaylı hâli ve 4 yeni kedinin üşüyen/ıslak hâli oyuna bağlandı (soğukta da 4 kadın, 6 kedi); kanıt ai_review_evidence/CESIT-SAKIN-2-onizleme.jpg, CESIT-SAKIN-2-simulator-kar.png.
TESLIM_HAZIR: CESIT-SAKIN-3-2026-11-25 — cumba sakinleri her oyunda yeniden karışıyor (eski formül hep halı silken teyzeyi seçiyordu); kanıt AI_REVIEW.md CESIT-SAKIN-3.
TESLIM_HAZIR: MEVSIM-SILUET-2026-11-25 — arka plandaki İstanbul silueti kar/karsız kış/sonbahar/yağmur için çizildi ve bağlandı; kanıt ai_review_evidence/MEVSIM-SILUET-onizleme.jpg, MEVSIM-SILUET-simulator-kar.png.
TESLIM_HAZIR: KAR-FILTRE-2026-11-25 — karda beyaz örtü ve öğleden sonra turuncu gök tonu hafifletildi, sahne soğuk ve net; kanıt ai_review_evidence/KAR-FILTRE-once-sonra.jpg.
TESLIM_HAZIR: SATIS-2026-11-25 — oyun içi satış değerlendirmesi (Kıvılcım + ekonomi + oyuncu editörü): ilk ürünler çay ısmarla, gaz paketi, simitçi kıyafeti; rapor ai_review_evidence/SATIS-2026-11-25/RAPOR.md; uygulama kararı kullanıcıda.
TESLIM_HAZIR: SATIS-ZAMAN-2026-11-25 — satış ilk sürümde mi sonra mı (Kıvılcım + yayın + oyuncu editörü): ara yol, çıkışta yalnız çay ısmarla (geciktirmiyorsa), kış güncellemesinde gardırop; rapor ai_review_evidence/SATIS-ZAMAN-2026-11-25/RAPOR.md; karar kullanıcıda.
TESLIM_HAZIR: CAY-2026-11-25 — Amcaya çay ısmarla (StoreKit 2, 3 kalıcı ürün, menü satırı, oyun sonu önerisi, geri yükleme); Kıvılcım'ın 2 çizimi kabul bekliyor; App Store Connect adımları kullanıcıda: ai_review_evidence/CAY-2026-11-25/APP-STORE-CONNECT.md.
TESLIM_HAZIR: CAY-GORSEL-2026-11-25 — çay/demlik/semaver rozetleri ve çaylı amca teşekkür görseli bağlandı; kanıt ai_review_evidence/CAY-2026-11-25/cay-gorsel-simulator.jpg.
TESLIM_HAZIR: CAY-URUN-2026-11-25 — App Store Connect'te byzantion.cay/demlik/semaver (29,99/79,99/199,99 TL) oluşturuldu, kod kimlikleri güncellendi; satın alma denemesi Ücretli Uygulamalar sözleşmesi + banka/vergi (kullanıcı) bekliyor.
TESLIM_HAZIR: CAY-SOZLESME-2026-11-25 — Ücretli Uygulamalar Sözleşmesi kabul edildi, banka ve vergi formları gönderildi (sözleşme Processing); sandbox denemesi sözleşme Active olunca.
TESLIM_HAZIR: SBP-2026-11-25 — App Store Small Business Program başvurusu gönderildi (Apple e-postayla dönecek; kabulde komisyon %15).
TESLIM_HAZIR: CAY-SANDBOX-2026-11-26 — Amcaya çay ısmarla telefonda sandbox ile doğrulandı (semaver: teşekkür ekranı, menü rozeti, Ismarlandı); kayıt ai_review_evidence/CAY-2026-11-25/APP-STORE-CONNECT.md; geri yükleme denenmedi, incelemeye göndermeden önce İngilizce yerelleştirme + inceleme ekran görüntüsü ve AB DSA beyanı bekliyor.
TESLIM_HAZIR: OYNANIS-2026-11-26 — oynanabilirlik değerlendirmesi (Kıvılcım + 3 editör + tür pazar araştırması), ai_review_evidence/OYNANIS-2026-11-26/RAPOR.md; hangi önerilerin yapılacağı (özellikle puan kuralını değiştiren tam orta serisi) kullanıcı kararı bekliyor.
TESLIM_HAZIR: OYNANIS-PAKET-1 — hataya göre ipucu, "Tam isabet!", oyun sonu kartında sonraki durak çubuğu + bulanık kartpostal, boş yere dokunarak hızlı yeniden başlama; telefona kuruldu (OYNANIS PAKET 1), kanıt AI_REVIEW.md; kullanıcı videosu bekleniyor.
TESLIM_HAZIR: OYNANIS-PAKET-1-EVLAT — oyun sonu ipuçları "evlat" setiyle değişti (6 satır, sırayla), telefona kuruldu (OYNANIS PAKET 1 EVLAT); kanıt AI_REVIEW.md, editör görüşleri ai_review_evidence/IPUCU-METIN-2026-11-26/.
TESLIM_HAZIR: OYNANIS-PAKET-1-IPUCU2 — uzun atışta ipucu çıkmaması düzeltildi, sayaç sıfırlandı, telefona kuruldu (OYNANIS PAKET 1 IPUCU2); sandbox geri yükleme videoda doğrulandı; Kurukafa alt yazısı stili kullanıcı kararı bekliyor.
TESLIM_HAZIR: KURUKAFA-ALT-YAZI — Kurukafa alt satırı koyu hap + krem yazıya çevrildi, telefona kuruldu (OYNANIS PAKET 1 KURUKAFA YAZI); telefonda görülmesi bekleniyor.
TESLIM_HAZIR: VIDEO-1256 — Kurukafa hap yazısı ve uzun atış ipucu düzeltmesi telefonda doğrulandı (AI_REVIEW.md); kısa/patladı ipuçları henüz cihazda görülmedi.
TESLIM_HAZIR: HAREKET-2026-11-26 — amcanın uçuş/iniş hareketleri için 3 editör + Kıvılcım değerlendirmesi, ai_review_evidence/HAREKET-2026-11-26/RAPOR.md; Paket A (çizimsiz) ve Paket B (8-10 yeni PNG, Kıvılcım onayı) kullanıcı kararı bekliyor.
TESLIM_HAZIR: HAREKET-PAKET-A — uçuşta eğilme/esneme/diz pozu, hıza göre iniş çökmesi, kenar sallanması, tepki kuralları; telefona kuruldu (HAREKET PAKET A); kullanıcı videosu bekleniyor.
TESLIM_HAZIR: AMAC-2026-11-26 — kollar (3 yeni uçuş pozu), takılma ölçümü (yeni paketle gelmedi), oyunun amacı (yapboz kartpostal, teyzenin siparişi, Limon'un izi…) raporu ai_review_evidence/AMAC-2026-11-26/RAPOR.md; Kıvılcım çağrıları, Instruments ölçümü ve amaç seçimi kullanıcı kararı bekliyor.
TESLIM_HAZIR: DURAK-OYUN-2026-11-26 — sinematik zıplama pozları (S1–S5, İngilizce Kıvılcım istemleri) + durakta açılan mini oyunlar (Harem Bagaj İstifi vb.) ve harita raporu, ai_review_evidence/DURAK-OYUN-2026-11-26/RAPOR.md; ilk mini oyun seçimi, S2/S4 Kıvılcım çağrıları ve "Can simidi" kuralı kullanıcı kararı bekliyor.
TESLIM_HAZIR: DURAK-OYUN-HAREM — Harem Bagaj İstifi mola oyunu (kodla kutular, ödülsüz), telefona kuruldu (HAREM BAGAJ ISTIFI); kullanıcı denemesi ve görsel/ödül kararı bekliyor.
TESLIM_HAZIR: VIDEO-1412 — gaz kalıntısı, bulmaca görünümü/ortalama, uçuşta açık kol, bulmacasız dal (bulmacasiz-son); telefona kuruldu (HAREM BAGAJ 2 + KOL); bulmaca ödülü kullanıcı kararı bekliyor.
TESLIM_HAZIR: OYUNICI-OLAY-2026-11-26 — bulmaca kapatıldı (telefonda KOL ACIK, BULMACA KAPALI); oyun içi durak olayları raporu (martı baskını vb.) ai_review_evidence/OYUNICI-OLAY-2026-11-26/RAPOR.md; ilk olay seçimi kullanıcı kararı bekliyor.
TESLIM_HAZIR: YARATICI-OLAY-2026-11-26 — çıpasız yaratıcı tur (3 bakış açısı + Kıvılcım ≈38 fikir, eleştirmen puanlaması) ai_review_evidence/YARATICI-OLAY-2026-11-26/RAPOR.md; ilk yapılacak (Kızaran yüz fener) kullanıcı kararı bekliyor.
TESLIM_HAZIR: FENER — Kızaran yüz fener prototipi (sis + şarjla büyüyen ışık, kule 17–22), telefona kuruldu (KIZARAN YUZ FENER); kullanıcı denemesi bekleniyor.
TESLIM_HAZIR: KENAR-DURUSU — kenarda dururken kollar açık + sürekli sallanma, telefona kuruldu (FENER + KENAR DURUSU); uçuş pozları için Kıvılcım onayı bekleniyor.
TESLIM_HAZIR: UCUS-POZ — Kıvılcım "ağır çekim süzülme" pozu önizlemesi (1 çağrı), ai_review_evidence/UCUS-POZ-2026-11-26/; kullanıcı kabulü bekliyor, oyuna bağlanmadı.
TESLIM_HAZIR: UCUS-POZ — süzülme pozu uzun atışların tepesine bağlandı, telefona kuruldu (SUZULME POZU); kullanıcı videosu bekleniyor.
TESLIM_HAZIR: UCUS-AKICI — poz geçişlerinde dönme/esneme darbesi ve süzülürken dalgalanma, telefona kuruldu (SUZULME AKICI); ara kareler için Kıvılcım onayı bekleniyor.
TESLIM_HAZIR: UCUS-ARA-KARE-2026-11-26 — Kıvılcım fırlama + dalış ara kareleri (ai_review_evidence/UCUS-ARA-KARE-2026-11-26/, karsilastirma.jpg); oyuna bağlanmadı, kullanıcı kabulü bekleniyor.
TESLIM_HAZIR: UCUS-ARA-KARE-2026-11-26 — fırlama + dalış oyuna bağlandı (BUILD_TAG FIRLAMA + DALIS; ai_review_evidence/UCUS-ARA-KARE-2026-11-26/sim-firlama-suzulme-dalis.jpg); telefonda kullanıcı denetimi bekleniyor.
TESLIM_HAZIR: GECIS-VIDEO-2026-11-26 — geçiş yumuşatma raporu (ai_review_evidence/GECIS-VIDEO-2026-11-26/RAPOR.md); Paket 1 (çizimsiz) için kullanıcı onayı bekleniyor.
TESLIM_HAZIR: GECIS-PAKET1-2026-11-26 — çizimsiz geçiş yumuşatma telefonda (YUMUSAK GECIS; ai_review_evidence/GECIS-VIDEO-2026-11-26/sim-paket1-inis.jpg); telefon videosu ve Paket 2 (çizim) kararı bekleniyor.
- 2026-11-26 Kullanıcı: "arkadaşlara da TestFlight'tan yükle" — 1.0.0 (5) (CFBundleVersion 5, YUMUSAK GECIS) arşivlendi, yüklendi, "Arkadaşlar" grubuna eklendi; Türkçe test notu, otomatik bildirim açık; durum Testing. Xcode hesabı kullanıcı tarafından yeniden girildi. Sonraki yükleme build 6.
TESLIM_HAZIR: TestFlight 1.0.0 (5) arkadaşlarda — Testing.
TESLIM_HAZIR: GECIS-ARA-2026-11-26 — Kıvılcım 5 ara kare (itiş, açılma, toplanma, uzanma, çökme) önizleme: ai_review_evidence/GECIS-ARA-2026-11-26/sira.jpg; oyuna bağlanmadı, kullanıcı kabulü bekleniyor.
TESLIM_HAZIR: GECIS-ARA-2026-11-26 — 5 ara kare oyunda (ARA KARELER; ai_review_evidence/GECIS-ARA-2026-11-26/sim-ara-kareler.jpg); telefon videosu bekleniyor.
TESLIM_HAZIR: RIG-2026-11-26 — parçalı amca uçuşu telefonda (PARCALI AMCA; ai_review_evidence/RIG-2026-11-26/); telefon videosu bekleniyor.
TESLIM_HAZIR: GERI-DONUS-2026-11-27 — 27.11 telefon videosu ("inanılmaz derecede kötü"): parçalı amca (RIG_ON) ve 5 ara kare (ARA_KARE_ON) kapatıldı, uçuş paket 1 hâline döndü; telefonda "PAKET 1 GERI"; kanıt ai_review_evidence/RIG-VIDEO-2026-11-27/; tek sayfa 6 kare Kıvılcım önizlemesi kullanıcı kabulünü bekliyor.
TESLIM_HAZIR: UCUS-SAYFA-2026-11-27 — Kıvılcım tek sayfa 6 kare (itiş, yükseliş, süzülme, düşüş, uzanma, çömelme) orta/uzun zıplamaya bağlandı (SAYFA_ON); telefonda "TEK SAYFA 6 KARE"; kanıt ai_review_evidence/UCUS-SAYFA-2026-11-27/; telefon videosuyla kullanıcı denetimi bekliyor.
TESLIM_HAZIR: UCUS-SAYFA-VIDEO-2026-11-27 — 09:52 telefon videosu ("bu şekilde daha iyi"): uçuş 6 kareyle akıyor; iniş çömelme karesi hiç görünmüyordu (inişte zıplama gücü sıfırlanıyordu), sonAtis ile düzeltildi; telefonda "TEK SAYFA 6 KARE + COMELME"; kanıt ai_review_evidence/UCUS-SAYFA-VIDEO-2026-11-27/.
TESLIM_HAZIR: INIS-DERINLIK-2026-11-27 — iniş çömelme derinliği son atışa bağlandı (eskiden hep en hafif 0,25); telefonda "TEK SAYFA 6 KARE + DERIN INIS"; telefon videosuyla kullanıcı denetimi bekliyor.
TESLIM_HAZIR: TESTFLIGHT-6-2026-11-27 — TestFlight 1.0.0 (6) "TEK SAYFA 6 KARE + DERIN INIS" Arkadaşlar grubunda Testing (test notu: "Zıplama animasyonu yenilendi: amca havada daha akıcı hareket ediyor ve yere iniyor."); sonraki yükleme build 7.
TESLIM_HAZIR: YUMUSAK-DOGRULMA-2026-11-27 — inişte sayfa çömelmesinden yerdeki çizime devir inisCok 0,25'e çekildi (yarım çömelmeden kademeli doğrulma); telefonda "TEK SAYFA 6 KARE + YUMUSAK DOGRULMA"; TestFlight'ta değil (arkadaşlarda build 6).
TESLIM_HAZIR: TESTFLIGHT-7-2026-11-27 — TestFlight 1.0.0 (7) "TEK SAYFA 6 KARE + YUMUSAK DOGRULMA" Arkadaşlar grubunda Testing (test notu: "İniş yumuşatıldı: amca yere inince derin çömeliyor ve kademeli doğruluyor."); sonraki yükleme build 8.
TESLIM_HAZIR: MERAK-2026-11-27 — "zıplamayı bozmadan merak" raporu (Kıvılcım + oyun, anlatı, teknik, oyuncu editörleri): beşi de "vapur jetonu → başka İstanbul/başka zaman (Kayıp Sefer)" seçti, Yol C (aynı kule dizisi, sahne kaplaması); rapor ai_review_evidence/MERAK-2026-11-27/RAPOR.md; uygulama kararı kullanıcıda.
TESLIM_HAZIR: MERAK-ARDA-ADA-2026-11-27 — Codex editörleri Arda (PASS, dar ilk deneme) ve Ada (HOLD, deneme tarifi düzeltilmeli; 1 numarası "yansımadaki öteki İstanbul") merak raporuna eklendi (bölüm 7, güncellenmiş ilk deneme); karar kullanıcıda.
TESLIM_HAZIR: MERAK2-2026-11-27 — kullanıcı "Kayıp Sefer"i beğenmedi; 7 editör (Kıvılcım, Arda, Ada + oyun, anlatı, teknik, oyuncu) iki turda birlikte çalıştı; 5/7 "MARTI KAPTI!" (simit martısı amcayı dev gemiye/şamandıralara taşır, gerçek ayrı parkur) üzerinde birleşti, Sarnıç herkesin ikinci tercihi; rapor ai_review_evidence/MERAK2-2026-11-27/RAPOR.md; karar kullanıcıda (hareketli yüzey, cezasız düşüş, puan).
TESLIM_HAZIR: MARTI-GRI-KUTU-2026-11-27 — "Martı Kaptı" gri kutu denemesi (kullanıcı "Evet, dene"): 1. kuleden sonra simit → martı amcayı kulelerin üstünden konteyner gemisine taşır → 4 konteyner, 2 sallanan kayık, iskele → kuleler; denizde düşmek cezasız; telefonda "MARTI KAPTI (GRI KUTU)"; görsel yok (düz kutular + mevcut martı); kullanıcı telefonda denemeli. TestFlight'ta değil.
TESLIM_HAZIR: MARTI-v2-2026-11-27 — 13:17 videosu ("olmamış sanki, alması zor, bir kere aldım martı kapmadı"): üç hata düzeltildi (bölüm durak kulesine denk gelince simit sessizce reddediliyordu; kule yuvası çakışması konteynerleri görünmez yapıyordu; düşen amca gemi gövdesinin önünden geçiyordu), simit büyütüldü ve yayın üstüne alındı; telefonda "MARTI KAPTI v2"; genel his kullanıcıyla konuşulacak.
TESLIM_HAZIR: KAPALICARSI-2026-11-27 — Kıvılcım Kapalıçarşı çatıları arka planı (1 çağrı, 941×1672, ai_review_evidence/KAPALICARSI-2026-11-27/); oyuna bağlanmadı, kullanıcı kabulü bekliyor. Codex eklenti kurulumu (game-studio, expo, superpowers, build-ios-apps) onay bekliyor.
TESLIM_HAZIR: KAPALICARSI-KATMAN-2026-11-27 — Kıvılcım 3 çağrı ("Evet, 3'ünü çizdir"): kc-uzak.png (Haliç + Galata, 2172×724), kc-serit.png (tonoz → bedesten kubbeleri → han, şeffaf, 2172×724), kc-parcalar.png (6 basılacak parça, şeffaf); ai_review_evidence/KAPALICARSI-2026-11-27/; oyuna bağlanmadı, kullanıcı kabulü bekliyor.
TESLIM_HAZIR: KAPALICARSI-BOLUM-2026-11-27 — Kapalıçarşı bölümü oyuna bağlandı (kullanıcı "Evet, bağla"): 1. kuleden sonra çarşı anahtarı → beyaz parlama → amca Kapalıçarşı çatılarında (10 yüzey: tonoz → geçit/ışıklık → kurşun kubbe/baca → han parapeti), uzak katman + güzergâh şeridi ilerlemeye göre kayar (tekrarsız), bölüm sonrası ilk kulede parlamayla sahile dönüş, bölümde düşmek cezasız; telefonda "KAPALICARSI"; TestFlight'ta değil.
TESLIM_HAZIR: KAPALICARSI-KAPAT-2026-11-27 — 22:04 videosu ("bu fikri de beğenmedim") → "Evet, kapat": MARTI_ON false (martı ve Kapalıçarşı bölümleri kapalı, kod ve görseller depoda duruyor); telefonda yine "TEK SAYFA 6 KARE + YUMUSAK DOGRULMA" (TestFlight build 7 ile aynı oyun). Sonraki fikirler önce Kıvılcım çizgi roman şeridiyle gösterilecek.
TESLIM_HAZIR: SERIT-2026-11-28 — üç fikir şeridi (Sıcak Simit, Veresiye Defteri, Peşimdeki Kedi) ai_review_evidence/SERIT-2026-11-28/; kullanıcının fikir seçimi bekleniyor.
TESLIM_HAZIR: SERIT-ANKET-2026-11-28 — 7 editör anketi: Peşimdeki Kedi 17, Veresiye Defteri 15, Sıcak Simit 10 (ai_review_evidence/SERIT-2026-11-28/ANKET-SONUC.md); kullanıcının seçimi bekleniyor.
TESLIM_HAZIR: KEDI-REHBER-2026-11-28 — Peşimdeki Kedi gri kutu (src/game/rehber.ts, ai_review_evidence/KEDI-REHBER-2026-11-28/); telefona yüklendi, kullanıcının oynayıp değerlendirmesi bekleniyor.
TESLIM_HAZIR: KEDI-POZ-2026-11-28 — tekir kedi 6 poz sayfası (ai_review_evidence/KEDI-REHBER-2026-11-28/kedi-pozlar-seffaf.png); oyuna bağlanmadı, kullanıcı kabulü bekleniyor.
TESLIM_HAZIR: KEDI-POZ-BAG-2026-11-28 — kedi 5 pozla hareket ediyor (telefonda, BUILD_TAG PESIMDEKI KEDI 5 POZ); pencere finali çiziliyor.
TESLIM_HAZIR: KEDI-PENCERE-2026-11-28 — final ışıklı pencere görseli (ai_review_evidence/KEDI-REHBER-2026-11-28/kedi-pencere.png); oyuna bağlanmadı, kullanıcı kabulü bekleniyor.
TESLIM_HAZIR: KEDI-PENCERE-BAG-2026-11-28 — Peşimdeki Kedi finali çizilmiş ışıklı cumbayla (telefonda, BUILD_TAG PESIMDEKI KEDI + PENCERE); kullanıcının oynayıp değerlendirmesi bekleniyor.
TESLIM_HAZIR: KEDI-V2-2026-11-28 — kedi oyun üslubunda 8 pozla, 1,3 kat büyük, finalde 'Tekir'in penceresi' kartpostalı (telefonda, BUILD_TAG KEDI v2); kullanıcının oynayıp değerlendirmesi bekleniyor.
TESLIM_HAZIR: KEDI-FIKIR-2026-11-28 — video 15-43 denetimi + 6 editörle kedi hikâyesi turu, öneri "Tuttum!" (peşinden gelen kedi, koşuda 1 kurtarış, uyuyan kedi = hak yok, hakkı öne geçen kediyi izleyerek geri kazanma); ai_review_evidence/KEDI-FIKIR-2026-11-28/RAPOR.md; kullanıcı kararı bekleniyor (şerit + poz çizimi onayı).
TESLIM_HAZIR: KEDI-TUTTUM-v1 — "Tuttum!" kedisi oyunda (peşinden gelir, koşuda 1 kurtarış, uyur, 5 iniş sonra öne geçer, onun kulesine inince hak geri), 8 yeni poz, oran düzeltildi; BUILD_TAG "KEDI TUTTUM v1"; ai_review_evidence/KEDI-FIKIR-2026-11-28/RAPOR.md; kullanıcının telefonda denemesi bekleniyor.
TESLIM_HAZIR: KEDI-TUTTUM-v2 — kurtarış artık amcanın gerisindeki ekrandaki en yakın kuleye (uzun ıskada da); simülatörde kısa+uzun ıska doğrulandı; BUILD_TAG "KEDI TUTTUM v2"; ai_review_evidence/KEDI-FIKIR-2026-11-28/RAPOR.md; kullanıcının telefonda denemesi bekleniyor.
TESLIM_HAZIR: KEDI-HARAC-2026-11-28 — "Mama ve Haraç" 6 editör turu, öneri paketi "Mama Payı" (havadaki/çatıdaki mama, kule kedisine otomatik pay, ödemezsen yalnız bonus kesilir, çözülemez kedi, çete, kedi defteri); ai_review_evidence/KEDI-HARAC-2026-11-28/RAPOR.md; kullanıcı kararı bekleniyor (ceza sertliği, şerit onayı).
TESLIM_HAZIR: HEDEF-TUR-2026-11-28 — becerilerle 6 editör turu (24 kavram); öne çıkanlar Vapura yetiş, Kim yaptı?, Kartpostalı damgalat; ai_review_evidence/HEDEF-TUR-2026-11-28/RAPOR.md; kullanıcı seçimi bekleniyor; açık: Arda agent-device onay engeli.
TESLIM_HAZIR: YARATICI-BRIEF-v2 — 6 editör cevabı ve öneri ai_review_evidence/YARATICI-BRIEF-2026-11-28/RAPOR.md; kullanıcı hangi fikrin denemeye alınacağını seçecek.
TESLIM_HAZIR: YARATICI-BRIEF-v3 — kedi oyunu değiştirir, 6 editörden 12 fikir ve öneri ai_review_evidence/YARATICI-BRIEF-v3-2026-11-29/RAPOR.md; kullanıcı denemeye alınacak fikri seçecek.
TESLIM_HAZIR: YARATICI-BRIEF-v4 — yöntem teşhisi ve 150 fikirden 15'lik kısa liste ai_review_evidence/YARATICI-BRIEF-v4-2026-11-29/RAPOR.md; kullanıcı beğendiklerini seçecek.
TESLIM_HAZIR: TEKRAR-OYNAMA — 6 editörün araştırması: kedi hangi koşulda tekrar oynatır, 8 koşul + öldürenler + deneme paketi ai_review_evidence/TEKRAR-OYNAMA-2026-11-29/RAPOR.md; kullanıcı deneme paketini onaylayacak.
TESLIM_HAZIR: AMAC-GELIR — 6 editörün amaç + gelir planı (Jeton, Mahalle Bakkalı, kedi evlat edinme, Jeton kesesi) ai_review_evidence/AMAC-GELIR-2026-11-29/RAPOR.md; kullanıcı para adı, ilk sürüm kapsamı ve reklam kararını verecek.
TESLIM_HAZIR: EKONOMI-BECERI — jeton/seviye/sıralama için beceri araştırması frontend/ai_review_evidence/EKONOMI-BECERI-2026-11-29/ARASTIRMA.md; kullanıcı kurulacak beceriyi onaylayacak.
TESLIM_HAZIR: EKONOMI-BECERI-KURULUM — gd-economy-balance + gd-pacing-progression frontend/.claude/skills içine kuruldu (MIT, 806dcf8), sim ve curve test edildi; Jeton fiyat/seviye kilidi konuşması kullanıcıyı bekliyor.
TESLIM_HAZIR: GERCEK-ZAMANLI-ARASTIRMA — Game Center canlı yarış araştırması ai_review_evidence/GERCEK-ZAMANLI-2026-11-29/ARASTIRMA.md; mevcut byzantion-gamecenter modülüne GKMatch eklenecek; otomatik eşleşme ve 'Kedi kimin?' denemesi kullanıcı kararını bekliyor.

## KARAR — Canlı yarış kuralları (2026-11-29)
- Altyapı: Game Center gerçek zamanlı maç (GKMatch), kendi `modules/byzantion-gamecenter` modülüne eklenecek; kendi sunucu yok. Araştırma: ai_review_evidence/GERCEK-ZAMANLI-2026-11-29/ARASTIRMA.md.
- Eşleşme: arkadaşa Game Center daveti VEYA rastgele otomatik eşleşme (kullanıcı onayladı). 20–30 sn'de rakip bulunamazsa online oyun iptal olur, oyuncu tek kişilik oyuna döner; hayalet yarış YOK (kullanıcı kararı 2026-11-29).
- Düşme kuralı: "Düşen, ikinizden geride olanın bir kule gerisinden başlar." Öndeki düşerse arkadakinin bir gerisine iner; arkadaki düşerse kendi kulesinin bir gerisine iner.
- Bitiş: 25. kuleye ilk varan kazanır.
- Bekleyen: "Kedi kimin?" (kedili kuleye ilk inen kediyi alır, düşenin kedisi rakibe geçer, sonda kedi kimdeyse Jeton bonusu) — tarayıcı denemesi kullanıcı kararını bekliyor; Jeton bonusu puan kuralı onayı ister.
- Değişmeyen: zıplama fiziği, kamera, çatı silüeti, çarpışma, kule üretimi.
TESLIM_HAZIR: KEDI-KIMIN-DENEME — tarayıcı his denemesi ai_review_evidence/KEDI-KIMIN-DENEME-2026-11-29/index.html (canlı yarış kuralları + kedi el değiştirme, bot rakip; gerçek fizik değil); kullanıcı oynayıp karar verecek.
TESLIM_HAZIR: CANLI-YARIS-1 — canlı yarış kuralları + 'Kedi kimin?' + yalnız geliştirmede test rakibi (src/game/canli.ts, app/index.tsx; kanıt ai_review_evidence/CANLI-YARIS-2026-11-29/, test 26/26); simülatörde doğrulandı, telefonda denenmedi; 2. aşama Game Center eşleşmesi ikinci cihaz bekliyor.
TESLIM_HAZIR: TESTFLIGHT-8-2026-11-29 — TestFlight 1.0.0 (8) "CANLI YARIS v1 (TEST RAKIBI)" yüklendi (CANLI_ON yayın paketinde açık; Ekip iç grubu); Arkadaşlar grubuna eklenmedi. Sonraki yükleme build 9 (Game Center canlı yarış, iki telefon).
TESLIM_HAZIR: CANLI-YARIS-2 — Game Center GKMatch ile canlı yarış (lobi: davet/rastgele 30 sn, tek hakem, kopma 5 sn, arka planda kesilir; src/game/canli-ag.ts, modules/byzantion-gamecenter, app/index.tsx; kanıt ai_review_evidence/CANLI-YARIS-2-2026-11-29/RAPOR.md, test 26/26 + 61/61, Release cihaz derlemesi başarılı); iki gerçek iPhone ile denenmedi, yeni TestFlight derlemesi + iki telefon denemesi kullanıcıda.
TESLIM_HAZIR: TESTFLIGHT-9-2026-11-29 — TestFlight 1.0.0 (9) "CANLI YARIS v2 (GAME CENTER)" yüklendi (Ekip iç grubu; main.jsbundle etiketi doğrulandı); iki telefonda denenmedi; ikinci telefon için Arkadaşlar grubuna ekleme kullanıcı kararı bekliyor. Sonraki yükleme build 10.
- 2026-11-29 Kullanıcı: "built 9 nasıl yüklenecekse o yüklensin" (eşinin telefonu Arkadaşlar bağlantısıyla build 7 kurmuş) — 1.0.0 (9) "Arkadaşlar" grubuna eklendi, Türkçe test notu (canlı yarış), otomatik bildirim açık; durum Testing.
- 2026-11-29 KARAR (kullanıcı): "düşen amcaya kedi bir hak tanıyor o özelliği kapatalım. amca düşmüşse oyun biter." → KEDI_TUTTUM_ON false (src/game/rehber.ts); kedi peşinden gelmeye devam eder, düşeni tutmaz.
- 2026-11-29 KARAR (kullanıcı): "canlı oyun aktifleşirse meydan okumayı da kaldıracağız." → Canlı yarış iki telefonda sorunsuz çalıştığı doğrulanınca menüdeki "Meydan oku · 2 dakika" kaldırılacak (henüz kaldırılmadı).
TESLIM_HAZIR: UCUS-SAYFA-YAGMUR-2026-11-29 — yağmurda Amca uçuşta 6 sayfa karesiyle yağmurluk+kasketli (Kıvılcım 1 çağrı, kullanıcı kabul 'Evet, bağla'); kanıt ai_review_evidence/UCUS-SAYFA-YAGMUR-2026-11-29/ (sim-yagmur-ziplama.jpg); telefonda denenmedi; kış/pijama/şapka sonraki iş.
TESLIM_HAZIR: TESTFLIGHT-10-2026-11-29 — TestFlight 1.0.0 (10) yüklendi (Ekip): canlı yarış oyun sonu çökmesi düzeltmesi (GKMatch reinvite kapalı), kedi kurtarışı kapalı, yağmurda 6 uçuş karesi yağmurluklu. Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor. Sonraki yükleme build 11.
- 2026-11-29 Kullanıcı: "Evet, ekle" — 1.0.0 (10) "Arkadaşlar" grubuna eklendi, Türkçe test notu (çökme düzeltmesi, kedi kurtarışı kapalı, yağmurluklu uçuş), otomatik bildirim açık; durum Testing.
- 2026-11-29 Kullanıcı (19:21 videosu, dosya silindi): "amcanın atlayışı odun gibi dümdüz atlama efekti yok. sonrasında kasılmalar var. bu online oyun için kediye ihtiyaç yok gibi". Yapılan: CANLI_KEDI_ON false (canlı yarışta kedi, balık tabelası, şerit kedisi, kedi bildirimleri ve sonuç satırı gizli); rakip Amca uçuşta tek sayfanın 6 karesiyle çiziliyor (itiş → yükseliş → süzülme → düşüş → uzanma, inişte çömelme; eskiden tek sabit poz). Simülatörde test rakibiyle doğrulandı (ai_review_evidence/CANLI-VIDEO2-2026-11-29/sim-rakip.jpg). Kasılmanın sebebi video olmadan bulunamadı; video yeniden bekleniyor.
- 2026-11-29 19:21 videosu denetimi (9 dk, build 9/10, rakip Uranüslü Sadık İşgalci): kasılma = her düşüşte ekran ~0,3–0,6 sn donuk kalıp harita birden yeniden kuruluyordu (freezedetect: 90 donma, en uzun 0,62 sn; donma-*.jpg). Düzeltme: canlı yarışta düşüşte kısa karartma (0,2 sn sonra 0,18 sn kararır), yeniden kurulum karanlıkta, 0,26 sn'de açılır; yeniden başlama 700 → 420 ms. Canlı yarışta büyük skor sayısı gizli (her düşüşte 0'a dönüyordu; şerit zaten gösteriyor). Simülatörde doğrulandı (sim-perde.jpg/mp4). Açık: yarış 9 dk sürdü, düşen çok geriye dönüyor (23 → 11); kurukafa, karanlık, durak tabelası yarışta açık; yarış "Rakip ayrıldı" ile bitti.
TESLIM_HAZIR: TESTFLIGHT-11-2026-11-29 — TestFlight 1.0.0 (11) yüklendi (Ekip): canlı yarışta kedi kapalı, rakip Amca 6 kareyle zıplıyor, düşüşte donma yerine kısa karartma, skor gizli. Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor; yarış uzunluğu ve yarışta kurukafa/durak kararları bekleniyor. Sonraki yükleme build 12.
- 2026-11-29 Kullanıcı: "Evet, ekle" — 1.0.0 (11) "Arkadaşlar" grubuna eklendi, Türkçe test notu (kedi kaldırıldı, rakip zıplama kareleri, düşüşte donma yok), otomatik bildirim açık; durum Testing.
- 2026-11-29 Kullanıcı: "hedefi değiştirmeyelim oyun kolay olmasın" — KARAR: canlı yarışta hedef 25 kule ve düşünce geri dönme kuralı aynen kalır; yarış uzunluğu sorunu kapandı, kural değişikliği yok.
- 2026-11-29 Kullanıcı: "kurukafa ve karanlık canlı yarışta kalsın" — KARAR: canlı yarışta kurukafa (DAR kuleler) ve karanlık açık kalır; kod değişikliği yok. Durak yazısı ve +4 yazısı için karar bekleniyor.
- 2026-11-29 Kullanıcı: "Kalsın" — KARAR: canlı yarışta Harem durak yazısı ve +4 yazısı açık kalır; kod değişikliği yok. Canlı yarış kural soruları kapandı; sıradaki adım build 11'in iki telefonda denenmesi.
- 2026-11-30 Kullanıcı: "online için şu an yanımda değil eşim biz tek kişilik oyundan devam edelim" → Kapalıçarşı seçildi; düzeltme: Kapalıçarşı bölümü 27 Kasım'da reddedilmişti, kullanıcı "Normal kulelerin arkasında" dedi (ayrı bölüm yok, yalnız manzara).
TESLIM_HAZIR: KC-ARKA-2026-11-30 — KC_ARKA_ON (app/index.tsx): Boğaz manzarası yerine Kapalıçarşı katmanları (uzak Haliç + çatı şeridi, kabul edilmiş 27 Kasım görselleri) normal kulelerin arkasında, ayna döşemeli sonsuz kayma (şerit 0,45, uzak 0,16 oran); kule/zıplama/kamera aynı; hava örtüsü (yağmur vb.) üstte kalır, hava çeşitlemeleri bu manzarada yok; simülatörde görüldü (ai_review_evidence/KC-ARKA-2026-11-30/), telefonda denenmedi, BUILD_TAG "KAPALICARSI ARKA PLAN v1"; kullanıcı kabulü bekleniyor.
- 2026-11-30 Kullanıcı (17:00 videosu): "zıplama efektleri sadece bir hava durumunda geçerli ... amca hareket etsin kazık gibi zıplamasın; hangi hava durumlarında doğru hangilerinde hatalı tek tek bulup düzelt". Denetim (ai_review_evidence/HAVA-KARE-2026-11-30/): uçuş kareleri yalnız kıyafetsiz amcada çiziliyordu; bugün İstanbul 7° → mevsim "kış" → bere+atkı → yağmur, sis, lodos, poyraz, bulutlu, kar ve açık-kış hepsinde kazık zıplama; yalnız ilkbahar/yaz/sonbahar denemelerinde doğru. Gerçek hayatta Aralık–Şubat ve ≤7° günlerin tamamı etkileniyor. Hava dışı aynı sorun: gece durağı pijaması, gaz sonrası çamur, özel gün şapkası.
- Düzeltme 1 (kod): yağmur kış/kar kıyafetine baskın (düşüş karelerindeki gibi) → soğuk yağmurlu günde yağmurluklu 6 uçuş karesi; simülatörde gerçek hava yağmur 7° ile görüldü (sim-yagmur-soguk.jpg). Kalan: yağmursuz kış (bere+atkı) için 6 uçuş karesi çizilmeli (Kıvılcım onayı gerekir).
- 2026-11-30 Kullanıcı: Kıvılcım'a "Kış: bere + atkı (6 kare)" ve "Gece pijaması (6 kare)" onayı → 2 çağrı (codex exec, ChatGPT uygulaması içindeki codex-cli; ilk deneme komut bulunamadığı için çalışmadı, çağrı harcanmadı). Çıktılar ai_review_evidence/UCUS-SAYFA-KIS-2026-11-30/ ve UCUS-SAYFA-PIJAMA-2026-11-30/ (karsilastir.jpg, hiza-kontrol.jpg); kareler scripts/ucus-sayfa-kiyafet-kes.py ile hizalandı, assets/characters/{kis,pijama}/ altında. Kod src/game/ucus-kiyafet.ts + ChargePoses: baskınlık pijama > yağmur > kış; KIS_SAYFA_ON / PIJAMA_SAYFA_ON false (kabul bekliyor). Simülatörde geçici açıkken görüldü: soğuk sisli havada bereli/atkılı, pijamada gece külahlı/terlikli hareketli zıplama (HAVA-KARE-2026-11-30/uc-kiyafet.jpg).
TESLIM_HAZIR: HAVA-KARE-2026-11-30 — soğuk yağmurda yağmurluk kareleri açık (6c84e21); kış ve pijama 6'şar uçuş karesi çizildi, hizalandı, kodu hazır ama kapalı; kullanıcı kabulü bekleniyor. Hâlâ kazık kalan hava dışı durumlar: gaz sonrası çamur lekesi, özel gün şapkaları.
- 2026-11-30 Kullanıcı: "Evet, bağla" — KIS_SAYFA_ON ve PIJAMA_SAYFA_ON true: soğuk havalarda bere+atkılı, pijamada gece külahı+terlikli 6 uçuş karesi oyunda.
TESLIM_HAZIR: HAVA-KARE-BAGLA-2026-11-30 — kış ve pijama uçuş kareleri bağlandı (src/game/ucus-kiyafet.ts); simülatörde görüldü (HAVA-KARE-2026-11-30/uc-kiyafet.jpg), telefonda denenmedi; çamur lekesi ve özel gün şapkasında hâlâ uçuş karesi yok.
- 2026-11-30 Kullanıcı: "Evet, build 12".
TESLIM_HAZIR: TESTFLIGHT-12-2026-11-30 — TestFlight 1.0.0 (12) yüklendi (Ekip iç grubu; main.jsbundle "KAPALICARSI ARKA PLAN v1" ve kış sayfa kareleri doğrulandı): Kapalıçarşı manzarası kulelerin arkasında, soğuk yağmurda yağmurluk, soğukta bere+atkı, pijamada gece külahı uçuş kareleri. Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor. Sonraki yükleme build 13.
- 2026-11-30 Kullanıcı: "Evet, ekle" — 1.0.0 (12) "Arkadaşlar" grubuna eklendi (Apple işlemesi ~10 dk bekletti), Türkçe test notu (Kapalıçarşı manzarası; soğukta bere+atkı, yağmurda yağmurluk, gece pijamasıyla hareketli zıplama), otomatik bildirim açık; durum Testing.
- 2026-11-30 Kullanıcı: "çamur ve özel gün şapkasını da düzelt" — yeni görsel yok: özel gün şapkaları (yılbaşı, cadılar, paskalya, bahar, 23 Nisan, sevgililer gözlüğü) scripts/ucus-bas-konum.py ile her uçuş karesinde başa yerleştirildi (şablon eşleme; sapka-yerlesim.jpg), çamur lekeleri scripts/ucus-camur-konum.py ile eşofmana taşındı (camur-yerlesim.jpg); src/game/ucus-kiyafet.ts SAPKA_SAYFA/CAMUR_SAYFA, ChargePoses bindirme. Özel gün şapkası bereyi örttüğünde kışta eşofmanlı kare + şapka (uçuşta atkı görünmez). Simülatörde yağmur + yılbaşı şapkası + çamur ile hareketli zıplama görüldü (sim-sapka-camur.jpg, sim-camur-yakin.jpg). Bilinen küçük kusur: yağmur + özel gün şapkasında uçuşta kasket siperliği şapkanın altından görünebilir.
TESLIM_HAZIR: HAVA-KARE-CAMUR-SAPKA-2026-11-30 — çamur ve özel gün şapkasında da uçuş kareleri açık; artık hiçbir kıyafette kazık zıplama yok (şemsiye özelliği kapalı); simülatörde görüldü, telefonda denenmedi, TestFlight'ta değil.
- 2026-11-30 Kullanıcı: "Evet, build 13".
TESLIM_HAZIR: TESTFLIGHT-13-2026-11-30 — TestFlight 1.0.0 (13) yüklendi (Ekip iç grubu; main.jsbundle "KAPALICARSI ARKA PLAN v1" ve özel gün şapka kutuları doğrulandı): build 12 + çamur ve özel gün şapkasında hareketli uçuş kareleri. Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor. Sonraki yükleme build 14.
- 2026-11-30 Kullanıcı: "Evet, ekle" — 1.0.0 (13) "Arkadaşlar" grubuna eklendi (ilk gönderme tutmadı, ikinci denemede oldu), Türkçe test notu (çamurlu ve özel gün şapkalı hareketli zıplama; Kapalıçarşı, kış, yağmur, pijama), otomatik bildirim açık; durum Testing.
- 2026-12-01 Kullanıcı: "Meydan oku bölümünü kaldır" — MEYDAN_ON false (src/game/meydan.ts): menüden "Meydan oku · 2 dakika" ve "Kod gir", oyun sonu kartından "Meydan oku", gelen meydan okuma bildirimleri kalktı; kod depoda duruyor. Simülatörde menü ve oyun sonu kartı görüldü. Canlı yarış iki telefonda düzeltmelerden sonra henüz denenmedi.
TESLIM_HAZIR: MEYDAN-KALDIR-2026-12-01 — Meydan oku kapalı; telefonda denenmedi, TestFlight'ta değil (sonraki yükleme build 14).
- 2026-12-01 Kullanıcı: "Evet, build 14". Ayrıca yeni bir kişi Arkadaşlar genel bağlantısıyla (https://testflight.apple.com/join/rTMbjKcS) eklendi; kullanıcıya göre grupta ~8 kişi (bağlantı sınırı 10, App Store Connect oturumu kapalı olduğu için doğrulanmadı).
TESLIM_HAZIR: TESTFLIGHT-14-2026-12-01 — TestFlight 1.0.0 (14) yüklendi (Ekip iç grubu; main.jsbundle "KAPALICARSI ARKA PLAN v1" var, "Meydan oku · 2 dakika" yok): build 13 + Meydan oku/Kod gir kaldırıldı. Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor. Sonraki yükleme build 15.

## SKOR-TABLO — Arkadaşlarla skor (2026-12-01)
- İstek: "arkadaşlar aralarında oynadığı oyunların skorboard u olsun kim kaç kere oyun kazanmış yazsın".
- Yapılan: Canlı yarış sonuçları telefonda, rakibin Game Center kimliğine göre tutulur (`src/game/skor.ts`, anahtar `byzantion.canliSkor.v1`, en çok 50 rakip). Canlı yarış penceresinde "Arkadaşlarla skor" tablosu (Rakip / Sen / O, son oynanan üstte, 6 satır); yarış sonu kartında "Aranızda: Sen X – Y Ad".
- Sayılmayanlar: "Rakip ayrıldı" ile yarım kalan yarış; test rakibi yalnız geliştirme paketinde sayılır (TestFlight'ta yok).
- Sınır: Tablo her telefonda ayrı tutulur (sunucu yok); iki telefon aynı yarışları gördüğü için sayılar aynası olur. Uygulama silinirse sıfırlanır.
- Kanıt: `ai_review_evidence/SKOR-TABLO-2026-12-01/` (sonuc-karti.jpg: otomatik pilotla kazanılan test yarışı "Sen 1 – 0"; lobi-skor.jpg: uygulama yeniden açıldıktan sonra kayıt duruyor, Ayşe/Mert satırları simülatöre elle yazılmış örnek veri). Simülatör, gerçek iki telefonla denenmedi.
TESLIM_HAZIR: SKOR-TABLO — canlı yarış arkadaş skor tablosu (src/game/skor.ts, app/index.tsx, ai_review_evidence/SKOR-TABLO-2026-12-01/); iki telefonda deneme ve TestFlight build 15 kullanıcı kararına bağlı.

## TESTFLIGHT-15 (2026-12-01)
- Kullanıcı: "Evet, build 15". İçerik: build 14 + arkadaşlarla skor tablosu (SKOR-TABLO).
- Arşiv byzantion-15, yükleme başarılı ("Uploaded frontend"). Paket doğrulaması: main.jsbundle içinde "canliSkor" ve "KAPALICARSI ARKA PLAN v1" var. dSYM uyarıları (SDWebImage, hermesvm) yüklemeyi engellemedi.
- Arkadaşlar grubuna eklenmedi (ayrı onay gerekir); Ekip grubuna Apple işlemesinden sonra düşer.
TESLIM_HAZIR: TESTFLIGHT-15 — build 15 App Store Connect'e yüklendi (skor tablosu dahil); Arkadaşlar grubuna ekleme kullanıcı kararına bağlı.
- 2026-12-01 kullanıcı: "Evet, ekle" → build 15 Arkadaşlar grubuna eklendi (not: "Meydan oku kaldırıldı; iki kişi için Canlı yarış kullanılıyor. Canlı yarışta arkadaşlarla skor tablosu eklendi: kim kaç kez kazandı."). Grup sayfası: Builds (12), 1.0.0 (15) Testing. Build 14 gruba eklenmedi.
TESLIM_HAZIR: TESTFLIGHT-15-ARKADASLAR — build 15 Arkadaşlar grubunda (Testing); iki telefonda skor tablosu denemesi kullanıcıda.
TESLIM_HAZIR: FIKIR-AMAC-2026-12-02 — amaç veren 3 öneri (kusursuz seri, dükkân kuleleri, vapura atla) ve kaynaklar ai_review_evidence/FIKIR-AMAC-2026-12-02/RAPOR.md; kullanıcı seçimi bekleniyor.

## DUKKAN — Dükkân kulesi, gri kutu (2026-12-02)
- İstek: "dükkan kulesi fikri fena değil ama puan kazanma olmasın sadece animasyon olarak oyuna renk katabilir hatta dükkan kuleleri biraz daha geniş teras gibi olsun".
- Yapılan: `src/game/dukkan.ts` (DUKKAN_ON) + `app/index.tsx`. Tek kişilik koşuda 6–14 kulede bir kule çaycı, simitçi ya da berber terası olur: genişlik 190–210 (en geniş normal kule 96), sağ ucunda tenteli tezgâh ve sahibi. Amca terasta 1,2 sn durursa sahip öne eğilir, balon çıkar ("Taze demlendi, buyur!" vb.), ikram amcanın eline uçar. Puan, can, fizik, kamera, kule üreticisi değişmedi; kule üretildikten sonra sağa doğru genişletiliyor. Durak kuleleri, ilk 6 kule, canlı yarış ve hayalet yarış dükkânsız.
- Çizimler yer tutucu (düz kutular ve emoji); yeni görsel üretilmedi, Kıvılcım çağrısı yapılmadı.
- Kanıt: `ai_review_evidence/DUKKAN-2026-12-02/` (sim-dukkan-kisa.mp4, sim-cay/simit/berber.jpg; kayıt için geçici DUKKAN_TEST + REHBER_OTO açıldı, ikisi de yine false). `sim_dukkan_erisim.cjs` (gerçek oyun koduyla ulaşılabilirlik araması, 8 tohum, 82 dükkân): dükkândan kalkışta sonraki kuleye inen şarj adımı en az 17/200 (normal kulede 18), dükkâna inişte en az 35; ulaşılamayan kule 0.
- Sınır: yalnız simülatörde görüldü; telefonda ve TestFlight'ta değil. Tezgâh terasın sağ ucunda iniş yüzeyinin üstünde durur (amca önünde çizilir).
TESLIM_HAZIR: DUKKAN-2026-12-02 — dükkân terası gri kutu (çaycı, simitçi, berber; puan yok) simülatörde; ai_review_evidence/DUKKAN-2026-12-02/; kullanıcı değerlendirmesi ve çizim/telefon kararı bekleniyor.
- 2026-12-02 Kullanıcı: "Evet, build 16". 1.0.0 (16) arşivlendi ve App Store Connect'e yüklendi (Ekip iç grubu). İlk deneme "Scanning for @ExpoModule classes didn't complete" ile düştü (iCloud node_modules dosyalarını buluta almıştı); dosyalar indirilince ikinci deneme geçti. Paket doğrulaması (arşivdeki main.jsbundle): "dukkan-soz" 1, "Taze demlendi" 1, "canliSkor" 1, "Meydan oku · 2 dakika" 0, CFBundleVersion 16.
TESLIM_HAZIR: TESTFLIGHT-16-2026-12-02 — TestFlight 1.0.0 (16) yüklendi: build 15 + dükkân terası (çaycı, simitçi, berber; yer tutucu çizim, puan yok). Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor. Sonraki yükleme build 17.
- 2026-12-02 Kullanıcı: "Evet, taşı" (GitHub Desktop "bad object refs/remotes/origin/HEAD 2" hatası). Depo iCloud dışına alındı: gerçek konum `~/Projeler/Carsamba`; eski yol `~/Documents/GitHub/Carsamba` artık oraya giden bir bağlantı (GitHub Desktop, Xcode, diğer oturumlar aynı yolla çalışır). Eski klasör silinmedi: `~/Documents/GitHub/Carsamba-icloud-eski-2026-12-02` (yedek; içinde `_arsiv/` ve eski `.claude/worktrees/revizyon-029` da duruyor). Kopyaya alınmayanlar: `_arsiv/`, `.claude/worktrees/`, `frontend/.metro-cache/`, iCloud'un `.git/index N` kopyaları. Doğrulama: yeni kopyada `git status` temiz, `git fsck --connectivity-only` hatasız, `git fetch` çalışıyor, buluta alınmış dosya 0.
TESLIM_HAZIR: DEPO-TASIMA-2026-12-02 — depo ~/Projeler/Carsamba'da, eski yol bağlantı; eski iCloud klasörünün silinmesi kullanıcı kararı bekliyor.
- 2026-12-02 Kullanıcı (12:39 videosu, build 16): "terası hiç göremedim, o kadar uzakta olmasına gerek yok". Denetim: 2,5 dk, 9 koşu, en uzağı ~15. kule (Harem), kullanıcı çoğu zıplamada 2–3 kule birden aşıyor; hiçbir karede teras yok. Sebep: eski kural (10 kulede bir, ilk 6 kule ve durak çevresi hariç) ilk dükkânı çoğu koşuda 23. kuleden sonraya atıyordu; kanıt videosu DUKKAN_TEST ile 2/5/8. kulelere zorlanmıştı, gerçek yerleşimi göstermiyordu. Düzeltme (`dukkanTuru`): ilk teras 3. ya da 4. kulede, sonra her 4–6 kulede bir; DUKKAN_TEST artık yerleşimi değiştirmez (yalnız otomatik pilot). Kanıt: sim-v2-erken-teras.mp4, sim-v2-3-kule.jpg (gerçek yerleşim); sim_dukkan_erisim.cjs (8 tohum, 200 dükkân): ulaşılamayan kule 0, dükkândan kalkışta en dar pencere 12/200 (normal kulede 18), ortalama 27,9 (normal 31), dükkâna iniş en az 42.
TESLIM_HAZIR: DUKKAN-ERKEN-2026-12-02 — dükkân terası 3./4. kuleden başlıyor, 4–6 kulede bir; simülatörde görüldü, TestFlight'ta değil (build 16'da eski seyrek kural var; sonraki yükleme build 17). Build 16 Arkadaşlar grubuna eklenmedi.

## TESTFLIGHT-17 — 2026-12-02

- Build 1.0.0 (17) arşivlendi ve TestFlight'a yüklendi (12:57). İçerik: dükkân terasları erken ve sık (ilk teras 3./4. kulede, sonra 4–6 kulede bir); commit 1b72be8.
- Arşiv paketi doğrulandı: `strings` ile "dukkan-soz" 1, "canliSkor" 1. DUKKAN_TEST, REHBER_OTO, CANLI_OTO false.
- Kullanıcı onayıyla ("Evet, ekle") Arkadaşlar grubuna eklendi; grup sayfasında 1.0.0 (17) durumu "Testing", Builds (13). Build 16 gruba eklenmedi.
- Test notu: "Yeni: çatılarda dükkân terasları (çaycı, simitçi, berber). İlk teras 3. ya da 4. kulede; terasta biraz durursan dükkân sahibi ikram eder. Puan vermez. Canlı yarışta arkadaşlarla skor tablosu duruyor."
- Telefonda doğrulanmadı; kullanıcı testi bekleniyor. Android doğrulanmadı.

TESLIM_HAZIR: TESTFLIGHT-17 — build 1.0.0 (17) TestFlight'ta ve Arkadaşlar grubunda (Testing); kullanıcının telefonda teras yerleşimini denemesi bekleniyor.

## DUKKAN-CIZIM — 2026-12-02

- Kullanıcı: "dükkânların gerçek çizimini yapalım" → "Evet, çizdir". Kıvılcım 1 çağrı (codex exec, gpt-6.2-sol / high): dukkan-sayfa.png, 1536×1024, şeffaf, 3×2 (üst satır bekleme, alt satır ikram; çaycı, simitçi, berber). Tabelalar boş; yazıyı oyun basacak.
- Konum: ai_review_evidence/DUKKAN-CIZIM-2026-12-02/ (dukkan-sayfa.png, onizleme.jpg, brief.md).
- Kusurlar: tezgâhlar yandan değil önden görünüyor; iki poz arasında bazı eşyalar yer değiştiriyor (semaver ve demlik, simit askısı, berberin tarak-makası). Dükkân sahipleri sola, Amca'ya bakıyor.
- Oyuna bağlanmadı; kullanıcı kabulü bekleniyor.

TESLIM_HAZIR: DUKKAN-CIZIM-2026-12-02 — Kıvılcım dükkân sayfası (3 dükkân × 2 poz) önizleme: ai_review_evidence/DUKKAN-CIZIM-2026-12-02/onizleme.jpg; oyuna bağlanmadı, kullanıcı kabulü bekleniyor.
- 2026-12-02 Kullanıcı: "ilk karakter aynı bizim amcaya benzemiş olmadı" → "Evet, bu görünüşle çizdir". Kıvılcım 1 çağrı: dukkan-sayfa-v2.png (1536×1024, şeffaf). Çaycı artık zayıf, bıyıksız, kır saçlı, yuvarlak gözlüklü, mavi gömlekli ve önlüklü; simitçi ve berber aynı kaldı (küçük piksel farkları var). Kalan kusur: çaycının semaveri ve demliği ikram pozunda yine biraz kayık ve küçük. Önizleme: ai_review_evidence/DUKKAN-CIZIM-2026-12-02/onizleme-v2.jpg. Oyuna bağlanmadı.
TESLIM_HAZIR: DUKKAN-CIZIM-V2-2026-12-02 — çaycı yeniden çizildi (Amca'ya benzemiyor), önizleme ai_review_evidence/DUKKAN-CIZIM-2026-12-02/onizleme-v2.jpg; oyuna bağlanmadı, kullanıcı kabulü bekleniyor.
- 2026-12-02 Kullanıcı: "Evet, bağla" — dükkân çizimleri oyuna bağlandı. scripts/dukkan-sayfa-kes.py sayfayı 6 kareye kesti (assets/dukkan/{cay,simit,berber}-{bekle,ikram}.png, 394×459). app/index.tsx: gri kutular kalktı; bekleme karesi sürekli, ikram karesi canlandırma sırasında üstüne açılıyor; tabela yazısını oyun basıyor. Dükkân dünyada 190 yüksek (Amca ~165), gövde 118 geniş. Puan, fizik, kamera, kule üretimi değişmedi.
- Simülatörde görüldü (otomatik pilot, geçici DUKKAN_TEST/REHBER_OTO; ikisi de false'a döndü): berber ve simitçi terasları, konuşma balonu ve ikram pozu. Kanıt: ai_review_evidence/DUKKAN-CIZIM-2026-12-02/sim-dukkan-cizim.jpg ve .mp4. Çaycı bu kayıtta denk gelmedi (ilk, küçük ölçekli kayıtta görüldü).
- Bilinen sınır: Amca terasın ortasına ya da sağına inerse dükkânın önünde durup sahibini kısmen kapatıyor (Amca önde çiziliyor). Çaycıda semaver iki poz arasında biraz yer değiştiriyor. Telefonda denenmedi; TestFlight'ta değil (build 17'de gri kutu var).
TESLIM_HAZIR: DUKKAN-CIZIM-BAGLA-2026-12-02 — dükkân çizimleri oyunda (çaycı, simitçi, berber; bekleme + ikram); simülatörde görüldü, telefonda denenmedi, TestFlight'ta değil; sonraki yükleme build 18.

## TESTFLIGHT-18 — 2026-12-02

- Kullanıcı: "Evet, build 18". Build 1.0.0 (18) arşivlendi ve TestFlight'a yüklendi (13:39). İçerik: dükkân çizimleri (çaycı, simitçi, berber; bekleme + ikram), commit b1ba1a1.
- Arşiv paketi doğrulandı: `strings` ile "cay-ikram" 1, "dukkan-soz" 1; 6 dükkân karesi paket içinde. DUKKAN_TEST, REHBER_OTO, CANLI_OTO false.
- Arkadaşlar grubuna eklenmedi (kullanıcı onayı gerekir). Telefonda denenmedi.

TESLIM_HAZIR: TESTFLIGHT-18 — build 1.0.0 (18) TestFlight'ta (dükkân çizimleri); Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor; sonraki yükleme build 19.
- 2026-12-02 Kullanıcı: "Evet, ekle" — 1.0.0 (18) Arkadaşlar grubuna eklendi; grup sayfasında durum "Testing", Builds (14); otomatik bildirim açık. Test notu: "Yeni: çatı teraslarındaki dükkânlar artık çizimli (çaycı, simitçi, berber). Terasta biraz durursan dükkân sahibi ikram eder. Puan vermez."
TESLIM_HAZIR: TESTFLIGHT-18-ARKADASLAR — build 1.0.0 (18) Arkadaşlar grubunda (Testing); telefonda denenmedi.

## DUKKAN-KAPANMA — 2026-12-02

- Kullanıcı: "kapanmayı düzelt". Yalnız çizim değişti (app/index.tsx): dükkân 190 → 175 yüksek (gövde 109), terasın sağ kenarından 14 taşacak biçimde sağa alındı (DK_TASMA); Amca'ya solda yer açıldı. Teras genişliği, puan, fizik, kamera, kule üretimi değişmedi.
- Bulunan hata (build 18'de var): ikram sırasında bekleme karesi altta görünmeye devam ediyor, dükkân sahibi iki kez görünüyordu. Düzeltme: ikram karesi açıkken bekleme karesi gizleniyor.
- Simülatörde görüldü (otomatik pilot, geçici bayraklar false'a döndü): berber, simitçi ve çaycıda Amca terasın ortasına inince dükkân sahibi görünüyor; Amca yalnız tezgâhın sol ucundaki eşyaları ve uzanan kolun bir kısmını kapatıyor. Kanıt: ai_review_evidence/DUKKAN-CIZIM-2026-12-02/sim-kapanma-sonrasi.jpg ve .mp4.
- Sınır: oyuncu terasın en sağına inerse Amca yine dükkânın önünde kalır. Telefonda denenmedi; TestFlight'ta değil.

TESLIM_HAZIR: DUKKAN-KAPANMA-2026-12-02 — dükkân sağa alındı ve çift görünme hatası giderildi; simülatörde üç dükkânda görüldü, telefonda denenmedi, TestFlight'ta değil (build 18'de eski hâli var); sonraki yükleme build 19.

## TESTFLIGHT-19 — 2026-12-02

- Kullanıcı: "Evet, build 19". Build 1.0.0 (19) arşivlendi ve TestFlight'a yüklendi (14:32). İçerik: dükkân sağa alındı, ikramda çift görünme giderildi (commit 495e9d8).
- Arşiv paketi doğrulandı: `strings` ile "cay-ikram" 1, "dukkan-soz" 1. DUKKAN_TEST, REHBER_OTO, CANLI_OTO false.
- Arkadaşlar grubuna eklenmedi (kullanıcı onayı gerekir; grupta build 18 var). Telefonda denenmedi.

TESLIM_HAZIR: TESTFLIGHT-19 — build 1.0.0 (19) TestFlight'ta; Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor; sonraki yükleme build 20.
- 2026-12-02 Kullanıcı: "Evet, ekle" — 1.0.0 (19) Arkadaşlar grubuna eklendi; durum "Testing", Builds (15); otomatik bildirim açık. Test notu: "Düzeltme: dükkân terasın sağ ucuna alındı, Amca artık dükkân sahibini kapatmıyor; ikramda sahibin iki kez görünmesi giderildi."
TESLIM_HAZIR: TESTFLIGHT-19-ARKADASLAR — build 1.0.0 (19) Arkadaşlar grubunda (Testing); telefonda denenmedi.

## VIDEO-1913 — 2026-12-02

- Kullanıcı videosu ScreenRecording_12-02-2026 19-13-33 (93 sn, iPhone 16 Pro Max, "incele"). Gözlem: 9 koşu (en uzun 28 puan, ~6–7 kule); hiçbir koşuda dükkân terası ya da geniş kule görünmüyor; tüm kuleler dar. Görüntü baştan sona (durum çubuğu dahil) karanlık: kayıt/ekran parlaklığı, oyun değil.
- Kod (b1ba1a1 sonrası) ve simülatör: normal "Oyna" koşusu initWorld() ile tohumsuz başlar, dükkân 3./4. kulede çıkar. Build 17, 18, 19 paketlerinde dükkân kodu `strings` ile doğrulandı.
- App Store Connect (şimdi): kullanıcının telefonunda 1.0.0 (18) yüklü; arkadaşların hepsinde 19. Videonun hangi build'le çekildiği videodan anlaşılamıyor; dükkânsız görünüm eski seyrek kurala (build 16 ve öncesi) uyuyor. Varsayım, doğrulanmadı.
TESLIM_HAZIR: VIDEO-1913-2026-12-02 — videoda dükkân hiç yok; kod ve simülatörde var; büyük olasılıkla eski build; kullanıcının build 19'u yükleyip yeniden denemesi bekleniyor.
- 2026-12-02 Kullanıcı videosu 19-26-15 (58 sn, build 19; başta TestFlight notu görünüyor). Gözlem: dükkânlar telefonda çıkıyor (ilk koşuda berber terası 2. kulede, sonra simitçi ve çaycı); ikram pozu ve konuşma balonu ("Sakal tıraşı da var!") çalışıyor; çift görünme yok. Amca terasın sağına inip çömeldiğinde (şarj) dükkân sahibini yine kısmen kapatıyor (19,3. sn). 19:13 videosunun eski build'le çekildiği varsayımı bununla uyumlu.
TESLIM_HAZIR: VIDEO-1926-2026-12-02 — build 19'da dükkânlar telefonda görüldü; kalan küçük kusur: Amca terasın sağına inince sahibi kısmen kapatıyor.

## DUKKAN-KAPAT — 2026-12-02

- Kullanıcı: "dükkanların boyutu hiç olmamış kulelerin tabanı çok geniş olmuş ve ayrıca çok sık olmuş. çok beğenmedim bu dükkan işini" → "Evet, kapat". src/game/dukkan.ts DUKKAN_ON false: dükkân kuleleri genişletilmez, çizim ve ikram yok; kule üretimi dükkân öncesi hâline döner (dükkân yalnız sonradan genişletiyordu, RNG akışına dokunmuyordu). Kod, çizimler (assets/dukkan) ve kanıtlar depoda duruyor.
- Simülatörde açılış ekranında ilk 4 kule normal genişlikte görüldü (DUKKAN_ON açıkken 3./4. kule teras oluyordu). Uzun koşu kaydı alınmadı. TestFlight'ta değil (build 19'da dükkânlar açık); sonraki yükleme build 20.
TESLIM_HAZIR: DUKKAN-KAPAT-2026-12-02 — dükkânlar kapatıldı; TestFlight'ta değil, arkadaşlardaki build 19'da hâlâ açık.

## TESTFLIGHT-20 — 2026-12-02

- Kullanıcı: "Evet, build 20". Build 1.0.0 (20) arşivlendi ve TestFlight'a yüklendi. İçerik: dükkânlar kapalı (DUKKAN_ON false, commit 2d5d121). DUKKAN_TEST, REHBER_OTO, CANLI_OTO false.
- Arkadaşlar grubuna eklenmedi (kullanıcı onayı gerekir; grupta dükkânlı build 19 var). Telefonda denenmedi.
TESLIM_HAZIR: TESTFLIGHT-20 — build 1.0.0 (20) TestFlight'ta (dükkânsız); Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor; sonraki yükleme build 21.

## TESTFLIGHT-20-ARKADASLAR — 2026-12-02

- Kullanıcı: "Evet, ekle". Build 1.0.0 (20) Arkadaşlar grubuna eklendi; durum "Testing", grupta 16 build. Testçilere bildirim açık. Not: "Dükkânlar kaldırıldı; oyun önceki sade hâline döndü."
TESLIM_HAZIR: TESTFLIGHT-20-ARKADASLAR — build 20 (dükkânsız) Arkadaşlar grubunda; bekleyen kullanıcı kararı yok.

## EDITOR-INCELEME — 2026-12-03

- Kullanıcı: "diğer editörlere bu oyunu görsel oynanış vb özellikler açısından incelet puanlama yapsınlar". Dört bağımsız editör (Codex, görsel, oynanış, mağaza): genel 7 / 6,5 / 6,5 / 6,5; dördü de "şu düzeltmelerle sunulabilir". Ayrıntı: ai_review_evidence/EDITOR-INCELEME-2026-12-03/RAPOR.md.
TESLIM_HAZIR: EDITOR-INCELEME-2026-12-03 — dört editör puanı ve ortak düzeltme listesi raporda; düzeltme paketi kullanıcı onayı bekliyor.

## EDITOR-INCELEME TUR 2–3 — 2026-12-03

- Kullanıcı: "puanlamayı en az 8.5 seviyesine çıkaralım". İki tur arayüz/cila düzeltmesi + kullanıcı onaylı dört ekleme (5. kule ara ödülü, günlük durak hedefi, yeni Amca rozeti, kurukafa yerine tavla zarı). Şarj çubuğu kullanıcı kararıyla kapalı. Puanlar tur 3: Codex 7,3 · görsel 7,5 · oynanış 6,5 · mağaza 6. Ayrıntı: ai_review_evidence/EDITOR-INCELEME-2026-12-03/RAPOR.md.
TESLIM_HAZIR: EDITOR-INCELEME-TUR3 — kod ve rapor commit edildi, simülatörde doğrulandı, telefonda denenmedi; 8,5'e ulaşılmadı, 4. tur kullanıcı kararı bekliyor.

## ARKADAŞ BAYRAKLARI + HAFTALIK SIRALAMA — 2026-12-03 (kullanıcı: "Evet, 1 ve 2")
- Koşuda Game Center arkadaşlarının rekor kulelerine mavi adlı bayrak ("Ayşe · 6"), en fazla 3; önce kendi rekorunun ilerisindekiler. Yalnız serbest koşu.
- Bitiş kartında: "Ayşe'yi geçtin! · Ali'ye 8 kule kaldı" / "Ali'yle berabere!" (Türkçe ekler otomatik).
- Skor artık bağlam olarak koşunun son kulesiyle gönderiliyor (bayrağın yeri buradan). Eski kayıtlarda kule yok: bayrak çıkmaz, kart satırı çıkar.
- REKOR bayrağının yazısı görünmüyordu (1 px kap); düzeltildi.
- Haftalık tablo (byzantion.haftalik) kodda hazır, HAFTALIK_ON=false: App Store Connect'te tablo açılınca true yapılacak. Yerel modül değişti → yeni yerel derleme gerekir (build 21).
- Kanıt: ai_review_evidence/ARKADAS-BAYRAK-2026-12-03/ (simülatör, sahte rakiplerle; gerçek Game Center arkadaşıyla cihazda denenmedi).
TESLIM_HAZIR: ARKADAS-BAYRAK-2026-12-03 — arkadaş bayrakları + bitiş kartı satırı, haftalık tablo kodu; bekleyen: App Store Connect'te haftalık tablo (kullanıcı oturum açmalı), build 21.
- 2026-12-03: App Store Connect'te "Bu Hafta" yinelenen tablosu açıldı (byzantion.haftalik; 7 günlük süre, 7 günde bir yeniden başlar; ilk dönem 7 Aralık 2026 pazartesi 00:00 GMT+3; en iyi skor, yüksekten düşüğe; Türkçe ad + " kule" eki). HAFTALIK_ON=true. 7 Aralık'tan önce haftalık tablo boş görünür.
TESLIM_HAZIR: HAFTALIK-SIRALAMA-2026-12-03 — haftalık tablo App Store Connect'te açıldı ve kodda etkin; bekleyen: build 21 (yerel modül değişti) ve Arkadaşlar grubu onayı.
- 2026-12-03: TestFlight build 21 yüklendi (arkadaş bayrakları + haftalık sıralama, yerel Game Center modülü güncel). Ekip grubunda hazır; Arkadaşlar grubuna eklenmedi (kullanıcı onayı bekliyor).
TESLIM_HAZIR: TESTFLIGHT-21 — build 21 Ekip'te; bekleyen: Arkadaşlar grubuna ekleme onayı.

## EDİTÖR TUR 4 DÜZELTMELERİ — 2026-12-03 (kullanıcı: "Evet, düzelt")
- Arkadaş bayrağı: yazı büyüdü (16,5), Amca o kulenin üstündeyken/yanındayken soluklaşır; bu koşuda geçilen arkadaşın bayrağı yarıya iner ve grileşir.
- Koşuda "Ayşe'yi geçtin! · Sıradaki: Ali · 14" bandı (durak kulesinde tabeladan sonra gelir).
- "YENİ REKOR!" artık rekor geçildiği anda ~2,2 sn; sonra "REKOR <güncel skor>".
- Fazla basma ipucu: "Fren de var evlat" → "Fazla bastın evlat, biraz erken bırak." (ayrı fren düğmesi sanılıyordu).
- Sis süresi/karanlığı değişmedi (zorluk; kullanıcı onayı gerekir). Bitiş kartı yazı tipi sadeleştirmesi yapılmadı.
- Simülatörde test rakipleriyle doğrulandı (kanıt: ai_review_evidence/EDITOR-INCELEME-2026-12-03/tur4-*). Yalnız JS değişti; arkadaşlara gitmesi için yeni TestFlight build gerekir.
TESLIM_HAZIR: EDITOR-TUR4-DUZELTME — bayrak çakışması, geçme anı, tek rekor kutlaması, ipucu metni; bekleyen: build 22 ve sis kararı.
- 2026-12-03: TestFlight build 22 yüklendi (editör tur 4 düzeltmeleri). Ekip grubunda hazır; Arkadaşlar grubuna eklenmedi (kullanıcı onayı bekliyor).
TESLIM_HAZIR: TESTFLIGHT-22 — build 22 Ekip'te; bekleyen: Arkadaşlar grubuna ekleme onayı.

TESLIM_HAZIR: TESTFLIGHT-22-ARKADASLAR — build 22 Arkadaşlar grubuna eklendi (2026-12-04, durum Testing, bildirim açık); bekleyen karar yok.

## SİS DÜZELTMESİ — 2026-12-04
Kullanıcı: "sis etabını düzeltelim" (editör tur 4: sis uzun/karanlık, sonraki çatı zor seçiliyor, 3/4).
- Sis 6 kule → 4 kule (17–20; FENER_SON 23 → 21).
- Sis koyuluğu: katman opaklığı × 0,83 (en koyu yer %90 → ~%75).
- Sıradaki çatının iniş kenarında sisin üstünde ince sıcak ışık çizgisi (SIS_KENAR_ON; uçuşta gizli, yalnız çizim).
- Fizik, kamera, çarpışma, puan, kule üretimi değişmedi. Kanıt: ai_review_evidence/SIS-DUZELTME-2026-12-04/sis-sonra-kenar-cizgisi.jpg (simülatör, FENER_TEST ile ilk kulelerde; test bayrağı geri alındı). Cihazda denenmedi.
TESLIM_HAZIR: SIS-DUZELTME — sis 4 kule, daha açık, sonraki çatı kenarı ışıklı; bekleyen: TestFlight build 23 kararı.

## TESTFLIGHT-23 — 2026-12-04
Build 23 (sis düzeltmesi: 4 kule, daha açık, sonraki çatı kenarı ışıklı) yüklendi ve işlendi; Ekip grubunda "Ready to Submit". Paket doğrulaması: arşivdeki main.jsbundle içinde sis kenar rengi (#ffc56b) var.
TESLIM_HAZIR: TESTFLIGHT-23 — build 23 Ekip'te; bekleyen: Arkadaşlar grubuna ekleme onayı.

TESLIM_HAZIR: TESTFLIGHT-23-ARKADASLAR — build 23 Arkadaşlar grubuna eklendi (2026-12-04, durum Testing, bildirim açık); bekleyen karar yok.

## EDİTÖR TUR 5 DÜZELTMELERİ — 2026-12-04
Kullanıcı: "Evet, düzelt" (tur 5 ortak bulguları).
- Zar sayacı tek yerde: bant "Geniş/Dar kuleler!" + "Sayaç Amca'nın başında" (sayı yok; eskiden "7 zıplama boyunca" derken sayaç 6'ya düşüyordu); skorun altındaki zar şeridi kapalı (ZAR_SERIT_ON=false). Sayı yalnız baş üstü rozette.
- Geçilen arkadaşın yarıya inen gri bayrağı ~1,6 sn görünür, sonra direğiyle söner (Amca/kedi arkasında yarım kalmıyor); yeni koşuda geri gelir.
- Kanıt: ai_review_evidence/EDITOR-INCELEME-2026-12-03/tur5-duzeltme-bayrak-sondu.jpg (simülatör, otomatik pilot + TEST arkadaşları; bayraklar geri alındı). Zar bu kayıtta alınmadı; bant metni paket içinde doğrulandı. Cihazda denenmedi.
TESLIM_HAZIR: EDITOR-TUR5-DUZELTME — zar sayacı tek, geçilen bayrak söner; bekleyen: TestFlight build 24 kararı.

## TESTFLIGHT-24 — 2026-12-04
Build 24 (tur 5 düzeltmeleri: tek zar sayacı, geçilen bayrak söner) yüklendi ve işlendi; Ekip grubunda "Ready to Submit". Paket doğrulaması: arşivdeki Hermes paketinde "Sayaç Amca'nın başında" var, "zıplama boyunca" yok.
TESLIM_HAZIR: TESTFLIGHT-24 — build 24 Ekip'te; bekleyen: Arkadaşlar grubuna ekleme onayı.

TESLIM_HAZIR: TESTFLIGHT-24-ARKADASLAR — build 24 Arkadaşlar grubuna eklendi (2026-12-04, durum Testing, bildirim açık); bekleyen karar yok.

## EDİTÖR TUR 6 DÜZELTMELERİ — 2026-12-05
Kullanıcı: "Evet, düzelt" (tur 6 gerçek bulguları).
- Düşüş uyarısı ("Az bastın!" / "Fazla bastın!") 0,9 sn yerine ~1,6 sn ekranda kalıyor (koyu zemin, açık yazı zaten vardı; kare sönerken yakalanıyordu).
- İlk 5 oyundan sonra da bitiş kartında kısa neden satırı: "Az bastın." / "Fazla bastın." / "Çok beklettin." (IPUCU_KISA).
- Amca bir arkadaşın kulesindeyken o bayrak %25 yerine tamamen gizli (dizinin arkasında gri leke kalmıyor).
- Kanıt: ai_review_evidence/EDITOR-INCELEME-2026-12-03/tur6-duzeltme-dusus-uyarisi.jpg, tur6-duzeltme-bayrak-gizli.jpg (simülatör, otomatik pilot + TEST arkadaşları; bayraklar geri alındı). Cihazda denenmedi.
TESLIM_HAZIR: EDITOR-TUR6-DUZELTME — düşüş uyarısı uzun kalıyor, kartta kısa neden satırı, yakın bayrak gizli; bekleyen: TestFlight build 25 kararı.

## TESTFLIGHT-25 — 2026-12-05
Build 25 (tur 6 düzeltmeleri: düşüş uyarısı uzun kalır, kartta kısa neden satırı, yakın bayrak gizli) arşivlendi ve yüklendi (EXPORT SUCCEEDED). Paket doğrulaması: arşivdeki Hermes paketinde "Çok beklettin." ve "Sayaç Amca'nın başında" var. App Store Connect oturumu kapalı olduğu için işlenme durumu henüz görülmedi.
TESLIM_HAZIR: TESTFLIGHT-25 — build 25 yüklendi; bekleyen: ASC girişiyle işlenme kontrolü ve Arkadaşlar grubuna ekleme onayı.
TESLIM_HAZIR: TESTFLIGHT-25-ISLENDI — build 25 App Store Connect'te işlendi, Ekip grubunda "Ready to Submit"; bekleyen: Arkadaşlar grubuna ekleme onayı.

TESLIM_HAZIR: TESTFLIGHT-25-ARKADASLAR — build 25 Arkadaşlar grubuna eklendi (2026-12-05, durum Testing, bildirim açık, 9 davet); bekleyen karar yok.

TESLIM_HAZIR: DUSUS-MIZAH-2026-12-05 — "Az/Fazla bastın" yerine 3 editörün absürt cümleleri ve görsel terlik şakası (ai_review_evidence/TERLIK-SAKA-2026-12-05) denendi, ikisi de reddedildi; kod geri alındı, oyunda eski yazı duruyor. Bekleyen: kullanıcının mizah örneği.

TESLIM_HAZIR: DUSUS-YAZISIZ — kullanıcı: "yazıyı kaldır". Düşüşteki "Az bastın!/Fazla bastın!" balonu ve kartta kalan kısa neden satırı kapalı (ipucu.ts DUSUS_YAZI_ON=false); ilk 5 oyunun öğretici ipuçları duruyor. Simülatörde doğrulandı (ai_review_evidence/DUSUS-YAZISIZ-2026-12-05), telefonda denenmedi.

TESLIM_HAZIR: TERLIK-FIRLAT — düşüşte amca terliği ekrana fırlatır, büyüyerek gelir, camı çatlatır (Kıvılcım görselleri: assets/terlik, kullanıcı kabulü "Terlik + B (yoğun)"); simülatörde doğrulandı, telefonda denenmedi; kanıt ai_review_evidence/TERLIK-FIRLAT-2026-12-05.

TESLIM_HAZIR: TERLIK-CARPMA-DUZELTME — 3 editör incelemesiyle çatlak terliğin önüne alındı, ölçek/dönüş/sarsıntı/düşüş düzeltildi; kırık artık tabanın ortasında oluşuyor (ai_review_evidence/TERLIK-FIRLAT-2026-12-05/duzeltme-*); telefonda denenmedi.

TESLIM_HAZIR: TESTFLIGHT-26 — build 26 yüklendi (2026-12-05 13:45, App Store Connect: Processing): düşüş yazısı yok, terlik ekrana fırlar ve camı çatlatır (çarpma düzeltmesi dahil). Paket doğrulandı: CFBundleVersion 26, assets/terlik/terlik.png ve catlak-cam.png pakette, test bayrakları kapalı. Bekleyen karar: Arkadaşlar grubuna ekleme.

TESLIM_HAZIR: TESTFLIGHT-26-ARKADASLAR — build 26 kullanıcı onayıyla ("Evet, ekle", 2026-12-05) Arkadaşlar grubuna (8 testçi) eklendi, testçi notu: terlik fırlatma ve çatlak cam; App Store Connect satırı doğrulandı.

TESLIM_HAZIR: TERLIK-SES — terlik cama çarpınca şaplak + cam çatırtısı sesi (kodla sentez, assets/sounds/terlik-carpma.wav), titreşimle aynı anda; önizleme ai_review_evidence/TERLIK-SES-2026-12-05/onizleme-sesli.mp4; bekleyen karar: sesin beğenilmesi, ardından build 27.

TESLIM_HAZIR: SES-ARASTIRMASI — 4 editör araştırması + rapor: reports/Oyunda tekrar duyulmak istenen sesler.md (notlar research_notes/Oyunda tekrar duyulmak istenen sesler/); bekleyen karar: tam isabet ses merdiveni prototipi.

TESLIM_HAZIR: TAM-ISABET-SES — tam isabet ses merdiveni prototipi (çay bardağı ting, 8 basamak, TAM_SES_ON), dinleme örneği ai_review_evidence/TAM-ISABET-SES-2026-12-05/tam-merdiven-ornek.m4a; bekleyen karar: sesin beğenilmesi, ardından build 27 (terlik sesiyle birlikte).

TESLIM_HAZIR: TAM-ISABET-SES-RED — ting ve v2 adayları (tavla pulu, zar, amca Hah) reddedildi; TAM_SES_ON=false, oynatıcılar yüklenmiyor; adaylar ai_review_evidence/TAM-ISABET-SES-2026-12-05/v2; bekleyen: kullanıcının sevdiği ses örneği.
TESLIM_HAZIR: SES-ORNEK-OYUNLAR — "Sesiyle bağlayan oyunlar" raporu (reports/Sesiyle bağlayan oyunlar.md, notlar research_notes/Sesiyle bağlayan oyunlar/); SAO 18 aday reddedildi, kullanıcı kulak testi bekleniyor.
TESLIM_HAZIR: TAM-ISABET-SES — ElevenLabs A3 (iki yükselen nota) tam isabet serisi oyuna bağlandı (sfx.ts TAM_SES_ON, assets/sounds/tam); cihazda kullanıcı dinlemesi bekleniyor.
TESLIM_HAZIR: TESTFLIGHT-27 — A3 tam isabet sesiyle build 27 Arkadaşlar grubunda (Testing); kullanıcının telefonda dinlemesi bekleniyor.
TESLIM_HAZIR: TAM-ISABET-TIK — tam isabet sesine kuru tahta tık eklendi (assets/sounds/tam, kullanıcı seçimi "A tık"); yeni TestFlight derlemesi için kullanıcı kararı bekleniyor.
TESLIM_HAZIR: TESTFLIGHT-28 — tahta tıklı tam isabet sesiyle build 28 TestFlight'a yüklendi; Arkadaşlar grubuna ekleme için kullanıcı onayı bekleniyor.
TESLIM_HAZIR: TESTFLIGHT-28 — build 28 (tahta tıklı tam isabet sesi) Arkadaşlar grubunda (Testing); kullanıcının telefonda dinlemesi bekleniyor.
- 2026-12-06 Kullanıcı (14:29 videosu): "kapalı çarşı karlı modda yine aynı ... mevsimlere göre arka planları da o şekle getirelim demiştim, bu kuralı uygulamamışsın". Doğru: KC_ARKA_ON (30 Kasım) Kapalıçarşı manzarasını kar/kış/sonbahar/yağmur sürümü olmadan bağladı (BG_VARIANTS yalnız eski boğaz arka planında). Kural kalıcı yazıldı: .claude/skills/carsamba-studio/SKILL.md "Arka plan mevsim kuralı". Kapalıçarşı uzak.jpg + serit.png için 4 sürüm çizimi Kıvılcım onayı bekliyor.
TESLIM_HAZIR: KC-KAR-2026-12-06 — Kapalıçarşı uzak manzara + çatı şeridinin karlı sürümü (Kıvılcım 2 çağrı, kullanıcı "Kabul, bağla"); KC_VARIANTS app/index.tsx; simülatörde kar denemesinde görüldü (ai_review_evidence/KC-KAR-2026-12-06/simulator-kar.png), telefonda denenmedi; kış, sonbahar, yağmur sürümleri kullanıcı kararı bekliyor.
TESLIM_HAZIR: KC-MEVSIM-2026-12-06 — Kapalıçarşı karsız kış, sonbahar, yağmur sürümleri (Kıvılcım 6 çağrı, kullanıcı "Kabul, bağla") KC_VARIANTS'a bağlandı; simülatörde kış ve sonbahar görüldü, yağmur görülmedi (bugün kış seçiliyor); telefonda denenmedi; arka plan mevsim kuralı Kapalıçarşı için tamam.
TESLIM_HAZIR: TESTFLIGHT-29-2026-12-06 — TestFlight 1.0.0 (29) yüklendi (Kapalıçarşı 4 mevsim/hava sürümü; arşivde dosyalar doğrulandı); Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor. Sonraki yükleme build 30.
TESLIM_HAZIR: TESTFLIGHT-29-ARKADASLAR-2026-12-06 — build 29 Arkadaşlar grubuna eklendi (kullanıcı "Evet, ekle"); durum Testing, test notu: Kapalıçarşı arka planı mevsime göre değişiyor; cihaz denemesi kullanıcıda.
TESLIM_HAZIR: KASILMA-2026-12-07 — video incelendi: takılma sis bölümünde (48–53 fps) ve düşüş/terlik anında (113 sn 32 fps); olası neden sis kenar gölgesi + büyük sis katmanı (doğrulanmadı); düzeltme için kullanıcı kararı bekleniyor.
TESLIM_HAZIR: KASILMA-DUZELTME-2026-12-07 — sis opaklığı görsele gömüldü (fener-sis-83.png) + kenar ışığı gölgesiz; simülatörde görünüş aynı, fps farkı simülatörde ölçülemedi; telefonda deneme için build 30 kararı bekleniyor.
TESLIM_HAZIR: TESTFLIGHT-30-2026-12-07 — TestFlight 1.0.0 (30) yüklendi (sis kasılma düzeltmesi); Arkadaşlar grubuna ekleme kullanıcı onayı bekliyor; telefonda sis bölümünde akıcılık kontrolü bekleniyor. Sonraki yükleme build 31.
TESLIM_HAZIR: TESTFLIGHT-30-ARKADASLAR-2026-12-07 — build 30 Arkadaşlar grubuna eklendi (kullanıcı "Evet, ekle"); durum Testing; test notu: sis bölümü akıcılığı; telefonda kontrol kullanıcıda.
TESLIM_HAZIR: KASILMA-DUSUS-2026-12-08 — düşüş anı: çatlak %65 görsele gömüldü, terlik/çatlak ön yüklemede, bitiş kartı gölgesiz/kırpmasız (sahte gölge); simülatörde görünüş doğru; telefonda deneme için build 31 kararı bekleniyor.
TESLIM_HAZIR: TESTFLIGHT-31-2026-12-08 — TestFlight 1.0.0 (31) yüklendi ve Arkadaşlar grubunda (Testing); düşüş anı + sis kasılma düzeltmeleri; telefonda kontrol kullanıcıda. Sonraki yükleme build 32.
TESLIM_HAZIR: EDITOR-INCELEME-TUR7-2026-12-08 — build 31 puanları ai_review_evidence/EDITOR-INCELEME-2026-12-08/RAPOR.md'de (ortalama 7,6; Codex 8,0); bitiş kartı çatlak katmanı ve Harem bildirimi çakışması düzeltme kararı kullanıcıda.
TESLIM_HAZIR: EDITOR-TUR7-DUZELTME-2026-12-08 — bitiş kartında çatlak kartın arkasında, Harem bildirimi durak bandından sonra; kanıt ai_review_evidence/EDITOR-INCELEME-2026-12-08/duzeltme/; cihazda doğrulanmadı, build 32 kararı kullanıcıda.
TESLIM_HAZIR: TESTFLIGHT-32-2026-12-08 — build 32 TestFlight'a yüklendi (çatlak ve Harem düzeltmesi); Arkadaşlar grubuna ekleme kullanıcı kararı bekliyor. Sonraki yükleme build 33.
TESLIM_HAZIR: TESTFLIGHT-32-ARKADASLAR-2026-12-08 — build 32 Arkadaşlar grubunda (Testing, test notu Türkçe).
TESLIM_HAZIR: PUAN-ONERI-SUNUMU-2026-12-08 — tur 7 bulgularından 6 öneri ve 3 paketlik sıra, sunum: https://claude.ai/artifact/KS7bLXvCBJ849igBzbj2Md; Paket A'ya başlama kararı kullanıcıda.
TESLIM_HAZIR: PAKET-B-1-2026-12-08 — sis kenar çizgisi yalnız şarjda; zorluk ölçümü ai_review_evidence/ZORLUK-OLCUM-2026-12-08/; bekleyen kullanıcı kararları: sis koyuluğu, zorluk seçeneği, terlik Kıvılcım istemi.
TESLIM_HAZIR: PAKET-B-2-2026-12-08 — rapor ai_review_evidence/YAGMURLU-KULE-SIS-2026-12-08/RAPOR.md (sis örnek videosu, 4 editörün yağmur kulesi fikirleri, yükseklik ölçümü, terlik istemi); bekleyen kullanıcı kararları: yağmur kulesi fikri, sis yönü, heightVarLate 320, terlik Kıvılcım çağrısı.
TESLIM_HAZIR: YUKSEKLIK-D-2026-12-09 — heightVarLate 180 → 320 (config.ts etkin dal), ölçüm ai_review_evidence/YUKSEKLIK-OLCUM-2026-12-08/uygulandi.txt; telefonda denenmedi, bir sonraki build (33) ile denenecek.

## SIS-YENI kararları — 2026-12-09
- Kullanıcı: yeni sis örneği "Daha yoğun olsun".
- Şarj ışığı: "Nefes sisi itsin". Işık halkası kalkar; basılı tutunca Amca'nın önündeki sis açılır, uzun basınca daha çok açılır.
- Görseller: "Önce istemi göster". Kıvılcım istemi yazılır, onaydan sonra çağrılır. Mevsim kuralı gereği 4 mevsim sürümü gelmeden oyuna bağlanmaz.
- Değişmeyen: sıradaki çatının iniş yüzeyi sisin içinde hep seçilir kalır; turuncu kenar çizgisi kalkar; bölüm 17–20. kuleler.
TESLIM_HAZIR: SIS-YENI-KARAR-2026-12-09 — kararlar kaydedildi (daha yoğun, nefes sisi iter); yoğun+nefes örneği ai_review_evidence/YAGMURLU-KULE-SIS-2026-12-08/sis-ornek/yeni-sis-ornek-v2-yogun-nefes.mp4; Kıvılcım istemi SIS-KIVILCIM-ISTEM.md (çağrılmadı); bekleyen karar: istem onayı.
TESLIM_HAZIR: SIS-KIVILCIM-2026-12-09 — 3 sis katmanı (normal sürüm) Kıvılcım'dan geldi, döşenebilir yapıldı, maket ai_review_evidence/SIS-KIVILCIM-2026-12-09/kivilcim-sis-maket.mp4; oyuna bağlanmadı; bekleyen karar: katmanların kabulü, ardından mevsim sürümleri.
- 2026-12-09 kullanıcı: "Kabul, mevsimleri iste" — normal sürümün 3 sis katmanı kabul; kış, kar, sonbahar, yağmur için 12 Kıvılcım çağrısı onaylandı. Oyuna bağlama ayrı kabul ister.
TESLIM_HAZIR: SIS-KIVILCIM-MEVSIM-2026-12-09 — 12 mevsim katmanı geldi (ai_review_evidence/SIS-KIVILCIM-2026-12-09/mevsim/); Kıvılcım hali daha yoğun, kodla yoğunluğu eşitlenmiş 'ayarlı' sürüm de hazır (mevsim-karsilastirma*.jpg); bekleyen karar: sürüm seçimi ve oyuna bağlama.
- 2026-12-09 kullanıcı: "Ayarlı sürüm" — mevsim sisleri yoğunluğu normalle eşitlenmiş sürümle (doseme/sis-<k>-<m>-ayarli.png) kullanılacak.
TESLIM_HAZIR: SIS-AYARLI-HAZIRLIK-2026-12-09 — ayarlı sürüm seçildi; oyun için 15 sıkıştırılmış sis PNG'si (ai_review_evidence/SIS-KIVILCIM-2026-12-09/oyun-hazir/) ve bağlama planı (BAGLAMA-PLANI.md) hazır; bekleyen karar: oyuna bağlama onayı.
TESLIM_HAZIR: SIS-BAGLAMA-2026-12-09 — yeni 3 katmanlı mevsimli sis oyuna bağlandı (src/game/SisKatmanlari.tsx), simülatör kaydı ai_review_evidence/SIS-BAGLAMA-2026-12-09/; telefonda denenmedi; bekleyen karar: yoğunluk yeterli mi, build 33.
TESLIM_HAZIR: SIS-DERINLIK-2026-12-09 — sis dünyaya bağlandı (paralaks), arka/orta katman kulelerin arkasına alındı; kayıt ai_review_evidence/SIS-BAGLAMA-2026-12-09/simulator-sis-v2-derinlik.mp4; bekleyen karar: görünüm kabulü, build 33.
TESLIM_HAZIR: SIS-YOGUN-2026-12-09 — sis yoğunlaştırıldı (ön küme katmanı, daha büyük katmanlar); kayıt ai_review_evidence/SIS-BAGLAMA-2026-12-09/simulator-sis-v3-yogun.mp4; bekleyen karar: görünüm kabulü, build 33.
TESLIM_HAZIR: TESTFLIGHT-33 — build 33 yüklendi (2026-12-09, App Store Connect işliyor): yükseklik farkı D ve yeni mevsimli sis; arşiv doğrulandı (CFBundleVersion 33, sis PNG'leri pakette, test bayrakları kapalı). Bekleyen karar: Arkadaşlar grubuna ekleme.
TESLIM_HAZIR: TESTFLIGHT-33-ARKADASLAR — build 33 Arkadaşlar grubunda, durum Testing (2026-12-09); testçilere bildirim gitti. Bekleyen: cihazda sis/FPS geri bildirimi.
TESLIM_HAZIR: YAGMURLU-KULE-SENARYO-2026-12-09 — 4 editörün ortak çalışmasıyla 5 yağmurlu kule senaryosu (ai_review_evidence/YAGMURLU-KULE-SENARYO-2026-12-09/SENARYOLAR.md); bekleyen karar: hangi senaryonun örnek videosu hazırlanacak.
TESLIM_HAZIR: GELIR-PLANI-2026-12-09 — gelir planı sunumu (13 slayt; jeton, cep/kumbara ile kazanma-kaybetme, Mahalle Bakkalı'nın 5 rafı, satılık sesler, gerçek para ürünleri, 3 aşamalı yol); ai_review_evidence/GELIR-PLANI-2026-12-09/RAPOR.md. Bekleyen: 5 karar.
TESLIM_HAZIR: GELIR-YARATICI-2026-12-09 — 6 uzmanla 2 turlu yaratıcı gelir atölyesi, 30 fikirden 5 fikir ve 16 slaytlık sunum; ai_review_evidence/GELIR-YARATICI-2026-12-09/SENTEZ.md. Bekleyen: ilk deneme seçimi, bulut davranışı ve ezgi merdiveni onayı.
TESLIM_HAZIR: GELIR-ABSURT-2026-12-09 — absürt ve sunucusuz gelir atölyesi (6 uzman, 2 tur), 5 fikir ve 16 slaytlık sunum; ai_review_evidence/GELIR-ABSURT-2026-12-09/SENTEZ.md. Bekleyen: ilk deneme seçimi (öneri Susturucu), Kuru Fasulye ve Hileli Zar onayı.
TESLIM_HAZIR: GELIR-VAR-2026-12-09 — VAR (Monitöre Git) ve 5 absürt sunucusuz gelir fikri (Büyük Patlama, Alt Kat, Camın İçi, Oyuncu Değişikliği, Boğaz Yankısı), 10 slaytlık sunum; ai_review_evidence/GELIR-VAR-2026-12-09/SENTEZ.md. Bekleyen: VAR tekrar kamerası onayı ya da ilk deneme seçimi.
TESLIM_HAZIR: VAR-MASA-DENEME-2026-12-09 — V.A.R. Monitöre Git 1 günlük denemesi (src/game/var.ts, VarMasa.tsx; bayrak yalnız EXPO_PUBLIC_VAR_MASA=1 paketinde açık, Release/TestFlight'ta false); simülatör kaydı ve 9 kare ai_review_evidence/VAR-MASA-DENEME-2026-12-09/. Bekleyen: telefonda gerçek parmakla dikdörtgen denemesi ve 5 kişilik test kararı.
TESLIM_HAZIR: VAR-MASA-KALDIRMA-2026-12-09 — VAR denemesi kullanıcı isteğiyle koddan kaldırıldı; telefonda TestFlight'tan yeniden yükleme bekleniyor.
TESLIM_HAZIR: BULUTLU-KULE-2026-12-09 — bulutlu kule afet atölyesi ve 9 slaytlık rapor; ai_review_evidence/BULUTLU-KULE-2026-12-09/RAPOR.md. Bekleyen: deprem kararı ve yıldırım denemesi onayı.
TESLIM_HAZIR: BULUT-YILDIRIM-DENEME-2026-12-09 — bulutlu kule yıldırım 1 günlük denemesi (src/game/BulutYildirim.tsx; bayrak yalnız EXPO_PUBLIC_BULUT=1 paketinde açık, Release'te false; ilk bulut 4. kule, ara 4–6 kule); kayıt ve 10 kare ai_review_evidence/BULUT-YILDIRIM-DENEME-2026-12-09/. Bekleyen: telefonda sesli deneme ve kullanıcı kararı.
TESLIM_HAZIR: TAKILMA-2026-12-10 — iPhone takılma nedeni ölçüldü (her inişte Game render 30–57 ms JS donması); dünya ağacı useMemo'ya alındı (bayraksız), cihaz ölçer src/game/perfKayit.ts (yalnız EXPO_PUBLIC_PERF=1); ai_review_evidence/TAKILMA-2026-12-10/. Bekleyen: düzeltme sonrası telefon ölçümü.
TESLIM_HAZIR: KOMUR-AMCA-2026-12-10 — bulutlu kulede ~2,9 sn kalana ikinci şimşek çarpar: kömür Amca, beyaz gözler, duman, öhö, çatıda iz, zıplayınca silkelenme (yalnız EXPO_PUBLIC_BULUT=1); ai_review_evidence/KOMUR-AMCA-2026-12-10/. Bekleyen: telefonda sesli deneme ve kullanıcı kararı.
TESLIM_HAZIR: KOMUR-KIVILCIM-2026-12-10 — Kıvılcım kömür Amca duruş pozu (assets/characters/komur-000.png) kullanıcı kabulüyle bağlandı (yalnız EXPO_PUBLIC_BULUT=1); ai_review_evidence/KOMUR-KIVILCIM-2026-12-10/. Bekleyen: telefonda deneme, şarj/tepki pozlarının da çizilmesi kararı.
TESLIM_HAZIR: KOMUR-SARJ-KIVILCIM-2026-12-10 — Kıvılcım kömür Amca 8 şarj pozu (assets/characters/komur-NNN.png) kullanıcı kabulüyle bağlandı (yalnız EXPO_PUBLIC_BULUT=1); ai_review_evidence/KOMUR-SARJ-KIVILCIM-2026-12-10/. Bekleyen: telefonda deneme.
TESLIM_HAZIR: KOMUR-TEPKI-KIVILCIM-2026-12-10 — Kıvılcım kömür Amca 3 tepki pozu (assets/characters/beden/komur-*.png) kullanıcı kabulüyle bağlandı (yalnız EXPO_PUBLIC_BULUT=1); ai_review_evidence/KOMUR-TEPKI-KIVILCIM-2026-12-10/. Bekleyen: telefonda deneme.
TESLIM_HAZIR: BULUT-ALTI-2026-12-10 — atlanan bulutlu kuleye de yıldırım düşer (yalnız EXPO_PUBLIC_BULUT=1); ai_review_evidence/BULUT-ALTI-2026-12-10/. Bekleyen: telefonda deneme.
TESLIM_HAZIR: KOMUR-KOLAY-2026-12-10 — bulutlu kulede ilk şimşek doğrudan çarpar, kömür ilk bulutta görülür (yalnız EXPO_PUBLIC_BULUT=1); ai_review_evidence/BULUT-ALTI-2026-12-10/sim-kolay-komur.png. Bekleyen: telefona kurulum (bağlantı yok), takılma ölçümü.
TESLIM_HAZIR: TAKILMA-SKOR-DEPO-2026-12-10 — inişte skor ve tam isabet yazısı tüm ekranı yeniden çizmiyor (src/game/hudDepo.ts); ai_review_evidence/TAKILMA-2026-12-10/. Bekleyen: cihazda ölçüm.
TESLIM_HAZIR: TAKILMA-ZAR-DEPO-2026-12-10 — zar sayacı inişte tüm ekranı yeniden çizmiyor; ai_review_evidence/TAKILMA-2026-12-10/olcum4 + sim-zar-sayac.png. Bekleyen: cihazda ölçüm.
TESLIM_HAZIR: TAKILMA-OLCUM5-2026-12-10 — cihaz ölçümü: inişte ekran yeniden çizimi 20/28 → 2/15, oyun içi 50 ms+ takılma 15,5/dk → 8/dk; ai_review_evidence/TAKILMA-2026-12-10/olcum5-zar-depo-sonrasi.json.
TESLIM_HAZIR: TAKILMA-AYRINTI — şimşek ve zar rozeti depoya, pil bağımlılığı çıkarıldı; kanıt ai_review_evidence/TAKILMA-2026-12-10/olcum6-ayrinti-iz.json, sim-zar-rozet-depo.png; telefonda son ölçüm bekleniyor.
TESLIM_HAZIR: OYUNSONU-IGNE-2026-12-11 — oyun sonunda iğneleme + rekor/arkadaş övgüsü değerlendirildi (Claude + Kıvılcım); ai_review_evidence/OYUNSONU-IGNE-2026-12-11/SENTEZ.md. Bekleyen: kullanıcının ton seçimi (kime, ne kadar acı).
TESLIM_HAZIR: HEDIYE-ALISVERIS-2026-12-11 — alışveriş şartlı hediye önerilmedi; öneri: puanı geçen herkese ücretsiz oyun içi kozmetik, satın alma ayrı ve isteğe bağlı; ai_review_evidence/HEDIYE-ALISVERIS-2026-12-11/SENTEZ.md. Kod değişmedi.
TESLIM_HAZIR: TAKILMA-BANT — erken kule bantları ve rakip etiketi oyunu yeniden çizdirmiyor; kanıt ai_review_evidence/TAKILMA-2026-12-10/olcum8-bant-sonrasi.json, sim-bantlar-depo.png; kullanıcı denemesi bekleniyor.
TESLIM_HAZIR: IKSIR — zar yerine yanıp sönen kırmızı/mavi iksir (kırmızı daraltır, mavi genişletir); kanıt ai_review_evidence/IKSIR-KIVILCIM-2026-12-11/; telefonda deneme bekleniyor.
TESLIM_HAZIR: IKSIR-TELEFON — iksir telefonda doğrulandı (kırmızı daraltır, mavi genişletir), oyun içi takılma yok; kanıt ai_review_evidence/TAKILMA-2026-12-10/olcum10-iksir-telefon.json.
TESLIM_HAZIR: TESTFLIGHT-34 — build 34 TestFlight'a yüklendi (takılma düzeltmeleri + iksir; bulut kapalı); Arkadaşlar grubuna ekleme kullanıcı kararı bekliyor.
TESLIM_HAZIR: TESTFLIGHT-35 — build 35 (bulut, şimşek, kömür Amca açık + iksir + takılma düzeltmeleri) TestFlight'a yüklendi; Arkadaşlar grubuna ekleme Apple işlemesi bitince.
TESLIM_HAZIR: TESTFLIGHT-35-ARKADASLAR — build 35 (bulut açık) Arkadaşlar grubunda, durum Testing; bekleyen karar yok.
TESLIM_HAZIR: KARAKTER-SATIS-2026-12-11 — satılık karakter kısa listesi (Vampir, Üç Fare, Uçamayan Süper Kahraman, Pandomimci, Kablolu Cadı); ai_review_evidence/KARAKTER-SATIS-2026-12-11/SENTEZ.md. Bekleyen: kullanıcı seçimi.
TESLIM_HAZIR: KARAKTER-SATIS-3-2026-12-11 — absürt satılık karakterler 3. tur (Gaz, Sudan Korkan Deniz, Kaçak Bıyık, Kira, Muz Kabuğu); ai_review_evidence/KARAKTER-SATIS-2026-12-11/SENTEZ.md. Bekleyen: kullanıcı seçimi.
TESLIM_HAZIR: KARAKTER-SATIS-4-2026-12-11 — kullanıcının seçtiği 6 karakter (Cadı, Yağlı Güreşçi, Uzaylı, Ninja, Mafya Babası, Korsan) için zıplama/düşüş/replik; ai_review_evidence/KARAKTER-SATIS-2026-12-11/SENTEZ.md. Bekleyen: ilk karakter seçimi, çizim onayı.
TESLIM_HAZIR: MAFYA-CIZIM-2026-12-11 — Mafya Babası konsept sayfası (6 kare, şeffaf); ai_review_evidence/MAFYA-CIZIM-2026-12-11/onizleme.jpg. Bekleyen: kullanıcı kabulü, sonra oyun içi poz sayfaları.
TESLIM_HAZIR: MAFYA-CIZIM-v2-2026-12-11 — Mafya Babası yüzü Amca'dan ayrıştırıldı (yuvarlak yüz, küçük burun, amber gözlük); ai_review_evidence/MAFYA-CIZIM-2026-12-11/onizleme-v2.jpg. Bekleyen: kullanıcı kabulü.
TESLIM_HAZIR: MAFYA-CIZIM-v3-2026-12-11 — Mafya Babası İtalyan mafyası görünüşünde; ai_review_evidence/MAFYA-CIZIM-2026-12-11/onizleme-v3.jpg. Bekleyen: kullanıcı kabulü.
TESLIM_HAZIR: MAFYA-KABUL-2026-12-11 — kullanıcı Mafya Babası v3 görünüşünü kabul etti; sıradaki adım 3 poz sayfası (9 şarj, 6 uçuş, düşüş + iki adam), her biri 1 üretim, onay bekliyor.
TESLIM_HAZIR: APPSTORE-ON-KONTROL-2026-12-11 — App Store ön kontrolü (yalnız rapor): 1 ret riski (SDWebImage gizlilik dosyası), 5 uyarı; ai_review_evidence/APPSTORE-ON-KONTROL-2026-12-11/PREFLIGHT_REPORT.md. Bekleyen: düzeltme onayı, App Store Connect girişi.
TESLIM_HAZIR: MAFYA-POZ-2026-12-11 — Mafya Babası şarj/uçuş/düşüş sayfaları çizildi; ai_review_evidence/MAFYA-POZ-2026-12-11/onizleme-*.jpg. Bekleyen: kullanıcı kabulü (şarjda çift keman kutusu kusuru), sonra kesim + kod.
TESLIM_HAZIR: APPSTORE-ON-KONTROL-DUZELTME-2026-12-11 — SDWebImage gizlilik dosyası (kaynaktan derleme), Face ID metni kaldırıldı, Ekran Süresi satın alma kısıtı; derleme bekliyor.
TESLIM_HAZIR: MAFYA-KOD-2026-12-11 — Mafya Babası seçilebilir karakter: kalıcı satın alma (byzantion.karakter.mafya) + geri yükleme, kendi kareleri, keman kutusu + iki adam düşüş sahnesi; ai_review_evidence/MAFYA-KOD-2026-12-11/. Bekleyen: App Store Connect'te ürünü kullanıcı açacak; telefonda/Sandbox denemesi.
KARAR: MAFYA-FIYAT-2026-12-12 — Mafya Babası (byzantion.karakter.mafya) fiyatı 79,99 TL. Fiyatı kullanıcı App Store Connect'te ürünü açarken girecek; kodda fiyat yok, mağazadan gelir.
TESLIM_HAZIR: CADI-KOD-2026-12-12 — Süpürgeli Cadı seçilebilir karakter: kalıcı satın alma (byzantion.karakter.cadi) + geri yükleme, kendi kareleri, süpürge çarpması + süzülen şapka düşüş sahnesi; ai_review_evidence/CADI-KOD-2026-12-12/. Bekleyen: App Store Connect'te ürünü kullanıcı açacak (fiyat kararı yok); telefonda/Sandbox denemesi.
KARAR: CADI-FIYAT-2026-12-12 — Süpürgeli Cadı (byzantion.karakter.cadi) fiyatı 79,99 TL (Mafya ile aynı). Fiyatı kullanıcı App Store Connect'te ürünü açarken girecek; kodda fiyat yok, mağazadan gelir.
TESLIM_HAZIR: KORSAN-KOD-2026-12-12 — Korsan seçilebilir karakter: kalıcı satın alma (byzantion.karakter.korsan) + geri yükleme, kendi kareleri, cama yapışan hazine haritası + kaçan papağan düşüş sahnesi; ai_review_evidence/KORSAN-KOD-2026-12-12/. Bekleyen: App Store Connect ürünü (fiyat kararı yok); telefonda/Sandbox denemesi.
KARAR: KORSAN-FIYAT-2026-12-12 — Korsan (byzantion.karakter.korsan) fiyatı 79,99 TL (Mafya ve Cadı ile aynı). Fiyatı kullanıcı App Store Connect'te ürünü açarken girecek; kodda fiyat yok, mağazadan gelir.
TESLIM_HAZIR: DISKO-KOD-2026-12-12 — Diskodan Çıkamayan Dansçı seçilebilir karakter: kalıcı satın alma (byzantion.karakter.disko) + geri yükleme, kendi kareleri, cama yapışıp dönen disko topu + camda dönen ışıklar + süzülen gözlük düşüş sahnesi; karakter listesi kayar. ai_review_evidence/DISKO-KOD-2026-12-12/. Bekleyen: App Store Connect ürünü (fiyat kararı yok); telefonda/Sandbox denemesi.
KARAR: DISKO-FIYAT-2026-12-12 — Diskodan Çıkamayan Dansçı (byzantion.karakter.disko) fiyatı 79,99 TL (Mafya, Cadı ve Korsan ile aynı). Fiyatı kullanıcı App Store Connect'te ürünü açarken girecek; kodda fiyat yok, mağazadan gelir.
ACIK_RISK: ELEVENLABS-LISANS-2026-12-12 — (2026-12-13 düzeltme) Hesap şu an Starter (faturalar: 28 Eyl $7,20 Starter, 28 Eki $0 Free, 12 Ara 16:43 $7,20 Starter yeniden). Tam isabet A3 5 Aralık'ta, Free aralığında (28 Eki-12 Ara) üretildi; Free ses efektleri tabloda "Personal use only", Starter'a dönüşün eski üretimleri kapsayıp kapsamadığı koşullar okunmadan bilinmiyor (hukuki görüş değil). 12 Ara 16:43 sonrası adaylar Starter'da. Güvenli yol: A3 yerine Starter'da üretilmiş bir tam isabet adayı seçmek (deneme modu yuva 1). Kanıt: ai_review_evidence/KARAKTER-SES-2026-12-12/korsan/ISTEMLER.md.
TESLIM_HAZIR: SES-DENEME-SIM (2026-12-13) — aday sesler simülatörde oyunda denenebilir (EXPO_PUBLIC_SES_DENEME=1, alttaki panel). Bekleyen: kullanıcının yuva yuva seçimi; sonra seçilenler kalıcı bağlanır, deneme modu ve assets/sounds/deneme silinir.
KARAR: KORSAN-PAPAGAN-GAZ (2026-12-13) — Kullanıcı papağan çığlığının 1. adayını seçti: Korsan zıplarken osuruk yerine papağan bağırır, şarj arttıkça kısa/orta/uzun. Korsan'da hiç osuruk sesi yok (yıldırım pıt'ı dahil). Kalan Korsan yuvaları (iniş, cama çarpma, düşüş) ve tam isabet seçimi bekliyor.
KARAR: KORSAN-KISIK-KEDI (2026-12-13) — Kullanıcı: "papağının sesi çok basınca kısılsın ... kedi sadece amcada kalsın". Korsan aşırı basınca (Amca'nın pislendiği an) pislenme yok, papağanın sesi kısılır (papagan-kisik.wav, 4 aday deneme panelinde). Rehber kedi yalnız Amca'da. "Papağan yanına düşer / Korsan'ı bırakır" görseli yeni çizim ister, onay bekliyor.
TESLIM_HAZIR: KORSAN-PAPAGAN-EDITOR — 3 editör 5/5/5; ses süreleri kısaltıldı, şarjla yükseliyor, inişte kesiliyor; Korsan'da gaz bulutu yok, aşırı basış yazısı "Sesi kısıldı! 🦜". Bekleyen: "papağan uçup Korsan'ı bırakır" görseli (Kıvılcım onayı). ai_review_evidence/KORSAN-PAPAGAN-EDITOR-2026-12-13/RAPOR.md
TESLIM_HAZIR: KORSAN-YALNIZ (2026-12-13) — Kullanıcı: "korsan zıplarken de papağan da uçsun kulenin üstüne varınca omzuna konsun" + "büyük papağan geçişini kaldır". Her zıplayışta papağan uçar, inişte konar; düşüşte uçup gider; oyun sonu büyük geçiş yok. Telefonda denenmedi.
TESLIM_HAZIR: PAZARLAMA-2026-12-12 — pazarlama + oyun içi satış raporu (reports/Oyun pazarlaması ve oyun içi satış.md) ve App Store sayfa metni taslağı (ai_review_evidence/PAZARLAMA-2026-12-12/APP-STORE-METIN.md); bekleyen kararlar: uygulama adı, gizlilik/destek adresi, paket fiyatı, Apple Ads testi.
TESLIM_HAZIR: PUAN-ISTE-2026-12-12 — App Store puan penceresi: serbest modda yeni rekordan sonra (en az 8 oyun, 120 günde bir, oyun ortasında açılmaz); src/game/puanIste.ts, kanıt ai_review_evidence/PUAN-ISTE-2026-12-12/; iksir tanıtım yazısı düzeltildi; bekleyen karar yok.
TESLIM_HAZIR: APPSTORE-DESTEK-SAYFASI-2026-12-12 — https://urazonturk-web.github.io/byzantion-destek/ yayında; menüde 'Destek ve gizlilik' bağlantısı. Bekleyen: App Store Connect URL alanları.
TESLIM_HAZIR: OYUNSONU-IGNE-UYGULAMA-2026-12-12 — oyun sonu iğne/rekor/arkadaş sözleri, tekrarsız; normal sürümde açık (2026-12-13). Bekleyen: TestFlight derlemesi, yaş anketi.

RED: CADI-KAZAN + DISKO-CEKET (2026-12-13) — Kullanıcı: "cadı kazanında olmayan kazanın durduğu yer çok saçma olmuş. kazanı kaldırıp başka senaryo yazalım. dansıçıda olmamış". Cadı ve Dansçı için yeni senaryo gerekiyor. Ders: eşlikçi/eşya karakterden kopuk duramaz.
KARAR: KARAKTER-GAZ-YOK (2026-12-13) — Gaz bulutu ve pislenme yalnız Amca'da. Kullanıcı: "tamam aynı şekilde diğer karakterlirin görsellerini de düzenleyelim".

KARAR: MAFYA-CANTA (2026-12-13) — Mafya'nın bileğine kelepçeli çanta; şarjda mavi-kırmızı halka, aşırı basışta çanta patlar ve çok para arkaya dökülür ("Mallar gitti!"), düşüşte camda banknot. Kullanıcı: "Evet, ilerle", "Evet, 3 görsel üret", "çantadan çok para dökülsün bir iki tane değil". Fizik değişmedi. Kanıt: ai_review_evidence/MAFYA-CANTA-2026-12-13/.
KARAR: MAFYA-TOPLA (2026-12-13) — Mafya düşüş sahnesinde adamlar camdaki parayı toplar (biri koparıp cebine sokar, öbürü tomar sayar). Kullanıcı: "Evet, para toplama görselini üret". Kanıt: ai_review_evidence/MAFYA-TOPLA-2026-12-13/.

KARAR: CADI-CALI (2026-12-13) — Cadı'nın çalısı ayrı parça: şarjda döner ve açılır (kapalı/yarım etek/disk), aşırı basışta tutuşur ("Yaktın süpürgeyi!"), inişte yanık kalır, düşüşte cama çalı çakılır. Kullanıcı: senaryo "Evet, ilet", görsel "Evet, üret". Fizik değişmedi. Kanıt: ai_review_evidence/CADI-CALI-2026-12-13/.

KARAR: CADI-DUSUS (2026-12-15) — Cadı düşüşte süpürgenin altında ters döner, bırakır, baş aşağı düşer; cama süpürgenin tamamı fırlar. Kullanıcı fikri, görsel "Evet, üret".
KARAR: DISKO-PIST (2026-12-15) — Dansçı ayakkabısına pistten sökülmüş kare takılı: şarjda topuk/diz, aşırı basışta iki ayak aynı kareye yapışır ("Sök şunu ayağımdan."), düşüşte kareyi göğsüne bastırır. Kullanıcı: "Dansçı için pist karesi olsun bi bakalım", görsel "Evet, üret". Fizik değişmedi.

TESLIM_HAZIR: TANITIM-2026-12-15 — reklamsız tanıtım paketi: ai_review_evidence/TANITIM-2026-12-15/TANITIM-METINLERI.md ve TANITIM-GORSEL-2026-12-15/ (mağaza görselleri, klipler diskte); bekleyen: App Store Connect girişleri ve video paylaşımı için kullanıcı onayı.
RED: DISKO-PIST (2026-12-15) — Kullanıcı: "dansçının ayağının altındaki nedir saçma olmamış mı?" → "Kareyi tamamen kaldır", "başka bir şey bulun dansçı için". Ayaktaki ışıklı kare valiz/kutu gibi okundu, 70 px'te seçilmedi. Dansçı eski hâline döndü. Ders: ayakkabı altı gibi küçük yerdeki eşya okunmuyor; şaka siluette büyük bir parçadan çıkmalı.
KARAR: DISKO-PERUK (2026-12-15) — Dansçı için yeni senaryo "Peruk": afro takma, altı kel. Kullanıcı: "Peruk (Recommended)", görsel "Evet, üret", "Evet, bağla". Şarjda afro kabarır, aşırı basışta peruk uçar ve kel uçar ("Peruğum gitti!"), düşüşte peruk cama yapışır. Fizik değişmedi. Kanıt: ai_review_evidence/DISKO-TUR3-2026-12-15/.
KARAR: DISKO-PERUK-KABUL (2026-12-15) — Kullanıcı Dansçı peruğunu kabul etti: "Kabul, commit et". Karakter listesi App Store görseli yeni açıklamayla (iPhone + iPad) commit edildi.
KARAR: YAYIN-BEKLESIN (2026-12-15) — Kullanıcı: "test aşamasını daha bitirmeyelim daha ekleyeceğim şeyler var. oyunu yayımlama aşamasına geçmeyelim". App Store Connect sayfa girişleri, yaş anketi, öne çıkarma başvurusu, ön sipariş ve inceleme gönderimi bekliyor; tanıtım paketi hazır duruyor.
TESLIM_HAZIR: DISKO-PERUK (2026-12-15) — kabul (Oyun yöneticisi aracılığıyla: "Kabul, commit et"); commit d0abcfe + açıklama 946f34b. Bekleyen: Dansçı sesleri (ses çalışması).
TESLIM_HAZIR: KARAKTER-SES-PAKET (2026-12-15) — osuruk yalnız Amca'da (Mafya/Cadı/Dansçı şimdilik sessiz zıplar); her biri için zıplama + aşırı basış, 4'er ElevenLabs adayı simülatör deneme panelinde (yuva 1-6) ve ai_review_evidence/KARAKTER-SES-2026-12-12/paket/DINLE/index.html. Telefona deneme paketi kuruldu (SES_DENEME=1, MAFYA_ACIK=1). Bekleyen: kullanıcının aday seçimi, sonra kalıcı bağlama.
TESLIM_HAZIR: SES-DENEME-KALDIR (2026-12-16) — ses deneme paneli ve modu kaldırıldı; Mafya/Cadı/Dansçı/Amca/Korsan/Tam isabet kalıcı sesleri yerinde; paket ~4,9 MB küçüldü (213.644 → 208.688 KB). Adaylar ai_review_evidence/KARAKTER-SES-2026-12-12/paket/adaylar/. Seçilmeyen: Tam isabet 5 aday, papağan çığlığı/kısılır adayları. Telefona kuruldu ve açıldı (Uraz III, MAFYA_ACIK=1, deneme modu yok).
TESLIM_HAZIR: TANITIM-KARAKTER-2026-12-16 — mağaza karakter listesi görseli (iPhone 6.9 ve iPad 13) Mafya "polis gelir" yazısıyla yeniden çekildi; ai_review_evidence/TANITIM-GORSEL-2026-12-15/appstore/*/04-karakterler.png.
- KARAR: CADI-ACIKLAMA (2026-12-16) — Kullanıcı: "Evet, değiştir". Cadı kart açıklaması "Fazla basarsan yanar." yerine "Fazla basarsan ekranı büyüler." (BÜYÜ HATASI ekranına uygun). Mağaza karakter listesi görselleri yeniden çekildi.
TESLIM_HAZIR: CADI-ACIKLAMA-2026-12-16 — src/game/karakter.ts Cadı açıklaması + appstore/*/04-karakterler.png yeniden çekim.
TESLIM_HAZIR: EDITOR-PUAN-2026-12-16 — beş editör puanlaması ve sentez raporu: ai_review_evidence/EDITOR-PUAN-2026-12-16/RAPOR.md (ortalama 6,5/10); hangi düzeltmelerin yapılacağı kullanıcı kararı bekliyor.
TESLIM_HAZIR: EDITOR-DUZELTME-2026-12-16 — gaz lakabı yalnız Amca, satın alma silinme koruması, geri yükleme/fiyat hata mesajları, eski tanıtım metinleri (61f53a7); ses düzeyleri ses oturumunda; skor/mekanik önerileri kullanıcı kararı bekliyor.
TESLIM_HAZIR: SES-DUZEY-2026-12-16 — ses düzeyleri dengelendi (VOLUME tablosu + 5 dosya yeniden seviye); etkin düzey farkı 15,5 → 8 LU, uzun zıplama artık kısadan yüksek (Mafya, Amca, Cadı). Ölçüm: ai_review_evidence/SES-DUZEY-2026-12-16/NOT.md. Dinlenmedi; simülatör derlemesi o an başka oturumun yarım çay kartı silme işi yüzünden kırıktı, dosyalar afinfo ile doğrulandı.
- KARAR: CAY-KALDIR (2026-12-16) — Kullanıcı: "çay ısmarlama işini kaldıralım". Çay bahşişi oyundan tamamen çıkarıldı.
TESLIM_HAZIR: CAY-KALDIR-2026-12-16 — çay ısmarlama kodu ve görselleri silindi; destek sayfası yerelde güncel, push için kullanıcı onayı bekliyor; App Store Connect ürünleri yayından önce kaldırılmalı.
- KARAR: ONIZLE-KIVAM (2026-12-17) — Kullanıcı: "Evet, senin sıranla başla". Tam kıvam bonusu inişte; iksir rengi parmak kalkınca sabit; tam isabet yazısı ilk isabet + 3'lü seri; karakter kartında Önizle.
TESLIM_HAZIR: ONIZLE-KIVAM-2026-12-17 — karakter kartında Önizle, tam kıvam inişte, tam isabet yazısı, iksir rengi sabit; kanıt ai_review_evidence/ONIZLE-KIVAM-2026-12-17/. Bekleyen kullanıcı kararı: tam isabet sesi seçimi (16 aday).
- KARAR: TAM-ISABET-MARIMBA (2026-12-17) — Kullanıcı tam isabet sesi için "marimba 2" seçti.
TESLIM_HAZIR: TAM-ISABET-MARIMBA-2026-12-17 — tam isabet merdiveni marimba 2 ile değiştirildi (assets/sounds/tam/); düzey aynı (−15,5 LUFS). Cihazda dinlenmedi.
TESLIM_HAZIR: GEMINI-SES-2026-12-17 — 47 oyun sesi Gemini 3.5 Flash'a dinletildi, ffmpeg ile çapraz kontrol; rapor ai_review_evidence/GEMINI-SES-2026-12-17/rapor.md. Bekleyen karar: disko-asiri sönüm ve mafya-asiri −1 dB düzeltmesi.
TESLIM_HAZIR: SES-DUZELTME-2026-12-17 — disko-asiri sönümlü bitiyor, mafya-asiri kırpılması giderildi (düzey VOLUME ile aynı); kanıt ai_review_evidence/GEMINI-SES-2026-12-17/duzeltme/. Cihazda dinlenmedi.
TESLIM_HAZIR: TEST-BOT-2026-12-17 — bayraklı test botu (src/game/testBot.ts, app/index.tsx; EXPO_PUBLIC_TEST_BOT=1); simülatör: kusursuz 40/40, ±40 ms sapmada ort 0,7 skor; zorluk kararı kullanıcıda.
TESLIM_HAZIR: TEST-BOT-PENCERE-2026-12-17 — kule kule iniş penceresi (ai_review_evidence/TEST-BOT-2026-12-17/sim_inis_penceresi.cjs): pencere ~70 ms sabit, ±20 ms sapmada beklenen skor ~11, ±40 ms'de ~1,7; zorluk değişikliği kararı kullanıcıda.
TESLIM_HAZIR: TIRMANIS-TAVANI-2026-12-17 — dar pencereli kuleler seyrekleşti (CONFIG.maxClimb 220; en dar pencere ~5 ms -> ~30 ms); ortalama oyuncu skoru değişmedi, genel pencere genişletme kararı kullanıcıda.
KARAR: 2026-12-17 kullanıcı "dar kuleleri seyrekleştir" -> yukarı tırmanış tavanı 220 px (iniş serbest).
TESLIM_HAZIR: TESTFLIGHT-36 — build 36 TestFlight'a yüklendi (2026-12-17; tırmanış tavanı, ses düzeltmeleri, test botu kapalı); Arkadaşlar grubuna ekleme kullanıcı kararı bekliyor.
TESLIM_HAZIR: TESTFLIGHT-36-ARKADASLAR — build 36 Arkadaşlar grubunda, durum Testing (2026-12-17); testçilere bildirim gitti. Bekleyen: zorluk/takılma geri bildirimi.
TESLIM_HAZIR: ZORLUK-EGRISI-SIM-2026-12-17 — ilk 3 durağı kolaylaştırma simülasyonu (ai_review_evidence/ZORLUK-EGRISI-2026-12-17/): orta oyuncu beklenen skoru bugün 3,5, A+B 8,1, A2+B 10,2; senaryo seçimi kullanıcıda.
TESLIM_HAZIR: KOLAY-BASLANGIC-DENEME-2026-12-17 — A+B (ilk 3 durak geniş ve yakın kule) EXPO_PUBLIC_KOLAY_BASLANGIC bayrağıyla oyunda; bot ±20 ms ort. 27 (önce 6,3), ±30 ms ort. 10,6; normal sürüme açma kararı kullanıcıda.
KARAR: 2026-12-17 kullanıcı "A+B (orta)" -> ilk 3 durak kule x1.5/1.3/1.15, boşluk x0.7/0.8/0.9 (bayraklı deneme).
TESLIM_HAZIR: TESTFLIGHT-37-KOLAY-BASLANGIC — build 37 (kolay başlangıç açık) Arkadaşlar grubunda, durum Testing (2026-12-17); bekleyen: testçi geri bildirimi, sonra bayrağı kalıcı açma kararı.
TESLIM_HAZIR: DANSCI-MAFYA-KAYBOLMA-2026-12-17 — kök neden bayat görsel maskesi (Fabric geri dönüşümü); tüm RN görselleri NoClipImage'e geçti; bot denemesi gövdesiz siluet 29/93 -> 0/105 (ai_review_evidence/DANSCI-MAFYA-KAYBOLMA-2026-12-17/); telefonda denenmedi.
TESLIM_HAZIR: TESTFLIGHT-38 — build 38 (kaybolma düzeltmesi + kolay başlangıç) Arkadaşlar grubunda, durum Testing (2026-12-17); bekleyen: testçi geri bildirimi.
TESLIM_HAZIR: PAKET-BOYUTU-2026-12-17 — 192 karakter PNG yarı boyut; paket zip 210→133 MB (App Store ~150 MB beklenir); ai_review_evidence/PAKET-BOYUTU-2026-12-17/; telefonda bakılmadı, TestFlight'a gönderilmedi.
TESLIM_HAZIR: YAZI-CAKISMA-2026-12-17 — kural bandı durak levhası kalkınca çıkıyor (app/index.tsx showKural).
TESLIM_HAZIR: SIM-BETIK-ONARIM-2026-12-17 — 6 eski simülasyon betiği stops.ts eklenerek onarıldı, hepsi geçiyor.
TESLIM_HAZIR: TESTFLIGHT-39 — build 39 (paket 150 MB + yazı çakışması düzeltmesi) Arkadaşlar grubunda, durum Testing (2026-12-17); bekleyen: testçi geri bildirimi (karakter netliği).
KARAR: SES-REKOR-PAPAGAN (2026-12-18) — kullanıcı "Rekor A, papağan A": yeni rekora marimba merdiveni + rekor sesi, papağan tizliği −4 dB.
TESLIM_HAZIR: SES-REKOR-PAPAGAN — ai_review_evidence/SES-REKOR-PAPAGAN-2026-12-18/RAPOR.md; telefonda dinleme bekliyor.
KARAR: KARAKTER-LAKAP (2026-12-18) — kullanıcı lakap taslağı için "olduğu gibi girsin"; Mafya/Cadı/Korsan/Dansçı'ya kendi kapıda/rekor/sakin lakapları, "vapur kıskandıran" → "şoför kıskandıran".
TESLIM_HAZIR: KARAKTER-LAKAP — src/game/amcaSesi.ts, test ai_review_evidence/KARAKTER-LAKAP-2026-12-18/test_lakap.cjs; iç ses ve Hanım satırlarındaki "vapur" için kullanıcı kararı bekleniyor.
KARAR: METIN-SADE (2026-12-18) — kullanıcı "olduğu gibi girsin": lakaplar tek kelime, hava/kartpostal/menü/ipucu/paylaşım metinleri sade; Paskalya menüden kalktı.
TESLIM_HAZIR: METIN-SADE — ai_review_evidence/METIN-SADE-2026-12-18/taslak.md; kapalı özelliklerin metinleri bu turda elden geçmedi.
KARAR: KART-USKUDAR (2026-12-18) — kullanıcı "Evet, girsin": Üsküdar kartpostalı martısız, Amca bayat simide bakıyor.
TESLIM_HAZIR: KART-USKUDAR — assets/postcards/v2/kart-02.jpg, ai_review_evidence/KART-USKUDAR-2026-12-18/karsilastir.jpg.
TESLIM_HAZIR: TESTFLIGHT-40 — build 40 yüklendi (ses, lakap, sade metin, Üsküdar kartı); Arkadaşlar grubuna ekleme Apple işlemesinden sonra.
KARAR: TAM-ISABET-OLCUM (2026-12-18) — kullanıcı "Olduğu gibi kalsın": perfectTolerance ±22 değişmedi (ölçüm: isabetli inişlerin %30'u tam isabet, her genişlikte ~24 ms pencere).
TESLIM_HAZIR: TAM-ISABET-OLCUM — ai_review_evidence/TAM-ISABET-OLCUM-2026-12-18/cikti.txt; değişiklik yok.
TESLIM_HAZIR: TESTFLIGHT-40-GRUP — build 40 Arkadaşlar grubunda (Testing), not ve görüş ricasıyla.
TESLIM_HAZIR: VIDEO-DENEME — Mafya/polis deneme videosu üç altyazı tarzıyla, ai_review_evidence/VIDEO-DENEME-2026-12-18/cikti/; kullanıcı tarz seçecek.
TESLIM_HAZIR: EDITOR-PUAN-2026-12-18 — ikinci tur puan (ortalama 7,0) ve altyazı önerileri, ai_review_evidence/EDITOR-PUAN-2026-12-18/RAPOR.md; kullanıcı altyazı ve düzeltme sırası seçecek.
TESLIM_HAZIR: ALTYAZI-AJANI — .claude/skills/altyazi-ajani/ + ilk deneme ai_review_evidence/ALTYAZI-AJANI-2026-12-19/yargi.md; kullanıcı örnek ekleyecek.
TESLIM_HAZIR: VIDEO-DENEME-4 — doğal inişli tanıtım videosu, ai_review_evidence/VIDEO-DENEME-2026-12-18/cikti/mafya-polis-dogal.mp4 (diskte); kullanıcı beğenisi bekleniyor.
TESLIM_HAZIR: AMCA-YAZI/VIDEO-DENEME-5 — 9 "amca" yazısı karakterden bağımsız oldu; Amca reklam videosu cikti/amca-terlik-dogal.mp4 (diskte); AMCA-SENDELEME önizlemesi kullanıcı kabulü bekliyor.
TESLIM_HAZIR: SENDELEME-HEPSI — Amca sendeleme (normal+kış) oyunda (9d465c3); 4 karakterin normal+kışlık sendeleme sayfaları ai_review_evidence/SENDELEME-HEPSI-2026-12-20/ (bağlanmadı); kullanıcı kabulü bekleniyor.
TESLIM_HAZIR: SENDELEME-HEPSI — 5 karakterin normal sendelemesi ve Amca kışlık sendelemesi oyunda; 4 karakterin kışlık sayfaları kendi kış takımları için bekliyor.
TESLIM_HAZIR: MEVSIM-KIYAFET — Mafya, Cadı, Korsan, Dansçı kış/yağmur/pijama takımları oyunda (ai_review_evidence/MEVSIM-KIYAFET-2026-12-21/onizleme-*.jpg, sim-mevsim.jpg); telefonda deneme bekliyor.
KARAR (2026-12-21): MEVSIM-KIYAFET takımları kullanıcı tarafından kabul edildi ("Hepsi tamam").
TESLIM_HAZIR: TESTFLIGHT-41 — build 41 App Store Connect'e yüklendi (mevsim takımları, sendeleme); Apple işlemesi ve Arkadaşlar grubuna ekleme bekliyor.
TESLIM_HAZIR: TESTFLIGHT-41-GRUP — build 41 Arkadaşlar grubuna notla eklendi, beta incelemesinde.
TESLIM_HAZIR: SENDELEME-TELEFON-2 — kenar %12–15/%85–88 boşluğu ve k ezilmesi giderildi, her kenar inişinde sendeleme (app/index.tsx, AI_REVIEW.md); telefonda görmek için TestFlight 42 onayı bekliyor.
TESLIM_HAZIR: TESTFLIGHT-42 — kenar sendeleme düzeltmesi TestFlight 42'de, Ekip + Arkadaşlar (inceleme bekliyor); telefonda kullanıcı kontrolü bekliyor.
TESLIM_HAZIR: SENDELEME-UZUN — sendeleme ~2 s'ye uzatıldı (hareket.ts), simülatörde tam görüldü; telefon için TestFlight 43 onayı bekliyor.
TESLIM_HAZIR: TESTFLIGHT-43 — ~2 s sendeleme TestFlight 43'te, Ekip + Arkadaşlar (inceleme); telefonda kullanıcı kontrolü bekliyor.
TESLIM_HAZIR: TESTFLIGHT-44-KILITSIZ — karakterler kilitsiz build 44 yalnız Ekip'te; karakter ürünleri ASC'de yok (asıl çözüm kullanıcı kararı bekliyor).
TESLIM_HAZIR: GELIR-SUREKLI-2026-12-21 — karakter sonrası gelir raporu ai_review_evidence/GELIR-SUREKLI-2026-12-21/RAPOR.md; bekleyen: ilk ucuz ürün seçimi ve 3 karar.
TESLIM_HAZIR: KARAKTER-URUN-ASC — 4 karakter ürünü ASC'de ₺79,99 hazır (incelemeye gönderilmedi); bekleyen: bayraksız TestFlight build'iyle satın alma denemesi, eski çay taslaklarının silinmesi kararı.
KARAR: KARAKTER-FIYAT-199 (2026-12-21) — Kullanıcı: "karakterleri 199 tl yapalım". Mafya, Cadı, Korsan, Dansçı App Store Connect fiyatı ₺79,99 → ₺199,99 (Global Price Change, hemen geçerli; taban Türkiye; Apple sonrası net ≈ ₺134,58). Önceki *-FIYAT-2026-12-12 kararlarının yerine geçer. Kodda fiyat yok.
TESLIM_HAZIR: TESTFLIGHT-45-KILITLI — kilitli karakterli build 45 TestFlight Ekip grubunda; bekleyen: telefonda satın alma denemesi ve Arkadaşlar onayı.
TESLIM_HAZIR: TESTFLIGHT-45-ARKADASLAR — build 45 (kilitli, 199,99 TL) Arkadaşlar grubuna eklendi; ASC: Testing, EK+AR, 9 davet (2026-12-21); bekleyen karar yok.
TESLIM_HAZIR: KARAKTER-FIYAT-EKSIK — KarakterKart'ta tek ürün fiyatsız kalınca da 'Tekrar dene' çıkıyor (AI_REVIEW.md); bekleyen karar yok.
TESLIM_HAZIR: SATIS-ANI — 3. düşüşten sonra oturumda bir kez '▶ Cadı nasıl düşer?' → karakter kartı önizleme açık (AI_REVIEW.md); cihazda denenmedi.
TESLIM_HAZIR: GOLGE-IS-BIRAKTI — gölge düşüş sahnesi + kart satırı + karakter kartında ürün satırı (AI_REVIEW.md, ai_review_evidence/GOLGE-2026-12-22/); bekleyen karar: App Store Connect'te byzantion.dusus.golge ürününü 39,99 TL açmak.
TESLIM_HAZIR: GOLGE-CIZIM — Kıvılcım'ın gölge çizimi oyuna bağlandı (assets/characters/golge/, AI_REVIEW.md GOLGE-CIZIM); bekleyen karar: App Store Connect'te byzantion.dusus.golge ürününü 39,99 TL açmak.
TESLIM_HAZIR: GOLGE-URUN-ASC — byzantion.dusus.golge App Store Connect'te açıldı (₺39,99, 175 ülke, Apple ID 6850610609); bekleyen karar: gölgeyi telefonda denemek için yeni TestFlight build'i.
TESLIM_HAZIR: DEVAM-HAKKI-GORUS — 39 TL devam hakkı için iki editör görüşü (ai_review_evidence/DEVAM-HAKKI-2026-12-22/RAPOR.md); bekleyen karar: yapılsın mı, hangi biçimde.
KARAR (2026-12-22): Devam hakkı (39 TL / paket) şimdilik yapılmıyor. Kullanıcı: "Şimdilik yapma". Gerekçe ve seçenekler: ai_review_evidence/DEVAM-HAKKI-2026-12-22/RAPOR.md.
TESLIM_HAZIR: TESTFLIGHT-46 — build 46 (gölge) yüklendi, Ekip'te; bekleyen karar: Arkadaşlar grubuna eklensin mi.
TESLIM_HAZIR: TESTFLIGHT-47 — build 47 (Gölge satırı düzeltmesi) yüklendi, Ekip'te; bekleyen karar: Arkadaşlar grubuna eklensin mi.
TESLIM_HAZIR: YAYIN-ONCESI-DENEME-AYRIMI — paylaşım bağlantısı, canlı yarış oyuncu grubu ve Open-Meteo yedeği artık TestFlight/mağaza kurulumuna göre kendiliğinden ayrılıyor (AI_REVIEW.md); bekleyen karar yok.
TESLIM_HAZIR: TESTFLIGHT-48 — build 48 (TestFlight/mağaza ayrımı) yüklendi, Ekip'te; bekleyen karar: Arkadaşlar grubuna eklensin mi.
TESLIM_HAZIR: YAYIN-KARARI-2026-12-22 — 5 editör puanladı, 5/5 'kısa süre sonra gönder' (mağaza sayfası 1,4/10 tek engel); ai_review_evidence/YAYIN-KARARI-2026-12-22/RAPOR.md; bekleyen karar: gönderim tarihi ve 'yayın beklesin' kuralının kalkması.
TESLIM_HAZIR: DUSUS-SAHNESI-FIKIR-2026-12-22 — 4 karakter için 2'şer düşüş sahnesi fikri (editör + Kıvılcım); ai_review_evidence/DUSUS-SAHNESI-2026-12-22/RAPOR.md; bekleyen karar: hangi fikirler, çizim çağrısı onayı.
TESLIM_HAZIR: CAY-TASLAK-SIL-2026-12-22 — kullanıcı isteğiyle byzantion.cay/demlik/semaver ASC taslakları kalıcı silindi (ürün kimlikleri bir daha kullanılamaz); kalan 5 ürün: 4 karakter + Gölge.
KARAR (2026-12-22): Kullanıcı 'Evet, 28-30 Aralık' — App Store'a ilk gönderim hedefi 28-30 Aralık, elle yayın. Önce: mağaza sayfası, 5 ürün sürüme, yaş/gizlilik formu, build 49, kısa dış test. 'Yayın beklesin' kuralı bu tarihe kadar geçerli.
TESLIM_HAZIR: MAGAZA-SAYFASI-TASLAK — mağaza metinleri ve yeni 04/06 görüntüleri ai_review_evidence/MAGAZA-SAYFASI-2026-12-22/METIN.md; ASC'ye giriş ve telif adı için kullanıcı onayı bekliyor.
TESLIM_HAZIR: MAGAZA-SAYFASI-2 — editör önerileriyle düzeltilen metinler ve 14 görsel, ai_review_evidence/MAGAZA-SAYFASI-2026-12-22/METIN.md; App Store Connect'e giriş ve telif adı için kullanıcı onayı bekliyor.
TESLIM_HAZIR: MAGAZA-METIN-ONAY — metinler dört editörden geçti (9, 9, 9, 8), ai_review_evidence/MAGAZA-SAYFASI-2026-12-22/editor/SONUC.md; 5 küçük kullanıcı kararı bekliyor.
TESLIM_HAZIR: YAYIN-ONCESI-UC-DUZELTME — Cadı satırı, arkadaş izni metni, Türkçe dil kaydı ve yeni 05 görselleri; build 49 onayı bekliyor.
TESLIM_HAZIR: TESTFLIGHT-49 — build 49 yüklendi, push yapıldı (5abba24); Arkadaşlar grubunda, durum Testing.
TESLIM_HAZIR: BUYU-KODES — Cadı kristal küre ve Mafya kodes düşüş sahneleri oyunda, mağaza metni ve 05 görselleri yenilendi (ai_review_evidence/BUYU-KODES-2026-12-23); build 50 onayı bekliyor.
TESLIM_HAZIR: TESTFLIGHT-50 — build 50 yüklendi, push yapıldı (31248fe); Arkadaşlar grubunda, durum Testing.
TESLIM_HAZIR: MAGAZA-TASLAK — mağaza sayfası App Store Connect'te taslak (3 dil, 14 görsel, build 50), incelemeye gönderilmedi; telif adı, iletişim bilgisi, yaş anketi, içerik hakları, fiyat ve ülkeler bekliyor.
TESLIM_HAZIR: MAGAZA-YAS-FIYAT — yaş 13+, içerik hakları, ücretsiz fiyat ve Çin hariç 174 ülke App Store Connect'te taslak; Mac/Vision Pro kararı, Digital Services Act beyanı, telif adı ve iletişim bilgisi kullanıcıda.
TESLIM_HAZIR: MAC-VISION-KAPALI — Mac ve Vision Pro satışı App Store Connect'te kapatıldı; Digital Services Act beyanı, telif adı ve iletişim bilgisi kullanıcıda.
TESLIM_HAZIR: TELIF-ADI — telif satırı App Store Connect'te girildi; Digital Services Act beyanı ve inceleme iletişim bilgisi kullanıcıda.
TESLIM_HAZIR: YAYIN-HUKUK-2026-12-23 — 5 editör yeniden puanladı (oyun 7,0; mağaza 6,4), hukuk taraması ai_review_evidence/YAYIN-HUKUK-2026-12-23/RAPOR.md; bekleyen karar: ad/marka, kapatılacak ülkeler, build 51 düzeltmeleri.
TESLIM_HAZIR: BUILD51-DUZELTME-2026-12-23 — Sıralama uyarısı, deneme dokunuşu kapalı, Cadı küresi, paylaşım kartı, lisans sayfası; kayıt AI_REVIEW.md; bekleyen karar: build 51'i TestFlight'a yükleme.
TESLIM_HAZIR: TESTFLIGHT-51 — build 51 yüklendi, Arkadaşlar grubunda, durum Testing; push yapılmadı. Mağaza taslağında hâlâ build 50 seçili. Bekleyen karar: oyun adı ve kapatılacak ülkeler.
TESLIM_HAZIR: AD-ARAMA-2026-12-23 — yeni ad ön taraması, ai_review_evidence/AD-ARAMA-2026-12-23/RAPOR.md; kısa liste Maalesef (öneri), Damdan Düşen, Stamboul, Çatıda Amca; ad seçimi kullanıcıda.
- 2026-12-23 AD-ARAMA 2. tur: kullanıcı "insanı sinir edici bir ismi olmalı" dedi; kısa liste Sil Bu Oyunu (öneri), Beceremedin, Yine Olmadı, Sana Göre Değil. Rapor aynı dosyada; seçim kullanıcıda.
- 2026-12-23 AD-ARAMA: "Sil Bu Oyunu" reddedildi ("bir çocuk bile söylemeyeceği kadar kötü"). 3. tur kalibrasyon: Müstahak, Beyhude, Sen Bilirsin, Evrak Eksik, Gayet Basit; yön seçimi kullanıcıda.
- 2026-12-23 AD-ARAMA 4. tur: 3. turun hiçbiri tutmadı; kullanıcı yön olarak "Byzantion gibi" seçti. Kısa liste Hebdomon (öneri), Sebastokrator, Psamathia; seçim kullanıcıda.
- 2026-12-23 AD-ARAMA 5. tur (kullanıcı: "daha farklı 10 seçenek sun"): Tekfur (öneri), Anemas, Drungarios, Heptapyrgion, Tzykanisterion, Boukoleon, Kontoskalion, Vlanga, Müneccimbaşı, Mukadderat. Marka araması yalnız Tekfur'da tamam; seçim kullanıcıda.
- 2026-12-23 AD-ARAMA 6. tur (kullanıcı: "bizansla alakalı olacak diye birşey yok"): Husumet (öneri), Muhittin, Feridun, Tantalos, Musibet, İllet, Nobran, Kasvet, Çetrefil; seçim kullanıcıda.
- 2026-12-23 AD-ARAMA: 6. turun tamamı için de "hiçbiri". Liste üretimi durduruldu; kullanıcıya Byzantion'u tutup ilk çıkışta AB ve İngiltere'yi kapatma yolu soruldu. Karar kullanıcıda.
- 2026-12-23 KARAR (kullanıcı: "Evet, Byzantion kalsın"): oyunun adı Byzantion kalıyor; ilk çıkışta 27 AB ülkesi ve İngiltere kapalı.
TESLIM_HAZIR: ULKE-AYARI-2026-12-23 — App Store Connect'te 146 ülke açık, 29 kapalı (27 AB, İngiltere, Çin); ai_review_evidence/AD-ARAMA-2026-12-23/RAPOR.md; Vietnam ve Brezilya kararı kullanıcıda.
TESLIM_HAZIR: ULKE-AYARI-2 2026-12-23 — Vietnam ve Brezilya da kapatıldı (144 açık, 31 kapalı); ai_review_evidence/AD-ARAMA-2026-12-23/RAPOR.md; mağaza taslağında hâlâ build 50 seçili, 51'e geçiş kararı kullanıcıda.
TESLIM_HAZIR: MAGAZA-BUILD51-2026-12-23 — App Store Connect 1.0 taslağında build 50 yerine 51 seçildi ve kaydedildi (kullanıcı: "Evet, 51'i seç"); incelemeye gönderilmedi; telefonda deneme kullanıcıda.
TESLIM_HAZIR: DESTEK-SAYFASI-2026-12-23 — destek ve gizlilik sayfasının yeni taslağı (Türkçe + İngilizce) ai_review_evidence/DESTEK-SAYFASI-2026-12-23/index.html; YAYIMLANMADI. Kullanıcı kararı: yazılacak il, e-postaların silinme süresi (öneri 1 yıl), yayın onayı. DESTEK_EPOSTA yerine yayında mevcut adres konur.
TESLIM_HAZIR: MAGAZA-GAZ-2026-12-23 — gaz bulutu kapatılmış 5 mağaza görselinin yerine bulut açık oyundan yeni kareler ve üç dilde dürüst açıklama satırı, ai_review_evidence/MAGAZA-GAZ-2026-12-23/RAPOR.md; App Store Connect'e giriş için kullanıcı onayı bekliyor.
TESLIM_HAZIR: MAGAZA-GAZ-ASC-2026-12-23 — 5 yeni görsel ve üç dilde açıklama satırı App Store Connect taslağına girildi ve yenilenip kontrol edildi, ai_review_evidence/MAGAZA-GAZ-2026-12-23/RAPOR.md; incelemeye gönderilmedi, gönderim ayrı onay ister.
TESLIM_HAZIR: DESTEK-SAYFASI-SURE-2026-12-23 — kullanıcı kararı: destek e-postaları konu kapandıktan en geç 6 ay sonra silinir; taslak (TR+EN) güncellendi, YAYIMLANMADI. Bekleyen: yazılacak il, yayın onayı.
TESLIM_HAZIR: DESTEK-SAYFASI-IL-2026-12-23 — taslağa il olarak Samsun yazıldı (kullanıcı önerdi, yayın onayıyla kesinleşecek); telefon görüntüsü yenilendi. YAYIMLANMADI.
TESLIM_HAZIR: SON-KONTROL-2026-12-23 — altı editör yeniden puanladı, destek sayfası taslağındaki kapalı meydan okuma metni ve KVKK eksikleri düzeltildi, ai_review_evidence/SON-KONTROL-2026-12-23/RAPOR.md; YAYIMLANMADI. Bekleyen: destek sayfasının yayın onayı, build 51 telefon denemesi.
TESLIM_HAZIR: BUILD52-2026-12-23 — sonuç kartı yazıları, ilk rekor sözü, sıralama kapsamı ve arkadaş izni zamanı düzeltildi, ai_review_evidence/BUILD52-2026-12-23/RAPOR.md; TestFlight'a yüklenmedi. Bekleyen: yükleme onayı, telefonda sıralama ve izin denemesi.
