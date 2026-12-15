# Simülatör kayıtlarından dikey klip üretir (ffmpeg). Altyazı PIL ile PNG olarak yazılıp üstüne bindirilir
# (bu ffmpeg derlemesinde drawtext yok). Ses: simülatör kaydı ses almıyor, sessiz AAC iz eklenir.
import subprocess, sys
from PIL import Image, ImageDraw, ImageFont

K = "/private/tmp/claude-501/s/237543251768/scratchpad/kayit"
FONT = "/System/Library/Fonts/Avenir Next.ttc"


def altyazi(metin, yol, W=1080, H=1920):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    boy = int(W * 0.06)
    f = ImageFont.truetype(FONT, boy, index=8)
    while d.textlength(metin, font=f) > W * 0.84:  # uzun yazı kenara taşmasın
        boy -= 2
        f = ImageFont.truetype(FONT, boy, index=8)
    w = d.textlength(metin, font=f)
    y = int(H * 0.86)
    pad = int(W * 0.03)
    d.rounded_rectangle((W / 2 - w / 2 - pad, y - pad * 0.6, W / 2 + w / 2 + pad, y + f.size * 1.25 + pad * 0.4),
                        radius=pad, fill=(20, 14, 30, 215))
    d.text((W / 2, y), metin, font=f, fill="white", anchor="ma")
    im.save(yol)


def klip(kaynak, bas, sure, cikis, vf, metin=None, W=1080, H=1920, ek=()):
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", str(bas), "-t", str(sure), "-i", f"{K}/{kaynak}/video.mp4"]
    if metin:
        png = cikis.replace(".mp4", "-altyazi.png")
        altyazi(metin, png, W, H)
        cmd += ["-loop", "1", "-i", png]
        fc = f"[0:v]{vf},fps=30[v];[v][1:v]overlay=0:0:shortest=1,format=yuv420p[o]"
    else:
        fc = f"[0:v]{vf},fps=30,format=yuv420p[o]"
    cmd += ["-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000",
            "-filter_complex", fc, "-map", "[o]", "-map", f"{2 if metin else 1}:a",
            "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-r", "30", *ek,
            "-c:a", "aac", "-b:a", "256k", "-shortest", "-t", str(sure), "-movflags", "+faststart", cikis]
    subprocess.run(cmd, check=True)
    if metin:
        import os; os.remove(png)


DIK = "scale=1080:-2,crop=1080:1920:0:120"  # 1320x2868 -> 1080x2347, üst 120 px (durum çubuğu) atılır
IPAD = "crop=1514:2692:200:60,scale=1080:1920"  # 2064x2752 iPad'den 9:16 kesit; üst 60 px durum çubuğu atılır, karakter solda kalır

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "3":
        klip("i-korsan", 55.0, 14.5, "klip/03-korsan-dusus.mp4", IPAD, "Korsan düşerse harita cama yapışır.")
        sys.exit()
    klip("p-mafya-kar2", 5.9, 14, "klip/01-tam-isabet-kar.mp4", DIK, "Bas, bırak, zıpla.")
    klip("p-mafya-asiri", 0.25, 10.5, "klip/02-fazla-basis-dusus.mp4", DIK, "Fazla basarsan düşersin.")
    klip("i-korsan", 55.0, 14.5, "klip/03-korsan-dusus.mp4", IPAD, "Korsan düşerse harita cama yapışır.")
    # App Store önizleme (6.9"): 886x1920, 30 fps, yazısız, 28 sn
    klip("p-mafya-kar", 14.5, 28, "klip/onizleme-iphone-6.9-886x1920.mp4",
         "scale=886:-2,crop=886:1920:0:(ih-1920)/2", None, 886, 1920,
         ek=("-profile:v", "high", "-level", "4.0", "-b:v", "10M", "-maxrate", "12M", "-bufsize", "20M"))
