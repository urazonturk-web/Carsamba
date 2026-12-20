# kurgu5: kurgu3 ile aynı, ham3 kaydı (Amca, insan gibi sapmalı bot, oyun 5). # Deneme videosu: ham/video.mp4 + olaylar.tsv → 1080x1920 dikey klip, oyunun kendi sesleri olay saatlerine yerleştirilir.
# kurgu3: altyazısız, oyun sonu kartında donup iğneye yakınlaşır. Kullanım: python3 kurgu3.py [altyazi.json [çıkış.mp4]]; argümansız  → cikti/mafya-polis-nazar.mp4 (2. sürüm: iki zamanlı altyazı, boş an kesildi, uzun donma, -14 LUFS)
import re, subprocess, os, numpy as np
from PIL import Image, ImageDraw, ImageFont
R = os.path.dirname(os.path.abspath(__file__)); FE = os.path.abspath(os.path.join(R, "../.."))
os.makedirs(f"{R}/cikti", exist_ok=True); TMP = f"{R}/cikti/_tmp"; os.makedirs(TMP, exist_ok=True)
GECIKME = 0.10  # ölçüm: "Tam isabet" yazısı tam_7 log satırından 0,12 sn sonra kareye giriyor (senk.txt)
# Kurgu: parçalar (ham başlangıç, ham bitiş, hız); sonra polis karesinde donma ve kapanış kartı
PARCA = [(63.80, 68.30, 1), (68.30, 69.40, 0.5), (69.40, 76.00, 1), (76.45, 78.95, 1)]  # ham3 (Amca, bot sapma 20 ms, oyun 5); düşüşten sonraki boş an kesildi
D0, DON, KART = 78.95, 3.0, 2.0
CIKIS = []; o = 0.0
for a_, b_, h in PARCA: CIKIS.append(o); o += (b_ - a_) / h
OYUN = o; TOPLAM = OYUN + DON + KART
def esle(t):
    for (a_, b_, h), c in zip(PARCA, CIKIS):
        if a_ <= t < b_: return c + (t - a_) / h
    return None
ALTYAZI = []  # kullanıcı: "altyazı hiç olmasın sadece iğnelemeli sözler olsun" — oyunun kendi oyun sonu kartı ve iğnesi
import sys, json
CIKTI = "amca-terlik-dogal.mp4"
if len(sys.argv) > 1:  # altyazi.json: [{"metin","bas","bit","y"}] (altyazi-ajani becerisi)
    ALTYAZI = [(x["metin"], float(x["bas"]), float(x["bit"]), int(x["y"])) for x in json.load(open(sys.argv[1]))]
    assert all(0 <= b < e <= OYUN + DON for _, b, e, _ in ALTYAZI), f"süreler 0–{OYUN + DON:.2f} içinde olmalı"
    CIKTI = sys.argv[2] if len(sys.argv) > 2 else "mafya-polis-altyazi.mp4"
# --- ses: sfx.ts'teki dosya ve düzey tablosu
sfx = open(f"{FE}/src/game/sfx.ts").read()
yol = dict(re.findall(r'(\w+): require\("@/assets/sounds/([^"]+)"\)', sfx))
duz = {k: float(v) for k, v in re.findall(r'(\w+): ([01]\.\d+|1\.0)', sfx[sfx.index("const VOLUME"):])}
SR = 48000
def oku(ad):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{FE}/assets/sounds/{yol[ad]}", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32)
olay = [(float(t), e) for t, e in (l.rstrip("\n").split("\t", 1) for l in open(f"{R}/olaylar3.tsv"))]
mix = np.zeros(int((TOPLAM + 1) * SR), np.float32); calan = {}
for t, e in olay:
    m = re.match(r"(ses|dur) (\w+)", e)
    if not m: continue
    o = esle(t + GECIKME)
    if o is None: continue
    ad = m.group(2)
    if m.group(1) == "ses":
        x = oku(ad) * duz[ad]; i = int(o * SR); mix[i:i + len(x)] += x[: len(mix) - i]; calan[ad] = (i, len(x))
    elif ad in calan:  # oyun bu sesi burada durdurdu: kalan kısmı 30 ms sönümle sil
        i, n = calan.pop(ad); k = int(o * SR); f = int(0.03 * SR)
        if k < i + n:
            x = oku(ad) * duz[ad]; kalan = x[k - i:]; zarf = np.zeros(len(kalan), np.float32); zarf[:f] = np.linspace(1, 0, f)[: len(kalan)]
            mix[k:k + len(kalan)] -= kalan * (1 - zarf)
mix = mix[: int(TOPLAM * SR)]
mix.astype(np.float32).tofile(f"{TMP}/ses.f32")

# --- görseller
FONT = "/System/Library/Fonts/Avenir Next.ttc"
def yazi_png(metin, yol_, y):
    im = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 58, index=8)
    w = d.textlength(metin, font=f); p = 30
    d.rounded_rectangle((540 - w / 2 - p, y - 22, 540 + w / 2 + p, y + 84), radius=26, fill=(20, 14, 30, 230))
    d.text((540, y), metin, font=f, fill="white", anchor="ma"); im.save(yol_)
for i, (m, _, _, y) in enumerate(ALTYAZI): yazi_png(m, f"{TMP}/yazi{i}.png", y)
kart = Image.new("RGB", (1080, 1920), (20, 14, 30)); d = ImageDraw.Draw(kart)
ik = Image.open(f"{FE}/assets/images/icon-amca.png").convert("RGBA").resize((380, 380))
mk = Image.new("L", (380, 380), 0); ImageDraw.Draw(mk).rounded_rectangle((0, 0, 379, 379), radius=86, fill=255)
kart.paste(ik, (350, 600), mk)
d.text((540, 1040), "Byzantion", font=ImageFont.truetype(FONT, 104, index=8), fill="white", anchor="ma")
d.text((540, 1185), "iPhone'da yakında", font=ImageFont.truetype(FONT, 58, index=5), fill=(225, 210, 240), anchor="ma")
kart.save(f"{TMP}/kart.png")

TABAN = "scale=1080:-2,crop=1080:1920:0:150"
YAK = f"zoompan=z='1+0.35*on/{int(DON*30)}':x='iw/2-(iw/zoom/2)':y='ih*0.44-(ih/zoom/2)':d=1:s=1080x1920:fps=30"
n = len(PARCA); fc = f"[0:v]{TABAN},split={n+1}" + "".join(f"[s{i}]" for i in range(n + 1)) + ";"
for i, (a_, b_, h) in enumerate(PARCA): fc += f"[s{i}]trim={a_}:{b_},setpts={1/h:g}*(PTS-STARTPTS),fps=30[p{i}];"
fc += (f"[s{n}]trim={D0}:{D0+0.05},setpts=PTS-STARTPTS,fps=30,trim=end_frame=1,tpad=stop_mode=clone:stop_duration={DON},{YAK},trim=duration={DON}[d];"
       f"[1:v]fps=30,trim=duration={KART},fade=in:d=0.25,setpts=PTS-STARTPTS[e];"
       + "".join(f"[p{i}]" for i in range(n)) + f"[d][e]concat=n={n+2}:v=1:a=0[k0];")
for i, (_, t0, t1, _) in enumerate(ALTYAZI): fc += f"[k{i}][{2+i}:v]overlay=0:0:enable='between(t,{t0:.2f},{t1:.2f})'[k{i+1}];"
fc += f"[k{len(ALTYAZI)}]format=yuv420p[o];[{2+len(ALTYAZI)}:a]loudnorm=I=-14:TP=-1.5,afade=t=out:st={TOPLAM-0.7:.2f}:d=0.7[s]"
giris = ["-i", f"{R}/ham3/video.mp4", "-loop", "1", "-i", f"{TMP}/kart.png"]
for i in range(len(ALTYAZI)): giris += ["-loop", "1", "-i", f"{TMP}/yazi{i}.png"]
subprocess.run(["ffmpeg", "-v", "error", "-y", *giris, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", f"{TMP}/ses.f32",
                "-filter_complex", fc, "-map", "[o]", "-map", "[s]", "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-r", "30",
                "-c:a", "aac", "-b:a", "256k", "-ac", "2", "-ar", "48000", "-t", f"{TOPLAM:.2f}", "-movflags", "+faststart", f"{R}/cikti/{CIKTI}"], check=True)
print(f"süre {TOPLAM:.2f} sn, altyazı", [(m, round(a, 2), round(b, 2)) for m, a, b, _ in ALTYAZI])
