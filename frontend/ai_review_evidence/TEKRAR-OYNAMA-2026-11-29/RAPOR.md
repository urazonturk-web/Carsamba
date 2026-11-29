# Kedi hangi koşulda "bir daha" dedirtir? — araştırma raporu (2026-11-29)

**Kaynaklar:**
- Codex editörleri (web aramalı): Arda.md, Ada.md, Kivilcim.md.
- Claude editörleri: arastirma.md (kaynak listesi), oyun.md, oyuncu.md, teknik.md.

**Ortak sonuç:** Altı editör aynı yere vardı. Bu üç oyunu tekrar oynatan şey bir ödül sistemi değil. Oyuncu ekranda ne olduğunu anlıyor, hamlesinin sonucunu hemen görüyor ve bir dahakine daha iyisini yapabileceğini hissediyor. Kedinin işi zıplamayı bozmak değil, bu üç duyguyu büyütmek.

## Sekiz koşul (önem sırasıyla)

1. **Anında yeniden başlama.**
   - Örnek: Crossy Road'da ölümden yeni koşuya bir iki dokunuşla geçiliyor.
   - Kedi: Ölümden sonra bekleten bir kedi animasyonu ya da balon olmamalı.
2. **Ölüm oyuncunun suçu olmalı.**
   - Örnek: Flappy Bird'de neden çarptığın belli. Juul'a göre suçu üstlenen oyuncu geri dönüyor.
   - Kedi: Amcayı kurtarmamalı, itmemeli, iniş yerini kapatmamalı.
3. **Ustalık görünür olmalı.**
   - Örnek: Stack'te blok tam oturunca bunu hissediyorsun.
   - Kedi: Temiz bir inişte kulak dikip kuyruk kaldırıyor. Kenara kıl payı inişte irkiliyor.
   - Clark'ın 2009 tarihli Neuron çalışmasına göre "az kalsın" anı, kontrol oyuncudayken oynama isteğini artırıyor. 2019'daki bir deneyde ise ölümle biten kıl payı pişmanlık bıraktı. Bu yüzden kıl payını başarılı inişte göstermek gerekiyor.
4. **Bir kule daha: rekor hedefi.**
   - Kedi: Rekor kulesinde bir kedi oturuyor. Oyuncu her koşuda "kediye kadar gideyim" diyor.
5. **İsteğe bağlı risk ve ödül (Snow Bros).**
   - Örnek: Snow Bros'ta kartopunu hemen atmak yerine bekletip zincir kurarsan büyük ödül geliyor.
   - Kedi zinciri: Kedili kulelere art arda inersen kediler sırayla uyanıp peşinden geliyor. Zincir büyüdükçe ödül büyüyor. Kedili kuleyi kaçırırsan hiçbir şey kaybetmiyorsun.
6. **Tanıdık düzende küçük sürprizler (Mario, Superfrog).**
   - Kedi: Her çatıda farklı, zararsız bir davranış görüyorsun. Biri yıkanıyor, biri tekneyi izliyor, biri tenekeyi yuvarlıyor. Oyuncunun öğrenmesi gereken yeni bir kural yok.
7. **Tanıdık bir yüz ve cezasız geri dönüş (Neko Atsume).**
   - Kedi: Ertesi gün dünkü kedi başlangıç kulesinde küçük bir hediyeyle bekliyor. Kedi defterinde kaç kez karşılaştığınız yazıyor.
   - Oyun sonu kartında gölge bir kedi silueti ve "biri daha uyuyor" satırı çıkıyor.
   - Uğramayan oyuncu cezalandırılmıyor.
8. **Paylaşılacak bir an.**
   - Kedi: Yeni rekordan sonra kediyle amcanın komik bir çatı pozu çıkıyor. Paylaşmak isteğe bağlı.

## Öldürenler (bütün editörler uyardı)

- **Kurtaran kedi:** "Düşen kaybeder" duygusunu siliyor. Tuttum'un neden sarmadığını da bu açıklıyor.
- **Zorunlu hedefler:** Mama, kedi kovalama ya da ayrı tur ana zıplamayı bölüyor.
- **Kuralı değiştiren ya da şansa bağlı kedi:** Ölümü haksız hissettiriyor.
- **Ritmi kesen kedi:** Uzun ya da her seferinde aynı animasyonlar ritmi bozuyor. Basılı tutarken takılma yaratan animasyonlar da öyle.
- **Her kulede kedi:** Kıtlık önemli. Kedi her yerde olursa değeri kalmıyor.

## Önceki önerimle çelişki

"Kedi gücü" (ikinci zıplama, süzülme) ve "başındaki kedi" gibi Mario tarzı güç fikirleri koşul 2 ve 5'le çatışıyor. Bunlar fiziği değiştiriyor ve ölümü oyuncunun suçu olmaktan çıkarabiliyor. Editörlerin önerdiği köprü kedi zinciri: Snow Bros'taki risk ve ödül seçimini veriyor, zıplama kuralı da aynı kalıyor.

## Önerilen ilk deneme paketi

Fizik değişmiyor; yeni kural yalnız koşul 5'te var.

| Parça | Koşul | Maliyet (teknik.md) |
|---|---|---|
| Rekor kulesindeki kedi | 4 | Ucuz. Rekor kulesi kodda `recordFlagId` olarak zaten tutuluyor. |
| İnişe tepki veren kedi: temizde kuyruk, kenarda irkilme | 3 | Ucuz. İniş oranı ve `kenar` değeri kodda var. |
| Kedi zinciri | 5 | Orta-yüksek. Puan kuralına dokunduğu için ayrı onay gerekiyor. |
| Kedi defteri ve "yokken uğramış" | 7 | Ucuz. AsyncStorage kullanılıyor. Bildirim için `expo-notifications` gerekiyor; kurulu değil ve yeni bir native derleme demek, bu yüzden şimdilik yok. |

**Sınırlar:**
- Bunlar araştırmaya dayalı hipotezler; Byzantion'da hiçbiri denenmedi.
- Jetpack Joyride GDC konuşmasının ve Neko Atsume geliştiricilerinin tam metnine ulaşılamadı. Bu iki oyun için basın anlatımı kullanıldı.
- Kodda değişiklik yapılmadı.
