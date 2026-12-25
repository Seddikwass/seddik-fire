# v3.99 — planche des habitants + meta
import os,glob,json
from PIL import Image,ImageEnhance
N=[n for n in 'jebba jeune safsari hijab robe fellah chemise gamin tourist noire'.split() if os.path.exists('/tmp/pr/po_%s_10.png'%n)];C=Image.open('/tmp/pr/po_%s_0.png'%N[0]).size[0];S=Image.new('RGBA',(C*11,C*len(N)),(0,0,0,0))
for j,n in enumerate(N):
    for i in range(11):
        a=Image.open('/tmp/pr/po_%s_%d.png'%(n,i)).convert('RGBA');r,g,b,al=a.split();im=ImageEnhance.Brightness(ImageEnhance.Color(Image.merge('RGB',(r,g,b))).enhance(1.08)).enhance(1.24);S.paste(Image.merge('RGBA',(*im.split(),al)),(i*C,j*C))
o='/home/claude/bl/assets/fx/pop.webp';S.save(o,quality=84,method=6);print(S.size,os.path.getsize(o))
t=open('/tmp/sf399.tpl.js',encoding='utf-8').read().replace('/*POP*/{}',json.dumps({n:i for i,n in enumerate(N)},separators=(',',':'))).replace('/*CELL*/143',str(C));open('/tmp/v266/sf399.js','w',encoding='utf-8').write(t)
