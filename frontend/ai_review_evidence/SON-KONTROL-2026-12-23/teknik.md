# Teknik editör — son kontrol (2026-12-23)
Yöntem: kaynak kod satır satır okundu; build 51 arşivi (byzantion-51.xcarchive) yalnız okundu. `tsc --noEmit` temiz. Telefonda ya da simülatörde deneme yapılmadı.
Kısaltmalar: idx = app/index.tsx, swift = modules/byzantion-gamecenter/ios/ByzantionGameCenterModule.swift, sayfa = DESTEK-SAYFASI-2026-12-23/index.html.

## Puan
- Oyun: - | Gelir: - | Tarihin getirisi: -
- Teknik 8: ağ, izin, satın alma ve gizlilik dosyaları temiz; iade kapanması garantili değil, build 51 telefonda denenmedi.
- Mağaza sayfası 8: oynanış ve özellik iddiaları kodda var; "ikiye katlanır" küçük bir yuvarlama.
- Destek sayfası 6: ağ ve gizlilik özü doğru, ama oyunda kapalı olan bir özelliği (meydan okuma) dört yerde anlatıyor.
**Karar: şu şartla gönder — sayfa Z1 düzeltilip yayımlansın, build 51 telefonda denensin. Yeni build gerekmez.**

## Zorunlu (sayfa yayımlanmadan)
**Z1. Meydan okuma oyunda yok, sayfa var diyor.** `MEYDAN_ON = false` (src/game/meydan.ts:6). Menü düğmesi (idx:7016), kod girme (7029, 7302), arkadaşa gönderme (7150, 7255) bu bayrağa bağlı; oyuncu ulaşamaz. Sayfa satır 56, 69, 101, 104 bunu ve giden verileri anlatıyor. Gizlilik metni oyunla uyuşmalı; inceleyici özelliği arayıp bulamaz (ret olasılığı düşük: varsayım).
- 56: maddeyi sil. 101: "If you challenge a friend ... jumps from that run." cümlesini sil.
- 69: "Skor kartını paylaşırsan yalnız senin seçtiğin kişiye veya uygulamaya gider. Kartta ve mesajda skorun, vardığın semt ve oyunun sana taktığı lakap yazabilir. Game Center adın yazmaz. Göndermeden önce görürsün."
- 104: "a score card goes only where you send it. It can show your score, the neighbourhood you reached and a nickname the game gives you, not your Game Center name."

## İsteğe bağlı (metin, build istemez)
- **İ1. "İade edilen ürün oyunda kapanır" (44, 95) kısmen doğru.** Ürün yalnız `revoked` olayı gelirse kapanır (idx:1632-1633). Açılıştaki Apple listesi ve geri yükleme yalnız ekler (idx:1624, 1631; KarakterKart.tsx:67). Swift işlemi bitirip olayı yollar (swift:290-298); ekran dinlemeye başlamadan gelirse kaybolabilir (varsayım, denenmedi). Metin: "kapanabilir" / "may be locked again". Kod, 1.0.1: açılışta iade edilen ürünleri de sor ve listeden düş.
- **İ2. Düğme adı (40, 94):** menüde "Karakter" değil "Karakter değiştir", ücretli karakter seçiliyken "Karakter: <ad>" yazar (idx:7054-7059). Sayfada "Karakter değiştir" yaz. "Satın alımları geri yükle" birebir aynı (KarakterKart.tsx:139).
- **İ3. Telefonda kalanlar (50, 100) eksik:** canlı yarış rakibinin adı, Game Center kimliği ve kazanma sayıları da telefonda tutulur (skor.ts:6-39, idx:3427-3431). Ekle: "canlı yarış rakiplerinin adı ve aranızdaki skor".
- **İ4. Arkadaş listesi (58, 101):** girişten sonra açılışta okunur (idx:2294); son birlikte oynananlar da okunur (swift:537), puanı olmadığı için gösterilmez (idx:2268). Ekle: "Son oynadığın kişilerin listesi de okunabilir."
- **İ5. "puanı ikiye katlanır":** kule puanı ikiye katlanır (idx:2652-2656, config.ts:88-89); tam isabet (+2) ve tam kıvam (+2) katlanmaz. İstenirse "kule puanı" yazılsın.
- **İ6. Temizlik, 1.0.1:** Open-Meteo yedeği `true` (istanbul.ts:72) ama yalnız simülatörde çalışır. WeatherKit yetkisi ios/ içinde var, app.json'da yok; prebuild yapılırsa kaybolur. METIN.md'de "174 ülke" ve "build 50" eski.

## İddia tablosu
| İddia | Sonuç | Kanıt |
|---|---|---|
| Geri yükleme düğmesi çalışır, Apple hesabına bağlı | doğru | KarakterKart.tsx:59-69; swift:476-482 |
| Tek seferlik 5 ürün, hemen açılır, yalnız görünüş | doğru | karakter.ts:7-14, 21-27; KarakterKart.tsx:50 |
| Oyun bize veri göndermez, sunucu/reklam/takip yok | doğru | app, src, modules'ta tek fetch istanbul.ts:128 (telefonda çalışmaz); analitik paketi yok |
| Rekor, ayar, kartpostal, karakter telefonda | doğru, eksik (İ3) | idx:686-721, postcards.ts:10, karakter.ts:16-17 |
| Skor ve kule Game Center'a gider | doğru | idx:3090; swift:759-776 |
| Canlı yarışta ad ve hareketler rakibe gider, yabancı olabilir | doğru | idx:3625, 1716; canli-ag.ts:28-38 |
| Arkadaş listesi izinle, gösterim için | doğru, eksik (İ4) | swift:508-560; Info.plist izin metni |
| Hava: Apple Weather, sabit İstanbul, konum izni yok | doğru | swift:693-711; idx:1997; konum izin metni yok |
| Hava kaynağı bağlantısı oyunda | doğru | idx:6998-7002 |
| Kart bilgisi görülmez | doğru | swift:442-468 (StoreKit 2) |
| Meydan okuma ve mesajında ad | yanlış (Z1) | meydan.ts:6 |
| İade edilen ürün kapanır | kısmen (İ1) | idx:1624-1634 |
| İnternetsiz oynanır | doğru (kodda) | idx:1993-2003; hava yoksa açık hava; çizimler pakette |
| 25. kule kazanır, 30 saniye, "Rakip bulunamadı" | doğru | canli.ts:17; canli-ag.ts:15; idx:3591 |
| İnceleme notundaki düğme adları | doğru | idx:7025, 7058, 7215, 7219; KarakterKart.tsx:122, 139 |
| Gölge: Amca ile, iki çatı arası düşüşte | doğru | idx:3058-3063 |
| 12 kartpostal, 12 kedi | doğru | postcards.ts:15-28; mahalle.ts:143 (12 kedinin hepsi çıkabiliyor: hesapla bakıldı) |
| Kırmızı daraltır, mavi genişletir; yıldırım; günlük hedef | doğru | kurukafa.ts:127-132; BulutYildirim.tsx:13; idx:1580-1588 |
| Genel ve haftalık sıralama | doğru (kodda) | idx:154-160 |
| Gaz ve aşırı basış şakası | doğru | idx:4052-4056, 4099-4108 |

## Ağ, gizlilik dosyası, build 51
- expo-updates kurulu değil, Expo.plist'te kapalı. Dışarı açılan bağlantılar: destek sayfası (idx:7062) ve Apple hava kaynağı (idx:7000); paylaşım metninde App Store adresi (ShareCard.tsx:12).
- PrivacyInfo.xcprivacy: takip yok, toplanan veri boş; arşivdekiyle ve sayfayla uyumlu. app.json izin metni arşivdekiyle aynı.
- Arşiv: sürüm 1.0.0 (51), iOS 27.2 SDK, Game Center ve WeatherKit yetkileri var, şifreleme beyanı var. Gönderimi engelleyen açık hata bulunmadı.
- Bakılamadı: gerçek telefon, App Store Connect ekranı, iki telefonla canlı yarış, iade denemesi.
