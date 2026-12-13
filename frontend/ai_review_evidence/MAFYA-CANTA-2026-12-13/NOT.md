# MAFYA-CANTA (2026-12-13)

Onay: Kelepçeli çanta "Evet, ilerle" (Oyun yöneticisi aktardı), görseller "Evet, 3 görsel üret". Ek istek: "çantadan çok para dökülsün bir iki tane değil".

## Ne yapıldı
- Kıvılcım 3 sayfa çizdi: mafya-canta-sarj.png (9 şarj karesi, çanta dizden göğse çıkar), mafya-canta-ucus.png (6 uçuş karesi, çantaya sarılır), mafya-canta-parca.png (patlak çanta, 2 banknot, 2 "para kapan" pozu).
- Uçuş sayfasında yarı saydam arka plan lekeleri vardı; ortalama alfası 200 altı bileşenler silindi (*-temiz.png).
- Kesim: scripts/mafya-kes.py + scripts/mafya-canta-kes.py. Çanta ayak hizasını kaydırdığı için pivotX eski karelerin baş konumuna hizalandı (pivot-kontrol.jpg). Düşüş kareleri değişmedi.
- Şarj: gövde çevresinde büyüyen mavi-kırmızı halka, 2,5 Hz yanıp söner (≤3 Hz).
- Aşırı basış: çanta patlar, 32 banknot arkaya-yukarı fışkırıp aşağı dökülür (1,1 sn), patron boş kelepçeyle paraya uzanır. Yazı "Mallar gitti!" 💸. İnince çanta yine kelepçede.
- Düşüş: cama kutu yerine banknot yapışır, adamlar siler.
- Fizik ve puan değişmedi.

## Sim (iPhone 17, Release)
- sim-kayit-1.mp4 / mozaik-1.jpg / an-1.jpg: otomatik oyun, ilk saçılma (paralar öbek kalıyordu; menzil 1.3 → 2.6 büyütüldü).
- sim-kayit-2.mp4 / asiri-1.jpg / patlama-yakin.jpg: elle 3 sn basış. Halka mavi/kırmızı yanıp söndü, çanta patladı, para bulutu arkaya döküldü, "Mallar gitti!" çıktı, inişte çantalı kareye dönüldü.
- dusus-yakin.jpg: düşüşte camda banknot, adamlar siliyor.

## Açık
- Senaryoda "adamlar parayı toplar" deniyordu; şimdilik mevcut silme karesi kullanıldı (yeni çizim gerekir, ayrı onay).
- Siren sesi ses çalışmasına kaldı.
- Kıvılcım: şarj 4–9. karelerde keman kutusu biraz değişik çizilmiş.
