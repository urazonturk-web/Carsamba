# TAM İSABET v2 adayları (2026-12-05, kullanıcı: ting "fazla ince, cam gibi değil, fazla müzikli, oyuna uymuyor").
# A: tavla pulu tahtaya "şak" (kalın, ahşap, nota yok). Seri arttıkça şaktan önce kısa pul tıkırtıları eklenir.
# B: tavla zarı tahtada tıkır tıkır yuvarlanıp durur. Seri arttıkça yuvarlanma uzar.
import numpy as np, wave, sys
SR=44100; out=sys.argv[1]
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); acc=0.0
    for i in range(len(x)): acc=(1-a)*x[i]+a*acc; y[i]=acc
    return y
def bp(x,lo,hi): return lp(x,hi)-lp(x,lo)
def wr(x,name):
    x=x/np.max(np.abs(x))*0.79
    f=int(0.02*SR); x[-f:]*=np.linspace(1,0,f)
    with wave.open(f"{out}/{name}.wav","wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
def tok(rng,g=1.0,koy=1.0):
    # ahşap tok vuruş: birkaç sönümlü mod (tahta kutu rezonansı) + kısa gürültü
    n=int(0.22*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for f,a,d in [(420*koy,1.0,0.030),(780*koy,0.6,0.018),(1350*koy,0.35,0.010),(2300*koy,0.2,0.006)]:
        x+=a*np.sin(2*np.pi*f*(1+0.01*rng.standard_normal())*t)*np.exp(-t/d)
    x+=bp(rng.standard_normal(n),600,3500)*np.exp(-t/0.004)*1.2
    x+=0.5*np.sin(2*np.pi*140*t)*np.exp(-t/0.04)  # masa gövdesi
    return x*g
def tik(rng,g=0.45):
    n=int(0.06*SR); t=np.arange(n)/SR
    x=np.sin(2*np.pi*(1700+300*rng.random())*t)*np.exp(-t/0.006)+bp(rng.standard_normal(n),1500,5000)*np.exp(-t/0.003)
    return x*g
for s in range(1,5):
    rng=np.random.default_rng(10+s)
    N=int(0.6*SR); x=np.zeros(N); p=0.0
    for k in range(s-1):  # seri: şaktan önce pul tıkırtıları
        i=int(p*SR); b=tik(rng); x[i:i+len(b)]+=b; p+=0.055
    i=int(p*SR); b=tok(rng,1.0+0.08*(s-1)); x[i:i+len(b)]+=b
    wr(x,f"pul-{s}")
for s in range(1,5):
    rng=np.random.default_rng(40+s)
    N=int(0.9*SR); x=np.zeros(N); p=0.0; n=3+2*s; gap=0.07
    for k in range(n):  # zar sekmeleri: aralık kısalır, son vuruş yerleşme
        i=int(p*SR); b=tok(rng,0.35+0.4*(k/n),koy=1.9)*0.7; b=b[:int(0.08*SR)]; x[i:i+len(b)]+=b
        p+=gap*(0.82**k)+0.012
    i=int(p*SR); b=tok(rng,0.9,koy=1.7); x[i:i+len(b)]+=b
    wr(x,f"zar-{s}")
print("ok")
