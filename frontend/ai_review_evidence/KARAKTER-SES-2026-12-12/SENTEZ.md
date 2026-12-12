# KARAKTER-SES-2026-12-12 — karaktere özel ses: değerlendirme ve büyütülmüş fikir

Kullanıcı: "her oluşturduğumuz yeni karakterlerinde ses efektleri farklı olsun, oyun ses açısından karaktere uygun hale gelsin; diğer editörlerle değerlendirip daha yaratıcı hale getirin."
Kaynaklar: Claude `claude-ham-1.md` (12 fikir), Kıvılcım `codex-soru-1.md` / `codex-1.log` (değerlendirme + 12 fikir + paketler). İkisi birbirini görmeden yazdı.

## Ortak karar (iki editör aynı yerde)
- Aynı kalır: şarj, tam isabet merdiveni, çoklu bonus, rekor. Oyuncunun beceri geri bildirimi ve zamanlaması karakter değişince bozulmamalı. Tam isabet sesi uzun aramadan sonra kabul edildi.
- Değişir: gaz (her zıplamada duyulan imza şaka), iniş kuyruğu (ortak vuruştan sonra karaktere ait kısa ek; tam isabette kısılır), düşüş/çarpma (en geniş şaka alanı).
- Gaz hâlâ gaz olarak tanınmalı; karakteri ele veren şey gazın yanında duyulan şey.
- Yalnız seçili karakterin paketi yüklenir; karakter değişince eskisi bırakılır.
- Satış: karakter kartında "Dinle" (bir zıplama + bir düşüş). Etkisi hipotez; ölçülür.

## Büyütülmüş fikir: "karakter sesle kendini ele verir"
Her paket 5 klip: 3 gaz boyu, 1 iniş kuyruğu, 1 düşüş dizisi. Her biri tek şaka taşır:
- Mafya Babası: her gazı öksürükle örtmeye çalışır, öksürük hep yarım vuruş geç kalır (iki editör de buldu). Düşüşte cam çatırtısından sonra iki bez sürtüşü; ikincisi çatlağa takılır.
- Süpürgeli Cadı: gaz süpürge çalısından hışırtıyla kaçar. İnişte çalı çatıya bir kez sürtünür. Düşüşte sap cama küt diye saplanır; bütün gürültüden sonra şapka keçe gibi sessizce konar.
- Korsan: iniş iki ayaklı — tahta bacak "tok", bot "küt". Gazı papağan bir kez kusursuz taklit eder (iki editör de buldu); düşüşte papağan aynı pırtı yapıp kaçar.
- Diskodan Çıkamayan Dansçı: gazın ucunda pullu ceketin dikişi cızırdar. Düşüşte cam çatırtısı, kısa sessizlik, dönen top her turda çatlağın aynı yerine sürtünür.
Bundan sonraki her karakter için ses paketi üretim hattına girer: konsept -> pozlar -> ses paketi -> kod.

## Ayrışan ve riskli öneri (kullanıcı kararı)
- Claude: Dansçıda tam isabet serisi 5'i geçince altta hafif bir disko bası girer, seri bozulunca iğne plaktan kayar. Notalar değişmez, altına katman eklenir. Kıvılcım tam isabet alanına dokunulmamasını istedi; en güçlü satış anı olabilir ama beceri sesini kirletme riski var.
- Elenenler: papağanın skoru bağırması (her sayı için ayrı kayıt, ses sanatçısı gerekir), Amca'nın menüde kıskanıp homurdanması (karakter seçimini cezalandırır), mahalle seslerini karaktere göre açmak (mahalle sesleri kapalı, kullanıcı takılma hissetmişti).

## Üretim ve maliyet
- Kullanıcı ucuz sentez sesleri reddetti; kabul gören ses ElevenLabs Sound Effects ile üretildi (ücretli, API anahtarı). Önerilen yol: her klip için 3 aday ElevenLabs, kesme/seviye bizde. 4 karakter x 5 klip x 3 aday = ~60 üretim. Üretim kullanıcının hesabından kredi harcar: onaysız başlanmaz.
- İlk adım olarak tek karakterle (Korsan önerisi: papağan taklidi en kolay anlaşılan şaka) prototip ve kulak testi.
