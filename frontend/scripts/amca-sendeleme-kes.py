# AMCA-SENDELEME (2026-12-20, kullanıcı "Evet, bağla"): Kıvılcım 3×2 sayfasını 6 kareye keser.
# Ölçek: UCUS-SAYFA gibi 1 hücre px = 2,5 mantıksal (2,3 ile boy eşitlenince baş duruş karesinden küçük kalıyordu); dosya mantıksalın yarısı.
# Pivot: en alt 25 satırdaki ayak bölgesinin ortası pivotun 86 px solunda (charge-000 gibi), pivotY = ayak tabanı.
import json, sys, numpy as np
from PIL import Image
K = 2.5
# Kullanım: python3 scripts/amca-sendeleme-kes.py [sayfa.png [çıkış öneki [kareler.json]]] (kışlık: kis/amca-sendele-kis)
src = sys.argv[1] if len(sys.argv) > 1 else "ai_review_evidence/AMCA-SENDELEME-2026-12-20/amca-sendeleme.png"
onek = sys.argv[2] if len(sys.argv) > 2 else "assets/characters/beden/amca-sendele"
js = sys.argv[3] if len(sys.argv) > 3 else "ai_review_evidence/AMCA-SENDELEME-2026-12-20/kareler.json"
s = Image.open(src).convert("RGBA"); out = []
for i in range(6):
    r, c = divmod(i, 3)
    cell = s.crop((c * 512, r * 512, c * 512 + 512, r * 512 + 512)); a = np.array(cell)[..., 3]
    ys = np.where(a.max(1) > 8)[0]; xs = np.where(a.max(0) > 8)[0]
    x0, x1, y0, y1 = max(0, xs.min() - 4), min(512, xs.max() + 5), max(0, ys.min() - 4), min(512, ys.max() + 5)
    yb = np.where(a.max(1) > 100)[0].max(); fx = np.where(a[yb - 25:yb + 1].max(0) > 100)[0]
    ayakOrta = (fx.min() + fx.max()) / 2
    k = cell.crop((x0, y0, x1, y1)); w, h = round((x1 - x0) * K), round((y1 - y0) * K)
    k.resize((round(w / 2), round(h / 2)), Image.LANCZOS).save(f"{onek}-{i + 1}.png", optimize=True)
    q = {"kare": i + 1, "w": w, "h": h, "pivotX": round((ayakOrta - x0) * K + 86), "pivotY": round((yb + 1 - y0) * K)}
    assert 0 < q["pivotX"] < w + 200 and 0 < q["pivotY"] <= h, q
    out.append(q)
json.dump(out, open(js, "w"), indent=1)
for q in out: print(q)
