# Cadı "Dönen çalı" — üç editör (2026-12-13)

Okunanlar: CADI-DONEN-CALI.md, TUR2-BRIF.md, editor-oynanis/gorsel/mizah.md, CADI-KAZAN NOT.md ve onizleme.jpg.
Mevcut çizimlere 240 px ve 70 px temas kâğıdında baktım: cadi-sarj-0/4/8, cadi-ucus-1/4, cadi-dusus-1, cadi-supurge.

Çizimlerde görülenler:
- Şarjda (sarj 0–8) süpürge dik duruyor. Cadı onu baston gibi sağ elinde tutuyor, çalı aşağıda ve çatıya değiyor. Şarj boyunca cadı çömeliyor, süpürge yerinde kalıyor.
- Uçuşta (ucus) süpürge yatay. Cadı üstüne oturmuş, çalı arkada, yani sol tarafta.
- Düşüşte (dusus) süpürge yok, eller boş ve açık.
- 70 px'te çalı yaklaşık 8×12 px'lik kahverengi bir leke. Tek tek çöpler seçilmiyor, yalnız lekenin boyu ve rengi okunuyor.
- Önemli: çalı, 9 şarj ve 6 uçuş karesinin içine gömülü çizilmiş. `cadi-supurge.png` ayrı bir dosya ama kodda kullanılmıyor. Ayrı çalıyı döndürmek için önce gömülü çalının bu 15 kareden silinmesi gerekiyor.

---

## OYNANIŞ — 7/10

Gerekçe:
1. Ölçü sessiz oynayan için de okunuyor, yeter ki dönüşle birlikte çalı yana açılsın: dar → geniş etek → kızaran geniş disk. Yalnız dönme hızına ve bulanıklığa kalırsa orta ile uzun basış 8 px'lik lekede ayırt edilmez.
2. Ceza kuleleri örtmüyor. Uçuşta çalı cadının arkasında, kuleler önde. Ayrıca ölçü dik eksende, kuleye doğru uzamıyor. Ancak alev çalının boyunu aşarsa ya da hareket yönüne göre arkaya yatarsa egzoz ve gaz gibi okunur.
3. "Pervane" sözcüğü itiş gücü ima ediyor. Uçuşta dönüşün inişe doğru yavaşlaması yörüngeye ya da hıza bağlanırsa iniş noktasını ele verir, bu gizli avantaj olur. Aynı sebeple oyuncu "pervane beni taşıyor, fizik değişti" de sanabilir.

Güçlendirme:
- Uçuşta dönüş, yörüngeden bağımsız ve sabit sürede sönsün: kalkışta tam hızda, yaklaşık 0,6 sn'de yavaş dönüşe insin. Kuleye değince dursun. Hıza ya da yüksekliğe bağlanmasın.
- Yanık ve kısa çalı, sonraki şarjda da ölçüyü taşımalı. Önerim: rengi saf siyah değil, kömür grisi olsun, uçlarında kor kalsın; yana açılma oranları aynı kalsın. Saf siyah hâli koyu çatılarda kaybolur, ölçü bir zıplama boyunca okunmaz.

---

## GÖRSEL — 6/10

Gerekçe:
1. **Dönme ekseni:** Çalı ekran düzleminde fırıldak gibi dönerse 70 px'te en iyi okunan seçenek olur. Ama şarjda çalı çatıya dayalı, dönerken çatının ve cadının bacağının içinden geçer. Bu yüzden çalı sapın kendi ekseninde dönmeli: şarjda dik eksende, uçuşta yatay eksende. Yandan bakınca bu dönüş yalnız genişlik titremesi gibi görünür. Okunması için merkezkaç etkisi gerekiyor: dönen çalı yere paralel bir etek gibi açılır (cila makinesi görüntüsü). Uçuşta da çalının ucunda dik, ince bir elips disk olur. Bu açılmayı kod çizemez, çizilmesi gerekiyor.
2. **Alev ve yanık çalı:** Turuncu-sarı alev, mor-yeşil-gri cadının yanında 70 px'te çok iyi okunur, renk değişimi kuralını karşılıyor. Yanık kısa çalı yarı boyda ve siyah olunca 70 px'te 4–6 px'lik bir noktaya iner. Kömür grisi ve kor uçlu olmalı, yoksa "çalı kayboldu" diye okunur.
3. **Çizim listesi yetersiz:** Çalı 15 karede gömülü. "Ayrı sap ve ayrı çalı" çizmek tek başına işe yaramaz: alttaki gömülü çalı da görünmeye devam eder. Ayrıca düşüş karelerinde eller boş; "elinde çıplak sap" için sapın el noktasına bindirilmesi gerekir. Kazan denemesindeki gibi karakterden kopuk eşya hatası burada yok, çalı sapa bağlı. Bu iyi.

Güçlendirme:
- Gömülü çalıyı Kıvılcım'a yeniden çizdirmeyin. 15 kareden betikle silin (karakter-kes.py düzeninde, kare başına maske ve sap ucu noktası). Kıvılcım'dan yalnız ayrı çalı parçaları isteyin. Kare başına sap ucu koordinatı `cadi-pozlar.ts` içine yazılır.
- Çalı üç açılma kademesinde çizilsin: kapalı, yarı açık etek, tam açık disk. Bulanıklık ve kızarma kodla bunların üstüne eklenir. Yalnız tek çalı çizip kodla yatay ölçeklerseniz çöpler bozulur, çamur gibi görünür.

---

## MİZAH / SATIŞ — 7/10

Gerekçe:
1. Önerme ciddi yüzle sonuna kadar uygulanmış: süpürgeye pervane takılmış, zorlayınca motor yanıyor, sonunda pervane kopuyor. Bu tatlı değil, kaba bir rezillik. Şaka süpürgeden çıkıyor, kullanıcının şartını karşılıyor.
2. En komik kare düşüş: elde çıplak sopa, çalı pervane gibi kendi başına uzaklaşıyor. Bu videoya konacak kare. İnişteki kısa, kara, yanık çalı ikinci iyi kare; bir sonraki zıplamaya kadar ekranda kaldığı için şaka uzuyor.
3. 79,99 TL'ye sınırda değer. Şarj ve uçuşta Korsan kadar karakterli bir eşlikçi yok, yalnız dönen bir parça var. Güç, ceza ile düşüşün birleşiminden geliyor. "Yaktın süpürgeyi!" düz, sokak ağzı ve 3 sözcük, kurala uyuyor. Ama suçu oyuncuya atıyor ve kuru kalıyor.

Güçlendirme:
- Ekran yazısı önerileri: "Süpürge yandı yine!" ya da "Çalı tutuştu!". "Yine" sözcüğü bunun cadının başına hep geldiğini ima ediyor, şakayı karaktere bağlıyor. "Yaktın süpürgeyi!" de kalabilir; zayıf değil, yalnız düz.
- Aşırı basış anında cadı yüzünü buruşturup çalıya bakmasın, ileri baksın. Hiç umursamıyormuş gibi yüzünü bozmadan yanan süpürgeyle fırlasın. Bu "ciddi yüz" kuralını karşılar. Dizlerini karnına çekme pozu bu ifadeyle çizilsin.

---

## Ortak öneri

**Kısa hâl**
1. **Şarj:** Süpürge dik duruyor, çalı sapın ekseninde dönüyor. Basış uzadıkça çalı yere paralel bir etek gibi açılıyor: kapalı → yarı açık → tam açık disk. Uzun basışta uçlar turuncu kızarıyor. Vızıltı tizleşiyor.
2. **Aşırı basış:** Çalı tutuşuyor. Alev yalnız çalının üstünde, dik ve çalı boyunu aşmadan yanıyor, arkaya yatmıyor. Cadı dizlerini karnına çekip yüzünü bozmadan fırlıyor. Ekran yazısı "Yaktın süpürgeyi!" ya da "Süpürge yandı yine!". İnişte alev sönüyor. Çalı yarı boyda, kömür grisi ve kor uçlu kalıyor, bir sonraki zıplamaya kadar öyle. Yanık çalı ile de ölçü aynı çalışıyor.
3. **Uçuş:** Çalı arkada dik bir disk hâlinde dönüyor. Dönüş yörüngeden bağımsız, sabit sürede yavaşlıyor, kuleye değince duruyor.
4. **Düşüş:** Çalı son bir hızla dönüp saptan kopuyor ve fırıldak gibi uzaklaşıyor. Cadının elinde çıplak sap kalıyor.

**Kod ve betik işi (Kıvılcım değil):**
- 9 şarj ve 6 uçuş karesinden gömülü çalıyı silmek.
- Kare başına sap ucu noktası.
- Dönme, bulanıklık, kızarma ve yavaşlama.
- Düşüş karelerinde elin noktasına sap bindirmek.

**Tek Kıvılcım çağrısı (ek: cadi-sarj-4.png ve cadi-ucus-4.png, stil ve boy için):**
1. Kapalı çalı. Bugünkü çalının sapsız hâli, bağı görünür.
2. Yarı açık çalı. Yandan, yere paralel açılmış bir etek.
3. Tam açık çalı. Yandan geniş, yassı bir disk, çöpler ışın gibi.
4. Alevli çalı. Kapalı hâl, üstünde dik yanan turuncu-sarı alev, alev çalının en çok 1,5 katı boyda.
5. Yanık çalı. Yarı boyda, kömür grisi, uçlarında kor.
6. Çıplak sap. Ucunda kopuk bağ ipi.
7. Dizlerini karnına çekmiş cadı. Süpürgenin üstünde, yüzü ciddi, ileri bakıyor. Bu pozda da çalı ayrı parça olarak çizilmeli.
