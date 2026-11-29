# Yaratıcı brif v3 "Kedi oyunu değiştirir" — editör cevapları (2026-11-29)

Brif: `brief.md`. Kullanıcının beğendiği örnek "Aynı çatıya ikiniz sığmazsınız" idi. İstek: kedinin oyuna etkisi olsun.
Cevap verenler: Claude (oyun.md, oyuncu.md, teknik.md) ve Codex (Arda.md, Ada.md, Kivilcim.md). Her editör en iyi iki fikrini açtı; toplam 12 fikir.
Arda yine Codex simülatöründe oynadı. Oynadığı sürümde zıplama kararını değiştiren bir kedi kuralı görmediğini yazdı.

## Kedi etkisi testi
Ölçüt üç soru: kedi silinirse zıplama kararı değişir mi, etki bazen iyi bazen kötü mü, her koşuda sık mı?
Editörlerin hepsi kendi fikirlerine üçünde de evet dedi. Bizim ek ölçütümüz: kedi bir KARAKTER gibi mi davranıyor, yoksa görünmez bir zar mı atılıyor?

| Fikir | Editör | Kedi ne yapıyor | Karakter mi, zar mı |
|---|---|---|---|
| Durağı önce kapan | OYUN | Rakip: kendi koşusunu yapıp durağa önce inmeye çalışıyor | Karakter |
| Omuzdaki yolcu | OYUN | Omza biniyor; omuzdayken puan ×2, uçuş %15 kısa; inerken itip menzili uzatıyor | Karakter |
| Bekle mi, git mi? | OYUNCU | Kulene yürüyor; beklersen sürtünür (+3) ya da pati atıp seni kenara iter | Karakter |
| Uyuyan kediyi uyandırma | OYUNCU | Sessiz iniş ödül; gürültülü inişte kedi uyanıp önündeki kuleyi kapatır | Karakter |
| Tente kedinin elinde | TEKNİK | Bastığın an kedi tenteyi açar (kule uzar) ya da toplar (kısalır) | Yarı |
| Kedinin bildiği çatılar | TEKNİK | Puan ancak arkandan gelen kedi kulene varınca kesinleşiyor | Karakter |
| Güven hafızası | Ada | "Aynı çatı" kuralı ve son 3 inişe göre yer açma/itme eğilimi | Karakter |
| Yakınlık hafızası | Ada | Yakın durduysan peşine takılır, uzak durduysan kendi yoluna gider | Karakter |
| Kalkış kuralı | Arda | Kedinin sıçrayışı sonraki zıplamanı ±%8 değiştirir | Zar |
| Çatı kenarı kuralı | Arda | Kuyruğu iniş çatısının bir kenarını kapatır | Yarı |
| Kuyruk rüzgârı | Kıvılcım | Sonraki çatının iniş alanını %25 büyütür ya da küçültür | Zar |
| Pati izi | Kıvılcım | Çatıya iyi ya da kaygan tutuş bırakır | Zar |

## Denetim
- Hiçbiri kurtarıcı, rehber, mama ya da süs değil.
- Ekranda din motifi, Arapça ünlem, film ya da çizgi roman adı yok.
- Codex fikirlerinin çoğu (kalkış ±%8, kuyruk rüzgârı, pati izi) fiziğe görünmez bir değiştirici ekliyor. Bunlar oyuncuya kedinin değil zarın etkisi gibi gelebilir. Arda ve Kıvılcım bu adalet riskini kendileri de yazdı.
- Akrabalıklar:
  - "Bekle mi, git mi?" ve Ada'nın "Güven hafızası", beğenilen "aynı çatı" fikrine yakın. Fark: itme, oyuncunun bekleme kararında ya da ilişki hafızasında oluyor.
  - "Durağı önce kapan", yasak "vapura yetiş" fikrine yakın. Fark: rakip saat değil, kedi.
  - "Omuzdaki yolcu", Claude'un önceki "Tekir omzunda" örneğine yakın, ama omuzda kalmak tercih ediliyor.
- Fizik notu: "Omuzdaki yolcu", "Tente" ve Codex'in değiştiricileri iniş ya da menzil kuralına dokunuyor; uygulama ayrı onay ister. "Durağı önce kapan", "Bekle mi, git mi?" ve "Kedinin bildiği çatılar" zıplama fiziğine dokunmuyor; puan ve iniş-sonrası kuralı değiştiriyor.

## Öneri
Kedinin karakter gibi davrandığı üç fikir, kullanıcının beğendiği örneğe en yakın olanlar:
1. **Durağı önce kapan:** Tekir rakip. Her durak bir yarış; arada yalanıp duruyor. Sayaçlı "Harem'e 3 kule kaldı" anını güçlendiriyor.
2. **Omuzdaki yolcu:** Kedi ortak ve yük. İki kat puan karşılığında kısa uçuş, inerken beklenmedik itiş.
3. **Bekle mi, git mi?:** Her 3-5 inişte küçük bir karar: kediyi bekleyip sürtünmesini mi alırsın, patisini mi yersin?

"Aynı çatıya ikiniz sığmazsınız" bunların tabanı olarak kalabilir. Ada'nın güven hafızası ise ilişki katmanı olarak üstüne eklenebilir.

Bir saatlik deneme için tek fikir seçilmeli. Mevcut Tuttum v2 kurtarışı her durumda kapatılacak. Yeni pozlar (yürüme, sürtünme, pati, omuzda oturma) gerekirse Kıvılcım çizim çağrısı ayrı onayla yapılacak.
