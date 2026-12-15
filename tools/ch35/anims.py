import numpy as np,math
from pose import *
L=lambda a,b:np.linalg.norm(jpos(BIND[IDX[a]])-jpos(BIND[IDX[b]]))
LEN={'RA':L('RightArm','RightForeArm'),'RF':L('RightForeArm','RightHand'),'LA':L('LeftArm','LeftForeArm'),'LF':L('LeftForeArm','LeftHand'),
     'LU':L('LeftUpLeg','LeftLeg'),'LL':L('LeftLeg','LeftFoot'),'RU':L('RightUpLeg','RightLeg'),'RL':L('RightLeg','RightFoot')}
def elbow(S,Tg,a,b,pole):
    d=Tg-S;D=np.linalg.norm(d);D=min(max(D,abs(a-b)+1e-3),a+b-1e-3);u=d/np.linalg.norm(d)
    x=(a*a-b*b+D*D)/(2*D);h=math.sqrt(max(a*a-x*x,0));p=np.asarray(pole,float);p=p-u*np.dot(p,u);p/=np.linalg.norm(p)+1e-9
    return S+u*x+p*h,S+u*D
def ik(spec,upper,lower,end,tg,pole,la,lb):
    st={}
    def fu(P,i):
        S=jpos(P.cur[i]);T=tg(P) if callable(tg) else np.asarray(tg,float);E,Tc=elbow(S,T,la,lb,pole);st['T']=Tc
        d=P.childpos(i,IDX[lower])-S;P.apply(i,rot_to(d,E-S))
    def fl(P,i):
        j=jpos(P.cur[i]);d=P.childpos(i,IDX[end])-j;P.apply(i,rot_to(d,st['T']-j))
    spec[upper]=fu;spec[lower]=fl
def chain(*fs):
    def f(P,i):
        for g in fs:g(P,i)
    return f
def addf(spec,k,f):spec[k]=chain(spec[k],f) if k in spec else f
X=np.array([1.,0,0]);Y=np.array([0,1.,0]);Z=np.array([0,0,1.])
def rifle(spec,dz=0,dy=0,rx=0,lhoff=(0,0,0),rhoff=(0,0,0),poleR=(-1,-.9,-.2),poleL=(.4,-1,0)):
    # rifle épaulé à droite : main droite près de l'épaule, main gauche en avant sous le canon
    rh=lambda P:P.childpos(IDX['Spine2'],IDX['RightArm'])+np.array([3+rx,-14+dy,10+dz])+np.array(rhoff)
    lh=lambda P:P.childpos(IDX['Spine2'],IDX['RightArm'])+np.array([10+rx,-12+dy,38+dz])+np.array(lhoff)
    ik(spec,'RightArm','RightForeArm','RightHand',rh,poleR,LEN['RA'],LEN['RF'])
    ik(spec,'LeftArm','LeftForeArm','LeftHand',lh,poleL,LEN['LA'],LEN['LF'])
    for side in ['Left','Right']:
        addf(spec,side+'Hand',lambda P,i:None)
def lean(spec,deg,twist=0,side=0):
    addf(spec,'Spine',worldrot(axang(X,math.radians(deg*.5))))
    addf(spec,'Spine1',worldrot(axang(X,math.radians(deg*.3))@axang(Y,math.radians(twist))))
    addf(spec,'Spine2',worldrot(axang(Z,math.radians(side))))
    addf(spec,'Head',worldrot(axang(X,math.radians(-deg*.7))))
def legs(spec,lf,rf,pole=(0,0,1)):
    ik(spec,'LeftUpLeg','LeftLeg','LeftFoot',lf,pole,LEN['LU'],LEN['LL'])
    ik(spec,'RightUpLeg','RightLeg','RightFoot',rf,pole,LEN['RU'],LEN['RL'])
FOOT_Y=float(jpos(BIND[IDX['LeftFoot']])[1]);HIPX=9.8
def stance(spec,root=(0,0,0)):
    spec['root']=np.array(root,float)
def cycle(ph,stride,lift,dirv=(0,1),width=11,bob=3,drop=4):
    """retourne spec pour une phase de course/marche dans la direction dirv=(x,z) locale"""
    sp={};dx,dz=dirv;n=math.hypot(dx,dz) or 1;dx/=n;dz/=n
    out=[]
    for k,(side,off) in enumerate([('L',0),('R',.5)]):
        t=2*math.pi*(ph+off);s=math.sin(t);c=math.cos(t)
        x=(1 if side=='L' else -1)*width+dx*stride*s;z=3+dz*stride*s;y=FOOT_Y+lift*max(0,c)
        out.append(np.array([x,y,z]))
    y=-drop-bob*abs(math.cos(2*math.pi*ph*2))
    sp['root']=np.array([0,y,0])
    legs(sp,out[0],out[1])
    return sp
