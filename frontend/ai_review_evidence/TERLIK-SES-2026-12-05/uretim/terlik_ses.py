# TERLİK ÇARPMA SESİ (2026-12-05): kodla sentez, indirme/lisans yok.
# Katmanlar: (1) lastik terlik şaplağı: tok gövde + kısa gürültü vuruşu,
# (2) cam kırılma çatlağı: keskin yüksek tık + 40-180 ms çatırtı kıvılcımları,
# (3) birkaç cam kırıntısı çınlaması (yüksek, hızlı sönen). Yankı yok: ses ekranın hemen önünde.
import numpy as np, wave, sys
SR=44100; out=sys.argv[1]; seed=int(sys.argv[2]) if len(sys.argv)>2 else 11
rng=np.random.default_rng(seed)
def hp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); acc=0.0
    for i in range(len(x)): acc=(1-a)*x[i]+a*acc; y[i]=acc
    return x-y
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); acc=0.0
    for i in range(len(x)): acc=(1-a)*x[i]+a*acc; y[i]=acc
    return y
N=int(0.95*SR); t=np.arange(N)/SR; x=np.zeros(N)
# 1) şaplak
body=(np.sin(2*np.pi*140*t)*np.exp(-t/0.035)+0.7*np.sin(2*np.pi*310*t)*np.exp(-t/0.022))
slap=lp(rng.standard_normal(N),2500)*np.exp(-t/0.012)*1.6
x+=0.9*body+slap
# 2) çatlak: ilk keskin tık + çatırtılar
crk=hp(rng.standard_normal(N),2500)*np.exp(-t/0.006)*1.4
x+=crk
for k in range(14):
    t0=0.012+rng.random()**1.6*0.22; m=int((0.002+0.006*rng.random())*SR); i=int(t0*SR)
    b=hp(rng.standard_normal(m),3000)*np.exp(-np.arange(m)/(0.0015*SR))
    x[i:i+m]+=b*(0.9-0.04*k)*(0.6+0.5*rng.random())
# 3) kırıntı çınlamaları
for k in range(6):
    f=3200+rng.random()*4200; t0=0.03+rng.random()*0.32; i=int(t0*SR); m=N-i; tt=np.arange(m)/SR
    x[i:]+=0.18*np.sin(2*np.pi*f*tt+rng.random()*6)*np.exp(-tt/(0.05+0.08*rng.random()))
# düzey: tepe -2 dBFS, oyun içinde VOLUME ile kısılır
x=x/np.max(np.abs(x))*0.79
fade=int(0.03*SR); x[-fade:]*=np.linspace(1,0,fade)
d=(x*32767).astype(np.int16)
with wave.open(out,"wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
print(out, len(d)/SR)
