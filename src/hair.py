import numpy as np,cv2,glob,os
from PIL import Image
from scipy.ndimage import distance_transform_edt as dt
R=np.random.default_rng(3)
hc=cv2.cvtColor(cv2.imread('assets/y_emna_head_c.jpg'),cv2.COLOR_BGR2RGB).astype('f4');curl=hc[20:130,60:330]
for f in sorted(glob.glob('src3d/op/*.webp')):
  n=os.path.basename(f)
  if not os.path.exists('assets/'+n):continue
  a=np.asarray(Image.open(f).convert('RGBA')).astype('f4').copy();al=a[...,3];c=a[...,:3];l=c.mean(2)
  blk=(al>200)&(cv2.blur(l,(5,5))<5.5);blk=cv2.dilate(blk.astype('u1'),np.ones((5,5)))>0
  ok=(al>200)&~blk;ix=dt(~ok,return_distances=False,return_indices=True);s=c[ix[0],ix[1]];s=cv2.GaussianBlur(s,(0,0),5)
  st=cv2.GaussianBlur(R.normal(0,1,l.shape).astype('f4'),(0,0),sigmaX=.8,sigmaY=9);st=1+st/st.std()*.22
  if 'emna' in n:
    t=np.tile(np.concatenate([np.concatenate([curl,curl[:,::-1]],1),np.concatenate([curl[::-1],curl[::-1,::-1]],1)],0),(3,2,1))[:512,:512];s=t*1.05
    st=1
    o=(al>200)&~blk;w=cv2.GaussianBlur(o.astype('f4'),(0,0),1.5)[...,None]*.7;c=c*(1-w)+t*1.05*w
  else:s=s*np.asarray(st)[...,None]
  m=(blk|(al<120))[...,None];o=np.where(m,s,c)
  Image.fromarray(np.dstack([o.clip(0,255),al]).astype('u1')).save('assets/'+n,quality=86,exact=True);print(n,round(blk.mean()*100,1),os.path.getsize('assets/'+n)//1024)
