# TEKNİK editör — Mama ve Haraç (mevcut kodla en ucuz uygulanış)

1) FİKRİN EN İYİ HALİ
Havadaki mama, kurukafanın birebir kopyası olur: `src/game/mama.ts` içinde `mamaAfter(seed,id)` (skullHash ile, tohum akışına dokunmadan), konum `skullPoint(a, b, PH/2, W, lift)` ile iki kule arası yayın tepesinde; toplama, frame callback'in AIRBORNE dalında kurukafa bloğunun yanına eklenen `skullTouches(mamaX, mamaY, r, gövde dikdörtgeni)` testiyle yapılır — yörüngeyi yalnız okur, fiziğe dokunmaz; "uzun zıplayış" mamasını `id → id+2` aralığına koymak için yine `skullPoint(a, c, …)` yeterli. Çatı maması toplama değil sayaçtır: onLanding'de `mamaKule(seed, landedId)` doğruysa `mamaRef += 1`. Kule kedisi yeni sprite gerektirmez: TEKIR_POZ 0 (oturma) / 7 (uyuma) pozları, kediDurum'un `rehberId` mantığı yerine sabit `harcKule(seed,id)` listesindeki kulelere kurukafa gibi deterministik yerleşir (durak kulelerinden kaçınılır, isStopTower). Haraç anı onLanding'de `gained` hesaplanmadan hemen önce tek dal: `landedId` haraç kulesi ise `mamaRef>0 ? (mamaRef--, bonus ekle, kedi poz 3 + kalp) : (gained=0 ya da bonusu kes, poz 1 sırt dönme, toast)` — puan formülü (CONFIG) değişmez, yalnız ek terim eklenir.

2) İKİ YARATICI SIÇRAMA
- TEK KAYNAK — Mama, kurukafa ve haraç kulesi aynı `skullHash` tohum ailesinden üretilir. — Meydan okumada iki oyuncu aynı mamaları görür; adalet hissi.
- DEFTER BAĞI — Doyurulan kule kedisi mevcut "Kediler 9/12" defterine storage anahtarıyla yazılır (kartpostal kodunun aynısı). — Koşular arası birikim bedava gelir.

3) TEK DOKUNUŞTA KARAR
Mamanın yükseklik `lift` değeri basış süresini belirler; oyuncu "daha uzun basarsam mamaya değer ama kuleyi aşar mıyım" diye tartar.

4) TUZAK
Kurtarış bloğu (index.tsx ~3488, kediHak) açık kalırsa kural çelişir; kullanıcı kurtarışı reddetti, bu dal kapatılmalı ve rehberId peşinden gelme ile kule kedileri karışmamalı (ayrı SV).

5) TERCİHİN
Kullanıcının fikri: kurukafa altyapısıyla 2-3 günde (1 gün mama + toplama, 1 gün haraç kulesi + onLanding, yarım gün defter/kanıt videosu) güvenle biter.
