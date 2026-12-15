#!/usr/bin/env python3
"""DISKO-PERUK-2026-12-15: kel dansçı + peruk sayfasını keser, src/game/disko-peruk.ts yazar.

Kullanıcı: "Peruk (Recommended)", görsel "Evet, üret", "Evet, bağla". Sayfa 4x3: 1-6 kel uçuş (uçuş sayfasıyla aynı sıra),
7-8 kel düşüş, 9 peruk yandan, 10 cama yapışmış peruk. Ayrıca şarj karelerinin afrosu ayrı kırpılır (kabarma).
Hizalama: Kıvılcım hücreleri küçük çizdi; her kel kare, afrosu silinmiş eski kareye ölçek + kaydırma taramasıyla oturtulur
(alfa örtüşmesi en yüksek olan). Pivot eski karenin pivotu + kayma. Ölçek uçuş ve düşüş grubunda ayrı medyan (boy tutarlı kalsın).
Kullanım: python3 -I scripts/disko-peruk-kes.py <disko-peruk.png>
"""
import importlib.util, json, os, sys
import numpy as np
from PIL import Image

BURASI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("mk", os.path.join(BURASI, "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mk)

KOK = mk.KOK
CIKTI = os.path.join(KOK, "assets/characters/disko")
sayfa = sys.argv[1]
with open(os.path.join(CIKTI, "kareler.json")) as f:
    kj = json.load(f)


def afro(p):
    r, g, b, al = [p[:, :, i].astype(int) for i in range(4)]
    return (al > 128) & (r > 40) & (r < 175) & (g > 15) & (g < 115) & (b < 80) & (r - g > 25) & (r - b > 40)


def maske(p, afrosuz=False):
    m = p[:, :, 3] > 128
    if afrosuz:
        a = afro(p)
        a[int(p.shape[0] * 0.55):] = False  # yalnız baş bölgesi (pantolon kahvesi değil)
        m &= ~a
    return m.astype(np.float32)


def otur(eski, kel):
    """kel hücreyi eski kareye oturt: (ölçek, dx, dy, skor). dx/dy: kel tuvalinin eski tuvaldeki sol-üst köşesi."""
    E = maske(eski, True)
    en = None
    for s in np.arange(2.6, 4.0, 0.02):
        q = mk.olcekle(kel, s)
        K = maske(q)
        H, W = E.shape[0] + K.shape[0], E.shape[1] + K.shape[1]
        c = np.fft.irfft2(np.fft.rfft2(E, (H, W)) * np.conj(np.fft.rfft2(K, (H, W))), (H, W))
        iy, ix = np.unravel_index(np.argmax(c), c.shape)
        dy = iy if iy < E.shape[0] else iy - H
        dx = ix if ix < E.shape[1] else ix - W
        skor = c[iy, ix] / np.sqrt(E.sum() * K.sum())  # boyuttan bağımsız örtüşme
        if en is None or skor > en[3]:
            en = (s, dx, dy, skor)
    return en


hucre = mk.hucreler(sayfa, 4, 3, 10)
eski = [np.array(Image.open(os.path.join(CIKTI, f"disko-ucus-{i + 1}.png")).convert("RGBA")) for i in range(6)]
eski += [np.array(Image.open(os.path.join(KOK, "assets/characters/disko", f"disko-dusus-{i + 1}.png")).convert("RGBA")) for i in range(2)]
eskiP = [(d["pivotX"], d["pivotY"]) for d in kj["ucus"]] + [(d["pivotX"], d["pivotY"]) for d in kj["dusus"][:2]]

ilk = [otur(eski[i], hucre[i]) for i in range(8)]
# Uçuş ve düşüş Kıvılcım'da farklı boyda çizildi: her grubun kendi medyanı.
su = float(np.median([o[0] for o in ilk[:6]]))
sd = float(np.median([o[0] for o in ilk[6:]]))
print("tek tek ölçek", [round(float(o[0]), 2) for o in ilk], "skor", [round(float(o[3]), 2) for o in ilk], "uçuş", round(su, 3), "düşüş", round(sd, 3))

satir = []
for i in range(8):
    q = mk.olcekle(hucre[i], su if i < 6 else sd)
    E, K = maske(eski[i], True), maske(q)
    H, W = E.shape[0] + K.shape[0], E.shape[1] + K.shape[1]
    c = np.fft.irfft2(np.fft.rfft2(E, (H, W)) * np.conj(np.fft.rfft2(K, (H, W))), (H, W))
    iy, ix = np.unravel_index(np.argmax(c), c.shape)
    dy = iy if iy < E.shape[0] else iy - H
    dx = ix if ix < E.shape[1] else ix - W
    px, py = eskiP[i][0] - dx, eskiP[i][1] - dy
    ad = f"disko-kel-ucus-{i + 1}" if i < 6 else f"disko-kel-dusus-{i - 5}"
    mk_kaydet = Image.fromarray(q)
    mk_kaydet.save(os.path.join(CIKTI, ad + ".png"), optimize=True)
    satir.append(f'{{ source: require("@/assets/characters/disko/{ad}.png"), w: {q.shape[1]}, h: {q.shape[0]}, pivotX: {round(px)}, pivotY: {round(py)} }}')
    print(ad, "kayma", dx, dy)

# Peruk: boyu eski şarj karesindeki afro genişliğine eşit (duruş boyu 1103'e oranla dışa verilir).
sarj0 = np.array(Image.open(os.path.join(CIKTI, "disko-sarj-0.png")).convert("RGBA"))
a0 = afro(sarj0)
a0[int(sarj0.shape[0] * 0.55):] = False
xs = np.nonzero(a0.any(axis=0))[0]
afroW = xs.max() - xs.min()
oranlar = []
for j, ad in ((8, "disko-peruk"), (9, "disko-peruk-cam")):
    p = hucre[j]
    Image.fromarray(p).save(os.path.join(CIKTI, ad + ".png"), optimize=True)
    oranlar.append(p.shape[0] / p.shape[1])

# Şarj: afro her şarj karesinden ayrı kırpılır; oyunda basış uzadıkça kendi merkezinden büyütülür (kabarma).
from scipy import ndimage
afro_satir = []
for i in range(9):
    p = np.array(Image.open(os.path.join(CIKTI, f"disko-sarj-{i}.png")).convert("RGBA"))
    a = afro(p)
    a[int(p.shape[0] * 0.55):] = False
    lbl, n = ndimage.label(a)
    a = lbl == (np.argmax(ndimage.sum(np.ones_like(lbl), lbl, range(1, n + 1))) + 1)  # en büyük kahve öbek = afro
    a = ndimage.binary_fill_holes(ndimage.binary_dilation(a, iterations=5)) & (p[:, :, 3] > 0)  # dış mürekkep çizgisi dahil
    ys, xs = np.nonzero(a)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    q = p[y0:y1, x0:x1].copy()
    q[~a[y0:y1, x0:x1]] = 0
    Image.fromarray(q).save(os.path.join(CIKTI, f"disko-afro-{i}.png"), optimize=True)
    afro_satir.append(f'[require("@/assets/characters/disko/disko-sarj-{i}.png"), {{ source: require("@/assets/characters/disko/disko-afro-{i}.png"), x: {x0}, y: {y0}, w: {x1 - x0}, h: {y1 - y0} }}]')

U = satir[:6]
# DISKO_TEPKI ile aynı eşleme; k 1 ve 3 yerde (peruklu kare kalır: null).
esle = ["null", U[4], "null", U[2], U[1], U[3], U[0], U[2], U[3], U[4], U[5]] + U
assert len(esle) == 17
ts = (
    "// OTOMATİK: scripts/disko-peruk-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).\n"
    '// DISKO-PERUK-2026-12-15 (kullanıcı: "Peruk", "Evet, üret", "Evet, bağla"): kel kareler ve peruk.\n'
    'import type { MafyaPoz } from "./mafya-pozlar";\n\n'
    "/** DISKO_TEPKI karşılığı (k 1–17): aşırı basışta peruk kalır, kel uçar; null = normal kare. */\n"
    "export const DISKO_TEPKI_KEL: readonly (MafyaPoz | null)[] = [\n  " + ",\n  ".join(esle) + ",\n];\n\n"
    "/** Kel düşüş (FALL_POSES karşılığı, 2 kare): peruk cama yapışır. */\n"
    "export const DISKO_DUSUS_KEL: readonly MafyaPoz[] = [\n  " + ",\n  ".join(satir[6:]) + ",\n];\n\n"
    "/** Peruk (yandan) ve cama yapışmış peruk; EN = genişlik / duruş boyu. */\n"
    'export const DISKO_PERUK = require("@/assets/characters/disko/disko-peruk.png");\n'
    f"export const DISKO_PERUK_ORAN = {oranlar[0]:.4f};\n"
    f"export const DISKO_PERUK_EN = {afroW / mk.DURUS_BOY:.4f};\n"
    'export const DISKO_PERUK_CAM = require("@/assets/characters/disko/disko-peruk-cam.png");\n'
    f"export const DISKO_PERUK_CAM_ORAN = {oranlar[1]:.4f};\n\n"
    "/** Şarj karesi -> o karenin afrosu (kare tuvalinde kutu). */\n"
    "export const DISKO_AFRO = new Map<number, { source: number; x: number; y: number; w: number; h: number }>([\n  " + ",\n  ".join(afro_satir) + ",\n]);\n"
)
with open(os.path.join(KOK, "src/game/disko-peruk.ts"), "w") as f:
    f.write(ts)
print("afro eni", afroW, "peruk oran", [round(o, 3) for o in oranlar])
