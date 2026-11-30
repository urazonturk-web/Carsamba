# UCUS-SAYFA-KIYAFET (2026-11-30, yağmur betiğinden): Kıvılcım'ın kıyafetli (kış/pijama) 6 karelik sayfasını (1536×1024, 3×2, 512 px hücre)
# oyundaki amca-sayfa-*.png karelerine hizalar. Kesim UCUS-SAYFA ile aynı: alfa < 8 sıfır, ×2,5 LANCZOS.
# Hiza: yağmurluk yalnız üst gövdeyi değiştirir → bacak/ayakkabı bölgesinin (alt %38) alfa farkı en aza indirilir.
# Çıktı tuvali özgün karenin tuvali (aynı w/h/pivot); kasket üstten taşarsa tuval yukarı büyütülür ve pivotY o kadar artar.
import json, sys
import numpy as np
from PIL import Image

SRC = sys.argv[1]  # amca-ucus-sayfa-<ek>.png
OUT = sys.argv[2]  # çıktı klasörü
EK = sys.argv[3]   # kis | pijama
# Hiza bölgesi (kare yüksekliğinin oranı): kış yalnız baş/boyun -> alt %38 (bacak+ayakkabı);
# pijama ayakkabıyı da değiştirir -> %45–%80 (gövde+bacak, terlik hariç).
LO, HI = (0.62, 1.0) if EK == 'kis' else (0.45, 0.80)
ADLAR = ['1-itis', '2-yukselis', '3-suzulme', '4-dusus', '5-uzanma', '6-comelme']
K = 2.5

sheet = Image.open(SRC).convert('RGBA')
a = np.array(sheet)
# Magenta yedek arka plan (Kıvılcım şeffaflık veremezse)
mag = (a[..., 0] > 200) & (a[..., 1] < 80) & (a[..., 2] > 200)
if mag.mean() > 0.2:
    a[mag, 3] = 0
a[a[..., 3] < 8, 3] = 0
sheet = Image.fromarray(a)
cw, ch = sheet.width // 3, sheet.height // 2
sonuc = {}
for i, ad in enumerate(ADLAR):
    O = Image.open(f'assets/characters/beden/amca-sayfa-{ad}.png').convert('RGBA')
    W, H = O.size
    oa = np.array(O)[..., 3].astype(float) / 255
    cell = sheet.crop(((i % 3) * cw, (i // 3) * ch, (i % 3 + 1) * cw, (i // 3 + 1) * ch))
    bb = cell.getbbox()
    fig = cell.crop(bb)
    fig = fig.resize((round(fig.width * K), round(fig.height * K)), Image.LANCZOS)
    fa = np.array(fig)[..., 3].astype(float) / 255
    fw, fh = fig.size
    # kaba konum: alt kenarlar ve sol kenar hizalı (özgün kesim de bbox+20)
    y0 = H - 20 - fh
    x0 = 20
    lo, hi = int(H * LO), int(H * HI)
    best = None
    for dy in range(-60, 61, 2):
        for dx in range(-140, 61, 2):  # atkı ucu sola taşınca bbox kayar
            c = np.zeros((H, W))
            X, Y = x0 + dx, y0 + dy
            xs0, ys0 = max(0, X), max(0, Y)
            xs1, ys1 = min(W, X + fw), min(H, Y + fh)
            if xs1 <= xs0 or ys1 <= ys0:
                continue
            c[ys0:ys1, xs0:xs1] = fa[ys0 - Y:ys1 - Y, xs0 - X:xs1 - X]
            d = np.abs(oa[lo:hi] - c[lo:hi]).mean()
            if best is None or d < best[0]:
                best = (d, dx, dy)
    d, dx, dy = best
    X, Y = x0 + dx, y0 + dy
    ust = max(0, 20 - Y)  # bere/külah üstten taşarsa
    sol = max(0, -X)
    sag = max(0, X + fw - W)
    alt = max(0, Y + fh - H)
    T = Image.new('RGBA', (W + sol + sag, H + ust + alt), (0, 0, 0, 0))
    T.alpha_composite(fig, (X + sol, Y + ust))
    T.save(f'{OUT}/amca-sayfa-{ad}-{EK}.png')
    # örtüşme (bacak bölgesi) — kanıt için
    sonuc[ad] = dict(fark=round(d, 4), dx=dx, dy=dy, ust=ust, sol=sol, sag=sag, alt=alt, w=T.width, h=T.height)
    print(ad, sonuc[ad])
json.dump(sonuc, open(f'{OUT}/hizalama.json', 'w'), indent=1)
