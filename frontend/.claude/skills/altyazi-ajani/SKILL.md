---
name: altyazi-ajani
description: Byzantion tanıtım videosuna (Reels/TikTok/Shorts) Türkçe altyazı ve gönderi metni yazdırır. Kullanıcının beğendiği örneklerden ses alır, iki bağımsız yazardan 30+ aday üretir, ayrı bir yargıçla yapay/çeviri kokanları eler, en iyi 5'i sunar; seçileni kurgu2.py ile videoya basar. "altyazı yaz", "videoya yazı", "caption" isteklerinde kullan.
---

# Altyazı ajanı (Byzantion)

Kullanıcı 18 Ara'da dört tur altyazıyı reddetti: "ilkokul çocuğu gibi", "ingilizceden çeviri gibi", "yapay zeka anlatımı". Bu ajan bu yüzden var. Kalite **örneklerden** gelir: `ornekler.md` boşsa önce kullanıcıdan örnek iste, kendin uydurma.

## Adımlar
1. **Oku:** `ornekler.md` (sesin kaynağı), `redler.md` (benzeme), ilgili videonun olay akışı (`ai_review_evidence/VIDEO-*/olaylar.tsv`, kurgu betiği) ve 6–10 kare (ffmpeg, scratchpad'e).
2. **Sahne notu yaz** (`sahne.md`, iş klasörüne): saniye saniye ekranda ne var, espri hangi anda patlayabilir, yazı hangi aralıkta boş yere düşer (oyunun kendi bildirimleri: durak levhası, kedi bildirimi, "Tam isabet ×N", "Tutuklusun!" balonu).
3. **Üret — iki bağımsız yazar, birbirinin çıktısını görmeden:**
   - Claude alt ajanı ve Kıvılcım (`codex exec`, yalnız metin; görsel çağrısı değil).
   - Brif: `yazar-brif.md` + `ornekler.md` + `redler.md` + `sahne.md`. Her yazar 15–20 aday; tek parça ve iki parçalı (başta / espri anında) karışık.
   - Yazara Türkçe düşündürme yerine önce espriyi kurdur, sonra Türkiye'de birinin gerçekten yazacağı biçime soktur (kelime çevirisi yasak).
4. **Ele — ayrı yargıç** (üretenlerden biri olmasın): `yargic-brif.md` ile her adaya 1–10 ve tek satır gerekçe. Elenme nedenleri: çeviri kokusu, kitap dili, imge/benzetme, kelime oyunu, reddedilenlere benzerlik, sahneyle bağsızlık, yasak içerik. Yargıç kör değerlendirir (hangi yazarın yazdığını bilmez).
5. **Sun:** en iyi 5, her birinin yanında hangi anda çıkacağı. Gerekçe uzatma. Kullanıcı yazmak isterse onun metnini olduğu gibi kullan.
6. **Bas:** `python3 ai_review_evidence/VIDEO-DENEME-2026-12-18/kurgu2.py altyazi.json` (biçim aşağıda). Kareleri kontrol et (çakışma, taşma), videoyu SendUserFile ile gönder.
7. **Öğren:** kullanıcının seçtiğini `ornekler.md`'ye "seçildi", reddettiklerini sözüyle birlikte `redler.md`'ye ekle. Commit et.

## altyazi.json
```json
[{"metin": "…", "bas": 9.8, "bit": 12.35, "y": 330},
 {"metin": "…", "bas": 12.35, "bit": 14.75, "y": 1530}]
```
`bas`/`bit` çıktı videosunun saniyesi; `y` 1080×1920 karede yazı kutusunun üstü (330 üst bant, 1530 alt bant).

## Kısıtlar
Oyunun içerik kuralları (GAME_STUDIO.md): din/Arapça ünlem, siyaset, gerçek marka ya da kişi, film/karakter adı yok; müstehcen ve küfür yok; teyze, kapıcı, muhtar, martı, vapur yok; gaz/osuruk yalnız Amca. Paylaşım kullanıcının elinde; ajan hiçbir yere göndermez.
