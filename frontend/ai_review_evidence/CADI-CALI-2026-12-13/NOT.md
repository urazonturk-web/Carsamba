# CADI-CALI (2026-12-13) — Cadı "Dönen çalı"

Onay: senaryo kullanıcının kendi fikri, Oyun yöneticisi aktardı ("Evet, ilet"); Kıvılcım görseli "Evet, üret" (tek çağrı).
Ayrıntılı senaryo: ../KARAKTER-SENARYO-2026-12-13/CADI-DONEN-CALI.md.

## Ne yapıldı
- scripts/cadi-cali-kes.py: 15 karede (9 şarj, 6 uçuş) gömülü çalı renk maskesi ve genişlik profiliyle silindi; elle maske gerekmedi. Bağlama halkası sapta kalır. Her karenin sap ucu src/game/cadi-cali.ts'de (CALI_UC). Kaynak HEAD'deki kareler (betik tekrar çalışır).
- Kıvılcım sayfası cadi-cali.png: kapalı, yarım etek, disk (uçları kızgın), alevli, yanık gri, çıplak sap, dizlerini karnına çekmiş cadı.
- Şarj: çalı sapın ekseninde döner (genişlik titremesi + ayna), basış uzadıkça kapalı → yarım etek → disk.
- Aşırı basış: çalının üstünde dik alev (çalı boyunu aşmaz), cadı dizlerini karnına çekmiş kareyle uçar, yazı "Yaktın süpürgeyi!" 🔥. İnişte alev söner, çalı yanık grisi kalır; sonraki zıplamada normale döner.
- Uçuş: çalı disk hâlinde döner, sabit 0,6 sn'de kapanıp yavaşlar (yörüngeye bağlı değil), kuleye değince durur.
- Düşüş: cama süpürge yerine yalnız çalı fırıldak gibi uçup çakılır.
- Karakter listesi küçük resmi çalılı kare (cadi-liste.png); açıklama "Basılı tutunca çalısı döner. Fazla basarsan yanar."
- Fizik, puan, kamera değişmedi.

## Sim (iPhone 17, Release)
- sarj-elle.jpg: elle uzun basış; çalı ayak dibinde etek gibi açılıp diske dönüyor.
- alev-yakin.jpg: aşırı basış uçuşu, dik alev, dizler karında.
- inis-yanik.png: sol şarj, sağ inişte yanık gri çalı.
- sim-kayit-1.mp4, sim-kayit-2.mp4, mozaik-1.jpg, mozaik-2.jpg, dusus-yakin.jpg: otomatik oyun; düşüşte çalı cama çakılıyor, şapka süzülüyor.
- parca-kontrol.jpg: parçaların karelere oturuşu (betikle bindirme).

## Açık
- Düşüşte "elde çıplak sapla sürmeye devam" yapılmadı: düşüş karelerinde eller panikle açık, sap eklenirse havada asılı durur. Yeni düşüş çizimi gerekir (ayrı Kıvılcım onayı). Çıplak sap parçası (cadi-cali-sap.png) hazır, kullanılmıyor.
- Yere inince cadı eski düzendeki süzülme pozunda duruyor (çalı ona da takılı); bu davranış önceden vardı.
- Şarjda tam diskte çalı çatı düzleminde yatay açılıyor; ayakkabı ucuyla hafif çakışabilir.
