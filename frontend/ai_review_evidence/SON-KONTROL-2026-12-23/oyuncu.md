# Oyuncu ve düzeltmen gözü (2026-12-23)
Salt okunur. Oyunu oynamadım; sayfayı, mağaza metnini, görselleri ve ilgili kodu okudum. Süreler ölçüm değil, tahmin. "S" = DESTEK-SAYFASI-2026-12-23/index.html satırı.

## Puan
- Oyun: - (oynamadım). Teknik: -. Gelir: - (fiyat belli değil). Tarihin getirisi: -.
- Mağaza sayfası: 8. Ne yapacağım, neyin ayrı satıldığı ve kaba mizah baştan belli; 2 dakikalık meydan okuma hiç yazmıyor.
- Destek sayfası: 6. Gizlilik kısmı dürüst ve açık; destek kısmı 8 dertten 4'üne doğrudan cevap vermiyor ve menü adı oyundakiyle aynı değil.

**Karar: şu şartla gönder.** Sayfa gönderimden önce yayımlansın; aşağıdaki 1-3 o yayına girsin (hepsi metin, kod değişmez).

## Zorunlu
Metinde ret ya da yasal risk doğuran bir hata bulmadım: yok. Tek önkoşul: oyundaki "Destek ve gizlilik" düğmesi (app/index.tsx:156, 7063) ve mağaza bu adresi açıyor; yeni metin gönderimden önce orada olmalı.

## Senaryolar
| Dert | Süre | Sonuç |
|---|---|---|
| Karakter kayboldu / telefon değişti | ~5 sn | Cevap var, menü adı yanlış (1). "Telefon değiştirdim" sözü geçmiyor |
| Param çekildi, açılmadı | ~20 sn | **Adım yok.** S43 yalnız "yasal hakların geçerlidir" diyor (2) |
| İade istiyorum | ~10 sn | Var. Ama bağlantıdan önce "cayma hakkı bulunmaz" okunuyor, "iade yok" sanılıyor (4) |
| Çocuğum oynuyor, ne topluyor | ~15 sn | S47 net. Çocuklar başlığı yalnız e-postayı anlatıyor; canlı yarıştaki yabancı rakip S57'de kalıyor (5) |
| Canlı yarışta rakip yok | - | **Karşılıksız** (3) |
| Ses gelmiyor | - | **Karşılıksız** (3) |
| Rekorum silindi | ~25 sn | **Karşılıksız.** S50 "telefonunda saklanır" diyor, geri gelir mi demiyor (3) |
| E-postamı sildir | ~30 sn | Var (S85) ama uzun paragrafın ortasında (6) |

## İsteğe bağlı, yayından önce önerdiğim
1. S40 "Oyunda menü → Karakter → Satın alımları geri yükle". Menüde yazan "Karakter değiştir"; karakter seçiliyse "Karakter: Korsan" gibi (app/index.tsx:7058). Düzeltme: "Telefon değiştirdiysen ya da karakterin kaybolduysa: ana menüde <em>Karakter değiştir</em> yazısına dokun (bir karakter seçiliyse orada <em>Karakter: …</em> yazar), en altta <em>Satın alımları geri yükle</em>'ye bas. Satın alırken kullandığın Apple hesabı açık olmalı." S94: "tap <em>Karakter değiştir</em> (Change character; it shows <em>Karakter: …</em> if one is selected)".
2. Yeni başlık: "Param çekildi, karakter açılmadı". "Önce <em>Satın alımları geri yükle</em>'ye bas. "Onay bekleniyor" yazıyorsa ödeme henüz onaylanmamıştır; onaylanınca açılır. Yine açılmazsa Apple'ın makbuzundaki sipariş numarasıyla bize yaz. Kart bilgini gönderme." (Bekleme yazısı: KarakterKart.tsx:51.) S43 "hemen açılır" da "ödeme onaylanınca açılır" olsun.
3. Yeni başlıklar:
   - "Ses gelmiyor": "Telefonun sessizdeyse oyun da susar. Sessiz modu kapat, sesi aç. Sonra oyunda sağ üstteki hoparlöre bak; çizgiliyse dokun." (sfx.ts:121 `playsInSilentMode: false`; düğme index.tsx:6550. En olası soru bu.)
   - "Canlı yarışta rakip bulamıyorum": "Rakip 30 saniye aranır. O sırada başka arayan yoksa bulunmaz. Biraz sonra dene ya da <em>Arkadaşını davet et</em>'e dokun. İnternet ve Game Center girişi gerekir. Ekran Süresi çok oyunculu oyunu kapatmış olabilir."
   - "Rekorum silindi": "Rekorun telefonunda durur. Oyunu silersen rekorun, kartpostalların ve kedilerin de silinir; biz geri getiremeyiz. Game Center'a gönderilmiş skorun sıralamada kalır ama oyundaki rekora geri yazılmaz. Satın aldıkların geri yüklenir." (Rekor yalnız yerel kayıttan okunuyor: index.tsx:2336.)
4. S43-44: sırayı çevir. Önce "İade için Apple'a başvur: …", sonra cayma açıklaması.
5. S72'ye ekle: "Oyun çocuğundan bize bilgi göndermez. Canlı yarışta rakip yabancı olabilir; Ekran Süresi'nden çok oyunculu oyunları kapatabilirsin."
6. S85 başına: "Yazışmanı sildirmek istersen bize \"sil\" yazman yeter." Kalan haklar ayrı madde olsun.
7. S50 eksik sayıyor: bulduğun kediler ve canlı yarış rakiplerinin adı, Game Center kimliği ve kazanma sayıları da telefonda tutuluyor (src/game/skor.ts; index.tsx:3431). Ekle: "bulduğun kediler, canlı yarıştığın kişilerin adı ve kim kaç kez kazandı". S100'e aynısı.

## Yazım ve anlatım (birebir → düzeltme)
- S85 "Kişisel Verileri Koruma Kurulu'na" → "Kişisel Verileri Koruma Kuruluna" (kurum adına gelen ek kesmeyle ayrılmaz).
- S50 "açtığın kartpostallar ve karakterlerin telefonunda saklanır" → "açtığın kartpostallar ve aldığın karakterler telefonunda saklanır".
- S80 "E-posta hizmetimiz Google'ın Gmail'idir." → "E-postalarımız Google'ın Gmail hizmetinde durur."
- S80 "Kimseye satmayız." → "Bilgilerini kimseye satmayız." (nesne eksik)
- S85 "Yalnız otomatik incelemeyle aleyhine çıkan bir sonuca" anlaşılmıyor → "Bilgilerin yalnızca otomatik sistemlerle incelenip aleyhine bir sonuç çıkarsa buna".
- S43 "cayma hakkı" sokakta bilinmez → "cayma hakkı (sebep göstermeden vazgeçme)".
- S72 önce çocuğa, sonra anne babaya "sen" diyor → ikinci cümle "Anne babaysan ve çocuğunun bize yazdığını fark ettiysen haber ver, yazışmayı sileriz."

## İngilizce bölüm
Çelişki yok, ana bilgiler aynı. Eksik kalanlar: cayma hakkı cümlesi ve "ürün bozuksa ya da açılmadıysa" (S43; S95 yalnız "Your legal rights stay the same"); "Oyun için ayrı hesap açılmaz" (S53); "Göndermeden önce görürsün" (S69); tanıtım e-postası gönderilmeyeceği (S78); metin değişirse tarihiyle yayımlanacağı (S88); KVKK hakları kısaltılmış (S110). 1-3 eklenirse İngilizcesi de eklensin.

## Mağaza açıklaması
İndirir miyim: evet. Reklamsız olması, Amca ve gerçek İstanbul havası yeter; "gaz kaçırır" uyarısı da dürüst. Türkçe yazım hatası: yok.
- Eksik: "Meydan oku · 2 dakika" ve kodla meydan okuma menüde var (index.tsx:7019), üç açıklamada da yok. aciklama-tr.txt:15'e ekle: "Arkadaşına 2 dakikalık meydan oku." EN:17: "Challenge a friend to a 2-minute run."
- aciklama-tr.txt:20 "basılı tutunca çalısı döner" anlaşılmıyor → "basılı tutunca süpürgesinin çalısı döner" (İngilizcesi "spin her broom", açık).
- Görsellerdeki karakter kartında "Seç" yazıyor; üstte "Ayrı satılır" notu olduğundan aldatıcı bulmadım.
