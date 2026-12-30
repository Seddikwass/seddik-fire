# v4.13 — adoucit les noirs bouches et les blancs brules des planches de decor existantes, puis raffermit les details
import sys,os,numpy as np
from PIL import Image,ImageFilter
SRC='/tmp/tons_src/';os.makedirs(SRC,exist_ok=True)
for f in sys.argv[1:]:
    p='assets/props/%s.webp'%f
    if not os.path.exists(SRC+f+'.webp'):os.system('cp %s %s'%(p,SRC+f+'.webp'))
    a=Image.open(SRC+f+'.webp').convert('RGBA');q=np.asarray(a).astype('float32')/255;c=q[...,:3];l=(c*[.3,.59,.11]).sum(-1,keepdims=True)
    m=l+.105*(1-l)**5*np.minimum(1,l*14+.45);m=np.where(m>.80,.80+(m-.80)*.70,m);k=m/np.maximum(l,.02);o=np.where(l<.05,c+(m-l),c*k);o=np.clip(o,0,1)
    im=Image.fromarray((o*255).astype('uint8'),'RGB').filter(ImageFilter.UnsharpMask(1.2,55,3));im.putalpha(a.getchannel('A'));im.save(p,quality=90,method=6);print(f,a.size,os.path.getsize(SRC+f+'.webp'),os.path.getsize(p))
