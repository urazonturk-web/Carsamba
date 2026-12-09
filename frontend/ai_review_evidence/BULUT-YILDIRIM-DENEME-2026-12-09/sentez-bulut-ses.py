# Bulutlu kule yıldırım denemesi: iki kısa ses, kodla sentez (indirme yok, lisans yok).
# Çıktı: assets/sounds/bulut-catirti.wav (çatırtı + metal tink, ~0,45 sn), bulut-gurultu.wav (gök gürültüsü kuyruğu, ~1,6 sn).
import numpy as np, wave, sys, os
from scipy.signal import butter, lfilter
SR = 44100
rng = np.random.default_rng(20261209)
def yaz(ad, x, tepe):
    x = x / (np.max(np.abs(x)) + 1e-9) * tepe
    # 6 ms giriş ve 20 ms çıkış yumuşatması (tık olmasın)
    n1, n2 = int(0.006 * SR), int(0.02 * SR)
    x[:n1] *= np.linspace(0, 1, n1); x[-n2:] *= np.linspace(1, 0, n2)
    with wave.open(ad, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
def bp(x, lo, hi, o=2):
    b, a = butter(o, [lo / (SR / 2), hi / (SR / 2)], btype="band"); return lfilter(b, a, x)
def lp(x, f, o=2):
    b, a = butter(o, f / (SR / 2)); return lfilter(b, a, x)

# 1) Çatırtı: 3 hızlı kıvılcım patlaması (yüksek bant gürültü) + metal anten "tink" (2,9 kHz + 4,4 kHz, hızlı sönüm)
T = 0.45; t = np.arange(int(T * SR)) / SR
x = np.zeros_like(t)
for bas, guc in [(0.0, 1.0), (0.035, 0.7), (0.075, 0.85), (0.12, 0.4)]:
    m = t >= bas
    zarf = np.exp(-(t[m] - bas) * 55)
    x[m] += guc * bp(rng.standard_normal(m.sum()), 1800, 9000) * zarf
tink = (np.sin(2 * np.pi * 2900 * t) + 0.45 * np.sin(2 * np.pi * 4410 * t)) * np.exp(-t * 14) * 0.35
x += tink
x += lp(rng.standard_normal(len(t)), 180) * np.exp(-t * 9) * 1.8  # alttaki kısa "güm"
yaz(sys.argv[1] + "/bulut-catirti.wav", x, 0.8)

# 2) Gök gürültüsü kuyruğu: alçak geçiren kahverengi gürültü, iki yuvarlanma, yavaş sönüm
T = 1.6; t = np.arange(int(T * SR)) / SR
kahve = np.cumsum(rng.standard_normal(len(t))); kahve -= lp(kahve, 8)  # kayma giderilir
g = lp(kahve, 220, 3)
zarf = (1 - np.exp(-t * 18)) * np.exp(-t * 2.2) * (1 + 0.55 * np.exp(-((t - 0.55) ** 2) / 0.02))
x = g * zarf
yaz(sys.argv[1] + "/bulut-gurultu.wav", x, 0.7)
print("tamam")
