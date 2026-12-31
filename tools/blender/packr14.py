# v4.14 — planches des cartes Prestige et des villes recomposees avec les decors recalcules ; rue2 (parachutes, trains, caleches...)
import json,os,glob
from PIL import Image,ImageEnhance,ImageFilter
def T(p,k=1,br=1.0,co=1.08,sh=60):
    a=Image.open(p).convert('RGBA');a=a.convert('RGBa').resize((max(1,round(a.width*k)),max(1,round(a.height*k))),Image.LANCZOS).convert('RGBA') if k!=1 else a
    r,g,b,al=a.split();im=Image.merge('RGB',(r,g,b));im=ImageEnhance.Color(im).enhance(co);im=ImageEnhance.Brightness(im).enhance(br) if br!=1 else im;im=im.filter(ImageFilter.UnsharpMask(1.1,sh,2));im.putalpha(al);return im
import math
def shelf(I,W,out,q=88):
    I.sort(key=lambda t:-t[1].size[1]);x=y=rh=0;S=Image.new('RGBA',(W,6000),(0,0,0,0));M={}
    for n,a,*e in I:
        if x+a.width>W:x=0;y+=rh+2;rh=0
        S.paste(a,(x,y));M[n]=[x,y,a.width,a.height]+e;x+=a.width+2;rh=max(rh,a.height)
    S=S.crop((0,0,W,y+rh));S.save(out,quality=q,method=6);print(out,S.size,os.path.getsize(out));return M

import numpy as np,re
def ton(a,br,co=1.14):
    al=a.getchannel('A');q=np.asarray(a.convert('RGB')).astype('float32')/255*br;l=(q*[.3,.59,.11]).sum(-1,keepdims=True);m=np.where(l>.74,.74+(1-np.exp(-(l-.74)/.24))*.22,l);m=m+.03*(1-np.minimum(1,m))**6;q=q*m/np.maximum(l,.01);g=(q*[.3,.59,.11]).sum(-1,keepdims=True);q=g+(q-g)*co
    im=Image.fromarray((np.clip(q,0,1)*255).astype('uint8'),'RGB').filter(ImageFilter.UnsharpMask(1.1,55,2));im.putalpha(al);return im
s=open('packp.py').read();L=s.split('\n');g={};exec('\n'.join(L[2:s[:s.index('M={}')].count('\n')]),g);P,px,an=g['P'],g['px'],g['an'];R17=set(g['R17'])
q=open('/tmp/sf387_413.bak').read();i=q.index('const M=');M=json.JSONDecoder().raw_decode(q[i+8:])[0];N={}
for m in ('base','bas2','krou','matm','eljem','medn','kerk','selja','chott','sauvage'):
    S=Image.open('/tmp/pl13/pr_%s.webp'%m).convert('RGBA');I=[];nb=0
    for n,r in M[m].items():
        f='/tmp/pr14/%s.png'%n
        if os.path.exists(f):
            a=Image.open(f).convert('RGBA');src=px[n]*1.2;k=min(1,(74 if n in R17 or px[n]>=74 else r[6]*1.18)/src);a=a.convert('RGBa').resize((round(a.width*k),round(a.height*k)),Image.LANCZOS).convert('RGBA');w,h=a.size;t,cz=an.get(n,(0,0));ox=w/2;oy=h/2+cz*math.sin(t)*src*k;b=a.getchannel('A').point(lambda v:255*(v>4)).getbbox();I.append((n,ton(a.crop(b),1.09),round(ox-b[0],1),round(oy-b[1],1),round(src*k,2)));nb+=1
        else:I.append((n,S.crop((r[0],r[1],r[0]+r[2],r[1]+r[3])),r[4],r[5],r[6]))
    W=max(2040,max(t[1].width for t in I)*3+6 if m!='base' else 2560);N[m]=shelf(I,min(W,3000),'assets/props/pr_%s.webp'%m,86);print(m,nb,'/',len(I))
json.dump(N,open('/tmp/pl14.json','w'),separators=(',',':'))
I=[]
K={'voil':.75,'cal':.5,'tra':.8,'mosr':.62,'khai':.95,'dolm':.55,'bass':.72,'pisc':.70,'gare':.6,'voie':.75}
for p in glob.glob('/tmp/pr/r_*.png'):
    n=os.path.basename(p)[2:-4];k=next((v for q_,v in K.items() if n.startswith(q_)),0)
    if not k:continue
    a=T(p,k,1.12,1.10);w,h=a.size;dx=.2*130*k if n[:3]=='cal' else 0;b=(0,0,w,h) if n=='voie' else a.getchannel('A').point(lambda v:255*(v>4)).getbbox();I.append((n,a.crop(b),round(w/2-dx-b[0],1),round(h/2-b[1],1)))
R=shelf(I,1500,'assets/props/rue2.webp',88);json.dump(R,open('/tmp/rue14.json','w'),separators=(',',':'))
