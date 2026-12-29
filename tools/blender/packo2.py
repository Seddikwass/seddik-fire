# v4.12 — planche des habitants articules
import os
from PIL import Image,ImageEnhance,ImageFilter
L=[('Jebba',1),('Ch42',1),('Safsari',.98),('Hijab',.95),('Kachab',1),('Kerkni',1),('Douz',1),('Ch22',.84),('Ch26',.96),('Houli',.97),('Chef',1),('Matmat',1),('Marin',1)];C=200
S=Image.new('RGBA',(C*11,C*len(L)),(0,0,0,0));F=['walk_%02d'%i for i in range(8)]+['stand_00','sit_00','sit_01']
for j,(n,k) in enumerate(L):
    for i,f in enumerate(F):
        a=Image.open('/tmp/cv/%s_%s.png'%(n,f)).convert('RGBA').convert('RGBa');q=int(round(C*k));a=a.resize((q,q),Image.LANCZOS).convert('RGBA');r,g,b,al=a.split();im=Image.merge('RGB',(r,g,b));im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.02)).enhance(1.06).filter(ImageFilter.UnsharpMask(1.1,45,2));c=Image.new('RGBA',(C,C),(0,0,0,0));c.paste(Image.merge('RGBA',(*im.split(),al)),((C-q)//2,(C-q)//2));S.paste(c,(i*C,j*C))
o='/home/claude/bl/assets/fx/pop.webp';S.save(o,quality=86,method=6);print(S.size,os.path.getsize(o))
