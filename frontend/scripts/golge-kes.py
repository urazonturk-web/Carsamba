# GOLGE-IS-BIRAKTI (2026-12-22, kullanıcı "Evet, girsin"): Kıvılcım 3×2 gölge sayfasını keser.
# Kare 1-4 (gölge): hepsi aynı 512×492 kutuya, ayak noktası (256, 480) olacak şekilde hizalanır; dosya yarı boyut.
#   Ayak noktası: en alt opak satır (y) ve en alt 8 satırdaki opak bölgenin ortası (x).
# Kare 6 (yalnız valiz): sıkı kırpılır, taban ortası pivot.
# Çıktı: assets/characters/golge/golge-1..4.png, valiz.png ve ölçüler (stdout, GolgeIsBirakti.tsx'e elle yazıldı).
import numpy as np
from PIL import Image
S = Image.open("ai_review_evidence/GOLGE-2026-12-22/kivilcim/golge-sayfa.png").convert("RGBA")
OUT = "assets/characters/golge"
KW, KH, PX, PY = 512, 492, 256, 480
def hucre(i):
    r, c = divmod(i, 3); return S.crop((c * 512, r * 512, c * 512 + 512, r * 512 + 512))
boylar = []
for i in range(4):  # 5. kare 4. ile neredeyse aynı; kullanılmıyor
    cell = hucre(i); a = np.array(cell)[..., 3]
    yb = np.where(a.max(1) > 100)[0].max(); yt = np.where(a.max(1) > 100)[0].min()
    fx = np.where(a[yb - 8:yb + 1].max(0) > 100)[0]; ax = (fx.min() + fx.max()) / 2
    # Önce 200 px paylı tuvale olduğu gibi koy (paste maskesi alfayı karesini alıp kenarları inceltiyordu), sonra kutuyu kes.
    tuval = Image.new("RGBA", (KW + 400, KH + 400), (0, 0, 0, 0))
    tuval.alpha_composite(cell, (200 + round(PX - ax), 200 + PY - int(yb + 1)))
    kutu = tuval.crop((200, 200, 200 + KW, 200 + KH))
    kutu.resize((KW // 2, KH // 2), Image.LANCZOS).save(f"{OUT}/golge-{i + 1}.png", optimize=True)
    boylar.append(int(yb + 1 - yt)); print(f"kare {i + 1}: boy {yb + 1 - yt}px ayakX {ax:.0f} kirpma_kaybi {int(a.astype(np.int64).sum() - np.array(kutu)[..., 3].astype(np.int64).sum())}")
cell = hucre(5); a = np.array(cell)[..., 3]
ys = np.where(a.max(1) > 8)[0]; xs = np.where(a.max(0) > 8)[0]
v = cell.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)); v.save(f"{OUT}/valiz.png", optimize=True)
print("valiz", v.size, "ayakta duran boy (kare 3):", boylar[2])
