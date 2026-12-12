#!/usr/bin/env python3
"""CADI-POZ-2026-12-12: Süpürgeli Cadı sayfalarını oyun karelerine keser, src/game/cadi-pozlar.ts yazar.

Kesim, ölçek ve pivot kuralları mafya-kes.py ile aynı (onun yardımcıları kullanılır). Cadıya özgü iki fark:
- Ayak: süpürgenin çalı ucu çizmelerin yanında yerde duruyor; ayak ortası yalnız koyu çizme dolgusundan ölçülür.
- Baş: süpürge çalısı ve şapka yaması da ten rengine yakın; yüz yalnız figürün üst %60'ında aranır.
Düşüş sayfası: 1-2 düşüş pozu, 3 kameraya gelen süpürge, 4 şapka (5-6 eğik şapkalar kullanılmıyor; sallanma kodla).
Kullanım: python3 -I scripts/cadi-kes.py <sarj.png> <ucus.png> <dusus.png>
"""
import importlib.util, json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

_spec = importlib.util.spec_from_file_location("mk", os.path.join(os.path.dirname(os.path.abspath(__file__)), "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mk)

KOK = mk.KOK
CIKTI = os.path.join(KOK, "assets/characters/cadi")
TS = os.path.join(KOK, "src/game/cadi-pozlar.ts")


def bas(p):
    q = p.copy()
    ys = np.nonzero(q[:, :, 3].max(axis=1) > 24)[0]
    q[int(ys.min() + (ys.max() - ys.min()) * 0.6):] = 0
    w, hx, hy, _ = mk.bas(q)
    return w, hx, hy, ys.min()


def ayak(p):
    """Çizme: koyu dolgu (ince mürekkep çizgileri açma ile atılır), figürün alt %15'inde."""
    al = p[:, :, 3] > 24
    alt = np.nonzero(al.any(axis=1))[0].max()
    r, g, b = [p[:, :, i].astype(int) for i in range(3)]
    koyu = al & (r < 95) & (g < 95) & (b < 95)
    koyu = ndimage.binary_opening(koyu, np.ones((7, 7)))
    koyu[: int(alt - p.shape[0] * 0.15)] = False
    xs = np.nonzero(koyu.any(axis=0))[0]
    assert len(xs), "çizme bulunamadı"
    return (xs.min() + xs.max()) / 2, alt + 1


def kaydet(ad, p):
    Image.fromarray(p).save(os.path.join(CIKTI, ad + ".png"), optimize=True)


def main():
    sarj_p, ucus_p, dusus_p = sys.argv[1:4]
    os.makedirs(CIKTI, exist_ok=True)
    sarj = mk.hucreler(sarj_p, 5, 2, 9)
    ucus = mk.hucreler(ucus_p, 3, 2, 6)
    dusus = mk.hucreler(dusus_p, 3, 2, 6)

    s_c = mk.DURUS_BOY / sarj[0].shape[0]
    bw0 = bas(sarj[0])[0] * s_c
    s_u = bw0 / bas(ucus[5])[0]
    s_d = bw0 / bas(dusus[0])[0]
    kayit = {"olcek": {"sarj": s_c, "ucus": s_u, "dusus": s_d}, "sarj": [], "ucus": [], "dusus": []}

    for i, p in enumerate(sarj):
        q = mk.olcekle(p, s_c)
        fx, fy = ayak(q)
        kaydet(f"cadi-sarj-{i}", q)
        kayit["sarj"].append({"w": q.shape[1], "h": q.shape[0], "pivotX": round(fx + mk.ANCHOR), "pivotY": round(fy)})

    q0 = mk.olcekle(sarj[0], s_c)
    k0 = kayit["sarj"][0]
    et = Image.new("RGBA", (516, 1103), (0, 0, 0, 0))
    et.alpha_composite(Image.fromarray(q0), (308 - k0["pivotX"], 1103 - k0["pivotY"]))
    et.save(os.path.join(CIKTI, "cadi-etiket.png"), optimize=True)

    _, hx, _, htop = bas(q0)
    bas_dx, bas_dy = hx - k0["pivotX"], htop - k0["pivotY"]

    uq = [mk.olcekle(p, s_u) for p in ucus]
    yuz = [bas(q)[1:3] for q in uq]
    piv = [None] * 6
    for i in (0, 4, 5):
        fx, fy = ayak(uq[i])
        piv[i] = (fx + mk.ANCHOR, fy)
    o1 = (yuz[0][0] - piv[0][0], yuz[0][1] - piv[0][1])
    o5 = (yuz[4][0] - piv[4][0], yuz[4][1] - piv[4][1])
    for i in (1, 2, 3):
        t = i / 4
        piv[i] = (yuz[i][0] - (o1[0] + (o5[0] - o1[0]) * t), yuz[i][1] - (o1[1] + (o5[1] - o1[1]) * t))
    for i, q in enumerate(uq):
        kaydet(f"cadi-ucus-{i + 1}", q)
        kayit["ucus"].append({"w": q.shape[1], "h": q.shape[0], "pivotX": round(piv[i][0]), "pivotY": round(piv[i][1])})

    for i in range(2):
        q = mk.olcekle(dusus[i], s_d)
        _, hx, _, htop = bas(q)
        kaydet(f"cadi-dusus-{i + 1}", q)
        kayit["dusus"].append({"w": q.shape[1], "h": q.shape[0], "pivotX": round(hx - bas_dx), "pivotY": round(htop - bas_dy)})
    for i, ad in ((2, "supurge"), (3, "sapka")):
        kaydet(f"cadi-{ad}", dusus[i])
        kayit[ad] = {"w": dusus[i].shape[1], "h": dusus[i].shape[0]}

    with open(os.path.join(CIKTI, "kareler.json"), "w") as f:
        json.dump(kayit, f, indent=1)

    req = lambda ad: f'require("@/assets/characters/cadi/{ad}.png")'
    poz = lambda ad, k: f'{{ source: {req(ad)}, w: {k["w"]}, h: {k["h"]}, pivotX: {k["pivotX"]}, pivotY: {k["pivotY"]} }}'
    sarj_ts = ",\n  ".join(poz(f"cadi-sarj-{i}", k) for i, k in enumerate(kayit["sarj"]))
    U = [poz(f"cadi-ucus-{i + 1}", k) for i, k in enumerate(kayit["ucus"])]
    S0 = poz("cadi-sarj-0", kayit["sarj"][0])
    esle = [S0, U[4], S0, U[2], U[1], U[3], U[0], U[2], U[3], U[4], U[5]] + U  # mafya-kes.py ile aynı eşleme
    tepki_ts = ",\n  ".join(esle)
    dusus_ts = ",\n  ".join(poz(f"cadi-dusus-{i + 1}", kayit["dusus"][i]) for i in range(2))
    sp, sa = kayit["supurge"], kayit["sapka"]
    ts = f"""// OTOMATİK: scripts/cadi-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// CADI-POZ-2026-12-12 (kullanıcı: "Koda geç"): Süpürgeli Cadı kareleri, Amca/Mafya ile aynı pivot kuralları.
// Ölçek: şarj {s_c:.4f}, uçuş {s_u:.4f}, düşüş {s_d:.4f} (sayfa pikseli -> oyun tuval pikseli).
import type {{ MafyaPoz }} from "./mafya-pozlar";

/** CHARGE_POSES karşılığı (9 kare). */
export const CADI_SARJ: readonly MafyaPoz[] = [
  {sarj_ts},
];

/** REACTION_POSES k 1–17 karşılığı (MAFYA_TEPKI ile aynı eşleme). */
export const CADI_TEPKI: readonly MafyaPoz[] = [
  {tepki_ts},
];

/** FALL_POSES karşılığı (2 kare; baş duruştaki baş noktasında). */
export const CADI_DUSUS: readonly MafyaPoz[] = [
  {dusus_ts},
];

/** Bitiş ve paylaşım kartı etiketi (Amca charge-000 tuvaliyle aynı 516x1103 yerleşim). */
export const CADI_ETIKET = {req("cadi-etiket")};
/** Düşüşte ekrana çarpan süpürge (kameraya gelen görünüş). */
export const CADI_SUPURGE = {req("cadi-supurge")};
export const CADI_SUPURGE_ORAN = {sp["h"]} / {sp["w"]};
/** Düşüşte süzülüp inen şapka. */
export const CADI_SAPKA = {req("cadi-sapka")};
export const CADI_SAPKA_ORAN = {sa["h"]} / {sa["w"]};
"""
    with open(TS, "w") as f:
        f.write(ts)
    print(json.dumps(kayit["olcek"]), "bas_dx/dy", round(bas_dx), round(bas_dy))


if __name__ == "__main__":
    main()
