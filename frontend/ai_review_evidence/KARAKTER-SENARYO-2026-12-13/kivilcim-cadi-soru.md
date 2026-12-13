# Tur 2 brifi — Cadı ve Dansçı için yeni zıplama senaryosu (2026-12-13)

Byzantion bir iPhone oyunu. Absürt bir amca İstanbul çatılarında zıplıyor: ekrana basılı tutup bırakınca zıplıyor. Ek karakterler 79,99 TL'ye kalıcı olarak satılıyor. Karakter ekranda yaklaşık 70 px.

## Her senaryonun 4 parçası
1. Şarj ölçüsü: kısa, orta ve uzun basış sessiz oynayan için de görüntüde ayırt edilmeli.
2. Aşırı basış cezası: görünür, akılda kalan, 2–6 sözcüklük ekran yazısıyla.
3. Uçuşta eşlik eden şey.
4. Düşüş anı.

## Kabul edilen örnek: Korsan
- Şarj: omzundaki papağan bağırır, basış uzadıkça bağırış uzar.
- Aşırı basış: papağanın sesi kısılır.
- Uçuş: papağan omzundan kalkıp yanında uçar, inişte omza konar.
- Düşüş: papağan uçup gider.

## Kullanıcının bu turdaki retleri ve dersleri
- **Cadı "Ocakta kazan" reddedildi.** Sözü: "kazanın durduğu yer çok saçma olmuş". Ders: eşya karakterden kopuk durmamalı; kazan yerde ve uçuşta önündeydi. Şaka karakterin üstünde ya da elinde, bedene bağlı olmalı.
- **Dansçı "Ceket istifa etti" reddedildi.** Kullanıcının itirazları:
  - fikir komik değil,
  - başın üstündeki renkli benekler kötü,
  - diskoyla bağı yok.
  Karakterin adı "Diskodan Çıkamayan Dansçı"; şaka diskodan çıkamamasına bağlanmalı.
- **Cadı için kullanıcının seçimi:** şakanın kaynağı süpürgenin kendisi.
- **Mafya "Kutunun sözü"** "çok alakasız" diye reddedildi.

## Kesin kısıtlar
- Gaz ya da osuruk taklidi yok. Arkadan duman ya da buhar da yok, gaz gibi okunuyor.
- Fizik değişmez, avantaj yok. Ölçü kuleye doğru uzamaz. Ceza ekranı beyazlatmaz, kuleleri örtmez, düşüş sanılmaz.
- Başın üstünde ya da karakterden kopuk duran ölçü göstergesi yok.
- Din ve Arapça ünlem yok, marka yok. Film ve oyun adı ya da karakteri kullanılmaz.
- Teyze, kapıcı, muhtar, martı, vapur yok.
- Ton absürt, yetişkin işi; çocuk oyunu değil, tatlı değil. Ciddi yüzle sonuna kadar uygulanan saçma bir önerme olmalı.
- Ekran yazısı 2–6 sözcük, düz sokak ağzı, benzetme yok.

## Daha önce görülmüş adaylar
Bunları tekrar etme; yalnız üstüne çıkabilirsin.
- **Cadı:**
  - Çırak cadı: süpürge cadının sırtına biner.
  - Faraş: süpürge cadıyı faraşa süpürür.
  - Benzinli süpürge: elendi, gaz gibi okunuyor.
  - Lanet iade: cadı kurbağaya döner.
  - Bel tutulması, bulut ütüsü, siğil.
- **Dansçı:**
  - Platform orkestrası, müzik durmuyor, disko topu partner, açık hesap.
  - Işıklar yandı: kapanış floresanı.
  - Spagat: pantolon düğmesi.
  - Kadife ip: kulüp ipi bileğe bağlı.
- **Mevcut Dansçı düşüşü:** dönen disko topu, ışıklar ve süzülen gözlük.

---

# Süpürgeli Cadı — "Dönen çalı" (kullanıcının fikri, 2026-12-13)

## Kullanıcının sözü
"basılı tuttuğumuzda süpürgenin çalı kısmı kendi etrafında dönmeye başlasın çok basınca ise ateş yanarak zıplamaya başlasın bu fikri geliştirin"

Kurallar `TUR2-BRIF.md` dosyasında. Özellikle:
- Şaka süpürgeden çıkmalı.
- Eşya karakterden kopuk durmamalı. "Ocakta kazan" bu yüzden reddedildi.

## Geliştirilmiş hâli
**Şaka:** Süpürge pervaneyle uçuyor. Basılı tuttukça çalı dönüyor, fazla zorlarsan sürtünmeden tutuşuyor.

1. **Şarj:** Çalı, sapın ucunda pervane gibi döner.
   - Kısa basış: yavaş döner, çöpler tek tek görünür.
   - Orta basış: bulanık bir daire olur.
   - Uzun basış: çok hızlı döner, çalının uçları turuncu kızarır.
   - Ses: vızıltı, basış uzadıkça tizleşir.
2. **Aşırı basış:** Çalı alev alır, cadı yanan süpürgeyle zıplar.
   - Alev çalının üstünde kalır ve yukarı yanar; arkada iz bırakmaz.
   - Cadı dizlerini karnına çeker.
   - Ekran yazısı: "Yaktın süpürgeyi!"
   - İnişte alev söner. Çalı kara ve yarı yarıya kısalmış hâlde bir sonraki zıplayışa kadar öyle kalır.
3. **Uçuş:** Çalı dönmeye devam eder, inişe doğru yavaşlar, kuleye konunca durur.
4. **Düşüş:** Çalı son bir hızla döner, saptan kopup pervane gibi uçup gider. Cadı elinde çıplak sapla düşer.

## Çizim (tek Kıvılcım çağrısı)
- Ayrı sap ve ayrı çalı.
- Alevli çalı.
- Yanmış, kısalmış kara çalı.
- Dizlerini karnına çekmiş cadı pozu.

Dönme, bulanıklık ve kızarma kodla yapılır.

## Bilinen riskler
- Dönme ekseni.
- Alev kuleleri örtmemeli.
- Alev arkaya giderse gaz ya da egzoz gibi okunur.

## İstenen (Kıvılcım)
Yalnız metin; görsel üretme, dosya değiştirme. 1) 1–10 puan; gerekçe 3 başlıkta: oynanış (ölçü sessiz okunuyor mu, ceza zıplamayı bozuyor mu), görsel (70 px), mizah/satış (komik mi, 79,99 TL). 2) En fazla 3 somut güçlendirme (kullanıcının çekirdeği korunacak: dönen çalı + aşırı basışta yanarak zıplama). 3) "Yaktın süpürgeyi!" için 2 alternatif. Kısa, düz Türkçe.
