import sys, glob, os
from PIL import Image
import numpy as np
def olc(f):
    a=np.asarray(Image.open(f).convert("RGB")).astype(int); h=a.shape[0]
    if a.mean()>175: return None  # cam/flaş/kart: değerlendirme dışı
    b=a[int(h*0.36):int(h*0.85)]
    R,G,B=b[...,0],b[...,1],b[...,2]
    return int(((R>232)&(G>224)&(B>200)&(R-B<50)&(R-B>8)&(abs(R-G)<16)).sum())
for d in sys.argv[1:]:
    fs=sorted(glob.glob(d+"/kare/*.jpg")); v=[(olc(f),os.path.basename(f)) for f in fs]
    gec=[x for x in v if x[0] is not None]; sil=[x for x in gec if x[0]>4000]
    z=sorted({x[1][:3] for x in sil}); tum=sorted({x[1][:3] for x in v})
    print(f"{os.path.basename(d)}: kare={len(v)} degerlendirilen={len(gec)} siluet_kare={len(sil)} siluetli_ziplama={len(z)}/{len(tum)}")
    for x in sil[:200]: print("  ",x)
