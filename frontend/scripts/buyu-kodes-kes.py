#!/usr/bin/env python3
"""BUYU-KODES-2026-12-23: Cadı kristal küre yüzü, küre camı; Mafya kodes patronu (2 poz) ve hücre zemini.
Kullanım: python3 -I scripts/buyu-kodes-kes.py  (kaynak: ai_review_evidence/BUYU-KODES-2026-12-23)
"""
import os
from PIL import Image, ImageChops, ImageDraw, ImageFilter
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
S = os.path.join(K, "ai_review_evidence/BUYU-KODES-2026-12-23"); C = os.path.join(K, "assets/characters")
def yaz(im, yol, **k):
    im.save(os.path.join(C, yol), **k); print(yol, im.size, os.path.getsize(os.path.join(C, yol)) // 1024, "KB")

# Yüz: alt %20 yumuşakça söner (gövde küre dibinde kaybolsun).
y = Image.open(f"{S}/cadi-yuz/cadi-yuz.png").convert("RGBA"); W, H = y.size
m = Image.new("L", (1, H), 255)
for i in range(int(H * .8), H): m.putpixel((0, i), int(255 * (1 - (i / H - .8) / .2)))
y.putalpha(ImageChops.multiply(y.getchannel("A"), m.resize((W, H))))
yaz(y, "cadi/cadi-kure-yuz.webp", quality=90, method=6)

# Küre camı: ortası boş mor karartma + iki cam parlaması. Ekrana gerilir.
W, H = 660, 1434
cam = Image.new("RGBA", (W, H), (24, 8, 44, 255)); mk = Image.new("L", (W, H), 255)
ImageDraw.Draw(mk).ellipse((-40, H * .12, W + 40, H * .12 + W * 1.55), fill=0)
cam.putalpha(mk.filter(ImageFilter.GaussianBlur(26)))
p = Image.new("RGBA", (W, H), (255, 255, 255, 0)); d = ImageDraw.Draw(p)
for a, b in ((200, 250), (258, 266)): d.arc((18, H * .14, W - 18, H * .14 + W * 1.45), a, b, fill=(255, 255, 255, 190), width=16)
cam.alpha_composite(p.filter(ImageFilter.GaussianBlur(3)))
yaz(cam, "cadi/cadi-kure-cam.webp", quality=90, method=6)

# Patron: iki poz aynı kutuda kalır (gövde kaymasın).
s = Image.open(f"{S}/patron/patron-kodes.png").convert("RGBA")
for i in (0, 1): yaz(s.crop((768 * i, 0, 768 * (i + 1), 1024)), f"mafya/mafya-kodes-{i + 1}.webp", quality=90, method=6)
yaz(Image.open(f"{S}/hucre/hucre.png").convert("RGB"), "mafya/mafya-hucre.webp", quality=88, method=6)
