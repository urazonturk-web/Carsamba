## Ada — zamanla değişen ilişki

Brifteki ölçüte göre fikirleri, kediyi çıkardığımızda zıplama kararının değişip değişmediği üzerinden eledim. Kodda kedi şu an hedef kulelere sıçrıyor; öneriler tasarım fikri, uygulama kararı değil.

**10 fikir**

| # | Fikir: kedinin değiştirdiği kural | Zıplama kararı değişir mi? | İyi/kötü, kestirilemez mi? | Her koşuda sık mı? | Ucuz deneme |
|---|---|---|---|---|---:|
| 1 | **İniş kuralı:** Kedi bazen aynı kulede yer açar, bazen iniş çizgini daraltır; bunu son karşılaşmalarınıza göre daha sık yapar. | E | E | E | 1 |
| 2 | **Kedi rotası:** Son birkaç inişinde ona yakın geçtiysen peşinden gelir; uzak durduysan kendi çatısını seçer. | E | E | E | 2 |
| 3 | **Kule paylaşımı:** Yakın zamanda üzerine indiğin kulede kedi bir süre daha çok oyalanır; iniş için başka kule düşünürsün. | E | E | E | 1 |
| 4 | **Yarış temposu:** Kedi bazen öne atılır, bazen geride kalır; geçmişte onu takip edip etmediğine göre temposu hafifçe değişir. | E | E | E | 2 |
| 5 | **Güven kuralı:** Kedinin yanına güvenle indiğinde sonraki karşılaşmada alan açma eğilimi artar; sert çarpışmada itme eğilimi artar. | E | E | E | 1 |
| 6 | **Kule tercihi:** Kedi bazen geniş, bazen dar kuleyi seçer; senin son rotana yakın mı uzak mı gideceği kesin olmaz. | E | E | E | 2 |
| 7 | **Bekleme kuralı:** Aynı kulede uzun kaldığında kedi sıkılıp ayrılır ya da tam tersine yanına çöker; sıradaki hedefin değişir. | E | E | E | 1 |
| 8 | **Geçiş kuralı:** Kedinin yakın zamanda kullandığı kuleye atlarsan bazen geçişi paylaşır, bazen seni başka hedefe yönelmek zorunda bırakır. | E | E | E | 2 |
| 9 | **Yakınlık hafızası:** Birkaç iniş boyunca kedinin yanından geçmek, sonraki kulelerde yaklaşma ya da kaçınma davranışını değiştirir. | E | E | E | 1 |
| 10 | **Üsküdar ilişkisi:** Duraklara yaklaşırken kedi bazen sana eşlik eder, bazen kestirme kulelere sıçrar; seçtiğin atlayışlar onun sonraki tavrını etkiler. | E | E | E | 2 |

### En güçlü iki fikir

**1. Güven hafızası:** Kedi, son üç karşılaşmada yakın inişlerin güvenli mi sert mi olduğuna göre aynı kulede yer açma veya iniş alanını daraltma eğilimi kazanır.

- **Kural:** Son üç karşılaşmanın en az ikisi yumuşaksa yer açma olasılığı %65; en az ikisi sertse %65 itme; eşitse %50/%50. Her inişte bir karşılaşma kaydı kayar.
- **Okuma:** Kuyruk gevşek ve gövde alçaksa yer açma ihtimali artar; kuyruk dik, gövde gerginse itme ihtimali artar. İşaretler garanti vermez.
- **İyi an:** Kediye alan bırakan oyuncu beklenmedik biçimde rahat iniş bulur.
- **Kötü an:** Oyuncu alıştığı kuleye inerken kedi alanı daraltır.
- **Hedef/son:** Harem’e ulaşma ve düşüşte koşunun bitmesi aynı kalır; her kule yaklaşımı küçük bir ilişki kararı olur.
- **Adalet riski/çözüm:** Görsel işaret okunmazsa sonuç rastgele görünür. İtme, kuleyi imkânsız yapmamalı; oyuncu alternatif kuleye ulaşabilmeli.
- **1 saatlik deneme:** Basit gri kutu ve üç karşılaşmalık hafıza; KEEP: ilk kez oynayan iki kişi işareti fark edip iniş planını değiştirir. KILL: işaret davranışla bağ kurmaz veya oyuncular bunu haksız bulur.

**2. Yakınlık hafızası:** Kedi, oyuncu son birkaç inişte yanından geçtiyse peşine yaklaşır; uzak rota seçildiyse kendi kulelerine yönelir.

- **Kural:** Son dört inişin üçünde kedi kulesine bir kule mesafesinde kalındıysa takip eğilimi %60; aksi halde %60 uzaklaşma, kalan olasılıkta ters davranış.
- **Okuma:** Yaklaşırken kulak ve kuyruk yönü; atlayışta hazırlanma pozu.
- **İyi an:** Oyuncu kediyi kolladığı için ortak bir iniş fırsatı doğar.
- **Kötü an:** Kedi uzaklaşıp oyuncuyu alıştığı sonraki kuleyi yeniden düşünmeye iter.
- **Hedef/son:** Harem hedefi değişmez; rota, kediyle kurulan mesafeye göre dallanır.
- **Adalet riski/çözüm:** Hafıza görünmezse davranış keyfî kalır; her inişte kedi tepkisi ve kısa geçmiş göstergesi olmalı.
- **1 saatlik deneme:** 10 kulelik gri kutu rota; KEEP: oyuncu kedinin önceki tavrını anıp sonraki zıplamasını ona göre seçer. Aksi halde KILL.

### Öz eleştiri

Bunlar süs, rehber, ödül toplama veya kurtarma fikri değil; kedi zıplama hedefini ve iniş riskini değiştiriyor. Yine de 1. fikir beğenilen “aynı çatı” örneğine yakın akraba; farkı, yer açma/itmenin ilişki hafızasıyla zaman içinde değişmesi. **Kullanılan beceriler:** brainstorm, game-feel, puzzle, balance-check, prototype-fast.