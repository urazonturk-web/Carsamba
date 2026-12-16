# Ses düzeyi dengeleme (2026-12-16)

Kaynak: teknik editör puanı (`ai_review_evidence/EDITOR-PUAN-2026-12-16/editor-teknik-ses.md`, başlık 6).
Kullanıcı Oyun yöneticisi üzerinden "Evet, başla" dedi. Yeni ses seçilmedi, yeni ses üretilmedi. Tam isabet sesine dokunulmadı.

## Yöntem
- Etkin düzey = dosyanın tümleşik LUFS değeri + 20·log10(koddaki çalma düzeyi). Ölçüm: `ffmpeg ebur128`; kısa dosyalara 2 sn sessizlik eklendi.
- Önce `src/game/sfx.ts` içindeki `VOLUME` tablosu kullanıldı. expo-audio 1,0'dan yükseğe çıkamıyor. Hedefe 1,0 ile ulaşamayan 5 dosya yeniden seviyelendi: kazanç + sınırlayıcı (−1 dBFS). Betik: `seviyele.sh`.
- Hedef bant (LU): zıplama kısa −21, orta −19,5, uzun −18, aşırı basış −17. Düşüş ve rekor −18. Terlik −21. Şarj −20,5. İniş −25; en sık duyulan ses olduğu için kısık kaldı.

## Yeniden seviyelenen dosyalar
| Dosya | Önce LUFS | Sonra LUFS | Tepe önce → sonra (dBTP) |
|---|---|---|---|
| terlik-carpma.wav | −27,0 | −21,0 | −1,8 → −0,4 |
| cadi/cadi-zipla-m.mp3 | −20,8 | −19,5 | −1,5 → −1,1 |
| cadi/cadi-zipla-l.mp3 | −20,8 | −18,0 | −1,4 → −1,2 |
| mafya/mafya-zipla-m.mp3 | −22,5 | −19,6 | +1,5 → −1,0 |
| mafya/mafya-zipla-l.mp3 | −26,4 | −18,2 | +1,5 → −0,9 |

- Mafya dosyalarının 0 dBFS üstündeki tepeleri de sınırlandı (editörün çatırtı uyarısı).
- land.wav da denendi: +6 dB kazançtan yalnız +2,3 LU kaldı, darbe ezildi. Geri alındı; iniş yalnız düzeyle (0,7 → 1,0) yükseltildi.

## Etkin düzey (LU), önce → sonra
| Ses | Önce (düzey) | Sonra (düzey) |
|---|---|---|
| fall (düşüş) | −14,6 (0,45) | −18,2 (0,3) |
| record | −16,7 (0,55) | −18,1 (0,47) |
| charge (şarj) | −18,5 (0,35) | −20,5 (0,28) |
| multi | −23,5 (0,6) | −20,0 (0,9) |
| land (iniş) | −28,0 (0,7) | −24,9 (1,0) |
| terlik | −30,1 (0,7) | −21,0 (1,0, dosya +6) |
| tam isabet | −19,4 (0,7) | değişmedi |
| Amca gaz s1 / s2 | −22,1 / −19,3 | −21,1 / −21,0 |
| Amca gaz m1 / m2 | −20,0 / −19,0 | −19,5 / −19,5 |
| Amca gaz l1 / l2 | −21,9 / −20,9 | −18,0 / −18,0 |
| Papağan s / m / l / kısık | −27,3 / −23,5 / −20,9 / −22,8 | −21,3 / −19,5 / −18,0 / −18,4 |
| Cadı s / m / l / aşırı | −24,3 / −23,9 / −23,9 / −17,6 | −21,2 / −19,5 / −18,0 / −17,0 |
| Dansçı s / m / l / aşırı | −22,8 / −20,4 / −18,4 / −18,4 | −21,0 / −19,5 / −18,0 / −17,0 |
| Mafya s / m / l / aşırı | −23,4 / −25,6 / −29,5 / −16,7 | −21,0 / −19,6 / −18,2 / −16,9 |

- Fark: önce −14,6 ile −30,1 arası (15,5 LU). Sonra −16,9 ile −24,9 arası (8 LU). İniş dışında bütün sesler −16,9 ile −21,3 arasında.
- Mafya ve Amca'da ve diğer karakterlerde artık uzun zıplama kısadan daha yüksek. Cadı'da da kısa, orta ve uzun ayrıldı.
- Ölçümlerim editörün tablosundan 0,5–2 LU sapıyor: o sessizlik eklemeden ölçtü, ben 2 sn ekledim. Sıralama aynı.

## Sınır
Sesleri dinlemedim; değerler ölçüme dayanıyor. Sınırlayıcı terlik ve Mafya uzun sesinde 1–3 dB tepe kırptı. Dinlerken boğuk gelirse geri alınabilir (eski dosyalar git geçmişinde).
