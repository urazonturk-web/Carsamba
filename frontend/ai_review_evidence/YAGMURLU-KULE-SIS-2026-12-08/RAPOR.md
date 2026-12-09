# Paket B raporu: yeni sis, yağmur bulutlu kule, yükseklik farkı, terlik — 2026-12-08

Editörler: Codex (gpt-6.2-sol/high, kareli), Claude oynanış, Claude görsel, Claude mağaza. Hepsine aynı brif verildi (BRIF.md). Tek satırlık liste istenmedi; her biri en fazla 3 gelişmiş fikir ve tek favori yazdı.
Raporlar: codex-fikir.md, claude-oynanis.md, claude-gorsel.md, claude-magaza.md.
Not: Claude editörlerine bekleyiş karesi (sis-bekleyis-cizgisiz.jpg) yanlış klasörden verildi. Bu yüzden sisi oyun-17.jpg üzerinden yorumladılar. Codex kareyi PAKET-B-SIS klasöründe buldu.

## 1. Yağmur bulutlu kule

**Ortak fikir (4 editörün 3'ü): bulut Amca'nın peşine takılır.**
- Bulut iki kule önceden görünür.
- Amca bulutlu kuleye inince bulut kuleden kopar ve 3 zıplama boyunca yalnız onun başına yağar. Kedi bu sırada bir kule geride durur.
- Tam isabetle inerse bulut "pof" diye dağılır, ardından kısa bir güneş huzmesi ya da gökkuşağı çıkar.
- Görsel/mağaza sürümünde puan ve fizik değişmez. Gereken: 3 yeni PNG (gözsüz ve gözlü bulut, ıslak Amca). Yağmur, ayak izi ve huzme kodla yapılır.
- Oynanış editörünün sürümünde her ıslak iniş +1 puan verir. Bu sürüm puan onayı ister.

**Codex favorisi: Oluk Vapuru.**
- Islak çatının oluğunda bir kâğıt vapur bekler.
- Oyuncu bir sonraki zıplama için parmağını bırakınca vapur oluktan aşağı akar ve ince bir düdük çalar. Yarım saniye sonra Boğaz'daki gerçek vapur tok bir düdükle cevap verir.
- Kural, puan ve fizik değişmez. Gereken: küçük görseller ve 2 kısa ses.

**Oynanış favorisi: Kaygan kiremit.**
- Islak çatıda ortadan uzağa inen Amca kenara doğru kayar. Ortadaki su birikintisine (tam isabet) inen kaymaz.
- Fizik, kedi ve puan kuralı onayı ister.

## 2. Yeni sis

Dört editör aynı yöne gitti: tek düz karartma kalkıyor, yerine farklı hızlarda akan 2–3 sis kümesi katmanı geliyor.
- Arka katman: yaklaşık 6–10 pt/sn.
- Orta katman (kule araları): 12–20 pt/sn.
- Ön tül: 22–34 pt/sn.
- Kümeler yavaşça kabarır ve söner; aralarında açık cepler kalır.

**Haksızlık kuralı (Codex, mağaza, oynanış):** sıradaki çatının iniş yüzeyi sisin içinde hep okunur kalır. Zorluğu daha uzaktaki çatıların kaybolması yaratır.

**Şarj ışığı için iki görüş var:**
- Codex: kaldırılsın.
- Oynanış ve görsel: ışık halkası yerine Amca'nın "nefesi" önündeki sisi itsin.

Turuncu kenar çizgisi her iki durumda da kalkar.

**Örnek video:** sis-ornek/yeni-sis-ornek.mp4 (10 sn).
- Gerçek bir oyun karesi üstünde, kodla üretilmiş 3 katman sis akar. Sıradaki çatının çevresinde sis incelir.
- Oyuna bağlanmadı. Gerçek sürümde sis lekeleri Kıvılcım PNG'leri olur; mevsim kuralı gereği 4 mevsim sürümü gerekir, bu Kıvılcım onayı ister.

## 3. Yükseklik farkı (simülasyon sonucu; config.ts değişmedi)

Yöntem: gerçek kod yüklendi (config, stops, jump, landing, procedural-course). Yalnız CONFIG alanları simülasyon içinde geçersiz kılındı. 300 tohum; iniş penceresi ilk 60 tohumla ölçüldü. Betik ve çıktılar: ../YUKSEKLIK-OLCUM-2026-12-08/.

**Bulgu: yükseklik farkı oyun ilerledikçe azalıyor.** Tavan 15. kulede 220 (heightVarEarly), sonda ise 180 (heightVarLate; ZORLUK_KADEMESI kapalı olduğu için etkin dal 180, ilk yazımda yanlışlıkla 250/210 yazılmıştı). Ölçülen ortalama |Δy| 94'ten 79'a düşüyor.

Ortalama |Δy| (pt), kule aralığına göre:

| Seçenek | 15–29 | 30–44 | 45–59 | 60–75 | 60–75'te |Δy|≥150 | 60–75 pencere p10 | Ulaşılamaz |
|---|---|---|---|---|---|---|---|
| Şimdiki (erken 220 → geç 180) | 94 | 89 | 85 | 79 | %13 | 52 ms | 0 |
| A: geç 260 | 102 | 105 | 108 | 109 | %32 | 47 ms | 0 |
| **D: geç 320 (öneri)** | 108 | 116 | 125 | 130 | %40 | 39 ms | 0 |
| B: erken 280, geç 300 | 122 | 124 | 125 | 123 | %38 | 43 ms | 0 |
| C: B + dünya sınırı ±400 | 126 | 127 | 128 | 126 | %39 | 43 ms | 0 |

- 1–14. kuleler (kolay ilk durak) hiçbir seçenekte değişmez.
- **Öneri D.** Tek bir değer değişir (heightVarLate 180 → 320). Fark her durakta artar. Geç bölümde iniş penceresinin en zor %10'u 52 ms'den 39 ms'ye iner.
- **B** eğriyi düz tutar ve 15. kuleden itibaren birden zorlaştırır.
- **C** kamerayı ve dünya sınırlarını etkiler, getirisi çok az. Önerilmez.
- Simülasyon varsayımı: Amca önceki kulenin ortasından zıplar; zar kuralları dahil değil.
- Telefonda denenmedi. config.ts değişikliği kullanıcı onayı ister.

## 4. Terlik istemi
../TERLIK-ISTEM-2026-12-08/ISTEM.md. Kıvılcım çağrılmadı.


## 2026-12-09 uygulama
Kullanıcı: "Evet, D uygula". config.ts etkin dal (ZORLUK_KADEMESI=false) heightVarLate 180 → 320. Değişmiş kodla ölçüm (geçersiz kılma yok): ../YUKSEKLIK-OLCUM-2026-12-08/uygulandi.txt, D.txt ile satır satır aynı. Telefonda denenmedi.
