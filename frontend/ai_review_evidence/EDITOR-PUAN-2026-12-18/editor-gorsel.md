# Görsel editör raporu, ikinci tur — Byzantion (2026-12-18)

Alan: sanat yönü, karakter çizimleri, menü ve kart, efektler, mağaza görselleri ve klipler.
İlk tur: `EDITOR-PUAN-2026-12-16/editor-gorsel.md`, genel 6,6/10.

Gerçek cihazda oynamadım. Baktıklarım: yeni deneme videosu (ffmpeg kareleri), 17–18 Aralık simülatör ekranları, yeni Üsküdar kartpostalı, mağaza görselleri. İlk turdaki düzeltmelerin yapılıp yapılmadığını `git log` ve `git diff 2be37b5 HEAD` ile kontrol ettim.
Kareler: `/private/tmp/claude-501/s/237543251768/scratchpad/editor-gorsel/` (geçici klasör).

Kısaltmalar (hepsi `frontend/ai_review_evidence/` altında):
- `AS` = `TANITIM-GORSEL-2026-12-15/appstore/iphone-6.9/`
- `KLIP` = `TANITIM-GORSEL-2026-12-15/klip/`
- `VID` = `VIDEO-DENEME-2026-12-18/cikti/mafya-polis-yazisiz.mp4`
- `SADE` = `METIN-SADE-2026-12-18/`
- `ONZ` = `ONIZLE-KIVAM-2026-12-17/`

## İlk turdaki görsel düzeltmeler yapıldı mı

| Öneri | Durum | Kanıt |
|---|---|---|
| KLIP/02 ve HAM/06'yı polisle yeniden çek | Yapılmadı | `KLIP/` son değişiklik 15 Aralık |
| AS/04'te gizli "Yalnız görünüş değişir…" satırı | Yapılmadı | `AS/04-karakterler.png` 16 Ara 13:42, ilk turdan önce; satır hâlâ karanlık şeridin altında |
| Bulutları tek görünüme çevir | Yapılmadı | `git diff 2be37b5 HEAD -- app/index.tsx src/game` içinde bulut değişikliği yok; VID karelerinde iki farklı bulut var |
| Çatı arkasındaki soluk kubbe katmanı | Yapılmadı | aynı diff |
| Gece göğü | Yapılmadı | aynı diff |
| Cadı'ya dış hat | Yapılmadı | `assets/characters/cadi/*` yalnız sıkıştırıldı (commit 1013cfb) |
| Polisi küçült | Yapılmadı | VID 12,5. sn |
| Önizleme videosunu satılık karakterle aç | Kısmen | Yeni deneme videosu Mafya ve polisle; mağaza önizlemesi aynı |

Görsel tarafta bu iki günde yapılanlar başka işler: Önizle düğmesi, tam isabet yazısı, Üsküdar kartpostalı, Dansçı/Mafya kaybolma düzeltmesi, deneme videosu.

---

## 1. Sanat yönü ve tutarlılık — 7/10 (önceki 7, değişmedi)

**Güzel olan**
- Yeni Üsküdar kartpostalı daha temiz. Martı kalktı, Amca simitle tek başına. Kız Kulesi ve karşı kıyı net, renkler kartın geri kalanıyla aynı. Kanıt: `assets/postcards/v2/kart-02.jpg`, `KART-USKUDAR-2026-12-18/karsilastir.jpg`.
- Çatılar ve cepheler videoda da çok iyi duruyor. Pencerede kedi, şallı süs figürü, renkli kepenkler var. Kanıt: VID 0,5–9. sn (`vid-a.jpg`).

**Olmamış olan**
- **Bulutlar hâlâ iki ayrı çizimde.** Aynı videoda açık mavi-gri çizgili bulut ile koyu dolu bulut yan yana çıkıyor. İkisi de boyalı arka plana göre düz vektör duruyor. Kanıt: VID 4. ve 10,5. sn.
  - Düzeltme: tek boyalı bulut; tehlike yalnız koyuluk ve içten parlama ile gösterilsin.
- **Gece ve kubbe katmanı** ilk turdaki gibi; yeni görüntü yok, kodda değişiklik yok.
  - Düzeltme: ilk turdaki öneriler geçerli.

Puan değişmedi. Kartpostal iyileşti ama ilk turdaki üç sorunun hiçbirine dokunulmadı.

## 2. Karakter çizimleri ve küçük boyutta okunma — 8/10 (önceki 8, değişmedi)

**Güzel olan**
- Mafya küçük boyutta bile okunuyor: kasket, takım elbise, çanta. Uçuşta para saçması da seçiliyor. Kanıt: VID 7–9. sn.
- Dansçı ve Mafya'nın uçuşta kaybolması düzeltilmiş. Commit 1ddbf6c "tüm görseller kırpmasız". Kare kanıtı `DANSCI-MAFYA-KAYBOLMA-2026-12-17/sonra-isaretli-kareler.jpg`; bu kareyi açmadım, **doğrulanmadı**.
- Polis ve Mafya önizleme çizimi aynı karikatür dilinde. Kanıt: `ONZ/onizle-mafya.png`.

**Olmamış olan**
- **Cadı'nın gri havada kaybolması** sürüyor. Çizim değişmedi.
  - Düzeltme: ince açık dış hat ya da daha doygun mor şapka bandı.
- **Uzak kamerada karakter küçük.** Videoda Mafya ekran yüksekliğinin yaklaşık %6'sı. Kamera onay ister; öneri olarak: tanıtım kayıtlarında kurguda yaklaştırma yapılsın.

## 3. Menü ve kart — 7/10 (önceki 6, +1)

**Güzel olan**
- **Önizle iyi çalışıyor görünüyor.** Satın almadan şaka kartın içinde açılıyor: Cadı'da mavi "BÜYÜ HATASI", Mafya'da polis ve banknot. Satın alma kararını kolaylaştırır. Kanıt: `ONZ/onizle-cadi.png`, `ONZ/onizle-mafya.png`.
- Karakter kartında "Yalnız görünüş değişir; zıplama ve puan aynı." satırı oyunda açıkça okunuyor. Kanıt: aynı iki dosya, üst kısım.
- **Ana menüyü ilk kez gördüm.** Kartpostal biçiminde; rekor, günün hedefi, hava ve büyük "Oyna" düğmesi var. Krem zemin ve kırmızı düğme oyunun geri kalanıyla aynı. Kanıt: `SADE/sim-menu.jpg`.
- Oyun sonu kartında laf kısalmış ve düz: "Emek vermişsin, belli. Olmamış ama." Kanıt: `SADE/sim-oyun-sonu.jpg`.

**Olmamış olan**
- **Oyun sonu kartında hâlâ dört yazı tipi var.** El yazısı başlık, aralıklı "SKOR", el çizimi "Harem'e 9 kule kaldı" ve "Lakabın: Cetvel", kalın düz yazı. Kanıt: `SADE/sim-oyun-sonu.jpg`.
  - Düzeltme: el yazısı yalnız başlıkta kalsın; ilerleme ve lakap düz yazıya dönsün.
- **Mafya önizlemesi düz mavi zemin üstünde.** Oyun boyalı, önizleme kutusu çıkartma gibi. Kanıt: `ONZ/onizle-mafya.png`.
  - Düzeltme: önizleme kutusunda oyunun kendi arka planından bir kesit kullan.
- **Menü kartında küçük bağlantılar kalabalık.** "Karakter değiştir" ve "Destek ve gizlilik" alt alta, küçük ve aynı renkte. Satılık karakterlere giden yol "Karakter değiştir" küçük bir bağlantı. Kanıt: `SADE/sim-menu.jpg`.
  - Düzeltme: "Karakter değiştir"i Sıralama/Kartpostal/Kediler sırasına simgeli dördüncü düğme olarak al.
- "Dar kuleler!" bilgi kutusunun solgunluğu için yeni görüntü yok, **doğrulanmadı**.

+1 nedeni: Önizle eklendi ve ana menü görülebildi; ikisi de iyi.

## 4. Efektler — 7/10 (önceki 7, değişmedi)

**Güzel olan**
- **Yeni "Tam isabet ×n" yazısı** büyük, sarı ve okunuyor. Seri arttıkça sayı değişiyor, izleyen ne olduğunu hemen anlıyor. Kanıt: VID 0,5–4. sn.
- **Yıldırım anı** sarı parlamayla net. Kanıt: VID 4. sn.
- "+8" kıvam bonusu ve alev, iniş anında net okunuyor. Kanıt: `ONZ/kivam-inis-3kule-plus8.png`.

**Olmamış olan**
- **Polis hâlâ ekranın büyük kısmını kaplıyor.** Oyun karesinde polis ekran yüksekliğinin yaklaşık %70'i. Banknot da kenar gölgesi olmadan düz duruyor. Kanıt: VID 12,5. sn.
  - Düzeltme: polisi yaklaşık %20 küçült, alttan girsin; banknota hafif gölge.
- **Üst bantta yazılar üst üste geliyor.** "Mahalle girişi" levhası ile "Tam isabet ×5" aynı anda çıkıyor, ardından kedi bildirimi geliyor. Üç ayrı yazı 2 saniyede. Kanıt: VID 2. ve 7. sn. Kodda levha ile "Bulutlu çatı!" çakışması için bekleme eklenmiş (`app/index.tsx`, "Durak levhası ekrandaysa üst üste binmesin" yorumu), tam isabet yazısı bunun dışında.
  - Düzeltme: levha ekrandayken kedi bildirimi beklesin; tam isabet yazısı levhanın altına kaysın.

## 5. Mağaza görselleri ve klipler — 6/10 (önceki 5, +1)

**Güzel olan**
- **Yeni deneme videosu doğru yönde.** 16 saniye, dikey, satılık karakterle açılıyor, polisle bitiyor. Yavaş çekim yıldırım ve kapanış kartı var. Eski önizleme videosundaki "tek karakter, gri gök, olay yok" sorunu burada yok. Kanıt: VID.
- Oyunun kendi sesleri olay saatine göre yerleştirilmiş (`VIDEO-DENEME-2026-12-18/kurgu.py`). Sesi dinlemedim, **doğrulanmadı**.

**Olmamış olan**
- **Mağaza seti iki gündür aynı.** `AS/04`te en önemli satır hâlâ karanlık şeridin altında. `KLIP/02` hâlâ eski Mafya düşüşünü ("Biz bir şey görmedik.") gösteriyor; oyunda artık polis var. Kanıt: `AS/04-karakterler.png` üst kısım (`as04-ust-2.jpg`), `KLIP/` dosya tarihleri.
  - Düzeltme: AS/04'ü kartı aşağı kaydırarak yeniden üret; KLIP/02'yi deneme videosunun düşüş bölümüyle değiştir.
- **Deneme videosunda ölü an ve kesilen şaka.** 11–12. saniyede ekran boş. 13,5. saniyede yakınlaşma banknotu kadrajdan atıyor. Kapanış kartının alt yarısı boş. Ayrıntılar: `EDITOR-PUAN-2026-12-18/altyazi-gorsel.md`, kurgu notları.
- **Mağaza görsellerinde Cadı ve Dansçı oyunda hâlâ yok.** Önizle ekranları (`ONZ/onizle-cadi.png`) bunun için hazır malzeme.
  - Düzeltme: bir görseli Cadı'nın büyü ekranıyla değiştir.

+1 nedeni: deneme videosu ilk turdaki önizleme eleştirisini büyük ölçüde karşılıyor. Mağaza seti ise yerinde sayıyor.

---

## Genel puan: 7,0/10 (önceki 6,6)

(7 + 8 + 7 + 7 + 6) / 5 = 7,0.

Artış Önizle düğmesinden ve deneme videosundan geliyor. İlk turdaki görsel düzeltmelerin hiçbiri yapılmadı; iş başka yöne gitti.

## En iyi 3 şey
1. Karakter kartındaki Önizle: Cadı'nın büyü ekranı ve Mafya'nın polisi satın almadan görülüyor.
2. Boyalı İstanbul çatıları ve yeni, sade Üsküdar kartpostalı.
3. Deneme videosu: satılık karakter, yavaş çekim yıldırım ve polis tek 16 saniyede.

## En acil 3 düzeltme
1. Mağaza setini yenile: AS/04'teki gizli satırı aç, eski Mafya düşüşünü gösteren KLIP/02'yi kaldır. İki turdur bekliyor.
2. Deneme videosunda 11–12. saniyedeki boş anı kes, polis yakınlaşmasında banknotu kadrajda tut, kayıtta durak levhası ve kedi bildirimini kapat.
3. Bulutları tek boyalı görünüme çevir.

## Satışı en çok artıracak 1 şey
Önizle ekranlarındaki şakaları mağaza görseline ve videoya taşı. Cadı'nın büyü ekranı ile açılan ikinci bir 15 saniyelik video, Mafya videosunun yanına konsun.
