# Byzantion · Bağımsız son kontrol

**Karar: 28–30 Aralık’ta şu şartla gönder.** Destek ve gizlilik metni düzeltilip oyunun açtığı adreste yayımlanmalı, iade sonrası erişim doğrulanmalı ve mağaza görsellerindeki satın alma durumu netleştirilmeli. Bu koşullar ve brifteki açık işler kapanmazsa **bekle**.

Destek HTML’ini ve telefon önizlemesini, üç mağaza açıklamasını, İngilizce inceleme notunu ve 14 iPhone/iPad görselini yerel kodla karşılaştırdım. Puanlar statik incelemeye dayanıyor. Cihazdaki build 51 ve App Store Connect’in güncel görünümü bu incelemede doğrulanmadı.

## Gönderimden önce zorunlu

1. **Gizlilik metni açık olan Game Center akışını anlatmalı.** `index.html:50–69,100–104` iki dakikalık meydan okuma ve kod paylaşımını anlatıyor. Bu yollar `src/game/meydan.ts:6` ve `app/index.tsx:6865–6876` uyarınca kapalı. Buna karşılık `app/index.tsx:3425–3431` rakibin Game Center kimliğini, görünen adını ve maç sonucunu cihazda saklıyor. İki dilde eski meydan okuma satırlarını kaldır. Açılışta Apple’ın Game Center giriş ekranının çıkabileceğini, tek kişilik oyunun giriş gerektirmediğini ve tamamlanan canlı yarışların rakip kimliği, görünen ad, sonuç ve son maç tarihiyle cihazda tutulduğunu yaz. Paylaşım bölümünde skor kartının ve eşlik eden mesajın iOS paylaşım ekranıyla seçilen hedefe gönderildiğini belirt. [Apple 5.1.1](https://developer.apple.com/app-store/review/guidelines/#privacy)

2. **Gmail aktarımı ve KVKK başvuru yolu açıklığa kavuşmalı.** `index.html:79–85,109–110` Gmail kullanımını söylüyor, ardından yalnız kanunen zorunlu olduğunda paylaşım yapıldığını belirtiyor. İki dilde Google’ı e-posta hizmet sağlayıcısı olarak ve aktarım amacını açıkça yaz. Yurt dışı aktarımı için geçerli m.9 dayanağını doğrula, metni fiilî uygulamaya göre tamamla. “Yukarıdaki adrese yazman yeter” yerine geçerli yazılı başvuru adresini ve varsa kullanılabilen elektronik başvuru yollarını ver. Dayanak ve başvuru kanalı dosyalardan doğrulanamadı. [KVKK yurt dışına aktarım](https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim) · [Aydınlatma yükümlülüğü](https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-) · [Başvuru usulü](https://kvkk.gov.tr/SharedFolderServer/CMSFiles/bf638c8f-7455-49a7-8118-3eb2858a16b5.pdf#page=145)

3. **İade sonrası kilitleme yerel önbelleğe takılabilir.** Destek sayfası `index.html:44,95` iade edilen ürünün kapanacağını söylüyor. `app/index.tsx:1620–1634` ve `src/game/KarakterKart.tsx:59–68` açılışta ve geri yüklemede Apple listesini yerel listeyle birleştiriyor. Kod, eski hakkı ancak `revoked` olayı ulaşırsa siliyor. Kesinleşmiş iptalleri StoreKit kayıtlarıyla uzlaştır, başarısız senkronizasyonda geçerli yerel hakları koru. Uygulama kapalıyken bir karakter ve Gölge ayrı ayrı iade edildiğinde, yeniden açılış ve geri yükleme sonrasında ikisinin de kilitlendiğini doğrula. Bu senaryo koddan saptandı, cihazda denenmedi. [StoreKit geçerli satın alma hakları](https://developer.apple.com/documentation/storekit/transaction/currententitlements)

4. **Ücretli içerik görsellerde ilk bakışta anlaşılmalı.** Her iki `05-karakterler.png` karesinde dört ücretli karakter `Seç`, Gölge ise `Açık ✓` gösteriyor. `METIN.md:51` bunun test paketi olduğunu kaydediyor. Yayın kodunda bu düğmeler sahiplikten sonra görünür (`KarakterKart.tsx:94–104,119–127`). İki kareyi ürünlerin gerçekten açıldığı bir kurulumdan yeniden çek ve “Satın alma sonrası görünüm” etiketi ekle. İngilizce sayfalarda ücretli içerik görünen 02, 05, 06 ve iPad 04 karelerinde okunabilir “Sold separately” kullan. [Apple 2.3.2 ve 2.3.3](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata)

5. **Büyük iPhone görsel yuvasını kontrol et.** `METIN.md:52` yalnız 1206×2622 setinin yüklendiğini kaydediyor. Bu ölçü orta Dynamic Island yuvasına uygun. Apple ayrıca büyük Dynamic Island veya büyük Face ID görseli istiyor. Büyük yuva boşsa `iphone-6.9` klasöründeki 1320×2868 setini, 05 numaralı kareyi de güncelleyerek ekle. iPad 13 setinin 2064×2752 ölçüsü uygun. [Apple ekran görüntüsü ölçüleri](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications)

## İsteğe bağlı düzeltmeler

- **Destek yolu ve yaş ifadesi.** `index.html:40,72,94` için menü yolunu “Karakter değiştir” veya “Karakter: [seçili karakter]” → “Satın alımları geri yükle” olarak yaz (`app/index.tsx:7054–7059`). “Oyunun yaş sınırı 13’tür” yerine “App Store yaş derecelendirmesi bölgeye ve işletim sistemi sürümüne göre değişebilir” kullan. [Apple yaş derecelendirmeleri](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/)
- **Mağaza metninde puanı ve sıralamayı kesinleştir.** Üç açıklamadaki “o zıplayışın puanı ikiye katlanır” cümlesini “Tek sıçrayışta iki veya daha fazla kule geçersen kule başına 2 puan alırsın” olarak değiştir. Kod kule puanını ikiye katlıyor ve varsa “Tam kıvam” bonusunu ayrıca ekliyor (`app/index.tsx:2650–2656`). Oyun iki tabloya skor gönderiyor, ancak **Sıralama** düğmesi doğrudan haftalığı açıyor (`app/index.tsx:2326,3089–3091`). Genel tabloya Apple arayüzünden erişim cihazda doğrulanamazsa üç açıklamada yalnız haftalık tabloyu vaat et.
- **Görsellerde oyunun ayırt edici özelliğini göster.** iPad 07’de albümün alt sırası kadrajdan kesiliyor. Albümü başlığı ve 12/12 sayacıyla daha geniş göster veya bu kareyi “25. kuleye ilk varan kazanır” başlıklı gerçek bir canlı yarış karesiyle değiştir (`app/index.tsx:7191–7192`). İngilizce setlerde tanıtım başlıklarını da İngilizceleştir.

Canlı yarışın 25. kule hedefi, rastgele eşleşmenin 30 saniyelik süresi, kırmızı/mavi iksir, 12 kedi, 12 kartpostal ve beş kozmetik ürün kodla örtüşüyor. Amca’nın gaz bulutu güncel zıplama karelerinde görünüyor. Aşırı basıştaki tuvalet mizahı inceleme notunda açıkça belirtilmiş. Apple 4.3(b) açısından kalan risk, inceleyicinin bu mizahı oyunun baskın unsuru olarak değerlendirmesi. Mevcut inceleme notunun beceri oyunu, İstanbul ve canlı yarışı ilk paragrafta anlatması doğru. [Apple 4.3(b)](https://developer.apple.com/app-store/review/guidelines/#spam)

## Puanlar

| Alan | Puan | Gerekçe |
|---|---:|---|
| Oyun | **8/10** | Basılı tutup bırakma, değişken rotalar ve 25 kulelik yarış beceriye dayalı tekrar oynama nedenleri sunuyor. |
| Teknik | **7/10** | Game Center, WeatherKit ve StoreKit akışları kodda mevcut, iade sonrası erişim ise doğrulama gerektiriyor. |
| Mağaza sayfası | **7/10** | İlk kareler oyunu anlaşılır gösteriyor, fakat satın alma durumunun görsel anlatımı ve İngilizce etiketler eksik. |
| Gelir | **6/10** | Beş kalıcı kozmetik anlaşılır bir teklif oluşturuyor, gelir potansiyelini ölçmek için dönüşüm verisi yok. |
| Tarihin getirisi | **—** | 28–30 Aralık gönderim aralığının edinime etkisini puanlamak için veri yok. |
| Destek sayfası | **6/10** | Telefon görünümü okunaklı, fakat yayımlanmadan önce Game Center ve KVKK metni düzeltilmeli. |


