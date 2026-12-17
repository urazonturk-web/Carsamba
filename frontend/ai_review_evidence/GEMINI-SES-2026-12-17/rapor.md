# Oyun sesleri Gemini'ye dinletildi — 2026-12-17

- Model: gemini-3.5-flash (ücretsiz anahtar, kullanıcı onayıyla; gönderilenler Google eğitiminde kullanılabilir).
- 47 ses, 9 grup, toplam ~26.600 token. Ham sonuç: `gemini-sonuc.json`. Betik: `dinlet.py`.
- Ölçüm: `ffmpeg-olcum.txt` (süre, LUFS, gerçek tepe), `kontrol.py` (baş boşluğu, son 30 ms düzeyi, dalga benzerliği).
- Karakterlerin ne yaptığı modele kısaca anlatıldı; görsel ve oyun akışı verilmedi.

## Gemini'nin söyledikleri, ölçümle kontrol

| İddia | Ölçüm | Sonuç |
|---|---|---|
| Disko s/m/l "birebir aynı ses" | 3 ayrı dosya (MD5 farklı), dalga benzerliği 0,12–0,23 | Yanlış. Aynı ses olmayabilir ama tını benzer olabilir; kulakla dinlenmeli |
| Cadı s/m/l "neredeyse aynı kıkırdama" | Dalga benzerliği 0,07–0,09 | Dalga olarak farklı; tını benzerliği iddiası kulakla dinlenmeli |
| Mafya zıplama = "kağıt hışırtısı, zıplamaya uymuyor" (uygunluk 1–2/10) | s/m/l benzerliği 0,83–0,93 (aynı kaydın kesimleri) | Ses gerçekten hışırtı; ama karakterin para tabancası şakasıyla bilerek seçildi. Model bağlamı bilmiyordu |
| Cadı aşırı basış "ani kesilme" | Son 30 ms −54,7 dB | Yanlış, ses sönerek bitiyor |
| Bulut gürültü "ani kesilme" | Son 30 ms −41,4 dB | Hafif; kısa bir sönüm eklenebilir |
| fart-s2 "baştaki boşluk" | 6 ms | Yanlış, fark edilmez |
| — (Gemini görmedi) | **disko-asiri son 30 ms −27,9 dB** | Gerçekten kesik bitiyor |
| — (Gemini görmedi) | **mafya-asiri tepe +0,8 dBFS** (gerçek tepe +1,1) | Kırpılma riski; −1 dB indirilmeli |

## Gemini'nin dikkate değer zevk yorumları (doğrulanamaz, kulakla karar)

- En iyi bulunanlar: tam isabet marimba merdiveni (8–9/10, "basamaklar düzgün"), terlik çarpması (9), panjur (9), karga (9), land (8, "sık tekrara uygun").
- En zayıf bulunanlar: record.wav ("yeni rekor için sönük", 4/10), disko-asiri ("düşüş için fazla neşeli", 4), fart-m2 ve fart-l2 ("tiz, amcaya uymuyor"), papağan seslerinin tizliği ("uzun oyunda kulak yorar").
- Çok tekrar edip bıktırabilecekler (8–10/10): papağan, cadı ve disko zıplamaları, charge ("tiz, sürekli basılı tutuluyor"), iiih.

## Sonuç

Ölçülebilen teknik iddiaların çoğu yanlıştı (3 yanlış, 1 hafif doğru); gerçek iki teknik sorunu (disko-asiri kesik son, mafya-asiri kırpılma) ffmpeg buldu. Zevk yorumları ise tutarlı ve işe yarar bir ikinci görüş. Rapordaki beklentiyle aynı: ölçümü ffmpeg'e, beğeniyi Gemini'ye bırakmak doğru.
