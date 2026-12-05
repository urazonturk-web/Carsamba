# TAM İSABET SES MERDİVENİ (2026-12-05): çay kaşığının ince belli bardağa çarpması gibi tonlu "ting".
# Kodla sentez, lisans yok. 8 basamak, G majör pentatonik (G5 A5 B5 D6 E6 G6 A6 B6, 784-1976 Hz):
# telefon hoparlörünün iyi taşıdığı bölge. Temel nota baskın (tonlu = hoş, McDermott 2010); cam rengi için
# zayıf, harmonik olmayan üst kısmi sesler + kaşık tıkı. Yankı yok, 0,5 sn.
import numpy as np, wave, sys
SR=44100; out=sys.argv[1]
NOTA=[784.0,880.0,987.8,1174.7,1318.5,1568.0,1760.0,1975.5]
def hp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); acc=0.0
    for i in range(len(x)): acc=(1-a)*x[i]+a*acc; y[i]=acc
    return x-y
for i,f in enumerate(NOTA):
    rng=np.random.default_rng(100+i)
    N=int(0.5*SR); t=np.arange(N)/SR
    x=np.sin(2*np.pi*f*t)*np.exp(-t/0.16)
    x+=0.22*np.sin(2*np.pi*f*2.0*t)*np.exp(-t/0.08)     # oktav: tonu netleştirir
    x+=0.12*np.sin(2*np.pi*f*2.76*t+1.1)*np.exp(-t/0.05) # cam rengi (harmonik olmayan)
    x+=0.06*np.sin(2*np.pi*f*5.4*t+0.3)*np.exp(-t/0.025)
    x*=1+0.04*np.sin(2*np.pi*5.5*t)                       # hafif titreşim, canlı dursun
    tik=hp(rng.standard_normal(N),4000)*np.exp(-t/0.0015)*0.35  # kaşık teması
    x+=tik
    a=int(0.002*SR); x[:a]*=np.linspace(0,1,a)
    x=x/np.max(np.abs(x))*0.79
    f_=int(0.04*SR); x[-f_:]*=np.linspace(1,0,f_)
    with wave.open(f"{out}/tam-{i+1}.wav","wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
print("ok")
