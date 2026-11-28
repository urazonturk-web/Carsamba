# TEKNİK editör — hedef turu (2026-11-28)

## Var olanın zaten sağladığı
- **Durak olayı tek yerde:** `app/index.tsx` ~2003-2048, `after > before` bloğu: durak adı, bant, düdük, titreşim, konfeti. Yeni kontrol buraya eklenir.
- **Durak hesabı saf işlev:** `src/game/stops.ts` `stopsPassed`/`stopTowerId`.
- **Kalıcı kayıt kalıbı:** `postcards.ts` sayı dizisi + `storage`; albüm ekranı (~5336) ve küçük varış kartı (~4830).
- **Sonuç kartında "sıradaki" yeri:** ~4913: ilerleme çubuğu + bulanık kart; hedef satırı buraya sığar.
- **Sabit adresler:** `mahalle.ts` `sakin(id)` ve `kediAdi(id)` yalnız kule kimliğinden; yeni üretimsiz sabit "adres".
- **Ölçülen iniş:** kusursuz (~3402), kıl payı (~2154), kurukafa değmesi, sis 17-23 (`fener.ts`).
- **Tarih:** `daily.ts` `todayKey`. `DAILY_MAP` kullanıcı kararıyla kapalı ("tekrara düşmemeli").

## A) KAVRAMLAR (maliyetle)
1. **Kartpostalı damgalat:** Her kartpostalın arkasında 3 posta damgası, her biri o ayağa özel bir başarı. (koleksiyon) Ucuz.
2. **Vapura yetiş:** Arka planda vapurdan önce iskeleye var. (harita/zaman) Orta: zaman modeli + arka plan çizimi.
3. **Mahalle muamması:** Pencerelerden ipucu topla, suçluyu bul. (hikâye/bulmaca) Orta: kod az, metin çok.
4. **Haftanın tarifesi:** `todayKey` ile haftada bir değişen 3 durağa özel şart. (sezon) Ucuz, 1'in üstüne kurulur.

## B) EN İYİSİ: Kartpostalı damgalat
**Çekirdek döngü:** Koş → sonuç kartında sıradaki kartpostalın boş damgalarını gör → şartı bilerek dene → damga basılınca bir sonrakine geç.

**HEDEF ve KAYBETME:** 12 kart × 3 damga = 36. Damga 1: vardın (bugünkü kilit). Damga 2: durak kulesine kusursuz in. Damga 3 semte özel, var olan olaydan: Harem "ilk 15 kuleyi kıl payısız", Üsküdar "sisi (17-23) kıl payısız geç", Kuzguncuk "kurukafaya değ ve yine de var", Beylerbeyi "bu ayakta bir kediyle tanış", Ortaköy "köprü kulelerini hep kusursuz". Kaybetme yalnız düşmek; damga kaybolmaz.

**Tempo (level-design):** Damga 2 her durakta aynı (öğret, sına), damga 3 her ayakta farklı (bük).

**Sonsuz modla ilişkisi:** İçinde; puan ve kule üretimi aynı.

**İlk 60 saniye:** İlk düşüşte sonuç kartında Harem'in bulanık kartı ve altında "□ var · □ kusursuz in · □ ilk 15 kuleyi kıl payısız".

**HİSSETTİREN an:** Durak bandı açıkken köşedeki kartın üstüne damga "TAK" iner (1,3→1 taşmalı yaylanma, mevcut `PC_STAMP` görseli), `playSfx("record")`, Medium titreşim; 3. damgada Success ve kart altın kenar. Kamera, fizik dokunulmaz.

**Kanca:** Albüm zaten var; damga onu "toplandı" listesinden "tamamlanacak" deftere çevirir.

**Kurulum:** Yeni `damga.ts` (şart tablosu + bit maskesi, `carsamba.damga.v1`), durak bloğuna kontrol, koşu boyu 3 sayaç ref'i (kıl payı, kedi, kurukafa), sonuç kartına bir satır, albümde 3 küçük daire. Tahmini 120-180 satır; görsel yok.

## C) EN RİSKLİ VARSAYIM
Oyuncu şartı okuyup bir sonraki koşuda bilerek dener.
**Deneme (prototype-fast):** Geçici bayrak; yalnız Harem'in 3 damgası, sonuç kartında düz metin + kazanınca toast. Albüm değişmez.
- KEEP: Oyuncu açıklama olmadan şartı dener, ikinci koşuda en az birini alır.
- KILL: Satırı fark etmez ya da şartları "angarya" bulur.

## D) KULLANDIĞIM BECERİLER
brainstorm, level-design (öğret-sına-bük), game-feel (kademe, taşmalı yaylanma, titreşim), prototype-fast.
