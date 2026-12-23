# Oyun tasarımı editörü — 2026-12-23

**Yöntem:** Oyunu OYNAMADIM. Koda, mağaza görsellerine, Cadı/Mafya sahnesinin simülatör karelerine, eski simülasyon çıktılarına ve build 50 arşivine baktım. Dokunma hissi, ses, akıcılık ve gerçek oyuncu tepkisi için: bilmiyorum.

## 1) Puanlar
| Alan | Puan | Gerekçe |
|---|---|---|
| Oyun (eğlence/cila) | 7 | Çizim, mizah ve İstanbul kimliği güçlü; tek mekanik tanıdık, yeni oyuncu için zor ve düşüş sahnesi geçilemiyor. |
| Teknik | 6 | Takılmalar ölçülüp düzeltilmiş, tür denetimi temiz kayıtlı; ama build 50 telefonda denenmemiş ve mağaza paketinde açık bir deneme dokunuşu var. |
| Mağaza sayfası | 7 | İlk görsel oyunu hemen anlatıyor, "Ayrı satılır" notu dürüst; İngilizce sayfada Türkçe başlık ve iPad'de çok küçük Amca zayıf. |
| Gelir modeli | 5 | Dürüst ve oyuncu dostu; ama 199,99 TL yalnız görünüş için yüksek ve bir kez alınıyor. Satış verisi yok, geliri bilmiyorum. |
| Planlanan tarihte çıkmanın getirisi | 5 | Yılbaşı şapkası ve kış havası uyuyor, ama yılbaşı içeriği 1 Ocak'ta bitiyor; inceleme uzarsa kaçar. Erken çıkmanın asıl getirisi gerçek oyuncu verisi. |

**İlk 60 saniye:** Tek cümlelik ipucu ("Basılı tut… bırak, zıpla!") ilk 3 oyunda çıkıyor, ilk 5 düşüşte neden de söyleniyor. İyi. Tekir'in bir kez kurtarması da iyi bir ilk an. Zayıf yan: menüde Oyna dışında yaklaşık 9 dokunma yeri var.

**Zorluk:** İlk 3 durak kolaylaştırılmış ve bu ayar build 50'de açık (arşivde ayar dizilerini gördüm). Buna rağmen simülasyonda orta oyuncu ortalama 8,1 kule gidiyor ve %23'ü ilk durağa (15. kule) varıyor; acemi 3,5 kule ve %3. Simülasyon Tekir'in kurtarmasını saymıyor, gerçek sonuç daha iyi olabilir. İlk kartpostal çoğu yeni oyuncuya uzak.

**Tekrar oynama:** "Rekora N kule kaldı", durak çubuğu, bulanık kartpostal, 12 kedi, günün hedefi ve arkadaş rekoru iyi nedenler. İlk günden sonra yeter mi: bilmiyorum.

**Yeniden başlama:** Bitiş kartı düşüşten sonra Amca'da 1,7 sn, Gölge'de 2,6, Cadı'da 2,7, Mafya'da 2,9 sn'de geliyor. Bu sürede dokunuş yok sayılıyor. Kart gelince "Bir daha" düğmesi hemen, boş yere dokunmak 0,4 sn sonra çalışıyor. İlk seferde komik, 20. seferde bekletme; üstelik para veren oyuncu daha çok bekliyor.

## 2) Karar
**28-30 ARALIKTA GÖNDER**, ama 1, 2 ve 4. iş yeni pakette bitmiş ve telefonda denenmişse; bitmezse gönderim birkaç gün kaysın.

## 3) Göndermeden önce (en fazla 5)
1. **Deneme dokunuşunu kapat.** Menüde BYZANTION yazısına dokununca Cadılar Bayramı, 23 Nisan gibi günler "(önizleme)" yazısıyla açılıyor. `src/game/ozelGun.ts:9-10`: "App Store öncesi kapanacak", değer hâlâ `true`; `app/index.tsx:6948` mağaza ayrımı yapmıyor. Hava denemesinde bu ayrım var (`:6983`). Build 50 etkileniyor, yeni paket gerekir.
2. **Yeni paketi gerçek telefonda en az 30 dakika oyna.** Cadı ve Mafya düşüşü, takılma, titreşim, satın alma, geri yükleme. `AI_REVIEW.md` TESTFLIGHT-50: "Gerçek telefonda 50 henüz denenmedi."
3. **Düşüş sahnesi dokununca geçilsin.** Kısa bir alt süre (öneri 0,6-0,8 sn) sonrası dokunuş kartı açsın. Kanıt: `app/index.tsx:3068` ve `:6747`; süreler `MafyaKodes.tsx:13`, `CadiKure.tsx:10`, `TerlikFirlat.tsx:13`.
4. **Kolay başlangıcı kodda kalıcı aç.** Şimdi yalnız `EXPO_PUBLIC_KOLAY_BASLANGIC=1` ile derlenirse açık (`config.ts`, `kolayBaslangic`). 1. iş için alınacak pakette unutulursa orta oyuncu simülasyonda 8,1'den 3,5 kuleye düşer.
5. **Oyunu hiç görmemiş 5 kişiyi izle.** Yardım etmeden 10 oyun: kaçıncı oyunda 5. ve 15. kuleye vardılar, kendiliğinden "Bir daha" dediler mi? Dış geri bildirim az (BRIF).

1, 2 ve 4 şart; 3 ve 5 güçlü öneri.

## 4) En büyük risk
Yeni oyuncunun ilk birkaç oyunda 3-8 kulede düşüp ilk ödülü görmeden bırakması. Bunu gösterecek gerçek oyuncu verisi yok; oyunda analitik de olmadığı için çıkıştan sonra nedenini görmek zor olacak.

**Bakmadıklarım:** hukuk, canlı yarışın iki cihazda çalışması, gerçek kare hızı, sesler. Simülasyonları yeniden çalıştırmadım, kayıtlı çıktıları okudum.
