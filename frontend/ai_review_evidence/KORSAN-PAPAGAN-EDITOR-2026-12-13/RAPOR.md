# Korsan papağan sesi — editör turu (2026-12-13)

Kullanıcı: "diğer editörlere de similatörü izletip fikirlerini al".
Yöntem: iPhone 17 simülatörü, Release, otomatik oyun 50 sn (korsan-oyun.mp4, sessiz kayıt), 50 kare (kare/, mozaik.jpg), ses/ altında 4 wav + spektrum. Tanıtım: TANITIM.md.
Codex: önce PATH'te bulunamadı; oyun yöneticisi tam yolu bildirdi (/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex), ses düzeltmesinden sonra çalıştırıldı (codex-soru.md, codex.log; güncel sesler ses-yeni/). 3 Claude editörü (görsel, oynanış, ses) eski seslerle baktı. Hiçbiri sesi duyamadı; ses yalnız ölçümle değerlendirildi.

| Editör | Puan |
|---|---|
| Görsel | 5 |
| Oynanış | 5 |
| Ses | 5 |
| Codex (güncel seslerle) | 7 |

## Ortak bulgular
- Ses süreleri zıplamaya göre çok uzun (0,53 / 3,14 / 2,97 / 3,61 sn, zıplayış ~1 sn), sonraki zıplayışla üst üste biniyor (3/3). GERÇEK.
- Orta, uzundan uzun; ölçü olarak sıra bozuk (3/3). GERÇEK. Ses editörü ölçtü: orta dosya iki ayrı bağırış, arada 1,28 sn sessizlik. Benim kesimim yalnız baş/son sessizliği almıştı.
- Düzey şarjla ters: orta en yüksek, uzun en kısık (ses). GERÇEK.
- "Sesi kısıldı" pislenme kadar akılda kalmaz; ekranda kalıcı bir iz yok (3/3). GÖRÜŞ.
- Papağan "uçar ve Korsan'ı bırakır" "düşer"den iyi (görsel + oynanış; ses cevaplamadı). Omuz boş kalsın (görsel).
- Bitiş kartı girişinde define haritası ile kart üst üste (k-23, k-34..36) (2/3). Korsan'ın düşüş haritası; ayrı iş.
- "Sesi kısıldı!" yazısı k-09'da soluk, k-42'de büyük: büyüyerek gelen animasyonun farklı anları, sorun değil.

## Hemen yapılan düzeltme
- Kesimler yeniden: kısa 0,60 sn (-20 LUFS), orta 0,84 sn yalnız ilk bağırış (-18), uzun 1,50 sn sönerek (-16), kısık 1,50 sn sönerek (-18). Şarj arttıkça uzar ve yükselir.
- Papağan bağırışı inişte kesilir (Amca'nın osuruğu gibi; sfx.ts FARTS listesine eklendi). Kısık ses kesilmez.

## Kullanıcı kararı bekleyen
- Papağan aşırı basışta Korsan'ı bırakıp uçsun mu? Gerekenler: papağansız Korsan pozları + papağan çizimi (1 Kıvılcım üretimi, onay ister). Papağan ne zaman geri gelsin (sonraki oyun mu, birkaç kule sonra mı)?

## Codex (güncel seslerle) — 7/10
- Kademe sırası artık doğru (0,60/0,84/1,50 sn; -20/-18/-16 LUFS). Uzunun ilk saniyesi ortaya 1 LU'dan yakın; ayrımı ritim yapmalı.
- "Sesi kısıldı!" k-42'de büyüyünce Korsan'ın başını örtüyor (Claude editörlerinin "sorun değil" dediği yere katılmıyor). Öneri: küçük, skorun altında.
- Papağan uçsun, Korsan boş omuzla insin, kuş sonraki zıplayıştan önce dönsün.
- Bitişte büyük papağan kenarda kırpılıyor (k-16/17, 44/45); harita ile kart üst üste (k-33).
