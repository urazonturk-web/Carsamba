# Yeni sis — Kıvılcım istemi (TASLAK, çağrılmadı) — 2026-12-09

Durum: kullanıcı "Önce istemi göster" dedi. Onay gelmeden Kıvılcım çağrılmaz. Önce normal (yağmursuz gri gün) sürümün 3 katmanı istenir. Kış, kar, sonbahar ve yağmur sürümleri kabulden sonra aynı istemle, yalnız renk satırı değiştirilerek istenir.
Referans görseller: oyun-09.jpg (oyunun Boğaz arka planı ve üslubu), sis-ornek/v2-kare-2sn.jpg (istenen yoğunluk ve yerleşim).

## Ortak istem (her katman için ayrı çağrı)

Bir mobil oyunun arka planı için yatay olarak döşenebilen bir sis katmanı çiz. Oyun sıcak, çizgi film tarzı, kartpostal gibi bir İstanbul manzarası. Sis gerçekçi fotoğraf sisi değil, aynı üslupta yumuşak boyanmış kümeler olsun. Kümelerin kenarları yumuşak ve tüylü olsun, ama kontur çizgisi olmasın. İçlerinde çok hafif bir ton farkı olsun: üstleri biraz daha açık, altları biraz daha gri. Kümelerin arasında tamamen boş, saydam açıklıklar kalsın, böylece sis "yer yer" görünsün.

Renk (normal sürüm): sıcak kırık beyaz ve açık gri (#F3F0EB ile #D9D5CF arası). Mavi ya da mor ton olmasın.

Teknik: PNG, tamamen saydam arka plan, sis yalnız alfa ile. Sol ve sağ kenar kusursuz birleşmeli (yatay döşenebilir). Kenarlarda yatay bir ek yeri görünmesin. Üst ve alt kenarlara doğru sis tamamen sönsün. Yazı, bina, kuş, gökyüzü, güneş olmasın.

## Katmanlar

1. **arka (sis-arka.png):** 2048x768. Boğaz'ın üstünde yatay uzanan, geniş, yassı 6–8 küme. Saydam açıklıklar toplam alanın yaklaşık %35'i.
2. **orta (sis-orta.png):** 2048x640. Kuleler arasından geçecek daha yuvarlak, kabarık 5–6 küme, yoğun merkezli. Açıklıklar alanın yaklaşık %40'ı.
3. **ön (sis-on.png):** 2048x448. İnce, uzun, hafif saydam tül şeritleri, 4–5 parça. En yoğun yeri bile yarı saydam (alfa en çok yaklaşık %70). Açıklıklar alanın yaklaşık %45'i.

## Mevsim satırları (kabulden sonra)
- kış: soğuk beyaz-mavi (#EEF3F7–#C9D4DE), kümelerin içinde çok seyrek küçük kar taneleri.
- kar: daha parlak beyaz, daha yoğun, alt kenarda hafif mavi gölge.
- sonbahar: sıcak bej-gri (#EFE6DA–#CFC3B3), birkaç kümenin kenarında çok küçük kuru yaprak lekesi.
- yağmur: koyu kurşun gri (#C8CCD0–#9EA4AA), daha ağır, altları daha koyu.

## Oyunda kullanım (onaydan sonra, bilgi için)
- Hızlar: arka 10, orta 18, ön 30 pt/sn. Reanimated'de translateX döngüsüyle kayar; kümeler 9–12 sn'de yavaşça "nefes alır" (saydamlık ±%15).
- Sıradaki çatının iniş yüzeyi çevresinde sis maskeyle incelir.
- Şarj sırasında Amca'nın önünde büyüyen nefes açıklığı oluşur (kullanıcı kararı).
- 4 mevsim sürümü gelmeden oyuna bağlanmaz.
