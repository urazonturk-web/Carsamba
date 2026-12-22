# "39 TL'ye 1 hak" — ekonomi editörü görüşü (2026-12-22)

İşaretler: **[K]** kaynaklı bilgi. **[T]** benim tahminim. Bu oyuna ait gerçek veri yok, oyun henüz yayında değil.

## 1) Para getirir mi?

Kısa cevap: biraz getirir ama az. Asıl parayı karakterler getirir.

- [K] Mobil oyunlarda oyuncuların ortalama yalnız ~%5'i para harcar. Harcayanların ~%70'i tekrar alır (AppsFlyer 2024). Bu tüm türlerin ortalaması. Hiper-casual'da oran daha düşüktür, bu türün geliri geleneksel olarak reklamdan gelir.
- [K] Devam teklifi en iyi "kaybetme anında" çalışır. Sektör rehberleri bunu en güçlü yerleşim sayar (AppSamurai, CrazyGames). Ama bu rehberler reklamla devam için yazılmış, parayla devam için değil.
- [K] Subway Surfers parayla değil anahtarla devam ettirir. Bedel her kullanımda ikiye katlanır (1, 2, 4...). Anahtar reklam izleyerek de kazanılır. Yani orada bile ödeme tek yol değil.
- [K] Crossy Road bilerek zorla reklam ve enerji sistemi koymadı. Gönüllü reklam ve kozmetikle ilk 3 ayda ~10 milyon $ yaptı.
- [T] Doğrudan 39,99 TL'lik tek devam teklifini düşen oyuncuların yaklaşık %0,1-0,5'i alır. Her koşu 10-60 sn sürdüğü için kayıp küçük hissedilir; insan "bir daha" tuşuna basar, para vermez. Ödeyenler çoğunlukla zaten karakter almış birkaç meraklı olur.
- [T] Kaba hesap: günde 1.000 oyuncu, kişi başı 10 düşüş = 10.000 teklif. %0,1 alırsa günde ~10 satış, ~400 TL brüt. Apple payı sonrası ~340 TL. Aynı oyuncular karşısında karakter satışından az.

## 2) Riskler

- **Sıralama adaleti.** Parayla devam eden koşu Game Center'a yazılırsa sıralama "cüzdan sıralaması" olur. Daha önce bu yüzden "parayla dirilme yok" kararı alınmıştı. Sunucu yok, yani hile denetimi de yok. [K] Apple yalnız ilk 100'ü elle düzeltmeye izin veriyor.
- **"Para tuzağı" hissi.** Her düşüşte 10 sn bekletmek, ödemeyen %99'u cezalandırır. Kısa koşulu oyunda bu çok sık olur: 1 dakikada 2-3 kez reklam gibi bir duvar. [T] Yorumlarda "her öldüğünde para istiyor" cümlesi çıkar, puanı düşürür.
- **Mizah tonu.** Oyunun kozu düşüş sahnesi. Teklif onun önüne geçerse en komik an kaybolur.
- **Apple.** [K] Tüketilen ürün (consumable) kurallara uygun; 3.1.1 dijital içerik için uygulama içi satın alma ister, bunu zaten kullanıyoruz. Şans kutusu değil, oran beyanı gerekmez. [T] Asıl risk teknik: Face ID ekranı açıkken sayaç işlememeli, satın alma yarıda kalırsa devam yine verilmeli. Yoksa "param gitti, devam etmedi" şikâyeti ve iade gelir.
- **10 saniye.** [T] 10-60 sn'lik koşuda 10 sn bekleme çok uzun. Koşunun üçte biri kadar.

## 3) Teklif iyi nasıl tasarlanır?

**Ne zaman göster:**
- Yalnız anlamlı düşüşte. Örnek: rekorun %80'ini geçmişse, ya da semt hedefine 1-3 kule kalmışsa ("Harem'e 2 kule kaldı").
- Düşüş sahnesi bittikten sonra, kartın içinde. Sahneyi kesme.

**Ne zaman asla gösterme:**
- İlk gün, ilk 10 koşu.
- 10 sn'den kısa koşularda.
- Oyuncu art arda 2 kez geçtiyse o oturumda bir daha.
- Aynı koşuda ikinci kez.

**Sınırlar:**
- Koşu başına 1 devam. Bu kesin.
- Gün başına teklif sayısı en fazla 3. [T]
- Süre 10 sn değil, 4-5 sn. Yanında belirgin "Geç" tuşu olsun. Ekrana dokununca hemen kart gelsin.

**Fiyat merdiveni:**
- Tek devam 39,99 TL pahalı görünür, çünkü kalıcı Gölge sahnesi de 39,99 TL. Oyuncu "bir kerelik şey kalıcıyla aynı fiyat" diye düşünür.
- Daha iyi: 3 devam 39,99 TL, 10 devam 99,99 TL. [T] Tek alımı kolaylaştırır, ikinci alımı mümkün kılar.

**Sıralama:**
- Devam edilen koşuda Game Center'a yalnız düşüş anındaki skor gider. Devamdan sonraki kuleler semt hedefi, kartpostal ve kedi için sayılır, sıralamaya sayılmaz. Sunucu gerekmez, karar cihazda verilir.

## 4) Daha iyi seçenekler

1. **Kalıcı "İkinci Şans" (non-consumable, ~79,99 TL).** Her koşuda 1 bedava devam, sonsuza dek. Artı: tek alım, "tuzak" hissi yok, sıradaki modelle uyumlu (hepsi kalıcı). Eksi: tekrar eden gelir yok.
2. **Devam = koleksiyon devamı, skor donar.** Devam eden koşu yalnız semt, kartpostal, kedi için işler. Artı: sıralama tamamen temiz, eski kararla çelişmez. Eksi: rekor kovalayan oyuncu için cazibe düşük.
3. **Günde 1 bedava devam + ek devam paketi.** Artı: herkes özelliği tanır, tadını alan ödemeye geçer. Eksi: bedava hak gelir payını biraz yer.
4. **Reklam izle, devam et.** [K] Hiper-casual'da en yaygın ve en çok tıklanan biçim. Eksi: reklam SDK'sı, izin ekranı (ATT), gizlilik etiketi değişir. Oyunun reklamsız havası gider. Ayrı karar ister.
5. **Hedefe yakınken tek teklif.** Yalnız "X kule kaldı" anında çıkar. Artı: kayıp korkusu en yüksek an, nadir görünür, rahatsız etmez. Eksi: daha az gösterim, daha az satış.
6. **Kozmetik + devam paketi.** Örneğin bir karakter alana 5 devam hediye. Artı: karakter satışını büyütür, devamı "ceza" değil "ödül" yapar. Eksi: devam tek başına gelir kaynağı olmaz.

## 5) Önerim

Her game over'da 10 sn'lik 39 TL teklif koyma. Az kazandırır, oyunun en iyi anını böler, yorumlarda puan götürür.

Yapılacaksa şöyle yap:
- Devam edilen koşunun skoru sıralamaya girmesin (seçenek 2). Eski adalet kararı korunur.
- Teklif yalnız rekora ya da semt hedefine yakın düşüşte, 4-5 sn, koşu başına 1 kez çıksın (seçenek 5).
- Tek devam yerine paket sat: 3 devam 39,99 TL.
- Yanına kalıcı "İkinci Şans" (seçenek 1) koy; ikisini TestFlight'ta küçük grupla dene, hangisi alınıyor bak.

Teklif metni Amca'nın kendi ağzından, kısa ve komik olsun. Satış dili değil, şaka dili.

## Kaynaklar

- AppsFlyer, State of Gaming App Marketing 2024: https://www.appsflyer.com/resources/reports/gaming-app-marketing-2024-report/
- AppSamurai, rewarded ads strategy: https://appsamurai.com/blog/rewarded-ads-in-mobile-games-strategy-data-and-best-practices/
- CrazyGames, monetizing hypercasual: https://docs.crazygames.com/resources/monetizing-hypercasual-io/
- Facebook Instant Games, rewarded ads: https://developers.facebook.com/documentation/games/monetize/in-app-ads/rewarded-ads
- SYBO destek, Subway Surfers anahtarlar: https://sybo.helpshift.com/hc/en/3-sybo-support/faq/148-keys
- GamesBeat, Crossy Road gelir: https://gamesbeat.com/crossy-road-earns-3m-in-revenue-from-unitys-video-ads/
- Pocket Gamer, Crossy Road F2P yaklaşımı: https://www.pocketgamer.com/crossy-road/crossy-road-uses-a-free-to-play-model-to-make-over-1m-without-going-the-dungeon/
- Apple App Review Guidelines (3.1.1): https://developer.apple.com/app-store/review/guidelines/
- MacRumors, Game Center sahte skor silme: https://www.macrumors.com/2013/10/29/developers-can-now-delete-fake-scores-from-game-center-leaderboards
