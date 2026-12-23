# Build 52: küçük oyun düzeltmeleri (2026-12-23)
Onay: kullanıcı "Evet, hazırla". "Kule kaldı" yazısı için ayrıca başka oturumda "Evet, düzeltsin".

| Değişiklik | Yer |
|---|---|
| "Rekora N puan kaldı", "Ayşe'ye N puan kaldı" (önce "kule" yazıyordu, sayı puan farkı) | app/index.tsx |
| İlk rekorda "İlk rekorun" ve övgü (önce "Önceki rekor 0" ve iğne) | app/index.tsx, src/game/copy.ts |
| İlk 5 oyunda "sil" diyen iki iğne ve "Bunu ilk kez oynayan da yapar." çıkmaz | src/game/copy.ts |
| Sıralama yalnız arkadaşlar yerine herkesle açılır | modules/byzantion-gamecenter |
| Arkadaş izni açılışta değil, ilk oyundan sonra sorulur | app/index.tsx |

Semte kalan satır (stops.ts) gerçekten kule sayıyor, değişmedi. Zıplama, kule ve puan kuralları değişmedi.

## Denenen (simülatör, Release, sıfırlanmış kayıt)
1-ilk-rekor.jpg, 2-rekora-puan.jpg, 3-arkadas-puan.jpg (deneme arkadaşlarıyla, bayrak geri kapatıldı). Metinler karta sığıyor. Söz testi ve tsc temiz.

## Denenmeyen
Sıralama ekranı ve arkadaş izninin zamanı: Game Center'a girilmiş gerçek telefon ister. TestFlight'a yüklenmedi.

## Build 51 telefon sonucu (kullanıcının 19.09 kaydı, diğer oturum izledi)
Korsan satın alma, Dansçı'da iptal ve geri yükleme çalıştı. Denenmeyen: Paylaş, Sıralama, Amca'yla oyun, uzun oyun, silip kurma, canlı yarış.
