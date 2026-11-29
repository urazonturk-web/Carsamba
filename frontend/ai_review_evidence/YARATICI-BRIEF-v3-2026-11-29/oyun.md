# OYUN editörü — Kedi rakip ya da ortak: kuralı en çok değiştiren

## 1. On fikir (T1 karar değişir mi · T2 iyi/kötü kestirilemez mi · T3 koşuda çok kez mi · ucuz 1-3)

| # | Fikir | T1 | T2 | T3 | Ucuz |
|---|---|---|---|---|---|
| 1 | Kazanç kuralı: **Durağı önce kapan** — kedi kendi koşusunu yapar; durağa önce varan durağın puanını alır. | E | E | E | 2 |
| 2 | Menzil kuralı: **Omuzdaki yolcu** — kedi omzuna binince zıplaman kısalır, inerken seni iter. | E | E | E | 2 |
| 3 | Bekleme kuralı: kedinin kalktığı kule gevşer, beklersen kayarsın. | E | H | E | 2 |
| 4 | Çarpışma kuralı: havada kesişirseniz ikiniz geri sekersiniz. | E | E | H | 3 |
| 5 | Hedef kuralı: kedinin gözüne kestirdiği kuleye önce inersen seni kaydırır. | E | E | E | 2 |
| 6 | Taklit kuralı: kedi senin gücünle zıplar, indiği kuleyi kapatır. | E | E | E | 2 |
| 7 | Puan kuralı: iki kedili kule arası çift atlayış ×3. | E | E | H | 2 |
| 8 | Hayalet kedi rekor koşunu zıplar. | E | H | E | 2 |
| 9 | Kalkış kuralı: arkadan gelen kedi seni yarım adım öne iter. | E | E | E | 1 |
| 10 | Kule kuralı: kedi kiremit düşürür, kule alçalır. | E | H | E | 3 |

Seçilen 1 (rakip) ve 2 (ortak/yük). 5, 6, 9 "Aynı çatı"ya fazla yakın, elendi.

## 2. Fikir A — Durağı önce kapan (kedi rakip)

- **Tek cümle:** Tekir de Harem'e gidiyor; sayacın yanında onun sayacı var ve durağa kim önce inerse durak onun.
- **Kural:** Koşu başında kedi 2 kule önde. Sen her zıpladığında kedi de zıplar: %60 bir kule, %40 iki kule. %20 durup yalanır. Durağa önce sen inersen durak puanı ×2 ve kartpostal; kedi önce inerse durak puanı yok, kartpostal bir sonraki durağa kalır. 4 kule öndeyse hep yalanır, 3 arkadaysa iki atar (lastik bant).
- **Okuma:** Kuyruğu dik ve kalkış pozunda bekliyorsa iki kule atacak (%75). Uzanma pozu = bu tur yalanacak (%80). Kulak geri = bir kule.
- **İyi an:** Kedi Üsküdar'a bir kule kala yalanır, sen riskli çift atlayışla önce inersin: "Üsküdar senin!"
- **Kötü an:** Sayaç "Harem'e 1 kule" derken kedi iki kule atıp önüne geçer; durağı kaçırırsın.
- **Hedef/son:** Hedef artık "düşmeden git" değil, "durakları kap". Koşu sonu: "Durak: Sen 3 – Tekir 1". Sevilen sayaç anı iki kişilik olur.
- **Adalet riski:** Çocuk "yetişemiyorum" der. Çözüm: lastik bant; ilk koşuda kedi 1 kule önde başlar.
- **1 saat deneme:** `rehberHedef` yerine rastgele 1/2 kule ilerleyen kedi, sayaç satırına ikinci sayı, durak puanı ×2/0. KEEP: kedili koşuda çift atlayış oranı kedisize göre en az %30 artar. KILL: düşüş oranı %50'den çok artar.

## 3. Fikir B — Omuzdaki yolcu (kedi ortak ve yük)

- **Tek cümle:** Tekir canı isteyince amcanın omzuna atlar; omzundayken her iniş iki kat ama zıplaman ağırlaşır, inerken de seni iter.
- **Kural:** Kedili bir kuleye inince %50 omza biner. Omuzdayken aynı basış %15 kısa uçar; her iniş ×2 puan. Her kalkışta kedi %30 ihtimalle iner (hızlı kuyruk sallarsa %70); indiği zıplamada itişi menzile +%20 ekler.
- **Okuma:** Kuyruk sallanma hızı (yavaş = kalır, hızlı = inecek). Şarj sırasında kedi omuzda hazırlanma pozuna geçerse bu kalkışta iniyor.
- **İyi an:** Kısa bastın, düşecektin; kedi o anda sıçrayıp seni iter, kuleye yetişirsin.
- **Kötü an:** Tam ölçtün, kedi sıçrar, +%20 ile kuleyi aşıp boşluğa düşersin.
- **Hedef/son:** Puanı katlamak için kediyi omuzda tutmak (yumuşak, ortaya iniş).
- **Adalet riski:** Görünmez menzil farkı haksız gelir. Çözüm: oranlar sabit (%15, %20), yalnız kedinin ne zaman ineceği belirsiz; iniş kararı şarj başlarken verilir ve 0,45 sn şarj boyunca pozla görünür, oyuncu bırakışı düzeltebilir.
- **1 saat deneme:** `jumpVelocity` çıktısına çarpan, kedi çizimini amcanın omuz noktasına bağla. KEEP: oyuncular kedi omzundayken bilerek daha uzun basıyor (şarj ortalaması %10+ artar). KILL: oyuncu kedinin inişini pozdan okuyamıyor, düşüşlerin yarısından çoğu "kedi itti" kaynaklı.

## 4. Öz eleştiri

- A, yasak "vapura yetiş"e akraba görünebilir; fark: rakip saat değil, eğilimi okunan bir canlı, ve ödül durak puanıdır.
- B'deki itiş bazen kısa zıplamayı kurtarır; ama düşerken yakalama değil, kalkışta ve kötü yönde de çalışır. Kurtarıcı sayılmaz.
- "Aynı çatı"dan farkı: kule paylaşımı yok. Rehber, mama, ayrı mod yok.

Beceriler: brainstorm, game-feel, puzzle, balance-check, prototype-fast
