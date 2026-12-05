# Byzantion kodundan doğrulanmış gerçekler (2026-12-05, koordinatör kontrolü)

- Sesler `frontend/src/game/sfx.ts` içinde, expo-audio ile; sessiz anahtarına uyar, kullanıcının müziğiyle karışır. Müzik yok.
- Çalan sesler ve anları (`app/index.tsx`):
  - `charge`: basılı tutarken (tek oynatıcı), bırakınca durur.
  - `land` ("tak"): her inişte, normal/kenar/tam orta ayrımı yok.
  - `fart_*`: bırakışta şarj büyüklüğüne göre küçük/orta/uzun (GAZ denemesi, FART_TRIAL açık), inişte kesilir.
  - `multi`: birden fazla kule geçince.
  - `record`: rekor, durak ve başka anlarda ortak; `horn_far` aynı record.wav dosyasının çok kısık hali (uzak vapur düdüğü).
  - `fall`: düşüş / oyun sonu. `terlik`: düşüşten 720 ms sonra terlik cama çarpınca (yeni, 2026-12-05).
  - Mahalle sesleri (ıslık, alkış, panjur, karga, ıııh, hööyt) kodda var ama kapalı (MAHALLE_SES_ON=false).
- Tam ortaya iniş ("Tam isabet!") kodda zaten algılanıyor: yazı + hafif titreşim var, ama ona özel ses YOK (yalnız genel "tak").
- Seslerde perde (pitch) / hız çeşitlemesi yok. expo-audio oynatıcısında `playbackRate` özelliği var (perde kaydırma için kullanılabilir; cihazda denenmedi).
- Kurallar: puan/kule/zorluk değişmez (ses yalnız sunum). Dini motif yok (ezan yok), Arapça ünlem yok, film/karakter adı yok. Sesler bugüne kadar kodla sentezlendi (lisans derdi yok); osuruk sesleri Pixabay lisanslı kayıt.
- Kullanıcının isteği: "bazı tınılar var ki oyun oynarken zihnim oyun oynamak kadar o sesi duymak istiyor" — önce bu tınılarla ilgili araştırma, sonra Byzantion için oynanabilirliği artıracak tınılar/sesler/müzikler.
- Kullanıcı yazılı uzun fikir listelerini daha önce defalarca reddetti; öneriler az sayıda, gerekçeli ve dinlenebilir/denenebilir prototipe dönüşebilir olmalı.
