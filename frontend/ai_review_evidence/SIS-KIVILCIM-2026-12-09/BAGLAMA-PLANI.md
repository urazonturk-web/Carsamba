# Yeni sisi oyuna bağlama planı (TASLAK, uygulanmadı) — 2026-12-09

Durum: normal sürüm kabul, mevsimlerde "Ayarlı sürüm" seçildi. Oyuna bağlama ayrıca kullanıcı onayı bekliyor.
Dosyalar hazır: oyun-hazir/sis-{arka,orta,on}-{normal,kis,kar,sonbahar,yagmur}.png. 15 dosya, toplam ~2,0 MB, 256 renk. Sıkıştırma farkı ortalama 1–3/255.

## Ne değişir (yalnız çizim)
1. **Eski sis kalkar.** fener-sis-83.png karartma ve ışık halkası (fenerStyle), turuncu kenar çizgisi (SIS_KENAR_ON → false).
2. **Yeni sis gelir:** 3 katman, ekran koordinatında (kamera dışı), tek Reanimated döngüsüyle sola kayar.
   - Hızlar: arka 10, orta 18, ön 30 pt/sn.
   - Her katman iki kopya yan yana döşenir.
   - Saydamlık 10 sn'lik "nefes" ile ±%12 dalgalanır.
   - Görünme ve kaybolma: mevcut fenerOp ile, aynı 17–20. kuleler.
3. **Mevsim:** bgVariant'a göre (kar > kış > yağmur > sonbahar > normal) katman dosyası seçilir. Arka plan kuralının aynısı.
4. **Sıradaki çatı:** iniş yüzeyinin çevresinde sis incelir. Yöntem: çatının üstünde sisin altında kalan yumuşak bir "açıklık"; ya da sis katmanını çatı yüksekliğine göre konumlandırmak, çatı yüzeyini kümelerin arasına düşürmek. Simülatörde ikisi de denenir, az maliyetli olan seçilir.
5. **Nefes:** basılı tutarken Amca'nın önünde (sağa doğru) büyüyen açıklık. charge.value okunur; şarj ve zıplama hesabı değişmez.
6. **Amca sisin önünde:** katman sırası sis < Amca < şarj çubuğu.
7. Kural bandı alt satırı "Basılı tut, yol aydınlansın." aynı kalabilir. Gerekirse kullanıcıya sorulur.

## Dokunulmayanlar
Fizik, kamera, çarpışma, puan, kule üretimi, sis bölümü kuleleri (17–20).

## Riskler
- Akıcılık: ekran genişliğinde 6 büyük saydam görsel. Önceki kasılma (KASILMA-2026-12-07) sis katmanındaydı. Grup opaklığı kullanılmaz, saydamlık görsele uygulanır, gölge yok.
- Açıklık maskesi React Native'de pahalı olabilir; o zaman katman konumlandırma yöntemi kullanılır.
- Simülatörde kayıt ve kare hızı ölçümü yapılır; telefon denemesi build ile.
