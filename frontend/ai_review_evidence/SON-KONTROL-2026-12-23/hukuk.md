# Hukuk ve Apple kuralları son kontrolü (23 Aralık 2026)
Bu bir denetim notudur; avukat görüşü değildir. Sayfa = DESTEK-SAYFASI-2026-12-23/index.html. Kodda ve sayfada değişiklik yapılmadı.

## Puan
- Oyun: - / Teknik: - / Gelir: - (uzmanlık dışı)
- Mağaza sayfası: 8. Gaz şakası, ek ücret ve internet şartı açık yazılmış; 4.3(b) riski metinle sıfırlanmıyor.
- Tarihin getirisi: 7. Kurallar 28-30 Aralık'ı engellemiyor; 1 Ocak'ta Kaliforniya yaş kuralı başlıyor.
- Destek sayfası: 7. Ana yapı doğru; oyunda olmayan özellik anlatılıyor, iki KVKK öğesi eksik. Düzelince 9.

**Karar: şu şartla gönder.** Z1 ve Z2 düzeltilip sayfa yayımlansın, sonra gönderilsin.

## Zorunlu (yayımdan önce)
**Z1. Sayfa, oyunda kapalı olan meydan okumayı anlatıyor** (satır 56, 69, 101, 104).
- Kanıt: `src/game/meydan.ts:6` `MEYDAN_ON = false`; düğmeler buna bağlı (`app/index.tsx:6872, 7016, 7029, 7255`). Kod paylaşma ve 2 dakikalık meydan okuma açılamıyor.
- Neden: Apple 2.3 gizlilik bilgisinin de doğru olmasını istiyor [1]. Aydınlatma Tebliği m.5/1-j yanlış bilgiyi yasaklıyor [2]. Ret ihtimali düşük, düzeltme kolay.
- Satır 56'yı şununla değiştir: "Arkadaşını canlı yarışa çağırırsan davet, Game Center adınla ona gider."
- Satır 69: "Skor kartını paylaşırsan, yalnız senin seçtiğin kişiye veya uygulamaya gider. Göndermeden önce görürsün."
- Satır 101'de "If you challenge a friend ... jumps from that run." cümlesi yerine: "If you invite a friend to a live race, the invitation reaches them under your Game Center name."
- Satır 104: "Sharing: a score card goes only where you send it. You see it before you send it."

**Z2. KVKK aydınlatmasında iki öğe eksik** (satır 77 ve 85).
- Tebliğ m.5/1-i, verinin otomatik mi, kısmen otomatik mi, otomatik olmayan yolla mı alındığının açıkça yazılmasını istiyor [2]. Sayfa yalnız "e-postayla gelir" diyor.
- KVKK m.10/1-d, m.11'deki hakları istiyor [3]. m.11/1-b (işlenmişse bilgi isteme) ve 1-c'nin "amacına uygun kullanılıp kullanılmadığı" kısmı yok.
- Satır 77 son cümle: "Bunlar bize gönderdiğin e-postayla, elektronik ortamda ve kısmen otomatik yolla gelir."
- Satır 85 ilk cümle: "KVKK'nın 11. maddesine göre bilgilerini işleyip işlemediğimizi öğrenebilir, işlediysek bunlar hakkında bilgi isteyebilirsin. Ne için kullandığımızı, amacına uygun kullanıp kullanmadığımızı ve yurt içinde ya da dışında kime aktardığımızı sorabilirsin."

## Sorulara cevap
- **Yalnız "Samsun" yeter mi?** KVKK m.10 kimlik istiyor, açık adres saymıyor [3]. Pazar yerinde satan, tacir ya da esnaf olmayan kişi ad, soyad ve merkez adresinin ilini gösterir (2022 yönetmeliği m.5/3) [4]. Bu kuralın App Store'a uygulanışı yorumdur. **Şart: Samsun gerçekten merkez adresinin ili olmalı**; değilse doğru il yazılmalı.
- **Açık adres bir yerde zorunlu mu?** Mesafeli sözleşmede ön bilgilendirme açık adres ve telefon istiyor (m.5/1-c); platform da birlikte sorumlu [5]. App Store'da bunu kimin göstereceğine dair resmî karar bulmadım. Ev adresini sayfaya koymanı önermiyorum. Vergi kaydından sonra esnaf ya da tacir sayılırsan bilgi listesi değişir (m.5/2) [4]; mali müşavire sor.
- **6 ay sorun mu?** Hayır, "Kanun daha uzun saklamayı gerektiriyorsa" kaydı (satır 81) sözü kurtarıyor. Dikkat: satıcı cayma, bilgilendirme ve teslim kayıtlarını 3 yıl saklar (m.20) [5]; e-ticaret kayıtlarında 10 yıl var (m.33/6) [4]. Destek e-postasının bunlara girip girmediği belirsiz. Satın alma ve iade yazışmasını silmeden önce ayır. Verilen 6 aylık söze gerçekten uyulmalı.
- **İade ifadesi doğru mu?** Evet. Anında teslim edilen gayrimaddi malda cayma yok (m.15/1-ğ) [5]; "kural olarak" ve ayıplı ürün kaydı yerinde.
- **30 gün:** Doğru (KVKK m.13/2) [3].

## Açık yasal riskler (sayfa cümlesiyle çözülmez, gönderimi durdurmaz)
- **Teksas:** Apple, 4 Haziran 2026'dan beri Teksas'ta dağıtılan oyunlarda Declared Age Range API ve ilgili adımları geliştiriciden istiyor [6]. Kodda karşılığı yok (arama boş). App Review süreci değişmedi [7]. ABD açık kalırsa bu bilinen bir risktir; kararı kullanıcı verir, ilk güncellemeye konmalı. Kaliforniya 1 Ocak 2027: hukuk/abd-dunya.md 2b, ayrıca doğrulamadım.
- **Gmail:** Açıklama var. Ama KVKK m.9 ayrıca yeterlilik kararı, uygun güvence ya da arızi istisna istiyor [3]; bilgilendirmek tek başına yetmez. Küçük ölçekte düşük risk (yorum). Kesin çözüm, Türkiye'de tutulan bir e-posta.
- **4.3(b):** Apple "fart" uygulamalarını düşük değerli sayıyor [1]. İnceleme notu oynanışı öne koyuyor, gazı saklamıyor; doğru yol bu. Kalan risk orta-düşük (yorum). 2.3.1 ve 2.3.2 için metinde eksik görmedim.

## İsteğe bağlı
- **Japonya:** Yurt dışından Japonya'ya satan da kapsamda [8]; birey adres ve telefonu "istenirse gecikmeden bildiririz" diyerek yazmayabilir [9]. Apple'ın payı belirsiz. Yalnız gerçekten verebileceksen satır 93'e ekle: "Seller address and phone number are provided without delay on request."
- Satır 50'ye: "Oyunu silersen bu kayıtlar da telefonundan silinir." Apple 5.1.1(i) silmeyi de anlatmanı istiyor [1]; kod yalnız AsyncStorage kullanıyor.
- Satır 80: "tutulabilir" yerine "Yazışma Google'ın Türkiye dışındaki sunucularında saklanabilir; bu, yurt dışına aktarım sayılır."
- Satır 72'ye: "13 yaşından küçük olduğunu öğrenirsek yazışmayı hemen sileriz." FTC, tek seferlik cevaptan sonra çocuğun adresinin hemen silinmesini istiyor [10].
- Satır 47: Apple, izin veren kullanıcıların toplu kullanım verisini geliştiriciye gösteriyor [11]. Ek cümle: "Apple bize kim olduğunu göstermeyen toplu indirme ve satış sayıları verir."
- Satır 40: oyundaki yazı "Karakter değiştir" (`app/index.tsx`, menu-karakter). Aynısını yaz.

## Uygun bulunanlar
1.5 iletişim ve 5.1.1(i) oyun içi bağlantı (`app/index.tsx:7062`); 3.1.1 geri yükleme; WeatherKit işareti ve kaynak bağlantısı (`:6999-7003`), değiştirme notu sayfada (satır 63) [12]; Open-Meteo yedeği yalnız simülatörde (`:1997`, `denemeKurulumu`). 5.1.2: üçüncü tarafa veri gönderen kod görmedim. Kore için sayfada bariz eksik bulmadım, Kore kanunlarını ayrıca açmadım.

## Kaynaklar (23.12.2026)
[1] https://developer.apple.com/app-store/review/guidelines/ · [2] https://www.resmigazete.gov.tr/eskiler/2018/03/20180310-5.htm · [3] https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6698.pdf · [4] https://www.resmigazete.gov.tr/eskiler/2022/12/20221229-5.htm · [5] https://www.mevzuat.gov.tr/MevzuatMetin/yonetmelik/7.5.20237.htm · [6] https://developer.apple.com/news/?id=sg176nne · [7] https://developer.apple.com/support/age-assurance · [8] https://www.no-trouble.caa.go.jp/qa/foreign.html · [9] https://www.no-trouble.caa.go.jp/qa/advertising.html · [10] https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions · [11] https://www.apple.com/legal/privacy/data/en/app-store/ · [12] https://developer.apple.com/weatherkit/

Sınır: [2], [4] ve [5] özetleyici araçla okundu; [3] tam metinden okundu. kvkk.gov.tr sertifika hatasıyla açılmadı, Gmail kararı 2019/157'yi resmî sayfadan göremedim. App Store Connect ekranı ve telefondaki build açılmadı; kod bulguları depodaki güncel kaynaktan.
