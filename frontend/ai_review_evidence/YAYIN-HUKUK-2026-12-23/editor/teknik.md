# Teknik / App Review editörü — 2026-12-23

Yöntem: kod okuma, `npx tsc --noEmit` (temiz, çıkış 0), build 50 arşivinin içi, mağaza metni ve görselleri. Oyunu çalıştırmadım; hatalar koddan çıkarıldı, telefonda yeniden üretilmedi.

## 1) Puanlar
- **Oyun (eğlence/cila): 7/10** — Çizim dili, karakter şakaları ve düşüş sahneleri güçlü. Oynamadığım için eğlence puanı görüntü ve koda dayanıyor.
- **Teknik: 6/10** — Satın alma ve canlı yarış yolları özenli. Ama Game Center girişsizken ölü düğme, mağaza paketinde açık kalmış test dokunuşu ve yarış sonunda takılabilen Cadı sahnesi var.
- **Mağaza sayfası: 7/10** — Metin dürüst, "Ayrı satılır" notları yerinde. İngilizce sayfalarda Türkçe başlıklı görsel var, 01/03'te gaz bulutu çizilmemiş.
- **Gelir modeli: 5/10** — Temiz ve inceleme açısından düşük riskli. Tek seferlik 5 kozmetikle gelir tavanı düşük; dönüşüm verisi yok, satışı bilmiyorum.
- **Planlanan tarihte çıkmanın getirisi: 5/10** — Erken geri bildirim getirir. Tatilde inceleme uzayabilir; 2026 için Apple duyurusu bulamadım.

## 2) Karar
**28-30 ARALIKTA GÖNDER** — ama build 50'yi değil: aşağıdaki ilk üç hata düzeltilmiş ve gerçek telefonda denenmiş build 51'i; 51 yetişmezse ertele.

## 3) Göndermeden önce 5 iş
1. **Game Center girişsizken "Sıralama" düğmesini düzelt.** Zaman aşımı ve "Game Center'a giriş yap" yazısı ekle; canlı yarışta aynısı zaten var (app/index.tsx:3564-3570).
2. **`OZEL_GUN_TEST_TAP`'i kapat** (src/game/ozelGun.ts:10).
3. **Yarış bitince Cadı küresini temizle** (`endRace` ve `endCanli` içinde `setCadiSupurge(null)`).
4. **Build 51'i gerçek iPhone'da dene:** Game Center kapalı, uçak modu, satın alma, geri yükleme, iade, Cadı ile yarış; mümkünse iPad.
5. **App Store Connect'i tamamla:** 5 satın alma ve 2 sıralama tablosu sürüme eklensin, inceleme iletişimi, DSA beyanı, destek sayfası.

## 4) En büyük risk
İnceleyicinin Game Center'a girmemiş cihazda "Sıralama"ya basıp hiçbir tepki görmemesi (2.1, çalışmayan özellik). İkinci risk: satın almaların sürüme eklenmeden gönderilmesi.

## Bulunan hatalar
**A. Sıralama düğmesi ölü kalıyor — yüksek.** app/index.tsx:2319-2326, ByzantionGameCenterModule.swift:718-734
- Senaryo: Game Center kapalı → oyun açılır → giriş penceresi kapatılır → Menü > Sıralama.
- Neden: açılıştaki `authenticate` işleyiciyi kurar. İkinci çağrı `pendingAuth`'a eklenip `handlerInstalled` yüzünden döner; Apple işleyiciyi yeniden çağırmadıkça söz çözülmez. Ne pencere ne yazı çıkar.
- Aynı hata: yarış sonunda arkadaşa gönderme "Arkadaşların yükleniyor…"da kalır (3838-3844).
- Yan etki: oyuncu sonra Ayarlar'dan girerse sıralama kendiliğinden açılabilir (doğrulanmadı).

**B. Gizli test dokunuşu mağaza paketinde — orta, düzeltmesi tek satır.** src/game/ozelGun.ts:9-10, app/index.tsx:6948
- Senaryo: menüde BYZANTION yazısına dokun → özel günler sırayla gelir, "(önizleme)" yazar.
- Koddaki not "App Store öncesi kapanacak" diyor. Hava denemesi simülatörle sınırlanmış (6983), bu sınırlanmamış. Build 50 bu kaynaktan derlendi.

**C. Cadı küresi yarış sonucunu örtebilir — orta, build 50 ile geldi.** app/index.tsx:6730, CadiKure.tsx:46, endRace 3350, endCanli 3388
- Senaryo: Cadı ile 2 dakikalık ya da canlı yarış; süpürge fırladıktan sonra, yeniden doğmadan süre biter ya da rakip kazanır.
- Neden: küre yalnız `gameOver` ile söner ya da `restart` ile silinir. Yarışta `gameOver` olmaz, bitiş yeniden doğuşu iptal eder. zIndex 97'deki küre sonuç kartının üstünde kalır. Dokunuş geçer ama düğmeler görünmez.
- Mafya sahnesinde bu yok; `gameOver` şartına bağlı.

**D. İade — düşük.**
- Gölge iade edilince bildirim çıkmaz; arama yalnız `KARAKTERLER` içinde (app/index.tsx:1734).
- Karakter seçili değilken de "Amca'ya dönüldü" yazar.
- Dinleyici modül açılırken başlar (swift:407-409); JS abone olmadan gelen iade olayı kaybolabilir. Yerel sahiplik yalnız büyüdüğü için ürün açık kalır. Oyuncuya zararı yok; doğrulanmadı.

**E. Çok oyunculu kısıt — düşük/orta.** `multiplayerRestricted` yalnız canlı yarışta denetleniyor (3571, 7181). Arkadaşa meydan okuma (swift:562) bakmıyor. Apple'ın kendisinin engelleyip engellemediğini bilmiyorum.

## Sağlam bulduklarım
- **Satın alma:** iptal, bekleyen onay, hata, fiyat gelmemesi, Ekran Süresi kısıtı ele alınmış. Geri yükleme hatası sahipliği silmiyor.
- **Canlı yarış:** 30 sn arama sınırı, kopma, arka plan ve kısıt yolları var.
- **Çevrimdışı:** hava gelmezse oyun sürüyor.
- **Mafya/Cadı normal oyunda:** kart 2,9 / 2,7 sn'de açılıyor, sahne sönüyor; depodaki simülatör kareleri bunu gösteriyor.
- **Build 50:** 1.0.0 (50), iOS 16.4+, WeatherKit ve Game Center yetkileri, gizlilik dosyası ve yeni sahne görselleri içeride; arşiv kaydı Apple'a yüklemeyi hatasız gösteriyor.

## İnceleme notu
Okuduğum yollarla uyumlu: ürünler, geri yükleme, 25. kule, 30 sn, "Rakip bulunamadı", kaba mizah. Eksik: arkadaşa gönderilen 2 dakikalık meydan okuma ile kod girme anlatılmıyor; iki cümle eklenmeli.

## Bakmadıklarım
App Store Connect'in canlı hâli, gerçek satın alma, iPad ve telefon performansı, çökme kayıtları.
