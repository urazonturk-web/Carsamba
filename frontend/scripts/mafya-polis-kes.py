#!/usr/bin/env python3
"""MAFYA-POLIS-2026-12-16: Mafya düşüşünde iki adam yerine kelepçeli polis (kullanıcı: "polis ise ortadaki olsun").
Sayfanın 2. hücresini (kelepçeyi öne uzatan polis) keser, adam kareleriyle aynı boya (495) ölçekler.
Kullanım: python3 -I scripts/mafya-polis-kes.py <mafya-polis.png>
"""
import importlib.util, os, sys
from PIL import Image

BURASI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("mk", os.path.join(BURASI, "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mk)

GOVDE = 495
p = mk.hucreler(sys.argv[1], 3, 1, 3)[1]
q = mk.olcekle(p, GOVDE / p.shape[0])
assert abs(q.shape[0] - 2 * mk.PAD - GOVDE) <= 2
Image.fromarray(q).save(os.path.join(mk.CIKTI, "mafya-polis.png"), optimize=True)
with open(os.path.join(BURASI, "..", "src/game/mafya-polis.ts"), "w") as f:
    f.write(
        "// OTOMATİK: scripts/mafya-polis-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).\n"
        '// MAFYA-POLIS-2026-12-16 (kullanıcı: "polis ise ortadaki olsun"): düşüşte kelepçeli polis gelir.\n'
        'export const MAFYA_POLIS = require("@/assets/characters/mafya/mafya-polis.png");\n'
        "/** Genişlik / yükseklik. */\n"
        f"export const MAFYA_POLIS_EN = {q.shape[1] / q.shape[0]:.4f};\n"
    )
print(q.shape)
