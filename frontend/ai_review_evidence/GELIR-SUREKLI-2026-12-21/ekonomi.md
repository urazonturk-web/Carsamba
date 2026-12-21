# Byzantion · Karakterlerden sonra sürekli gelir · Ekonomi editörü (2026-12-21)

Kaynak: BRIF.md, eski atölyeler (GELIR-ABSURT, GELIR-YARATICI, GELIR-VAR, GELIR-PLANI, KARAKTER-SATIS) ve kod (`src/game/karakter.ts`, `ozelGun.ts`, `postcards.ts`, `istanbul.ts`, `ShareCard.tsx`, `mevsim-pozlar.ts`).
Kıvılcım'ın listesine (codex-1.log) bakmadan yazıldı.
İşaretler: **[V]** koddan ya da eski kayıttan doğrulandı · **[T]** tahmin. Bütün fiyatlar ve satış oranları **[T]**.

## Önce teşhis

- Bugün satılan tek şey karakter [V]. Karakter pahalı üretilir (pozlar, düşüş, ses, 3 mevsim kıyafeti) [V]. Ayda en fazla bir tane çıkar.
- Karakteri alan oyuncunun, yeni karakter gelene kadar harcayacak bir şeyi yok. Sorun bu.
- Çözüm: karakterden **ucuz** ve **bütün karakterlere birden uyan** ürünler. Oyuncu bir şey alınca elindeki her karakter değer kazansın.
- İkinci çözüm: **takvim**. Oyunda özel gün sistemi [V] ve gerçek İstanbul havası [V] var. Bunlar "bu ay yeni bir şey var" demenin bedava sebebi.

Ortak kurallar: her ürün kalıcı uygulama içi satın alma. "Satın Alımları Geri Yükle" ile geri gelir. Aile Paylaşımı açık. Fizik, puan, sıralama değişmez. Şans kutusu, dirilme, abonelik, bahşiş yok.

Net gelir katsayısı [T, kontrol edilmeli]: Türkiye fiyatına KDV (%20) dahil, Apple Küçük İşletme payı %15. Net ≈ fiyat × 0,708.
79,99 TL → ~56,7 TL · 49,99 → ~35,4 · 39,99 → ~28,3 · 29,99 → ~21,2.

---

## 1. On beş fikir (on beş tür)

Biçim: **Ad** — fikrin şakası. Satılan şey · fiyat · kim alır, neden · sunucu · emek (1–5) · Apple riski.

### 1. Çatıya Yanlış Gelenler (karakter dizisi takvimi)
- Şaka: Her altı haftada bir, çatıda hiç olmaması gereken biri daha neden orada olduğunu ciddi yüzle açıklar.
- Satılan: Yeni karakter, 79,99 TL. Bugünkü dört karakterle aynı paket (pozlar, düşüş, ses, mevsim).
- Kim alır: Karakter almış oyuncu. Bir kez para verenin ikinci kez vermesi en kolay alışveriştir.
- Sunucu: yok. Emek: 4. Apple: düşük.
- Not: Hangi karakter olacağı bu raporun işi değil. Kullanıcının zevki kalibrasyonla bulunuyor (bkz. red notları).

### 2. Kötü Gün (karakter başına ikinci düşüş)
- Şaka: Her karakterin bir düşüşü var; parası olanın iki.
- Satılan: Sahip olunan karaktere ikinci düşüş sahnesi, 39,99 TL.
- Kim alır: Yalnız o karakterin sahibi.
- Sunucu: yok. Emek: 3. Apple: düşük.

### 3. Sırttaki Eşya (Boşluğa Taşınma ailesi)
- Şaka: Nakliyeci fazla para istedi; Amca buzdolabını sırtına bağlayıp çatıdan taşınıyor.
- Satılan: Bir eşya 39,99 TL. Sırtta ip gıcırtısı, inişte kendi "güm" sesi. Düşünce önce eşya ekrana çarpar, sonra terlik. Sonuç ekranında emlakçının ilanı ("Eşyalı: tüplü televizyon, çekmiyor").
- Kim alır: Herkes. Eşya her karakterle oynanır. Karakter sayısı arttıkça eşyanın değeri artar.
- Sunucu: yok. Emek: 3 (ilk eşya, bağlama noktası), sonra 2. Apple: düşük.
- Dayanak: Oylamada en çok puanı alan aile (30 puan) [V] ve kullanıcının ölçüt saydığı örnek [V].

### 4. Anlatıcı (ses paketi)
- Şaka: Düşüş komik değil; birinin onu çok ciddiye alması komik.
- Satılan: Bir anlatıcı 49,99 TL. Zıplama, kıl payı iniş ve düşüşe kısa sözler. Örnekler: belgesel anlatıcısı ("Sürüden ayrılan yaşlı erkek. Hata yaptı."), navigasyon sesi ("Rota yeniden hesaplanıyor. Zemin bulunamadı."), hayali bir maç spikeri.
- Kim alır: Her karakterle çalıştığı için herkes. Paylaşılan videoyu da değiştirir.
- Sunucu: yok. Emek: 2 (metin + ses kaydı ya da yerel ses üretimi). Apple: düşük. Gerçek kişi taklidi yok.
- Dayanak: Susturucu ailesi ikinci sırada (26 puan) [V]; ses satışı plan raporunda var [V].

### 5. Bilirkişi Raporu (sonuç kartı)
- Şaka: Resmî ciddiyetle yazılmış rapor, kusurun %100'ünü yerçekimine, %0'ını sana yükler.
- Satılan: Paylaşım kartının "rapor" biçimi, 49,99 TL. Gerçek koşunun sayılarıyla dolar (aralık, kule, hava, saat). Sonra yeni şablonlar 29,99 TL (hasar dosyası, kiralık boşluk ilanı).
- Kim alır: Paylaşan oyuncu. Ürün kendi reklamını yapar; her kartta mağaza bağlantısı var [V].
- Sunucu: yok. Emek: 2 (`ShareCard.tsx` hazır [V]). Apple: düşük. Gerçek kurum, arma, "T.C." yok.
- Dayanak: Düşüş dosyası ailesi 20 puan [V].

### 6. Arkanda Kalan (zıplama izi)
- Şaka: Amca'nın çatılarda bıraktığı tek iz ödenmemiş fatura.
- Satılan: İz 29,99 TL.
- Kim alır: Az kişi. İz küçük ve hızlı geçiyor.
- Sunucu: yok. Emek: 2. Apple: düşük.

### 7. Takvim Düşüşü (özel güne bağlı, süreli satış)
- Şaka: Yılbaşında düşen Amca çekilişe girer; yine çıkmaz.
- Satılan: O güne özel düşüş sahnesi, 39,99 TL. Yalnız o hafta satılır, alan sonsuza dek kullanır. Şapkalar bugünkü gibi bedava kalır [V].
- Hangi günler: Yılbaşı, Sevgililer, Hıdrellez, Cadılar Bayramı [V: sistemde var]. Bir de gerçek havaya bağlı günler: yılın ilk karı, ilk 35 derece günü (hava verisi var [V]).
- Satılmayacak günler: Cumhuriyet, 23 Nisan, Paskalya. Millî gün, çocuk günü, dinî gün. Bunlar bedava kalır.
- Kim alır: Koleksiyoncu ve o hafta oynayan herkes. "Bu yıl kaçırdım" duygusu gerçek; sahte sayaç yok.
- Sunucu: yok (tarih cihazda hesaplanıyor [V]). Emek: 2–3. Apple: orta-düşük. Süre ve fiyat dürüst yazılırsa sorun yok; sahte geri sayım ret sebebi olur.

### 8. Yeni Güzergâh (semt paketi)
- Şaka: Rumeli Feneri'nde yol bitti; Amca kabul etmedi.
- Satılan: 12 yeni durak ve 12 kartpostal, 99,99 TL.
- Kim alır: Albümü bitiren az sayıda oyuncu.
- Sunucu: yok. Emek: 5 (her arka plan kar, kış, sonbahar, yağmur sürümleriyle). Apple: düşük.

### 9. Tapu (tek seferlik destekçi paketi)
- Şaka: Para verenin adı bir boşluğun tapusuna yazılır. Boşluk yine boş.
- Satılan: Bugünkü 4 karakter + oyuncunun adının yazdığı tapu kartı, 249,99 TL (tek tek 319,96 TL).
- Kim alır: Oyunu seven, hepsini bir kerede almak isteyen.
- Sunucu: yok. Emek: 1. Apple: düşük.

### 10. Hediye Et
- Şaka: Arkadaşına Mafya Babası'nı alırsın; artık sana borçlu.
- Satılan: Bir karakteri arkadaşa hediye etme.
- Kim alır: Az kişi.
- Sunucu: **gerekir**. Cihazda üretilen kod kolay kopyalanır. Apple teklif kodları elle dağıtılır, satış akışına uymaz [T]. Emek: 4. Apple: orta (hediye yalnız IAP ile olur, iade yalnız alana).

### 11. iMessage Çıkartmaları
- Şaka: Tartışmayı kazanınca karşı tarafa çatıdan düşen Amca yollarsın.
- Satılan: Ayrı çıkartma paketi, 29,99 TL.
- Kim alır: Türkiye'de iMessage az kullanılıyor [T]. Çok az kişi.
- Sunucu: yok. Emek: 2 (ayrı uzantı). Apple: düşük.

### 12. Gerçek Terlik (fiziksel ürün)
- Şaka: Ekrana çarpan terliğin gerçeği kapına gelir.
- Satılan: Terlik, kartpostal seti. IAP ile satılamaz; dışarıdan satış.
- Kim alır: Çok az kişi.
- Sunucu: dükkân, stok, kargo gerekir. Emek: 5. Apple: düşük, ama işin tamamı oyun dışı.

### 13. Reklamla Bir Koşu
- Şaka: Mafya Babası'nı bir koşuluğuna kiralarsın; kira reklam.
- Satılan: Reklam izleyince satılık karakterle bir koşu.
- Kim alır: Almadan denemek isteyen.
- Sunucu: yok (reklam ağı SDK'sı gerekir). Emek: 3. Apple: düşük. **Sınır:** reklam ancak günde ~1.000 aktif oyuncudan sonra [V].

### 14. Aidat (abonelik)
- Şaka: Boşluğun da aidatı var; her ay gelir.
- Satılan: Ayda 59,99 TL, çıkan her şey dahil.
- Kim alır: Çok oynayan az kişi.
- Sunucu: yok. Emek: 2. Apple: orta (aboneliğe sürekli yeni içerik şart). **Kullanıcı daha önce "hayır" dedi** [V].

### 15. Eksik Kartpostal
- Şaka: Kuzguncuk'a varamayan Amca kartpostalı satın alır; sahte olduğu belli.
- Satılan: Albümdeki eksik kartpostalı açmak, 19,99 TL.
- Kim alır: Sabırsız koleksiyoncu.
- Sunucu: yok. Emek: 1. Apple: düşük.

---

## 2. Eleme

Test: **"Bunu kim satın alır, neden, 6. ayda hâlâ alacak bir şey var mı?"**

| # | Fikir | Kim, neden | 6. ayda yeni şey? | Karar |
|---|---|---|---|---|
| 1 | Karakter dizisi | Karakter alan, yine alır | Evet, her 6 haftada bir | **KALIR** |
| 2 | Kötü Gün | Yalnız sahibi | Evet ama | Eler. Kullanıcı "aynı karakter + farklı efekt" kalıbını sevmedi [V]. Yedek. |
| 3 | Sırttaki Eşya | Herkes, her karakterle | Evet, her ay bir eşya | **KALIR** |
| 4 | Anlatıcı | Herkes, videosu değişir | Evet, iki ayda bir | **KALIR** |
| 5 | Bilirkişi Raporu | Paylaşan, reklamını yapar | Evet, yeni şablon | **KALIR** |
| 6 | Zıplama izi | Kimse yeterince görmüyor | Evet ama satmaz | Eler |
| 7 | Takvim Düşüşü | O hafta oynayan herkes | Evet, takvim hiç bitmez | **KALIR** |
| 8 | Yeni Güzergâh | Az kişi | Bir kez | Eler. Emek 5, yıl içinde bir kez yapılır; belki bedava güncelleme olur. |
| 9 | Tapu | Hayran, bir kez | Hayır | Beşe girmez. Fiyat aracı olarak kullanılır (aşağıda). |
| 10 | Hediye | Az kişi | — | Eler. Sunucu ister. |
| 11 | Çıkartma | Çok az kişi | — | Eler. Sonra bedava tanıtım olarak düşünülebilir. |
| 12 | Gerçek terlik | Çok az kişi | — | Eler. Oyun dışı iş. |
| 13 | Reklamla koşu | Deneyen | — | Şimdi eler (1.000 oyuncu sınırı). Yerine reklamsız "bir koşu dene" önerilir. `KarakterOnizle.tsx` var [V]. |
| 14 | Aidat | Az kişi | Evet | Eler. Kullanıcı reddetti; katalog 6. ayda 15 ürünü geçmeden güçlü gerekçe yok. |
| 15 | Eksik kartpostal | Sabırsız | Hayır | Eler. Koleksiyonu para ile atlamak albümü değersizleştirir. |

### Kalan beş

1. **Çatıya Yanlış Gelenler** — karakter dizisi. Ana gelir. Pahalı ama en çok satan.
2. **Sırttaki Eşya** — her karakterle çalışan ucuz ürün. Aylık.
3. **Anlatıcı** — her karakterle çalışan ses. İki ayda bir.
4. **Takvim Düşüşü** — süreli, gerçek takvime ve havaya bağlı. Yılda 5–6 kez.
5. **Bilirkişi Raporu** — paylaşım kartı. Hem satış hem yayılma.

Neden bu beşi birlikte çalışır: 2, 3 ve 5 her karakterle çarpılır. Yeni karakter alan oyuncu, elindeki eşya ve anlatıcıyı yeni karakterle de oynar. Eşya ve anlatıcı alan oyuncu karakteri daha çok ister. Takvim, "bu ay ne var" sorusunun cevabıdır.

### Beşin dışındaki araçlar (ürün değil, düzen)
- **Tapu paketi:** Mevcut 4 karakter tek seferde 249,99 TL. Tek tek alanın yanında pahalı görünmez; çok seven tek seferde öder.
- **Aile Paylaşımı açık:** Kalıcı ürünlerde Apple izin veriyor. Ailede bir kişi alır, herkes oynar; alım kararını kolaylaştırır.
- **Koleksiyon ödülü bedava kalır:** Kediler ve Kartpostal albümü bitince bedava bir eşya. Para ile atlanmaz.
- **Önizleme:** Her ürün almadan önce bir kez tam görünür. Önceki atölyelerdeki "ilki bedava" kuralı.

---

## 3. Altı aylık takvim

Varsayım: Yayın 2027 Şubat başı (Ay 1). Yayın tarihi kullanıcının kararı; bu takvim yalnız sıralamadır. Ayın tarihleri `ozelGun.ts` takvimine göre.

| Ay | Çıkanlar | Not |
|---|---|---|
| 1 · Şubat | Yayın: 4 karakter + Tapu. **Sırttaki Eşya #1 bedava** (tüplü televizyon, sistemi tanıtır). **Takvim Düşüşü: Sevgililer** (14 Şubat haftası). | Bedava eşya, sonraki eşyaların satış kapısı. |
| 2 · Mart | **Anlatıcı #1** (belgesel). **Eşya #2.** | Paskalya satılmaz, şapkası bedava kalır. |
| 3 · Nisan | **Karakter #5.** **Bilirkişi Raporu.** | 23 Nisan satılmaz. |
| 4 · Mayıs | **Takvim Düşüşü: Hıdrellez** (5–6 Mayıs). **Eşya #3.** **Anlatıcı #2** (navigasyon). | |
| 5 · Haziran | **Karakter #6.** **Rapor şablonu #2** (kiralık boşluk ilanı). | |
| 6 · Temmuz | **Takvim Düşüşü: İlk 35 derece günü** (gerçek havaya bağlı). **Eşya #4.** **Anlatıcı #3.** | 6. ayda hâlâ üç yeni ürün var; ardından Cadılar, Yılbaşı, ilk kar gelir. |

Üretim temposu: ayda bir küçük ürün (eşya ya da anlatıcı), 6–8 haftada bir karakter. Görsel üretimi her seferinde Kıvılcım çağrısı ve kullanıcı onayı ister.

### Gelir mantığı (hepsi varsayım)

Varsayımlar:
- **V1 · Aylık aktif oyuncu:** 10.000 ile hesaplandı. Gerçek sayı yok; oyun mağazada değil. 2.000 ve 30.000 için sonuç doğrusal ölçeklenir.
- **V2 · İlk ayda alan oranı (aylık aktif oyuncuya göre):** karakter %2, eşya %1, anlatıcı %1, takvim düşüşü %1,5, rapor %1,5, rapor şablonu %1. Tahmin; ölçülmedi.
- **V3 · Net katsayı:** 0,708 (KDV %20 dahil fiyat, Apple %15). Muhasebeci ile doğrulanmalı.
- **V4:** Yalnız ürünün ilk ayı sayıldı. Sonraki aylarda gelen satış (uzun kuyruk) eklenmedi; eklenirse sonuç artar.
- **V5:** Mevcut 4 karakterin satışı hesaba katılmadı. Tablo yalnız "karakterden sonra" gelen ek parayı gösterir.

Ürün başına ilk ay (10.000 aktif oyuncu):

| Ürün | Fiyat | Alan | Net |
|---|---|---|---|
| Karakter | 79,99 | 200 | ~11.330 TL |
| Bilirkişi Raporu | 49,99 | 150 | ~5.310 TL |
| Takvim Düşüşü | 39,99 | 150 | ~4.250 TL |
| Anlatıcı | 49,99 | 100 | ~3.540 TL |
| Eşya | 39,99 | 100 | ~2.830 TL |
| Rapor şablonu | 29,99 | 100 | ~2.120 TL |

Aylara göre ek net gelir:

| Ay | Hesap | Net |
|---|---|---|
| 1 | Sevgililer | ~4.250 TL |
| 2 | Anlatıcı + Eşya | ~6.370 TL |
| 3 | Karakter + Rapor | ~16.640 TL |
| 4 | Hıdrellez + Eşya + Anlatıcı | ~10.620 TL |
| 5 | Karakter + Şablon | ~13.450 TL |
| 6 | Sıcak günü + Eşya + Anlatıcı | ~10.620 TL |
| **Toplam** | | **~62.000 TL** |

- 2.000 aktif oyuncuda ~12.400 TL, 30.000'de ~186.000 TL.
- Karakterlerin payı ~%37. Yani gelirin üçte ikisi karaktersiz ürünlerden gelir. Bugün bu kısım sıfır.
- Asıl kaldıraç oyuncu sayısı. Bu yüzden Bilirkişi Raporu (paylaşılan kart) ve Anlatıcı (paylaşılan videonun sesi) yayılmaya hizmet ettiği için listede.

### Ölçmek için (sunucusuz)
- App Store Connect satış raporu: ürün başına adet. Yeterli.
- Kontrol noktası Ay 3 sonu: eşya ve anlatıcı ayrı ayrı aktif oyuncunun %0,5'ini geçmediyse fiyat 29,99'a iner ya da tür değişir.

---

## Kullanıcıya sorulacaklar
1. Sırttaki Eşya ilk sürümde yalnız Amca'da mı, yoksa dört karakterde birden mi? (Dördünde emek ikiye katlanır.)
2. Takvim Düşüşü'nün yalnız o hafta satılması kabul mü?
3. Anlatıcı sesi gerçek seslendirmen mi, yerel ses üretimi mi?
4. Tapu paketi 249,99 TL uygun mu?

Sınırlar: Fiyatlar, oranlar ve aktif oyuncu sayısı tahmin. KDV ve Apple payının Türkiye'deki tam hesabı doğrulanmadı. Kod değişmedi. Kıvılcım çağrısı yapılmadı. App Store gönderimi önerilmedi (yayın bekliyor).
