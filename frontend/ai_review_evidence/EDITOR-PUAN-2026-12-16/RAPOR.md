# Byzantion: editör puanları (16 Aralık 2026)

Beş editör oyunu birbirinden habersiz puanladı. Hiçbiri gerçek telefonda oynamadı ve sesleri dinlemedi. Kodu, ekran görüntülerini, videoları ve kayıtları incelediler. Aşağıdaki önemli iddiaların bir kısmını kodda ben de kontrol ettim; bunlar "✔ kontrol edildi" diye işaretli.

## Puanlar

| Editör | Genel | Ne puanladı |
|---|---|---|
| Kıvılcım (bağımsız, bütün oyun) | **7,4** | oynanış 8 · görsel 8,5 · mizah 8 · karakter/satış 7,5 · ses 7 · mağaza sayfası 6,5 · teknik 6,5 |
| Oynanış | **6,7** | dokunuş 8 · şarj okunurluğu 6 · tam isabet 4,5 · zorluk 6 · iksir/yıldırım 5,5 · tekrar oynatma 7 · ceza adaleti 6,5 · karakterler 8 |
| Görsel | **6,6** | sanat yönü 7 · karakter çizimleri 8 · menü/kart 6 · efektler 7 · mağaza görselleri/klipler 5 |
| Mizah ve satış | **6** | ton 7 · laflar 6 · 79,99 TL'ye değer mi 5 · mağaza/satın alma sunumu 4 · çay bahşişi 7 · mağaza metinleri 5 · Apple 4.3 riski 7 |
| Teknik ve ses | **5,7** | kod 6 · performans 6 · paket boyutu 4 · satın alma 7 · App Store hazırlığı 6 · ses düzeyi 5 · ses ayarı 6 |
| **Ortalama** | **6,5** | |

Kıvılcım daha cömert puanladı. Alan editörleri kendi konularında daha sert davrandı. Örneğin görselde Kıvılcım 8,5, görsel editörü 6,6 verdi.

## Güzel olanlar (editörlerin birleştiği yerler)

1. **Karakterler ve şakaları.**
   - Cadı'nın mavi "BÜYÜ HATASI" ekranı, Korsan'ın cama yapışan haritası ve Dansçı'nın havada kalan peruğu, düşüşü karakterin şakasına çeviriyor.
   - Çizimler küçük boyutta da okunuyor. Görsel editörü 8, oynanış editörü 8 verdi.
   - Bunlar, satın almak için çizim farkından öte bir sebep oluyor.
2. **İstanbul sahnesi.**
   - Boğaz, renkli cumbalar ve kiremitler çatıları belirgin kılıyor.
   - Kar ve sonbahar aynı şehre iki ayrı görünüm veriyor.
3. **Tek dokunuş.**
   - Kural tek cümleyle anlaşılıyor (8).
   - İksir aynı harekete yeni bir karar ekliyor. Kıvılcım iksir testini çalıştırdı, 11.144 durumun hepsi geçti.
4. **Kartpostal biçimli bitiş kartı ve çay bahşişi** sıcak duruyor (7).
5. **Satılık karakterler oyunu bozmuyor.** Zıplama ve puan aynı, kart da bunu açıkça söylüyor.

## Olmamış olanlar, nedenleriyle

### 1. Tam isabetin anlamı zayıf (oynanış 4,5, Kıvılcım)
- **Puan vermiyor.** Etkin ayarda `scorePerfectBonus: 0` (`src/game/config.ts:198`). ✔ kontrol edildi.
- **Tek kulede ekranda yazı yok.** Yalnız parçacık, ses ve titreşim var. Sessiz oynayan oyuncu fark etmiyor.
- **Dar kulede neredeyse her iniş tam isabet sayılıyor.** İsabet şeridi 44 birim, dar kuleler 38–46 birim.
- **Öneriler:**
  - Onay gerektirmeyen: ilk tam isabette ve 3'lü seriden sonra kısa bir yazı ya da sayaç göster.
  - Onay gerektiren: şeridi kule genişliğine göre ayarla, seriyi bonusa bağla. Bu bir skor kuralı.

### 2. "Tam kıvam" düşülen zıplamada da +2 veriyor (oynanış)
- **Sorun:** Bonus parmak kalkınca ekleniyor, inişi beklemiyor.
- **Kanıt:** Klipte puan 94'ten 96'ya çıkıyor, karakter aynı zıplamada düşüyor ve 96 rekor sayılıyor (`klip/02-fazla-basis-dusus.mp4`).
- **Öneri:** Bonus inişte verilsin. Bu bir skor kuralı, senin onayını ister.

### 3. Satın almadan önce şaka görünmüyor (mizah 5, Kıvılcım, oynanış)
- **Sorun:** Kartta yalnız sabit resim ve açıklama var. Oyuncu 79,99 TL vermeden önce şakayı göremiyor.
- **Eksik:** Oyun sonunda satın almaya hiçbir yönlendirme yok.
- **Ortak öneri:** Üç editör, en çok satışı bu öneri artırır diye ayrı ayrı yazdı.
  - Kartta 5–7 saniyelik "Önizle" klibi olsun. İlk deneme Cadı ile yapılsın.
  - Ya da bitiş kartına "Bu karakterle bir koşu dene" düğmesi konsun.

### 4. Mağaza vitrini oyunun gerisinde kalıyor (görsel 5, mizah 5, Kıvılcım 6,5)
- **Eski metinler.** Bunları ben yazmıştım. ✔ kontrol edildi.
  - Basın bülteninde Amca "pijamalı" (`TANITIM-METINLERI.md:41,44`). Oyunda eşofmanlı.
  - Anahtar kelimelerde "pijama" var (`APP-STORE-METIN.md:11`).
  - 30 günlük video planının 9. günü parayı toplayan adamları anlatıyor (`TANITIM-METINLERI.md:84`), oysa artık polis geliyor.
  - 13. gün reddedilen pist karesini anlatıyor (`TANITIM-METINLERI.md:88`).
- **Eski görüntüler.** `klip/02-fazla-basis-dusus.mp4` ve `ham/iphone/06-mafya-dusus-sonbahar.png` hâlâ iki adamı ve "Biz bir şey görmedik." yazısını gösteriyor.
- **Karakter görseli:**
  - Başlık "Dört absürt karakter" ama ekranda beş kişi var. Kıvılcım "Dört ek karakter" öneriyor.
  - Test paketi yüzünden hepsinde "Seç" yazıyor.
  - "Yalnız görünüş değişir; zıplama ve puan aynı." satırı koyu bandın altında kalıp okunmuyor.
- **İksir görseli:** Yalnız daralmayı gösteriyor, Amca'nın gaz izi de kadrajda.
- **Önizleme videosu:** 28 saniye boyunca Mafya düz zıplıyor. Düşüş yok, Amca yok, şaka yok.

### 5. Gaz kuralı bir yerde bozuluyor (mizah)
- **Sorun:** Bitişteki lakap hangi karakterin seçili olduğuna bakmıyor. Mafya, Cadı ya da Dansçı fazla basınca da "fokurdayan" ya da "tüpü sızdıran" lakabını alıyor.
- **Yer:** `src/game/amcaSesi.ts:178-179`. ✔ kontrol edildi.
- **Neden önemli:** Bu, "gaz yalnız Amca'da" kuralına aykırı ve Apple 4.3 riskini artırıyor.

### 6. Satın alma riskleri (teknik, Kıvılcım)
- **Kilitlenme riski:**
  - Açılışta mağazadan gelen liste yerel kaydın üstüne yazılıyor (`app/index.tsx:1629`). ✔ kontrol edildi.
  - Liste bir kez boş gelirse satın alınmış karakter kilitlenir ve oyuncu Amca'ya döner. Bunun gerçekte olup olmadığı doğrulanmadı.
- **Geri yükleme:** Ağ hatası yutuluyor. Ağ yokken oyuncuya "satın alma bulunamadı" deniyor.
- **Fiyat yüklenmezse:** Düğmede "…" kalıyor; hata mesajı ya da "Tekrar dene" yok.
- **Test dosyası:** Yerel StoreKit test dosyasında 4 karakter ürünü yok.

### 7. Ses (teknik 5, Kıvılcım 7)
- **Tam isabet sesinin lisansı:** ElevenLabs'in ücretsiz planında üretildi; bu plan ticari kullanıma izin vermiyor. Yeni adaylardan biri seçilip değiştirilmeli.
- **Diğer seslerin lisansı:** Mafya, Cadı ve Dansçı seslerinin hangi planda üretildiği hiçbir yerde yazmıyor.
- **Ses düzeyleri arasında yaklaşık 18 LU fark var.** Bu bir ölçüm, kulakla dinlenmedi.
  - En yüksek ses düşüş, en kısığı terlik.
  - Mafya'nın ve Amca'nın uzun zıplaması kısa zıplamasından daha kısık.
  - Çoğu `src/game/sfx.ts` içindeki ses düzeyi tablosuyla düzelir.

### 8. Görsel pürüzler (görsel, Kıvılcım)
- **Bulut ve yıldırım:** Düz vektör çizim, kalın siyah çizgili. Boyalı sahnenin üstünde çıkartma gibi duruyor. Ayrıca üç ayrı bulut tarzı var.
- **Kubbe katmanı:** Çatıların arkasındaki soluk kubbeler leke gibi görünüyor.

### 9. Mekanik adalet (oynanış)
- **İksir rengi:** 600 ms'de bir değişiyor ve havadayken alınıyor. Hangi rengin geleceği pratikte şansa kalıyor.
  - Öneri: renk, parmak kalktığında sabitlensin.
- **Yıldırım:** İnişten 850 ms sonra çarpıyor; şarj sırasında da çarpıyor ama sonucu yok.
  - Öneri: önceden uyarı versin, şarjda çarpmasın.
- **Zorluk:** Geç oyunda boşluklar daralıyor (340'tan 260'a) ve 60. kuleden sonra artık değişmiyor.
- **İlk dakikalar:** İlk 20 kulede 5–6 tanıtım yazısı çıkıyor, bu fazla.

### 10. Teknik
- **Paket büyük:** Görseller ve sesler 201 MB tutuyor, bunun 132 MB'ı karakter PNG'leri.
  - Beş mevsim cephe görseli 8400×1340 piksel. Açılınca her biri yaklaşık 45 MB bellek tutar (hesap).
- **Gereksiz ses oynatıcıları:** Açılışta 75 oynatıcı kuruluyor, kullanılmayan karakterlerinkiler de dahil.
- **Kaybolma hatası:** Dansçı ve Mafya uzun bir simülatör oturumunda uçuşta kayboldu.
  - Daha önce incelendi ama yeniden üretilemedi (`DANSCI-KAYBOLMA-2026-12-16/NOT.md`).
  - Kıvılcım bunu en acil düzeltme sayıyor.
- **Yayından önce kapatılacak:** Open-Meteo yedek hava kaynağı (`src/game/istanbul.ts:72`).
- **Kod denetimi:** `tsc` yalnız `src/theme.ts` içindeki eski 4 hatayı veriyor.

## Benim önerdiğim sıra

**Onay gerektirmeyen, kısa işler:**
1. Lakap gaz hatası: tek satır.
2. Eski tanıtım metinleri: pijama, adamlar, kare.
3. Satın alma güvenliği: mağaza listesi boş gelirse yerel kaydı silmesin; geri yükleme ve fiyatta "Tekrar dene".
4. Tam isabet sesi için seçim. Adaylar `TAM-ISABET-SES-2026-12-05/yeni-2026-12-16/DINLE.html`'de duruyor.
5. Ses düzeylerini dengelemek.

**Senin kararın gerekenler:**
- Tam kıvam bonusu inişte verilsin mi (skor kuralı)?
- Tam isabet puan versin mi, şerit daralsın mı?
- İksir rengi parmak kalkınca sabitlensin mi? Yıldırım önceden uyarsın mı?
- Kartta "Önizle" ya da bitişte "Bu karakterle dene" olsun mu?
- Vitrin yayından önce yeniden çekilsin mi? Polisli düşüş, iksir, şakalı önizleme videosu.

## Dosyalar
- `editor-kivilcim.md`
- `editor-oynanis.md`
- `editor-gorsel.md`
- `editor-mizah-satis.md`
- `editor-teknik-ses.md`
- Brif: `BRIF.md`
- Kıvılcım'ın ham çıktısı: `kivilcim.log`
