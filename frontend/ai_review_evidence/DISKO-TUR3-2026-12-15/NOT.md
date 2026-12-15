# DISKO-TUR3 / Peruk (2026-12-15)
- Kullanıcı: "başka bir şey bulun dansçı için" → seçim "Peruk (Recommended)" → görsel "Evet, üret".
- Kıvılcım 1 çağrı (brief.md, codex.log): disko-peruk.png 1536×1024 şeffaf. 1-6 kel uçuş (uçuş sayfasıyla aynı sıra), 7-8 kel düşüş, 9 peruk yandan (iç astar görünür), 10 cama yapışmış peruk önden. 11-12 boş (çok düşük opaklık izleri var, kesimde atılır).
- Kıvılcım notu: 7-8'de gözlük var (istenen: orijinal düşüşte yoktu; sorun değil).
- onizleme.jpg.

## Oyuna bağlandı (kullanıcı: "Evet, bağla")
- Kesim: scripts/disko-peruk-kes.py. Kıvılcım hücreleri küçük çizdi; her kel kare afrosu silinmiş eski kareye ölçek+kaydırma taramasıyla oturtuldu (uçuş ölçeği 3,03, düşüş 3,49; örtüşme 0,72-0,88). hizalama.jpg: eski kare soluk, kel kare üstte.
- Şarj: her şarj karesinin afrosu ayrı kırpıldı (disko-afro-0..8), basış uzadıkça kafa tarafından %45'e kadar büyür. sim-sarj-afro.jpg.
- Aşırı basış: peruk kalkışta kafadan ayrılıp yükselir, dönerek aşağı düşer; Dansçı kel karelerle uçar, yazı "Peruğum gitti!". İnişte normal kareler (peruk yerinde). sim-asiri-basis.jpg, sim-kayit.mp4.
- Düşüş: kel düşüş kareleri; cama disko topu yerine peruk yapışır, camdaki ışıklar kaldı, süzülen gözlük kaldırıldı (gözlük kel karelerde takılı). sim-otomatik.jpg.
- Atlanan: "inişte peruk kafasına ters oturur" yapılmadı (kel duruş kareleri yok; inişte peruk yerine döner).
- Kabul (2026-12-15): Oyun yöneticisi oturumu kullanıcının sözünü iletti: "Kabul, commit et". Telefona doğrudan kurulum yapıldı (Uraz III, MAFYA_ACIK=1).
