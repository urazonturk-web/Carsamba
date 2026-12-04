# Editör incelemesi — 2026-12-03 (build 20, dükkânsız)

Kullanıcı: "diğer editörlere bu oyunu görsel oynanış vb özellikler açısından incelet puanlama yapsınlar".
Yöntem: Simülatörde (iPhone 17) güncel kodla 100 sn'lik otomatik pilot koşusu (33. kule) ve kısa bir koşu kaydedildi; 17 kare + tanıtım metni dört bağımsız editöre verildi. Ses değerlendirilmedi. Otomatik pilot bayrakları yalnız kayıt paketinde açıldı, kaynakta geri alındı (git status temiz).

| Editör | Genel | Karar |
|---|---|---|
| Codex (gpt-6.2-sol, high) | 7/10 | Şu düzeltmelerle sunulabilir |
| Görsel (sanat yönetmeni) | 6,5/10 | Şu düzeltmelerle |
| Oynanış (oyun tasarımcısı) | 6,5/10 | Şu düzeltmelerle |
| Mağaza (App Store editörü) | 6,5/10 | Şu düzeltmelerle sunulabilir |

Ortak bulgular (doğrulandı):
- Menüde "KAPALICARSI ARKA PLAN v1" hata ayıklama etiketi görünüyor (app/index.tsx BUILD_TAG) — 4/4 editör.
- Menü kartı Amca'nın kafasını örtüyor (menu.jpg) — 2 editör.
- Koşuda üstteki "REKOR 18" rekor geçilse de değişmiyor (önceki rekoru gösteriyor) — 2 editör.
- Sis bölümünde skor ve rekor koyu zeminde okunmuyor — 3 editör.
- Kurukafa (gerçek özellik, 2026-11-16) oyuncuya ne olduğu anlatılmadan havada duruyor — 2 editör.
Tekil bulgular: açılış/bitiş portresindeki Amca (kasketsiz) oyundakine benzemiyor; rüzgâr çizgileri bozulma gibi okunuyor; bazı karelerde arka planda açık mavi boşluk; ölüm anında neden düştüğü anlaşılmıyor; kural bildirim metinleri uzun; "Byzantion" adı Amca/İstanbul kimliğiyle uyuşmuyor; yeni oyuncuda koleksiyon sayaçları (simülatörde 12/12 test durumu).
Ekleme önerileri: Codex "gerekmez"; oynanış editörü "bitiş kartında sıradaki kilitli kedi/kartpostal"; görsel editör "portreyi oyundaki Amca'ya eşitle".
Mağaza için önerilen kareler: zıplama + duman + kedi, Üsküdar · Kız Kulesi durağı, menü (etiket silinince).
TESLIM_HAZIR: EDITOR-INCELEME-2026-12-03 — rapor ve kareler frontend/ai_review_evidence/EDITOR-INCELEME-2026-12-03/; düzeltme paketi kullanıcı onayı bekliyor.

## Tur 2 ve 3 — 2026-12-03 (kullanıcı: "puanlamayı en az 8.5 seviyesine çıkaralım")

Yapılanlar (fizik, kule üretimi, kamera, puan kuralı değişmedi):
- Tur 1 düzeltmesi: hata ayıklama etiketi yalnız __DEV__; menü kartı Amca'yı örtmüyor; koşuda "YENİ REKOR!"; sis bölümünde skor açık renk; kısa kural bildirimleri; ilk anda yalnız ipucu; zar/kurukafa tanıtımı; düşüşte "Az bastın!/Fazla bastın!"; rüzgâr çizgileri sadeleşti; arka plan şeridindeki şeffaf sütun boşluğu kapandı; durak bandı koyu zemin; bitiş kartı birimleri; açılış zemini krem.
- Tur 2 düzeltmesi: çizilmeyen emojiler (🌫️ vb.) kaldırıldı; kural bildirimi büyük bant; sis katmanı kuleleri de örtüyor (ışık halkası boyu FENER_MAX 1,8 korundu); yağmur kartların arkasında; menü yazıları büyüdü, hava satırı küçük harf; arka plan çarşı şeridi soluk/uzak. Şarj çubuğu yazıldı ama kullanıcı kararıyla KAPALI (SARJ_CUBUK_ON=false).
- Kullanıcı onaylı (AskUserQuestion, 2026-12-03): 5. kulede ara ödül (kedi defteri boşsa 5. kule kedi; "Mahalle girişi" bandı), günlük durak hedefi (menü satırı + "Günün hedefi tamam!"), yeni Amca rozeti (Kıvılcım, kabul edildi; ios/ AmcaRozet.imageset + assets/images/amca-rozet.png), kurukafa yerine tavla zarı (Kıvılcım, kabul edildi; assets/environment/kurukafa/zar.png).

| Editör | Tur 1 | Tur 2 | Tur 3 |
|---|---|---|---|
| Codex (gpt-6.2-sol, high) | 7 | 7,2 | 7,3 |
| Görsel | 6,5 | 6,5 | 7,5 |
| Oynanış | 6,5 | 6,5 | 6,5 |
| Mağaza | 6,5 | 7 | 6 |

Tur 3'te tekrar eden bulgular: gündüz skor rakamı puslu gökte silik (3 editör); "YENİ REKOR!" sürekli duruyor, bir kez parlamalı (2); bitiş kartındaki YENİ REKOR damgası kart dışına taşıyor (2); açılış rozeti / bitiş kartı yüzü / oyun içi Amca hâlâ üç farklı çizim (2); sis bölümünde sonraki çatı kenarı zor seçiliyor (Codex); zar çok sık ve ilk 5 kuleye çok şey yığılıyor (oynanış); "Kediler" / "Kedi defteri" adlandırma; dar/geniş kule sayacı iki yerde; durak geçişi (15/30) yeterince büyük değil; mağaza görselleri için güneşli hava; İngilizce alt başlık/yerelleştirme ve "Byzantion" adı.
Sınır: editörler yalnız karelere baktı, ses ve gerçek dokunuş yok; otomatik pilot oynadı.
TESLIM_HAZIR: EDITOR-INCELEME-TUR3 — 3 tur sonuç tablosu ve kalan bulgular bu dosyada; 8,5 hedefine ulaşılmadı, 4. tur kapsamı kullanıcı kararı bekliyor.

## Tur 4 — 2026-12-03 (build 21: arkadaş bayrakları + haftalık sıralama)
Yöntem aynı (otomatik pilot kareleri, ses yok). Arkadaş bayrakları ve bitiş kartı satırı simülatörde TEST verisiyle (Ayşe/Ali/Can) gösterildi. Uzun koşu kayıt için kesildi, bu yüzden kısa koşunun bitiş kartı "Rekor 2" diyor (kayıt düzeni, hata değil).

| Editör | Tur 1 | Tur 2 | Tur 3 | Tur 4 |
|---|---|---|---|---|
| Codex (gpt-6.2-sol, high) | 7 | 7,2 | 7,3 | 7,2 |
| Görsel | 6,5 | 6,5 | 7,5 | 7,5 |
| Oynanış | 6,5 | 6,5 | 6,5 | 7,4 |
| Mağaza | 6,5 | 7 | 6 | 7,7 |
| Ortalama | 6,6 | 6,8 | 6,8 | 7,45 |

Karar: 4/4 "şu düzeltmelerle sunulabilir".
Tekrar eden bulgular:
- Arkadaş bayrakları Amca, duman ve kediyle çakışıyor, yazı küçük (4/4).
- Sis bölümü uzun/karanlık, sonraki çatı zor seçiliyor (3/4).
- Bitiş kartı kalabalık; "Fren de var evlat" ipucu anlaşılmıyor (3/4).
- "YENİ REKOR!" her kulede tekrar ediyor, bir kez çıkmalı (2/4).
- Portre ile oyundaki Amca farklı çizim; zar düz vektör (görsel).
Öneriler: arkadaşı geçince oyun içinde "Ayşe'yi geçtin!" anı + devrilen bayrak (oynanış); menüde "Bu hafta 4.'sün · Ali'ye 3 kule" (oynanış); paylaş kartında kartpostal + arkadaşı geçme satırı (mağaza); gün batımı/gece ışığı (görsel).
TESLIM_HAZIR: EDITOR-INCELEME-TUR4 — build 21 puanları ve bulgular RAPOR.md'de; ortalama 7,45, 8,5 hedefi için düzeltme paketi kullanıcı kararı bekliyor.

## Tur 5 — 2026-12-04 (build 23: sis 4 kule + kenar çizgisi, arkadaşı geçme anı, tek rekor, yeni ipucu)
Yöntem aynı (otomatik pilot kareleri, ~6 sn arayla 36. kuleye kadar; kısa koşu bilerek 2. kulede düşer; arkadaş bayrakları TEST verisi). Codex bu turda yok: `codex` komutu bu Mac'te artık kurulu değil. Üç Claude editörü (Opus) puanladı.

| Editör | Tur 1 | Tur 2 | Tur 3 | Tur 4 | Tur 5 |
|---|---|---|---|---|---|
| Codex | 7 | 7,2 | 7,3 | 7,2 | — |
| Görsel | 6,5 | 6,5 | 7,5 | 7,5 | 7,5 |
| Oynanış | 6,5 | 6,5 | 6,5 | 7,4 | 7 |
| Mağaza | 6,5 | 7 | 6 | 7,7 | 7 |
| Ortalama | 6,6 | 6,8 | 6,8 | 7,45 | 7,2 |

Karar: 3/3 "şu düzeltmelerle sunulabilir".
Düzelmiş kabul edilenler: sis (kısa, sarı kenar çizgisi okunuyor), bayrak okunurluğu, "Can'ı geçtin!" bandı, tek YENİ REKOR, bitiş ipucu.
Tekrar eden bulgular:
- Zar sayacı çelişiyor: aynı karede üst şerit "6 zıplama", bant "7 zıplama boyunca", baş üstü "↔ 6" (3/3). Kanıt: tur5-zar-sayac.jpg.
- Geçilen (yarıya inmiş gri) arkadaş bayrağı Amca'nın/kedinin arkasında kalıyor (2/3).
- Portre / bitiş kartı avatarı / oyun içi Amca farklı çizim (görsel).
- "Geniş kuleler" farkı gözle seçilmiyor; 20. kuleden sonra zorluk artmıyor (oynanış; kule üretimi değişikliği kullanıcı onayı ister).
- Durak anı (15 Harem, 30 Üsküdar) karelerde yakalanmadı; mağaza için en güçlü an (mağaza). Kayıt aralığından olabilir, doğrulanmadı.
Öneriler: durakta tam ekran kartpostal + Paylaş (mağaza); tam ortaya iniş serisi (oynanış).
TESLIM_HAZIR: EDITOR-INCELEME-TUR5 — build 23 puanları RAPOR.md'de (ortalama 7,2; Codex yok); düzeltme paketi kullanıcı kararı bekliyor.

## Tur 6 — 2026-12-04 (build 24: tek zar sayacı, geçilen bayrak söner)
Yöntem aynı; uzun koşu ~39. kuleye kadar (paket 6 sn arayla, ayrıca 3 sn aralıklı mozaik: tur6-uzun-mozaik-3sn.jpg). Codex yok (`codex` kurulu değil). Otomatik pilot zara değmedi, zar sayacı karelerde görülmedi.

| Editör | Tur 1 | Tur 2 | Tur 3 | Tur 4 | Tur 5 | Tur 6 |
|---|---|---|---|---|---|---|
| Codex | 7 | 7,2 | 7,3 | 7,2 | — | — |
| Görsel | 6,5 | 6,5 | 7,5 | 7,5 | 7,5 | 7 |
| Oynanış | 6,5 | 6,5 | 6,5 | 7,4 | 7 | 7 |
| Mağaza | 6,5 | 7 | 6 | 7,7 | 7 | 7 |
| Ortalama | 6,6 | 6,8 | 6,8 | 7,45 | 7,2 | 7,0 |

Karar: 3/3 "şu düzeltmelerle sunulabilir".
Bulgular ve doğrulama:
- "Fazla bastın!" / "Az bastın!" düşüş uyarısı gri zeminde okunmuyor (3/3) — GERÇEK (tur6-dusus-uyarisi.jpg).
- Arkadaş bayrağı yeri ile etiketi uyuşmuyor ("Can · 22" bayrağı 20. kulede, "Can'ı geçtin!" 23'te) (2/3) — TEST VERİSİ kaynaklı: ARKADAS_TEST'te Can skor 22 / kule 20, Ali 14 / 13 bilerek farklı girilmiş; gerçekte skor = kule sayısı. Ama Amca yakınken %25'e soluklaşan bayrak hâlâ dizinin arkasında görünüyor (3/3 değindi) — GERÇEK.
- 30. kulede Üsküdar durağı görünmedi (2/3) — KAYIT ARALIĞI: 3 sn mozaikte "Üsküdar · Kız Kulesi" bandı 30. kulede var.
- 39 kuleden sonra bitiş kartında "Rekor 2" (oynanış) — KAYIT: uzun koşu oyun sonuna gelmeden kesildi, rekor yazılmadı.
- Amca'nın üç farklı çizimi (portre, bitiş avatarı, oyun içi) (görsel, tur 5'ten beri).
- 21–39 arası tekdüze (3/3); öneri: durak sonrası arka plan değişimi (görsel + mağaza), ikinci kısa kural bölümü (oynanış). Zorluk/kural değişikliği kullanıcı onayı ister.
TESLIM_HAZIR: EDITOR-INCELEME-TUR6 — build 24 puanları RAPOR.md'de (ortalama 7,0; Codex yok); düzeltme kararı kullanıcıda.
