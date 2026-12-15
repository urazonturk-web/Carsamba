#!/usr/bin/env python3
"""DISKO-PIST-2026-12-15: Dansçı "Pist karesi" sayfasını (4x2) keser; kareyi mevcut karelere işler, disko-pist.ts yazar.

Hücreler: 1 kare yandan, 2 kare önden (kullanılmıyor), 3 topuk kalkık, 4 diz kalkık, 5 diz göğüste,
6 iki ayak aynı karede (aşırı basış), 7-8 kareyi göğsüne bastırıp düşüş.
- Ölçek: afro genişliği eski duruş karesindekine eşitlenir.
- Şarj 3-5 ve aşırı basış: pivotY taban, pivotX afro ortası eski karedeki gibi (baş yerinde kalır).
- Düşüş 7-8: afro ortası eski düşüş karesindeki noktada.
- Duruş (sarj-0) ve uçuş 1-6: karesiz kareye, en soldaki (arka) ayakkabının tabanına yandan kare işlenir;
  ayakkabının eğimi taban kenarından ölçülür. Kaynak 136e140~1'deki (karesiz) kareler, betik tekrar çalışır.
Kullanım: python3 -I scripts/disko-pist-kes.py <disko-pist.png>
"""
import importlib.util, math, os, re, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage

BURASI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("mk", os.path.join(BURASI, "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(mk)
KOK = mk.KOK
CIKTI = os.path.join(KOK, "assets/characters/disko")
KAYNAK = "136e140~1"  # kare işlenmeden önceki kareler (HEAD artık kareli)
POZ = open(os.path.join(KOK, "src/game/disko-pozlar.ts")).read()


def eski(ad):
    b = subprocess.run(["git", "-C", KOK, "show", f"{KAYNAK}:frontend/assets/characters/disko/{ad}"], capture_output=True, check=True).stdout
    from io import BytesIO
    return np.array(Image.open(BytesIO(b)).convert("RGBA"))


def pivot(ad):
    m = re.search(rf'disko/{re.escape(ad)}"\), w: (\d+), h: (\d+), pivotX: (\d+), pivotY: (\d+)', POZ)
    return tuple(int(v) for v in m.groups())


def afro(p):
    r, g, b, a = [p[:, :, i].astype(int) for i in range(4)]
    m = (a > 128) & (r > 70) & (r < 190) & (g > 30) & (g < 120) & (b < 90) & (r - g > 25) & (g - b > 5)
    lbl, n = ndimage.label(m)
    k = 1 + int(np.argmax(ndimage.sum(m, lbl, range(1, n + 1))))  # en büyük kahverengi bileşen = afro
    ys, xs = np.nonzero(lbl == k)
    return xs.min(), xs.max(), ys.min(), ys.max()


def ayakkabilar(p):
    r, g, b, a = [p[:, :, i].astype(int) for i in range(4)]
    m = (a > 128) & (r > 170) & (g > 50) & (g < 150) & (b < 70) & (r - g > 70)
    m = ndimage.binary_closing(m, iterations=3)
    ya = np.nonzero(a > 128)[0]
    m[: int(ya.min() + 0.62 * (ya.max() - ya.min()))] = False  # ayakkabılar figürün alt kısmında (eller ten, karışmasın)
    lbl, n = ndimage.label(m)
    s = ndimage.sum(m, lbl, range(1, n + 1))
    alt = ndimage.maximum(np.nonzero(m)[0].max() * 0 + np.indices(m.shape)[0], lbl, range(1, n + 1))
    # Altın pantolonun pulları da turuncuya yakın: ayakkabı = büyük ve figürün en alt %12'sine inen bileşen.
    sinir = ya.max() - 0.12 * (ya.max() - ya.min())
    ids = [i + 1 for i in range(n) if s[i] > 2000 and alt[i] >= sinir]
    return [lbl == i for i in ids]


def kare_isle(p, tas):
    """En soldaki ayakkabının tabanına yandan kare (tas) yapıştırır."""
    ayk = sorted(ayakkabilar(p), key=lambda m: np.nonzero(m)[1].mean())
    assert ayk, "ayakkabı yok"
    m = ayk[0]
    ys, xs = np.nonzero(m)
    cx, cy = xs.mean(), ys.mean()
    # Eğim: tabanın alt kenarı (her sütunun en alt pikseli) üzerinden doğru; platform ayakkabı uzun olduğundan ana eksen yanıltıyor.
    sut = np.unique(xs)
    alt = np.array([ys[xs == c].max() for c in sut])
    egim = np.polyfit(sut, alt, 1)[0]
    aci = max(-50, min(50, math.degrees(math.atan(egim))))
    t = math.radians(aci)
    nx, ny = -math.sin(t), math.cos(t)            # aşağı normal
    taban = ((xs - cx) * nx + (ys - cy) * ny).max()
    boy = np.ptp((xs - cx) * math.cos(t) + (ys - cy) * math.sin(t))
    th, tw = tas.shape[:2]
    s = boy * 1.25 / tw
    KALIN = 1.8  # yandan kare ince kalıyordu; çizilen pozlardaki kalın döşeme taşıyla eşleşsin
    T = Image.fromarray(tas).resize((max(1, round(tw * s)), max(1, round(th * s * KALIN))), Image.LANCZOS)
    T = T.rotate(-aci, resample=Image.BICUBIC, expand=True)
    yuk = th * s * KALIN * 0.3  # karenin üst %20'si tabana gömülü: boşluk kalmasın (cıvatalar tabana biner)  # tabana hafif gömülü, boşluk kalmasın
    mx, my = cx + nx * (taban + yuk), cy + ny * (taban + yuk)
    H, W = p.shape[:2]
    pad = max(T.width, T.height)
    tuval = Image.new("RGBA", (W + 2 * pad, H + 2 * pad), (0, 0, 0, 0))
    tuval.alpha_composite(Image.fromarray(p), (pad, pad))
    tuval.alpha_composite(T, (round(pad + mx - T.width / 2), round(pad + my - T.height / 2)))
    q = np.array(tuval)
    a = q[:, :, 3] > 8
    ys2, xs2 = np.nonzero(a)
    y0, y1, x0, x1 = max(0, ys2.min() - mk.PAD), ys2.max() + 1 + mk.PAD, max(0, xs2.min() - mk.PAD), xs2.max() + 1 + mk.PAD
    return q[y0:y1, x0:x1], pad - x0, pad - y0, aci


def kaydet(ad, q):
    Image.fromarray(q).save(os.path.join(CIKTI, ad), optimize=True)


h = mk.hucreler(sys.argv[1], 4, 2, 8)
s0 = eski("disko-sarj-0.png")
ax0, ax1, _, _ = afro(s0)
ac0 = (ax0 + ax1) / 2
w0, h0, px0, py0 = pivot("disko-sarj-0.png")
ax0n, ax1n, _, _ = afro(h[2])
OLCEK = (ax1 - ax0) / (ax1n - ax0n)
tas = mk.olcekle(h[0], 1.0)

satir = {}
# Duruş ve uçuş: kare işle.
for ad in ["disko-sarj-0.png"] + [f"disko-ucus-{i}.png" for i in range(1, 7)]:
    q, dx, dy, aci = kare_isle(eski(ad), tas)
    w, hh, px, py = pivot(ad)
    kaydet(ad, q)
    # Yerdeki kareler (duruş, kalkış, iniş): taban karenin alt kenarı, kare çatıya gömülmesin.
    yerde = ad in ("disko-sarj-0.png", "disko-ucus-1.png", "disko-ucus-6.png")
    satir[ad] = (q.shape[1], q.shape[0], px + dx, int(np.nonzero(q[:, :, 3] > 128)[0].max()) if yerde else py + dy)
    print(ad, q.shape[1], q.shape[0], f"eğim {aci:.0f}")


def poz(ad, p, ref, taban):
    q = mk.olcekle(p, OLCEK)
    a0, a1, at, ab = afro(q)
    rw, rh, rpx, rpy = pivot(ref) if ref not in satir else satir[ref]
    ra0, ra1, rat, rab = afro(eski(ref))
    pxn = round((a0 + a1) / 2 - ((ra0 + ra1) / 2 - pivot(ref)[2]))
    if taban:
        ys = np.nonzero(q[:, :, 3] > 128)[0]
        pyn = int(ys.max())
    else:
        pyn = round(at - (rat - pivot(ref)[3]))
    kaydet(ad, q)
    satir[ad] = (q.shape[1], q.shape[0], pxn, pyn)
    print(ad, q.shape[1], q.shape[0], pxn, pyn)


poz("disko-pist-1.png", h[2], "disko-sarj-0.png", True)
poz("disko-pist-2.png", h[3], "disko-sarj-0.png", True)
poz("disko-pist-3.png", h[4], "disko-sarj-0.png", True)
poz("disko-yapisik.png", h[5], "disko-ucus-3.png", True)
poz("disko-dusus-1.png", h[6], "disko-dusus-1.png", False)
poz("disko-dusus-2.png", h[7], "disko-dusus-2.png", False)


def L(ad):
    w, hh, px, py = satir[ad]
    return f'  {{ source: require("@/assets/characters/disko/{ad}"), w: {w}, h: {hh}, pivotX: {px}, pivotY: {py} }},'


TEPKI_AD = re.findall(r'disko/(disko-(?:sarj|ucus)-\d\.png)', POZ.split("export const DISKO_TEPKI")[1].split("];")[0])
assert len(TEPKI_AD) == 17
# Kısa basış (topuk) eşikleri hızlı geçiyordu: topuk 4 kare, diz 3, diz göğüste 1.
SARJ = ["disko-sarj-0.png"] + ["disko-pist-1.png"] * 4 + ["disko-pist-2.png"] * 3 + ["disko-pist-3.png"] * 1
YAPIS = ["disko-yapisik.png" if ad in ("disko-ucus-2.png", "disko-ucus-3.png", "disko-ucus-4.png", "disko-ucus-5.png") else None for ad in TEPKI_AD]
ts = ["// OTOMATİK: scripts/disko-pist-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).",
      '// DISKO-PIST-2026-12-15 (kullanıcı: "Dansçı için pist karesi olsun bi bakalım", görsel "Evet, üret").',
      'import type { MafyaPoz } from "./mafya-pozlar";', "",
      "/** Şarj: 0 duruş (ayakta karesiyle), 1-4 topuk kalkık, 5-7 diz kalkık, 8 diz göğüste. */",
      "export const DISKO_PIST_SARJ: readonly MafyaPoz[] = [", *[L(a) for a in SARJ], "];", "",
      "/** DISKO_TEPKI karşılığı (kare işlenmiş duruş ve uçuş kareleri). */",
      "export const DISKO_PIST_TEPKI: readonly MafyaPoz[] = [", *[L(a) for a in TEPKI_AD], "];", "",
      "/** Aşırı basış: iki ayak aynı karede (havadaki tepki karelerinin yerine). */",
      "export const DISKO_TEPKI_YAPISIK: readonly (MafyaPoz | null)[] = [", *[(L(a) if a else "  null,") for a in YAPIS], "];", "",
      "/** Düşüş: kareyi göğsüne bastırmış, 2 çırpınma karesi. */",
      "export const DISKO_PIST_DUSUS: readonly MafyaPoz[] = [", L("disko-dusus-1.png"), L("disko-dusus-2.png"), "];", ""]
open(os.path.join(KOK, "src/game/disko-pist.ts"), "w").write("\n".join(ts))
print("ölçek", round(OLCEK, 4))
