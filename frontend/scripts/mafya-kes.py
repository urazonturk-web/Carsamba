#!/usr/bin/env python3
"""MAFYA-POZ-2026-12-11: Mafya Babası sayfalarını oyun karelerine keser, pivotları ölçer, src/game/mafya-pozlar.ts yazar.

Kurallar (Amca ile aynı):
- Şarj/duruş kareleri: ayak tabanı pivotY, ayak ortası + 84 px pivotX (ANCHOR_SHIFT_PX).
- Ölçek: duruş karesi 1103 px boy (Amca charge-000 ile aynı ekran boyu). Uçuş ve düşüş sayfaları yüz genişliği
  (baş bölgesindeki ten pikselleri) duruşla eşitlenerek aynı ölçeğe getirilir.
- Uçuş 1, 5, 6 ayakta (taban pivotu); 2-4 havada: yüz noktası 1 ile 5 arasında doğrusal (Amca UCUS-SAYFA kuralı).
- Düşüş: baş, duruştaki baş noktasıyla aynı yerde (Amca FALL_POSES kuralı).
Kullanım: python3 -I scripts/mafya-kes.py <sarj.png> <ucus.png> <dusus.png>
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CIKTI = os.path.join(KOK, "assets/characters/mafya")
TS = os.path.join(KOK, "src/game/mafya-pozlar.ts")
DURUS_BOY = 1103
ANCHOR = 84
PAD = 6


def hucreler(path, cols, rows, adet):
    im = Image.open(path).convert("RGBA")
    W, H = im.size
    a = np.array(im)
    cw, ch = W / cols, H / rows
    lbl, n = ndimage.label(a[:, :, 3] > 24)
    sizes = ndimage.sum(np.ones_like(lbl), lbl, range(1, n + 1))
    coms = ndimage.center_of_mass(np.ones_like(lbl), lbl, range(1, n + 1))
    out = []
    for k in range(adet):
        c, r = k % cols, k // cols
        # Hücreye ait parçalar: ağırlık merkezi hücrede olan ve 400 px'ten büyük bileşenler (taşan kutu da dahil olur).
        ids = [i + 1 for i in range(n) if sizes[i] > 400 and c * cw <= coms[i][1] < (c + 1) * cw and r * ch <= coms[i][0] < (r + 1) * ch]
        m = np.isin(lbl, ids)
        ys, xs = np.nonzero(m)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        parca = a[y0:y1, x0:x1].copy()
        parca[~m[y0:y1, x0:x1]] = 0
        out.append(parca)
    return out


def ten_maskesi(p):
    r, g, b, al = [p[:, :, i].astype(int) for i in range(4)]
    return (al > 128) & (r > 170) & (g > 120) & (b > 80) & (r - b > 40) & (r - g > 15) & (r - g < 90)


def bas(p):
    """Yüz = en büyük ten bileşeni (eller ayrı bileşen kalır): (genişlik, merkez x, merkez y, figür tepe y)."""
    lbl, n = ndimage.label(ten_maskesi(p))
    sizes = ndimage.sum(np.ones_like(lbl), lbl, range(1, n + 1))
    ys, xs = np.nonzero(lbl == int(np.argmax(sizes)) + 1)
    tepe = np.nonzero(p[:, :, 3].max(axis=1) > 24)[0].min()
    return xs.max() - xs.min(), xs.mean(), ys.mean(), tepe


def ayak(p):
    al = p[:, :, 3] > 24
    satir = np.nonzero(al.any(axis=1))[0].max()
    band = al[max(0, satir - int(p.shape[0] * 0.04)):satir + 1]
    xs = np.nonzero(band.any(axis=0))[0]
    return (xs.min() + xs.max()) / 2, satir + 1


def olcekle(p, s):
    im = Image.fromarray(p)
    im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    tuval = Image.new("RGBA", (im.width + 2 * PAD, im.height + 2 * PAD), (0, 0, 0, 0))
    tuval.paste(im, (PAD, PAD))
    return np.array(tuval)


def kaydet(ad, p):
    Image.fromarray(p).save(os.path.join(CIKTI, ad + ".png"), optimize=True)


def main():
    sarj_p, ucus_p, dusus_p = sys.argv[1:4]
    os.makedirs(CIKTI, exist_ok=True)
    sarj = hucreler(sarj_p, 5, 2, 9)
    ucus = hucreler(ucus_p, 3, 2, 6)
    dusus = hucreler(dusus_p, 3, 2, 6)

    s_c = DURUS_BOY / sarj[0].shape[0]
    bw0 = bas(sarj[0])[0] * s_c
    s_u = bw0 / bas(ucus[5])[0]
    s_d = bw0 / bas(dusus[0])[0]
    kayit = {"olcek": {"sarj": s_c, "ucus": s_u, "dusus": s_d}, "sarj": [], "ucus": [], "dusus": []}

    for i, p in enumerate(sarj):
        q = olcekle(p, s_c)
        fx, fy = ayak(q)
        kaydet(f"mafya-sarj-{i}", q)
        kayit["sarj"].append({"w": q.shape[1], "h": q.shape[0], "pivotX": round(fx + ANCHOR), "pivotY": round(fy)})

    # Bitiş/paylaşım kartı etiketi: Amca'nın 516x1103 duruş tuvaliyle aynı yerleşim (pivot 308, taban altta),
    # böylece kartlardaki kırpma ölçüleri değişmeden kullanılır.
    q0 = olcekle(sarj[0], s_c)
    k0 = kayit["sarj"][0]
    et = Image.new("RGBA", (516, 1103), (0, 0, 0, 0))
    et.alpha_composite(Image.fromarray(q0), (308 - k0["pivotX"], 1103 - k0["pivotY"]))
    et.save(os.path.join(CIKTI, "mafya-etiket.png"), optimize=True)

    # Duruştaki baş noktası pivota göre (düşüş için).
    d0 = kayit["sarj"][0]
    q0 = olcekle(sarj[0], s_c)
    _, hx, _, htop = bas(q0)
    bas_dx, bas_dy = hx - d0["pivotX"], htop - d0["pivotY"]

    uq = [olcekle(p, s_u) for p in ucus]
    yuz = [bas(q)[1:3] for q in uq]
    piv = [None] * 6
    for i in (0, 4, 5):
        fx, fy = ayak(uq[i])
        piv[i] = (fx + ANCHOR, fy)
    o1 = (yuz[0][0] - piv[0][0], yuz[0][1] - piv[0][1])
    o5 = (yuz[4][0] - piv[4][0], yuz[4][1] - piv[4][1])
    for i in (1, 2, 3):
        t = i / 4
        piv[i] = (yuz[i][0] - (o1[0] + (o5[0] - o1[0]) * t), yuz[i][1] - (o1[1] + (o5[1] - o1[1]) * t))
    for i, q in enumerate(uq):
        kaydet(f"mafya-ucus-{i + 1}", q)
        kayit["ucus"].append({"w": q.shape[1], "h": q.shape[0], "pivotX": round(piv[i][0]), "pivotY": round(piv[i][1])})

    adlar = ["dusus-1", "dusus-2", "parcalar", "adam-sil-1", "adam-sil-2", "adam-bekle"]
    for i, p in enumerate(dusus):
        if i < 2:
            q = olcekle(p, s_d)
            _, hx, _, htop = bas(q)
            kaydet(f"mafya-{adlar[i]}", q)
            kayit["dusus"].append({"w": q.shape[1], "h": q.shape[0], "pivotX": round(hx - bas_dx), "pivotY": round(htop - bas_dy)})
        else:
            if i != 2:  # parçalar hücresi aşağıda tek tek kesilir
                Image.fromarray(p).save(os.path.join(CIKTI, f"mafya-{adlar[i]}.png"), optimize=True)
            kayit["dusus"].append({"w": p.shape[1], "h": p.shape[0]})

    # Parçalar hücresi: kasket, keman kutusu, karanfil, gözlük ayrı ayrı (soldan sağa, yukarıdan aşağı değil: alan sırası).
    p = dusus[2]
    lbl, n = ndimage.label(p[:, :, 3] > 24)
    objs = ndimage.find_objects(lbl)
    sizes = ndimage.sum(np.ones_like(lbl), lbl, range(1, n + 1))
    sira = [i for i in np.argsort(-sizes) if sizes[i] > 300]
    kayit["parca"] = []
    for j, i in enumerate(sira):
        sl = objs[i]
        q = p[sl].copy()
        q[lbl[sl] != i + 1] = 0
        Image.fromarray(q).save(os.path.join(CIKTI, f"mafya-parca-{j + 1}.png"), optimize=True)
        kayit["parca"].append({"w": q.shape[1], "h": q.shape[0]})

    with open(os.path.join(CIKTI, "kareler.json"), "w") as f:
        json.dump(kayit, f, indent=1)

    req = lambda ad: f'require("@/assets/characters/mafya/{ad}.png")'
    poz = lambda ad, k: f'{{ source: {req(ad)}, w: {k["w"]}, h: {k["h"]}, pivotX: {k["pivotX"]}, pivotY: {k["pivotY"]} }}'
    sarj_ts = ",\n  ".join(poz(f"mafya-sarj-{i}", k) for i, k in enumerate(kayit["sarj"]))
    U = [poz(f"mafya-ucus-{i + 1}", k) for i, k in enumerate(kayit["ucus"])]
    S0 = poz("mafya-sarj-0", kayit["sarj"][0])
    # REACTION_POSES k 1–17 karşılığı (Amca'nın tepki/ara pozları için Mafya çizimi yok -> en yakın kare).
    esle = [S0, U[4], S0, U[2], U[1], U[3], U[0], U[2], U[3], U[4], U[5]] + U
    tepki_ts = ",\n  ".join(esle)
    dusus_ts = ",\n  ".join(poz(f"mafya-{adlar[i]}", kayit["dusus"][i]) for i in range(2))
    a3, a4, a5 = kayit["dusus"][3], kayit["dusus"][4], kayit["dusus"][5]
    ts = f"""// OTOMATİK: scripts/mafya-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
// MAFYA-POZ-2026-12-11 (kullanıcı: "Kutuyu düzelt, sonra koda geç"): Mafya Babası kareleri, Amca ile aynı pivot kuralları.
// Ölçek: şarj {s_c:.4f}, uçuş {s_u:.4f}, düşüş {s_d:.4f} (sayfa pikseli -> oyun tuval pikseli).
export type MafyaPoz = {{ source: number; w: number; h: number; pivotX: number; pivotY: number }};

/** CHARGE_POSES karşılığı (9 kare). */
export const MAFYA_SARJ: readonly MafyaPoz[] = [
  {sarj_ts},
];

/** REACTION_POSES k 1–17 karşılığı: 1 silkele, 2 denge, 3 oh be -> duruş/uzanma; 4–11 Amca ara kareleri -> en yakın uçuş karesi; 12–17 uçuş sayfası. */
export const MAFYA_TEPKI: readonly MafyaPoz[] = [
  {tepki_ts},
];

/** FALL_POSES karşılığı (2 kare; baş duruştaki baş noktasında). */
export const MAFYA_DUSUS: readonly MafyaPoz[] = [
  {dusus_ts},
];

/** Düşüş sahnesi: camı silen adam (2 kare) ve bekleyen adam; uçan parçalar sayfası. */
export const MAFYA_ADAM_SIL = [{req("mafya-adam-sil-1")}, {req("mafya-adam-sil-2")}] as const;
export const MAFYA_ADAM_SIL_ORAN = {a3["h"]} / {a3["w"]};
export const MAFYA_ADAM_SIL2_ORAN = {a4["h"]} / {a4["w"]};
export const MAFYA_ADAM_BEKLE = {req("mafya-adam-bekle")};
export const MAFYA_ADAM_BEKLE_ORAN = {a5["h"]} / {a5["w"]};
/** Bitiş ve paylaşım kartı etiketi (Amca charge-000 tuvaliyle aynı 516x1103 yerleşim). */
export const MAFYA_ETIKET = {req("mafya-etiket")};
/** Düşüşte ekrana fırlayan keman kutusu (parçalar hücresinin en büyük parçası). */
export const MAFYA_KUTU = {req("mafya-parca-1")};
export const MAFYA_KUTU_ORAN = {kayit["parca"][0]["h"]} / {kayit["parca"][0]["w"]};
"""
    with open(TS, "w") as f:
        f.write(ts)
    print(json.dumps(kayit["olcek"]), "bas_dx/dy", round(bas_dx), round(bas_dy))


if __name__ == "__main__":
    main()
