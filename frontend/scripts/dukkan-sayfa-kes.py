"""Dükkân sayfasını (3x2, 512'lik hücre) 6 kareye keser. Her kare aynı ölçüde (394x459),
dükkânın sağ kenarı ve tabanı sabit; sol taraftaki boşluk ikram pozundaki uzanan kol içindir.
Kullanım: python3 -I scripts/dukkan-sayfa-kes.py <sayfa.png> <cikti-klasoru>"""
import sys
from PIL import Image

W, UST, ALT = 394, 32, 491
AD = ["cay", "simit", "berber"]
POZ = ["bekle", "ikram"]

def main(sayfa, cikti):
    im = Image.open(sayfa).convert("RGBA")
    alfa = im.split()[3].point(lambda v: 255 if v > 40 else 0)
    for c in range(3):
        # dükkânın sağ kenarı: bekleme karesinin sınır kutusundan
        sag = alfa.crop((c * 512, 0, c * 512 + 512, 512)).getbbox()[2]
        for r in range(2):
            hucre = im.crop((c * 512, r * 512, c * 512 + 512, r * 512 + 512))
            kare = Image.new("RGBA", (W, ALT - UST), (0, 0, 0, 0))
            kare.paste(hucre.crop((0, UST, sag, ALT)), (W - sag, 0))
            yol = f"{cikti}/{AD[c]}-{POZ[r]}.png"
            kare.save(yol, optimize=True)
            print(yol, kare.size, kare.getbbox())

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
