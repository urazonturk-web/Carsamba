# Hedefli oyun turu — rapor (2026-11-28)
İlk kez proje becerileri kullanıldı: brainstorm, game-feel, level-design, puzzle, prototype-fast (her editör hangilerini kullandığını yazdı). 6 editör × 4 kavram = 24 kavram; her biri birini seçip açtı.

## Seçilen 6 kavram
| Editör | Kavram | Sonsuz modla | Tek cümle |
|---|---|---|---|
| Oyun | **Vapura yetiş** | içinde | Arka planda giden vapurdan önce her iskeleye var; 12 ayaklık tarifeyi damgalat. Kaçırırsan bilet yanar, koşu sürer. |
| Oyuncu | **Kim yaptı?** | içinde | Teyze pencerelerine inince ipucu toplanır; 6 ipucuyla "Hanım'ın terliğini kim aldı?" vakasını çöz, tek suçlama hakkı. |
| Ada | **Çatı sinemasının son gecesi** | yanında | Amca duraklarda dört eski komşuyu davet eder; son çatıda projektör yanar. |
| Kıvılcım | **Kıyı hattını tamamla** | yanında | Her etap haritada bir semti aydınlatır; açılan kıyı kalır. |
| Teknik | **Kartpostalı damgalat** | içinde | Her kartpostalın arkasında 3 damga: vardın, kusursuz in, semte özel şart. Ucuz, 120-180 satır. |
| Arda | **Günün çatı dizisi** | yanında | Her gün aynı işaretli 6-8 kuleyi doğru sırayla geç. Not: kapatılan "Günün haritası" ile çakışıyor. |

## Ortaklaşma
- Üç editör ayrı ayrı "Boğaz'ın ışıkları / kıyı haritası" fikrini buldu: görünür, kalıcı ilerleme.
- Hepsinde düşmek yine koşuyu bitirir; hedef kaybı ayrı ve yumuşaktır.
- Hepsinde ödül anı yalnız arayüzle: damga "TAK", düdük, titreşim; kamera ve fizik aynı.

## Önerim
1. **Vapura yetiş:** Her zıplamaya "hız mı, sağlam iniş mi" kararı ekler, görünür bir rakip getirir. En özgün olanı.
2. **Kim yaptı?:** "Yarın neden açarım" sorusuna en iyi cevap: yarım kalmış bir vaka. Daha uzağa gitmek için ilk gerçek sebep.
3. **Kartpostalı damgalat:** En ucuz temel; 1 ve 2'nin ilerlemesi de damga olarak buraya yazılabilir.
Her biri için editörün önerdiği 1 saatlik deneme (KEEP/KILL ölçütüyle) RAPOR'daki dosyalarda: oyun.md, oyuncu.md, teknik.md.

## Açık sorun
Arda oyunu oynayamadı. agent-device "onay gerekiyor" dedi; Codex'i onaysız çalıştırdığımız için engellendi. Codex'te bu araca onaysız izin verilmesi gerekiyor. Bu bir ayar değişikliği, ayrıca onayın gerekir.

## Arda oynayarak tekrarladı (agent-device onaylandı)
- Ayar: `~/.codex/config.toml` içinde `[mcp_servers.agent-device]` için `default_tools_approval_mode = "approve"`. Yalnız bu araç; kullanıcı onayı "agent device onaylansın".
- Arda "Codex iPhone 17" simülatöründe 15 kez zıpladı, en yüksek puan 14. Harem'e 3 kule kala düştü. Eski cevabı Arda-oynamadan.md.
- Gözlemleri:
  - 0,25-0,35 sn arası basışlar ilerletiyor; süre biraz değişince ya düşüyor ya kuleyi aşıyor, yeni oyuncuya belirsiz geliyor.
  - Düşüş sonrası "biraz erken bırak" ipucu, fazla bastığını düşündüğü anlarda ters düşüyor gibi. Doğrulanmadı; ipucu mantığı kontrol edilmeli.
  - Döngü kısa sürede tekrara biniyor. Manzara ve rastgele kedi/kurukafa olayları "neyi merak edeyim?" sorusuna cevap vermiyor.
  - En çok merak uyandıran an: "Harem'e 3 kule kaldı" sayacı azalırken.
  - Hedef eksikliği iki yerde: koşudan önce "neden bu durağa gidiyorum", durağa varınca "ne açılacak" görünmüyor.
- Seçtiği kavram: **Kıyı rotasını tamamla.** Sıradaki durağı ve orada açılacak mahalle ayrıntısını koşudan ÖNCE göster; düşünce tamamlanan duraklar rota günlüğünde kalır.
- Claude kavramları için yorumu:
  - Vapura yetiş: zaman baskısı ritmi aceleye getirebilir.
  - Kim yaptı?: cevap yalnız metinse oynanıştan kopar.
  - Kartpostalı damgalat: tek başına damga toplama işine dönebilir.
