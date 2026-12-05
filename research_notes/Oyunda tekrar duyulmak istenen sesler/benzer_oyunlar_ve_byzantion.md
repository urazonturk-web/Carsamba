# Benzer tek dokunuşlu oyunlarda ses ve Byzantion'a uyarlama

Kanıt gücü etiketleri: **[G] güçlü** (hakemli deney / birincil kaynak), **[O] orta** (geliştirici röportajı, ciddi analiz yazısı, birden çok bağımsız oyuncu kaynağı), **[Z] zayıf** (tek blog, mağaza yorumu, kaynaksız iddia), **[B] bilgimden, doğrulanmadı** (kaynak bulunamadı; Gaps'e de yazıldı).

Proje bağlamı (okunan dosyalar): `frontend/src/game/sfx.ts` (2026-12-05 hâli) ve `frontend/.claude/skills/audio-design/SKILL.md` (+ `references/adaptive-music.md`).
- Mevcut sesler ve düzeyleri (expo-audio `volume`, 0..1): charge 0.35, land 0.7, multi 0.6, record 0.55, fall 0.45, terlik 0.7, horn_far 0.14 (aslında `record.wav` çok kısık çalınıyor), fart_s/m/l 0.55–0.6 (gerçek kayıt, Pixabay), mahalle seti 0.3–0.4 (`MAHALLE_SES_YUKLE = false`, kapalı).
- Oynatıcı başına 2'li havuz (round-robin); sessiz düğmeye uyuyor (`playsInSilentMode: false`), `mixWithOthers`. Her şey olay anında, kare başına ses yok.
- Görülen eksik: `land` dosyası var ama kenar/merkez ayrımı yok; perfect/seri sesi yok; pitch (oynatma hızı) değişkenliği kodda görünmüyor (grep'te `rate`/`pitch` yok).
- Skill'in motor-bağımsız kuralları (buraya uygulananlar): (1) sesler kategori/bus düzeyinde yönetilmeli, tek tek elle ayarlanan klip düzeyi değil; (2) mobil için entegre ses yüksekliği ~-18 LUFS (±2), gerçek tepe ≤ -1 dBTP; (3) tekrar eden SFX için örnek havuzu + küçük pitch (±1 yarım ton) ve ses (±2 dB) oynaması ("makineli tüfek" etkisine karşı); (4) müzik varsa duck için ayrı bus; (5) ölç, sonra dinle (2–5 dk oturum kaydı, `ffmpeg ebur128`). Müzik olmadığı için ducking/adaptif müzik bölümü şimdilik yalnızca "müzik eklenirse" notu.

## 1. Karşılaştırılabilir oyunlar sesle ne yapıyor?

### Takeaway
Türün imza deseni "art arda başarı = her seferinde bir basamak yükselen tonlu nota"dır (Stack'in perfect zinciri; 跳一跳'nin şarj sırasında yükselen gamı). Başarısızlık sesleri kısa ve çoğu zaman komik; müzik ya hiç yok ya da sakin/ambiyans tipi. Doğrudan geliştirici kaynağı az; çoğu bulgu inceleme/analiz düzeyinde.

### Cited Findings
**Stack (Ketchapp, 2016)**
- Perfect yerleştirmede piyano/çan tonu çalar; art arda perfect'lerde perde "gittikçe yükselir". Iskalama (perfect olmayan) farklı ses verir; perfect'te ayrıca parlak ışık patlaması. [Z–O: birden çok mağaza yorumu/derlemesi tutarlı] — [AppGrooves: Stack by Ketchapp](https://appgrooves.com/app/stack-by-ketchapp); [Stack – App Store](https://apps.apple.com/us/app/stack/id1080487957); [Stack Game Review – download-free-games](https://www.download-free-games.com/mobile/stack)
- Bir tek-dokunuş geliştirici blogu (2026): yükselen ton merdiveni "hiç arayüzü olmayan bir kombo sayacı"; perfect serisi blok genişliğini geri büyütür; müzik anılmıyor. [Z: tek blog, yazar adsız] — [Loopchomp: Stack, the Zen Masterpiece of One-Tap Games (2026)](https://loopchomp.com/stack-game)
- Ketchapp'tan resmi bir ses tasarımı röportajı/postmortem bulunamadı (bkz. Gaps).

**Jump / 跳一跳 (WeChat mini oyun, Tencent, Aralık 2017)**
- Basılı tutarken "du-du-du" diye adım adım yükselen bir gam çalar; oyuncular "du" sayısını sayarak mesafeyi kestirir (ekrandaki en uzak hedef ≈ 9 "du", orta mesafe ≈ 7). Yani şarj sesi süs değil, **ölçme aracı**. [O: birden çok bağımsız 2018 oyuncu rehberi + bir tasarım analizi aynı şeyi söylüyor] — [Sohu rehberi (2018)](https://www.sohu.com/a/214918589_667858); [Sina Zhongce rehberi](https://zhongce.sina.com.cn/iframe/article/view/6581/); [GameRes tasarım analizi (2018-01-08)](https://www.gameres.com/791215.html)
- GameRes analizi şarj gamını "oyuncu becerisinin bir parçası" olarak sayar; merkeze inişi ise ses değil, puan + genişleyen halka ile anlatır. [O] — [GameRes (2018)](https://www.gameres.com/791215.html)
- Merkeze inişte "özel müzik" ve puan katlanması; ardışık merkez inişlerde puan 2, 4, 6, 8… artar. Bazı özel kutularda (ör. rögar kapağı) 2 sn beklemek sifon sesi + 5 puan verir. [O: puan kuralı çok kaynakta; ses ayrıntısı rehber düzeyinde] — [sspai, SamWanng (2017-12-29)](https://sspai.com/post/42566); [Sohu rehberi](https://www.sohu.com/a/214918589_667858)
- Geliştirici ekip yumurtaları (easter egg) "küçük sürprizler" için koyduğunu söylüyor; ses ayrıntısı vermiyor. [O] — [ifanr (2018)](https://www.ifanr.com/963666)

**Peggle (PopCap, 2007) / Peggle 2 (2013)**
- Son çivi vuruşunda "Extreme Fever": ağır çekim + Beethoven "Ode to Joy" (Neşeye Övgü); ekip anı "olabildiğince dramatik" yapmak istedi; isim pachinko "fever" yuvalarından. [O: geliştirici anlatımı] — [PC Gamer: The Making of Peggle](https://pcgamer.com/the-making-of-peggle/2); [Gamezebo: How a spark started a fever](https://www.gamezebo.com/news/peggle-how-a-spark-started-a-fever/)
- Peggle 2 ses yönetmeni Guy Whitmore: müzik/ses tasarımı oyun tasarımına "o kadar gömülü olmalı ki" anlatının parçası olsun; Fever ve güç anlarında alt-bas (LFE). [O: birincil, ses ekibi] — [Audiogang: Peggle 2 Sonic Joy](https://www.audiogang.org/peggle2-sonic-joy/)
- Not (bilgimden [B]): Peggle'da tek atışta vurulan her çivi bir öncekinden bir nota yüksek çalar (gam merdiveni). Bu kaynakta doğrulanmadı.

**Smash Hit (Mediocre, 2014)**
- Besteci Douglas Holmquist hem müziği hem cam kırılma/top seslerini yaptı; müzik elektronik, tek synth yaması temelli. [O: birincil, besteci yazısı] — [Game Developer: Writing the music for Smash Hit](https://www.gamedeveloper.com/audio/writing-the-music-for-smash-hit)
- [B] Müziğin oda/checkpoint'e göre değiştiği bilgisi bu kaynakta yok.

**Alto's Adventure / Alto's Odyssey (Team Alto, 2015/2018)**
- Todd Baker ana ses manzarası, SFX ve ana tema; Torin Borrowdale kaybedilemeyen Zen Modu için ayrı parça. [O: geliştirici röportajı] — [The Next Web (2018-03-05)](https://thenextweb.com/news/how-altos-odyssey-transports-players-to-a-whole-new-world); [Business Insider India](https://businessinsider.in/entertainment/altos-odyssey-how-the-team-behind-altos-adventure-came-up-with-one-of-the-best-smartphone-games-ever-made/slidelist/63021148.cms)
- Ekibe göre SFX'lerin "müzikal bir niteliği" var; basit eylemleri büyülü hissettirmek için. [O] — [CGMagazine röportajı](https://www.cgmagonline.com/interviews/interview-with-the-team-behind-altos-odyssey)

**Getting Over It (Bennett Foddy, 2017)**
- Anlatım önce çok daha alaycıydı; oyun zaten sinir bozucu olduğu için Foddy çoğunlukla cesaret veren bir tona çekti; senaryo kışkırtan tek cümlelerle yükselten cümleleri karıştırır. [O: Wikipedia, geliştirici açıklamalarına dayanıyor] — [Wikipedia: Getting Over It](https://en.wikipedia.org/wiki/Getting_Over_It_with_Bennett_Foddy); [Game Developer: aesthetics of frustration röportajı](https://gamedeveloper.com/design/designer-interview-the-aesthetics-of-frustration-in-i-getting-over-it-i-)

**Flappy Bird (2013)**
- Bir yazar, oyunun "slapstick ses efektleri ve acınası ölüm animasyonu"nun her ölümde onu güldürdüğünü yazıyor. [Z: tek köşe yazısı] — [Giant Bomb, Matt Bochs top 10 of 2014](https://giantbomb.com/articles/matt-bochs-top-10-games-of-2014/1100-5161/)

**Crossy Road (2014)**
- Bir incelemede "tatmin edici tıklar ve komik zıplama sesi" anılıyor. [Z] — [Gamezebo Crossy Road review](https://www.gamezebo.com/reviews/crossy-road-review-traffics-a-zoo/)

**Genel teknik (Mario ve benzeri)**
- Zincirlenen eylemlerde sesin perdesini her adımda yükseltmek zincir uzunluğunu pekiştirir; doğal adım 1 yarım ton (oran 1.06^N). Tekrar eden seslere küçük rastgele pitch "çok doğal bir çeşitlilik" katar. Yüksek şiddet = yüksek perde, bilgi taşır. [O: deneyimli ses tasarımcısının blogu, deney yok] — [George Prosser, Game Developer: The Power of Pitch Shifting (2017-01-02)](https://gamedeveloper.com/audio/the-power-of-pitch-shifting)
- Mario serisinde yukarı hareket yükselen glissando ile verilir (zıplama kısa yükselen glissando). [O: müzik kuramı dergisi + analiz] — [Music Theory Online: The Semiotics of Glissandi in Video Games](https://www.mtosmt.org/issues/mto.26.32.1/mto.26.32.1.smith.html); [Game Audio Lookout: Musical SFX in Super Mario](https://medium.com/game-audio-lookout/musical-sound-effects-in-the-super-mario-series-b14872fb2d94)
- "Juice it or lose it" (Jonasson & Purho, Mayıs 2012) ve "The Art of Screenshake" (Nijman, 2013) ses dahil küçük geri bildirim katmanlarını tür standardı yaptı. [O: tarih/kapsam] — [Game Developer: Vlambeer co-founder advice](https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games); [Kenney: must-see videos](https://kenney.nl/learn/must-see-videos-for-indie-developers)

### Inferences
- Byzantion'un mekaniği 跳一跳 ile neredeyse aynı (bas-tut-bırak, mesafe = süre). 跳一跳'de şarj sesinin **adım adım (ayrık nota) yükselmesi** oyuncuya ölçü verdi; Byzantion'un mevcut `charge` sesi "sürekli yükselen" diye tarif ediliyor. Sürekli glissando ile ayrık basamaklar arasında seçim, beceri/okunabilirlik açısından önemli bir tasarım kararıdır (öneri tablosunda).
- Stack'in yükselen perfect merdiveni, "seri" bilgisini arayüz eklemeden taşıyor; Byzantion'da puan/kural değişmeden yalnızca sunum olarak uygulanabilir.
- Komik ton için en yakın örnek Flappy Bird'ün slapstick ölümü ve Getting Over It'in "kızdırmadan takılan" sesi: başarısızlık sesi cezalandırıcı değil, güldürücü ve kısa olmalı.

### Gaps
- Stack, Stick Hero, Helix Jump, Crossy Road için geliştirici kaynaklı ses röportajı/postmortem bulunamadı; Stack bilgisi mağaza yorumu ve tek bloga dayanıyor.
- Stack'te perfect zinciri bozulunca perdenin nereye döndüğü, kaç basamakta tavana vurduğu (veya Shepard benzeri sonsuz yükselme olup olmadığı) doğrulanamadı.
- 跳一跳'de merkez inişindeki "özel ses"in ardışık merkezlerde de yükselip yükselmediği kaynakta yok; yalnızca puanın 2-4-6… arttığı doğrulandı.
- Stick Hero (Ketchapp 2014) ses betimlemesi hiç bulunamadı. Helix Jump (Voodoo 2018) için de yok ([B]: kırılan katlarda kısa tık + "fever/combo" modunda yoğunlaşan efekt hatırlıyorum, doğrulanmadı).
- YouTube ses analizleri bu oturumda taranmadı (araç bütçesi).

## 2. Hangi desenlerin memnuniyet/elde tutma üzerinde kanıtı var?

### Takeaway
Ses efektlerinin oyun **deneyimini** (sürükleyicilik, yetkinlik, akış, olumlu duygu) artırdığına dair hakemli deney kanıtı var; "orta düzey juice en iyisi, aşırısı zarar" bulgusu güçlü. Ses → çok günlü **elde tutma** bağlantısı için hakemli kanıt bulunamadı. Ayrıca mobil oyuncuların büyük kısmı sessiz oynuyor olabilir; bu yüzden ses hiçbir zaman tek bilgi kanalı olmamalı.

### Cited Findings
- Nacke, Grimshaw & Lindley (2010), *Interacting with Computers* 22(5): ses açık/kapalı ve müzik açık/kapalı; **sesin GEQ'nun tüm boyutlarında (sürükleyicilik, gerilim, yetkinlik, akış, olumsuz/olumlu duygu, zorluk) anlamlı ana etkisi**; ses × müzik etkileşimi gerilim ve akışta. Fizyolojik ölçümlerde (EDA/EMG) etki yok. Tür FPS, mobil değil. [G] — [dblp kaydı](https://dblp.org/rec/journals/iwc/NackeGL10.html); [Bolton repository](https://ub-ir.bolton.ac.uk/esploro/outputs/journalArticle/More-than-a-feeling-Measurement-of/999710108841)
- Kao (2020), *Entertainment Computing* 34, N = 3018: aynı aksiyon RPG'nin dört sürümü (juice yok / orta / yüksek / aşırı); **orta ve yüksek sürümler tüm ölçümlerde yok ve aşırı sürümlerden iyi**. (Juice = görsel+işitsel abartılı geri bildirim; sesi ayrıştırmıyor.) [G, ama yalnız ikincil özetleri okudum] — [Improbable Research özeti](https://www.goodreads.com/author_blog_posts/19932694-the-effects-of-juiciness-in-an-action-rpg-new-study); DOI 10.1016/j.entcom.2020.100359
- Kao ve ark. (CHI 2024 sonrası çalışma): keyif oynama süresini öngörmedi; abartılı geri bildirim eylem→sonuç bağını gizlerse "fazlası zarar". [O: ikincil özet] — [UniversityXP özeti (2026)](https://www.universityxp.com/research/2026/7/19/how-does-juicy-game-feedback-motivate-testing-curiosity-competence-and-effectance)
- Smets & van der Spek (2021), ICEC 2021, LNCS 13056: "juicy" ses efektli ve efektsiz iki sürüm; juicy ses **mevcudiyeti (sürükleyicilik, duyusal sadakat) anlamlı artırdı**. Örneklem sayfada yok. [G–O] — [TU/e kaydı](https://research.tue.nl/en/publications/that-sounds-juicy-exploring-juicy-audio-effects-in-video-games/)
- Ciddi oyun deneyi (2023, n = 23): earcon'lu standart ses tasarımı daha iyi yetkinlik, sürükleyicilik, akış ve dikkat. [O: küçük örneklem] — [ACM DL](https://dl.acm.org/doi/10.1007/978-3-031-44751-8_7)
- Pichlmair & Johansen (2020) 200+ kaynaklı derleme: juice "olayların önemini ileterek geri bildirimi netleştirir" ve güçlenme hissi verir. [O: derleme, yeni deney yok] — [arXiv 2011.09201](https://arxiv.org/abs/2011.09201)
- Sesli oynama oranı: TapResearch (2022, ~2.400 kişi) yalnız %8'in sesi açık oynadığını bildirdi [O, orijinal sayfa artık 410 döndürüyor]; Appington'ın eski kullanım verisi ise sesin ABD'de %78, Çin/Kore'de %90 açık olduğunu söylüyor [Z–O]. Kaynaklar çelişiyor. — [TouchArcade (Appington)](https://toucharcade.com/?p=144198); TapResearch bulgusu arama özetinden: [TapResearch blog (artık kapalı)](https://blog.tapresearch.com/how-sound-preferences-impact-player-engagement)
- Pazarlama bloglarındaki "Color Switch sesle D1 retention %22 arttı" gibi rakamlar birincil veriye dayanmıyor; kullanılmamalı. [Z] — [MoldStud](https://moldstud.com/articles/p-the-role-of-music-and-sound-design-in-mobile-game-development)

### Inferences
- Kanıt "ses deneyimi iyileştirir" yönünde güçlü, "ses elde tutmayı artırır" yönünde yok. Byzantion için ölçü: oturum içi his (kullanıcı testi), D1 değil.
- Kao'nun eğrisi: her moment için ses eklemek "aşırı" uca kayabilir. Mevcut set zaten kalabalık (osuruk + charge + land + multi + record + vapur + terlik + kapalı mahalle seti). Yeni ses eklerken bir şey çıkarmak/kısmak düşünülmeli; özellikle osuruk ile charge/land aynı anlara binmemeli.
- Oyuncuların önemli kısmı sessiz oynuyor + Byzantion sessiz düğmeye uyuyor → her ses bilgisinin görsel/haptik karşılığı olmalı (Stack de perfect'i ışık patlamasıyla ikiler).

### Gaps
- Mobil hiper-casual stüdyolardan (Ketchapp, Voodoo) ses A/B testi yayını bulunamadı.
- Kao 2020 ve Smets 2021'in tam metinleri okunmadı; etki büyüklükleri bilinmiyor.
- GDC 2024'te "casual oyunlarda oyuncuların ~%50'si sessiz" iddiası ikincil blogdan; doğrulanamadı.

## 3. Byzantion'un her anı için ses önerisi (sunum yalnızca; skor/kule/zorluk değişmez)

### Takeaway
En yüksek getirili üç değişiklik: (a) merkez iniş için ayrı, tonlu bir "perfect" sesi ve ardışık merkezlerde yarım ton/gam basamağı yükselmesi (Stack + 跳一跳 deseni); (b) şarj sesini 跳一跳 gibi okunabilir hale getirmek (ayrık basamaklar veya sürekli ama sabit eğri); (c) iniş/kenar seslerinde küçük pitch/ses çeşitlemesi. Başarısızlık tarafı zaten komik (terlik + cam); orada eksik değil fazlalık riski var.

### Cited Findings (önerilerin dayandığı ilkeler; ayrıntı 1. ve 2. bölümde)
- P1 Yükselen ton zinciri = seri sayacı — [Prosser 2017](https://gamedeveloper.com/audio/the-power-of-pitch-shifting); [Loopchomp/Stack](https://loopchomp.com/stack-game); [AppGrooves/Stack](https://appgrooves.com/app/stack-by-ketchapp)
- P2 Şarj sesi ölçü aracıdır (ayrık basamak, sayılabilir) — [Sohu 跳一跳 rehberi](https://www.sohu.com/a/214918589_667858); [GameRes](https://www.gameres.com/791215.html)
- P3 Tekrar eden sese küçük rastgele pitch/ses — [Prosser 2017](https://gamedeveloper.com/audio/the-power-of-pitch-shifting); proje skill'i (±1 yarım ton, ±2 dB)
- P4 Orta düzey juice; fazlası zarar; eylem-sonuç bağı net kalmalı — [Kao 2020 özeti](https://www.goodreads.com/author_blog_posts/19932694-the-effects-of-juiciness-in-an-action-rpg-new-study); [Kao CHI özeti](https://www.universityxp.com/research/2026/7/19/how-does-juicy-game-feedback-motivate-testing-curiosity-competence-and-effectance)
- P5 Komik/cezasız başarısızlık sesi — [Giant Bomb/Flappy Bird](https://giantbomb.com/articles/matt-bochs-top-10-games-of-2014/1100-5161/); [Wikipedia/Getting Over It](https://en.wikipedia.org/wiki/Getting_Over_It_with_Bennett_Foddy)
- P6 Nadir, büyük an için dramatik stinger (Peggle Fever) — [PC Gamer](https://pcgamer.com/the-making-of-peggle/2); [Audiogang](https://www.audiogang.org/peggle2-sonic-joy/)
- P7 Sesler müzikal/tonlu olunca basit eylem büyülü hissedilir (Alto) — [CGMagazine](https://www.cgmagonline.com/interviews/interview-with-the-team-behind-altos-odyssey)
- P8 Ses tek bilgi kanalı olmasın (çoğu oyuncu sessiz) — [TouchArcade/Appington](https://toucharcade.com/?p=144198); TapResearch 2022
- P9 Mobil loudness hedefi ~-18 LUFS, tepe ≤ -1 dBTP; kategori bazlı düzey — proje `audio-design` skill'i (Sony ASWG-R001, 2013)

### Inferences — an an öneri tablosu
(Hepsi öneri; kullanıcı onayı ve telefonda dinleme gerektirir. "Mevcut" sütunu sfx.ts'ten.)

| An | Mevcut | Önerilen ses tipi | Neden (ilke) |
|---|---|---|---|
| Başlangıç / ilk dokunuş | yok | Yok ya da çok kısa, yumuşak bir "tık"/terlik sürtmesi. Uzak vapur düdüğü (`horn_far`, 0.14) zaten İstanbul imzası; başlangıçta bir kez çalmak yeterli. | P4: ilk saniyede yük yok; P7 |
| Şarj (basılı tutma) | `charge` 0.35, sürekli yükselen | İki seçenek, A/B: (A) 跳一跳 gibi **ayrık basamaklar** (ör. her X ms'de bir nota, pentatonik veya majör gam; sayılabilir) (B) mevcut sürekli yükseliş ama şarj→perde eğrisi zıplama mesafesiyle **birebir ve sabit**. Tını: amcanın "ıııı" diye zorlanması gibi ses değil, enstrüman/tonal kalsın (osuruk zaten komik katman). Tavanda (tam şarj) tını değişmesin, sadece durur/titrer. | P2 (ölçü aracı), P8 (görsel şarj çubuğu ile eşleşsin) |
| Bırakma | osuruk s/m/l, şarja göre boy | Kalsın (deneme). Aynı boyda iki kayıt arasında rastgele seçim zaten var; ek olarak ±1 yarım ton rastgele pitch. Osuruk açıkken ayrıca bir "whoosh" eklenmesin. | P3, P4 |
| Havada | yok | Ses yok önerilir (uçuş kısa; iniş sesini maskelemesin). İsterse çok hafif rüzgâr, mesafeyle uzayan. | P4 |
| Normal iniş | `land` 0.7 | Tek tok "pat" (lastik terlik/çatı kiremidi); her inişte ±1 yarım ton, ±2 dB çeşitleme; 2–3 varyant. Tonal değil (tonal = perfect'e ayrılsın). | P3; P1'in ayırt ediciliği için |
| Kenara iniş (az kalsın) | ayrım yok | Normal "pat" + kısa sendeleme/kiremit kayması tıkırtısı veya amcanın kısa "hıh" nefesi. Tonsuz ve komik. Haptik: çift kısa titreşim. | P5, P8 |
| Tam merkez (perfect) | ayrım yok | **Tonlu tek nota** (çan/zil, ör. bakır çay kaşığı-bardak "ting" sentezi — yerel, dinî motif değil). Normal "pat"ın üstüne bindirilir. Görsel halka/parlama ile eşleşmeli. | P1, P7, P8 |
| Ardışık merkezler (seri) | yok | Her ardışık perfect'te nota **bir basamak yükselir** (majör/pentatonik gamda; 8 basamakta oktav tamam → sonra tavanda kal veya yeni oktavda üstüne akor ekle). Seri bozulunca bir sonraki perfect kök notaya döner; bozulmada ayrıca "düşüş" sesi gerekmez. Kural/puan değişmez, yalnızca sunum. | P1 (Stack, 跳一跳 puan merdiveniyle örtüşür) |
| Birden fazla kule aşma | `multi` 0.6 | Kalsın; aşılan kule sayısı kadar hızlı ardışık kısa nota ("tı-tı-tı") veya tek ses + kule başına bir yarım ton yüksek. Perfect gamıyla aynı tını ailesinde ama farklı enstrüman olsun ki karışmasın. | P1, P3 |
| Yeni rekor | `record` 0.55 | Oturum başına **bir kez**, rekor geçildiği anda kısa bir stinger (2–3 notalık yükselen motif); sonraki her ek puanda tekrar çalmasın. Nadir olduğu için en "büyük" ses bu olabilir (Peggle Fever'ın küçük ölçekli karşılığı). | P6, P4 |
| Durak/istasyon (rekor/durak) | `record` ile aynı dosya | Rekordan ayrıştırılmalı: durak için uzak vapur düdüğü (zaten `horn_far` aynı kayıt) daha anlamlı; rekor için tonal stinger. Aynı dosyanın iki anlamı taşıması okunabilirliği düşürür. | P1/P8 (anlam ayrımı) |
| Düşüş | `fall` 0.45 | Kısa, aşağı inen glissando (yükselen=başarı, inen=düşüş; Mario dilinin tersi) + Flappy tarzı slapstick. Uzun tutulmasın; ardından terlik sesi geliyor. | P5; MTO glissando semiyotiği |
| Oyun sonu (terlik + cam) | `terlik` 0.7 | Kalsın; komik ve özgün. Düşüş ile terlik arasına kısa sessizlik (~100–200 ms) koymak vuruşu güçlendirir. Terlik varyantları (2–3) uzun vadede tekrar yorgunluğunu azaltır. | P5, P3 |
| Tekrar dene (retry) | yok | Çok kısa, nötr bir "tık" ya da hiç ses. Hızlı yeniden başlamayı yavaşlatan jingle olmasın. | P4 |
| Müzik | yok | Ekleme önerilmez (kullanıcının kendi müziğiyle `mixWithOthers` karışıyor; tür örnekleri çoğunlukla müziksiz/ambiyans). Eklenirse: skill'e göre ayrı Music bus + SFX'ler sırasında duck; Alto'daki gibi sakin ambiyans tipi. | Skill (ducking), P4 |
| Mahalle tepkileri (kapalı) | kapalı | Açılırsa yalnız **nadir** anlara bağlanmalı (ör. uzun seri ya da rekor), her inişe değil; düzey 0.3–0.4 doğru. | P4, P6 |

Ek teknik notlar (motor-bağımsız skill kurallarından):
- Pitch çeşitlemesi expo-audio'da oynatma hızıyla (`playbackRate`/`setPlaybackRate`, sürüme göre) yapılabilir; hız değişimi süreyi de değiştirir, ±1 yarım ton (~%6) için sorun olmaz. Perfect gamı için ise her basamağa ayrı önceden sentezlenmiş WAV (8 dosya) daha güvenilir; 2'li havuz mantığı korunur. (API adını kodda doğrulamadım.)
- Tüm yeni dosyalar -18 LUFS civarında ve ≤ -1 dBTP normalize edilsin; düzeyleri `VOLUME` tablosundan değil kategori çarpanıyla (SFX / ambiyans / mahalle) yönetmek skill'in "bus" kuralına en yakın çözüm.
- Ölç-sonra-dinle: 2–5 dakikalık bir oyun kaydının sesini `ffmpeg -af ebur128=peak=true` ile ölçmek; sonra kullanıcıya telefon hoparlörü + kulaklıkla dinletmek.
- İçerik kuralları: önerilerde ezan/dinî motif, Arapça ünlem, film/karakter adı yok. "Ode to Joy" yalnız örnek olarak anıldı; Byzantion'da kullanılması önerilmez.

### Gaps
- Ayrık şarj basamaklarının (跳一跳) sürekli glissandodan daha iyi isabet sağladığına dair kontrollü kanıt yok; yalnızca oyuncu rehberleri. A/B ile denenmeli.
- Perfect zincirinin kaç basamakta tavana vurması gerektiği için kaynak yok; tasarım kararı.
- expo-audio'nun mevcut sürümünde oynatma hızı/pitch düzeltme davranışı bu çalışmada doğrulanmadı.
- Byzantion'daki "kenara iniş" ve "tam merkez" algılamasının oyun kodunda olup olmadığı kontrol edilmedi (yalnız sfx.ts okundu); yoksa yalnız sunum amaçlı bir eşik eklemek gerekir, puan kuralı değişmeden.
