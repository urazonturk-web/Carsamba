#!/usr/bin/env python3
"""Satılık karakter sayfalarını oyun karelerine keser, src/game/<ad>-pozlar.ts yazar (CADI-POZ / KORSAN-POZ 2026-12-12).

Kesim, ölçek ve pivot kuralları mafya-kes.py ile aynı (onun yardımcıları kullanılır). Ortak fark:
- Baş: yüz yalnız figürün üst %60'ında aranır (süpürge çalısı, şapka yaması, sakal gibi ten rengine yakın parçalar altta).
Cadı: süpürgenin çalı ucu çizmelerin yanında yerde; ayak ortası yalnız koyu çizme dolgusundan ölçülür.
  Düşüş sayfası: 1-2 düşüş pozu, 3 kameraya gelen süpürge, 4 şapka (5-6 eğik şapkalar kullanılmıyor; sallanma kodla).
Korsan: ayak = mafya-kes.py ayak (çizme + tahta bacak ucu).
  Düşüş sayfası: 1-2 düşüş pozu, 3 hazine haritası, 4-5 uçan papağan (iki kanat karesi), 6 şapka.
Disko (Diskodan Çıkamayan Dansçı): ayak = mafya-kes.py ayak (platform ayakkabılar); uçuş ölçeği afro alanından.
  Düşüş sayfası: 1-2 düşüş pozu, 3-4 disko topu (iki dönme karesi), 5 gözlük (6 boş).
Kullanım: python3 -I scripts/karakter-kes.py <cadi|korsan|disko> <sarj.png> <ucus.png> <dusus.png>
"""
import importlib.util, json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

_spec = importlib.util.spec_from_file_location("mk", os.path.join(os.path.dirname(os.path.abspath(__file__)), "mafya-kes.py"))
mk = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(mk)

KOK = mk.KOK
AD = sys.argv[1]
B = AD.upper()
CIKTI = os.path.join(KOK, f"assets/characters/{AD}")
TS = os.path.join(KOK, f"src/game/{AD}-pozlar.ts")
PARCA = {"cadi": [(2, "supurge"), (3, "sapka")], "korsan": [(2, "harita"), (3, "papagan-1"), (4, "papagan-2"), (5, "sapka")],
         "disko": [(2, "top-1"), (3, "top-2"), (4, "gozluk")]}[AD]
BASLIK = {
    "cadi": '// CADI-POZ-2026-12-12 (kullanıcı: "Koda geç"): Süpürgeli Cadı kareleri, Amca/Mafya ile aynı pivot kuralları.',
    "korsan": '// KORSAN-POZ-2026-12-12 (kullanıcı: "Koda geç"): Korsan kareleri, Amca/Mafya ile aynı pivot kuralları.',
    "disko": '// DISKO-POZ-2026-12-12 (kullanıcı: "Evet, 3\'ünü çizdir" + "işin tamamını yap"): Dansçı kareleri, Amca/Mafya ile aynı pivot kuralları.',
}[AD]


def ten_korsan(p):
    """Korsanın güneş yanığı teni (r-g ~100) mafya eşiğini aşıyor; kızıl sakal ise mavisi düşük (b<75) diye ayrılır."""
    r, g, b, al = [p[:, :, i].astype(int) for i in range(4)]
    return (al > 128) & (r > 190) & (g > 105) & (b > 78) & (r - g > 60) & (r - g < 130) & (g - b > 10) & (g - b < 65)


if AD == "korsan":
    mk.ten_maskesi = ten_korsan  # mk.bas bunu çağırır


def sapka_gen(p):
    """Korsanın üç köşe şapkası (üst %30'daki koyu kahve leke) genişliği: uçuş sayfasında yüz 3/4'e döndüğü için yüz yerine bu eşlenir."""
    r, g, b, al = [p[:, :, i].astype(int) for i in range(4)]
    m = (al > 128) & (r < 110) & (g < 100) & (b < 95) & (abs(r - b) < 40)
    m[int(p.shape[0] * 0.3):] = False
    lbl, n = ndimage.label(ndimage.binary_opening(m, np.ones((5, 5))))
    sz = ndimage.sum(np.ones_like(lbl), lbl, range(1, n + 1))
    xs = np.nonzero((lbl == int(np.argmax(sz)) + 1).any(axis=0))[0]
    return xs.max() - xs.min()


def afro_boy(p):
    """Dansçının afrosu: üst yarıdaki kahve piksellerin alanının karekökü (el/tarak afroyu bölse de alan sağlam kalır)."""
    r, g, b, al = [p[:, :, i].astype(int) for i in range(4)]
    m = (al > 128) & (r > 50) & (r < 190) & (g > 20) & (g < 110) & (b < 70) & (r - g > 30)
    m[int(p.shape[0] * 0.5):] = False
    return float(np.sqrt(m.sum()))


def bas(p):
    q = p.copy()
    ys = np.nonzero(q[:, :, 3].max(axis=1) > 24)[0]
    q[int(ys.min() + (ys.max() - ys.min()) * 0.6):] = 0
    w, hx, hy, _ = mk.bas(q)
    return w, hx, hy, ys.min()


def ayak_cizme(p):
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
    sarj_p, ucus_p, dusus_p = sys.argv[2:5]
    ayak = ayak_cizme if AD == "cadi" else mk.ayak
    os.makedirs(CIKTI, exist_ok=True)
    sarj = mk.hucreler(sarj_p, 5, 2, 9)
    ucus = mk.hucreler(ucus_p, 3, 2, 6)
    dusus = mk.hucreler(dusus_p, 3, 2, 5 if AD == "disko" else 6)  # disko: 6. hücre boş

    s_c = mk.DURUS_BOY / sarj[0].shape[0]
    bw0 = bas(sarj[0])[0] * s_c
    if AD == "korsan":
        # Uçuşta yüz 3/4 (yüz genişliği şişer) -> şapka genişliği eşlenir (ayakta kalkış karesi ile duruş).
        # Düşüşte kel (tüm kafa ten) -> uçuş ölçeği (aynı 512 px hücre, aynı çizim boyu).
        s_u = s_c * sapka_gen(sarj[0]) / sapka_gen(ucus[0])
        s_d = s_u
    elif AD == "disko":
        # Afro her karede aynı büyüklükte; yüz bazı karelerde 3/4. Düşüşte afro dağınık -> uçuş ölçeği.
        s_u = s_c * np.median([afro_boy(x) for x in sarj]) / np.median([afro_boy(x) for x in ucus])
        s_d = s_u
    else:
        s_u = bw0 / bas(ucus[5])[0]
        s_d = bw0 / bas(dusus[0])[0]
    kayit = {"olcek": {"sarj": s_c, "ucus": s_u, "dusus": s_d}, "sarj": [], "ucus": [], "dusus": []}

    for i, p in enumerate(sarj):
        q = mk.olcekle(p, s_c)
        fx, fy = ayak(q)
        kaydet(f"{AD}-sarj-{i}", q)
        kayit["sarj"].append({"w": q.shape[1], "h": q.shape[0], "pivotX": round(fx + mk.ANCHOR), "pivotY": round(fy)})

    q0 = mk.olcekle(sarj[0], s_c)
    k0 = kayit["sarj"][0]
    et = Image.new("RGBA", (516, 1103), (0, 0, 0, 0))
    et.alpha_composite(Image.fromarray(q0), (308 - k0["pivotX"], 1103 - k0["pivotY"]))
    et.save(os.path.join(CIKTI, f"{AD}-etiket.png"), optimize=True)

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
        kaydet(f"{AD}-ucus-{i + 1}", q)
        kayit["ucus"].append({"w": q.shape[1], "h": q.shape[0], "pivotX": round(piv[i][0]), "pivotY": round(piv[i][1])})

    for i in range(2):
        q = mk.olcekle(dusus[i], s_d)
        _, hx, _, htop = bas(q)
        kaydet(f"{AD}-dusus-{i + 1}", q)
        kayit["dusus"].append({"w": q.shape[1], "h": q.shape[0], "pivotX": round(hx - bas_dx), "pivotY": round(htop - bas_dy)})
    for i, ad in PARCA:
        kaydet(f"{AD}-{ad}", dusus[i])
        kayit[ad] = {"w": dusus[i].shape[1], "h": dusus[i].shape[0]}

    with open(os.path.join(CIKTI, "kareler.json"), "w") as f:
        json.dump(kayit, f, indent=1)

    req = lambda ad: f'require("@/assets/characters/{AD}/{ad}.png")'
    poz = lambda ad, k: f'{{ source: {req(ad)}, w: {k["w"]}, h: {k["h"]}, pivotX: {k["pivotX"]}, pivotY: {k["pivotY"]} }}'
    sarj_ts = ",\n  ".join(poz(f"{AD}-sarj-{i}", k) for i, k in enumerate(kayit["sarj"]))
    U = [poz(f"{AD}-ucus-{i + 1}", k) for i, k in enumerate(kayit["ucus"])]
    S0 = poz(f"{AD}-sarj-0", kayit["sarj"][0])
    esle = [S0, U[4], S0, U[2], U[1], U[3], U[0], U[2], U[3], U[4], U[5]] + U  # mafya-kes.py ile aynı eşleme
    tepki_ts = ",\n  ".join(esle)
    dusus_ts = ",\n  ".join(poz(f"{AD}-dusus-{i + 1}", kayit["dusus"][i]) for i in range(2))
    parca_ts = "".join(
        f'export const {B}_{ad.upper().replace("-", "_")} = {req(f"{AD}-{ad}")};\n'
        f'export const {B}_{ad.upper().replace("-", "_")}_ORAN = {kayit[ad]["h"]} / {kayit[ad]["w"]};\n'
        for _, ad in PARCA
    )
    ts = f"""// OTOMATİK: scripts/karakter-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).
{BASLIK}
// Ölçek: şarj {s_c:.4f}, uçuş {s_u:.4f}, düşüş {s_d:.4f} (sayfa pikseli -> oyun tuval pikseli).
import type {{ MafyaPoz }} from "./mafya-pozlar";

/** CHARGE_POSES karşılığı (9 kare). */
export const {B}_SARJ: readonly MafyaPoz[] = [
  {sarj_ts},
];

/** REACTION_POSES k 1–17 karşılığı (MAFYA_TEPKI ile aynı eşleme). */
export const {B}_TEPKI: readonly MafyaPoz[] = [
  {tepki_ts},
];

/** FALL_POSES karşılığı (2 kare; baş duruştaki baş noktasında). */
export const {B}_DUSUS: readonly MafyaPoz[] = [
  {dusus_ts},
];

/** Bitiş ve paylaşım kartı etiketi (Amca charge-000 tuvaliyle aynı 516x1103 yerleşim). */
export const {B}_ETIKET = {req(f"{AD}-etiket")};
/** Düşüş sahnesi parçaları. */
{parca_ts}"""
    with open(TS, "w") as f:
        f.write(ts)
    print(json.dumps(kayit["olcek"]), "bas_dx/dy", round(bas_dx), round(bas_dy))


if __name__ == "__main__":
    main()
