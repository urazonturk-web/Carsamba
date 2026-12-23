# Yeniden puanlama ve hukuk taraması — 2026-12-23

Avukat ya da mali müşavir görüşü değildir. Ayrıntı ve kaynaklar: hukuk/turkiye.md, ab-uk.md, abd-dunya.md, telif-apple.md; editor/*.md.
"Doğrulandı" = ana oturum kaynağın kendisine ya da koda baktı. Diğerleri araştırmacı raporuna dayanır.

## 1. Puanlar (editörler eski puanları ve birbirini okumadı; hiçbiri oyunu oynamadı)
| Editör | Oyun | Teknik | Mağaza | Gelir | Tarihin getirisi | Karar |
|---|---|---|---|---|---|---|
| Oyun tasarımı | 7 | 6 | 7 | 5 | 5 | 28-30 Aralık, düzeltmeler bitmişse |
| Teknik | 7 | 6 | 7 | 5 | 5 | 28-30 Aralık, build 50 değil 51 |
| Pazar | 7 | 6 | 6 | 4 | 5 | 28-30 Aralık, eksikler bitmişse |
| Oyuncu | 7 | 6 | 6 | 5 | 5 | 28-30 Aralık, telefonda uzun denemeden sonra |
| Kıvılcım | 7 | 6 | 6 | 5 | 4 | Bekle; cihaz testi ve paket tamamlanınca |
| **Ortalama** | **7,0** | **6,0** | **6,4** | **4,8** | **4,8** | 4 şartlı gönder, 1 bekle |
| 22 Aralık | 6,6 | 6,8 | 1,4 | 5,6 | 4,4 | |

Teknik düşüşün nedeni: bulunan hatalar ve build 50'nin telefonda uzun denenmemiş olması. Gelir: 199,99 TL pahalı (pazar editörü Crossy Road'da tek karakteri 59,99 TL gördü).

## 2. Build 51'de düzeltilecekler
| # | Bulgu | Yer | Durum |
|---|---|---|---|
| 1 | Game Center girişi kapatılınca "Sıralama" sessiz kalabilir | app/index.tsx openLeaderboard, ByzantionGameCenterModule.swift authenticate | Kodda doğrulandı, telefonda üretilmedi |
| 2 | BYZANTION başlığına dokununca özel gün önizlemesi açılıyor | src/game/ozelGun.ts:10 | Kodda doğrulandı |
| 3 | Yarış biterken Cadı küresi sonuç kartının üstünde kalabilir | app/index.tsx:6730, endRace, endCanli | Kodda doğrulandı, ekranda üretilmedi |
| 4 | Paylaşım kartında Apple hava verisi var, atıf yok | app/index.tsx:6935 | Kodda doğrulandı |
| 5 | Açık kaynak lisans metinleri pakette yok | Settings.bundle önerisi | Settings.bundle yok, doğrulandı |
| 6 | İlk skorda "Sil bu oyunu. Sana göre değil." çıkabilir | src/game/copy.ts:69-73 | Kodda doğrulandı; kullanıcı kararı |
| 7 | Düşüş sahnesi dokununca geçilmiyor (2,6-2,9 sn) | app/index.tsx | İki editör; kullanıcı kararı |
| 8 | Kolay başlangıç yalnız derleme bayrağıyla açık | src/game/config.ts:302 | Kodda doğrulandı; korumalı dosya, onay ister |

## 3. Hukuk: karar isteyenler
1. **Ad / marka (en büyük risk).** BYZANTION, AB'de Hollanda'da yerleşik bir kişinin tescilli kelime markası: 019228572 (9. sınıf, "Downloadable mobile applications", 2035'e kadar) ve 019198657 (41. sınıf, "Entertainment services"). İki kayıt da doğrulandı. Aynı kişinin WIPO tescili İngiltere'yi de ilgilendiriyor; oradaki son durum doğrulanmadı. Kanada ve ABD başvuruları bildirildi, doğrulanmadı. Türkiye'de oyun sınıfında aynı ad görülmedi.
2. **AB satıcı beyanı.** Uygulama içi satış "trader" ölçütlerinden biri. Satıcıysan adres (posta kutusu olur), telefon ve e-posta AB'deki ürün sayfasında görünür, belge istenir. Apple: AB'de dağıtmasan da beyan gerekir; App Store'da yalnız AB dışında dağıtıyorsan satıcı olarak hareket etmiyorsun. Apple sayfasından doğrulandı. Süre yazmıyor.
3. **Vietnam.** Apple oyun lisansı istiyor (4 Şubat 2025 duyurusu, doğrulandı). Çıkarılmalı.
4. **Brezilya.** ECA Digital ülkede temsilci istiyor; ilk çıkışta kapalı önerilir. Güven orta.
5. **Vergi.** GVK mükerrer 20/B istisna belgesi ve bu gelire özel banka hesabı ilk satıştan ÖNCE. Banka %15 keser. 2026 sınırı 5.300.000 TL. Bağ-Kur ve ETBİS mali müşavire/bakanlığa sorulmalı.
6. **Teksas SB 2420.** Yürürlükte (Apple 3 Haziran 2026 duyurusu); yaş aralığı API'si kodda yok. Gönderimi engellediğine dair bulgu yok, ama uyum eksiği. Kaliforniya AB 1043 1 Ocak 2027'de başlıyor. ABD eyalet eyalet kapatılamıyor.
7. **Destek/gizlilik sayfası.** Sorumlu kişi, destek e-postası verisi, saklama, yurt dışı aktarım, haklar, Game Center'da görünen ad, iade satırı eksik; Open-Meteo ve "tea card" eski.

## 4. Mağaza sayfası
- Gaz şakası açıklamada yok, bazı karelerde bulut çizilmemiş (2.3 riski). Açıklamaya dürüst bir cümle.
- 4.3(b): Apple gaz uygulamalarını adıyla sayıyor; oyun daha fazlası ama ret olasılığı bilinmiyor.
- 07-kediler görselindeki Apple emojisi (5.2.5) silinmeli.
- "Terlikli" yazıyor, bazı görsellerde ayakkabı var. İngilizce sayfada görsel başlıkları Türkçe.

## 5. Sorun görülmeyenler
Ücretli uygulama sözleşmesi, banka ve ABD vergi formları Active (App Store Connect'te doğrulandı). Yapay zekâ görsel ve ses kullanımı, Kore, COPPA, yapay zekâ etiketi, erişilebilirlik yasası, İstanbul yapıları, yeni Türk oyun yasasında tek kişilik geliştirici: engel bulunmadı. Open-Meteo mağaza paketinde kapalı (kodda doğrulandı).

## 6. Öneri
İlk çıkışta 27 AB ülkesi, Birleşik Krallık, Vietnam ve Brezilya kapalı. Bu, adres açıklamayı ve marka riskinin en güçlü kısmını erteler; ad için marka vekiline danışılır, AB ondan sonra açılır. Marka riski başka ülkelerde sıfır değildir; en temiz yol yayından önce ad değiştirmektir. Önce build 51 ve telefonda deneme, sonra inceleme. Satış, istisna belgesinden sonra elle açılır.
