# Mama ve Haraç — editör raporu (2026-11-28)
Brif: brief.md, soru.md. Cevaplar: Arda.md, Ada.md, Kivilcim.md (Codex), oyun.md, oyuncu.md, teknik.md (Claude).

## Ortak görüş (6/6)
- Çekirdek fikir kalır: mama topla, kule kedisine ver, geç.
- Kedi amcayı durdurmaz, düşürmez, kurtarmaz. Ödemezsen sonuç yalnızca puan, bonus, defter ya da komik küsme olur.
- Karar tek dokunuşta: güvenli kısa zıplayış mı, mamaya değen uzun ve riskli yay mı?
- "Haraç" sözcüğü ekranda olmasın (çocuklar). Ekranda "mama payı / pati vergisi / kedi payı" ya da yalnız kâse ve kalp; kabadayı esprisi kedinin bakışında kalsın.

## Tercihler
| Editör | Tercih |
|---|---|
| Arda | Kullanıcının fikri + "Mahalle Payı" (kedi bazen 1, bazen 2 mama ister) |
| Ada | Kullanıcının fikri, isteğe bağlı "kedi payı"; mama izi ve kartpostal teşekkürü |
| Kıvılcım | Kullanıcının fikri, "pati vergisi" sunumuyla |
| Oyun | Kendi hali: çatı maması 1, havadaki uzun yay maması 2; mamasız inişte o kuleden puan yok |
| Oyuncu | Kullanıcının fikri, sözcüksüz ve cezasız-komik |
| Teknik | Kullanıcının fikri; kurukafa altyapısıyla 2-3 gün |

## Yaratıcı sıçramalar (havuz)
- Mahalle payı / Mama borsası: kedi 1-3 kâse ister, fazlası sonraki kediye devreder (Arda, Oyun).
- Çete: aynı koşuda 3 kedi doyurursan 4. bedava geçirir, üçü arkadan alkış pozu verir (Oyun).
- Yalan sevgi: kedi "sev beni" pozu verir, amca eğilince mamayı kapıp iki çatı öteye kaçar (Oyuncu).
- Kedi albümü / kartpostal pozu: doyurulan her kedi farklı bir pozla deftere düşer (Oyuncu, Ada, Kıvılcım; Teknik: mevcut defter kodu).
- Mama izi: birkaç kolon boyunca uzanan mamalar, hepsi uzun atlayışla alınır (Ada).
- Gönül borcu: bazı kediler mama değil, yakındaki çatıya bırakılmasını ister (Arda).

## Önerilen paket: "Mama Payı"
1. Mama iki yerde: bazı çatılarda (1 kâse, kolay) ve iki kule arasında uzun yayın tepesinde, havada (2 kâse, riskli). 5-6 kulede bir.
2. Kule kedileri belli çatılarda oturur; başlarının üstünde kaç kâse istediklerini gösteren balon (1-3).
3. Mamayla inersen amca otomatik bırakır. Kedi mırlar, kalp ve bonus gelir, albüme farklı bir pozla girer.
4. Mamasız inersen kedi arkasını döner ("hıh"), o kulenin bonusu yok.
5. Çözülemezlik: bazen mamayı alıp yine sırtını döner, bazen mamasız da sürtünür, arada bir "yalan sevgi" ile mamayı kapıp kaçar.
6. Çete: üç kedi doyurunca dördüncüsü bedava ve alkış.
7. Koşular arası: Kedi defteri 12 kedi, her biri doyurulunca kendi pozuyla.

## Açık kararlar (kullanıcı)
- Ceza sertliği: o kulenin yalnız bonusu mu kesilsin (5 editör), yoksa o kuleden hiç puan mı alınmasın (Oyun editörü)? İkisi de puan kuralına dokunur, ayrı onay gerekir.
- "Tuttum!" kurtarışı kapatılacak (Teknik editör de uyardı).

## Teknik (kod okuması, uygulanmadı)
- Havadaki mama, kurukafanın deterministik yerleşim ve dokunma kalıbıyla yapılır; uçuşu yalnızca okur, fiziğe dokunmaz.
- Haraç anı onLanding'de puan hesabından hemen önce tek dal olur.
- Kule kedileri mevcut Tekir pozlarıyla yerleşir; durak kulelerinden kaçınılır.
- Tahmin: 2-3 gün.

## Sonraki adım
Seçilen paketin Kıvılcım'la 5 karelik şeridi (çizim için onay).
