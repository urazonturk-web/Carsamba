# Oyun tasarımı editörü: yayın kararı (2026-12-22)

Not: Oyunu telefonda oynamadım. Kod, brif ve 18 Aralık editör raporuna (oynanış 7,0) bakarak yazıyorum.

## 1. Puanlar (1-10)
- Oyun hazır mı (eğlence/cila): **7**. Tek dokunuş, anlaşılır; "Basılı tut… bırak, zıpla!" ipucu ve hataya göre ipucu var. Tam isabet, semt kartları, kediler ve hava tekrar oynatır. Eksikler: ses/müzik yarım, düşüş sahnesi atlanamıyor (18 Aralık notu, düzeldi mi bilmiyorum).
- Teknik hazır mı: **7**. Build 48'de çökme görülmedi, satın alma sandbox'ta çalıştı. Ama dış test az, kaç kişinin kaç oyun oynadığını bilmiyorum.
- Mağaza sayfası hazır mı: **1**. 1.0 sayfası boş, ekran görüntüsü yok, build seçili değil.
- Gelir modeli hazır mı: **6**. Temiz ve dürüst (yalnız görünüş, tek seferlik). 199,99 TL karakter, ilk gün gelen oyuncu için pahalı. 39,99 TL Gölge iyi bir giriş ürünü. Satış oranını bilmiyorum.
- Şimdi yayınlamanın getirisi: **6**. Gerçek oyuncu verisi (ilk 30 sn'de kaç kişi bırakıyor) ancak mağazada gelir. Yılbaşı ve kar havası mevsime uygun. Ama sayfa boşken gönderilemez, bu yüzden "şimdi" fiilen mümkün değil.

## 2. Karar
**KISA SÜRE SONRA GÖNDER: 3-5 gün, aşağıdaki 5 iş bittikten sonra.** Oyun yayınlanabilecek kadar eğlenceli; engel oyun değil, mağaza sayfası ve kolay başlangıcın kesinleşmesi.

## 3. Göndermeden önce (öncelik sırasıyla)
1. Mağaza sayfası: ilk ekran görüntüsünde zıplayan Amca ve tek cümleyle "basılı tut, bırak" görünsün. Ayrıca açıklama, anahtar kelimeler, destek adresi, yaş, App Privacy, build 48 seçimi, 5 ürünün sürüme eklenmesi, App Review notu.
2. Kolay başlangıç: `kolayBaslangic` yalnız `EXPO_PUBLIC_KOLAY_BASLANGIC=1` paketinde açık (`src/game/config.ts:302`). Mağaza build'inde açık mı, bilmiyorum. Karar verilmeli; açılacaksa mağaza build'i bu bayrakla alınmalı. İlk 30 saniyede çabuk düşmek en büyük kayıp nedeni.
3. İlk oyun testi: TestFlight'taki 2-3 yeni kişiye hiçbir şey söylemeden oynatın ve ilk 3 oyunu izleyin. Kaçta anlıyorlar, kaçta bırakıyorlar?
4. Düşüş sahnesinden sonra hızlı tekrar: oyun sonu ile yeniden başlama arasında bekleme 2 saniyeyi geçmesin. Sahne uzunsa dokununca atlansın.
5. Ses düzeyi son kontrolü: sessiz modda ve kulaklıkla birer tur. Yarım ses, cilasız his verir. Gerekirse müzik kapalı başlasın.

## 4. En büyük risk
Yeni oyuncu ilk birkaç oyunda çabuk düşüp ne yapacağını anlamadan çıkar. Mağaza sayfası boş ve ilk deneyim test edilmeden yayınlanırsa ilk izlenim boşa gider.
