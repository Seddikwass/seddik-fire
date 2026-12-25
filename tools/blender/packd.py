# v3.98 — atlas pr_deg.webp + meta dans sf398.js
import json,math,os
from PIL import Image,ImageEnhance
px=dict(ct=130,gv=64,br=90,tr=80);cz=dict(ct=(.40,1.25),gv=(.25,.2));I=[]
for n in['ct%d'%i for i in range(5)]+['gv0','gv1','gv2','br0','br1','tr0','tr1']:
    a=Image.open('/tmp/pr/%s.png'%n).convert('RGBA');K=.55 if n[:2]=='ct' else 1;p=px[n[:2]]*K
    if K!=1:a=a.resize((int(a.size[0]*K),int(a.size[1]*K)),Image.LANCZOS)
    w,h=a.size;b=a.getchannel('A').point(lambda v:255*(v>6)).getbbox();a=a.crop(b);r,g,bb,al=a.split();im=Image.merge('RGB',(r,g,bb));im=ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(1.05)).enhance(1.12);a=Image.merge('RGBA',(*im.split(),al));I.append((n,a,w/2-b[0],h/2-b[1],p))
I.sort(key=lambda t:-t[1].size[1]);W=1600;S=Image.new('RGBA',(W,2400));x=y=rh=0;M={}
for n,a,ox,oy,p in I:
    if x+a.size[0]>W:x=0;y+=rh+2;rh=0
    S.paste(a,(x,y));M[n]=[x,y,a.size[0],a.size[1],round(ox,1),round(oy,1),round(p,2)];x+=a.size[0]+2;rh=max(rh,a.size[1])
o='/home/claude/bl/assets/props/pr_deg.webp';S.crop((0,0,W,y+rh)).save(o,quality=86,method=6);print(os.path.getsize(o),y+rh)
t=open('/tmp/sf398.tpl.js',encoding='utf-8').read().replace('/*META*/{}',json.dumps(M,separators=(',',':')));open('/tmp/v266/sf398.js','w',encoding='utf-8').write(t)
