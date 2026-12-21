# MEVSIM-KIYAFET (2026-12-21, kullanıcı "Kış, yağmur, pijama" + "Hepsini başlat"): Mafya, Cadı, Korsan, Dansçı mevsim sayfalarını keser,
# src/game/mevsim-pozlar.ts'i yazar (elle düzeltme yapma; betiği yeniden çalıştır).
# Yöntem: sayfalar mevcut karelerden aynı yerleşimle kuruldu (scripts/mevsim-sayfa.py, yerlesim.json). Kıvılcım yalnız kıyafeti değiştirdi;
# her karenin eski kutusu PAY kadar genişletilip hücre içinden kesilir, eski ölçeğe döndürülür → pivot = eski pivot + genişleme payı.
# Sendeleme: scripts/sendele-kes.py'nin normal sayfadaki kutusu, mevsim sayfasında PAY kadar genişletilir.
import re, json, os, sys, numpy as np
from PIL import Image
E_ = "ai_review_evidence/MEVSIM-KIYAFET-2026-12-21"; R = "assets/characters"; PAY = 22
KAR = {"mafya": "MAFYA", "cadi": "CADI", "korsan": "KORSAN", "disko": "DISKO"}; MEV = ["kis", "yagmur", "pijama"]
Y = json.load(open(f"{E_}/yerlesim.json"))
def yukle(p, boy):
    im = Image.open(p).convert("RGBA")
    if im.size != boy: im = im.resize(boy, Image.LANCZOS)
    a = np.array(im).astype(int); key = np.minimum(a[..., 0], a[..., 2]) - a[..., 1]  # #FF00FF yedeği (kenar yumuşatması dahil)
    if (key > 150).mean() > 0.2: a[..., 3] = np.where(key > 110, 0, np.where(key > 50, a[..., 3] * (110 - key) // 60, a[..., 3]))
    a = a.astype("uint8")
    return Image.fromarray(a)
def hizala(kaynak, uret):
    """Kıvılcım bazı karelerde figürü biraz küçültüp kaydırıyor (çömelme, düşüş). Üretilen hücreyi, kaynak hücrenin alfa
    maskesiyle en çok örtüşecek ölçek+kaydırmaya getirir (ayak tabanı eski yerine oturur). Dönüş: hizalı hücre, IoU önce/sonra."""
    A = np.array(kaynak)[..., 3] > 60; B0 = np.array(uret)[..., 3] > 60; W, H = kaynak.size
    def iou(m): return (A & m).sum() / max(1, (A | m).sum())
    a4 = A[::4, ::4]; en = (-1, 1.0, 0, 0)
    ys, xs = np.where(B0); cx, cy = (xs.min() + xs.max()) / 2, ys.max()  # ölçek merkezi: ayak altı
    for sc in np.arange(0.85, 1.26, 0.025):
        m = Image.fromarray(B0.astype("uint8") * 255).transform((W, H), Image.AFFINE, (1 / sc, 0, cx - cx / sc, 0, 1 / sc, cy - cy / sc))
        m4 = np.array(m)[::4, ::4] > 127
        for dy in range(-12, 13):
            for dx in range(-12, 13):
                r = np.roll(np.roll(m4, dy, 0), dx, 1); v = (a4 & r).sum() / max(1, (a4 | r).sum())
                if v > en[0]: en = (v, sc, dx * 4, dy * 4)
    _, sc, dx, dy = en
    T = (1 / sc, 0, cx - (cx + dx) / sc, 0, 1 / sc, cy - (cy + dy) / sc)
    h = uret.transform((W, H), Image.AFFINE, T, resample=Image.BICUBIC)
    return h, iou(B0), iou(np.array(h)[..., 3] > 60), sc
def kaydet(im, p):  # 256 renk: tek kare ~4 kat küçük (çizgi film, düz boya)
    im.quantize(256, method=Image.Quantize.FASTOCTREE).save(p, optimize=True)
ts = ["// OTOMATİK: scripts/mevsim-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).",
      "// MEVSIM-KIYAFET (2026-12-21): Mafya, Cadı, Korsan, Dansçı kış / yağmur / pijama kareleri (KARE ile aynı dizilim).",
      'import type { MafyaPoz } from "./mafya-pozlar";', "type Set = { sarj: readonly MafyaPoz[]; tepki: readonly MafyaPoz[]; dusus: readonly MafyaPoz[]; yalniz: readonly (MafyaPoz | null)[] };", ""]
tablo = {}; RAPOR = []
for k, K in KAR.items():
    os.makedirs(f"{R}/{k}/mevsim", exist_ok=True)
    pz = "".join(open(f"src/game/{x}.ts").read() for x in [f"{k}-pozlar", "sendele-pozlar", "korsan-yalniz", "mafya-canta", "cadi-cali", "disko-peruk"])
    tablo[k] = {}
    for m in MEV:
        es = {}  # eski dosya -> (yeni dosya, dx, dy, yeniW, yeniH) png pikselinde
        for sy in ["sarj", "ucus", "yalniz"]:
            sp = f"{E_}/{k}-{sy}-{m}.png"
            if not os.path.exists(sp): print("YOK", sp); continue
            sh = yukle(sp, (1023, 1536)); s = Y[f"{k}-{sy}"]["olcek"]
            kz = Image.open(f"{E_}/{k}-{sy}-kaynak.png").convert("RGBA")
            for f in Y[f"{k}-{sy}"]["kareler"]:
                c = f["hucre"]; cx, cy = (c % 3) * 341, (c // 3) * 512
                hz, i0, i1, sc = hizala(kz.crop((cx, cy, cx + 341, cy + 512)), sh.crop((cx, cy, cx + 341, cy + 512))); sh.paste(hz, (cx, cy))
                RAPOR.append(f"{k} {sy} {m} {c + 1}: IoU {i0:.2f} -> {i1:.2f} (ölçek {sc:.3f})")
                x0, y0 = max(cx, f["x"] - PAY), max(cy, f["y"] - PAY); x1, y1 = min(cx + 341, f["x"] + f["w"] + PAY), min(cy + 512, f["y"] + f["h"] + PAY)
                nw, nh = round((x1 - x0) / s), round((y1 - y0) / s)
                ad = os.path.basename(f["kaynak"]).replace(".png", f"-{m}.png")
                kaydet(sh.crop((x0, y0, x1, y1)).resize((nw, nh), Image.LANCZOS), f"{R}/{k}/mevsim/{ad}")
                es[os.path.basename(f["kaynak"])] = (ad, (f["x"] - x0) / s, (f["y"] - y0) / s, nw, nh, f["ow"])
        # sendeleme: kış sayfası SENDELEME-HEPSI'de, yağmur/pijama burada
        sp = f"ai_review_evidence/SENDELEME-HEPSI-2026-12-20/{k}-sendeleme-kis.png" if m == "kis" else f"{E_}/{k}-sendele-{m}.png"
        n0 = Image.open(f"ai_review_evidence/SENDELEME-HEPSI-2026-12-20/{k}-sendeleme.png").convert("RGBA")
        if os.path.exists(sp):
            sh = yukle(sp, n0.size)
            for i in range(6):
                r, c = divmod(i, 3); a = np.array(n0.crop((c * 512, r * 512, c * 512 + 512, r * 512 + 512)))[..., 3]
                ys = np.where(a.max(1) > 8)[0]; xs = np.where(a.max(0) > 8)[0]
                x0, x1, y0, y1 = max(0, xs.min() - 4), min(512, xs.max() + 5), max(0, ys.min() - 4), min(512, ys.max() + 5)
                X0, X1, Y0, Y1 = max(0, x0 - PAY), min(512, x1 + PAY), max(0, y0 - PAY), min(512, y1 + PAY)
                cell, i0, i1, sc = hizala(n0.crop((c * 512, r * 512, c * 512 + 512, r * 512 + 512)), sh.crop((c * 512, r * 512, c * 512 + 512, r * 512 + 512)))
                RAPOR.append(f"{k} sendele {m} {i + 1}: IoU {i0:.2f} -> {i1:.2f} (ölçek {sc:.3f})")
                eski = Image.open(f"{R}/{k}/{k}-sendele-{i + 1}.png"); oran = eski.width / (x1 - x0)  # sayfa px -> png px
                nw, nh = round((X1 - X0) * oran), round((Y1 - Y0) * oran); ad = f"{k}-sendele-{i + 1}-{m}.png"
                kaydet(cell.crop((X0, Y0, X1, Y1)).resize((nw, nh), Image.LANCZOS), f"{R}/{k}/mevsim/{ad}")
                es[f"{k}-sendele-{i + 1}.png"] = (ad, (x0 - X0) * oran, (y0 - Y0) * oran, nw, nh, eski.width)
        else: print("YOK", sp)
        def donustur(blok):
            out = []
            for satir in re.findall(r'^\s*(null|\{ source.*\}),\s*$', blok, re.M):
                if satir == "null": out.append("  null,"); continue
                d, w, h, px, py = re.search(r'/(\w[\w-]*\.png)"\), w: (\d+), h: (\d+), pivotX: (-?\d+), pivotY: (-?\d+)', satir).groups()
                w, h, px, py = map(int, (w, h, px, py))
                if d not in es: out.append(f'  {{ source: require("@/assets/characters/{k}/{d}"), w: {w}, h: {h}, pivotX: {px}, pivotY: {py} }},'); continue
                ad, dx, dy, nw, nh, ow = es[d]; f = w / ow
                out.append(f'  {{ source: require("@/assets/characters/{k}/mevsim/{ad}"), w: {round(nw * f)}, h: {round(nh * f)}, pivotX: {round(px + dx * f)}, pivotY: {round(py + dy * f)} }},')
            return out
        bl = dict(re.findall(r'(\w+): readonly \(?MafyaPoz(?: \| null\))?\[\] = \[(.*?)\n\];', pz, re.S))
        for ad in ["SARJ", "TEPKI", "DUSUS"]:
            ts += [f"const {K}_{ad}_{m.upper()}: readonly MafyaPoz[] = ["] + donustur(bl[f"{K}_{ad}"]) + ["];"]
        ts += [f"const {K}_SENDELE_{m.upper()}: readonly MafyaPoz[] = ["] + donustur(bl[f"{K}_SENDELE"]) + ["];"]
        YZ = {"mafya": "MAFYA_TEPKI_CANTASIZ", "cadi": "CADI_TEPKI_DIZ", "korsan": "KORSAN_TEPKI_YALNIZ", "disko": "DISKO_TEPKI_KEL"}[k]
        ts += [f"const {K}_YALNIZ_{m.upper()}: readonly (MafyaPoz | null)[] = ["] + donustur(bl[YZ]) + ["];", ""]
        dus = "DISKO_DUSUS_KEL" if k == "disko" else f"{K}_DUSUS"  # Dansçı düşüşte kel (ChargePoses KARE ile aynı)
        if k == "disko": ts += [f"const DISKO_DUSUS_KEL_{m.upper()}: readonly MafyaPoz[] = ["] + donustur(bl[dus]) + ["];", ""]
        tablo[k][m] = f"{{ sarj: {K}_SARJ_{m.upper()}, tepki: [...{K}_TEPKI_{m.upper()}, ...{K}_SENDELE_{m.upper()}], dusus: {dus}_{m.upper()}, yalniz: {K}_YALNIZ_{m.upper()} }}"
ts.append("export type Mevsim = \"kis\" | \"yagmur\" | \"pijama\";")
ts.append("export const MEVSIM_KARE: Record<\"mafya\" | \"cadi\" | \"korsan\" | \"disko\", Record<Mevsim, Set>> = {")
for k in KAR: ts.append(f"  {k}: {{ " + ", ".join(f"{m}: {tablo[k][m]}" for m in MEV) + " },")
ts.append("};"); open("src/game/mevsim-pozlar.ts", "w").write("\n".join(ts) + "\n"); open(f"{E_}/hizalama.txt", "w").write("\n".join(RAPOR) + "\n"); print("yazildi", len(ts))
