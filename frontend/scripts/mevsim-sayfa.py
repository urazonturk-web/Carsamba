"""MEVSIM-KIYAFET: karakterin mevcut karelerini 3×3 sayfaya dizer (1024×1536, hücre 341×512), yerleşimi JSON'a yazar.
Kesme tarafı aynı JSON'la hücreyi geri ölçekleyip pivotu taşır. Kullanım: mevsim-sayfa.py <çıkış klasörü>"""
import sys, json, glob, os
from PIL import Image
CW, CH, PAY = 341, 512, 24
def sayfa(dosyalar, cikis):
    ims = [Image.open(f).convert("RGBA") for f in dosyalar]
    s = min(min((CW - 24) / i.width, (CH - 40) / i.height) for i in ims)  # tek ölçek: kareler arası boy oranı korunur
    sh, yer = Image.new("RGBA", (CW * 3, CH * 3), (0, 0, 0, 0)), []
    for n, (f, i) in enumerate(zip(dosyalar, ims)):
        w, h = round(i.width * s), round(i.height * s)
        x, y = (n % 3) * CW + (CW - w) // 2, (n // 3) * CH + CH - PAY - h
        sh.paste(i.resize((w, h), Image.LANCZOS), (x, y))
        yer.append({"kaynak": f, "x": x, "y": y, "w": w, "h": h, "ow": i.width, "oh": i.height, "hucre": n})
    sh.save(cikis); return {"olcek": s, "kareler": yer}
out = sys.argv[1]; R = "assets/characters"; dz = json.load(open(f"{out}/yerlesim.json")) if os.path.exists(f"{out}/yerlesim.json") else {}
# Özel hâl kareleri (ChargePoses YALNIZ + Dansçı kel düşüş): ayrı sayfa, ikinci tur.
YALNIZ = {"mafya": ["mafya-para-kapan-1", "mafya-para-kapan-2"], "cadi": ["cadi-diz"],
          "korsan": [f"korsan-yalniz-ucus-{i}" for i in range(1, 7)],
          "disko": [f"disko-kel-ucus-{i}" for i in range(1, 7)] + ["disko-kel-dusus-1", "disko-kel-dusus-2"]}
for k in ["mafya", "cadi", "korsan", "disko"]:
    sarj = [f"{R}/{k}/{k}-sarj-{i}.png" for i in range(9)]
    ud = [f"{R}/{k}/{k}-ucus-{i}.png" for i in range(1, 7)] + sorted(glob.glob(f"{R}/{k}/{k}-dusus-*.png"))
    assert all(os.path.exists(f) for f in sarj + ud) and len(ud) <= 9
    if f"{k}-sarj" not in dz: dz[f"{k}-sarj"] = sayfa(sarj, f"{out}/{k}-sarj-kaynak.png")
    if f"{k}-ucus" not in dz: dz[f"{k}-ucus"] = sayfa(ud, f"{out}/{k}-ucus-kaynak.png")
    if f"{k}-yalniz" not in dz: dz[f"{k}-yalniz"] = sayfa([f"{R}/{k}/{x}.png" for x in YALNIZ[k]], f"{out}/{k}-yalniz-kaynak.png")
json.dump(dz, open(f"{out}/yerlesim.json", "w"), indent=1)
print({a: (round(b["olcek"], 3), len(b["kareler"])) for a, b in dz.items()})
