import json,sys,math,numpy as np
from anims import *
from PIL import ImageFilter
meta=json.load(open('../mxmeta.json'))
def body_rot(spec,Rm,pivot):
    def f(P,i):
        M=P.cur[i];A=np.eye(4);A[:3,:3]=Rm;T1=np.eye(4);T1[:3,3]=pivot;T2=np.eye(4);T2[:3,3]=-np.asarray(pivot);P.cur[i]=T1@A@T2@M
    addf(spec,'Hips',f)
def stand(sp,lf=(11,FOOT_Y,12),rf=(-12,FOOT_Y,-8),drop=2):
    sp['root']=np.array([0,-drop,0.]);legs(sp,np.array(lf,float),np.array(rf,float))
def ease(x):return x*x*(3-2*x)
def A_idle(t):
    sp={};b=math.sin(2*math.pi*t);stand(sp,drop=2+.6*b);rifle(sp,dy=.8*b);lean(sp,4+.6*b);return sp
def mkcycle(stride,lift,leanD,dirv=(0,1),dy=0,dz=0,bob=3,drop=4):
    def f(t):
        sp=cycle(t,stride,lift,dirv,bob=bob,drop=drop);rifle(sp,dy=dy-1.5*abs(math.cos(4*math.pi*t)),dz=dz);lean(sp,leanD,twist=6*math.sin(2*math.pi*t));return sp
    return f
def A_fire(t):
    sp={};k=(t*12)%3;r=1 if k<1 else 0;stand(sp,drop=3);rifle(sp,dz=-4*r,rhoff=(0,1*r,-2*r),lhoff=(0,1.5*r,-3*r));lean(sp,6-2*r,twist=-2*r);return sp
def A_reload(t):
    sp={};k=math.sin(math.pi*min(1,t/.8));stand(sp,drop=3);rifle(sp,dy=-4*k,lhoff=(-4*k,-16*k,-22*k));lean(sp,7+3*k);return sp
def A_toss(t):
    sp={};stand(sp,drop=3)
    if t<.45:u=ease(t/.45);rh=(-14*u,22*u,-28*u)
    elif t<.7:u=ease((t-.45)/.25);rh=(-14+10*u,22-8*u,-28+90*u)
    else:u=ease((t-.7)/.3);rh=(-4+4*u,14-14*u,62-62*u)
    rifle(sp,rhoff=rh,lhoff=(4,-6,-8));lean(sp,4+10*(t>.45 and t<.8),twist=-18*math.sin(math.pi*t));return sp
def A_dance(t):
    sp={};s=math.sin(2*math.pi*t*2);c=math.cos(2*math.pi*t*2);sp['root']=np.array([5*s,-3-3*abs(c),0])
    legs(sp,np.array([13+3*s,FOOT_Y+6*max(0,s),6]),np.array([-13+3*s,FOOT_Y+6*max(0,-s),-2]))
    shR=lambda P:P.childpos(IDX['Spine2'],IDX['RightArm']);shL=lambda P:P.childpos(IDX['Spine2'],IDX['LeftArm'])
    ik(sp,'RightArm','RightForeArm','RightHand',lambda P:shR(P)+np.array([-10,42+8*s,6]),(-1,0,-.3),LEN['RA'],LEN['RF'])
    ik(sp,'LeftArm','LeftForeArm','LeftHand',lambda P:shL(P)+np.array([10,42-8*s,6]),(1,0,-.3),LEN['LA'],LEN['LF'])
    lean(sp,-3,twist=14*s,side=6*s);return sp
def mkdeath(axis,sign,slow=False,kneel=False):
    def f(t):
        sp={};u=ease(min(1,t/(.85 if not slow else .9)))
        if kneel and t<.5:stand(sp,drop=30*ease(t/.5))
        else:stand(sp,drop=30 if kneel else 2)
        rifle(sp,dy=-25*u,lhoff=(15*u*sign,-10*u,-20*u),rhoff=(-10*u,-5*u,-10*u))
        ang=math.radians(88*u)*sign;Rm=axang(axis,ang);body_rot(sp,Rm,(0,95,0))
        sp['root']=sp['root']+np.array([0,-6*u,0]);return sp
    return f
def A_swim(t):
    sp={};s=math.sin(2*math.pi*t);stand(sp,lf=(10,FOOT_Y+4*s,-10),rf=(-10,FOOT_Y-4*s,-10),drop=0)
    shR=lambda P:P.childpos(IDX['Spine2'],IDX['RightArm']);shL=lambda P:P.childpos(IDX['Spine2'],IDX['LeftArm'])
    ik(sp,'RightArm','RightForeArm','RightHand',lambda P:shR(P)+np.array([-14-10*s,20*s,30+25*s]),(-1,-1,0),LEN['RA'],LEN['RF'])
    ik(sp,'LeftArm','LeftForeArm','LeftHand',lambda P:shL(P)+np.array([14+10*s,-20*s,30-25*s]),(1,-1,0),LEN['LA'],LEN['LF'])
    body_rot(sp,axang(X,math.radians(80)),(0,100,0));return sp
def A_kick(t):
    sp={};u=math.sin(math.pi*t);sp['root']=np.array([0,-3,0])
    legs(sp,np.array([11,FOOT_Y,4]),np.array([-10,FOOT_Y+55*u,-6+70*u]));rifle(sp,dy=6*u,dz=-8*u);lean(sp,-10*u);return sp
def A_land(t):
    sp={};u=1-ease(t);stand(sp,lf=(14,FOOT_Y,10),rf=(-14,FOOT_Y,-6),drop=2+36*u);rifle(sp,dy=-8*u);lean(sp,6+20*u);return sp
def A_prone(t):
    sp={};s=math.sin(2*math.pi*t);stand(sp,drop=0);rifle(sp,dz=4+s,dy=4);body_rot(sp,axang(X,math.radians(84)),(0,95,0));sp['root']=np.array([0,-2,-14.]);return sp
def A_kneel(t):
    sp={};b=math.sin(2*math.pi*t);sp['root']=np.array([0,-42-.6*b,0])
    legs(sp,np.array([12,FOOT_Y,22]),np.array([-12,FOOT_Y+2,-34]),pole=(0,0,1));rifle(sp,dy=.8*b);lean(sp,8);return sp
def mkstab(kind):
    def f(t):
        sp={};u=math.sin(math.pi*t);stand(sp,drop=3)
        if kind=='slash':rifle(sp,rhoff=(-30*math.cos(math.pi*t),10*u,30*u),lhoff=(0,-10*u,-10*u));lean(sp,6,twist=-35*math.cos(math.pi*t))
        else:rifle(sp,dz=28*u);lean(sp,6+10*u)
        return sp
    return f
AN={'idle':A_idle,'run':mkcycle(34,16,9),'fire':A_fire,'reload':A_reload,'toss':A_toss,'dance':A_dance,'death':mkdeath(X,-1),
 'runB':mkcycle(28,14,4,(0,-1)),'runL':mkcycle(28,14,6,(1,0)),'runR':mkcycle(28,14,6,(-1,0)),'walk':mkcycle(22,8,3,bob=1.5,drop=2),
 'sprint':mkcycle(46,22,16,dy=-8,dz=-6,bob=4,drop=6),'runFL':mkcycle(32,15,8,(.7,.7)),'runFR':mkcycle(32,15,8,(-.7,.7)),'runBL':mkcycle(28,14,4,(.7,-.7)),
 'runBR':mkcycle(28,14,4,(-.7,-.7)),'walkB':mkcycle(20,8,2,(0,-1),bob=1.5,drop=2),'deathBk':mkdeath(X,1),'deathR':mkdeath(Z,-1),'deathHF':mkdeath(X,-1),
 'deathHB':mkdeath(X,1),'swim':A_swim,'kick':A_kick,'land':A_land,'prone':A_prone,'kneel':A_kneel,'dying':mkdeath(X,-1,True,True),
 'mBay':mkstab('thrust'),'mOver':mkstab('thrust'),'mSlash':mkstab('slash'),'mKnife':mkstab('thrust')}
def post(im):
    a=np.asarray(im).astype(np.float32)/255.;rgb=a[...,:3];al=a[...,3:]
    rgb=np.clip((rgb*2.05)**.82+.04,0,1)
    out=Image.fromarray((np.concatenate([rgb,al],-1)*255).astype(np.uint8),'RGBA')
    A=out.split()[3];ring=A.filter(ImageFilter.MaxFilter(3))
    bg=Image.new('RGBA',out.size,(22,20,18,0));bg.putalpha(ring.point(lambda v:int(v*.85)))
    bg.alpha_composite(out);return bg
if __name__=='__main__':
    only=sys.argv[1:]
    res={}
    for name in meta['order']:
        if only and name not in only:continue
        m=meta['anims'][name];n=m['n'];span=m['half']/48;frames=[];hs=[]
        for f in range(n):
            t=f/n if m['loop'] else f/max(1,n-1)
            P=build(AN[name](t));im,_=render(P,'top',160,span,ss=3);frames.append(post(im));hs.append(hands(P))
        res[name]={'frames':frames,'hands':hs}
        print(name,'ok',flush=True)
    import pickle;pickle.dump({k:{'hands':v['hands'],'png':[np.asarray(f) for f in v['frames']]} for k,v in res.items()},open('frames_'+('_'.join(only) if only else 'all')+'.pkl','wb'))
