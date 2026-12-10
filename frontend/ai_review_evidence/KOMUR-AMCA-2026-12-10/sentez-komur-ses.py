# Kömür Amca denemesi: iki kısa ses, kodla sentez (indirme yok, lisans yok).
# bulut-ciz.wav: doğrudan çarpma sonrası "cızzz" (yüksek bant gürültü, titreşimli sönüm, ~0,7 sn)
# bulut-ohu.wav: "öhö" öksürüğü (iki patlama; gürültü + 120/105 Hz gırtlak vızıltısı, "ö" formantları ~450/1450 Hz)
import numpy as np, wave, sys
from scipy.signal import butter, lfilter
SR = 44100
rng = np.random.default_rng(20261210)
def yaz(ad, x, tepe):
    x = x / (np.max(np.abs(x)) + 1e-9) * tepe
    n1, n2 = int(0.004 * SR), int(0.03 * SR)
    x[:n1] *= np.linspace(0, 1, n1); x[-n2:] *= np.linspace(1, 0, n2)
    with wave.open(ad, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
def bp(x, lo, hi, o=2):
    b, a = butter(o, [lo / (SR / 2), hi / (SR / 2)], btype="band"); return lfilter(b, a, x)
def rez(x, f, q=6):
    return bp(x, f * (1 - 1 / (2 * q)), f * (1 + 1 / (2 * q)), 2)

# 1) Cızırtı
T = 0.7; t = np.arange(int(T * SR)) / SR
g = bp(rng.standard_normal(len(t)), 2500, 9000)
citir = (rng.random(len(t)) < 0.004) * rng.standard_normal(len(t)) * 3  # rastgele çıtırtılar
zarf = (1 - np.exp(-t * 60)) * np.exp(-t * 4.5) * (0.75 + 0.25 * np.sin(2 * np.pi * 23 * t))
x = (g + bp(citir, 1500, 7000)) * zarf
yaz(sys.argv[1] + "/bulut-ciz.wav", x, 0.6)

# 2) Öhö
T = 0.62; t = np.arange(int(T * SR)) / SR
x = np.zeros_like(t)
for bas, guc, f0, uz in [(0.0, 1.0, 125, 0.16), (0.24, 0.8, 108, 0.22)]:
    m = (t >= bas) & (t < bas + uz + 0.12)
    tt = t[m] - bas
    zarf = (1 - np.exp(-tt * 140)) * np.exp(-tt * (9 if uz > 0.2 else 13))
    faz = np.cumsum(2 * np.pi * f0 * (1 - 0.15 * tt) / SR)
    vizilti = np.sign(np.sin(faz)) * 0.5 + np.sin(faz)  # kaba gırtlak dalgası
    hava = rng.standard_normal(m.sum())
    kaynak = 0.55 * vizilti + 0.9 * hava
    ses = rez(kaynak, 450, 4) * 1.0 + rez(kaynak, 1450, 5) * 0.6 + bp(hava, 2000, 5000) * 0.25
    x[m] += guc * ses * zarf
yaz(sys.argv[1] + "/bulut-ohu.wav", x, 0.7)
print("tamam")
