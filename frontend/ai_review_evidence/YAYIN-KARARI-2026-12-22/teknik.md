# Teknik ve App Review editörü: yayın kararı (2026-12-22)

## 1. Puanlar (1-10)
- Oyun hazır mı (eğlence/cila): **6**. Bunu ben ölçemem. Ses ve müzik eksik, dış testten de geri bildirim az geldi.
- Teknik hazır mı: **7**. StoreKit 2 doğru kurulmuş: imza doğrulanıyor, `finish()` çağrılıyor, geri yükleme var, Ekran Süresi kısıtı (`canMakePayments`) ele alınmış, iade (`revocationDate`) karakteri düşürüp mesaj gösteriyor. Gizlilik dosyası var, izlenme yok, konum izni istenmiyor, şifreleme beyanı (`ITSAppUsesNonExemptEncryption`) false. WeatherKit atıf bağlantısı uygulamada var. Uygulama içinde "Destek ve gizlilik" bağlantısı var. Aşağıdaki inceleme ortamı sorunu yüzünden 7'de bıraktım.
- Mağaza sayfası hazır mı: **2**. 1.0 sayfası boş, build seçilmemiş, satın almalar gönderilmemiş. Yaş derecelendirmesi ve App Privacy formu bilinmiyor.
- Gelir modeli hazır mı: **6**. Model temiz ve 3.1.1'e uyuyor (yalnız görünüş, Non-Consumable, geri yükleme var). Ama satış verisi yok. 199,99 TL kozmetik fiyatın tutup tutmayacağını bilmiyorum.
- Şimdi yayınlamanın getirisi: **4**. Kurulum ve geri bildirim az. İnceleme süreci başlar, ama sayfa hazır olmadan gönderilemez.

## 2. Karar
**KISA SÜRE SONRA GÖNDER (3-5 gün).** Kod tarafında engel yok. Engeller App Store Connect'teki boşluklar ve inceleme ortamındaki tek bir bağlantı sorunu. İkisi de aşağıdaki 5 iş bitince kalkar.

## 3. Göndermeden önce (öncelik sırasıyla)
1. **İnceleme ortamı = "deneme kurulumu" sorunu.** `denemeKurulumu` kontrolü `sandboxReceipt` dosyasına bakıyor (ByzantionGameCenterModule.swift:106). Bilgim şu: Apple'ın inceleyicisi de sandbox makbuzuyla kurar. Bu durumda inceleyicide şunlar görünür:
   - paylaşım kartında **TestFlight davet bağlantısı** (`ShareCard.tsx:12`),
   - menüde hava "deneme" dokunuşu,
   - Open-Meteo yedeği.

   Ret riski: **2.2** (beta/deneme içeriği mağaza sürümünde) ve **2.3.1** (gizli ya da belgelenmemiş özellik). En kolay çözüm: SHARE_LINK her zaman `apps.apple.com` bağlantısı olsun. Deneme dokunuşu TestFlight'ta da kapansın ya da yalnız simülatörde açık kalsın. Yeni build gerekir (49).
2. **5 satın almayı build ile aynı gönderime ekle.** Her birine inceleme ekran görüntüsü ve açıklama koy. App Review notuna yaz: "Menü > Karakter. Yalnız görünüş. Geri yükleme aynı ekranda." Ret riski: **2.1** (inceleyici IAP'yi bulamaz ya da ürünler gönderilmemiştir).
3. **1.0 sayfasını doldur.** Açıklama, anahtar kelime, ekran görüntüleri, destek ve gizlilik politikası adresi (adresler açılmalı), telif satırı, inceleme iletişim bilgisi. iPad ekran görüntüleri de gerekiyor, çünkü proje iPad'i destekliyor (`TARGETED_DEVICE_FAMILY = "1,2"`); bu görüntüler TANITIM-GORSEL-2026-12-15'te var. Açıklama, kapatılan özelliklerden (konuşma balonu, dükkân, martı, mahalle sesleri) söz etmemeli. Ret riski: **2.1 / 2.3 / 2.3.3 / 1.5 / 5.1.1(i)**.
4. **Yaş derecelendirmesi anketi ve App Privacy formu.** Benim görüşüm "Data Not Collected": hesap yok, takip yok, sabit koordinat kullanılıyor, Game Center verisi Apple'da kalıyor. Mafya ve polis sahnesi, tabanca biçimli para gibi öğeler hafif çizgi film şiddeti olarak beyan edilmeli. Çin'i dağıtım dışında bırak. Ret riski: **2.3.6**, **5.1.1/5.1.2** (gizlilik beyanı uyuşmazlığı).
5. **Gerçek bir iPad'de 5 dakikalık deneme.** İnceleyiciler sık sık iPad'de dener. Ben iPad'de cihaz denemesi görmedim; bilmiyorum. Ret riski: **2.1** (çökme/hata) ve **2.4.1**. Yüklemeden sonra Apple'dan ITMS-91053 (Hermes gizlilik dosyası) e-postası gelirse onu da kapat. Gelip gelmeyeceğini bilmiyorum.

Küçük not (ret sebebi değil): Gölge iade edilirse mesaj çıkmıyor; iade mesajı yalnız karakterlerde var (index.tsx:1733).

## 4. En büyük risk
İnceleyici sandbox makbuzuyla "deneme kurulumu" yolunu görür: TestFlight bağlantısını ve deneme dokunuşunu. Buna 2.2/2.3.1 ile ret ya da en azından bir tur gecikme gelebilir. Önlemek için build 49 ile kapatılmalı.
