import glob,json,os
from PIL import Image,ImageEnhance
I=[]
for f in sorted(glob.glob('/tmp/pr/mh_*.png'))+sorted(glob.glob('/tmp/pr/q_mu_*.png')):
    n=os.path.basename(f)[3:-4] if 'mh_' in f else 'mur_'+os.path.basename(f)[5:-4];a=Image.open(f).convert('RGBA');w,h=a.size;b=a.getchannel('A').point(lambda v:255*(v>4)).getbbox();a=a.crop(b);r,g,bb,al=a.split();im=Image.merge('RGB',(r,g,bb));im=ImageEnhance.Color(im).enhance(1.06);im=ImageEnhance.Brightness(im).enhance(1.12);a=Image.merge('RGBA',(*im.split(),al));I.append((n,a,w/2-b[0],h/2-b[1]))
I.sort(key=lambda t:-t[1].size[1]);W=3000;x=y=rh=0;S=Image.new('RGBA',(W,5000),(0,0,0,0));M={}
for n,a,ox,oy in I:
    if x+a.size[0]>W:x=0;y+=rh+2;rh=0
    S.paste(a,(x,y));M[n]=[x,y,a.size[0],a.size[1],round(ox,1),round(oy,1)];x+=a.size[0]+2;rh=max(rh,a.size[1])
S=S.crop((0,0,W,y+rh));S.save('assets/props/pr_mob.webp',quality=88,method=6);print(S.size,os.path.getsize('assets/props/pr_mob.webp'));json.dump(M,open('/tmp/mob.json','w'),separators=(',',':'))
