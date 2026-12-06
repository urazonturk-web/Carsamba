# TAM İSABET v3 (2026-12-05, kullanıcı örneği: Candy Crush / Gardenscapes patlama sesleri).
# Katmanlar: (1) yuvarlak, sulu "blop" (perdesi hızla düşen sinüs, 220-700 Hz gövde: kalın, tiz değil),
# (2) kısa şeker çıtırtısı, (3) yumuşak parıltı kuyruğu (2-3,5 kHz, kısık). Nota merdiveni yok:
# seri büyüdükçe patlama sayısı (blop-blop) ve parıltı zenginleşir.
import numpy as np, wave, sys
SR=44100; out=sys.argv[1]
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); acc=0.0
    for i in range(len(x)): acc=(1-a)*x[i]+a*acc; y[i]=acc
    return y
def blop(rng,f0=700,f1=220,d=0.05,g=1.0):
    n=int(0.16*SR); t=np.arange(n)/SR
    f=f1+(f0-f1)*np.exp(-t/d*2.2)
    ph=2*np.pi*np.cumsum(f)/SR
    x=np.sin(ph)*np.exp(-t/d)
    x+=0.25*np.sin(2*ph)*np.exp(-t/(d*0.6))
    a=int(0.0015*SR); x[:a]*=np.linspace(0,1,a)
    return x*g
def citir(rng,g=0.35):
    n=int(0.05*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for k in range(4):
        i=int(rng.random()*0.025*SR); m=int(0.004*SR)
        b=rng.standard_normal(m)*np.exp(-np.arange(m)/(0.0008*SR)); x[i:i+m]+=b
    return (x-lp(x,1800))*g
def parilti(rng,adet,g=0.12):
    n=int(0.55*SR); x=np.zeros(n)
    for k in range(adet):
        f=2000+rng.random()*1500; i=int((0.03+rng.random()*0.3)*SR); m=n-i; tt=np.arange(m)/SR
        x[i:]+=np.sin(2*np.pi*f*tt)*np.exp(-tt/0.045)*(0.6+0.4*rng.random())
    return x*g
for s in range(1,5):
    rng=np.random.default_rng(70+s)
    N=int(0.7*SR); x=np.zeros(N)
    for k in range(min(s,3)):          # 1: blop, 2: blop-blop, 3+: blop-blop-blop
        i=int(k*0.07*SR); b=blop(rng,700+40*k,220+15*k,g=1.0-0.15*k); x[i:i+len(b)]+=b
    c=citir(rng); x[:len(c)]+=c
    p=parilti(rng,3+3*s,0.10+0.02*s); x[:len(p)]+=p
    x=lp(x,6000)
    x=x/np.max(np.abs(x))*0.79
    f=int(0.03*SR); x[-f:]*=np.linspace(1,0,f)
    with wave.open(f"{out}/patlama-{s}.wav","wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
print("ok")
