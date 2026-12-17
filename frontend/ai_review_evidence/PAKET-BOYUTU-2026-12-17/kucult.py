# Büyük karakter görsellerini yarı boyuta indirir (ekranda w/h koddan gelir, piksel boyutu konumu etkilemez).
import glob, os, sys
from PIL import Image
ESIK, ORAN = 700, 0.5
satir = []
for f in sorted(glob.glob("assets/characters/**/*.png", recursive=True)):
    im = Image.open(f); w, h = im.size
    if max(w, h) < ESIK: continue
    once = os.path.getsize(f)
    r = im.convert("RGBA").resize((round(w * ORAN), round(h * ORAN)), Image.LANCZOS)
    r.save(f, "PNG", optimize=True)
    satir.append(f"{f}\t{w}x{h}\t{r.size[0]}x{r.size[1]}\t{once}\t{os.path.getsize(f)}")
print("\n".join(satir))
a = sum(int(s.split("\t")[3]) for s in satir); b = sum(int(s.split("\t")[4]) for s in satir)
print(f"TOPLAM {len(satir)} dosya {a/1e6:.1f} MB -> {b/1e6:.1f} MB", file=sys.stderr)
