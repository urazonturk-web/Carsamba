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

## Değişiklik (aynı gün) — papağan yalnız düşüşte ayrılır
Kullanıcı: "korsan papağanla beraber zıplasın ama kuleye varamayıp aşağıya düşerken papağan omzundan ayrılıp uçmaya devam etsin korsanla beraber düşmesin".
- Aşırı basışta papağan artık omuzda kalır (ses kısılır, yazı "Sesi kısıldı! 🦜").
- Düşüş başladığı an (dusus 0→1, ayak tüm yüzeylerin altında) papağan omuzdan ayrılır; zamanlı animasyonla 2,2 sn ileri/yukarı uçar, son 0,4 sn söner. Oyun bitince kare döngüsü durduğu için kare döngüsü değil withTiming kullanıldı.
- Düşüş kareleri zaten papağansız; papağansız uçuş kareleri gereksiz kaldı: korsan-yalniz-ucus-*.png ve korsan-yalniz.ts kaldırıldı, ChargePoses eski hâline döndü. Kıvılcım sayfası (korsan-ucus-yalniz.png) ve scripts/korsan-yalniz-kes.py burada duruyor; gerekirse betik yeniden keser.
- Kanıt: sim-kayit-2.mp4, mozaik-2.jpg, dusus-an.jpg (19,8–22,8 sn: Korsan düşer, küçük papağan ayrılıp uçar, sonra düşüş sahnesinin büyük papağanı geçer).
- Not: düşüş sahnesinin büyük papağanı (KorsanPapagan) duruyor; ayrılan papağanın kameranın önünden geçişi gibi okunuyor.

## Değişiklik 2 (aynı gün) — her zıplayışta papağan uçar, inişte konar
Kullanıcı: "büyük papağan geçişini kaldır / korsan zıplarken de papağan da uçsun kulenin üstüne varınca omzuna konsun".
- Her zıplayışta (aşırı basış dahil) papağan omuzdan kalkar, Korsan'ın arka-üstünde kanat çırparak izler; Korsan inişe geçince (vy > 0) omza yaklaşır, kuleye inince konar. Uçuşta Korsan papağansız kareler (korsan-yalniz-ucus-1..6, ChargePoses yalniz katmanı geri alındı).
- Düşüş başlarsa papağan bulunduğu yerden 2,2 sn ileri/yukarı uçup söner.
- Oyun sonundaki büyük papağan geçişi (KorsanPapagan) kaldırıldı.
- Kanıt: sim-kayit-3.mp4, mozaik-3.jpg, ucus-an.jpg (12,6–14,9 sn: iki zıplayış, uçuş ve omza konma), dusus-an-3.jpg (20,3–23,3 sn: düşüş, papağan uçup gider, büyük geçiş yok).
