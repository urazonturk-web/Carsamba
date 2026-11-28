# OYUN editörü — mercek: kuralı bozan kedi

## Adım 1 — Oyuncu hayali
- Ben, durak tabelasını ağzında taşıyan bir kedinin keyfine göre yol alan amcayım.
- Ben, amcanın nereye varacağına karar veren kediyim.
- Ben, kedinin aklını okumaya çalışan, okudum sandığı anda yanılan kişiyim.

## Adım 2 — Çılgın liste
1. **Kural bozan kedi:** Durak tabelasını kedi taşır; hedefi o kaydırır.
2. **Kural bozan kedi:** Kedi sayaca oturur, "3 kule kaldı"daki 3'ü patiyle iter, rakam denize düşer.
3. **Tersine çevir:** Amca kedinin tüy yumağı; kedi her inişte onu bir kule öteye "atar" gibi bakar. *(saçma)*
4. **Gerçek davranış:** Kedi aynı kuleye 3 kez inersen 4.de kuleyi "sahiplenir", üstünde uyur, sen inemezsin.
5. **İki uzak şey:** Kedi + seçim: kediler çatılarda sandık kurar, her iniş bir oy. *(saçma)*
6. **Çatıların sahibi:** Her kulenin sahibi kedidir; ayakkabıyla basarsan kedi yüz çevirir, sayaç donar.
7. **Sonu değiştir:** Düşüş kedinin gözünden "amca sıkıldı, vazgeçti"; oyun sonu yazısı bunu söyler.
8. **İki uzak şey:** Kedi + kayıp ilanı: kedi, amcayı kayıp ilanına koyar, ilan koşu boyunca güncellenir. *(saçma)*
9. **Gerçek davranış:** Kedi masadan iter: kulenin üstündeki saksıyı iter, sonraki kule bir sıra kayar (görsel sıra).
10. **Kural bozan kedi:** Kedi puanın birimini değiştirir; puan "metre" değil "kedi bakışı".
11. **Tersine çevir:** Kamera kedinin; kedi sıkılınca ekranı başka yöne çevirir. *(saçma, fizik riskli)*
12. **İki uzak şey:** Kedi + vapur düdüğü: kedi düdükte ürker, tabela düşer.

## Adım 3 — Puan (Her zıplama / Ekran görüntüsü / Kedi gerçekliği / Ucuzluk)
| # | Z | E | K | U | Top |
|---|---|---|---|---|---|
| 1 | 3 | 3 | 3 | 2 | **11** |
| 2 | 1 | 3 | 3 | 3 | 10 |
| 3 | 2 | 2 | 2 | 2 | 8 |
| 4 | 1 | 2 | 3 | 2 | 8 |
| 5 | 2 | 1 | 1 | 2 | 6 |
| 6 | 2 | 2 | 2 | 2 | 8 |
| 7 | 1 | 2 | 2 | 3 | 8 |
| 8 | 1 | 3 | 2 | 2 | 8 |
| 9 | 2 | 2 | 3 | 1 | 8 |
| 10 | 3 | 1 | 2 | 3 | 9 |
| 11 | 2 | 3 | 2 | 1 | 8 |
| 12 | 1 | 2 | 2 | 2 | 7 |

## Adım 4 — Seçilen: "Tabelayı kedi taşıyor"
**Tek cümle:** Harem tabelasını bir kedi ağzında taşıyor ve her inişine bakıp onu ya sana yaklaştırıyor ya da kaçırıyor.

**İlk 10 saniye:** 0 sn: Sayaç "Harem'e 5 kule". 1 sn: Beş kule ötede bir tekir, ağzında mavi durak tabelası, oturur. 3 sn: İlk zıplama, kusursuz iniş. 4 sn: Kedi tabelayı bir kule GERİ, sana doğru taşır; sayaç 5→3'e tıkırdar. 7 sn: Kenara kötü iniş. 8 sn: Kedi esner, tabelayı iki kule ileri götürür, sayaç 3→5. Dönüp bakar.

**Çekirdek döngü:** (1) Tabelanın ve kedinin yerini gör. (2) Kedinin huyuna göre iniş türü seç (kusursuz / kenar / uzun atlayış). (3) Kedi tabelayı taşır, sayaç değişir. (4) Tabelaya varınca durak; yeni kedi, yeni huy.

**Her zıplamada akıldan geçen:** "Bu Duman; Duman kenar inişi seviyor. Ortaya inersem tabelayı kaçırır."

**Kedi huyu (puzzle yöntemi, okunur kural):** 12 adlı kedinin her birinin tek gizli huyu var: Pamuk kusursuzu sever, Duman kenarı, Paşa iki kule atlayışı, Zeytin hiçbir şeyi sevmez, zar atar. Oyuncu kuralı 2-3 inişte çözer; 4. inişte kedi yine de bir kere keyfine göre davranır. Çözülür ama tamamen değil.

**Tatlı an:** Son kuleye yaklaşırken kedi tabelayı ayağının dibine bırakıp mırlar.
**Huysuz an:** Tabelaya bir kule kala kedi tabelayı çatıdan aşağı iter, sonra sana bakar. Sayaç "Harem'e ? kule". Tabela sudan yüzerek bir sonraki kuleye vurur.

**Koşunun hedefi ve sonu:** Durakları kedilerin izniyle geçmek. Düşünce son ekran: "Tabela Pamuk'taydı. Harem'e 2 kule kalmıştı."

**Yarın neden açarım:** "Paşa'yı bugün çözeceğim." Defterde her kedinin huyu, çözülünce yazılır (Kediler 9/12 defteri yeni anlam kazanır).

**Unutulmaz an (game-feel):** Tabela itilince orta kademe: 0,05 sn duraklama, sayaç rakamları sallanır, düşen rakam suya "plop". Kusursuzda küçük kademe: sayaç tek tık.

**1 saatlik deneme:** Fizik ve kule üretimi aynı; tabela yalnız sayacın hedef kimliğini ±1/±2 değiştirir, sprite olarak kule üstüne konur. Debug HUD: kedi adı, huy, son iniş türü.
**KEEP:** Yeni oyuncu 30 sn içinde kendiliğinden iniş türünü kediye göre seçiyor ve tekrar oynuyor. **KILL:** Kayma keyfî ve cezalandırıcı hissettiriyor; oyuncu sayaca bakmayı bırakıyor.

## Adım 5 — Öz eleştiri
- "Mahallenin patronu"na akraba mı? Patron haraç ister; bu kedi hiçbir şey istemez, yalnız hedefi oynatır. Ödeme yok.
- "Rehber" değil: kedi yolu göstermez, hedefi değiştirir; çoğu zaman aleyhine.
- "X topla" değil; toplanan şey yok. "Vapura yetiş" değil: süre yok, hedef kedinin keyfi.
- Risk: huysuz kayma çok sık olursa sevilen "3 kule kaldı" anını öldürür. Kural: bir durakta en fazla bir geri kayma.

Kullanılan beceriler: brainstorm, puzzle, game-feel, level-design, prototype-fast.
