**Kıvılcım · Bağımsız metin incelemesi**

**1. Karar — DÜZELTİP ONAY**

**2. Puanlar**  
Ad ve alt başlık **9/10** · Anahtar kelimeler **6/10** · Tanıtım metni **7/10** · TR açıklama **6/10** · EN açıklama **6/10** · Görsel başlıkları **8/10** · İnceleme notu **7/10**

**3. Gerekli değişiklikler, önem sırasıyla**

1. **TR ve EN açıklama, puanlama** — “Tam ortaya inersen seri başlar, puan katlanır.” / “Land dead centre to start a streak and multiply your score.” → “Art arda tam ortaya in, isabet serisi yap.” / “Land dead centre on consecutive jumps to build a streak.” → Etkin ayarda tam isabet puan kazandırmıyor ve ekrandaki `×` serinin uzunluğunu gösteriyor. [Puan ayarı](/Users/bekirurazonturk/Projeler/Carsamba/frontend/src/game/config.ts:198) · [Seri göstergesi](/Users/bekirurazonturk/Projeler/Carsamba/frontend/app/index.tsx:2829)
2. **TR anahtar kelimeler** — “oyun,tek,dokunuş,atlama,…,arcade” → `basılı tut,atlama,kule,rekor,komik,absürt,eşofman,terlik,iksir,yıldırım,boğaz,arcade,kedi` → Taslak 98 karakter ama 105 UTF‑8 baytı, öneri ise 97 bayt ve oyundaki hareketi daha iyi tarif ediyor. [App Store Connect alan sınırı](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/)
3. **Görseller, iki cihaz** — “05’te ücretli karakterlerde «Seç», 01/03’te ve iPad 02’de geçici çekim paketi” → “05’te gönderim sürümündeki karakter kartından fiyatları kadraj dışında bırakan bir kesit ve okunur «Ek karakterler ve gölge sahnesi ayrı satılır» notu. Diğer karelerde aynı özellikleri gönderim sürümünden, brife uygun anlarda göster.” → Mevcut pano, satın alma akışını test düğmesiyle gösteriyor ve beş kare geçici paketten geliyor. [Görsel panosu](/Users/bekirurazonturk/Projeler/Carsamba/frontend/ai_review_evidence/MAGAZA-SAYFASI-2026-12-22/yeni-gorseller.jpg) · [Apple 2.3.2–2.3.3](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata)
4. **Açıklamalar ve görsel 05, gölge** — “KARAKTERLER (ayrı satılır, yalnız görünüş)” / “CHARACTERS (in-app purchases, cosmetic only)” / “Dört karakter, bir gölge.” → “EK KARAKTERLER VE AMCA’NIN DÜŞÜŞ SAHNESİ (ayrı satılır)” / “EXTRA CHARACTERS AND AMCA’S FALL ANIMATION (sold separately)” / “Dört ek karakter, bir düşüş sahnesi.” → Gölge, yalnız Amca’yla çalışan ayrı bir düşüş sahnesi.
5. **TR ve EN açıklama, bağlantı** — “Üyelik yok. Kişisel veri toplanmaz. İnternet olmadan da oynanır.” / “No account. No personal data collected. Plays offline.” → “Oyun için ayrı üyelik gerekmez. Tek başına çevrimdışı oynayabilirsin. Sıralama, canlı yarış ve güncel hava için internet gerekir.” / “No separate account is needed. Play solo offline. Leaderboards, live races and live weather require an internet connection.” → Bu ifade çevrimdışı kapsamı doğru tarif ediyor ve gönderim paketinde doğrulanmamış veri beyanını metinden çıkarıyor.
6. **TR ve EN açıklama, iksir ve hedef** — “Kırmızı iksir … mavi genişletir.” / “A red potion … a blue one widens them.” → “İksiri kırmızıyken alırsan önündeki kuleler daralır, maviyken alırsan genişler.” / “Collect the potion while it’s red to narrow the towers ahead, or while it’s blue to widen them.” → Tek iksir renk değiştiriyor. “Her gün yeni bir hedef.” / “A new goal every day.” → “Günün hedefindeki durağa ulaş.” / “Reach the day’s target stop.” → Aynı durak ertesi gün yeniden hedef olabiliyor.
7. **TR ve EN açıklama, yarış** — “Game Center: rekor ve haftalık sıralama … 25. kuleye ilk varan kazanır.” / “Game Center: all-time and weekly leaderboards … first to tower 25 wins.” → “Haftalık ve tüm zamanlar sıralamasında arkadaşlarının rekorunu geç. Canlı yarışta 25. kuleye ilk inen kazanır.” / “Beat your friends’ records on the weekly and all-time leaderboards. In a live race, the first player to land on tower 25 wins.” → Mağaza metnindeki marka adını çıkarıyor ve bitiş koşulunu kodla eşliyor.
8. **EN açıklama, açılış** — İlk karakter cümlesi ve sondaki “The game is in Turkish.” → Açılışta “The game is in Turkish.”, ardından “A moustachioed uncle in a tracksuit and slippers jumps across Istanbul’s rooftops.” → Oyunun dili ilk bakışta anlaşılıyor ve karakter tarifi doğal İngilizceye kavuşuyor.
9. **TR ve EN tanıtım metni** — Mevcut iki paragraf → “Amca yine çatıda. Basılı tut, bırak, zıpla. Mafya, Cadı, Korsan, Dansçı ve Amca’nın gölge sahnesi ayrı satılır. Kaç kule geçebilirsin?” / “An uncle in a tracksuit leaps across Istanbul’s rooftops. Hold, release, jump. The mafia boss, witch, pirate and dancer are sold separately. How far can you go?” → İki metin de 170 karaktere sığıyor ve ücretli içeriği açıkça belirtiyor.
10. **İnceleme notu** — “red/blue potions”, kısaltılmış ürün kimlikleri ve “The rest of the game works without Game Center.” → “a colour-changing potion”, `byzantion.karakter.mafya`, `byzantion.karakter.cadi`, `byzantion.karakter.korsan`, `byzantion.karakter.disko` ve “Solo play works without signing in to Game Center.” → İncelemeci doğru mekaniği ve ürünleri doğrudan bulabilir.
11. **İnceleme notu, özel içerik açıklaması** — “it contains light slapstick humour” → “The default character, Amca, has a brief flatulence sound and a cartoon puff when he jumps.” → Özel inceleme notu, mağaza metninde yer almayan efekti incelemeciye açıkça tarif eder.

**4. Olduğu gibi kalması gerekenler**

- TR ve EN adlar, alt başlıklar ve EN anahtar kelimeler. “Basılı tut, bırak, zıpla.” her iki cihazda da ilk görselin başlığı olarak güçlü.
- İksir, yıldırım, 12 kedi, 12 kartpostal ve skor paylaşımı anlatımı. iPhone 07’de Kedi Defteri, iPad 07’de kartpostal albümü ayrı ayrı işe yarıyor.
- İnceleme notundaki Türkçe menü etiketleri, gölgeyi görme ve satın alımları geri yükleme adımları, iki cihazla canlı yarış tarifi.

Gönderim paketinde beş satın alımın, iki cihazla canlı yarışın ve canlı hava verisinin çalışıp çalışmadığını **bilmiyorum**. Bu karar metin, görsel pano ve kaynak kod incelemesine dayanıyor.


