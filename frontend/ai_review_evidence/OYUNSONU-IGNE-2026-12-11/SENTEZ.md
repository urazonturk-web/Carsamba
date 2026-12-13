# OYUNSONU-IGNE — oyun sonunda iğneleme, rekor ve arkadaş geçince övgü (2026-12-11)

Kullanıcı: "game over olunca insanı sinir eden şeyler olmalı … beceremedin anlamı taşıyan düzeyli aşağılamalar … arkadaşını geçince ya da kendi rekorunu geçince güzel şeyler söylesin."

Kaynaklar: Claude görüşü + Kıvılcım (gpt-6.2-sol, high, 1 çağrı): `codex-soru.md`, `codex-1.log`. Kod yazılmadı.

## Ortak sonuç (iki görüş aynı yerde buluşuyor)
**Fikir yapılabilir, ama şartlı.** Laf hamleye vurursa "bir tur daha" dedirtir. Düşüş haksız geliyorsa aynı laf oyunu sildirir.

## 1. Kızdırma tutundurur mu?
- Bilinen iki tür işe yarıyor: (a) cezalandırıcı tırmanış oyunu, anlatıcı kuru kuru alay eder, düşüş bir sahneye döner; (b) çok zor hassas platform oyunu, ölüm anında hata açıkça görünür, yeniden deneme anında başlar.
- İkisinde de ortak şart: oyuncu **neden** düştüğünü bilir ve "benim hatam" der. Laf, haksızlık hissinin üstüne gelirse kapattırır.
- Kıvılcım: anlık "bir tur daha"yı artırabilir; ertesi gün geri dönüşü artırdığı varsayılmamalı, ölçülmeli.
- Claude: kısa, çok tekrarlanan oyunlarda ilk 1–3 oyun en hassas yer. Yeni oyuncu henüz Amca'yı sevmeden iğne yerse en kolay orada siler.

## 2. "Düzeyli aşağılama" sınırı
- Laf **o atlayışa** vurur, oyuncunun kendisine değil. "Bu atlayış kötüydü" olur; "sen beceriksizsin" kalıcı damgadır, sınırın dışında.
- Amca'nın ağzından, huysuz ihtiyar tonuyla, tek satır. İkinci tekil şahıs ("sen") kullanılabilir.
- Laf mümkünse bilgi taşısın: "kısa bastın / fazla bastın" zaten ölçülüyor (kapalı `fallMsg`: "Az bastın!" / "Fazla bastın!"). İğne + neden birlikte gelirse düşüş adil hissedilir.
- Küfür, argo, görünüş, zekâ, yaş, cinsiyet üzerine laf yok.

## 3. Sıklık
- Her düşüşte değil. Öneri: uygun düşüşlerin yaklaşık üçte birinde, iki oyun üst üste değil.
- "Uygun düşüş": belirgin ıskalama ya da art arda hızlı düşüşler (ör. 3 kısa oyun üst üste). Rekora 1–3 kule kala düşüşte iğne yok; orada oyuncu zaten kızgın.
- İlk 3 oyunda hiç yok.
- Kapatma: ayarlarda tek anahtar ("Amca sussun"). Varsayılan açık. Deneme önce yalnız `EXPO_PUBLIC_*` bayrağıyla açılır.

## 4. Apple riski
- 1.1.1 kişiyi küçük düşüren kötü niyetli içeriği kapsar. Hamleye dönük kuru alayda ret riski düşük; tekrarlanan kişisel aşağılamada yükselir.
- Yaş anketinde bu mizah "Profanity or Crude Humor" sayılabilir: seyrek → 9+, sık → 13+. Seyrek tutmak dereceyi korur.
- Arkadaş adı geçen satırda iğne olmaz (bir gerçek kişiyi aşağılamak gibi okunur). Arkadaş adı yalnız övgüde geçer.

## 5. Övgünün tonu
- Kısa ve içten; Amca överken de huysuzluğunu bırakmaz ama alay etmez.
- Rekor: oyuncu kendi çıtasını aştı. Arkadaş geçme: sıralamayı değiştirdi.
- İkisi aynı turda olursa tek övgü (arkadaş geçme öncelikli).

## Ton kalibrasyonu (yalnız 3 örnek)
- Düşüş: "Bu atlayışa kaldırım bile fazla."
- Rekor: "O rekoru söktün attın."
- Arkadaş: "Arkadaşını geçtin, bileğine sağlık."

## 6. Mevcut metinler bu fikre ne kadar uyuyor?
- **Lakap** (`src/game/amcaSesi.ts`, açık): "paspasta kalan", "freni tutmayan", "terliği ısınmayan" zaten hafif iğne. Hamleye vuruyor, kişiye değil. Yeni satır için en uygun yer: lakabın hemen altı ya da lakabın yerine.
- **Sonuç esprileri** (`src/game/copy.ts`, `QUIP_ON=false`): "Düştün. Zaten bekliyordun." gibi. Ton fazla yumuşak ve kuru; kullanıcı "zayıf" dedi. İğne fikri bu boşluğu doldurur, ama metinler yeniden yazılmalı.
- **`fallMsg`** (`app/index.tsx`, `DUSUS_YAZI_ON=false`): "Az bastın!" / "Fazla bastın!" — iğnenin "neden" kısmı olarak yeniden kullanılabilir.
- **Rekor ve arkadaş satırları** (oyun sonu kartı): "Önceki rekor N", "X'i geçtin! · Y'ye 3 kule kaldı" — bilgi veriyor, duygu vermiyor. Övgü bunların yanına tek satır olarak eklenebilir.
- **Hanım ve iç ses** (kapalı): kullanıcı beğenmedi; geri getirilmemeli.

## Kullanıcıya önerilen ilk soru
"Amca lafı kime atsın: kendi kendine söylenir gibi düşüşe mi ('Bu atlayışa kaldırım bile fazla'), yoksa doğrudan sana mı ('Kısa bastın, yine')? Ve ne kadar acı olsun: hafif / orta / sert?"

Ton seçilince: 3–5 satırlık küçük deneme seti, bayrakla (ör. `EXPO_PUBLIC_IGNE=1`), TestFlight arkadaş grubunda birkaç gün; bakılacak: hemen yeniden başlama oranı ve ertesi gün dönüş.

## Kullanıcı cevabı (2026-12-11)
"Bu önerilerinin hiç birini beğenmedim." Neden: **fazla yumuşak** ve **örnek cümleler kötü**.
Yeni yön: her düşüşte laf, kapatma yok; laf doğrudan oyuncuya ve skoruna; sert ama küfürsüz.
Ton denemesi (3 cümle): "Telefonu ters mi tutuyorsun?" / "{N} kule. Ben bunu merdivenle çıkardım." / "Bu skoru kimseye gösterme."

## Kullanıcı cevabı 2 (2026-12-11)
Yalnız "Bu skoru kimseye gösterme" düzeyi kabul; "daha sert olmalı". Ölçü: utandırma + oyunu bıraktırma ekseni.
Daha sert deneme (3 cümle): "Sil bu oyunu. Sana göre değil." / "Rezil oldun, bütün mahalle gördü." / "{N} kule. Ben olsam telefonu denize atardım."

## Kullanıcı cevabı 3 (2026-12-11)
Kabul: "Sil bu oyunu. Sana göre değil." Ret: "Rezil oldun, bütün mahalle gördü" — "çok yapay, yapay zeka yazdığı belli oluyor".
Kural: kısa, düz konuşma, imge/mahalle süsü yok, emir ya da soru kipi.
Deneme: "Git başka oyun oyna." / "Bu neydi şimdi?" / "Bir daha deneme bence."

## Kullanıcı cevabı 4 (2026-12-11)
"Git başka oyun oyna" türü de değil: "sokak ağzı olmalı". Konuşma yazımı (napıyosun), hitap (kardeşim, kanka), küfür yok.
Deneme: "Napıyosun kardeşim ya?" / "Hadi len, sil şunu." / "Sende o iş yok kanka."

## Kullanıcı cevabı 5 (2026-12-11)
"Daha ağır olsun." Doğrudan beceriksizlik + "lan"; Amca'nın kendi adına kızması (oyuncu onu düşürdü). Tavan: küfür ve müstehcenlik yok.
Deneme: "Salak mısın lan?" / "Elin ayağın tutmuyo mu?" / "Rezil ettin beni lan, bırak telefonu."
Risk: sık kullanılırsa yaş derecesi 13+ (Profanity or Crude Humor, sık); küfür olmadıkça 1.1 reddi beklenmez.

## Kullanıcı cevabı 6 (2026-12-11)
"Salak mısın değil istediğim." Çıkarım: hakaret sözcüğü (salak) değil; kabul edilenler gibi küçümseme — "sende yok, bu oyun sana göre değil". Ağırlık sözcükten değil, umursamazlıktan gelsin.
Deneme: "Boşuna uğraşma kardeşim, sende yok." / "Kimse senden bişey beklemiyodu zaten." / "Bu oyun sana fazla gelir kanka."

## Kullanıcı cevabı 7 (2026-12-12) ve uygulama
"Oyun sonu cümleleri güzel olmuş ... çeşitlendirelim, sürekli aynıları dönmesin."
- `src/game/copy.ts`: 22 iğne (küçümseme, sokak ağzı), 6 rekor, 4 arkadaş-geçme cümlesi; havuzun yarısı dolmadan aynı cümle gelmez. Öncelik: arkadaş geçildiyse o, rekorsa övgü, değilse iğne. İlk oyun rekor sayılmaz.
- Açma: `EXPO_PUBLIC_IGNE=1` (deneme bayrağı). Normal TestFlight paketinde kapalı.
- Kanıt: `scripts/test/oyunsonu-sozu.test.mjs` (içerik kuralları, bağlam, 500 seçimde tekrar yok) geçti; simülatör `sim-igne-1.jpg` (bitiş kartında "Bunu ilk kez oynayan da yapar.").
