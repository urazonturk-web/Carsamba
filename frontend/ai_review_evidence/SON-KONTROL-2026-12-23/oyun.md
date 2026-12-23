# Oyun editörü — ilk 5 dakika ve ilk satın alma (2026-12-23)
Yöntem: yalnız kod okuma (HEAD cb50c63). Oyun çalıştırılmadı, telefonda denenmedi, mağaza görsellerine bakılmadı. Fizik ve zorluk için öneri yok.

## Puan
| Alan | Puan | Gerekçe |
|---|---|---|
| Oyun | 8 | Öğretme kısa ve doğru anda, çıkmaz sokak yok; ilk oyunun sonuç kartı kendisiyle çelişiyor. |
| Teknik | - | Alanım değil. |
| Mağaza sayfası | 8 | Açıklamadaki her özelliğin kodda karşılığı var; genel sıralama oyunda dolaylı açılıyor. |
| Gelir | 6 | Akış dürüst, dört karakterin önizlemesi var; Gölge önizlemesiz satılıyor. |
| Tarihin getirisi | 6 | Yılbaşı şapkası ve manşeti 1 Ocak'ta bitiyor (ozelGun.ts:55); 28-30 Aralık gönderiminde çoğu kaçabilir (inceleme süresi varsayım). |
| Destek sayfası | - | Alanım değil. |

**Karar:** 28-30 Aralık'ta gönder; şart, brifte zaten bekleyen işlerin (özellikle build 51 telefon denemesi) bitmesi. Aşağıdakiler gönderimi durdurmaz.

## Zorunlu
Yok.

## İsteğe bağlı, önem sırasıyla
1. **İlk oyunda rekor damgası ile iğne birlikte çıkıyor.** copy.ts:71 övgü için `prevBest > 0` istiyor; index.tsx:2982 rekoru `sc > prevBest && sc > 0` sayıyor. İlk kez puan alan oyuncu "YENİ REKOR" damgası, rekor sesi ve "Önceki rekor 0" (index.tsx:6770) yanında "Bu muydu yani?" gibi bir iğne görür.
   Düzeltme: copy.ts:71 `if (score > prevBest && score > 0)`; ama "Sonunda be. Rekor." ilk oyuna uymaz, ilk oyunda o satırı atla. index.tsx:6770'te `prevBest` 0 ise "İlk rekorun" yaz.
2. **"Kule kaldı" yazısı aslında puan farkı.** index.tsx:6771 `Rekora ${best - score} kule kaldı`; arkadaş satırı index.tsx:2991 de aynı. Çoklu atlayışta kule başına 2 puan (index.tsx:2653), tam kıvamda +2 var (index.tsx:695, 2650). Aynı kartta "Harem'e N kule kaldı" gerçek kule sayıyor; iki sayı çelişir.
   Düzeltme: iki yerde "kule" yerine "puan".
3. **Yeni oyuncuya "oyunu sil" deniyor.** copy.ts:18 "Sil bu oyunu. Sana göre değil.", copy.ts:30 "Hadi kanka, sil şunu."; copy.ts:34 "Bunu ilk kez oynayan da yapar." gerçekten ilk kez oynayana gelebilir. Ton kullanıcı kararı, iğneler kalsın.
   Düzeltme: yalnız bu üç satır ilk 5 oyunda seçilmesin.
4. **Gölge'nin önizlemesi yok.** KarakterKart.tsx:88-92 karakterlerde "▶ Önizle" var; Gölge satırında (113-130) yalnız resim ve yazı var. Düşüş sonrası tanıtım bağlantısı da Gölge'yi içermiyor (index.tsx:148).
   Düzeltme: mevcut Gölge kareleriyle kısa önizleme; ilk güncellemeye kalabilir.
5. **İlk açılışta arkadaş izni sorulabilir.** Game Center'a bağlı oyuncuda giriş biter bitmez `loadRakipler()` çalışıyor (index.tsx:2294 → 2266); modül notu "ilk seferde iOS izin sorar" (modules/byzantion-gamecenter/src/index.ts:130). Oyuncu daha zıplamadan izin penceresi görür (telefonda doğrulanmadı).
   Düzeltme: açılıştaki çağrıyı, en az bir oyun bitmişse yap. index.tsx:3091 oyun sonunda zaten çağırıyor.
6. **Genel sıralama dolaylı.** "Sıralama" yalnız haftalık tabloyu açıyor (index.tsx:2326), o da "arkadaşlar" süzgeciyle (ByzantionGameCenterModule.swift:811, `.friendsOnly`). Mağaza "genel ve haftalık sıralama" diyor. Arkadaşı olmayan oyuncu büyük olasılıkla yalnız kendini görür; genel tabloya Apple ekranından geçilir (varsayım).
   Düzeltme: süzgeci `.global` yap. Genel tabloya ayrı düğme sonraki sürüme kalabilir.
7. **Hava bilinmiyorken "Hava açık." deniyor.** index.tsx:2070 veri yoksa havayı `acik` sayıyor; internetsiz oyuncu yağmurda gündüz "Hava açık.", gece "Gece oldu." görebilir. index.tsx:2072 günün hakkını da harcıyor, doğru hava sonra söylenmiyor.
   Düzeltme: 2070'ten önce `if (!shownWeather) return;`.
8. **Günün hedefi fazla uzak düşebilir.** index.tsx:1586 en uzak kule ile puanın büyüğünü "kule" sayıyor. Örnek: en uzak 18. kule, puan 32 ise hedef 2. ya da 3. durak olur; kuleye göre 1. ya da 2. olmalı.
   Düzeltme: `Number(far) || Number(bst) || 0`.
9. **Küçük metinler.**
   - index.tsx:4345 "Bulutlu çatı!" bandının altı boş. Öneri: "Oyalanma, yıldırım düşer."
   - index.tsx:3591 "Rakip bulunamadı" sonrası yol göstermiyor. Öneri: "Rakip bulunamadı. Arkadaşını davet edebilirsin."
   - index.tsx:3593 sistemin ham hata metnini oyuncuya gösteriyor; yalnız "Eşleşme açılamadı, tekrar dene." yeter.
   - index.tsx:2327 ve 3572 internet yokken de "giriş yap" diyor; "İnternetini ve Game Center girişini kontrol et." daha doğru.
   - index.tsx:1734 Gölge iade edilirse bildirim çıkmıyor (yalnız karakterlere bakıyor).

## Sorunsuz bulunanlar
- Öğretme: "Basılı tut… bırak, zıpla!" oturumun ilk 3 oyununda (index.tsx:6624); düşüş nedenine göre ipucu ilk 5 kez (3001-3010).
- Satın alma: fiyat gelmezse "Tekrar dene", Ekran Süresi kapalıysa nedeni, onay bekleme, hata ve iptal ayrı ele alınıyor (KarakterKart.tsx:26-52, 133).
- Geri yükleme: bağlantı hatası ile "satın alma yok" ayrı; boş liste sahip olunanı silmiyor (KarakterKart.tsx:59-69).
- Game Center yokken tek kişilik oyun ve satın alma çalışıyor; sıralama ve yarış en çok 8 sn sonra mesaj veriyor, kilitlenmiyor.
- Kartpostal albümü kilitli kartın kulesini yazıyor (7376). 12. kart 180. kulede: zor ama gizli değil.
- Kediler: ilk kedi 5. kulede garanti; 12'si benim kaba hesabımla ortanca yaklaşık 350 kule, bütün oyunların toplamı.
- Kapalı özelliklerin metinleri (kedi kurtarma, meydan okuma kodu, Hanım mesajları) bu sürümde ekrana gelmiyor.

## Not
1, 2, 7 ve 8 birkaç satır ama yeni derleme ister. Build 51 telefonda sorun çıkarır da yeni derleme gerekirse içine koyun; yalnız bunlar için tarihi kaydırmayın.
