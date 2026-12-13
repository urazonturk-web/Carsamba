#!/usr/bin/env python3
"""MAFYA-CANTA-2026-12-13: çantalı Mafya kareleri için mafya-kes.py sonrası düzeltme + aşırı basış parçaları.

Kullanıcı: Kelepçeli çanta "Evet, ilerle" + "Evet, 3 görsel üret".
Sıra: önce `mafya-kes.py <canta-sarj> <canta-ucus> <eski mafya-dusus.png>`, sonra bu betik.
- Çanta ayak hizasına indiği için ayak ölçümü kayar: her şarj/uçuş karesinin pivotX'i, eski (HEAD) karedeki
  baş noktasına göre yeniden hizalanır (pivotY ayaktan kalır). Düşüş kareleri değişmez: HEAD'deki hâli geri yazılır.
- Parça sayfası 3x2: 1 patlamış çanta, 2-3 banknot, 4-5 "para kapan" uçuş pozu (uçuş ölçeği, baş hizası uçuş-3).
Kullanım: python3 -I scripts/mafya-canta-kes.py <mafya-canta-parca.png>
"""
import importlib.util, io, json, os, re, subprocess, sys
import numpy as np
from PIL import Image

BURASI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("mk", os.path.join(BURASI, "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mk)
CIKTI, TS = mk.CIKTI, mk.TS
GIT_YOL = "frontend/assets/characters/mafya"


def eski(ad):
    b = subprocess.run(["git", "-C", mk.KOK, "show", f"HEAD:{GIT_YOL}/{ad}"], capture_output=True, check=True).stdout
    return b


def bas_n(p):
    w, hx, hy, _ = mk.bas(p)
    return hx, hy


eski_kj = json.loads(eski("kareler.json"))
with open(os.path.join(CIKTI, "kareler.json")) as f:
    kj = json.load(f)

# 1) Şarj ve uçuş pivotX: eski karedeki baş-pivot farkı korunur.
for grup, adlar in (("sarj", [f"mafya-sarj-{i}" for i in range(9)]), ("ucus", [f"mafya-ucus-{i + 1}" for i in range(6)])):
    for i, ad in enumerate(adlar):
        o = np.array(Image.open(io.BytesIO(eski(ad + ".png"))).convert("RGBA"))
        n = np.array(Image.open(os.path.join(CIKTI, ad + ".png")).convert("RGBA"))
        ox, _ = bas_n(o)
        nx, _ = bas_n(n)
        kj[grup][i]["pivotX"] = round(nx - (ox - eski_kj[grup][i]["pivotX"]))

# 2) Düşüş: HEAD'deki kareler ve ölçüler.
for ad in ("mafya-dusus-1.png", "mafya-dusus-2.png"):
    with open(os.path.join(CIKTI, ad), "wb") as f:
        f.write(eski(ad))
kj["dusus"] = eski_kj["dusus"]
kj["olcek"]["dusus"] = eski_kj["olcek"]["dusus"]

# Etiket karesi yeni pivotla yeniden
q0 = np.array(Image.open(os.path.join(CIKTI, "mafya-sarj-0.png")).convert("RGBA"))
et = Image.new("RGBA", (516, 1103), (0, 0, 0, 0))
et.alpha_composite(Image.fromarray(q0), (308 - kj["sarj"][0]["pivotX"], 1103 - kj["sarj"][0]["pivotY"]))
et.save(os.path.join(CIKTI, "mafya-etiket.png"), optimize=True)
with open(os.path.join(CIKTI, "kareler.json"), "w") as f:
    json.dump(kj, f, indent=1)

# TS: pivotları ve düşüş satırlarını güncelle
ts = open(TS).read()
def yaz(ad, k):
    global ts
    pat = re.compile(r'(require\("@/assets/characters/mafya/' + re.escape(ad) + r'\.png"\), w: )\d+, h: \d+, pivotX: -?\d+, pivotY: -?\d+')
    ts, n = pat.subn(lambda m: f'{m.group(1)}{k["w"]}, h: {k["h"]}, pivotX: {k["pivotX"]}, pivotY: {k["pivotY"]}', ts)
    assert n >= 1, ad
for i in range(9):
    yaz(f"mafya-sarj-{i}", kj["sarj"][i])
for i in range(6):
    yaz(f"mafya-ucus-{i + 1}", kj["ucus"][i])
for i in range(2):
    yaz(f"mafya-dusus-{i + 1}", kj["dusus"][i])
ts = re.sub(r"düşüş [\d.]+ \(sayfa", f'düşüş {kj["olcek"]["dusus"]:.4f} (sayfa', ts)
ts = ts.replace("// MAFYA-POZ-2026-12-11", '// MAFYA-CANTA-2026-12-13 (kullanıcı: "Evet, 3 görsel üret"): şarj ve uçuş kareleri kelepçeli çantalı (scripts/mafya-canta-kes.py pivot düzeltmesi).\n// MAFYA-POZ-2026-12-11', 1)
open(TS, "w").write(ts)

# 3) Parçalar
parca = mk.hucreler(sys.argv[1], 3, 2, 5)
for ad, p in zip(["canta-patlak", "banknot-1", "banknot-2"], parca[:3]):
    Image.fromarray(p).save(os.path.join(CIKTI, f"mafya-{ad}.png"), optimize=True)
s_u = kj["olcek"]["ucus"]
u3 = np.array(Image.open(os.path.join(CIKTI, "mafya-ucus-3.png")).convert("RGBA"))
u3x, u3y = bas_n(u3)
k3 = kj["ucus"][2]
bw = mk.bas(u3)[0]
P = []
for i, p in enumerate(parca[3:5]):
    q = mk.olcekle(p, bw / mk.bas(p)[0])
    hx, hy = bas_n(q)
    piv = (hx - (u3x - k3["pivotX"]), hy - (u3y - k3["pivotY"]))
    ad = f"mafya-para-kapan-{i + 1}"
    Image.fromarray(q).save(os.path.join(CIKTI, ad + ".png"), optimize=True)
    P.append(f'{{ source: require("@/assets/characters/mafya/{ad}.png"), w: {q.shape[1]}, h: {q.shape[0]}, pivotX: {round(piv[0])}, pivotY: {round(piv[1])} }}')

# Uçuş karesi sırası (mafya-kes eşlemesi): k 4-17; kalkış/yükseliş 1. kare, iniş 2. kare.
U = [P[0], P[0], P[0], P[1], P[1], P[1]]
esle = ["null", U[4], "null", U[2], U[1], U[3], U[0], U[2], U[3], U[4], U[5]] + U
assert len(esle) == 17
oran = lambda ad: "{} / {}".format(*reversed(Image.open(os.path.join(CIKTI, f"mafya-{ad}.png")).size))
out = (
    "// OTOMATİK: scripts/mafya-canta-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).\n"
    '// MAFYA-CANTA-2026-12-13 (kullanıcı: "Evet, ilerle" + "Evet, 3 görsel üret"): aşırı basışta çanta patlar, patron boş kelepçeyle paraya uzanır.\n'
    'import type { MafyaPoz } from "./mafya-pozlar";\n\n'
    "/** MAFYA_TEPKI karşılığı (k 1–17), çantasız 'para kapan' kareleri; null = normal kare. */\n"
    "export const MAFYA_TEPKI_CANTASIZ: readonly (MafyaPoz | null)[] = [\n  " + ",\n  ".join(esle) + ",\n];\n\n"
    + "".join(
        f'export const MAFYA_{ad.upper().replace("-", "_")} = require("@/assets/characters/mafya/mafya-{ad}.png");\n'
        f'export const MAFYA_{ad.upper().replace("-", "_")}_ORAN = {oran(ad)};\n'
        for ad in ("canta-patlak", "banknot-1", "banknot-2")
    )
)
with open(os.path.join(mk.KOK, "src/game/mafya-canta.ts"), "w") as f:
    f.write(out)
print("pivotX sarj", [k["pivotX"] for k in kj["sarj"]], "ucus", [k["pivotX"] for k in kj["ucus"]])
