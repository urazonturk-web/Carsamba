# Altyazı önerileri — görsel editör (2026-12-18)

Video: `VIDEO-DENEME-2026-12-18/cikti/mafya-polis-yazisiz.mp4` (1080×1920, 16,07 sn, 30 kare/sn).
Kareleri ffmpeg ile 0,5–15,5 sn arasında çıkarıp baktım. Altyazılı iki eski sürüme de baktım (`mafya-polis-igne.mp4`, `mafya-polis-soru.mp4`, 2. sn).
Kareler: `/private/tmp/claude-501/s/237543251768/scratchpad/editor-gorsel/` (`vid-a.jpg`, `vid-b.jpg`, `vid-c.jpg`; geçici klasör).

Videoda gördüğüm şey: sayaç 4'ten 9'a çıkıyor, üstte hep "REKOR 9" yazıyor. Karakter 9'da düşüyor, yani rekoru tam yakalamışken gidiyor. Altyazıyı buna bağladım.

## 1. Sekiz öneri (iyiden kötüye)

1. **Rekoru geçecektim ya** — Skorun hemen altında "REKOR 9" duruyor, izleyen sayacı izler ve sonu merak eder.
2. **Rekorum 9, bakalım bu sefer** — Aynı merakı kurar, düşüşü söylemeden bırakır.
3. **Polis nereden çıktı ya** — Sondaki şakayı önceden haber verir, izleyen polisi bekler.
4. **Kendi yaptığım oyun, 9'da düştüm** — Oyunu yapanın kendisi yazmış gibi durur; küçük geliştirici gönderileri bu yüzden güven verir.
5. **Mafya babasıyla oynadım, sonu böyle** — Karakteri adıyla tanıtır, sonu izletir.
6. **İstanbul'da geçen bir oyun yapıyorum** — Türk izleyiciye yer adıyla dokunur, ama merak kurmaz.
7. **Sonuna kadar izleyin** — Çok kullanılmış, ama düz ve doğal.
8. **Bu oyun yakında iPhone'da** — Kapanış kartını tekrar eder, bilgi verir ama kimseyi durdurmaz.

## 2. Tek mi, iki parça mı

Tek altyazı öneriyorum. Video 16 saniye. İki yazı okutmak izleyenin gözünü polisten alır. Polis anında ekranda zaten "Tutuklusun!" balonu var, üstüne ikinci bir yazı kalabalık olur.

İki parça denenecekse çiftler:
- Başta "Rekorum 9, bakalım" → polis anında "Polis nereden çıktı ya"
- Başta "Kendi yaptığım oyun" → polis anında "Bunu da ben koydum"
- Başta "Mafya babasıyla oynuyorum" → polis anında "Rekoru geçecektim ya"

## 3. Gönderi açıklaması

İstanbul çatılarında geçen bir zıplama oyunu yapıyorum. Mafya babası düşünce polis geliyor.
#mobiloyun #indiegame #oyungeliştirme #istanbul

## 4. En iyi seçim

"Rekoru geçecektim ya". Ekrandaki "REKOR 9" ile sayaç zaten bu cümleyi anlatıyor, yazı yalnız izleyene nereye bakacağını söylüyor ve sonu ele vermiyor.

## Görsel kurgu notları

1. **Yazı yeri çakışıyor.** Altyazı skorun altındaki bantta duruyor. Aynı bantta 2. saniyede "Mahalle girişi" levhası, 7–9. saniyede "Bıdık ile tanıştın! Kedi defteri: 4" bildirimi çıkıyor. Eski altyazılı sürümde levha yazının arkasından görünüyor (`vid-c.jpg`, son iki kare). Düzeltme: kayıtta durak levhasını ve kedi bildirimini kapat, ya da altyazıyı yalnız 0–1,5 sn ve 10 sn sonrası göster. Yazı boyu (54 pt, Avenir Next) uygun; tek satırda kalsın, 900 pikseli geçmesin.
2. **Yavaş çekim işe yarıyor ama karakter küçük.** 3–6. saniyede yıldırım ve sarı parlama net görünüyor (`vid-a.jpg`, 3. kare). Karakter ise ekran yüksekliğinin yaklaşık %6'sı. Düzeltme: yalnız kurguda, yavaş çekim boyunca karaktere doğru yaklaşık 1,3 kat yaklaş. Oyun kamerası değişmesin.
3. **Düşüşten sonra ölü an var.** 11,0–12,0 saniye arasında karakter alttan çıkmış, skor kaybolmuş, ekranda yalnız gökyüzü ve kuşlar var (`vid-b.jpg`, 2. kare). Düzeltme: bu yaklaşık 0,8 saniyeyi kes, banknot hemen gelsin.
4. **Polis yakınlaşması banknotu kesiyor.** 12,5. saniyede polis ve banknot birlikte görünüyor; şaka orada tam. 13,5. saniyede yakınlaşma banknotu kadrajdan atıyor, yalnız polis kalıyor (`vid-b.jpg`, 3. ve 4. kare). Düzeltme: yakınlaşmayı 1,1 kata indir ya da hiç yapma; banknot kadrajda kalsın.
5. **Kapanış kartı boş duruyor.** Koyu mor düz zemin, ortada simge ve iki satır var, alt yarı tamamen boş (`vid-b.jpg`, 5. ve 6. kare). Düzeltme: zemine son oyun karesini bulanık ve koyu koy. "Byzantion" yazısını biraz büyüt. Simgede Amca var, videoda Mafya; bu tutarsızlık değil ama altına küçük bir Mafya figürü konabilir.
