# Süpürgeli Cadı — "Dönen çalı" (kullanıcının fikri, 2026-12-13)

## Kullanıcının sözü
"basılı tuttuğumuzda süpürgenin çalı kısmı kendi etrafında dönmeye başlasın çok basınca ise ateş yanarak zıplamaya başlasın bu fikri geliştirin"

Kurallar `TUR2-BRIF.md` dosyasında. Özellikle:
- Şaka süpürgeden çıkmalı.
- Eşya karakterden kopuk durmamalı. "Ocakta kazan" bu yüzden reddedildi.

## Geliştirilmiş hâli
**Şaka:** Süpürge pervaneyle uçuyor. Basılı tuttukça çalı dönüyor, fazla zorlarsan sürtünmeden tutuşuyor.

1. **Şarj:** Çalı, sapın ucunda pervane gibi döner.
   - Kısa basış: yavaş döner, çöpler tek tek görünür.
   - Orta basış: bulanık bir daire olur.
   - Uzun basış: çok hızlı döner, çalının uçları turuncu kızarır.
   - Ses: vızıltı, basış uzadıkça tizleşir.
2. **Aşırı basış:** Çalı alev alır, cadı yanan süpürgeyle zıplar.
   - Alev çalının üstünde kalır ve yukarı yanar; arkada iz bırakmaz.
   - Cadı dizlerini karnına çeker.
   - Ekran yazısı: "Yaktın süpürgeyi!"
   - İnişte alev söner. Çalı kara ve yarı yarıya kısalmış hâlde bir sonraki zıplayışa kadar öyle kalır.
3. **Uçuş:** Çalı dönmeye devam eder, inişe doğru yavaşlar, kuleye konunca durur.
4. **Düşüş:** Çalı son bir hızla döner, saptan kopup pervane gibi uçup gider. Cadı elinde çıplak sapla düşer.

## Çizim (tek Kıvılcım çağrısı)
- Ayrı sap ve ayrı çalı.
- Alevli çalı.
- Yanmış, kısalmış kara çalı.
- Dizlerini karnına çekmiş cadı pozu.

Dönme, bulanıklık ve kızarma kodla yapılır.

## Bilinen riskler
- Dönme ekseni.
- Alev kuleleri örtmemeli.
- Alev arkaya giderse gaz ya da egzoz gibi okunur.

## Puanlama (kullanıcı: "editörlere ve kıvılcıma puanlat")
| Değerlendiren | Puan |
|---|---|
| Kıvılcım (`kivilcim-cadi.log`) | 8 |
| Oynanış editörü (`editor-cadi-cali.md`) | 7 |
| Görsel editörü | 6 |
| Mizah/satış editörü | 7 |

## Güncellenmiş hâli
1. **Şarj.**
   - Çalı sapın kendi ekseninde döner.
   - Dönerken kısa basışta kapalı kalır, orta basışta yarım etek gibi açılır, uzun basışta tam disk olur ve uçları kızarır.
   - Ekran düzleminde döndürülürse çatının ve bacağın içinden geçer.
   - Yandan bakınca dönüş tek başına okunmaz. Okutan şey çalının açılması; bu açılma çizilmeli.
2. **Aşırı basış.**
   - Eşikte çalının tepesinde tek bir alev dili belirir.
   - Bırakınca alev dik yanar ve çalının boyunu aşmaz; arkaya yatmaz.
   - Cadı dizlerini karnına çeker, yüzü ciddi kalır.
   - İnişte alev söner. Çalı yarı boyda, kömür grisi ve kor uçlu kalır; saf siyah olursa çatıda kaybolur.
3. **Uçuş.**
   - Çalı arkada disk hâlinde döner.
   - Yaklaşık 0,6 saniyede yavaşlar. Sabit sürede yavaşlar ki iniş noktasını ele vermesin.
4. **Düşüş.**
   - Çalı yalnız gerçek düşüşte kopup fırıldak gibi uçar.
   - Cadı elinde çıplak sapı iki eliyle sürmeye devam eder. Satış için en güçlü kare bu.

**Ekran yazısı:** "Yaktın süpürgeyi!". Alternatifler: "Süpürgeyi de yaktın!", "Süpürge yandı yine!".

## Teknik engel (görsel editörü)
- Çalı şimdi 9 şarj ve 6 uçuş karesinin içine gömülü çizili.
- Önce bu 15 kareden betikle silinmeli. Her kare için sap ucunun konumu `cadi-pozlar.ts` dosyasına yazılmalı.
- Çalının bacakla çakıştığı karelerde elle maske gerekebilir. Bu henüz denenmedi.

## Tek Kıvılcım çağrısı: 7 parça
Kıvılcım'a örnek olarak sarj-4 ve ucus-4 kareleri verilir. İstenecek parçalar:
1. Kapalı çalı.
2. Yarım etek çalı.
3. Disk çalı.
4. Alevli çalı.
5. Yanık, kısa, gri çalı.
6. Çıplak sap.
7. Dizlerini karnına çekmiş cadı; çalı ayrı parça.
