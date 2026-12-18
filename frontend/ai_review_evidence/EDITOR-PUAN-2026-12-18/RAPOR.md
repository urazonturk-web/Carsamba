# Byzantion: editör puanları, ikinci tur (18 Aralık 2026)

Beş editör, birbirinden habersiz. Kimse gerçek telefonda oynamadı; teknik-ses editörü sesleri ölçtü ama dinlemedi. "✔" işaretli iddiaları kodda ben de kontrol ettim.

| Editör | 16 Ara | 18 Ara |
|---|---|---|
| Kıvılcım (bütün oyun) | 7,4 | **7,9** |
| Oynanış | 6,7 | **7,0** |
| Görsel | 6,6 | **7,0** |
| Teknik ve ses | 5,7 | **6,7** |
| Mizah ve satış | 6,0 | **6,5** |
| **Ortalama** | **6,5** | **7,0** |

## Neden yükseldi
- Önizle: karakter şakası satın almadan görülüyor (görsel, mizah, Kıvılcım).
- Tam isabet yazısı ve sayacı (oynanış 4,5 → 6).
- Sadeleşen yazılar "insan ağzı" bulundu (mizah, laflar 6 → 7).
- Ses düzeyleri dengelendi, satın alma kayıp riski kapandı, paket 150 MB (teknik 5,7 → 6,7).

## En acil düzeltmeler (editörlerin önerisi)
1. Yıldırım, oyuncu basılı tutarken de çarpıyor; flaş ve titreşim basış anına denk gelebilir (oynanış). ✔ `app/index.tsx` yildirimCak: üstündeyken IDLE ya da CHARGING. Fizik değişmeden küçük bir koşulla düzelir.
2. Yıldırım sesleri kısık; zıplama seslerinin 11–15 LU altında (teknik-ses, ölçüm). VOLUME'da y_ sesleri 1,0'a.
3. Mağaza seti eski: AS/04'te gizli satır, KLIP/02 eski Mafya düşüşü (görsel, iki turdur bekliyor). Yayın beklediği için acil değil.
4. 30 günlük video planının altyazıları reddedilen satırlarla duruyor (mizah).
5. Küçük metin: Amca'nın 💩 etiketi → 💨, Korsan "Sesi kısıldı!" → "Papağan sustu."; İngilizce metinde "pajamas" → "tracksuit" (mizah).
6. Kolay başlangıç yalnız bir derleme bayrağıyla açık; mağaza paketinde unutulursa oyun zor başlar (oynanış).
7. Düşüş sahnesi atlanamıyor (oynanış).
8. Yayın öncesi: OPEN_METEO_FALLBACK true ✔ (`istanbul.ts:72`), .storekit'e dört ürün, yalnız seçili karakterin seslerini yükle (teknik).

## Satışı artıracak (üç editör aynı yöne bakıyor)
- Oyun sonunda ara sıra bir satılık karakterin düşüş şakasını göstermek ("Mafya ile dene"), mevcut Önizle ile (oynanış, mizah).
- Mafya'nın polis anına ses (teknik; yeni ses, onay ister).
- Cadı'nın büyü ekranıyla ikinci bir video (görsel, Kıvılcım).

## Video için editör notları
- Altyazı, oyunun "Mahalle girişi" levhası ve kedi bildirimiyle çakışıyor; alta alınmalı ya da bildirimsiz koşu seçilmeli.
- Dokuz tam isabet art arda "bot" yorumu getirebilir; botun sapması açılmalı.
- 11–12. sn boş an kısaltılmalı; polis yakınlaşmasında banknot kadrajda kalmalı; son 4 sn sessiz; düzey −16 → −14 LUFS.
- Altyazı önerileri: `altyazi-*.md`.

Dosyalar: BRIF.md, ALTYAZI-BRIF.md, editor-{kivilcim,oynanis,gorsel,mizah-satis,teknik-ses}.md, altyazi-*.md, kivilcim.log.
