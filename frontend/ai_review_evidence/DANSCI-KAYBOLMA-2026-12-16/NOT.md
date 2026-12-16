# Dansçı zıplarken kayboluyor (2026-12-16)

Kullanıcı: "yandaki similatörde oynarken dansçı zıplarken kayboluyor".

## Görülen
- Uzun süredir açık simülatör oturumunda (12:51'de açılan Release paketi) Dansçı'nın şarjı görünüyor, uçuşta gövde yok.
- `ucus-serit-yakin.png`: uçuşta yalnız afronun sağ kenarından ince bir dikey şerit kalıyor. Gövde silinmemiş; dar bir kutuya kırpılmış ya da ezilmiş.
- Aynı oturumda Mafya da uçuşta ve inişten sonraki ~0,8 sn'de görünmedi. Amca görünüyordu.
- Ortak nokta, özel karakterlerin tepki/uçuş katmanı (ChargePoses ReactionLayer). Şarj ve düşüş katmanları çiziliyordu.

## Yeniden üretme denemeleri (uygulama yeniden açıldıktan sonra, hepsi normal)
- Açık havada ve kar/kış denemesinde Dansçı orta zıplama.
- Mafya → Dansçı, Amca → Dansçı geçişleri.
- Korsan aşırı basışla düşüş → Dansçı.
- Dansçı aşırı basış (peruk) → normal zıplama.
- Cadı orta + aşırı basış → Dansçı (`yeni-acilis-serit.jpg`).

## Sonuç
Oyun mantığında (kare seçimi, saydamlık, ölçek değerleri) sorun bulunmadı; değerler sınırlı.
Belirti, yerel görünüm durumunun bozulduğunu düşündürüyor: dar kutuya kırpılmış afro. Tetikleyen adım bulunamadı.
Kod değişmedi.
