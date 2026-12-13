#!/usr/bin/env python3
"""KORSAN-YALNIZ-2026-12-13: papağansız uçuş sayfasını keser, src/game/korsan-yalniz.ts yazar.

Kullanıcı: "papağan ... korsanı yalnız da bırakabilir" + "Evet, üret". Aşırı basışta papağan uçar, Korsan havada
bu karelerle görünür. Kesim/ölçek/pivot karakter-kes.py korsan uçuşuyla aynı: ölçek kareler.json'daki uçuş ölçeği,
pivot 1/5/6'da ayak, 2–4'te baş noktasından 1→5 arası doğrusal (aynı kural).
Kullanım: python3 -I scripts/korsan-yalniz-kes.py <korsan-ucus-yalniz.png>
"""
import importlib.util, json, os, sys

BURASI = os.path.dirname(os.path.abspath(__file__))
sayfa = sys.argv[1]
sys.argv = [sys.argv[0], "korsan"]  # karakter-kes.py AD'yi argv'den okur
_spec = importlib.util.spec_from_file_location("kk", os.path.join(BURASI, "karakter-kes.py"))
kk = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(kk)
mk = kk.mk

with open(os.path.join(kk.CIKTI, "kareler.json")) as f:
    s_u = json.load(f)["olcek"]["ucus"]

uq = [mk.olcekle(p, s_u) for p in mk.hucreler(sayfa, 3, 2, 6)]
yuz = [kk.bas(q)[1:3] for q in uq]
piv = [None] * 6
for i in (0, 4, 5):
    fx, fy = mk.ayak(uq[i])
    piv[i] = (fx + mk.ANCHOR, fy)
o1 = (yuz[0][0] - piv[0][0], yuz[0][1] - piv[0][1])
o5 = (yuz[4][0] - piv[4][0], yuz[4][1] - piv[4][1])
for i in (1, 2, 3):
    t = i / 4
    piv[i] = (yuz[i][0] - (o1[0] + (o5[0] - o1[0]) * t), yuz[i][1] - (o1[1] + (o5[1] - o1[1]) * t))

U = []
for i, q in enumerate(uq):
    ad = f"korsan-yalniz-ucus-{i + 1}"
    kk.kaydet(ad, q)
    U.append(f'{{ source: require("@/assets/characters/korsan/{ad}.png"), w: {q.shape[1]}, h: {q.shape[0]}, pivotX: {round(piv[i][0])}, pivotY: {round(piv[i][1])} }}')

# KORSAN_TEPKI ile aynı eşleme; k 1 ve 3 (yerde silkele / oh be) papağanlı kalır (null): papağan inişte döner.
esle = ["null", U[4], "null", U[2], U[1], U[3], U[0], U[2], U[3], U[4], U[5]] + U
assert len(esle) == 17
ts = (
    "// OTOMATİK: scripts/korsan-yalniz-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).\n"
    '// KORSAN-YALNIZ-2026-12-13 (kullanıcı: "Evet, üret"): papağansız uçuş kareleri; aşırı basışta papağan uçar.\n'
    'import type { MafyaPoz } from "./mafya-pozlar";\n\n'
    "/** KORSAN_TEPKI karşılığı (k 1–17); null = papağanlı kare kalır. */\n"
    "export const KORSAN_TEPKI_YALNIZ: readonly (MafyaPoz | null)[] = [\n  " + ",\n  ".join(esle) + ",\n];\n"
)
with open(os.path.join(kk.KOK, "src/game/korsan-yalniz.ts"), "w") as f:
    f.write(ts)
print("ölçek", round(s_u, 4), "pivot", [tuple(round(v) for v in p) for p in piv])
