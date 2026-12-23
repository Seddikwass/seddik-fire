import math,json,os
from PIL import Image,ImageFilter
T=math.radians(56);M={};im=Image.new('RGBA',(1024,2400),(0,0,0,0));x=y=rh=0
for l in open('/tmp/gunm.txt'):
    _,k,s,cx,cz,W,H,mx=l.split();s,cx,cz,W,H,mx=map(float,(s,cx,cz,W,H,mx));pis=k in('m9','m1911','pm');g=(36,-66) if pis else (112,-64) if k=='uzi' else (136,-52)
    a=Image.open('/tmp/gtop_%s.png'%k);px=(g[0]-cx)*s+W/2;py=H/2-(g[1]-cz)*math.cos(T)*s;f=1.15/s  # 1.15 px par unite d'arme
    a=a.resize((round(W*f),round(H*f)),Image.LANCZOS);px*=f;py*=f
    o=Image.new('RGBA',a.size,(14,11,8,0));o.putalpha(a.getchannel('A').filter(ImageFilter.MaxFilter(3)).point(lambda v:int(v*.7)));o.alpha_composite(a);a=o
    if x+a.size[0]>1024:x=0;y+=rh+2;rh=0
    im.paste(a,(x,y));M[k]=[x,y,a.size[0],a.size[1],round(px,1),round(py,1)];x+=a.size[0]+2;rh=max(rh,a.size[1])
im=im.crop((0,0,1024,y+rh));im.save('assets/props/gtop.webp',quality=92);json.dump(M,open('/tmp/gtop.json','w'),separators=(',',':'));b=Image.new('RGB',im.size,(170,145,105));b.paste(im,(0,0),im);b.save('/tmp/gt.jpg');print(im.size,os.path.getsize('assets/props/gtop.webp'))
