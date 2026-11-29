# Gerçek zamanlı 2–4 kişilik yarış (Game Center GKMatch) — araştırma (2026-11-29)

Kapsam: yalnız araştırma. Oyun koduna dokunulmadı. Paket kurulmadı, derleme yapılmadı.
Karar (kullanıcı): kendi sunucumuz yok, Game Center ile eşleşme, herkes aynı tohumla oynar.

## 0. Önce bilinmesi gerekenler (kod incelemesi)

- **Proje Expo SDK 54 değil.** `package.json`: `expo ^58`, `react-native 0.88.1`, Reanimated 4.7. Yeni Mimari zaten açık.
- **Kendi Game Center modülümüz zaten var:** `modules/byzantion-gamecenter` (Swift, `expo-modules-core`).
  - İçinde: giriş (`authenticate`), skor gönderme, sıralama (`GKAccessPoint`), sıra tabanlı meydan okuma (`GKTurnBasedMatch`), arkadaş listesi, StoreKit 2 (çay), WeatherKit, pil.
  - Yani çay satışı ayrı kütüphane kullanmıyor. StoreKit 2 bu modülün içinde (`ByzantionGameCenterModule.swift`).
  - Gerçek zamanlı maç (`GKMatch`, `GKMatchmaker`) **henüz yok**.
- **Yetki zaten açık:** `app.json` → `ios.entitlements` içinde `com.apple.developer.game-center: true`. `NSGKFriendListUsageDescription` de var. `ios/` klasörü git dışı (prebuild ile üretiliyor).
- **Hayalet yarış zaten var:** `src/game/yaris.ts` + `app/index.tsx` (`advanceGhost`, ~2507. satır). 2 dk yarış, düşen baştan başlar, en uzak kule kazanır. Olaylar `[t, tür, kule, oran*1000]`. Gerçek zamanlı sürüm bu kaydı **canlı akıtarak** yapılabilir. En büyük hazır parça bu.
- **Dikkat: aynı tohum her iPhone'da aynı kuleyi vermiyor.** `procedural-course.ts` boşluğu `jumpVelocity(1, screenWidth)` ile sınırlıyor (bkz. `ONLINE-YARIS-2026-11-16/RAPOR.md`). Bu yüzden rakip mutlak x ile değil, **kule kimliği + kule üstü oran** ile gösterilmeli. Hayalet yarış zaten böyle yapıyor.
- **Fizik adımı kareye bağlı.** `useFrameCallback` içinde `dt` değişken (en çok 1/30 sn). 60 Hz ve 120 Hz telefonda aynı basış birebir aynı sonucu vermeyebilir. Bu yüzden "rakibin basışını kendi fiziğimizde tekrar oynat" yöntemi güvenli değil.

## 1. Hazır paket var mı?

| Paket | Son sürüm (npm) | Lisans | Gerçek zamanlı maç | Not |
|---|---|---|---|---|
| `expo-game-center` | 1.0.1, 2026-02-04 | MIT | Yok | Giriş, sıralama, başarım. Matchmaking yok. |
| `react-native-game-services` | 0.1.47, 2025-11-01 | MIT | Yok | Beta, Turbo Module. Giriş + skor. |
| `react-native-expo-game-kit` | 1.0.0, 2024-12-22 | MIT | Yalnız "taslak" | README: gerçek zamanlıyı kendin yazarsın diyor. |
| `react-native-game-center` | 1.2.3 (kod 2017) | MIT | Yok | Terk edilmiş. Eski mimari. |

Sonuç: **uygun paket yok.** Zaten kendi modülümüz var. Ona `GKMatch` eklemek en kısa yol. Yeni paket kurmaya gerek yok.

### Eklenecek API (mevcut modüle)

JS tarafı (`modules/byzantion-gamecenter/src/index.ts`):

```ts
authenticate(): Promise<GameCenterPlayer>            // VAR
submitScore(score, leaderboardId): Promise<boolean>  // VAR
multiplayerRestricted(): boolean                      // YENİ: GKLocalPlayer.isMultiplayerGamingRestricted
findMatch(min: number, max: number, mode: "invite" | "auto" | "both", group: number): Promise<{status: "found"|"cancelled"|"error"; players?: {id,name}[]}>
                                                      // GKMatchmakerViewController (Apple ekranı)
findMatchQuiet(min, max, group, timeoutMs): Promise<...>   // GKMatchmaker.shared().findMatch (ekransız, kendi süremiz)
inviteFriends(playerIds: string[], min, max): Promise<...> // GKMatchRequest.recipients (mevcut arkadaş listemizden)
cancelFind(): void                                    // GKMatchmaker.shared().cancel()
sendData(base64: string, reliable: boolean, to?: string[]): boolean
disconnect(): void                                    // match.disconnect()
localPlayerId(): string
// Olaylar:
onMatchData   { from: string, data: base64 }          // match(_:didReceive:fromRemotePlayer:)
onPlayerState { id: string, state: "connected"|"disconnected" }  // match(_:player:didChange:)
onMatchError  { message }
onInvite      { }                                     // GKLocalPlayerListener player(_:didAccept:) -> init(invite:) ekranı
```

Swift tarafı:
- `GKMatchmakerViewControllerDelegate` + `GKMatchDelegate` olan küçük bir sınıf (mevcut `TurnMatchmakerDelegate` gibi).
- Mevcut `TurnListener` sınıfı `GKLocalPlayerListener`. Ona `player(_:didAccept invite:)` eklenir. Kabul edince `GKMatchmakerViewController(invite:)` açılır.
- `match(_:shouldReinviteDisconnectedPlayer:)` → 2 kişilik maçta `true`.
- Veri küçük ikili paket olarak gider. JSON da olur, mesajlar çok küçük.
- Ekran sunma: mevcut `appContext?.utilities?.currentViewController()` yöntemi.
- Dikkat: iOS 26'da `GKGameCenterViewController` kaldırıldı ve bizde kitlenme yapmıştı (2026-11-21). `GKMatchmakerViewController` ise iOS 26 SDK farkında **kaldırılmadı** görünüyor. Yine de iOS 26 cihazda erken denenmeli.

## 2. Kurulum

- **Apple Developer portalı:** App ID'de Game Center zaten açık (sıralama çalışıyor). Gerçek zamanlı maç için ek yetki yok.
- **App Store Connect:** Game Center uygulamada zaten açık. Ek ayar gerekmez. İsteğe bağlı: "Multiplayer Compatibility" (sürümler arası eşleşme). İlk sürümde gerekmez.
- **Expo:** `app.json`'daki `entitlements` yeter. Ayrı config plugin gerekmez. Yerel modül autolinking ile derlemeye giriyor.
- **Yeni TestFlight derlemesi şart** (expo-updates yok, Swift değişiyor).
- **Test:**
  - **Simülatör çalışmaz.** Apple mühendisi (Kasım 2024): GKMatch simülatörü desteklemiyor.
  - **İki gerçek iPhone + iki ayrı Game Center hesabı** gerekir.
  - Ayrı "sandbox" yok (TN2417). Testler gerçek sunucuda olur. Test sırasında yabancıyla eşleşmemek için `playerGroup` (ör. 9001) kullan. **Yayından önce kaldır.**
  - TestFlight sürümü, mağaza sürümüyle de eşleşebilir. Test sürümünde ayrı `playerGroup` bu yüzden önemli.

## 3. Ağ tasarımı (bu oyun için)

### Ne gönderilir

| Mesaj | Ne zaman | Kanal | İçerik |
|---|---|---|---|
| `HELLO` | maç bulununca | güvenilir | sürüm no, oyuncu adı |
| `PING/PONG` | geri sayımdan önce 3–5 kez | güvenilir | saat damgası (RTT ölçmek için) |
| `START` | ev sahibi | güvenilir | tohum, kural (2 dk), "X ms sonra başla" |
| `EV` | her olay | güvenilir | `[t, tür, kule, oran]` — hayalet yarışla aynı biçim |
| `END` | süre bitince | güvenilir | en uzak kule, en iyi koşu, koşu sayısı |

- Olaylar seyrek (saniyede birkaç tane). Bu yüzden **hepsi güvenilir (reliable)** gidebilir. Apple sınırı: güvenilir mesaj ≤ 87 KB, güvenilmez ≤ 1000 bayt. Bizim mesaj ~20 bayt.
- Konum akışı (saniyede 10–20 güvenilmez paket) **gerekmez**. Rakip zaten kule + oranla çiziliyor.
- Basış başlangıcı (şarj göstergesi) istenirse güvenilmez gönderilir. Kaybolursa sorun olmaz. İlk sürümde gerek yok.
- Gelen veri **güvenilmez veri** sayılır (Apple uyarısı). Kule no, oran, süre aralıkta mı kontrol edilir.

### Rakip Amca nasıl düzgün görünür

- **Önerilen: sabit gecikmeli oynatma (~800 ms).** Rakip olaylarını gelir gelmez değil, 800 ms geriden oynat.
  - Böylece zıplama (LAUNCH) çizilirken iniş (LAND) veya düşüş (FALL) olayı çoğu zaman gelmiş olur. Yay doğru kuleye iner.
  - Mevcut `advanceGhost` tam bunu bekliyor: "sonraki olay" ile yayın hedefini seçiyor. Canlı sürümde kayıt dizisi gelen mesajlarla büyür, `now - 800` ile okunur.
  - Olay geç gelirse: yay aynı kulede küçük sıçrama gibi biter, LAND gelince düzeltilir (mevcut kod zaten böyle).
- **Önerilmeyen: rakibin girdisini kendi fiziğimizde tekrar oynatmak.** Kare adımı (`dt`) cihaza göre değişiyor. Ekran genişliği kuleleri değiştiriyor. Sonuç sapar.
- 800 ms gecikme sorun değil, çünkü oyuncular birbirine dokunmuyor. Yarış "aynı anda, yan yana" hissi verir.
- Ekran dışındaki rakip: üstte ilerleme şeridi ("sen ● — ○ rakip, kule 47"). Hayalet yarış raporunda da önerilmişti.

### Geri sayım eşitleme

- Ev sahibi: oyuncu kimliği küçük olan (basit, iki tarafta aynı sonucu verir). 3–4 kişide istenirse `chooseBestHostingPlayer`.
- Ev sahibi PING atar, RTT'yi ölçer. `START` mesajında "3000 ms sonra başla" der. Alan taraf `3000 − RTT/2` bekler.
- Herkes kendi saatini yarış başına göre tutar. Olay zamanları (`t`) bu başa göre. Fark 50–100 ms kalır; gecikmeli oynatmada fark edilmez.

### Düşünce ne olur

- **Önerilen: mevcut yarış kuralı.** 2 dk. Düşen hemen baştan başlar (`RESPAWN_MS = 700`). Kimse beklemez. Kazanan: tek koşuda en uzak kule; eşitse en iyi puan.
- Seçenek B ("son kalan kazanır"): düşen izler. Ama 2–4 kişide düşen oyuncu uzun süre boş bekler. Bu oyunun "anında yeniden başla" ruhuna ters. Önerilmez.

### Kopma

- `match(_:player:didChange:)` → `disconnected` gelir.
- 2 kişide Apple yeniden davet dener (`shouldReinviteDisconnectedPlayer = true`).
- 5 sn içinde dönmezse: "Rakip koptu" yazısı. Oyuncu süreyi bitirir. Sonuç "rakip ayrıldı" olarak gösterilir. Puan sıralamaya normal gider.
- Uygulama arka plana atılırsa bağlantı düşebilir. Yarış o oyuncu için geçersiz sayılır (hayalet raporundaki saat riski).
- Yarış sonunda kayıt elde. İstenirse kopan rakibe sıra tabanlı meydan okuma olarak gönderilebilir (mevcut `challengePlayer` + `race`).

### Yarışta kapatılacaklar (hayalet raporundan)

Pijama kapısı (~1,5 sn kilit), uzun durak afişi, kartpostal ve konfeti yarışta kapalı. Kurukafa tohumdan geldiği için adil.

## 4. Boş lobi sorunu

- Yeni oyunda otomatik eşleşmede **aynı anda arayan kimse olmayabilir**. Bu en büyük ürün riski.
- Apple'ın verdikleri:
  - **Arkadaş daveti:** `GKMatchmakerViewController` (davet + mesaj/telefon ile davet), ya da kendi arkadaş listemizden `recipients`. Mevcut `loadFriends` hazır.
  - **iOS 26 parti kodu:** `GKGameActivity` + `partyCode`. Kodu paylaşan arkadaş katılır, sonunda yine `GKMatch` döner. iOS 26+ ve App Store Connect'te etkinlik tanımı ister. İkinci sürüm için.
  - **Otomatik eşleşme:** Apple'da süre sınırı yok. Kendi süremizi koyarız (ör. 20–30 sn), sonra `cancel()`.
  - `queryActivity`: son zamanda maç arayan oyuncu sayısı. Sıfır görünürse lobiyi hiç açmamak için kullanılabilir. Ekranda "0 kişi" yazmamak iyi olur.
- Not: kullanıcı daha önce meydan okumada otomatik eşleşmeyi kaldırttı (video 15-09-26, `.inviteOnly`). Canlı yarışta otomatik eşleşme açılsın mı, **kullanıcı kararı**.
- **Yedek (süre dolunca):**
  1. **Hayalet yarış** (en iyisi): kendi en iyi koşun ya da bir arkadaşın kaydı. Zaten var.
  2. **Bot:** kurallarda yasak yok. Ama gerçek oyuncu gibi gösterilirse yanıltıcı sayılabilir (Kural 1.1.6 "sahte özellik" yönünde). Açıkça "Bot" / "Hayalet" yazılmalı. Sahte Game Center adı kullanılmamalı.

## 5. App Review, gizlilik, yaş, maliyet

- **Gizlilik etiketi:** Apple: "Apple'ın topladığı veriyi siz bildirmezsiniz." GKMatch verisi eşler arası/Apple üzerinden gider, biz saklamıyoruz. Bizim sunucumuz yok. Yine de Apple listesinde "Gameplay Content: çok oyunculu eşleşme" örneği var. Biz saklamadığımız için "toplanmıyor" sayılır; emin olmak için etiket gözden geçirilmeli. Gizlilik politikası adresi zaten gerekli.
- **Ebeveyn kısıtı:** `isMultiplayerGamingRestricted` true ise canlı yarış düğmesi kapatılmalı. Apple belgesi bunu açıkça istiyor. Mevcut `underage` bilgisi de var.
- **Yaş derecesi:** sohbet yok, serbest metin yok. Yeni "sosyal medya" soruları (Temmuz 2026) bizi muhtemelen etkilemez. Yeni "paylaşılan konum" beyanı (16 Kasım 2026'dan beri, son tarih 12 Ocak 2027): biz konum paylaşmıyoruz, "hayır" denir. Anket yeni sürümde doldurulur.
- **İnceleme:** inceleyen tek cihazla test eder. Lobi boşsa yedek (hayalet) çalışmalı. İnceleme notuna "iki cihaz gerekir, tek cihazda hayalet yarış açılır" yazılmalı.
- **Maliyet:** Game Center ücretsiz. Sunucu yok. Yalnız mevcut geliştirici üyeliği.

## 6. İş planı (adım adım) ve riskler

1. Swift: `GKMatch` eşleşme + veri gönder/al + kopma olayları. JS sarmalayıcı. (Modül yapısı hazır.)
2. Davet kabul akışı (`player(_:didAccept:)`), soğuk açılışta davet.
3. Yarış modunu canlıya bağlama: `START`, geri sayım, olayları anında gönderme, gelenleri `ghost.log` dizisine ekleme, 800 ms gecikmeli oynatma.
4. 3–4 kişi: birden çok hayalet Amca (şu an tek `g*` paylaşılan değer seti var; çoğaltılmalı) + ilerleme şeridi.
5. Kopma, arka plan, süre doldu, sonuç ekranı.
6. Lobi ekranı: arkadaş davet, otomatik eşleşme süresi, yedek hayalet/bot.
7. TestFlight derlemesi, iki cihazla test, `playerGroup` test ayarı, iOS 26 cihazda UI testi.
8. Yayından önce `playerGroup` kaldırma, gizlilik/yaş anketi, inceleme notu.

Kabaca: 2 kişilik sürüm hayalet yarış altyapısı sayesinde bir orta boy iş. 4 kişi ve parti kodu ayrı bir tur.

**En büyük riskler:**
1. **Boş lobi.** Az oyuncu = otomatik eşleşme neredeyse hiç tutmaz. Asıl kullanım arkadaş daveti olur. Yedek şart.
2. **Ekran genişliği farkı.** Kuleler farklı. Kule kimliği + oran ile çizim zorunlu. Rakip kendi ekranımızda "aynı kulede" görünür ama aradaki boşluklar birebir değildir.
3. **Test zorluğu.** Simülatör yok. Her deneme yeni TestFlight derlemesi + iki telefon + iki hesap.
4. **iOS 26 Game Center ekran sorunları.** Daha önce `GKGameCenterViewController` kitledi. Matchmaker ekranı erken denenmeli; gerekirse ekransız `findMatch` + kendi arkadaş listemiz.
5. **`app/index.tsx` 6.800 satır.** Yarış durumu, ghost paylaşılan değerleri ve oyun sonu bir arada. Çok oyuncu için ghost'u ayrı bileşene taşımak gerekebilir.
6. **Kesintiler.** Telefon, bildirim, arka plan: bağlantı düşer. Kural net olmalı (geçersiz say).

## Kaynaklar

- Apple, GKMatchmakerViewController: https://developer.apple.com/documentation/gamekit/gkmatchmakerviewcontroller
- Apple, Finding multiple players for a game: https://developer.apple.com/documentation/gamekit/finding-multiple-players-for-a-game
- Apple, Exchanging data between players in real-time games: https://developer.apple.com/documentation/gamekit/exchanging-data-between-players-in-real-time-games
- Apple, GameKit Programming Guide (arşiv) — Real-Time Matches; 1000 bayt / 87 KB sınırları, kopma, güvenilmez veri: https://developer.apple.com/library/archive/documentation/NetworkingInternet/Conceptual/GameKit_Guide/Matchmaking/Matchmaking.html
- Apple, isMultiplayerGamingRestricted: https://developer.apple.com/documentation/gamekit/gklocalplayer/ismultiplayergamingrestricted
- Apple, playerGroup: https://developer.apple.com/documentation/gamekit/gkmatchrequest/playergroup
- Apple, match(_:shouldReinviteDisconnectedPlayer:): https://developer.apple.com/documentation/gamekit/gkmatchdelegate/match(_:shouldreinvitedisconnectedplayer:)
- Apple, queryActivity / cancel(): https://developer.apple.com/documentation/gamekit/gkmatchmaker
- Apple, GKGameActivity (iOS 26): https://developer.apple.com/documentation/gamekit/gkgameactivity
- iOS 26 GameKit API farkı (dotnet/macios wiki; parti kodu, `GKGameCenterViewController` kaldırma): https://github.com/dotnet/macios/wiki/GameKit-iOS-xcode26.0-b1
- Apple TN2417, sandbox yok (2015): https://developer.apple.com/library/ios/technotes/tn2417/_index.html
- Apple forum, simülatörde GKMatch yok (Apple mühendisi, Kasım 2024): https://developer.apple.com/forums/thread/767888
- Apple, App privacy details: https://developer.apple.com/support/app-privacy-on-the-app-store
- Apple, App Review Guidelines (1.1.6): https://developer.apple.com/app-store/review/guidelines/
- Apple haberleri, yaş derecesi: https://developer.apple.com/news/?id=ks775ehf , https://developer.apple.com/news?id=tlur8uvi , https://developer.apple.com/news/?id=yxkh08us
- npm kayıtları (tarih/lisans 2026-11-29'da okundu): expo-game-center (github.com/Rouic/expo-game-center), react-native-game-services, react-native-expo-game-kit, react-native-game-center
- Proje içi: `modules/byzantion-gamecenter/ios/ByzantionGameCenterModule.swift`, `src/game/yaris.ts`, `src/game/procedural-course.ts:124-131`, `app/index.tsx` (~2507 `advanceGhost`, ~2983 `useFrameCallback`), `ai_review_evidence/ONLINE-YARIS-2026-11-16/RAPOR.md`
