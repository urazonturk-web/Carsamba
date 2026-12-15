#!/usr/bin/env python3
"""CADI-DUSUS-2026-12-15: Cadı ters düşüş sayfasını (3 hücre) keser, cadi-dusus-1..3.png yazar, cadi-pozlar.ts'i günceller.

Kare 1: süpürgenin altında ters asılı (süpürge elde). Kare 2-3: baş aşağı çırpınma döngüsü (eller boş).
Ölçek: kare 2'nin boyu eski düşüş karesinin boyuna (860 px) eşitlenir, üç kareye aynı ölçek.
Pivot: figür ortası eski düşüş karesindeki gibi ayak noktasının 679 px üstünde (geçişte zıplamasın); kare 3 kare 2'yle alt kenardan (baş) hizalı.
Kullanım: python3 -I scripts/cadi-dusus-kes.py <cadi-dusus.png>
"""
import importlib.util, os, re, sys
from PIL import Image

BURASI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("mk", os.path.join(BURASI, "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(mk)
CIKTI = os.path.join(mk.KOK, "assets/characters/cadi")
TS = os.path.join(mk.KOK, "src/game/cadi-pozlar.ts")
ESKI_BOY, ORTA_UST = 860, 679

parcalar = mk.hucreler(sys.argv[1], 3, 1, 3)
s = ESKI_BOY / parcalar[1].shape[0]
satirlar = []
for i, p in enumerate(parcalar, 1):
    q = mk.olcekle(p, s)
    h, w = q.shape[:2]
    assert 500 < h < 1400 and 300 < w < 1400, (i, w, h)
    Image.fromarray(q).save(os.path.join(CIKTI, f"cadi-dusus-{i}.png"), optimize=True)
    # 2 ve 3 baş aşağı: baş (alt kenar) aynı yerde kalsın, çırpınırken kafa zıplamasın.
    py = round(h / 2 + ORTA_UST) if i < 3 else h + alt2
    if i == 2: alt2 = py - h
    satirlar.append(f'  {{ source: require("@/assets/characters/cadi/cadi-dusus-{i}.png"), w: {w}, h: {h}, pivotX: {w // 2}, pivotY: {py} }},')
    print(i, w, h)

ts = open(TS).read()
yeni, n = re.subn(r"(export const CADI_DUSUS: readonly MafyaPoz\[\] = \[\n)(?:  \{ source: require\(\"@/assets/characters/cadi/cadi-dusus-\d\.png\"\).*\n)+", lambda m: m.group(1) + "\n".join(satirlar) + "\n", ts)
assert n == 1
open(TS, "w").write(yeni)
