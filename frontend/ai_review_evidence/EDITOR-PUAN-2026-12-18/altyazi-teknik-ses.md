# Altyazı önerileri — teknik ve ses editörü (2026-12-18)

Video: `ai_review_evidence/VIDEO-DENEME-2026-12-18/cikti/mafya-polis-yazisiz.mp4` (1080×1920, 30 kare/sn, 16,07 sn, AAC 48 kHz stereo).
Yöntem: ffmpeg ile 0,5 / 2,5 / 4 / 5,5 / 7,5 / 9,5 / 11 / 12,5 / 13,5 / 15. saniyeden kare çıkarıldı. `igne` sürümünden de 2,5 / 8 / 12,5 / 13,8. saniye kareleri alındı (yazı yeri için). Ses `ebur128` ve `silencedetect` ile ölçüldü. Kurgu betiği `kurgu.py` ve `olaylar.tsv` okundu.
Sınır: sesi dinlemedim, ölçtüm. Platform ekranlarını (Reels, TikTok) görmedim; güvenli alan rakamları doğrulanmadı.

## 1. Sekiz altyazı (iyiden kötüye)

| # | Altyazı | Neden işe yarar |
|---|---|---|
| 1 | Mafya babasıyla 9 kuleye kadar geldim | Ekrandaki skorla aynı sayıyı söylüyor; birinin kendi oyununu gösterdiği gibi duruyor. |
| 2 | İstanbul çatılarında zıplama oyunu yaptık | Oyunun ne olduğunu ilk saniyede düz söylüyor; geliştirici paylaşımı gibi okunuyor. |
| 3 | Mafya babası düşerse polis geliyor | Videonun şakasını önceden söylüyor; izleyen sonuna kadar bekler. |
| 4 | Sonuna kadar bakın, polis geliyor | Bekleme sebebi veriyor; ama ilk üçten daha çok "izlet" kokuyor. |
| 5 | Basılı tut, bırak, zıpla | Oynanışı üç kelimede anlatıyor; komik değil, kuru. |
| 6 | 9'da düştüm, sonrası bu | Kısa ve insan ağzından; ama başta görünürse anlamı zayıf. |
| 7 | Oyunumuz şu an testte | Doğru bilgi; videoda olanla ilgisi yok. |
| 8 | Telefonda oynanan bir zıplama oyunu | Yanlış değil ama hiçbir şey söylemiyor; kaydırıp geçilir. |

## 2. Tek mi, iki parça mı

İki parça öneriyorum. Teknik nedeni: tek yazı 0–14 sn boyunca aynı yerde duruyor ve oyunun kendi bildirimleriyle çakışıyor (aşağıda). İki parçada ikinci yazıyı polis anına göre ayrı yere koymak kolay.

Zamanlar çıktı videosuna göre (kurgu.py hesabı: düşüş sesi 11,29 sn, donma 12,85–14,05 sn, kart 14,05 sn):

| Çift | 0–11,3 sn | 11,3–14,0 sn (polis) |
|---|---|---|
| A (önerim) | İstanbul çatılarında zıplama oyunu yaptık | Mafya babası düşerse polis geliyor |
| B | Mafya babasıyla 9 kuleye kadar geldim | Sonra bu oldu |
| C | Basılı tut, bırak, zıpla | Düşersen polis geliyor |

### Yazının yeri (teknik bulgu)
- Şimdiki yazı kutusu y=308–410 piksel (`kurgu.py`, `yazi_png`: y=330, kutu −22/+80). `igne` sürümü karelerinde:
  - 2,5 sn: "Mahalle girişi" levhası yazının tam altında kalıyor, ikisi üst üste.
  - 8 sn: "Bıdık ile tanıştın! Kedi defteri: 4" bildirimi (emojili) yazının altından görünüyor.
  - 13,8 sn: donma yakınlaşmasında yazı polisin gözlerinin üstüne biniyor.
- Düzeltme 1: birinci parçayı y≈1430–1530'a al (çatıların üstü, karakterin altı). Kutu opak olduğu için arka plan sorun değil. Reels/TikTok alt yazı alanı son ~350 piksel civarı (doğrulanmadı); 1530 bunun üstünde kalıyor.
- Düzeltme 2: ikinci parçayı da altta tut ya da donma başlayınca (12,85 sn) kaldır. Polisin yüzü örtülmesin.
- Düzeltme 3: kayıtta bildirimler çıkmasın. Ya kurgu aralığını bildirimsiz bir koşudan seç, ya da test botu paketinde bildirimleri gizleyen bir kayıt bayrağı ekle (oyun kodu; yalnız test paketi, kullanıcı kararı).
- Kapanış kartında yazı yok; doğru (`overlay ... enable=lt(t,14.05)`).

## 3. Gönderi açıklaması

İstanbul çatılarında zıplama oyunu yapıyoruz. Şu an testte, yakında iPhone'da.
#byzantion #istanbul #mobiloyun #iphoneoyunu #indieoyun

## 4. En iyi seçim

A çifti: önce oyunun ne olduğunu düz söylüyor, polis anında da şakayı adıyla veriyor. İki yazı da ekrandakini anlatıyor, süs yok; yeri alta alınınca bildirimlerle çakışmıyor.

---

## Videonun sesi: 3 not

1. **Düzey biraz kısık.** Tümleşik −16,0 LUFS, gerçek tepe −4,3 dBTP, düzey aralığı (LRA) 3,9 LU (`ebur128`). Betik `loudnorm=I=-15:TP=-1.5` tek geçişle çalışıyor ve hedefi 1 LU kaçırmış. Reels ve TikTok genelde −14 civarına çekiyor (doğrulanmadı); bu video yanındakilerden kısık duyulur. Düzeltme: loudnorm'u iki geçişle `I=-14:TP=-1.5` yap. Tepe payı (−4,3) yetiyor.
2. **Senkron iyi.** Sesler `olaylar.tsv` saatlerine `GECIKME=0.10` ile konuyor; ölçülen görüntü gecikmesi 0,12 sn (`kurgu.py` notu). Fark ~20 ms, bir kareden (33 ms) kısa; fark edilmez (dinlenmedi). Yarı hız bölümde (3,25–6,15 sn) görüntü yavaş, sesler normal hızda çalıyor; her ses doğru anda başlıyor, yalnız gök gürültüsü yavaşlamıyor. Sorun değil.
3. **Karışma ve sessiz son.**
   - 3,9–5,9 sn arasında 8 ses üst üste geliyor: şarj, çatırtı, mafya zıplaması, çizik, gürültü, ohu, iniş, tam isabet. En yüksek an da burası (anlık −13,4 LUFS, 4,5 sn). Kısa sürdüğü için kabul edilebilir.
   - Asıl sorun son: `silencedetect` 11,79–16,05 sn arasını tamamen sessiz buluyor (4,26 sn). Banknot, polis, "Tutuklusun!", donma ve kapanış kartı sessiz. Videonun en önemli anı ses vermiyor. Nedeni: oyunda polis ya da banknot sesi yok (`src/game/sfx.ts` içinde yok).
   - Ayrıca Mafya'nın aynı zıplama sesi (`mafya_m`) 16 saniyede 7 kez çalıyor; tekrar belli oluyor (dinlenmedi).
   - Düzeltme: polis anına ve kapanış kartına oyunda zaten olan bir ses koy. Örnek: polise `mafya_a` (para sesi), karta `rekor` (marimba merdiveni). Yalnız `kurgu.py` değişir, yeni ses üretilmez. Oyunun içine polis sesi eklemek ayrı bir karar; kullanıcı onayı ister.

Geçici dosyalar: `/private/tmp/claude-501/s/237543251768/scratchpad/editor-teknik/`.
