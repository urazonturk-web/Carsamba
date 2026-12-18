# Deneme videosu: ham/video.mp4 + olaylar.tsv → 1080x1920 dikey klip, oyunun kendi sesleri olay saatlerine yerleştirilir.
# Kullanım: python3 kurgu.py  → cikti/mafya-polis-{igne,soru,yazisiz}.mp4
import re, subprocess, os, numpy as np
from PIL import Image, ImageDraw, ImageFont
R = os.path.dirname(os.path.abspath(__file__)); FE = os.path.abspath(os.path.join(R, "../.."))
os.makedirs(f"{R}/cikti", exist_ok=True); TMP = f"{R}/cikti/_tmp"; os.makedirs(TMP, exist_ok=True)
GECIKME = 0.10  # ölçüm: "Tam isabet" yazısı tam_7 log satırından 0,12 sn sonra kareye giriyor (senk.txt)
# Kurgu (ham saniye): A normal, B yıldırım yarı hız, C normal, D polis karesinde donma + yakınlaşma, E kapanış kartı
A0, B0, C0, D0 = 50.10, 53.35, 54.80, 61.50
DON, KART = 1.2, 2.0
LA, LB, LC = B0 - A0, (C0 - B0) * 2, D0 - C0
TOPLAM = LA + LB + LC + DON + KART
def esle(t):
    if t < A0 or t >= D0: return None
    if t < B0: return t - A0
    if t < C0: return LA + (t - B0) * 2
    return LA + LB + (t - C0)

# --- ses: sfx.ts'teki dosya ve düzey tablosu
sfx = open(f"{FE}/src/game/sfx.ts").read()
yol = dict(re.findall(r'(\w+): require\("@/assets/sounds/([^"]+)"\)', sfx))
duz = {k: float(v) for k, v in re.findall(r'(\w+): ([01]\.\d+|1\.0)', sfx[sfx.index("const VOLUME"):])}
SR = 48000
def oku(ad):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{FE}/assets/sounds/{yol[ad]}", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32)
olay = [(float(t), e) for t, e in (l.rstrip("\n").split("\t", 1) for l in open(f"{R}/olaylar.tsv"))]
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
def yazi_png(metin, yol_):
    im = Image.new("RGBA", (1080, 1920), (0, 0, 0, 0))
    if metin:
        d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 54, index=8)
        w = d.textlength(metin, font=f); y = 330; p = 30
        d.rounded_rectangle((540 - w / 2 - p, y - 22, 540 + w / 2 + p, y + 80), radius=26, fill=(20, 14, 30, 225))
        d.text((540, y), metin, font=f, fill="white", anchor="ma")
    im.save(yol_)
kart = Image.new("RGB", (1080, 1920), (20, 14, 30)); d = ImageDraw.Draw(kart)
ik = Image.open(f"{FE}/assets/images/icon-amca.png").convert("RGBA").resize((380, 380))
mk = Image.new("L", (380, 380), 0); ImageDraw.Draw(mk).rounded_rectangle((0, 0, 379, 379), radius=86, fill=255)
kart.paste(ik, (350, 600), mk)
d.text((540, 1040), "Byzantion", font=ImageFont.truetype(FONT, 104, index=8), fill="white", anchor="ma")
d.text((540, 1185), "iPhone'da yakında", font=ImageFont.truetype(FONT, 58, index=5), fill=(225, 210, 240), anchor="ma")
kart.save(f"{TMP}/kart.png")

TABAN = "scale=1080:-2,crop=1080:1920:0:150"
YAK = f"zoompan=z='1+0.12*on/{int(DON*30)}':x='iw/2-(iw/zoom/2)':y='ih*0.56-(ih/zoom/2)':d=1:s=1080x1920:fps=30"
fc = (f"[0:v]{TABAN},split=4[s1][s2][s3][s4];"
      f"[s1]trim={A0}:{B0},setpts=PTS-STARTPTS,fps=30[a];"
      f"[s2]trim={B0}:{C0},setpts=2*(PTS-STARTPTS),fps=30[b];"
      f"[s3]trim={C0}:{D0},setpts=PTS-STARTPTS,fps=30[c];"
      f"[s4]trim={D0}:{D0+0.05},setpts=PTS-STARTPTS,fps=30,trim=end_frame=1,tpad=stop_mode=clone:stop_duration={DON},{YAK},trim=duration={DON}[d];"
      f"[1:v]fps=30,trim=duration={KART},fade=in:d=0.25,setpts=PTS-STARTPTS[e];"
      f"[a][b][c][d][e]concat=n=5:v=1:a=0[k];"
      f"[k][2:v]overlay=0:0:enable='lt(t,{TOPLAM-KART:.2f})',format=yuv420p[o];"
      f"[3:a]loudnorm=I=-15:TP=-1.5,afade=t=out:st={TOPLAM-0.7:.2f}:d=0.7[s]")
for ad, metin in [("igne", "Bu skoru kimseye gösterme."), ("soru", "Sen kaçıncı kulede düşerdin?"), ("yazisiz", None)]:
    yazi_png(metin, f"{TMP}/yazi.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{R}/ham/video.mp4", "-loop", "1", "-i", f"{TMP}/kart.png", "-loop", "1", "-i", f"{TMP}/yazi.png",
                    "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", f"{TMP}/ses.f32", "-filter_complex", fc, "-map", "[o]", "-map", "[s]",
                    "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-r", "30", "-c:a", "aac", "-b:a", "256k", "-ac", "2", "-ar", "48000",
                    "-t", f"{TOPLAM:.2f}", "-movflags", "+faststart", f"{R}/cikti/mafya-polis-{ad}.mp4"], check=True)
    print(ad, "tamam")
print(f"süre {TOPLAM:.2f} sn")
