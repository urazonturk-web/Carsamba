# Tanıtım görselleri ve klipler (2026-12-15)

## Güncelleme (aynı gün, 2. tur)
- İki paket güncel kodla (09ab9f2 dahil) yeniden derlendi.
- 04-karakterler yeniden çekildi: `ham/iphone`, `ham/ipad`, `appstore/iphone-6.9`, `appstore/ipad-13`. Yeni metinler büyütülüp kontrol edildi: Amca "Eşofman, bıyık, terlik.", Mafya "adamları gelip toplar.", Dansçı "Düşerse disko topu cama çakılır, camda ışıklar döner." Dansçı'nın ayağında kare yok. Listede artık "gaz" kelimesi yok.
- Eski Dansçı görünümü (ayakta pist karesi, eski açıklama) yalnız eski 04-karakterler dosyalarındaydı; hepsi yenilendi. Kliplerde ve diğer görsellerde Dansçı yok.
- İksir alma yeniden denendi (~20 dk), olmadı. Ayrıntı aşağıda "Açık sorunlar"da. 02-iksir değişmedi.
- 3. tur: Pilotsuz paket 946f34b ile yeniden derlendi. 04-karakterler (iPhone ve iPad, ham/ ve appstore/) tekrar çekildi; Dansçı satırı artık "Afrosu takma. Fazla basarsan peruk havada kalır." (büyütüp kontrol edildi).

Hepsi gerçek oyun ekranı. Kaynak kod, ayar ve fizik dosyalarına dokunulmadı. Commit yok, yükleme yok.

## Nasıl üretildi
- Yeni simülatörler: "Byz 17 Pro Max" (DB1D7574-AEEE-421C-BFD4-97A0019A2B95), "Byz iPad 13" (iPad Pro 13-inch M5 16GB, D133C6DC-FF4E-4503-87E4-C0D893C6D09E). İş bitince kapatıldı (silinmedi).
- Derleme yolu: `~/Library/Developer/Xcode/DerivedData/carsamba-tanitim`, Release, iphonesimulator. İki paket:
  - `EXPO_PUBLIC_BULUT_OTO=1 EXPO_PUBLIC_MAFYA_ACIK=1`: oyunu otomatik pilot oynar (tam ortaya zıplar, bulutlarda bekler, hava yağmur/kar/gece değişir, 4. buluttan sonra bilerek ıskalar). Karakterler satın almadan seçilebilir.
  - `EXPO_PUBLIC_MAFYA_ACIK=1` (pilotsuz): karakter listesi ve sonbahar ekranı için. Bu pakette menüdeki hava satırına dokununca test havası seçiliyor.
  - Karakter seçimi kalıcı (yeniden kurunca da kalıyor). iPhone'da Mafya, iPad'de Korsan seçiliyken pilot paketi kuruldu.
- Durum çubuğu `simctl status_bar override` ile 09:41, tam pil.
- Ham görüntü: `xcrun simctl io <id> screenshot` döngüsü (~1 kare/sn) ve aynı anda `recordVideo`. En iyi kareler elle seçildi.
- Yazılı görseller: `yazi-ekle.py` (PIL, Avenir Next Heavy). Boyut ham görüntüyle aynı kalıyor (betik kontrol ediyor). Üstte koyu bant; skor ve ses düğmesi bandın altında kalıyor. ğ, ı, ş, İ, ç büyütüp kontrol edildi, doğru.
- Klipler: `klip-yap.py` (ffmpeg). Bu ffmpeg derlemesinde drawtext yok; altyazı PIL ile PNG yapılıp üstüne bindirildi. 30 fps sabit, H.264, sessiz AAC stereo iz.

## App Store görselleri (yazılı)
iPhone 6.9" (1320x2868) — `appstore/iphone-6.9/`
| Dosya | Başlık | Gösterdiği |
|---|---|---|
| 01-tek-dokunus.png | Tek dokunuş. İstanbul çatıları. | Mafya havada, Boğaz, altta "Basılı tut… bırak, zıpla!" ipucu |
| 02-iksir.png | Kırmızı daraltır, mavi genişletir. | Yağmur, Mafya havada, bulutun yanında kırmızı iksir |
| 03-bulut.png | Bulutun altında oyalanma. | Amca bulutlu kulede, yıldırım çarpmış, kömür olmuş |
| 04-karakterler.png | Dört absürt karakter. | Karakter listesi (5 satır: Amca + 4 satılık), güncel metinler, fiyat yok, "Seç" düğmeleri, Mafya seçili |
| 05-mevsim.png | Kar, yağmur, sonbahar. | Karlı Boğaz, Mafya havada |
| 05b-mevsim-sonbahar.png | Kar, yağmur, sonbahar. | Sonbahar (yaprak, güneşli), Mafya kulede, ipucu yazısı. Yedek |

iPad 13" (2064x2752) — `appstore/ipad-13/`: aynı 5 başlık. 01 Korsan havada (ipucu), 02 Korsan havada + mavi iksir (yağmur), 03 siste yıldırım, 04 karakter listesi (Korsan seçili, güncel metinler), 05 karlı Boğaz, Korsan havada.

## Ham görüntüler (yazısız) — `ham/`
iPhone (1320x2868): 01-ziplama-mafya, 01b-ziplama-amca-gazli (yedek, gaz bulutu görünüyor), 02-iksir-yagmur, 02b-iksir-kar, 03-yildirim-amca, 03b-yildirim-mafya, 04-karakterler, 05-kar, 05b-yagmur, 05c-sonbahar, 06-mafya-dusus-sonbahar (adamlar parayı topluyor, "Biz bir şey görmedik"), 07-gece-dolunay.
iPad (2064x2752): 01-ziplama-korsan, 02-iksir-yagmur, 03-yildirim-sis, 04-karakterler, 05-kar, 06-korsan-dusus-kar (harita cama yapışmış).

## Klipler — `klip/`
| Dosya | Ölçü | Süre | İçerik |
|---|---|---|---|
| 01-tam-isabet-kar.mp4 | 1080x1920, 30 fps | 14 sn | Karda Mafya art arda 6 tam iniş. İlk kare havada. Altyazı "Bas, bırak, zıpla." |
| 02-fazla-basis-dusus.mp4 | 1080x1920, 30 fps | 10,5 sn | Gece, "Tam kıvam! +2", sonra fazla basış: Mafya düşer, para cama yapışır, adamlar toplar, bitiş kartı. Altyazı "Fazla basarsan düşersin." |
| 03-korsan-dusus.mp4 | 1080x1920, 30 fps | 14,5 sn | iPad kaydından 9:16 kesit. Yağmurda Korsan zıplar, iksirler, bulutta bekleme, kar başlar, kuleyi aşıp düşer, hazine haritası cama yapışır. Altyazı "Korsan düşerse harita cama yapışır." |
| onizleme-iphone-6.9-886x1920.mp4 | 886x1920, 30 fps, H.264 High 4.0, ~10 Mbps | 28 sn | App Store önizleme adayı. Yazısız. Mafya, bulutlu çatı, yıldırım, iksirler. İlk kare havada. |

## Açık sorunlar
- **Ses yok.** `simctl recordVideo` ses kaydetmiyor. Kliplerde sessiz AAC iz var (yükleme uyumu için). Oyun sesi gerekiyorsa ses ayrıca (örn. Mac ses döngüsü sürücüsü ile) kaydedilip eklenmeli.
- **Amca'nın her zıplayışında yeşil gaz bulutu var.** Gaz vurgusu olmasın kuralı yüzünden zıplama/klip görsellerinde Mafya ve Korsan kullanıldı. Amca yalnız 03 (yıldırım, gaz yok) ve karakter listesinde. İlk görselin Amca'lı olması istenirse yedek: `ham/iphone/01b-ziplama-amca-gazli.png` (gaz görünür).
- **Karakter listesi test paketinden**: `MAFYA_ACIK` yüzünden tüm satırlarda "Seç" yazıyor. Gerçek mağaza paketinde satılık karakterlerde fiyat düğmesi çıkar. Fiyat yazılmasın kuralına uyuyor ama mağazadaki görünümden farklı.
- **İksir alma anı yakalanamadı.** Pilot tam ortaya zıplıyor, iksire değmiyor. 2. turda `touch_path` ile ms ayarlı basış denendi: 120 ms ilk kulede kısa kaldı, 130 ms ve 200 ms de ilk kulede oyunu bitirdi. Basış süresi oyuna tutarlı ulaşmıyor gibi, ilk kuleyi bile geçemedim; iksir 4. kuleden sonra çıktığı için oraya varılamadı. Görsellerde iksir karakterin yakınında görünüyor ama kulenin daralıp genişlediği an yok. Çözüm önerisi: iksire zıplayan bir kanıt pilotu (kod değişikliği gerekir) ya da gerçek telefonda elle çekim.
- **Sonbaharda zıplama yok.** Sonbahar yalnız pilotsuz pakette menüden seçilebildi; orada elle zıplatılamadı. 05b'de karakter kulede duruyor.
- **iPad'de karakter küçük** (kamera geniş). iPad görselleri doğru ama karakter ufak görünüyor.
- iPad durum çubuğunda tarih ve "Byzantion" yazısı görünüyor (iPadOS böyle). Yazılı görsellerde bant altında kalıyor.
- 03-korsan-dusus.mp4 içinde ~2,5 sn bulutlu kulede bekleme var (pilot bulutta bekliyor). Kesmek istenirse 62–64,5 sn arası.
- Apple ölçüleri: iPhone 6.9" ekran görüntüsü 1320x2868, iPad 13" 2064x2752. App Preview 6.9" için 886x1920, 15–30 sn, 30 fps kullandım; bunu Apple'ın güncel sayfasından doğrulamadım, yüklemeden önce App Store Connect'te kontrol edilmeli.
- Kayıtlar sırasında rekor 96'ya çıktı (simülatör verisi, gerçek hesap değil). 02-fazla-basis-dusus klibinin bitiş kartında "Sonunda be. Rekor." görünüyor.
- Derleme, diskteki o anki kodla yapıldı (başka oturumun kaydedilmemiş değişiklikleri dahil).

## 4. tur (2026-12-15): iksir görseli telefondan
- appstore/iphone-6.9/02-iksir.png artık kullanıcının iPhone ekran kaydından (ScreenRecording_12-15-2026 11-30-22, 20,55 sn). Kullanıcı B adayını seçti ("B girsin").
- Kayıt HDR (PQ, BT.2020); ffmpeg'de zscale yok, kareler AVFoundation (AVAssetImageGenerator, SDR'ye kendisi çevirir) ile çıkarıldı. Ölçü 1320x2868.
- Ham kareler: ham/iphone/02c-iksir-telefon-degme.png (A), 02d-iksir-telefon-dar.png (B). Eski simülatör görseli ham/iphone/02-iksir-sim-eski-yazili.png.
- Amca'nın gaz bulutu görünüyor. iPad 02-iksir hâlâ simülatörden (iksir yalnız yanında).
- Karakter listesi (3. tur, peruk yazısı) peruk kabulüne kadar commit dışı.

## 5. tur (2026-12-16): karakter listesi, polis yazısı
- Pilotsuz paket (EXPO_PUBLIC_MAFYA_ACIK=1) e923ee8 ile yeniden derlendi. 04-karakterler iPhone ve iPad (ham/ ve appstore/) yeniden çekildi.
- Mafya satırı artık "…paralar cama yapışır, polis gelir." Diğer satırlar aynı. Kullanıcı isteğiyle Cadı satırı "Basılı tutunca çalısı döner. Fazla basarsan ekranı büyüler." yapıldı (karakter.ts) ve liste tekrar çekildi.
