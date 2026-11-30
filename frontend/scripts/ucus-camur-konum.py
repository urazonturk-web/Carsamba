# HAVA-KARE çamur (2026-11-30): ayakta duruşta 7 çamur lekesi (DIRT_SPOTS, 516 tuval oranı) var; uçuş sayfa karelerinde
# lekeler eşofmanın bordo piksellerine konur. Her leke için duruştaki konumunun gövdeye göre oranı (bbox içinde) kareye taşınır,
# sonra en yakın bordo piksele çekilir; çap duruştakiyle aynı (baş ölçeği 0,89).
import json, numpy as np
from PIL import Image
SPOTS = [(0.52, 0.58, 0.30), (0.40, 0.72, 0.22), (0.60, 0.82, 0.24), (0.45, 0.90, 0.18), (0.66, 0.30, 0.16), (0.34, 0.47, 0.20), (0.56, 0.20, 0.14)]
AD = ['1-itis', '2-yukselis', '3-suzulme', '4-dusus', '5-uzanma', '6-comelme']
def bordo(p):
    a = np.array(Image.open(p).convert('RGBA')).astype(int)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    return (al > 200) & (r > 90) & (r < 200) & (g < 70) & (b < 80) & (r > g * 2)
S = bordo('assets/characters/charge-000-r12.png')
ys, xs = np.nonzero(S); sx0, sx1, sy0, sy1 = xs.min(), xs.max(), ys.min(), ys.max()
out = {}
for ad in AD:
    p = f'assets/characters/beden/amca-sayfa-{ad}.png'
    B = bordo(p); fy, fx = np.nonzero(B); fx0, fx1, fy0, fy1 = fx.min(), fx.max(), fy.min(), fy.max()
    W = Image.open(p).size
    L = []
    for (x, y, d) in SPOTS:
        X, Y = x * 516, y * 1103
        u, v = (X - sx0) / (sx1 - sx0), (Y - sy0) / (sy1 - sy0)  # duruşta eşofman kutusundaki oran
        tx, ty = fx0 + u * (fx1 - fx0), fy0 + v * (fy1 - fy0)
        k = np.argmin((fx - tx) ** 2 + (fy - ty) ** 2)  # en yakın bordo piksel
        D = d * 516 * 0.89 * 0.8
        L.append(dict(x=int(fx[k]), y=int(fy[k]), d=round(D)))
    out[12 + AD.index(ad)] = L
print(json.dumps(out))
