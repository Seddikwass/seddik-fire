# v4.12 — planche des vehicules (voitures refaites, vitres et habitacle)
import json,os
from PIL import Image,ImageFilter,ImageEnhance
NEW={'sedan','police'}|{'car%d'%i for i in range(11)}
def gr(n,a):
    r,g,b,al=a.split();im=Image.merge('RGB',(r,g,b));k=n in NEW
    im=ImageEnhance.Color(im).enhance(1.12 if k else 1.22);p=1.16 if k else 1.28;im=im.point([int(255*min(1,(v/255)**p*(1.08 if k else 1.04))) for v in range(256)]*3);im=im.filter(ImageFilter.UnsharpMask(1.4,70,2));im.putalpha(al);o=Image.new('RGBA',a.size,(12,10,8,0));o.putalpha(al.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.8)).point(lambda v:int(v*.35)));o.alpha_composite(im);return o
names=['moto','moto_g','vespa','vespa_g','quad','quad_g','quad_w','buggy','buggy_w','tout','jeep_w','pickup','pickup_t','jeep','jeep_t','sedan','police']+['car%d'%i for i in range(11)];M={};L=[]
for n in names:
    a=gr(n,Image.open('/tmp/vh2/%s.png'%n).convert('RGBA'));w,h=a.size;b=a.getchannel('A').point(lambda v:255*(v>3)).getbbox();L.append((n,a.crop(b),w/2-b[0],h/2-b[1]))
L.sort(key=lambda t:-t[1].size[1]);W=1900;x=y=rh=0;im=Image.new('RGBA',(W,3000),(0,0,0,0))
for n,a,ox,oy in L:
    if x+a.size[0]>W:x=0;y+=rh+2;rh=0
    im.paste(a,(x,y));M[n]=[x,y,a.size[0],a.size[1],round(ox,1),round(oy,1)];x+=a.size[0]+2;rh=max(rh,a.size[1])
im=im.crop((0,0,W,y+rh));o='assets/props/veh6.webp';im.save(o,quality=88,method=6);print(im.size,os.path.getsize(o));json.dump(M,open('/tmp/veh6b.json','w'),separators=(',',':'))
