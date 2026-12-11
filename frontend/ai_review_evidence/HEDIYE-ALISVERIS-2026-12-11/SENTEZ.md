# HEDIYE-ALISVERIS — "Puanı geçene hediye, ama alışveriş şartıyla" (2026-12-11)

Fikir (kullanıcı): "Belirli bir puanın üzerine çıkanlara küçük hediyeler veririz ama o hediyeleri kazanabilmek için belirli bir alışveriş yapılmasını zorunlu kılarız."

Değerlendirenler: Claude (bu oturum) + Kıvılcım (Codex, gpt-6.2-sol / high, tek çağrı; `codex-soru.md`, `codex-1.log`).
İki editör aynı sonuca vardı: **alışveriş şartı + gerçek hediye, bu sürümde yapılmamalı.** Puan eşiği fikri iyi; ödül oyun içi ve ücretsiz olmalı.

Not: Bu bir hukuki görüş değildir. Aşağıdakiler risk listesidir; gerçek hediye veya alışveriş şartı gündeme gelirse avukata danışılmalı.

## 1. Apple App Store
- **5.3 (yarışma/çekiliş):** Sponsor geliştirici olmalı, resmî kurallar uygulamada olmalı, Apple'ın sponsor olmadığı yazılmalı. "Ödeme + şans + ödül" birleşimi piyango gibi incelenir.
- **3.1.1 (IAP):** Oyunda açılan dijital şey satılıyorsa IAP zorunlu. Ücretsiz puan eşiğiyle kozmetik açmak sorunsuz.
- **Fiziksel hediye:** Fiziksel ürün satışı IAP dışında olabilir (3.1.3(e)), ama ödülü bir alışverişe bağlamak 5.3 incelemesini ortadan kaldırmaz.
- **3.2.2:** Oyuncuyu ödülle dışarıdaki bir işe (yorum, indirme vb.) zorlamak yasak; "ödül için şunu yap" şartlarına inceleme hassas.
- Kıvılcım, Apple'ın eski "IAP ile çekiliş bileti satılamaz" ifadesini kaldırdığını söylüyor; bu doğrulanmadı, başvurudan önce güncel metin okunmalı.

## 2. Türkiye mevzuatı (kesin değil, avukata danışılmalı)
- **MPİ izni:** Eşya/hizmet ödüllü çekilişler kural olarak Milli Piyango İdaresi izni ister. Çekiliş yapılmadan, ilan edilen şartı sağlayan **herkese** ödül verilmesi yönetmelikte kapsam dışı sayılıyor (Kıvılcım: yönetmelik m.2/1-c). Yani "eşiği geçen herkes alır" kurgusu çekilişten daha az riskli.
- **Kumar riski:** Ödeme + talihe bağlı kazanç birleşirse TCK 228 açısından risk doğar. Oyundaki **tavla zarı** kule genişliğini rastgele değiştiriyor; "salt beceri" savunması zayıflar.
- **Tüketici (6502, reklam yönetmeliği):** Şart, ödül, adet, tarih ve teslim koşulu ödemeden ÖNCE açıkça gösterilmeli. Rekordan sonra "şimdi alışveriş yap" demek aldatıcı uygulama sayılabilir.
- **KVKK / vergi / kargo:** Fiziksel hediye adres toplamak demek (aydınlatma metni, saklama süresi). Vergi ve kargo maliyeti mali müşavirle netleştirilmeli.

## 3. Hile (sunucusuz yapı)
- Skor telefonda tutuluyor; değiştirilebilir. Satın almayı doğrulamak skoru doğrulamaz.
- Ekran görüntüsü kolayca sahtelenir, başkasından alınır; bir kişi birçok cihazla tekrar başvurur.
- Fiziksel ödülde her sahte talep = ürün + kargo + destek masrafı. **Yerel skora dayanarak gerçek hediye dağıtılmamalı.**

## 4. Oyuncu algısı
- "Kazandım dediler, sonra para istediler" yorumu kaçınılmaz; düşük puanlar gelir.
- Skoru artırmasa da "parayla ödül" kapısı "pay to win" gibi görünür.
- Zar + ödeme + ödül aynı akışta kumar çağrışımını güçlendirir.
- Absürt ton için uygun olan, kuru ciddiyetle verilen sahte resmî ödüller ("Çatı Muhtarı" unvanı gibi).

## 5. Daha güvenli seçenekler (hepsi sunucusuz)
1. **En güvenli — ücretsiz eşik ödülü:** Puanı geçen herkese Amca'ya oyun içi kozmetik (şapka, kıyafet, unvan, sonuç ekranında resmî "belge"). Oynanış avantajı yok, devredilemez.
2. **Orta — ayrı ve isteğe bağlı destekçi kozmetiği:** Skordan bağımsız, fiyatı ve içeriği baştan belli, StoreKit ile geri yüklenebilen IAP. Mevcut "Amcaya çay ısmarla" bahşişine küçük teşekkür animasyonu da eklenebilir.
3. **Yapma:** Alışveriş şartıyla, yerel skora bakarak kupa, tişört, indirim kodu, hediye kartı veya nakit vermek.

## Karar önerisi
Fikrin uygulanabilir şekli: **"Puanı geç, Amca'nın şapkasını aç."** Satın alma ile ödül birbirinden ayrılır: ödül ücretsiz ve oyun içi, satın alma isteğe bağlı ve skordan bağımsız. Gerçek hediye istenirse önce sunucu tarafı skor doğrulama, avukat görüşü ve gerekirse MPİ'den yazılı uygun görüş gerekir; bu yapı şu an yok.
