# Teknik editör: hangi kedi kullanımı ucuz, hangisi pahalı?

Bakış: Expo 58 + React Native 0.88 + Reanimated 4.7 ile bugünkü kod (app/index.tsx yaklaşık 6800 satır, src/game/). Kod okundu, hiçbir şey değiştirilmedi. Tasarım kaynakları için bkz. arastirma.md.

## 1. Teşhis (teknik açıdan "bir daha" koşulları)

1. **Yeniden başlama gecikmesi sıfıra yakın olmalı.** Crossy Road analizinde ölümden yeni koşuya bir iki dokunuş var; bizde her ek setTimeout ya da React state güncellemesi bu boşluğu büyütür. Koşu sıfırlamasında kedi yerleşimi şu an 400 ms setTimeout ile yapılıyor; görünmez olduğu sürece sorun değil.
2. **Kare düşmesi ölümü "haksız" yapar.** Juul'un dediği gibi oyuncu suçu üstlenmeli; basılı tutma sırasında bir takılma olursa suç cihaza gider. Kedi animasyonları bu yüzden UI iş parçacığında (shared value) kalmalı, JS tarafına (setState, tost) her karede uğramamalı.
3. **Kıl payı iniş zaten ölçülüyor.** onLanding bir iniş oranı (ratio) alıyor ve kenarda durma için `kenar` shared value'su var. Kıl payını görünür yapmak yeni fizik gerektirmez.
4. **Rekor zaten dünyada bir noktaya bağlı.** recordFlagId shared value'su rekor kulesini tutuyor (serbest ve günün haritası modunda). Oraya bir kedi koymak bayrağın yanına bir görsel eklemek kadar.
5. **Kalıcı koleksiyon altyapısı var.** Kedi defteri AsyncStorage'da `carsamba.kediler.v1` anahtarıyla tutuluyor ve kediAdi() ile isimleniyor. Defterin büyümesi, tanışma tarihi ya da karşılaşma sayısı eklemek sadece veri biçimi değişikliği.
6. **Yokken olan şey için iki yol var.** Açılışta tarih farkına bakmak (daily.ts'deki todayKey gibi) sadece JS; bildirim göndermek ise expo-notifications ister ve bu paket kurulu değil. Yeni yerel modül, yeni bir native derleme ve TestFlight turu demek.
7. **Görsel varlık en pahalı kalem.** Kodda uyuyan, gerinen ve gri kedi PNG'leri var; yeni poz (irkilme, bakma, hediye ile oturma) yeni çizim ister. Mevcut kareyi Reanimated ile ölçekleme, döndürme ve kaydırma neredeyse bedava.
8. **Hava durumuna bağlı kedi zaten kısmen var.** Kışta titreyen kedi (kediUsur, kediTitre) ve yağmurda çatı öğelerini gizleme kodu mevcut. Havaya göre kedinin yerini değiştirmek mevcut dallara eklenir.

## 2. Kedi ile eşleme (maliyet sırasıyla)

1. **Rekor kulesinde oturan kedi — ucuz.** recordFlagId kulesine mevcut uyuyan kedi görselini koymak bir kutu hesabı (kediBox) ve bir görünürlük koşulu. Yeni fizik, yeni varlık yok.
2. **Kenarda irkilen kedi — ucuz.** ratio ya da `kenar` eşiği geçince kedi shared value'su ile 150 ms zıplatılır ve mevcut expo-haptics ile hafif titreşim verilir. Tamamen UI iş parçacığında kalabilir.
3. **Düşünce aşağı bakan kedi — ucuz/orta.** Mevcut görseli aynalamak ya da eğmek ucuz; gerçek bir "aşağı bakış" pozu yeni çizim ister. Yeniden başlamayı beklememeli, dokunuşla hemen kesilmeli.
4. **Defterde tarih ve karşılaşma sayısı — ucuz.** Virgülle ayrılmış listeyi JSON'a çevirmek ve eski biçimi okumaya devam etmek yeterli. Oyun sonu kartına tek satır eklemek bir Text.
5. **Açılışta "kedi uğramış" hediyesi — orta.** Son açılış tarihini saklayıp fark varsa başlangıç kulesine kedi ve küçük bir eşya koymak sadece JS. Hediye eşyaları için yeni küçük görseller gerekir.
6. **Kedi zinciri ve kısa ikram — orta/pahalı.** Ardışık kedili iniş sayacı ucuz; ama havada iki saniye duran ve yakalanması gereken bir ikram yeni çarpışma kontrolü ve test ister. Kurukafa (skullTouches) benzeri mevcut bir dokunma testi yeniden kullanılabilir.
7. **Uzakta nadir kedi — orta.** procedural-course ve SAKIN_TOHUM ile belli kule numarasından sonra farklı görsel seçmek kolay; maliyet yeni kedi çizimlerinde.
8. **Bildirimle "kedin bekliyor" — pahalı.** expo-notifications kurulumu, izin ekranı, native derleme ve App Store inceleme yükü getirir. Ayrıca kullanıcıyı rahatsız etme riski taşır.

## 3. Öldürenler (teknik)

- **JS iş parçacığında kedi:** Her inişte setState, tost ya da konuşma balonu basılı tutma sırasında takılma yaratabilir; ölüm cihazın suçu olur.
- **Fiziğe dokunan kedi:** Kurtarma, itme ya da kuleyi değiştirme jump.ts ve landing.ts'i bozar; rehber.ts'nin "kedi yalnız var olan kuleleri seçer" ilkesi korunmalı.
- **Yeniden başlamayı bekleten kedi:** Ölüm sonrası kedi animasyonu bitmeden dokunuş kabul edilmezse döngü uzar.
- **index.tsx'e her şeyi eklemek:** Dosya zaten büyük; kedi mantığı mahalle.ts ya da rehber.ts gibi ayrı dosyada kalmalı, yoksa her değişiklik başka bir şeyi bozar.
- **Defter biçimini kırmak:** Eski virgüllü kaydı okumayan yeni biçim, oyuncunun topladığı kedileri siler; bu tekrar oynama isteğinin tam tersi.
- **Ekranda çok sayıda canlı kedi:** Her kulede animasyonlu kedi, eski iPhone'larda kare düşürür; kedi sayısı sınırlı tutulmalı.

## 4. Seçim

1. **Rekor kulesinde oturan kedi:** recordFlagId ve mevcut görselle neredeyse bedava. Anında tekrar ile görünür hedefi birleştirir, fiziğe dokunmaz.
2. **Kenarda irkilen kedi:** ratio ve `kenar` zaten var, expo-haptics kurulu. Kıl payının heyecanını UI iş parçacığında, ritmi bozmadan verir.
3. **Defter + açılışta kedi uğramış:** AsyncStorage altyapısı hazır, bildirim gerektirmez. Native derleme gerekmeden yarın dönme nedeni kurar; tek maliyet birkaç küçük hediye görseli.
