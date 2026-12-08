# Byzantion — inceleme paketi tur 7 (iPhone, TestFlight build 31)

Tek dokunuşlu mobil oyun. Oyuncu ekrana basılı tutar (şarj), bırakınca bıyıklı "Amca" bir sonraki İstanbul çatısına zıplar. Kaçırırsa düşer, koşu biter. Skor = aşılan kule sayısı.

Oyunda olanlar:
- Açılış ekranı, kartpostal biçimli ana menü: Oyna, Canlı yarış (Game Center, iki kişi), Sıralama (haftalık ve tüm zamanlar), Kartpostal koleksiyonu (12), Kediler koleksiyonu (12), "Amcaya çay ısmarla" (bağış).
- Gerçek İstanbul hava durumu menüde ve oyunda (yağmur, kar, rüzgâr). Mevsime göre kıyafet (bere, atkı) ve cepheler. Arka plan Kapalıçarşı kubbeleri ve Boğaz; kar, kış, sonbahar ve yağmur sürümleri var.
- Her 15 kulede bir "durak" (15 Harem, 30 Üsküdar · Kız Kulesi); durak geçince kartpostal açılır.
- Kural değiştiren bölümler: "Dar kuleler", "Sis bastı" (17–20. kuleler; karanlık, basılı tutunca Amca'nın yüzünden ışık yayılır, sıradaki çatının kenarında sarı çizgi).
- Çatılarda kedi (Amca'yı izler, bir kez düşüşte kurtarır), karga, pencerelerde teyzeler; zıplarken yeşil duman izi; tavla zarı (birkaç zıplama boyunca mesafe göstergesi).
- Tam ortaya inişte yükselen iki notalı "tam isabet" sesi ve kuru tahta tık (karelerde duyulmaz).
- Düşünce Amca terliğini ekrana fırlatır: terlik büyüyerek gelir, camı çatlatır, kayıp düşer; çatlak bitiş kartının arkasında kalır.
- Bitiş kartı: skor, rekora kalan, sonraki durağa kalan kule ve ilerleme çubuğu, lakap ("Kadıköy'de paspasta kalan"), Bir daha, Paylaş, Sıralama, Ana menü.
- Arkadaş bayrakları (Game Center arkadaşlarının rekor kulesinde ad + sayı) — bu kayıtta gerçek arkadaş yok, görünmeyebilir.

Son turdan (tur 6, build 24) bu yana değişenler: terlik + kırık cam düşüş anı, tam isabet sesi, Kapalıçarşı mevsim sürümleri, sis ve düşüş anında akıcılık düzeltmeleri.

Kareler: menu.jpg, oyun-XX.jpg (uzun bir koşudan ~6 sn arayla, otomatik pilot oynuyor), dusus-*.jpg (terlik ve kırık cam), bitis-karti.jpg. Otomatik pilot yalnız kayıt içindir. Uzun koşuda (oyun-01..41, ~44. kuleye kadar, oyun bitmeden kesildi) hiç ıskalamaz; düşüş ve bitiş kartı kareleri ayrı kısa bir koşudan (2. kulede bilerek düşüş). Kaydın 6 sn aralığı yüzünden 30. kuledeki Üsküdar bandı karelere düşmemiş olabilir. Simülatörde koleksiyon sayaçları test verisi nedeniyle 12/12 görünür. Ses değerlendirilemez.
