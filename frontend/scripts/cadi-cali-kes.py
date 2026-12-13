#!/usr/bin/env python3
"""CADI-CALI-2026-12-13: Cadı "Dönen çalı" (kullanıcı: "Evet, ilet" senaryo onayı, "Evet, üret" görsel onayı).

1) Şarj (9) ve uçuş (6) karelerindeki gömülü çalıyı siler; kaynak HEAD'deki kareler (betik tekrar çalıştırılabilir).
   Sapın bağlama halkası karede kalır; ayrı çalı parçası onun altına (uçuşta soluna) takılır. Sap ucu noktası kare başına yazılır.
2) Kıvılcım sayfası cadi-cali.png (4x2 hücre): kapalı, yarım etek, disk, alevli, yanık, çıplak sap; alt sağ iki hücre
   dizlerini karnına çekmiş cadı (aşırı basış uçuşu, çıplak sap).
Çıktı: assets/characters/cadi/cadi-*.png, src/game/cadi-cali.ts
Kullanım: python3 -I scripts/cadi-cali-kes.py <cadi-cali.png>
"""
import importlib.util, io, json, os, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage

BURASI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("mk", os.path.join(BURASI, "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mk)
KOK = mk.KOK
CIKTI = os.path.join(KOK, "assets/characters/cadi")
GIT = "frontend/assets/characters/cadi"


def eski(ad):
    b = subprocess.run(["git", "-C", KOK, "show", f"HEAD:{GIT}/{ad}"], capture_output=True, check=True).stdout
    return np.array(Image.open(io.BytesIO(b)).convert("RGBA")).astype(float)


def saman(im):
    r, g, b, al = [im[:, :, i] / 255 for i in range(4)]
    mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); d = mx - mn + 1e-6
    s = (mx - mn) / (mx + 1e-6)
    hue = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    return (al > 0.5) & (hue > 18) & (hue < 45) & (s > 0.3) & (mx > 0.3), mx, al


# ---- 1) Gömülü çalıyı sil ----
ADLAR = [f"sarj-{i}" for i in range(9)] + [f"ucus-{i}" for i in range(1, 7)]
YATAY = {"ucus-2", "ucus-3", "ucus-4", "ucus-5"}  # ucus-1 kalkış ve ucus-6 iniş: süpürge dik
UC, BOY = {}, {"dik": [], "yatay": []}
for a in ADLAR:
    im = eski(f"cadi-{a}.png")
    H, W = im.shape[:2]
    m, v, al = saman(im)
    lbl, n = ndimage.label(ndimage.binary_closing(m, iterations=3))
    yatay = a in YATAY
    best = None
    for i in range(1, n + 1):
        ys, xs = np.nonzero(lbl == i)
        if len(ys) < 1500:
            continue
        key = (-xs.min()) if yatay else ys.max()
        if best is None or key > best[0]:
            best = (key, i)
    ys, xs = np.nonzero(lbl == best[1])
    reg = np.zeros_like(m)
    if not yatay:
        x0, x1 = max(0, xs.min() - 10), min(W, xs.max() + 10)
        wid = m[:, x0:x1].sum(1)
        lo = ys.max() - int(H * .15)
        cut = lo + int(np.argmax(wid[lo:ys.max() + 1])); mxw = wid[cut]; run = 0
        while cut > int(H * .4):  # en geniş satırdan yukarı: çubuk genişliğine inince çalı biter
            run = run + 1 if wid[cut] < 0.45 * mxw else 0
            if run >= 8:
                break
            cut -= 1
        cut += 8
        comp = m.copy(); comp[:, :x0] = False; comp[:, x1:] = False
        reg[cut:] = True
        xc = np.nonzero(m[cut - 2, x0:x1])[0]
        uc = (x0 + float(np.median(xc)) if len(xc) else (x0 + x1) / 2, float(cut))
        BOY["dik"].append(ys.max() - cut)
    else:
        y0, y1 = max(0, ys.min() - 10), min(H, ys.max() + 10)
        hei = m[y0:y1].sum(0)
        hi = xs.min() + int(W * .15)
        cut = xs.min() + int(np.argmax(hei[xs.min():hi])); mxh = hei[cut]; run = 0
        while cut < int(W * .6):
            run = run + 1 if hei[cut] < 0.45 * mxh else 0
            if run >= 8:
                break
            cut += 1
        cut -= 8
        comp = m.copy(); comp[:y0] = False; comp[y1:] = False
        reg[:, :cut] = True
        yc = np.nonzero(m[y0:y1, cut + 2])[0]
        uc = (float(cut), y0 + float(np.median(yc)) if len(yc) else (y0 + y1) / 2)
        BOY["yatay"].append(cut - xs.min())
    kes = ndimage.binary_dilation(comp & reg, iterations=7) & reg
    sil = kes & (m | (v < 0.35) | (al < 0.9))  # karakter renkleri (mor, yeşil, ten) korunur
    sil = ndimage.binary_closing(sil, iterations=2) & kes
    out = im.copy(); out[sil, 3] = 0
    a2 = out[:, :, 3] > 10; l2, n2 = ndimage.label(a2); sz = ndimage.sum(a2, l2, range(1, n2 + 1))
    out[np.isin(l2, 1 + np.nonzero(sz < 1500)[0])] = 0  # kopuk kırıntılar
    Image.fromarray(out.astype(np.uint8)).save(os.path.join(CIKTI, f"cadi-{a}.png"), optimize=True)
    UC[a] = (round(uc[0]), round(uc[1]), yatay)
assert len(UC) == 15
# Karakter listesi küçük resmi çalılı kalsın (sarj-0 artık çalısız).
Image.fromarray(eski("cadi-sarj-0.png").astype(np.uint8)).save(os.path.join(CIKTI, "cadi-liste.png"), optimize=True)

# ---- 2) Parçalar ----
SAYFA = np.array(Image.open(sys.argv[1]).convert("RGBA"))
SH, SW = SAYFA.shape[:2]
cw, ch = SW // 4, SH // 2


def hucre(c, r, w=1):
    p = SAYFA[r * ch:(r + 1) * ch, c * cw:(c + w) * cw].copy()
    a = p[:, :, 3] > 24
    lbl, n = ndimage.label(a); sz = ndimage.sum(a, lbl, range(1, n + 1))
    p[np.isin(lbl, 1 + np.nonzero(sz < 300)[0])] = 0
    ys, xs = np.nonzero(p[:, :, 3] > 24)
    return p[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def saman_basi(p):
    """Bağlamanın bittiği, çöplerin başladığı satır (genişlik bağlama genişliğinin 1,35 katını geçtiği ilk satır) ve orta x."""
    m, _, _ = saman(p.astype(float))
    wid = m.sum(1); rows = np.nonzero(wid)[0]
    ust = rows[0]
    bag = np.median(wid[ust:ust + max(6, int(0.06 * p.shape[0]))])
    y = ust
    while y < p.shape[0] - 1 and wid[y] < 1.35 * bag:
        y += 1
    xs = np.nonzero(m[ust + 3])[0]
    return y, float(xs.mean())


kapali = hucre(0, 0)
y_k, _ = saman_basi(kapali)
cali_boy = kapali.shape[0] - y_k  # bağlamadan çöp ucuna
olcek = float(np.median(BOY["dik"] + BOY["yatay"])) / cali_boy
PARCA = {}


def kaydet(ad, p, ax, ay):
    q = mk.olcekle(p, olcek)
    Image.fromarray(q).save(os.path.join(CIKTI, f"cadi-cali-{ad}.png"), optimize=True)
    PARCA[ad] = dict(w=q.shape[1], h=q.shape[0], ax=round(ax * olcek + mk.PAD), ay=round(ay * olcek + mk.PAD))


BAG = y_k  # bağlama yüksekliği (sayfa pikseli); bütün parçalarda aynı çizildi
for ad, (c, r) in {"kapali": (0, 0), "yarim": (1, 0), "disk": (2, 0)}.items():
    p = hucre(c, r)
    m, _, _ = saman(p.astype(float))
    ust = int(np.nonzero(m.sum(1))[0][0])
    kaydet(ad, p, float(np.nonzero(m[ust + 3])[0].mean()), float(ust + BAG))
# Alevli hücre: çalısı kapalı çalıyla aynı boyda; bağlamanın üstü alev. Alev ayrı parça (çalı yatayken alev dik kalsın).
alevli = hucre(3, 0)
cop = alevli.shape[0] - (kapali.shape[0] - y_k)  # çöplerin başladığı satır (çalı kapalıyla aynı boyda)
alev = alevli[:cop].copy()
bx = float(np.nonzero(alev[cop - 3, :, 3] > 24)[0].mean())
bw = (np.ptp(np.nonzero(kapali[3, :, 3] > 24)[0]) + 1) / 2 + 4
alev[cop - BAG - 2:, int(bx - bw):int(bx + bw) + 1] = 0  # bağlamanın kendisi çalı parçasında; alevde yalnız ateş kalsın
kaydet("alev", alev, bx, float(cop))  # dayanak çalıyla aynı nokta
yanik = hucre(0, 1)
m, _, _ = saman(yanik.astype(float))
rows = np.nonzero(m.sum(1))[0]
bag_ust = rows[0]  # duman gri: saman maskesine girmez, bağlamanın üstü
kaydet("yanik", yanik, float(np.nonzero(m[bag_ust + 3])[0].mean()), float(bag_ust + BAG))
sap = hucre(1, 1)
kaydet("sap", sap, 0.0, sap.shape[0] / 2)  # dayanak: sol uç (bağlama)

# Dizlerini karnına çekmiş cadı (alt sağ 2 hücre): ölçek uçuş-4 boyuna göre; sap ucu uçuş-4'teki sap ucuna oturur.
cadi = hucre(2, 1, 2)
u4 = np.array(Image.open(io.BytesIO(subprocess.run(["git", "-C", KOK, "show", f"HEAD:{GIT}/cadi-ucus-4.png"], capture_output=True, check=True).stdout)).convert("RGBA"))
kj = json.loads(subprocess.run(["git", "-C", KOK, "show", f"HEAD:{GIT}/kareler.json"], capture_output=True, check=True).stdout)
k4 = kj["ucus"][3]
s_c = (u4.shape[0] - 2 * mk.PAD) / cadi.shape[0]
q = mk.olcekle(cadi, s_c)
m, _, _ = saman(q.astype(float))
lbl, n = ndimage.label(m)
sz = ndimage.sum(m, lbl, range(1, n + 1))
# Sap ellerle bölünür; sol uç: yatay, ince (boy < %10) saman parçalarının en solundaki (ten de saman rengine düşer, o kalın).
aday = []
for i in range(n):
    yy, xx = np.nonzero(lbl == i + 1)
    if sz[i] > 500 and np.ptp(yy) < 0.1 * q.shape[0] and np.ptp(xx) > 2 * np.ptp(yy):
        aday.append((xx.min(), i + 1))
assert aday, "sap bulunamadı"
sapm = lbl == min(aday)[1]
ys, xs = np.nonzero(sapm)
cx = int(xs.min()); cy = float(np.median(ys[xs < cx + 12]))
ux, uy, _ = UC["ucus-4"]
piv = (cx - (ux - k4["pivotX"]), cy - (uy - k4["pivotY"]))
Image.fromarray(q).save(os.path.join(CIKTI, "cadi-diz.png"), optimize=True)
DIZ = dict(w=q.shape[1], h=q.shape[0], pivotX=round(piv[0]), pivotY=round(piv[1]))
UC["diz"] = (cx, round(cy), True)

# ---- TS ----
def req(ad):
    return f'require("@/assets/characters/cadi/{ad}.png")'


satir = [f"  [{req('cadi-' + a)}, {{ x: {x}, y: {y}, yatay: {str(yt).lower()} }}]," for a, (x, y, yt) in UC.items() if a != "diz"]
satir.append(f"  [{req('cadi-diz')}, {{ x: {UC['diz'][0]}, y: {UC['diz'][1]}, yatay: true }}],")
tepki_ucus = {2: 5, 4: 3, 5: 2, 6: 4, 8: 3, 9: 4, 10: 5, 13: 2, 14: 3, 15: 4, 16: 5}  # k -> ucus-N (cadi-pozlar CADI_TEPKI); yalnız havadaki yatay kareler
diz = f'{{ source: {req("cadi-diz")}, w: {DIZ["w"]}, h: {DIZ["h"]}, pivotX: {DIZ["pivotX"]}, pivotY: {DIZ["pivotY"]} }}'
yalniz = [diz if k in tepki_ucus else "null" for k in range(1, 18)]
out = (
    "// OTOMATİK: scripts/cadi-cali-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).\n"
    '// CADI-CALI-2026-12-13 (kullanıcı: senaryo "Evet, ilet", görsel "Evet, üret"): çalı karelerden silindi, ayrı parça olarak döner.\n'
    'import type { MafyaPoz } from "./mafya-pozlar";\n\n'
    "export type CaliParca = { source: number; w: number; h: number; ax: number; ay: number };\n"
    "/** Çalı parçaları, oyun tuval pikseli. (ax, ay): bağlamanın bitip çöplerin başladığı nokta (alev: dibi, sap: sol ucu). Çizildiği gibi dik: bağlama üstte. */\n"
    + "".join(f'export const CALI_{ad.upper()}: CaliParca = {{ source: {req("cadi-cali-" + ad)}, w: {p["w"]}, h: {p["h"]}, ax: {p["ax"]}, ay: {p["ay"]} }};\n' for ad, p in PARCA.items())
    + "\n/** Kare kaynağı -> sap ucu (kare pikseli). yatay: çalı sola uzanır (uçuş), değilse aşağı (şarj, kalkış, iniş). */\n"
    "export const CALI_UC = new Map<number, { x: number; y: number; yatay: boolean }>([\n" + "\n".join(satir) + "\n]);\n\n"
    "/** CADI_TEPKI karşılığı (k 1–17): aşırı basışta havadaki kareler dizlerini karnına çekmiş cadı; null = normal kare. */\n"
    "export const CADI_TEPKI_DIZ: readonly (MafyaPoz | null)[] = [\n  " + ",\n  ".join(yalniz) + ",\n];\n"
)
open(os.path.join(KOK, "src/game/cadi-cali.ts"), "w").write(out)
print("olcek", round(olcek, 3), PARCA, DIZ)
