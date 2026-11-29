# UCUS-SAYFA-YAGMUR-2026-11-29 — 6 uçuş karesinin yağmurluklu hâli (önizleme)
Onay: oyun yöneticisi oturumu üzerinden 6 kare için onaylı tek görsel çağrısı. Kıvılcım (codex exec, image_generation) 1 görsel üretti: 1536×1024, 3×2 hücre.
Kıvılcım yine "arka plan şeffaf değil" diyerek kaydetmeden durdu; ham dosya ~/.codex/generated_images/01a22804…/ altından alındı. Gerçekte şeffaf (%73 alfa < 8, köşeler 0).
Girdi: mevcut sayfa (amca-ucus-sayfa.png) + oyundaki yağmur kıyafeti (yagmur-durus: charge-000-yagmur + kasket, yagmur-dusus: amca-dusus-1-yagmur). İstem brief.md.
Kesim: scripts/ucus-sayfa-yagmur-kes.py — UCUS-SAYFA ile aynı (alfa < 8 sıfır, ×2,5 LANCZOS); hiza bacak/ayakkabı bölgesinde (alt %38) alfa farkı en küçük (hizalama.json: fark 0,010–0,025, kayma ≤ 18 px). Tuval özgün karenin tuvali; kasket taştığı için 1, 5, 6. karede tuval üstten 37/7/46 px büyüdü → pivotY o kadar artar, pivotX aynı.
Gözlem (karsilastir.jpg, kırmızı çizgi = pivot): 6 pozda kol/bacak/yüz aynı; mont zeytin yeşili, kapüşonlu, fermuarlı, cepli; kasket kahverengi; eşofman altı ve ayakkabı değişmedi. Ayak tabanları pivot çizgisinde.
