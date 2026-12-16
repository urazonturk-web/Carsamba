# Editör raporu: Mizah ve satış (2026-12-16)

Kapsam: mizahın tonu, oyun içi laflar, dört satılık karakter, mağaza ve satın alma sunumu, çay bahşişi, App Store ve tanıtım metinleri, Apple 4.3 riski.
Gerçek cihazda oynamadım. Kodu, karar kayıtlarını, mağaza görsellerini ve önizleme videosundan çıkardığım kareleri inceledim. Satın almayı denemedim; fiyatın App Store'da nasıl göründüğü **doğrulanmadı**.

| Başlık | Puan |
|---|---|
| 1. Mizahın tonu | 7 |
| 2. Oyun içi laflar | 6 |
| 3. Karakterler 79,99 TL'ye değer mi | 5 |
| 4. Mağaza ve satın alma sunumu | 4 |
| 5. Çay bahşişi | 7 |
| 6. App Store ve tanıtım metinleri | 5 |
| 7. Apple 4.3 (gaz uygulaması) riski | 7 |
| **Genel** | **6** |

---

## 1. Mizahın tonu — 7/10

**Güzel olan**
- Karakter şakaları yetişkin absürt tarafta duruyor. Her şaka tek bir nesneye bağlı ve siluette okunuyor: kelepçeli çanta, dönen çalı, uçan afro peruk. `src/game/karakter.ts:21-25`, `GAME_STUDIO.md:2491-2501`. Bu, DISKO-PIST reddinden çıkan derse uyuyor: "şaka siluette büyük bir parçadan çıkmalı" (`GAME_STUDIO.md:2500`).
- Cadı'nın "BÜYÜ HATASI" ekranı oyundaki en iyi şaka. Ciddi bir hata ekranı dilini sonuna kadar götürüyor: "Süpürge kodu: 0xCADI", "kurbağaya dönüştürülüyor... %13" (`src/game/TerlikFirlat.tsx:106-107`, görüntü `ai_review_evidence/KARAKTER-SES-2026-12-12/paket/cadi-buyu-ekran.jpg`). Çocukça değil, ucuz da değil.
- Düşüşte nesnenin cama yapışması (terlik, para, harita, peruk) her karakterde aynı kalıp. Oyuncu kalıbı öğrenince yeni karakterde "bu ne yapacak" merakı doğar.

**Olmamış olan**
- Amca'nın aşırı basış etiketi hâlâ "PATLADI!" ve 💩 (`app/index.tsx:2800-2801`, `SPLAT_ON = true` satır 695). Öbür karakterlerin etiketi bir olayı anlatıyor ("Mallar gitti!", "Peruğum gitti!"). Amca'da emoji tek başına tuvalet şakasına düşüyor, ton en ucuz yerde. Öneri: 💩 yerine 💨 kalsın ya da emoji hiç olmasın; gaz zaten görselde var.
- BÜYÜ HATASI tanınan bir işletim sistemi hata ekranına benziyor. Marka adı yok, logo yok; risk düşük ama "gerçek marka yok" kuralına sınırda. Öneri: mevcut hâliyle kalabilir, yalnız renk ve yazı tipini bilinen ekrana birebir yaklaştırmamaya dikkat.

## 2. Oyun içi laflar — 6/10

**Güzel olan**
- Oyun sonu iğneleri kullanıcının istediği sokak ağzında, 2–6 kelime, imgesiz: "Bırak kanka, olmuyo.", "Telefonu ters mi tutuyosun?" (`src/game/copy.ts:16-39`). 22 cümlelik havuz ve "yarısı dolmadan tekrar yok" kuralı tekrar şikâyetini çözüyor (`copy.ts:58-66`).
- Rekor ve arkadaş övgüleri de aynı sesle yazılmış; ad eksiz kullanılmış, Türkçe ek hatası çıkmaz (`copy.ts:41-56`).
- Satılık karakterde düşüş ipucu "gaz birikiyor" yerine "Çok beklettin." oluyor (`app/index.tsx:2951`). Gaz kuralı burada doğru uygulanmış.

**Olmamış olan**
- **Hata:** Lakap satılık karakterde de "gaz" türünü seçiyor. `lakap()` karakteri bilmiyor; aşırı basışta `s.exploded` doğru olunca Mafya, Cadı ya da Dansçı oyuncusu da "fokurdayan" / "tüpü sızdıran" lakabı alır (`src/game/amcaSesi.ts:163, 178-179`; çağrı `app/index.tsx:2941`). Bu, "gaz yalnız Amca'da" kuralını bozuyor (`GAME_STUDIO.md:2489`). Gerçek ekranda **doğrulanmadı**, koddan çıkarım. Öneri: Amca dışında `exploded` iken "aceleci" ya da yeni, gazsız bir türe düşsün.
- Lakaplar laf kuralına uymuyor: "mahallenin manşeti", "vapur kıskandıran", "çatı kedisi", "terzi ölçülü" (`amcaSesi.ts:161-171`). Bunlar tam reddedilen "mahalle/İstanbul süsü" (bkz. kullanıcı notu: "Rezil oldun, bütün mahalle gördü" yapay bulundu). Öneri: lakapları iğne havuzunun sesiyle yeniden yaz ya da LAKAP_ON'u kapat.
- Günün hava bildirimi de süslü: "Boğaz'da sis var, vapurlar düdükte.", "Bu gece dolunay, Boğaz'da yakamoz.", "Gece oldu, yıldızlar çatılarda." (`src/game/istanbul.ts:173-180`). Öneri: düz bilgi + kısa emir: "Sis var, dikkat et.", "Kar yağıyor."
- "Tam kıvam!" ve "Dayanamadı!" iyi; ama Korsan'ın "Sesi kısıldı!" etiketi papağanı kastediyor, Korsan'ın kendisi sanılabilir (`app/index.tsx:2800`). Öneri: "Papağan kısıldı!".

## 3. Karakterler 79,99 TL'ye değer mi — 5/10

**Güzel olan**
- Her karakterin kendi şarj, aşırı basış ve düşüş sahnesi var, artı kendi sesi (`GAME_STUDIO.md:2479, 2491-2505`). "Aynı karakter + farklı renk" değil; gerçekten farklı bir koşu izleniyor.
- Kalıcı ürün, geri yükleme var, avantaj satılmıyor (`src/game/karakter.ts:1-3`, `KarakterKart.tsx:45-52`). Dürüst bir model.

**Olmamış olan**
- Dördünü almak 319,96 TL. Toplu paket yok. Pazarlama raporu da paket öneriyor ve fiyatın doğruluğuna kaynak bulamıyor (`reports/Oyun pazarlaması ve oyun içi satış.md`, "Mağaza" bölümü ve madde 6). Öneri: "Dört karakter" paketi 179,99–199,99 TL (kullanıcı kararı).
- Bir karakterin değeri düşüş sahnesinde, ama oyuncu sahneyi satın almadan hiç göremiyor (bkz. madde 4). Görmediği şakaya 79,99 TL vermesi zor.
- Çay "Bir demlik" de 79,99 TL (`GAME_STUDIO.md:2065`). Aynı parayla ya rozet ya bütün bir karakter; karşılaştırınca karakter ucuz, demlik pahalı görünür. Bu satışı bozmaz ama fiyat basamakları birbirini ezmiyor değil. Öneri: fiyatları değiştirmeden önce ilk satış verisini bekle.

## 4. Mağaza ve satın alma sunumu — 4/10

**Güzel olan**
- Kart sade ve dürüst: "Yalnız görünüş değişir; zıplama ve puan aynı." (`src/game/KarakterKart.tsx:58`). Fiyat Apple'dan geliyor, Ekran Süresi kapalıysa açık bir not var (`KarakterKart.tsx:19-21`).
- Bekleyen onay ve hata mesajları kısa ve düz (`KarakterKart.tsx:41-42`).

**Olmamış olan**
- Karaktere tek giriş noktası menüdeki düğme (`app/index.tsx:6872`). Oyun sonu kartında çay önerisi var ama karakter önerisi yok (`app/index.tsx:2934, 6658`). Oyuncu mağazayı aramazsa hiç görmez. Öneri: çay önerisiyle aynı kuralla (3. oyundan sonra, oturumda bir kez, iyi anda) "Mafya ile dene" satırı.
- Önizleme yok. Kartta 44×88 px durağan resim ve bir cümle var (`KarakterKart.tsx:66-69`). Şakanın kendisi (polis, büyü ekranı, uçan peruk) görünmüyor. Öneri: her satırda kısa bir döngü ya da düşüş karesi; daha iyisi bir "deneme koşusu" (bkz. sondaki satış önerisi).
- Satın alınca karakter seçiliyor ama kutlama yok (`KarakterKart.tsx:40`). Çay alınca "Eline sağlık!" ekranı var (`CayKart.tsx:67-70`); karakterde de kısa bir "Mafya hazır" anı satın almayı ödüllendirir.

## 5. Çay bahşişi — 7/10

**Güzel olan**
- Dürüst ve sıcak metin: "Oyun ücretsiz ve reklamsız... Oyunu kolaylaştırmaz." (`src/game/CayKart.tsx:76-77`).
- Öneri zamanı doğru: ilk 3 oyunda yok, iyi bir anda, oturumda bir kez, kapatılabilir (`src/game/cay.ts:19`, `app/index.tsx:2934-2935, 6658-6664`).
- Üç basamak adları güzel: Bir çay, Bir demlik, Semaver (`cay.ts:10-12`).

**Olmamış olan**
- Açıklamalar laf kuralına uymuyor: "İnce belli bardakta tavşan kanı", "Bütün mahalleye yeter" (`cay.ts:10-11`). İkincisi tam reddedilen mahalle süsü. Öneri: "Amcaya bir çay.", "Amca bütün gün içer.".
- Çay alındığında yalnız menüde rozet var. Oyunda Amca'nın elinde çay ya da başka görünür bir iz yok (**doğrulanmadı**, kodda rozet dışında iz bulmadım). Görünür küçük bir iz, bahşişi başkalarına da gösterir.

## 6. App Store ve tanıtım metinleri — 5/10

**Güzel olan**
- Ad, alt başlık ve görsellerde gaz yok; karakter sınırları ölçülmüş (`ai_review_evidence/PAZARLAMA-2026-12-12/APP-STORE-METIN.md:4-20`).
- İçerik üreticisi brifinde "Reklam" etiketi zorunlu tutulmuş (`TANITIM-METINLERI.md:64`). Doğru.
- Mağaza görselleri gerçek oyun ekranı; "Dört absürt karakter." görseli kısa ve net (`appstore/iphone-6.9/04-karakterler.png`).

**Olmamış olan**
- Metinler eski durumu anlatıyor:
  - 30 günlük video planının 13. ve 14. günleri reddedilen DISKO-PIST'i gösteriyor: "Dansçı: ayağı kareye yapışıyor", "Sök şunu ayağımdan." (`TANITIM-METINLERI.md:88-89`; red `GAME_STUDIO.md:2500`).
  - 9. gün "adamlar parayı topluyor" diyor; düşüşte artık polis geliyor (`TANITIM-METINLERI.md:84`; `src/game/karakter.ts:30-31`). Ham görsel `ham/iphone/06-mafya-dusus-sonbahar.png` de eski iki adamı gösteriyor.
  - Öneri: 9, 13 ve 14. günleri peruk ve polis sahnesine göre yeniden yaz; ham görseli yeniden çek.
- Amca her yerde "pijamalı" anlatılıyor ("Pijamalı Amca İstanbul çatılarında!", basın bülteni), ama oyunda "Eşofman, bıyık, terlik." (`APP-STORE-METIN.md:12`, `TANITIM-METINLERI.md:44`, `karakter.ts:21`). Oyuncu ilk ekranda eşofman görür. Öneri: "eşofmanlı" yaz; pijama yalnız gecede varsa öyle de.
- Önizleme videosu (28 sn) baştan sona Mafya ile düz zıplama; hiç düşüş sahnesi, hiç Amca, hiç karakter şakası yok (`klip/onizleme-iphone-6.9-886x1920.mp4`, 2 sn'de bir kare incelendi). Ad "Çatıda Amca" ama Amca görünmüyor. Oyunun en satan şeyi (düşüş şakaları) vitrinde yok. Öneri: son 8–10 saniyeye Cadı büyü ekranı ve Mafya polis sahnesi.
- Karakter listesi görselinde bütün karakterlerde "Seç" yazıyor, fiyat yok (`04-karakterler.png`). Kararlı bilinçli bir seçim ("fiyat yazmadan"), ama ücretli ürünler ücretsiz gibi görünebilir. 2.3 açısından risk düşük, **doğrulanmadı**. Öneri: görsele küçük "Uygulama içi satın alma" notu.

## 7. Apple 4.3 riski — 7/10

**Güzel olan**
- İnceleme notu oyunun sistemlerini somut sayıyor: tam isabet serisi, iksirler, yıldırım, mevsim, Game Center, kozmetik karakterler (`APP-STORE-METIN.md:23`). 4.3(b) savunması için doğru yol.
- Gaz yalnız Amca'da ve vitrinde hiç yok (`GAME_STUDIO.md:2489`; mağaza görselleri ve önizleme kareleri).

**Olmamış olan**
- İnceleme notundaki "it is not a sound-effect or prank app" cümlesi, inceleyene aramadığı bir şeyi aratır. Öneri: bu cümleyi sil; mekanik listesi yeterli.
- Lakap hatası (madde 2) yüzünden gaz sözü satılık karakterlere de sızıyor; incelemede ekran görüntüsü alınırsa "her şey gaz şakası" algısını büyütür. Aynı düzeltme bunu da kapatır.
- Yaş anketi "Crude Humor = Frequent" (`TANITIM-METINLERI.md:114`). 💩 etiketi kalırsa doğru cevap bu; kaldırılırsa "Infrequent" daha geniş kitleye açılır (**doğrulanmadı**, yaş sonucu Apple'ın anketine bağlı).

---

## En iyi 3 şey
1. Cadı'nın "BÜYÜ HATASI" ekranı: yetişkin, absürt, tek bakışta okunuyor (`TerlikFirlat.tsx:102-108`).
2. Oyun sonu iğneleri: kullanıcının istediği sokak ağzı, kısa ve sert, tekrarsız (`copy.ts:16-66`).
3. Dürüst satış modeli: kozmetik, kalıcı, geri yüklenebilir, reklamsız; çay önerisi doğru zamanda (`KarakterKart.tsx`, `cay.ts`).

## En acil 3 düzeltme
1. Lakaptaki gaz sızıntısı: satılık karakterlere "fokurdayan / tüpü sızdıran" gitmesin (`amcaSesi.ts:178-179`). Kural ihlali ve 4.3 riski.
2. Tanıtım metinlerini güncelle: reddedilen pist karesi (13–14. gün), eski "adamlar" (9. gün) ve "pijamalı" yerine "eşofmanlı" (`TANITIM-METINLERI.md`, `APP-STORE-METIN.md`).
3. Önizleme videosuna düşüş şakalarını ve Amca'yı koy; şu an düz bir zıplama oyunu gibi duruyor (`klip/onizleme-iphone-6.9-886x1920.mp4`).

## Satışı en çok artıracak 1 şey
**"Bu karakterle bir koşu dene."** Satın alınmamış karakterle tek koşu, karakterin kendi düşüş sahnesiyle biter, ardından fiyat düğmesi çıkar. Şu an oyuncu şakayı hiç görmeden 79,99 TL istiyoruz. Deneme bunu çözer ve fizik, skor ya da zorluğa dokunmaz (yalnız görünüş). Pazarlama raporu da aynı öneriyi yapıyor; daha önce reddedilmiş bir fikir değil. Kullanıcı kararı.

Not: Satın alma akışını cihazda denemedim; fiyatların App Store'da 79,99 TL olarak geldiği ve lakap hatasının ekranda göründüğü doğrulanmadı.
