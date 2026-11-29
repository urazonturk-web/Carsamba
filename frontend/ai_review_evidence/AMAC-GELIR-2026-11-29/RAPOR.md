# Amaç + gelir planı — altı editörün ortak raporu (2026-11-29)

**Kaynaklar:**
- Codex editörleri (web aramalı): Arda.md, Ada.md, Kivilcim.md.
- Claude editörleri: arastirma.md (24 kaynak), oyun.md, oyuncu.md, teknik.md.

**Ortak sonuç:**
- Spring Ninja etkisinin çaresi, puandan ayrı ve ölünce kaybolmayan tek bir para birimi.
- Bu para yalnız ustalıkla kazanılıyor ve yalnız görünüşe harcanıyor.
- Kedi bu düzende ilk kez gerçek bir amaç oluyor: koleksiyon ve yoldaş.
- Altı editörün altısı da rastgele kutuyu, zorunlu reklamı, parayla dirilmeyi ve avantaj satmayı reddetti.

## 1. Para birimi
- **Ad önerileri:** Codex "Pati Pulu" dedi. Claude "Jeton" dedi: ortası delik eski İstanbul vapur jetonu.
- **Önerim: Jeton.** İstanbul'a özgü, nostaljik ve ikinci oyuna taşınabilir bir imza.
- **Nasıl kazanılır:**
  - Kusursuz iniş: +1.
  - Kıl payı kenar inişi: +3. Yalnız güvenli inişte veriliyor; ölüm ödüllendirilmiyor.
  - Tek sıçrayışta geçilen her ek kule: +2.
  - Kedili kuleye iniş: +2.
  - Rekor kulesi: +10.
- **Belirli yerler:** Yaklaşık 6–8 kulede bir, çatı ucunda baştan görünen bir jeton duruyor. Almak isteğe bağlı bir risk; kaçıranı cezalandırmıyor.
- **Neler değişmiyor:** Fizik aynı kalıyor. Ölünce jeton kaybolmuyor. Yeniden başlama anında oluyor.

## 2. Dükkân: Mahalle Bakkalı
- Satılan her şey yalnız görünüş. Fiyatlar açık, rastgele kutu yok.
- Ucuzdan pahalıya ürünler:
  - kasket,
  - atkı,
  - yuvarlak gözlük,
  - Karaköy yağmurluğu,
  - martı desenli çanta,
  - emaye termos,
  - kiremit yelek,
  - Boğaz mavisi takım.
- **Kedi: "evlat edin".**
  - Çatılarda karşılaştığın kediler deftere işleniyor.
  - Aynı kediyle 5 kez karşılaşınca onu jetonla evlat edinebiliyorsun.
  - Evlat edindiğin kedi her koşu başında amcayı bekliyor ve çatılarda ona eşlik ediyor.
  - Tekir, kara, Van ve iskele kedisi gibi her kedinin kendi kişiliği var.
- **Çizim maliyeti:**
  - Şapka ya da aksesuar tek PNG, ucuz.
  - Tam kıyafet amcanın bütün karelerini yeniden çizmek demek (12–25 görsel), pahalı. İlk sürüme girmemeli.

## 3. Gerçek para (önerilen sıra)
1. **Jeton kesesi, yaklaşık 1,99 $, kalıcı.** Kazanılan jetonlar ömür boyu iki katına çıkıyor. Alto ve Crossy Road da benzer kalıcı ürünler kullanıyor. Mevcut StoreKit modülüyle çalışıyor.
2. **Hemen al, ürün başına 0,99 $.** Bir ürünü jeton biriktirmeden almak için.
3. **Kurucu paketi, yaklaşık 4,99 $.** Özel kıyafet, özel kedi ve kurucu rozeti.
4. **Sezon setleri, set başına 1,99 $.** Örneğin Kış İstanbul'u. Sonra gelecek.
5. **Ödüllü reklam, ikinci aşamada.** Oyun sonunda isteğe bağlı "jetonu ikiye katla", günde en fazla 3 kez.
   - AdMob, takip izni (ATT) ve gizlilik etiketi değişikliği gerektiriyor; oyunun "takip yok" durumu bozulur.
   - Ayrı bir karar konusu.
- **Çay ısmarla:** Olduğu gibi kalıyor.
- **Jeton paketi satışı:** Codex "satılabilir" dedi. Claude'un önerisi satmamak: Crossy Road'un yapımcısı jeton satmaktan vazgeçip karakter satmaya geçti. Tüketilen jeton ürününde bugünkü kodda bir kayıp riski de var (`tx.finish()` sırası).

## 4. Asla yapmayacaklarımız
- Parayla ya da reklamla dirilme.
- Ölümden sonra reklam ya da bekletme.
- Puan, zıplama ya da fizik avantajı satmak.
- Sahte geri sayım ve "kaçırma" baskısı.
- Parayla açılan rastgele kutu. Apple 3.1.1 olasılıkların gösterilmesini şart koşuyor; itibar riski de yüksek.

## 5. Denge (tahmin; ölçülerek ayarlanacak)
- **İlk ürün:** Ücretsiz oyuncu yaklaşık 4–10 koşuda, yani ilk gün alıyor.
- **Kataloğun çoğu:** Birkaç hafta düzenli oynamayı istiyor.
- **Ödeyen oyuncu:** Yalnız hızlanıyor. Ücretsiz oyuncu da aynı ürünleri alabiliyor.

## 6. En küçük ilk sürüm
1. Jeton kaynakları: iniş, kıl payı, ek kule, kedili kule, rekor ve kenar jetonu.
2. Mahalle Bakkalı'nda 6 ürün: şapka ve aksesuarlar, yeni çizimler Kıvılcım'dan, her çizim onaylı.
3. Tek kedi için evlat edinme.
4. Gerçek parayla tek ürün: Jeton kesesi. Çay ısmarla kalıyor.
5. Cihazda tutulan basit sayaçlar: koşu başına jeton, ilk alım süresi, dükkân açılışı.

## Onay gerektiren kararlar
- **Puan kuralı:** Jeton yeni bir ödül kuralı olduğu için onay gerekiyor.
- **Kenar jetonu:** Kuleye nesne koymak kule üretimine dokunuyor; ayrı onay gerekiyor.
- **Yeni ürünler ve sürüm:** App Store Connect'te yeni ürün kimlikleri açılacak ve yeni bir TestFlight derlemesi gerekecek; `expo-updates` kurulu değil.
- **Ödüllü reklam:** ATT ve gizlilik etiketi nedeniyle ayrı bir karar.

**Sınırlar:**
- Jeton miktarları, fiyatlar ve süreler tahmin.
- Spring Ninja'nın satış düzenine dair kaynak bulunamadı.
- Crossy Road'daki bazı ayrıntılar hayran vikisinden geliyor.
- Kodda değişiklik yapılmadı.
