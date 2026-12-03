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
