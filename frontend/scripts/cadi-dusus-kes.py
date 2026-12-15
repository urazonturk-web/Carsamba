#!/usr/bin/env python3
"""CADI-DUSUS-2026-12-15: Cadı ters düşüş sayfasını (3 hücre) keser, cadi-dusus-1..3.png yazar, cadi-pozlar.ts'i günceller.

Kare 1: süpürgenin altında ters asılı (süpürge elde). Kare 2-3: baş aşağı çırpınma döngüsü (eller boş).
Ölçek: kare 2'nin boyu eski düşüş karesinin boyuna (860 px) eşitlenir, üç kareye aynı ölçek.
Pivot: figür ortası eski düşüş karesindeki gibi ayak noktasının 679 px üstünde (geçişte zıplamasın); 2-3 asılı kareyle alt kenardan (baş) hizalı.
Kullanım: python3 -I scripts/cadi-dusus-kes.py <cadi-dusus.png> [<yuz/cadi-dusus-yuz.png>]
"""
import importlib.util, os, re, sys
import numpy as np
from PIL import Image

BURASI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("mk", os.path.join(BURASI, "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(mk)
CIKTI = os.path.join(mk.KOK, "assets/characters/cadi")
TS = os.path.join(mk.KOK, "src/game/cadi-pozlar.ts")
ESKI_BOY, ORTA_UST = 860, 679

parcalar = mk.hucreler(sys.argv[1], 3, 1, 3)
olcek = [ESKI_BOY / parcalar[1].shape[0]] * 3
if len(sys.argv) > 2:  # yüz düzeltmesi (yuz/cadi-dusus-yuz.png): 2-3 yüzü de ters çizilmiş yeni kareler
    yeni = mk.hucreler(sys.argv[2], 2, 1, 2)
    parcalar[1:] = yeni
    # Ölçek: baş aşağı sarkan beyaz saçın genişliği asılı karedekiyle aynı olsun (boy eşitlemek kareleri küçültüyordu).
    def sac(p):
        a = p[int(p.shape[0] * 0.65):].astype(int)
        m = (a[:, :, 3] > 128) & (a[:, :, 0] > 200) & (a[:, :, 1] > 200) & (a[:, :, 2] > 200)
        xs = np.nonzero(m.any(axis=0))[0]
        return xs.max() - xs.min()
    olcek[1:] = [olcek[0] * sac(parcalar[0]) / sac(yeni[0])] * 2
satirlar = []
for i, p in enumerate(parcalar, 1):
    q = mk.olcekle(p, olcek[i - 1])
    h, w = q.shape[:2]
    assert 500 < h < 1500 and 300 < w < 1400, (i, w, h)
    Image.fromarray(q).save(os.path.join(CIKTI, f"cadi-dusus-{i}.png"), optimize=True)
    # Üçü de baş aşağı: baş (alt kenar) asılı karedeki yerde kalsın, bırakırken ve çırpınırken kafa zıplamasın.
    if i == 1: alt = round(h / 2 + ORTA_UST) - h
    py = h + alt
    satirlar.append(f'  {{ source: require("@/assets/characters/cadi/cadi-dusus-{i}.png"), w: {w}, h: {h}, pivotX: {w // 2}, pivotY: {py} }},')
    print(i, w, h)

ts = open(TS).read()
yeni, n = re.subn(r"(export const CADI_DUSUS: readonly MafyaPoz\[\] = \[\n)(?:  \{ source: require\(\"@/assets/characters/cadi/cadi-dusus-\d\.png\"\).*\n)+", lambda m: m.group(1) + "\n".join(satirlar) + "\n", ts)
assert n == 1
open(TS, "w").write(yeni)
