# SENDELEME-HEPSI (2026-12-20, kullanıcı "Evet, bağla"): Mafya, Cadı, Korsan, Dansçı normal sendeleme sayfalarını keser,
# src/game/sendele-pozlar.ts'i yazar (elle düzeltme yapma; betiği yeniden çalıştır).
# Ölçek: dik 6. karenin boyu = karakterin duruş karesi (sarj-0) boyu. Pivot: duruş karesindeki "pivotX − ayak ortası" farkı
# aynı ölçümle (en alt 12 satırın alfa aralığının ortası) sendeleme karelerine uygulanır → duruştan sendelemeye ayak yerinde kalır.
import re, numpy as np
from PIL import Image
KAR = {"mafya": "MAFYA", "cadi": "CADI", "korsan": "KORSAN", "disko": "DISKO"}
def ayak(a, yb): fx = np.where(a[yb - 12:yb + 1].max(0) > 100)[0]; return (fx.min() + fx.max()) / 2
ts = ["// OTOMATİK: scripts/sendele-kes.py yazdı (elle düzeltme yapma; betiği yeniden çalıştır).",
      "// SENDELEME-HEPSI (2026-12-20, kullanıcı \"Evet, bağla\"): kıl payı kenarda sendeleme, REACTION_POSES k 18–23 karşılığı.",
      'import type { MafyaPoz } from "./mafya-pozlar";', ""]
for k, K in KAR.items():
    src = open(f"src/game/{k}-pozlar.ts").read()
    m = re.search(rf'{k}-sarj-0\.png"\), w: (\d+), h: (\d+), pivotX: (\d+), pivotY: (\d+)', src); w0, h0, px0, py0 = map(int, m.groups())
    a0 = np.array(Image.open(f"assets/characters/{k}/{k}-sarj-0.png").convert("RGBA"))[..., 3]; f0 = w0 / a0.shape[1]
    yb0 = np.where(a0.max(1) > 100)[0].max(); fark = px0 - ayak(a0, yb0) * f0
    boy0 = (np.where(a0.max(1) > 100)[0].max() - np.where(a0.max(1) > 100)[0].min()) * f0
    s = Image.open(f"ai_review_evidence/SENDELEME-HEPSI-2026-12-20/{k}-sendeleme.png").convert("RGBA")
    c6 = np.array(s.crop((1024, 512, 1536, 1024)))[..., 3]; ys6 = np.where(c6.max(1) > 100)[0]; S = boy0 / (ys6.max() - ys6.min())
    ts.append(f"/** {k}: ölçek {S:.4f} (sayfa px → tuval px), pivot farkı {fark:.0f}. */")
    ts.append(f"export const {K}_SENDELE: readonly MafyaPoz[] = [")
    for i in range(6):
        r, c = divmod(i, 3); cell = s.crop((c * 512, r * 512, c * 512 + 512, r * 512 + 512)); a = np.array(cell)[..., 3]
        ys = np.where(a.max(1) > 8)[0]; xs = np.where(a.max(0) > 8)[0]
        x0, x1, y0, y1 = max(0, xs.min() - 4), min(512, xs.max() + 5), max(0, ys.min() - 4), min(512, ys.max() + 5)
        yb = np.where(a.max(1) > 100)[0].max()
        w, h = round((x1 - x0) * S), round((y1 - y0) * S)
        cell.crop((x0, y0, x1, y1)).resize((round(w / 2), round(h / 2)), Image.LANCZOS).save(f"assets/characters/{k}/{k}-sendele-{i + 1}.png", optimize=True)
        pvx, pvy = round((ayak(a, yb) - x0) * S + fark), round((yb + 1 - y0) * S)
        assert -w < pvx < 2 * w and 0 < pvy <= h, (k, i, pvx, pvy)
        ts.append(f'  {{ source: require("@/assets/characters/{k}/{k}-sendele-{i + 1}.png"), w: {w}, h: {h}, pivotX: {pvx}, pivotY: {pvy} }},')
    ts.append("];"); ts.append("")
open("src/game/sendele-pozlar.ts", "w").write("\n".join(ts))
print("\n".join(ts))
