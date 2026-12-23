# Ham ekran görüntüsünün üstüne kısa büyük başlık yazar. Boyut değişmez.
# Kullanım: python3 yazi-ekle.py <ham.png> <cikti.png> "<başlık>" [kaydır_px] [küçük_not]  (kaydır: ekranı aşağı iter, kart başlığı bandın altında kalmasın)
import sys
from PIL import Image, ImageDraw, ImageFont

FONT = "/System/Library/Fonts/Avenir Next.ttc"  # index 8 = Heavy (Türkçe harfler var)


def satirla(d, metin, font, genislik):
    satirlar, s = [], ""
    for k in metin.split(" "):  # bölünmez boşluk (\u00a0) satırı böldürmez
        aday = (s + " " + k).strip()
        if d.textlength(aday, font=font) <= genislik or not s:
            s = aday
        else:
            satirlar.append(s)
            s = k
    satirlar.append(s)
    return satirlar


def yaz(giris, cikis, metin, kaydir=0, alt=""):
    im = Image.open(giris).convert("RGB")
    W, H = im.size
    if kaydir:
        ham = im
        im = Image.new("RGB", (W, H), (20, 14, 30))
        im.paste(ham, (0, kaydir))
    boy = int(W * 0.085)
    font = ImageFont.truetype(FONT, boy, index=8)
    d = ImageDraw.Draw(im)
    satirlar = satirla(d, metin, font, W * 0.86)
    satir_y = int(boy * 1.18)
    ust = int(H * 0.075)  # çentik/ada payı
    dolu = ust + satir_y * len(satirlar) + int(boy * 0.5)  # skor/ses düğmesi bunun altında kalmasın diye tam örtülür
    bant = dolu + int(H * 0.05)
    # Koyu bant: yazı alanı tam örtülü, altta oyun görüntüsüne yumuşak geçiş.
    golge = Image.new("L", (1, bant))
    for y in range(bant):
        golge.putpixel((0, y), 255 if y < dolu else int(255 * (bant - y) / (bant - dolu)))
    katman = Image.new("RGB", (W, bant), (20, 14, 30))
    im.paste(katman, (0, 0), golge.resize((W, bant)))
    d = ImageDraw.Draw(im)
    for i, s in enumerate(satirlar):
        y = ust + i * satir_y
        d.text((W / 2, y), s, font=font, fill=(255, 255, 255), anchor="ma",
               stroke_width=max(2, boy // 22), stroke_fill=(20, 14, 30))
    if alt:  # Apple 2.3.2: satın alınan şey görünüyorsa küçük not
        d.text((W / 2, ust + satir_y * len(satirlar) + boy * 0.02), alt, font=ImageFont.truetype(FONT, int(boy * 0.4), index=8), fill=(255, 214, 120), anchor="ma")
    im.save(cikis)
    assert Image.open(cikis).size == (W, H)


if __name__ == "__main__":
    yaz(sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 0, sys.argv[5] if len(sys.argv) > 5 else "")
