# Byzantion — Korsan karakteri: papağan sesi ve aşırı basış (editör incelemesi, 2026-12-13)

## Oyun
iOS tek dokunuşlu zıplama oyunu. İstanbul çatılarında kuleden kuleye zıplanır: basılı tut, bırak, zıpla. Uzun basış uzağa atar. Çok uzun basınca karakter "dayanamaz" ve zorla fırlar (aşırı basış).

Asıl karakter Amca. Amca zıplarken osurur; şarj arttıkça ses büyür. Aşırı basışta Amca pislenir ("PATLADI! 💩", kir ve sinek). Mağazada 79,99 TL'lik ek karakterler var: Mafya, Cadı, Korsan, Dansçı.

## Korsan'da ne değişti (kullanıcı kararıyla)
- Osuruk yok. Zıplarken omzundaki papağan bağırıyor. Şarja göre kısa, orta ya da uzun bağırış çalıyor (`ses/papagan-kisa|orta|uzun.wav`).
- Aşırı basışta pislenme yok, papağanın sesi kısılıyor (`ses/papagan-kisik.wav`). Ekranda "Sesi kısıldı! 🦜" yazıyor.
- Gaz bulutu yok.
- Rehber kedi ("TUTTUM" diyen tekir) yalnız Amca'da çıkıyor, Korsan'da çıkmıyor. Pencerelerde uyuyan kediler ayrı bir şey: tüm oyunda bulunan bir koleksiyon.
- Kullanıcının istediği ama henüz yapılmayan: aşırı basışta papağan omuzdan düşsün ya da Korsan'ı bırakıp uçsun. Bunun için yeni çizim gerekiyor.

Kullanıcının sözü: "papağanın sesi amcadaki osuruk sesi gibi olmalı. hem zıplama için bir ölçüt hem de papağanın sesi çok basınca kısılsın, osurukta adam pisleniyor ya o şekilde. ayrıca papağan yanına da düşebilir, korsanı yalnız da bırakabilir."

## Malzeme
- `korsan-oyun.mp4`: simülatörde otomatik oyun, yaklaşık 50 sn. Videoda ses yok, çünkü simülatör kaydı sesi almıyor. Altta "ses deneme" paneli var; satış sürümünde bu panel yok.
- `kare/k-NN.jpg`: videodan saniyede bir kare. Otomatik oyun her 6 zıplayışın 3.'sünde aşırı basar, 6.'sında bilerek ıskalar.
- `ses/*.wav` ve spektrumları. Süreler: kısa 0,53 sn, orta 3,14 sn, uzun 2,97 sn, kısık 3,61 sn. Bir zıplayış yaklaşık 1 sn sürüyor.
- ElevenLabs istemi (kısık): "A parrot trying to scream very loudly but its voice cracks and goes hoarse, a strained raspy croak that chokes off into a wheeze, dry close recording, no music".

## Sizden istenen
Sesi duyamıyorsanız bunu söyleyin. Ses için yalnız dosya ölçümüne, spektruma ve sürelere dayanın.
1. Papağan bağırışı Amca'nın osuruğunun yerini tutuyor mu? Zıplamanın ölçüsü olarak işe yarar mı: kısa, orta ve uzun ayırt edilir mi?
2. Aşırı basışta "sesi kısılır" fikri pislenme kadar akılda kalır ve komik olur mu? Ekran karşılığı yeterli mi?
3. Görsel sorunları sayın; her biri için kare numarası verin.
4. "Papağan düşer" ve "papağan Korsan'ı bırakıp uçar" seçeneklerinden hangisi daha iyi olur, nasıl görünmeli? Kısa yazın.
5. 1–10 arası puan verin ve en önemli üç düzeltmeyi yazın.


Ekli görseller sırasıyla: kare k-07,08,09,10,15,16,17,32,33,34,42,43,44,45 ve kısa/orta/uzun/kısık spektrumları. Klasörde ses/*.wav dosyalarını salt okunur komutlarla (ffprobe/ffmpeg astats) ölçebilirsin. Türkçe, kısa yaz.
