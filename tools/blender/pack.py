import json,re,glob,os
from PIL import Image
G=json.load(open('guns.json'));M={};x=y=rh=0;W=1330;im=Image.new('RGBA',(W,1600),(0,0,0,0))
for k in G:
    a=Image.open('/tmp/gun_%s.png'%k);b=a.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox();a=a.crop(b);w=640 if a.size[0]>600 else 330;a=a.resize((w,round(a.size[1]*w/a.size[0])),Image.LANCZOS)
    if x+w>W:x=0;y+=rh+4;rh=0
    im.paste(a,(x,y));M[k]=[x,y,w,a.size[1]];x+=w+4;rh=max(rh,a.size[1])
im=im.crop((0,0,W,y+rh));im.save('assets/props/guns5.webp',quality=90,method=6);print(im.size,os.path.getsize('assets/props/guns5.webp'))
p='/tmp/v266/sf373.js';s=open(p,encoding='utf-8').read();s=re.sub(r"const M=\{.*?\},im=new Image","const M="+json.dumps(M,separators=(',',':'))+",im=new Image",s,count=1);open(p,'w',encoding='utf-8').write(s)
b=Image.new('RGB',im.size,(74,82,92));b.paste(im,(0,0),im);b.save('/tmp/guns.jpg',quality=90)
