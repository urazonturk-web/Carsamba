#!/usr/bin/env python3
"""MAFYA-TOPLA-2026-12-13: düşüş sahnesinde adamlar camdaki parayı toplar (kullanıcı: "Evet, para toplama görselini üret").
Sayfa 3x1: 1-2 parayı koparıp cebe sokan adam, 3 tomar sayan adam. Hepsi aynı ölçek (gövde boyu 495, eski adam kareleri gibi),
ayaklar altta hizalı, ortak tuval yüksekliği. Kullanım: python3 -I scripts/mafya-topla-kes.py <mafya-topla.png>
"""
import importlib.util, os, sys
import numpy as np
from PIL import Image

BURASI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("mk", os.path.join(BURASI, "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mk)

GOVDE = 495
p = mk.hucreler(sys.argv[1], 3, 1, 3)
s = GOVDE / p[2].shape[0]  # 3. kare: kasketten ayakkabıya, üstte taşan bir şey yok
q = [mk.olcekle(x, s) for x in p]
Hm = max(x.shape[0] for x in q)
adlar = ["adam-topla-1", "adam-topla-2", "adam-say"]
satir = []
for ad, x in zip(adlar, q):
    t = np.zeros((Hm, x.shape[1], 4), np.uint8)
    t[Hm - x.shape[0]:] = x
    Image.fromarray(t).save(os.path.join(mk.CIKTI, f"mafya-{ad}.png"), optimize=True)
    satir.append((ad, x.shape[1] / GOVDE))
assert abs(q[2].shape[0] - 2 * mk.PAD - GOVDE) <= 2  # olcekle kenara PAD ekler
out = (
    "// OTOMATİK: scripts/mafya-topla-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).\n"
    '// MAFYA-TOPLA-2026-12-13 (kullanıcı: "Evet, para toplama görselini üret"): düşüşte adamlar camdaki parayı toplar.\n'
    f"/** Kare yüksekliği / gövde boyu (kaldırılan el ve banknot gövdenin üstüne taşar; ayaklar altta). */\nexport const MAFYA_TOPLA_UST = {Hm / GOVDE:.4f};\n"
    'export const MAFYA_ADAM_TOPLA = [require("@/assets/characters/mafya/mafya-adam-topla-1.png"), require("@/assets/characters/mafya/mafya-adam-topla-2.png")] as const;\n'
    f"/** Genişlik / gövde boyu. */\nexport const MAFYA_ADAM_TOPLA_EN = [{satir[0][1]:.4f}, {satir[1][1]:.4f}] as const;\n"
    'export const MAFYA_ADAM_SAY = require("@/assets/characters/mafya/mafya-adam-say.png");\n'
    f"export const MAFYA_ADAM_SAY_EN = {satir[2][1]:.4f};\n"
)
open(os.path.join(mk.KOK, "src/game/mafya-topla.ts"), "w").write(out)
print(out)
