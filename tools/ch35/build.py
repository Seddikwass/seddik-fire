import sys,os,json,pickle,numpy as np
sys.path.insert(0,'..')
cid=sys.argv[1]
import gen
from gen import *
from PIL import Image
meta=json.load(open('../mxmeta.json'));C=160;order=meta['order'];per=7;out={'cell':C,'order':order,'anims':{}}
frames={}
for name in order:
    m=meta['anims'][name];n=m['n'];span=m['half']/48;fr=[];hs=[]
    for f in range(n):
        t=f/n if m['loop'] else f/max(1,n-1)
        P=build(AN[name](t));im,_=render(P,'top',160,span,ss=3);fr.append(post(im));hs.append(hands(P))
    frames[name]=(fr,hs)
os.makedirs('out',exist_ok=True)
for si in range(0,len(order),per):
    names=order[si:si+per];Wd=max(meta['anims'][n]['n'] for n in names)*C
    im=Image.new('RGBA',(Wd,len(names)*C),(0,0,0,0))
    for r,n in enumerate(names):
        for f,a in enumerate(frames[n][0]):im.alpha_composite(a,(f*C,r*C))
        m=meta['anims'][n];out['anims'][n]={'sheet':si//per,'row':r,'n':m['n'],'loop':m['loop'],'dur':m['dur'],'half':m['half'],'hands':[[float(x) for x in h] for h in frames[n][1]]}
    im.save('out/%s_%d.webp'%(cid,si//per+1),'WEBP',quality=84,method=6)
json.dump(out,open('out/%s_meta.json'%cid,'w'),separators=(',',':'))
# portraits et plateau tournant
import math
def relaxed(arm_up=False):
    sp={};stand(sp,lf=(13,FOOT_Y,6),rf=(-13,FOOT_Y,-2),drop=1)
    shR=lambda P:P.childpos(IDX['Spine2'],IDX['RightArm']);shL=lambda P:P.childpos(IDX['Spine2'],IDX['LeftArm'])
    if arm_up:
        ik(sp,'RightArm','RightForeArm','RightHand',lambda P:shR(P)+np.array([-14,46,4]),(-1,0,-.4),LEN['RA'],LEN['RF'])
        ik(sp,'LeftArm','LeftForeArm','LeftHand',lambda P:shL(P)+np.array([14,46,4]),(1,0,-.4),LEN['LA'],LEN['LF'])
    else:
        ik(sp,'RightArm','RightForeArm','RightHand',lambda P:shR(P)+np.array([-10,-52,6]),(0,0,-1),LEN['RA'],LEN['RF'])
        ik(sp,'LeftArm','LeftForeArm','LeftHand',lambda P:shL(P)+np.array([10,-52,6]),(0,0,-1),LEN['LA'],LEN['LF'])
    lean(sp,-4 if arm_up else 0);return sp
P=build(relaxed());N=24;Wc=200;Hc=300;sheet=Image.new('RGBA',(N*Wc,Hc),(0,0,0,0))
for k in range(N):
    im,_=render(P,'front',300,1.05,ss=2,yaw=-k/N*2*math.pi,light=(.5,.8,.9));sheet.alpha_composite(post(im).crop((50,0,250,300)),(k*Wc,0))
sheet.save('out/%s_turn.webp'%cid,'WEBP',quality=86,method=6)
for nm,pp in [('win',build(relaxed(True))),('end',P)]:
    im,_=render(pp,'front',520,1.08,ss=2,yaw=-.35,light=(.5,.8,.9));im=post(im);im=im.crop(im.getbbox());im.thumbnail((360,420));im.save('out/%s_%s.webp'%(cid,nm),'WEBP',quality=88)
im,_=render(P,'front',520,1.05,ss=2,yaw=-.35,light=(.5,.8,.9));im=post(im);im=im.crop(im.getbbox());im.thumbnail((300,300));im.save('out/%s_portrait.webp'%cid,'WEBP',quality=88)
print(cid,'done',flush=True)
