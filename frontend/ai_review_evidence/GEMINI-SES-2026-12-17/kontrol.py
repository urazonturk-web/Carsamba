import subprocess, sys, numpy as np
def pcm(f):
    b=subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout
    return np.frombuffer(b,dtype=np.float32)
def db(x): return 20*np.log10(max(np.sqrt(np.mean(x**2)) if len(x) else 0,1e-9))
def lead(x,th=-40):
    a=np.abs(x); i=np.argmax(a>10**(th/20)); return i/16000
def benzer(a,b):
    # zarf (20 ms RMS) korelasyonu ve en iyi kaydırmalı dalga korelasyonu
    n=min(len(a),len(b)); a1,b1=a[:n],b[:n]
    c=np.correlate(a1-a1.mean(),b1-b1.mean(),'full'); c/= (np.std(a1)*np.std(b1)*n+1e-12)
    return float(c.max())
for f in sys.argv[1:]:
    x=pcm(f); print(f"{f:28s} baş-boşluk {lead(x)*1000:5.0f} ms  son30ms {db(x[-480:]):6.1f} dB  tepe {db(np.array([np.abs(x).max()])):5.1f} dBFS")
grp=[("disko/disko-zipla-s.mp3","disko/disko-zipla-m.mp3","disko/disko-zipla-l.mp3"),("cadi/cadi-zipla-s.mp3","cadi/cadi-zipla-m.mp3","cadi/cadi-zipla-l.mp3"),("mafya/mafya-zipla-s.mp3","mafya/mafya-zipla-m.mp3","mafya/mafya-zipla-l.mp3")]
for g in grp:
    P=[pcm(f) for f in g]
    print(g[0].split('/')[0], "s~m %.2f  s~l %.2f  m~l %.2f"%(benzer(P[0],P[1]),benzer(P[0],P[2]),benzer(P[1],P[2])))
