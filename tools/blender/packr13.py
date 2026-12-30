# v4.13 — pr_vil (toits et etals), rue (objets de rue), air4 (avion, parachute, caisse)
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
I=[]
for n in ['vi%d'%i for i in range(8)]+['et%d'%i for i in range(9)]:
    r=n[0]=='v';px,k=(104,.8125) if r else (96,.88);a=T('/tmp/pr/%s.png'%n,k,1.09 if r else 1.12,1.04 if r else 1.10);w,h=a.size;ox=w/2;oy=h/2+(0 if r else .9*math.sin(.45)*px*k);b=a.getchannel('A').point(lambda v:255*(v>4)).getbbox();I.append((n,a.crop(b),round(ox-b[0],1),round(oy-b[1],1),px*k))
V=shelf(I,3390,'assets/props/pr_vil.webp',86);json.dump(V,open('/tmp/vil13.json','w'),separators=(',',':'))
I=[]
for p in glob.glob('/tmp/pr/r_*.png'):
    n=os.path.basename(p)[2:-4]
    if n in('plane','chute','crate'):continue
    k=.62 if n[:3] in('lin','fan','lan') else .8 if n[:3] in('par','cha','feu') else .85;a=T(p,k,1.10,1.10);w,h=a.size;b=a.getchannel('A').point(lambda v:255*(v>4)).getbbox();dx={'lam':.95*130,'cha':.4*110}.get(n[:3],0)*k;dy={'lin':.75*120,'fan':.55*120,'lan':.6*130}.get(n[:3],0)*k;I.append((n,a.crop(b),round(w/2-dx-b[0],1),round(h/2-dy-b[1],1)))
R=shelf(I,1500,'assets/props/rue.webp',88);json.dump(R,open('/tmp/rue13.json','w'),separators=(',',':'))
S=Image.new('RGBA',(2292,1200),(0,0,0,0))
for n,x,w,h in(('plane',0,1128,1200),('crate',1134,480,480),('chute',1620,672,672)):
    a=T('/tmp/pr/r_%s.png'%n,1,1.10,1.06).resize((w,h),Image.LANCZOS);S.paste(a,(x,0))
S.save('assets/props/air4.webp',quality=88,method=6);print('air4',os.path.getsize('assets/props/air4.webp'))
