# Son kontrol: mobil oyun pazarı ve App Store sayfası (2026-12-23)
Bakılan: 14 görselin hepsi tek tek (iphone-6.3, ipad-13), METIN.md, üç açıklama, inceleme notu, destek sayfası metni, ilgili oyun kodu.
Bakılmayan: App Store Connect'in kendisi, telefonda oyun, ses, videolar. Eski puanlar okunmadı.

## Puanlar
| Alan | Puan | Gerekçe |
|---|---|---|
| Oyun | 7 | Karakter, İstanbul ve hava ayırt edici; oynamadım, yalnız görsel ve koddan. |
| Teknik | - | Uzmanlığım dışında. |
| Mağaza sayfası | 7 | Metin temiz ve dürüst; iPhone 1. görseli durağan, iPad 3. görselin rengi başlıkla uyuşmuyor. |
| Gelir | 4 | Yalnız görünüş satışı, tek seferlik, arayüz yalnız Türkçe; tahmin, satış verisi yok. |
| Tarihin getirisi | 5 | Kar görseli mevsime uyuyor; gönderim 28-30'unda olursa yılbaşı gününe yetişmesi belirsiz (varsayım). |
| Destek sayfası | 8 | Açık ve sade Türkçe; satın alma, iade, gizlilik soruları cevaplı (hukuk açısından bakmadım). |

## Karar: 28-30 Aralık'ta GÖNDER
Mağaza metni ve görsellerinde yayını engelleyen eksik: **yok**. Briftaki bilinen kullanıcı işleri yine tamamlanmalı.

## Zorunlu
Yok.

## İsteğe bağlı: göndermeden önce yapılırsa iyi olur
1. **iPad 03, renk uyuşmuyor.** Başlık "Kırmızı iksir daraltır, mavisi genişletir."; karede rozet ve çatı çizgileri sarı, iksir şişesi yok. Rozet kodda da sarı (app/index.tsx:8778 `rgba(196,140,32,0.9)`). Okuyan maviyi arar, bulamaz. Düzeltme: başlık "İksiri al, kuleler genişlesin." ya da mavi şişenin göründüğü kare.
2. **Terlik / ayakkabı.** aciklama-tr.txt:3 "Eşofmanlı, bıyıklı, terlikli Amca"; görsellerde gündüz beyaz spor ayakkabı var. Görsel 05'te "Eşofman, bıyık, terlik." yazısı ayakkabılı Amca'nın yanında duruyor. Tam yanlış değil: gece terlik giyiyor (iPad 07 gece kartları; ChargePoses.tsx:71, 580). Ret beklemem, ama göze çarpıyor. Düzeltme:
   - TR: "Eşofmanlı, bıyıklı Amca İstanbul çatılarında. Gece olunca terlikleri giyer."
   - EN-US: "A mustached uncle in a tracksuit jumps across the rooftops of Istanbul. At night he switches to slippers." (EN-GB: "moustached")
   - Oyundaki kart yazısı (src/game/karakter.ts:22) yeni derleme ister; sonraki sürüme kalsın.
3. **iPhone 01 merak uyandırmıyor.** Başlık "zıpla" diyor, Amca çatıda dimdik duruyor; METIN.md:40 ise "Amca havada" yazıyor. Küçük boyda başlık ve "Tam isabet!" okunuyor, Amca minik kalıyor. En ucuz düzeltme: iPhone'da 04'ü (kömür olmuş Amca, ücretsiz içerik) ilk sıraya al. Daha iyisi: iPad 01 gibi havada bir kare. iPad sırası kalsın; orada 04 satılık Korsan'ı gösteriyor.

## İsteğe bağlı: sonra düzeltilebilir
4. **Emoji.** iPhone 07'de Apple'ın kedi emojisi tam, iPad 07'de posta kutusu emojisi yarım görünüyor. Başka marka, logo ya da üç çizgili eşofman görmedim (eşofman iki çizgili). Risk düşük, oyunun gerçek ekranı. Kesin temizlik istenirse iki karenin başlık satırı karartmanın altında kalsın.
5. **iPad 07:** "Kartpostallar" başlığı karartmada yarım kesilmiş. Kareyi biraz aşağı kaydır.
6. **iPhone 07:** Tombili ile Boncuk, Paşa ile Minnoş aynı çizim. "12 kedi" sözü ad olarak doğru, çizim olarak zayıf. İlk altı kediyi gösteren kesit yeter.
7. **Yabancı sayfalar:** İngilizce sayfada başlıklar Türkçe. "The game is in Turkish." satırı dürüst; engel değil, indirmeyi düşürür (varsayım). Sonra İngilizce başlıklı set.
8. **2 dakikalık meydan okuma** menüde var (app/index.tsx:7019), açıklamada yok. İstenirse Game Center maddesine: "Arkadaşına 2 dakikalık meydan oku."
9. **METIN.md eski:** satır 33 "174 ülke", satır 55 "build 50", satır 49 "bulut ÇİZİLMEDİ". Brif 144 ülke ve build 51 diyor. Yalnız kayıt; mağazada görünmez.

## Görseller tek tek
| No | iPhone | iPad |
|---|---|---|
| 01 | Okunuyor; Amca duruyor (madde 3) | İyi: Amca havada, kedi peşinde |
| 02 | En meraklı başlık, uyumlu; üstü boş | Uyumlu; soluk yeşil gaz izleri açıklamayla tutarlı |
| 03 | Uyumlu: "Dar kuleler!", kırmızı rozet | Renk uyuşmuyor (madde 1) |
| 04 | En güçlü kare, uyumlu | Uyumlu; yıldırım antene düşüyor, Korsan küçük |
| 05 | Uyumlu, "Ayrı satılır" var; terlik yazısı (madde 2) | Aynı |
| 06 | Uyumlu, not var | Uyumlu, not var |
| 07 | Uyumlu; emoji, tekrar eden kediler | Uyumlu; başlık kesik |
Tekrar: gereksiz tekrar yok; 02 ve 05 gölgeyi iki kez anıyor, kabul edilir. Satılık içerik görünen her karede not var. Ölçüler 1206x2622 ve 2064x2752, saydamlık yok.

## Metin
- Ad, alt başlık, anahtar kelime, tanıtım: sınırların içinde (yeniden sayıldı). Yazım hatası yok. Anahtar kelimede başka marka yok.
- Türkçe doğal ve kısa. İngilizce doğru; EN-GB ve EN-US yazımları kendi içinde tutarlı.
- Kodla uyuşanlar: 25. kule (canli.ts:17), 12 kedi adı (mahalle.ts:143), gaz yalnız Amca'da (index.tsx:4733), birden çok kulede kule puanı iki kat (config.ts:88-89).
