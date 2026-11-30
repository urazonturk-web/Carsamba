# HAVA-KARE çamur/şapka (2026-11-30): ayakta duruş pozundaki (charge-000, 516×1103) başı, verilen kareye
# şablon eşleme ile yerleştirir -> (dx, dy, ölçek, açı). Özel gün şapkası kutusu bu dönüşümle kareye taşınır.
# Doğrulama: düşüş karesinde sonuç FALL_BOXES'taki elle konmuş kutularla karşılaştırılır.
import sys, json, numpy as np, cv2
from PIL import Image

def yukle(p):
    im = Image.open(p).convert('RGBA'); a = np.array(im).astype(np.float32)
    al = a[..., 3:4] / 255.0
    rgb = a[..., :3] * al + 128 * (1 - al)  # gri zemine
    return rgb.astype(np.uint8), (al[..., 0] * 255).astype(np.uint8)

BAS_Y1 = 440  # 516 tuvalde baş + bıyık
def bas_bul(kare_yolu):
    trgb, ta = yukle('assets/characters/charge-000-r12.png')
    trgb, ta = trgb[:BAS_Y1], ta[:BAS_Y1]
    frgb, fa = yukle(kare_yolu)
    H, W = fa.shape
    best = None
    for s in np.arange(0.86, 1.16, 0.03):
        for r in range(-24, 25, 3):
            th, tw = ta.shape
            # döndür + ölçekle (merkez etrafında), tuvali büyüt
            M = cv2.getRotationMatrix2D((tw / 2, th / 2), r, s)
            c, sn = abs(M[0, 0]), abs(M[0, 1])
            nw, nh = int(th * sn + tw * c) + 2, int(th * c + tw * sn) + 2
            M[0, 2] += nw / 2 - tw / 2; M[1, 2] += nh / 2 - th / 2
            rt = cv2.warpAffine(trgb, M, (nw, nh), borderValue=(128, 128, 128))
            ra = cv2.warpAffine(ta, M, (nw, nh), borderValue=0)
            if nh >= H or nw >= W: continue
            mask = (ra > 128).astype(np.uint8)
            res = cv2.matchTemplate(frgb[: int(H * 0.7)], rt, cv2.TM_SQDIFF, mask=cv2.merge([mask] * 3))
            v, _, loc, _ = cv2.minMaxLoc(res)
            v = v / max(1, mask.sum())
            if best is None or v < best[0]:
                best = (v, s, r, loc, M)
    v, s, r, loc, M = best
    return dict(hata=float(v), olcek=round(float(s), 3), aci=r, M=M.tolist(), loc=loc)

def kutu_tasi(sonuc, box):
    # box: standing tuvalinde {x,y,w,h}; merkezini dönüştür, w/h ölçekle, açı = -aci (cv2 saat yönü tersi pozitif)
    M = np.array(sonuc['M']); lx, ly = sonuc['loc']
    cx, cy = box['x'] + box['w'] / 2, box['y'] + box['h'] / 2
    px = M[0, 0] * cx + M[0, 1] * cy + M[0, 2] + lx
    py = M[1, 0] * cx + M[1, 1] * cy + M[1, 2] + ly
    w, h = box['w'] * sonuc['olcek'], box['h'] * sonuc['olcek']
    return dict(x=round(px - w / 2), y=round(py - h / 2), w=round(w), h=round(h), rot=-sonuc['aci'])

if __name__ == '__main__':
    for p in sys.argv[1:]:
        s = bas_bul(p)
        print(p, s['hata'], s['olcek'], s['aci'], kutu_tasi(s, dict(x=-30, y=-150, w=560, h=301)))
