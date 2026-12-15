import sys,os,json,numpy as np
sys.path.insert(0,'/home/claude/chars');sys.path.insert(0,'/home/claude/anims')
cid=sys.argv[1]
from gen import *
from retarget import Clip
from PIL import Image
A='/home/claude/anims/%s.pkl'
CL={}
def clip(n,m=False,t0=0,t1=None,ip=True):
    k=(n,m,t0,t1)
    if k not in CL:
        c=Clip(A%n,m,0,None,ip);T=c.A['tmax'];c.t0=t0*T;c.t1=(t1 if t1 is not None else 1)*T;import animload as AL
        g0=AL.globals_at(c.A,c.t0);g1=AL.globals_at(c.A,c.t1);c.h0=g0['Hips'][:3,3];c.h1=g1['Hips'][:3,3];CL[k]=c
    return CL[k]
ARM=set()
for i in range(len(NM)):
    j=i
    while j>=0:
        if NM[j] in('RightShoulder','LeftShoulder'):ARM.add(i);break
        j=PAR[j]
def withRifle(P):
    sp={};rifle(sp)
    for i in range(len(NM)):
        if i in ARM:
            P.cur[i]=P.rest(i);f=sp.get(NM[i])
            if f:f(P,i)
    return P
REAL={'runFL':('Walk_Forward_Left',0,1),'runFR':('Walk_Forward_Left',1,1),'runL':('Strafing_1',0,1),'runR':('Strafing_1',1,1),
 'walkB':('Stepping_Backward',0,1),'runB':('Stepping_Backward',0,1),'kneel':('Walk_Crouching_Right',0,1),
 'land':('Jumping_Down_1',0,0,.55,1.),'death':('Dying_1',0,0),'deathHF':('Dying_1',0,0),'dying':('Dying_1',0,0),'deathBk':('Dying_1',1,0),'deathHB':('Dying_1',1,0),'deathR':('Dying_1',1,0),
 'prone':('Throw_Grenade',0,0,0,.12)}
def frame(name,t):
    if name in REAL:
        r=REAL[name];c=clip(r[0],bool(r[1]),*(r[3:5] if len(r)>3 else (0,None)))
        P=c.pose(t);return withRifle(P) if r[2] else P
    return build(AN[name](t))
meta=json.load(open('/home/claude/chars/mxmeta.json'));C=160;order=meta['order'];per=7;out={'cell':C,'order':order,'anims':{}}
only=sys.argv[2:] 
os.makedirs('out',exist_ok=True)
frames={}
for name in order:
    m=meta['anims'][name];n=m['n'];span=m['half']/48;fr=[];hs=[]
    for f in range(n):
        t=f/n if m['loop'] else f/max(1,n-1)
        P=frame(name,t);im,_=render(P,'top',160,span,ss=3);fr.append(post(im));hs.append(hands(P))
    frames[name]=(fr,hs)
for si in range(0,len(order),per):
    names=order[si:si+per];Wd=max(meta['anims'][n]['n'] for n in names)*C
    im=Image.new('RGBA',(Wd,len(names)*C),(0,0,0,0))
    for r,n in enumerate(names):
        for f,a in enumerate(frames[n][0]):im.alpha_composite(a,(f*C,r*C))
        m=meta['anims'][n];out['anims'][n]={'sheet':si//per,'row':r,'n':m['n'],'loop':m['loop'],'dur':m['dur'],'half':m['half'],'hands':[[float(x) for x in h] for h in frames[n][1]]}
    im.save('out/%s_%d.webp'%(cid,si//per+1),'WEBP',quality=84,method=6)
json.dump(out,open('out/%s_meta.json'%cid,'w'),separators=(',',':'))
print(cid,'anims ok',flush=True)
