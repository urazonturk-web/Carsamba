# Editör raporu: Mizah ve satış, ikinci tur (2026-12-18)

Kapsam: ton, oyun içi laflar, karakterler fiyatına değer mi, mağaza ve satın alma sunumu, mağaza metinleri, Apple 4.3 riski. Çay bahşişi kaldırıldığı için o başlık yok (`f40a9ee`).
Gerçek cihazda oynamadım, satın alma denemedim. Kodu, `11874ee` (metin sadeleşmesi) ve `61f53a7` (editör düzeltmeleri) değişikliklerini, mağaza metinlerini ve yeni tanıtım videosundan çıkardığım kareleri inceledim (`/private/tmp/claude-501/s/237543251768/scratchpad/editor-mizah/grid.jpg`).

| Başlık | Önceki | Şimdi | Neden |
|---|---|---|---|
| 1. Ton | 7 | 7 | Sadeleşme tonu düzeltti; 💩 etiketi hâlâ duruyor. |
| 2. Oyun içi laflar | 6 | 7 | Lakap, hava, kartpostal, ipucu düz konuşmaya döndü. Birkaç eski etiket kaldı. |
| 3. Karakterler 79,99 TL'ye değer mi | 5 | 6 | "Önizle" ile şaka satın almadan görülüyor. Paket hâlâ yok. |
| 4. Mağaza ve satın alma sunumu | 4 | 5 | Önizle, hata ve "Tekrar dene" geldi. Giriş hâlâ yalnız menüde, satın alma anı sessiz. |
| 5. Mağaza ve tanıtım metinleri | 5 | 5 | Türkçe "eşofmanlı" oldu; İngilizce hâlâ "pajamas"; video planı reddedilen altyazılarla dolu. |
| 6. Apple 4.3 riski | 7 | 8 | Gaz sızıntısı kapandı. İnceleme notundaki "prank app" cümlesi duruyor. |
| **Genel** | **6** | **6,5** | Kod tarafı düzeldi; vitrin (metin, video) aynı yerde kaldı. |

---

## İlk turdaki düzeltmeler yapılmış mı (kodda kontrol)

| İlk tur önerisi | Durum | Dayanak |
|---|---|---|
| Gaz lakabı yalnız Amca'da | **Yapıldı** | `app/index.tsx:2816` `if (kr === "amca") runStatsRef.current.exploded = true;` Satılık karakterde `exploded` hiç doğru olmuyor, lakap "gaz" kümesine düşemez. |
| Lakaplardaki mahalle/vapur süsü | **Yapıldı** | `src/game/amcaSesi.ts:151-168`: "Paspas", "Rekortmen", "Garantici", "Enselenen", "Kaptan". Yer öneki kalktı. |
| Hava bildirimi süslü | **Yapıldı** | `src/game/istanbul.ts:173-180`: "Sis var.", "Kar yağıyor.", "Hava kapalı." |
| Korsan'da "Sesi kısıldı!" | **Yapılmadı** | `app/index.tsx:2819` |
| Amca'da "PATLADI!" + 💩 | **Yapılmadı** | `app/index.tsx:2819-2820`, `SPLAT_ON = true` (satır 694) |
| Önizleme / deneme | **Kısmen** | `src/game/KarakterOnizle.tsx`: kartta döngü (şarj → uçuş → düşüş → şaka). Oynanabilir deneme koşusu yok. |
| Oyun sonunda karakter önerisi | **Yapılmadı** | Tek giriş `app/index.tsx:6971` (menü). |
| Satın alınca kısa kutlama | **Yapılmadı** | `src/game/KarakterKart.tsx` `al()`: `purchased` olunca yalnız `onSahip` + `onSec`. |
| Tanıtım metni: "pijamalı" → "eşofmanlı" | **Kısmen** | Türkçe tamam (`APP-STORE-METIN.md:12`, `TANITIM-METINLERI.md:41-57`). İngilizce promo, anahtar kelime ve öne çıkarma metni hâlâ "pajamas" (`APP-STORE-METIN.md` İngilizce tablo, `TANITIM-METINLERI.md:21`). |
| 30 gün planı: 9. gün polis | **Yapıldı** | `TANITIM-METINLERI.md` 9. gün "polis gelir". |
| İnceleme notunda "not a prank app" cümlesini sil | **Yapılmadı** | `APP-STORE-METIN.md`, App Review notu son cümleleri. |
| Önizleme videosuna düşüş şakası | **Yapılmadı** (mağaza klibi) | `klip/onizleme-iphone-6.9-886x1920.mp4` değişmedi. Yeni deneme videosu (`VIDEO-DENEME-2026-12-18`) polis sahnesini gösteriyor; doğru yön. |

---

## 1. Ton — 7/10 (önceki 7)

**Güzel olan**
- Yeni deneme videosunda şaka doğru yerde: rekor bayrağında düşüş, ekrana yapışan banknot, kelepçeli polis (kareler 11,6–13,5 sn). Söze gerek kalmadan okunuyor. Mizah görüntüden geliyor, metinden değil. Kullanıcının istediği bu.
- Paylaşım mesajı kısa ve sokak ağzında: "Byzantion'da 9 yaptım. Geç bakalım:" (`src/game/ShareCard.tsx:32`). Eskisi reklam cümlesiydi ("amcayla İstanbul çatılarında… Sen de dene!").
- Paskalya menüden kalktı (`src/game/ozelGun.ts`), "din yok" kuralına uyum.

**Olmamış olan**
- Amca'nın aşırı basışı hâlâ "PATLADI!" + 💩 (`app/index.tsx:2819-2820`). Öbür karakterlerde etiket bir olayı söylüyor; Amca'da tuvalet emojisi. Ton en ucuz yerde kalıyor ve yaş anketinde "Frequent Crude Humor"u zorluyor. Öneri: 💨 ya da hiç emoji yok.
- Çoklu zıplama emojisi "🧿🚀" (`src/game/copy.ts` `multiJumpShout`). Nazar boncuğu dinî değil ama "inanç" sınırına yakın ve süs. Öneri: yalnız 🚀 ya da sayı.

## 2. Oyun içi laflar — 7/10 (önceki 6)

**Güzel olan**
- Kartpostal notları artık insanın yazacağı gibi: "Simit aldım, bayattı.", "Salep içtim, ağzım yandı.", "Bir balık tuttum. Küçük." (`src/game/postcards.ts`). Eskisi "Bebek gibi uyuyacağım" türü kelime oyunuydu. En iyi sadeleşme bu.
- Hava bildirimi düz bilgi oldu (`istanbul.ts:173-180`). Süs sıfır.
- İpucu kısaldı, "evlat" sesi korundu: "Daha uzun bas evlat.", "Çok tuttun evlat, bırak." (`src/game/ipucu.ts:10-13`). Satılık karakterde patlama ipucu "Çok beklettin." oluyor (`app/index.tsx:2962`); gaz kuralı doğru.
- Menü alt yazısı "Çatıdan çatıya", album alt yazıları "kedilerin yanına in", "her durakta bir kart" (`11874ee` index.tsx farkı). Kısa ve düz.

**Olmamış olan**
- Lakaplarda hâlâ uydurma kelime ve imge var: "Cetvel", "Kenarcı", "Durakçı", "Frensiz" (`amcaSesi.ts:152-161`). "Cetvel" bir benzetme; "Kenarcı/Durakçı" kimsenin kullanmadığı türetme. Öneri: "Nişancı" tek kalsın; "Kenarcı" yerine "Son anda", "Durakçı" yerine "Gezgin" tek kalsın, "Frensiz" yerine "Sabırsız".
- Korsan'ın "Sesi kısıldı!" etiketi hâlâ belirsiz (`app/index.tsx:2819`). Oyuncu korsanın sesinin kısıldığını sanır. Öneri: "Papağan sustu." Cadı'da "Yaktın süpürgeyi!" iyi, kalsın.
- Durak levhası "Mahalle girişi" (`app/index.tsx:2603`). Bir bölge adı olarak sorun değil ama kullanıcının en çok batan kelimesi "mahalle". Öneri: "İlk durak" ya da yalnız "Harem'e 10 kule".
- `copy.ts:8` `GAME_OVER_LINE = "Havada emindin, yerde şaşkındın."` tam reddedilen karşıtlık/kelime oyunu kalıbı. `FAZ1_UI = true` (`app/index.tsx:420`) olduğu için ekranda görünmüyor; ama `quip` ilk değeri olarak duruyor (`app/index.tsx:1275`). Gerçek ekranda bir an görünüp görünmediği **doğrulanmadı**. Öneri: sil ya da "Bu skoru kimseye gösterme." yap.
- Kapalı Hanım ve iç ses havuzları (`amcaSesi.ts:63-67, 120-140`) hâlâ eski süslü dilde ("Bu bacaklar 1974 model!", "Martılar bile bakakaldı", kapıcı). Kapalı oldukları için oyuncu görmüyor (`HANIM_ON`, `ICSES_ON = false`). Biri ileride açarsa kural bozulur. Öneri: açılmadan önce baştan yazılsın; dosyaya bir satır not yeter.

## 3. Karakterler 79,99 TL'ye değer mi — 6/10 (önceki 5)

**Güzel olan**
- "▶ Önizle" ile oyuncu şakayı satın almadan görüyor (`KarakterKart.tsx`, `KarakterOnizle.tsx`). İlk turdaki en büyük itiraz buydu: görmediği şakaya para vermiyordu.
- Çay kalkınca 79,99 TL'lik demlikle karakterin aynı fiyatta durması sorunu da kalktı. Mağazada tek tür ürün var, karar basit.
- Her karakterin kendi sesi ve düşüş sahnesi var; deneme videosunda polis sahnesi tek başına bir klip taşıyor. Satılan şeyin içeriği gerçek.

**Olmamış olan**
- Dördü 319,96 TL, toplu paket yok (`karakter.ts` ürün listesi). Öneri: "Dört karakter" paketi 179,99–199,99 TL (kullanıcı kararı).
- Önizleme bir resim döngüsü; ses yok, polis/büyü ekranı tam ekran değil. Gerçek düşüşün etkisi (cama yapışma, ekranı kaplayan polis) 240×190 kutuda küçük kalıyor (`KarakterOnizle.tsx:11`). Etkinin telefonda yeterli olup olmadığı **doğrulanmadı**.

## 4. Mağaza ve satın alma sunumu — 5/10 (önceki 4)

**Güzel olan**
- Fiyat gelmezse "Fiyatlar gelmedi. Tekrar dene", geri yükleme başarısızsa açık hata (`KarakterKart.tsx`). Düğmede "…" kalıp susma sorunu bitti.
- Kart cümlesi hâlâ dürüst: "Yalnız görünüş değişir; zıplama ve puan aynı."

**Olmamış olan**
- Karaktere tek kapı menüde "Karakter değiştir" (`app/index.tsx:6971`). Çay önerisi kalkınca oyun sonunda hiçbir satış anı kalmadı. Öneri: 3. oyundan sonra, oturumda bir kez, oyun sonu kartında küçük satır: "Mafya ile dene ▶" (Önizle'yi açar). Fizik ve skora dokunmaz.
- Satın alma anı sessiz: `purchased` gelince karakter seçilip kart açık kalıyor (`KarakterKart.tsx` `al()`). Öneri: kart kapanıp yeni karakterle oyun ekranına dönsün; kısa "Mafya hazır." yazısı.
- Bir satır: kartta "▶ Önizle" bağlantı rengiyle duruyor; fiyat düğmesiyle yan yana olduğu için gözden kaçabilir. Görselde **doğrulanmadı**.

## 5. Mağaza ve tanıtım metinleri — 5/10 (önceki 5)

**Güzel olan**
- Türkçe tanıtım ve basın metni "eşofmanlı" oldu (`APP-STORE-METIN.md:12`, `TANITIM-METINLERI.md:41, 44, 57`).
- 9. gün polis sahnesine göre düzeltildi; 13–14. günler artık peruk ve disko topu (`TANITIM-METINLERI.md` 6. bölüm). Disko topu kodda var (`DiskoIsik.tsx:1`).
- Yeni deneme videosu (`VIDEO-DENEME-2026-12-18`) ilk turdaki "vitrinde şaka yok" itirazına doğru cevap: düşüş ve polis var.

**Olmamış olan**
- İngilizce metin hâlâ "An uncle in pajamas", anahtar kelimede "pajamas", öne çıkarma başvurusunda "in pajamas and slippers" (`APP-STORE-METIN.md` İngilizce tablo; `TANITIM-METINLERI.md:21`). Öneri: "in a tracksuit"; anahtar kelimede "pajamas" → "tracksuit".
- 30 günlük planın altyazıları, kullanıcının bugün reddettiği satırların ta kendisi: "Biraz fazla bastım.", "Kırmızıyı alma dedim.", "Bulutun altında beklenmez.", "Karda da çıkıyor.", "Mallar gitti!", "Tutuklusun!" (`TANITIM-METINLERI.md` 6. bölüm, 2–9. günler). Planın tamamı yeniden yazılmalı; yön için bkz. `altyazi-mizah-satis.md` (tepki ve itiraf dili: "Rekora bir kule kalmıştı", "Polis nereden çıktı ya").
- Mağaza önizleme videosu (`klip/onizleme-iphone-6.9-886x1920.mp4`) hâlâ düz zıplama. Deneme videosundaki polis sahnesi son 5 saniyeye eklenmeli.
- Deneme videosunda altyazı bandı dolu: "Mahalle girişi" levhası, kedi bildirimi ve "Tam isabet ×N" aynı bantta (kareler 2,5 / 7 / 9,5 sn). Altyazı bunların üstüne binerse okunmaz. Kayıtta bunları kapat ya da altyazıyı aşağı al.

## 6. Apple 4.3 riski — 8/10 (önceki 7)

**Güzel olan**
- Gaz artık gerçekten yalnız Amca'da: lakap, ipucu ve aşırı basış etiketi satılık karakterde gazsız (`app/index.tsx:2816, 2819, 2962`). İlk turdaki kural ihlali kapandı.
- İnceleme notu mekaniği somut sayıyor (tam isabet serisi, iksir, yıldırım, mevsim, Game Center, kozmetik karakterler) (`APP-STORE-METIN.md`).
- Mağaza görsellerinde gaz yok (`appstore/iphone-6.9/*.png`).

**Olmamış olan**
- İnceleme notunun son cümlesi "it is not a sound-effect or prank app" hâlâ duruyor. Sorulmamış şüpheyi kendisi açıyor. Öneri: sil.
- 💩 kalırsa yaş anketi "Crude Humor = Frequent" (`TANITIM-METINLERI.md:114`) doğru kalır. Kaldırılırsa "Infrequent" daha geniş kitle verir (**doğrulanmadı**, Apple'ın anket sonucuna bağlı).
- Ham görsellerde `01b-ziplama-amca-gazli.png` var. Mağazaya girmediği sürece sorun yok; yanlışlıkla girmesin.

---

## En iyi 3 şey
1. Metin sadeleşmesi tuttu: kartpostal notları ("Simit aldım, bayattı."), hava, ipucu ve paylaşım mesajı artık insan ağzı (`postcards.ts`, `istanbul.ts`, `ipucu.ts`, `ShareCard.tsx`).
2. "Önizle": karakter şakası satın almadan görülüyor; satışın en büyük engeli kalktı (`KarakterOnizle.tsx`).
3. Gaz kuralı kodda tek yerden sağlam: satılık karakterde `exploded` hiç açılmıyor (`app/index.tsx:2816`).

## En acil 3 düzeltme
1. 30 günlük video planının altyazılarını yeniden yaz; şu an kullanıcının reddettiği satırlar duruyor (`TANITIM-METINLERI.md` 6. bölüm). Paylaşım başlayınca ilk bu kullanılacak.
2. Amca'nın 💩 etiketini 💨 yap, Korsan'ın "Sesi kısıldı!" etiketini "Papağan sustu." yap (`app/index.tsx:2819-2820`).
3. İngilizce metinde "pajamas" → "tracksuit"; inceleme notundan "not a sound-effect or prank app" cümlesini sil (`APP-STORE-METIN.md`, `TANITIM-METINLERI.md:21`).

## Satışı en çok artıracak 1 şey
**Oyun sonunda "Mafya ile dene ▶" satırı.** 3. oyundan sonra, oturumda bir kez. Dokununca Önizle açılır, altında fiyat. Önizle var ama kimse menüye girmezse görmüyor; çay önerisi kalkınca oyunda hiçbir satış anı kalmadı. Fizik, skor ve zorluğa dokunmaz. Kullanıcı kararı.

Not: Cihazda oynamadım. Fiyatın App Store'da 79,99 TL gelmesi, Önizle'nin telefonda nasıl göründüğü ve `GAME_OVER_LINE`'ın bir an görünüp görünmediği doğrulanmadı.
