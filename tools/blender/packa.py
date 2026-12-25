# v4.00 — planche des arbres (4 variantes, puis 4 cimes) + meta
import json,os
from PIL import Image,ImageEnhance
K="olive orange pine oak bush palm ficus bouga jasmin cypress jaca".split();S=288;O=Image.new('RGBA',(S*8,S*len(K)),(0,0,0,0))
for j,k in enumerate(K):
    for v in range(4):
        for u in(0,1):
            f='/tmp/ar/%s%d%s.png'%(k,v,'u' if u else '')
            if not os.path.exists(f):print('manque',f);continue
            a=Image.open(f).convert('RGBA').convert('RGBa').resize((S,S),Image.LANCZOS).convert('RGBA');r,g,b,al=a.split();im=ImageEnhance.Color(Image.merge('RGB',(r,g,b))).enhance(1.12);im=ImageEnhance.Brightness(im).enhance({'pine':1.2,'ficus':1.18,'cypress':1.22}.get(k,1.06));O.paste(Image.merge('RGBA',(*im.split(),al)),((v+4*u)*S,j*S))
os.makedirs('/home/claude/bl/assets/trees',exist_ok=True);p='/home/claude/bl/assets/trees/arb.webp';O.save(p,quality=80,method=6);print(O.size,os.path.getsize(p))
t=open('/tmp/sf400.tpl.js',encoding='utf-8').read().replace('/*ARB*/{}',json.dumps({k:i for i,k in enumerate(K)},separators=(',',':'))).replace('/*CELL*/288',str(S));open('/tmp/v266/sf400.js','w',encoding='utf-8').write(t)
