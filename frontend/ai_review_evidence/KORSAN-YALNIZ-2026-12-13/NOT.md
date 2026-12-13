# KORSAN-YALNIZ-2026-12-13 — aşırı basışta papağan Korsan'ı bırakıp uçar

Kullanıcı: "papağan yanına da düşebilir korsanı yalnız da bırakabilir" → editörler (görsel, oynanış, Codex) "uçar" seçti → kullanıcı onayı "Evet, üret" (1 Kıvılcım görseli).
Kıvılcım: 1 üretim (gpt-6.2-sol, high). Girdi korsan-ucus-papaganli.png (oyundaki uçuş sayfası), çıktı korsan-ucus-yalniz.png (1536×1024, şeffaf %70). Kendi notu: 3. ve 6. karede figür ~30 px sola kaymış (kesimde pivot yeniden ölçüldüğü için sorun değil). Karşılaştırma: karsilastir.jpg (üst eski, alt yeni).

Kesim: scripts/korsan-yalniz-kes.py → assets/characters/korsan/korsan-yalniz-ucus-1..6.png, src/game/korsan-yalniz.ts. Ölçek uçuşla aynı (2.1598), pivotlar eski karelere 10–30 px yakın.

Davranış:
- Aşırı basış (mode 2) + Korsan: yalnizSV = 1 → uçuş kareleri papağansız (ChargePoses ikinci tepki katmanı).
- Papağan (mevcut korsan-papagan-1/2 kanat kareleri) omuzdan geriye/yukarı kaçar; Korsan inişe geçince (vy > 0, en az 450 ms sonra) dönüp omza doğru yaklaşır; inişte yalnizSV = 0, papağan omuzda.
- Düşerse uçan papağan gizlenir (düşüş sahnesinin kendi papağanı var). Yeni oyunda sıfırlanır.

Kanıt: sim-kayit.mp4 (45 sn, otomatik oyun), an.jpg (8–11 sn, 6 kare/sn), yakin-1.jpg (havada papağansız Korsan), yakin-2.jpg (papağan dönüyor), mozaik.jpg.
Görülmedi: aşırı basıştan sonra kuleye inen bir zıplayış (kayıttaki aşırı basışlar ıskaladı); omuza konma anı.
