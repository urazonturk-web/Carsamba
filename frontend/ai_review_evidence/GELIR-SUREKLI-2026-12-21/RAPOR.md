# Karakterlerden sonra ne satılır? — 2026-12-21

Soru: "3-5 karakterden sonra insanların para harcayacak bir şey kalmıyor. Ne yapabiliriz?"
Kaynaklar: Kıvılcım (codex-cevap.md, 12 fikir), ekonomi editörü (ekonomi.md, 15 fikirden 5), pazar araştırması (arastirma.md, kaynaklı). Editörler birbirinin listesini görmedi.

## Kısa cevap

Sorun doğru: şu an tek ürün tipi var (karakter), pahalı ve yavaş üretiliyor. Çözüm, **her karakterle çalışan ucuz ürünler** ve **"bu ay yeni ne var" takvimi**. Büyük oyunlar da böyle yapıyor: Subway Surfers her ay yeni şehir, Crossy Road temalı dünyalar, Stumble Guys bir haftalık kostüm. (Hiçbiri paket başı satış rakamı vermiyor.)

## İki editörün ayrı ayrı vardığı ortak 3 fikir

1. **Düşüş sahnesi satmak.** Oyuncunun her koşuda gördüğü tek sabit an düşüş.
   - Kıvılcım: *Terlik Atölyesi* — pelüş, tahta, vantuzlu terlik; her birinin ayrı çarpışı. 29,99 TL.
   - Ekonomi: *Takvim Düşüşü* — Yılbaşı, Sevgililer, Hıdrellez, ilk kar, ilk 35 derece günü için özel düşüş. O hafta satılır, alan sonsuza kadar tutar. 39,99 TL. (Cumhuriyet, 23 Nisan ücretsiz kalır.)
   - Oyunda özel gün (ozelGun.ts) ve gerçek İstanbul havası (istanbul.ts) zaten var; takvim bedava çalışır.
2. **Paylaşım kartını satmak.** Her satılan kart, mağaza bağlantısıyla dışarı gider: satış + reklam aynı anda.
   - Kıvılcım: *Boşluk İlanları* — düştüğün aralık "eşyalı, zemin hariç" diye ilana çıkar. 49,99 TL.
   - Ekonomi: *Bilirkişi Raporu* — düşüşte %100 kusur yerçekiminin. 49,99 TL.
   - İkisi de daha önce en çok oy alan "Boşluğa Taşınma" ailesinden.
3. **Her karaktere uyan eşya.**
   - Ekonomi: *Sırttaki Eşya* — Amca sırtında işe yaramaz bir mobilya taşır; düşünce önce eşya cama çarpar. Ayda bir eşya, 39,99 TL.
   - Kıvılcım: *Kedi Vardiyası* — sonuç ekranında kedi skoru masadan iter. 39,99 TL.

Ayrıca ekonomi: *Anlatıcı* ses paketi (belgesel sesi, navigasyon sesi: "Rota yeniden hesaplanıyor. Zemin bulunamadı."), 49,99 TL.

## Önerim: 6 aylık sıra

| Ay | Ürün | Fiyat |
|---|---|---|
| 1 | Terlik Atölyesi I (3 terlik) | 29,99 |
| 2 | Boşluk İlanı / Bilirkişi kartı (birini seç) | 49,99 |
| 3 | Yeni karakter | 79,99 |
| 4 | Sırttaki Eşya (her ay biri) | 39,99 |
| 5 | Takvim Düşüşü (Hıdrellez) + Terlik II | 39,99 / 29,99 |
| 6 | Anlatıcı ses paketi + yeni karakter | 49,99 / 79,99 |

Karakter 6-8 haftada bir gelmeye devam eder; aradaki aylarda ucuz ürün çıkar.
Ek araç: **"Tapu" paketi** — 4 karakter birden 249,99 TL (tek tek 320 TL).
Ek araç: **erken alana indirim** — Jetpack Joyride bir ürünü "4 gün sonra bedava, şimdi al" diye satıp o hafta normalin 4 katı kazanmış (2013 verisi, şirket beyanı). Sunucu istemez, şans kutusu değil.

## Kaba gelir hesabı (hepsi varsayım)

Ekonomi editörünün modeli, 6 ayda ek net gelir:
- 2.000 aylık oyuncu: ~12.400 TL
- 10.000 aylık oyuncu: ~62.000 TL
- 30.000 aylık oyuncu: ~186.000 TL
Bunun ~2/3'ü karakter dışı ürünlerden. Bugün bu pay sıfır.
Varsayımlar: satın alma oranları tahmin; net katsayı 0,708 (%20 KDV + Apple %15) doğrulanmadı.

## Elenenler (neden)

- Hediye etme: sunucu ister.
- Sezon kartı (battle pass): Apple'a göre yapılabilir ama tüm cihazlara taşımayı biz kurmalıyız (iCloud), içerik akışı ister; küçük oyunda kazancına dair veri yok. Yerine "o sezon satılan kalıcı paket" yeter.
- Reklam kaldır: oyunda reklam yok, satacak bir şey yok.
- Ödüllü reklam: 1.000 günlük oyuncu kuralı duruyor. 1.000 oyuncuda kazanç ayda ~300 $ veya altı.
- iMessage çıkartma, tişört: 2016 başarı örneği tekrar etmiyor; ürün satmak için karakterin tanınmış olması gerekiyor.
- Kayıp kartpostal satmak: koleksiyonun değerini düşürür.
- Abonelik, parayla dirilme, şans kutusu: daha önce reddedildi.

## Fiyat notu

Haberlere göre Apple 3 Aralık'ta Türkiye fiyatlarını %20-33 artırdı. Mafya'yı açarken taban ülkeyi Türkiye yaptım, 79,99 TL seçenekte vardı. Taban ülke Türkiye olduğu için fiyat kendiliğinden değişmez.

## Senin kararın gereken 4 şey

1. İlk ucuz ürün: Terlik Atölyesi mi, paylaşım kartı mı?
2. Takvim Düşüşü yalnız o hafta satılsın mı?
3. Sırttaki Eşya ilk başta yalnız Amca'da mı, dört karakterde mi?
4. Anlatıcı sesi: gerçek seslendirmen mi, ürettiğimiz ses mi?

Kod değişmedi. Görsel çağrısı yapılmadı.
