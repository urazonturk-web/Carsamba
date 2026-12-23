# Oyuna bağlamadan önce: iki sahnenin zamanlamalı taslağı (2,9 sn, 30 kare/sn). Kullanım: python3 onizle.py <çıktı klasörü>
import sys, math, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
O=sys.argv[1]; W,H=660,1434; FPS=30; SON=2.9
A='../../assets/characters/'
ac=lambda p:Image.open(p).convert('RGBA')
def boy(im,h): return im.resize((max(1,round(im.width*h/im.height)),max(1,round(h))),Image.LANCZOS)
def en(im,w): return boy(im,im.height*w/im.width)
k=lambda x:max(0.,min(1.,x)); out=lambda x:1-(1-k(x))**3
def geri(x): x=k(x)-1; return 1+2.4*x**3+1.4*x*x
zemin=ac('../TANITIM-GORSEL-2026-12-15/ham/iphone/05b-yagmur.png').resize((W,H))
def soluk(im,a): im=im.copy(); im.putalpha(im.getchannel('A').point(lambda v:int(v*a))); return im
def firlat(im,spr,t):  # eşya ekrana doğru büyür
    u=k(t/.72)**2
    if t>=1.4: return
    s=boy(spr,(60+u*620)*min(1,.75*spr.height/spr.width)).rotate(-540*(1-u)**2-14,expand=True)
    x=W*.5; y=H+60+(H*.39-H-60)*u-math.sin(u*math.pi)*H*.18
    if t>.84: y+=((t-.84)/.56)**2*H*1.05
    im.alpha_composite(s,(0,0)) if False else im.paste(s,(int(x-s.width/2),int(y-s.height/2)),s)
# --- Cadı
yuz=en(ac('cadi-yuz/cadi-yuz.png'),W*1.02); supurge=ac(A+'cadi/cadi-supurge.png')
m=Image.new('L',yuz.size,255); d=ImageDraw.Draw(m)
for y in range(int(yuz.height*.8),yuz.height): d.line((0,y,yuz.width,y),fill=int(255*(1-(y/yuz.height-.8)/.2)))
yuz.putalpha(ImageChops.multiply(yuz.getchannel('A'),m))
cam=Image.new('RGBA',(W,H),(24,8,44,255)); mk=Image.new('L',(W,H),255); ImageDraw.Draw(mk).ellipse((-40,H*.12,W+40,H*.12+W*1.55),fill=0)
cam.putalpha(mk.filter(ImageFilter.GaussianBlur(26)))
isik=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(isik); d.arc((18,H*.14,W-18,H*.14+W*1.45),200,250,fill=(255,255,255,200),width=16); d.arc((18,H*.14,W-18,H*.14+W*1.45),258,266,fill=(255,255,255,200),width=16); isik=isik.filter(ImageFilter.GaussianBlur(3))
mor=Image.new('RGBA',(W,H),(110,50,190,255))
def cadi(t):
    im=zemin.copy(); p=out((t-.72)/.35)
    if p>0:
        s=1-.38*p; g=im.resize((int(W*(1+.0*s)),H)); kc=im.resize((int(W*(1.02-.3*p)),int(H*(1.02-.3*p)))); im=Image.new('RGBA',(W,H),(24,8,44,255)); mm=Image.new('L',kc.size,0); q=int(70*p)+1; ImageDraw.Draw(mm).rectangle((q,q,kc.width-q,kc.height-q),fill=255); mm=mm.filter(ImageFilter.GaussianBlur(1+38*p)); im.paste(kc,((W-kc.width)//2,int((H-kc.height)*.62)),mm)
        im.alpha_composite(soluk(mor,.38*p))
    f=(t-1.0)/.3
    if f>0:
        g=geri(f); e=.05*math.exp(-max(0,t-1.3)*9)*(t>1.22); y=yuz.resize((int(yuz.width*(.62+.38*g)*(1+e)),int(yuz.height*(.62+.38*g)*(1-e))))
        kay=max(0,t-1.7)*14; im.alpha_composite(soluk(y,k(f*2)),(0,0)) if False else im.paste(soluk(y,k(f*2)),(int((W-y.width)/2+5*math.sin(t*3)),int(H*.17+(1-g)*120+kay)),soluk(y,k(f*2)))
    if p>0: im.alpha_composite(soluk(cam,p)); im.alpha_composite(soluk(isik,p))
    firlat(im,supurge,t)
    fl=k(1-(t-.72)/.25) if t>=.72 else 0
    if fl: im.alpha_composite(soluk(Image.new('RGBA',(W,H),(180,108,255,255)),.7*fl))
    return im
# --- Mafya
h=ac('hucre/hucre.png'); hw=round(h.height*W/H); sol=int((h.width-hw)*.45); hucre=h.crop((sol,0,sol+hw,h.height)).resize((W,H),Image.LANCZOS)
sy=ac('patron/patron-kodes.png'); P=[en(sy.crop((768*i,0,768*(i+1),1024)),W*.86) for i in (0,1)]
bank=ac(A+'mafya/mafya-banknot-1.png'); catlak=ac('../../assets/terlik/catlak-cam.png').resize((W,H))
par=Image.new('RGBA',(W,H+80)); d=ImageDraw.Draw(par)
for x in (40,185,475,620):
    d.rectangle((x-15,0,x+15,H+80),fill=(12,13,18,255)); d.rectangle((x-10,0,x+10,H+80),fill=(58,64,76,255)); d.rectangle((x-7,0,x-3,H+80),fill=(120,132,150,255))
for y in (230,H-120): d.rectangle((0,y-17,W,y+17),fill=(12,13,18,255)); d.rectangle((0,y-12,W,y+12),fill=(58,64,76,255)); d.rectangle((0,y-9,W,y-5),fill=(120,132,150,255))
fnt=ImageFont.truetype('/System/Library/Fonts/Avenir Next.ttc',38,index=8)
def mafya(t):
    if t<1.05:
        im=zemin.copy(); firlat(im,bank,min(t,.84))
        if t>=.72: im.alpha_composite(catlak)
        if t>.9: im.alpha_composite(soluk(Image.new('RGBA',(W,H),(0,0,0,255)),k((t-.9)/.12)))
        return im
    im=hucre.copy(); p=P[0 if t<1.95 else 1]; z=.03*math.exp(-(t-1.95)*12) if t>1.95 else 0
    im.paste(p,((W-p.width)//2,int(H*.86-p.height-z*200)),p)
    if t<1.2: im.alpha_composite(soluk(Image.new('RGBA',(W,H),(0,0,0,255)),1-k((t-1.05)/.15)))
    q=k((t-1.05)/.22)**2; sars=8*math.sin((t-1.27)*70)*math.exp(-(t-1.27)*12) if t>1.27 else 0
    im.paste(par,(0,int(-(H+80)*(1-q)+sars)),par)
    if t>2.1:
        a=out((t-2.1)/.12); b=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(b); d.rounded_rectangle((W*.66-150,H*.25,W*.66+150,H*.25+84),26,fill=(255,253,246,255),outline=(43,35,32,255),width=4); d.polygon([(W*.6,H*.25+80),(W*.68,H*.25+80),(W*.6,H*.25+118)],fill=(255,253,246,255)); d.text((W*.66,H*.25+42),'Çanta bende.',font=fnt,fill=(43,35,32),anchor='mm'); im.alpha_composite(soluk(b,a))
    return im
n=int(SON*FPS)
for i in range(n):
    s=Image.new('RGB',(W*2+20,H),'white'); s.paste(cadi(i/FPS).convert('RGB'),(0,0)); s.paste(mafya(i/FPS).convert('RGB'),(W+20,0)); s.save(f'{O}/k{i:03d}.png')
s=Image.new('RGB',(4*(W//2+10),2*(H//2+10)),'white')
for r,(f,T) in enumerate(((cadi,(.6,.95,1.35,2.5)),(mafya,(.8,1.2,1.7,2.6)))):
    for c,t in enumerate(T): s.paste(f(t).convert('RGB').resize((W//2,H//2)),(c*(W//2+10),r*(H//2+10)))
s.save('onizleme.jpg',quality=88)
