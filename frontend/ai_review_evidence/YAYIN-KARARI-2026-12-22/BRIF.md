# Yayın kararı — editör brifi (2026-12-22)

Soru (kullanıcı): "Tüm editörlerin fikrini al, puanlasınlar; yayınlayıp yayınlamama kararı alalım."
Yani: Byzantion'u şimdi App Store'a incelemeye gönderelim mi, yoksa bekleyelim mi?

## Oyun
- Byzantion: Türkçe, ücretsiz, reklamsız tek dokunuş iPhone oyunu. Basılı tut, bırak, zıpla; bıyıklı eşofmanlı "Amca" İstanbul çatıları arasında zıplar. Düşünce oyun biter.
- İçerik: rastgele parkur, semt durakları (12 kartpostal), kediler koleksiyonu (12), gerçek İstanbul havası (Apple WeatherKit; kar, yağmur, sis, rüzgâr) ve dört mevsim görünüşü, günün hedefi, özel günler.
- Game Center: rekor ve haftalık sıralama, arkadaşa meydan okuma, 2 dakikalık canlı yarış (GKMatch).
- Paylaşım kartpostalı (skor + semt görseli, iOS paylaşım sayfası).
- Satın almalar (tek seferlik, Non-Consumable; hepsi yalnız görünüş):
  - 4 karakter, her biri 199,99 TL: Mafya Babası, Süpürgeli Cadı, Korsan, Diskodan Çıkamayan Dansçı. Her birinin kendi düşüş sahnesi var.
  - Gölge İşi Bıraktı, 39,99 TL: Amca düşünce gölgesi karşı çatıya iner, valizini alıp gider.
  - Satın alımları geri yükle var. Ekran Süresi kısıtında mağaza gizlenir.
- Abonelik, reklam, şans kutusu, parayla dirilme yok. Hesap yok, takip yok.

## Teknik durum
- TestFlight build 48 (bugün). İç grup Ekip + dış grup Arkadaşlar (9 davetli). Kurulum sayısı düşük (ASC'de birkaç kurulum görünüyor), dış test geri bildirimi az.
- Bugün düzeltilenler: aynı build mağazada TestFlight'tan ayrılıyor (paylaşım bağlantısı App Store'a gider, canlı yarış mağaza oyuncularıyla eşleşir, ücretsiz Open-Meteo hava yedeği mağazada kapalı, deneme dokunuşları kapalı).
- 2026-12-11 App Store ön kontrolü (ai_review_evidence/APPSTORE-ON-KONTROL-2026-12-11/PREFLIGHT_REPORT.md): 1 ret riski (SDWebImage gizlilik dosyası) düzeltildi, build 48'de dosya var. Kalan uyarılar: iade sonrası mesaj yok, uygulama içinde geliştiriciye iletişim yolu (o tarihte yoktu; menüde şimdi "Destek ve gizlilik" var), Hermes gizlilik dosyası uyarısı.
- Gerçek telefonda bugün denenenler: satın alma (sandbox), geri yükleme, Cadı ve Gölge sahneleri. Çökme raporu görülmedi.

## App Store Connect'te eksik olanlar (bugün bakıldı)
- 1.0 sürüm sayfası boş: açıklama, anahtar kelimeler, tanıtım metni, ekran görüntüleri/önizleme, destek adresi, telif satırı yok; build seçilmemiş; App Review notu yok.
- 5 satın alma "Prepare for Submission" (ilk Non-Consumable ürünler sürümle birlikte gönderilmeli).
- Yaş derecelendirmesi, App Privacy formu, fiyat/ülke: bu turda kontrol edilmedi.
- Çin için iki uyarı (Security Assessment, AIGC beyanı): Çin hariç tutulursa gerekmez.

## Bilinen açık konular
- Kullanıcı çok sayıda özelliği denedi ve kapattı (konuşma balonları, mahalle sesleri, dükkân, martı bölümü vb.); kod depoda kapalı duruyor.
- Ses: bazı sesler reddedilip kapatıldı; müzik/ses düzeyi tam değil.
- Sonraki planlanan içerik: yeni ucuz düşüş sahneleri (39,99 TL), takvim düşüşleri.
- Proje kuralı: "yayın beklesin" (2026-12-15'te test sürsün diye konuldu); şimdi kaldırılıp kaldırılmayacağı soruluyor.

## Senden istenen
Türkçe, kısa yaz. Şu biçimde:
1. Puanlar (1-10): Oyun hazır mı (eğlence/cila) · Teknik hazır mı · Mağaza sayfası hazır mı · Gelir modeli hazır mı · Şimdi yayınlamanın getirisi.
2. Kararın: ŞİMDİ GÖNDER / KISA SÜRE SONRA GÖNDER (kaç gün, hangi işlerden sonra) / BEKLE. Tek cümle gerekçe.
3. Göndermeden önce mutlaka yapılması gereken en fazla 5 iş (öncelik sırasıyla).
4. En büyük risk (tek cümle).
Bilmediğin şeyi "bilmiyorum" diye yaz; tahmini gerçek gibi sunma.
