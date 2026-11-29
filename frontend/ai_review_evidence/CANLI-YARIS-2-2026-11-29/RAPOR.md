# CANLI YARIŞ 2. aşama: Game Center ile gerçek rakip (2026-11-29)

Kurallar değişmedi (GAME_STUDIO.md "KARAR — Canlı yarış kuralları"). Fizik, kamera, kule üretimi, config.ts / jump.ts / landing.ts / procedural-course.ts / reference-course.ts dokunulmadı. Yeni görsel yok, yeni paket yok.

## Ne değişti

| Dosya | Değişiklik |
|---|---|
| `modules/byzantion-gamecenter/ios/ByzantionGameCenterModule.swift` | GKMatch eklendi: `multiplayerRestricted()`, `findMatch(mode, timeoutMs)` (`invite` = Apple davet ekranı, yalnız davet, 2 kişi; `auto` = ekransız `GKMatchmaker.findMatch` + kendi 30 sn süremiz, dolunca `cancel()`), `cancelFind()`, `sendData(base64, reliable)`, `disconnect()`. Olaylar: `onMatchData {from, data}`, `onPlayerState {id, state}`, `onMatchError`, `onMatchFound`. Davet kabulü: mevcut `TurnListener`'a `player(_:didAccept:)` eklendi → `GKMatchmakerViewController(invite:)` açılır, maç kurulunca `onMatchFound`. `playerGroup = 9001` (TestFlight mağaza oyuncularıyla eşleşmesin). `shouldReinviteDisconnectedPlayer` = true. Ekranlar `currentViewController()` ile, her şey ana kuyrukta. Maç "bulundu" ancak iki oyuncu bağlanınca (`expectedPlayerCount == 0`) bildirilir. |
| `modules/byzantion-gamecenter/src/index.ts` | JS sarmalayıcılar: `realMatchAvailable`, `multiplayerRestricted`, `findMatch`, `cancelFind`, `sendData`, `disconnect`, `onRealMatch(...)`. Eski ikilide sessizce "yok" döner. |
| `src/game/canli-ag.ts` (yeni, saf) | Mesajlar (hepsi güvenilir/reliable, küçük JSON → base64): HELLO `{v, ad}`, PING/PONG, START `{tohum, ms}`, EV `[t, tür, kule, oran*1000]`, DURUM (hakem kararı), SON `{bitti|vazgecti}`. Gelen her mesaj tür ve aralık denetiminden geçer (kule 0..500, oran −1000..2000, t ≤ 1 saat, tohum uint32, ad ≤ 32 karakter, denetim karakterleri atılır, veri ≤ 4096). Hakem adımı (`hakemAdim`) ve misafir uygulaması (`misafirUygula`, bakış çevirisi). Hermes'e güvenmeden kendi base64 + UTF‑8 kodlaması. |
| `src/game/canli.ts` | `CANLI_TEST_RAKIP` sabiti kaldırıldı; yerine `CANLI_TEST_RAKIP_IZIN = __DEV__` (test rakibi seçeneği yalnız geliştirme paketinde). "TEST RAKİBİ" yazısı artık yarışa göre (o yarışta bot var mı). `CANLI_ON` = true kaldı. |
| `app/index.tsx` | Lobi, el sıkışma, hakem, kopma, arka plan (ayrıntı aşağıda). `BUILD_TAG` = "CANLI YARIS v2 (GAME CENTER)". |
| `ai_review_evidence/CANLI-YARIS-2026-11-29/test_canli_kurallar.cjs` | Son madde güncellendi: "__DEV__ kapalıyken CANLI_ON kapalı" artık geçersizdi (CANLI_ON yayında açık, kullanıcı kararı); yerine "__DEV__ kapalıyken test rakibi seçeneği kapalı". Sayı yine 26. |

### Akış (index.tsx)

1. Menü → "Canlı yarış" → küçük pencere: **Arkadaşını davet et** / **Rastgele rakip** / (yalnız geliştirmede) **Test rakibi (tek telefon)** / **Vazgeç**.
   - Ekran Süresi çok oyunculuyu kısıtlamışsa iki düğme soluk ve basılamaz, altında not var.
   - Game Center'a girilmemişse önce giriş istenir; olmazsa not çıkar.
2. Rastgele: 30'dan geri sayan sayaç + Vazgeç. 30 sn'de rakip yoksa "Rakip bulunamadı" ve tek kişilik menüye dönülür. Hayalet/bot yedeği YOK.
3. Maç kurulunca: "Rakibe bağlanılıyor…" → iki taraf HELLO (sürüm + ad) yollar, her saniye yineler (karşı taraf geç hazır olabilir; oturum kurulmadan gelen mesajlar kısa süre saklanır). 12 sn'de olmazsa "Rakibe bağlanılamadı". Sürüm farklıysa uyarı.
4. Hakem = Game Center oyuncu kimliği sözlük sırasında küçük olan. Hakem PING atar, RTT ölçer, START `{tohum, ms = 3000 − RTT/2}` yollar, kendisi 3000 ms bekler. İki ekranda büyük 3‑2‑1 (dokunuş yok sayılır: kaplama + `onPressIn` engeli). Sonra yarış, rakibin gerçek Game Center adıyla.
5. Yarışta: her iki taraf kendi olaylarını (fırlatış, iniş, düşüş, doğuş) EV olarak yollar. Rakip olayları `rc.canli.rivalLog`'a eklenir ve mevcut 800 ms gecikmeli oynatmayla çizilir. Kurallar artık gecikmeli oynatmada değil, mesaj gelir gelmez uygulanır (yalnız online; test rakibi eskisi gibi).
   - **Hakem** iki oyuncunun olaylarını `hakemAdim` ile uygular; her değişiklikte DURUM yayar (kedi sahibi, iki konum, düşenin doğuş kulesi + düşüş sırası, kazanan, kedi olayı).
   - **Misafir** kendi tahminini yerelde yürütür ama kedi sahibini, kazananı ve kendi doğuş kulesini hakemden alır. Düşünce doğuşu en çok 1,5 sn bekler (normal 700 ms; cevap gelmezse yerel `canliDogus` hesabı). 25'e yerelde varınca hakemin kararını 1,5 sn bekler, gelmezse yerel sonuçla biter. Kedi bildirimleri (toast) misafirde hakemin DURUM'undan gelir, çift göstermez.
6. Kopma: rakip 5 sn'den uzun kopuk kalırsa "Rakip ayrıldı", yarış biter, sonuç kartı "Rakip ayrıldı" der (damga yok). Rakip "Çık" derse anında aynı sonuç. Geri sayımda/bağlanırken koparsa lobi kapanır, "Rakip ayrıldı".
7. Uygulama arka plana geçerse: rakibe "vazgeçti" gider, bağlantı kesilir, yarış/arama biter.
8. Yarış sonunda SON mesajı gider, 2 sn sonra bağlantı kapanır. Sonuç kartındaki düğme online yarışta "Yeni canlı yarış" (lobiyi açar), test rakibinde "Tekrar yarış".
9. Online yarışta "Çık" sorusu saati durdurmaz (rakip sürüyor).

Tek kişilik oyun, 2 dk meydan okuma / hayalet yarış: kod yolları aynı. Değişen ortak satırlar yalnız: kendi olayımızı yollayan `agEvRef` (online değilse hiçbir şey yapmaz) ve doğuş zamanlayıcısının fonksiyona alınması (online değilse aynı 700 ms, aynı kule).

## Test sonuçları

- `node ai_review_evidence/CANLI-YARIS-2026-11-29/test_canli_kurallar.cjs` → **26/26 geçti**.
- `node ai_review_evidence/CANLI-YARIS-2-2026-11-29/test_canli_ag.cjs` → **61/61 geçti**:
  - base64/UTF‑8 gidiş‑dönüş (Türkçe harf, emoji), Node `Buffer` ile aynı çıktı (Swift `base64EncodedString` ile uyumlu);
  - 7 mesaj türünün gidiş‑dönüşü; 22 bozuk/aralık dışı mesajın reddi; ad temizleme;
  - hakem seçimi, geri sayım hesabı; hakem adımları (kedi alma/geçme, doğuş kuralı, 25'te bitiş);
  - misafir bakış çevirisi, eski DURUM'un atlanması, eski düşüşün doğuşunun kullanılmaması;
  - **iki telefon benzetimi**: 50 yarış, 40–280 ms gecikmeli sıralı kanal; her yarışta iki taraf kazanan ve kedi sahibinde aynı kararda, misafirin her düşüşünde doğuş kulesi hakemden geldi.
- `npx tsc --noEmit`: dokunulan dosyalarda hata yok (yalnız önceden var olan `src/theme.ts` hataları).
- ESLint: `app/index.tsx` için yeni uyarı/hata yok (öncekiyle aynı liste).
- **Release derleme (gerçek cihaz, generic/platform=iOS)**: `xcodebuild ... -configuration Release ... -derivedDataPath ~/Library/Developer/Xcode/DerivedData/carsamba-canli2 build` → **BUILD SUCCEEDED**. Arşiv alınmadı; sürüm numarasına dokunulmadı; `pod install` gerekmedi (yeni dosya yok).

- **Simülatör (Debug, iPhone 17, yeni native modülle derlendi):** menü alt yazısı "CANLI YARIS v2 (GAME CENTER)"; "Canlı yarış" lobiyi açıyor (Davet / Rastgele / Test rakibi / Vazgeç); Game Center girişi olmayan simülatörde "Rastgele rakip" → "Game Center'a bağlanılıyor…" → 8 sn sonra "Canlı yarış için Game Center'a giriş yap" notu; "Test rakibi (tek telefon)" yarışı açıyor, HUD'da "TEST RAKİBİ" var, zıplama/düşüş/yeniden doğuş çalışıyor; Metro'da hata yok. GKMatch'in kendisi simülatörde denenemez.
- Simülatör denemesinde bulunan ve düzeltilen iki şey: (1) girişsiz cihazda `isMultiplayerGamingRestricted` true dönüyor ve düğmeleri haksız yere kapatıyordu → kısıt artık yalnız giriş yapılmışsa sayılıyor; (2) Game Center girişi hiç cevap vermezse lobi sessiz kalıyordu → "bağlanılıyor" notu + 8 sn süre sınırı. İkisi de yalnız JS; Release derlemeden sonra yapıldı (tsc temiz, Metro paketledi).

## Doğrulanamayanlar

- **Gerçek iki telefonla oyun denenmedi.** GKMatch simülatörde çalışmaz (Apple). Eşleşme, davet bildirimi, mesaj gidişi, kopma/yeniden bağlanma, iOS 26/27'de `GKMatchmakerViewController`'ın görünüşü yalnız iki iPhone + iki ayrı Game Center hesabıyla görülebilir.
- Davet kabulünde uygulama kapalıyken (soğuk açılış) akış denenmedi.
- RTT/2 ile başlangıç eşitlemesi gerçek ağda ölçülmedi (benzetimde değil, yalnız hesap testinde).

## Bilinen riskler

- `playerGroup = 9001` yayından önce kaldırılmalı/değiştirilmeli (yoksa mağaza oyuncuları TestFlight dışındakilerle ayrı havuzda kalır, sorun değil ama bilinçli karar).
- Rastgele eşleşme için ikinci kişinin aynı anda "Rastgele rakip"e basması gerekir; az oyuncuda 30 sn'de bulunamaması olağan.
- İki telefon farklı yarış başlangıcı görebilir (≈ RTT/2 kadar, 50–100 ms); 800 ms gecikmeli çizimde fark edilmez.
- Misafir, hakemden cevap gecikirse kısa süre farklı kedi sahibi gösterebilir; ilk DURUM'da düzelir.
- Uygulama "arka plan"a geçince yarış biter; Denetim Merkezi gibi kısa "inactive" durumlar yarışı bitirmez.
- Telefon kilitlenip açılırsa yarış biter (arka plan sayılır) — beklenen.
- Swift'te iki zararsız derleyici uyarısı (`weak self` yakalama biçimi).

## İki telefon deneme listesi (kullanıcı için)

Gerekenler: iki iPhone, **iki ayrı Apple Kimliği / Game Center hesabı**, ikisinde de bu sürümün TestFlight paketi, Game Center'da giriş yapılmış, ikisi birbirinin Game Center arkadaşı (davet denemesi için).

1. Menüde alt yazı "CANLI YARIS v2 (GAME CENTER)" mi? İkisinde de bak.
2. **Rastgele rakip:** iki telefonda aynı anda Canlı yarış → Rastgele rakip. Sayaç 30'dan iniyor mu? Birkaç saniyede "Rakibe bağlanılıyor…" → 3‑2‑1 → yarış başlıyor mu? Rakip adı doğru mu?
3. 3‑2‑1 sırasında ekrana bas: amca zıplamamalı.
4. Yarışta: rakip amca kendi telefonunda yaptığın zıplamaları ~1 sn geriden yapıyor mu? Üstteki "Sen x/25 · Rakip y/25" iki telefonda tutarlı mı?
5. Kedi: 4. kuleye ilk inen alıyor mu, **iki telefonda aynı kişide mi** görünüyor? Kedi sahibi düşünce kedi geçiyor mu? 9/13/17/21'e kenardan (kıl payı) inince çalınıyor mu?
6. Düş: düşen, ikinizden geride olanın bir kule gerisinden başlıyor mu (iki telefonda da aynı kule)?
7. 25. kuleye ilk varan: iki telefonda aynı kazanan + aynı "Kedi sende/rakipte" yazısı mı?
8. **Tek telefon:** yalnız bir telefonda Rastgele rakip → 30 sn sonra "Rakip bulunamadı" ve menüye dönüş.
9. **Vazgeç:** aramada Vazgeç'e bas → seçim ekranına dönüş.
10. **Davet:** A telefonu "Arkadaşını davet et" → Apple ekranından B'yi seç. B bildirime dokunup kabul etsin → iki telefonda 3‑2‑1 → yarış.
11. **Kopma:** yarış sırasında B'de uçak modunu aç → A'da ~5 sn sonra "Rakip ayrıldı" ve sonuç kartında "Rakip ayrıldı".
12. **Arka plan:** yarışta B'yi ana ekrana at → A'da "Rakip ayrıldı"; B'ye dönünce menü.
13. **Çık:** yarışta sol üstten çık → diğer telefonda hemen "Rakip ayrıldı".
14. Tek kişilik "Oyna" ve "Meydan oku · 2 dakika" eskisi gibi çalışıyor mu?

Sorun çıkarsa: hangi adım, hangi telefon (hakem olan hangisi bilinmiyorsa ikisinin de ekran kaydı) yeterli.
