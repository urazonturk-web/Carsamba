# Video 16-53-27 denetimi (2026-11-28) — KEDI TUTTUM v1, telefonda
Kanıt: sheet0-4.jpg (2 kare/sn), dusus1.jpg (7-11 sn, 4 kare/sn), yakin-kedi.jpg (5,5 / 17 / 35 / 40 / 62 sn yakın).

## Önceki isteklere göre
| İstek | Durum | Kanıt |
|---|---|---|
| Kedi orantılı olsun (15-43) | KARŞILANDI: amcanın dizi-beli arası | yakin-kedi.jpg 35 ve 40 sn |
| Sıçrarken küçülmesin (15-43) | KARŞILANDI: havada poz aynı boy | yakin-kedi.jpg 35 sn |
| Peşinden gelsin (15-43) | KARŞILANDI: amca inince arkasından sıçrıyor | yakin-kedi.jpg 35, 40 sn |
| Düşerken kurtarsın (15-43) | ÇALIŞMIYOR: 3 düşüşün 2'sinde "Tuttum!" yazısı çıkıyor ama amca görünmüyor ve oyun yine bitiyor; 1'inde hiç yazı yok | dusus1.jpg; sheet0 satır 2 ve 4; sheet1 satır 3 |
| Uyku / uyanış / hak geri | GÖRÜLMEDİ: kurtarış hiç başarılı olmadığı için bu akışa gelinmedi | — |

## Kök neden (kod okuması, ölçülmedi)
- Kurtarış amcayı kedinin kulesine (amcanın zıpladığı kule) geri koyuyor.
- Kamera hiç geri gitmiyor (app/index.tsx kamera bloğu: camXR = max(camXR, ...), camX hedefi max(camX, ...)). Videodaki düşüşler uzun zıplayışlar: kamera amcayla birlikte ileri kaymış, zıplanan kule ekranın solunda kalmış.
- Amca görünmeyen kuleye konuyor. Kule kamera solunda 260 birimden fazla kalırsa aynı karede listeden de siliniyor. Sonra düşüş kontrolüyle oyun bitiyor. Bu son adım doğrulanmadı, ama ekranda amcanın kaybolması ve 2-3 sn sonra oyunun bitmesi bununla uyumlu.
- Simülatör kanıtı yanıltıcıydı: otomatik pilot hep kısa ıska yapıyordu, amca kuleye çok yakın düşüyordu; uzun ıska hiç denenmedi.

## Belirsiz
- 6 puanlık koşuda (sheet1 satır 1) düşüşte hiç "Tuttum!" yok. Koşul (kedi amcanın zıpladığı kulede, hak 1, uyanık) bir sebeple sağlanmamış; sebep videodan çıkarılamadı.
- 5,5 sn başlangıç karesinde kedi ilk kulede görünmüyor (amcanın arkasında kalmış ya da yerleşmemiş olabilir).

## Önerilen düzeltme (onay bekliyor)
- Kurtarış kulesi, amcanın düştüğü yerin hemen gerisindeki EKRANDAKİ kule olsun (sağ kenarı amcanın x'inin solunda kalan son kule; kamera solunda değil).
- Kedi o anda oraya sıçrayıp ön kenarda tutsun.
- Simülatörde uzun ıska ile de denensin: otomatik pilota "çok uzun zıplayış" adımı eklenir.
