# Mouvements vus du ciel : jambes et buste separes, pieds verrouilles au sol, arme tenue a deux mains ; morts, reception et grenade = clips Mixamo de l'utilisateur
import sys,os,json
cid=sys.argv[1];os.chdir('/home/claude/chars/'+cid);sys.path[:0]=['/home/claude/chars','/home/claude/anims']
from anims import *
from retarget import Clip
import animload as AL
sm=lambda x:x*x*(3-2*x);cl=lambda x:min(1,max(0,x));nv=lambda a:np.asarray(a,float)/(np.linalg.norm(a)+1e-9)
GP=.213 # cm par pixel de l'arme
def fingers(sp,mode='g'):
    for S in('Right','Left'):
        for fi in('Thumb','Index','Middle','Ring','Pinky'):
            for j in(1,2,3):
                n='%sHand%s%d'%(S,fi,j);ch='%sHand%s%d'%(S,fi,j+1)
                if n not in IDX or ch not in IDX:continue
                def f(P,i,S=S,ch=ch,fi=fi):
                    p=jpos(P.cur[i]);v=P.childpos(i,IDX[ch])-p
                    if np.linalg.norm(v)<1e-6:return
                    fa=jpos(P.cur[IDX[S+'Hand']])-jpos(P.cur[IDX[S+'ForeArm']]);t=-nv(fa)*.8+(np.array([.7,.5,.2]) if S=='Right' else np.array([-.6,.7,0]));ax=np.cross(v,t)
                    if np.linalg.norm(ax)>1e-6:P.apply(i,axang(ax,.4 if fi=='Thumb' else .8))
                sp[n]=f
def feet(sp,pl=0,pr=0):
    for s,p in(('Left',pl),('Right',pr)):
        if p:addf(sp,s+'Foot',worldrot(axang(X,math.radians(p))))
def upper(sp,grip,d,lh=78,by=0,yaw=-33,pitch=6,head=26,roll=0,lhp=None,rec=0,off=(0,0,0)):
    """grip : poignee (x,y,z) ; d : direction du canon ; lh : distance poignee->main gauche en px d'arme"""
    o=sp.get('root',np.zeros(3))*np.array([1,1,1.]);d=nv(d);G=np.array(grip,float)+o+np.array(off,float)
    for b,k in(('Spine',.3),('Spine1',.36),('Spine2',.34)):addf(sp,b,worldrot(axang(Y,math.radians(yaw*k))@axang(X,math.radians(pitch*k))@axang(Z,math.radians(roll*k))))
    addf(sp,'Neck',worldrot(axang(Y,math.radians(head*.4))));addf(sp,'Head',worldrot(axang(Y,math.radians(head*.6))@axang(X,math.radians(4))@axang(Z,math.radians(-6))))
    ik(sp,'RightArm','RightForeArm','RightHand',G-d*5+np.array([-2.0,-2,0]),(-.75,-1,-.35),LEN['RA'],LEN['RF'])
    L_=G+d*lh*GP+np.array([1.5,-4,0]) if lhp is None else np.asarray(lhp,float)+o
    ik(sp,'LeftArm','LeftForeArm','LeftHand',L_-d*3,(.55,-1,-.1),LEN['LA'],LEN['LF']);fingers(sp);sp['_g']=(G,d)
AIM=dict(grip=(-9,133,31),d=(0.02,0,1))
def legcyc(ph,D,d,lift,back=False,drop=5,bob=3,w=9,over=1.12,kick=0):
    """pied au sol a vitesse constante = aucun glissement ; D : metres par cycle"""
    sp={};A=D*d*50;o=[];pp=[];root=np.array([0,-drop-bob*math.cos(4*math.pi*(ph-d/2+.0)),0.]);root[0]=1.6*math.sin(2*math.pi*(ph-.1));sp['root']=root
    for side,of in((1,0),(-1,.5)):
        u=(ph+of)%1
        if u<d:
            q=u/d;z=A*(1-2*q);y=FOOT_Y+max(0,(q-.72)/.28)**1.6*9;pt=-14*max(0,1-q/.16)+34*max(0,(q-.72)/.28)**1.4
        else:
            v=(u-d)/(1-d);z=-A+(2*A)*(sm(v)*1.0)+math.sin(math.pi*v)*A*(over-1)*(1 if v>.5 else -1)*.9;y=FOOT_Y+math.sin(math.pi*v**.8)*lift+9*(1-v)**3;pt=34*(1-v)**1.5+kick*math.sin(math.pi*min(1,v*1.25))-14*v**4
        if back:z=-z
        o.append(np.array([side*w,y,z+2]));pp.append(pt if not back else pt*.4)
    legs(sp,o[0],o[1],pole=(0,0,1));addf(sp,'Hips',None) if 0 else None;feet(sp,pp[0],pp[1]);return sp
def legside(ph,D=1.3,d=.52,lift=15):
    """pas chasses croises vers la droite du soldat, bassin face a la cible"""
    sp={};A=D*d*50*.62;o=[];pp=[];sp['root']=np.array([0,-8-2.5*math.cos(4*math.pi*(ph-d/2)),0.])
    for side,of in((1,0),(-1,.5)):
        u=(ph+of)%1
        if u<d:q=u/d;x=-A*(1-2*q);y=FOOT_Y+max(0,(q-.75)/.25)**1.6*7;pt=22*max(0,(q-.75)/.25)**1.4
        else:v=(u-d)/(1-d);x=A-2*A*sm(v);y=FOOT_Y+math.sin(math.pi*v**.85)*lift+7*(1-v)**3;pt=22*(1-v)**1.5
        o.append(np.array([side*13+x,y,2+side*9+(6*math.sin(math.pi*((u-d)/(1-d)))*side if u>=d else 0)]));pp.append(pt)
    legs(sp,o[0],o[1],pole=(0,0,1));feet(sp,pp[0],pp[1]);return sp
def legstand(b=0,crouch=0):
    sp={'root':np.array([0,-3-crouch-.5*b,0.])};legs(sp,np.array([11,FOOT_Y,13]),np.array([-12,FOOT_Y,-12]));return sp
A={}  # nom -> (couche, n, boucle, duree, demi-etendue(m), fonction)
def loco(name,D,d,lift,dur,back=False,**k):A['L_'+name]=('L',20,1,dur,.78,lambda t:legcyc(t,D,d,lift,back,**k))
loco('walk',1.25,.6,9,1.0);loco('run',1.95,.40,24,.72,kick=30,drop=7,bob=4,over=1.25);loco('sprint',2.5,.33,34,.62,kick=46,drop=8,bob=5,over=1.3);loco('walkB',1.15,.6,8,1.0,True)
A['L_side']=('L',20,1,.8,.78,legside)
A['L_stand']=('L',1,0,1,.78,lambda t:legstand())
def U_idle(t):
    b=math.sin(2*math.pi*t);sp=legstand(b);upper(sp,off=(0,.7*b,0),**AIM);return sp
def U_run(t,D=1.95,am=1.):
    s=math.sin(2*math.pi*(t-.1));sp=legcyc(t,D,.40,24,drop=7,bob=4);upper(sp,off=(1.1*s*am,1.2*math.cos(4*math.pi*t),1.4*math.sin(4*math.pi*t)*am),yaw=-33+7*s*am,pitch=10,head=26-7*s*am,**AIM);return sp
def U_walk(t):
    s=math.sin(2*math.pi*(t-.1));sp=legcyc(t,1.25,.6,9);upper(sp,off=(.6*s,.7*math.cos(4*math.pi*t),.5*math.sin(4*math.pi*t)),yaw=-33+4*s,pitch=6,head=26-4*s,**AIM);return sp
def U_sprint(t):
    s=math.sin(2*math.pi*(t-.1));sp=legcyc(t,2.5,.33,34,drop=8,bob=5);upper(sp,grip=(-15+2*s,114,19+5*s),d=(.62+.08*s,.38,.55-.1*s),lh=70,off=(0,1.5*math.cos(4*math.pi*t),0),yaw=-10+15*s,pitch=17,head=6-13*s);return sp
def U_fire(t):
    k=math.exp(-t*5.5) if t>.02 else 1;sp=legstand();upper(sp,off=(0,.7*k,-4.2*k),yaw=-33-3.5*k,pitch=8-3*k,head=26+3*k,**AIM);return sp
def key(t,K):
    for (a,p),(b,q) in zip(K,K[1:]):
        if t<=b:u=sm(cl((t-a)/(b-a)));return np.array(p,float)*(1-u)+np.array(q,float)*u
    return np.array(K[-1][1],float)
def U_reload(t):
    sp=legstand();k=sm(cl(t/.12))*sm(cl((1-t)/.12));g=np.array(AIM['grip'])+np.array([1,-7,-5])*k;d=nv(np.array([.02,0,1])+np.array([.34,.26,-.1])*k);h0=g+d*78*GP+np.array([1.5,-4,0]);mg=g+d*15+np.array([1,-13,0])
    lp=key(t,[(0,h0),(.14,mg),(.20,mg),(.27,mg+np.array([5,-13,-3])),(.40,np.array([19,99,9])),(.47,np.array([19,99,9])),(.60,mg+np.array([3,-9,0])),(.67,mg),(.71,mg+np.array([0,3,0])),(.80,g+d*6+np.array([4,4,0])),(.86,g+d*-1+np.array([5,4,0])),(1,h0)])
    upper(sp,g,d,lhp=lp,yaw=-33+9*k,pitch=6+7*k,head=26-4*k,roll=-3*k);return sp
Au=lambda n,nf,lo,du,h,f:A.__setitem__(n,('U',nf,lo,du,h,f))
def U_hit(t):
    k=math.sin(math.pi*cl(t))**.8*(1-.35*t);sp=legstand(crouch=5*k);upper(sp,off=(4*k,-6*k,-9*k),yaw=-33-20*k,pitch=6-17*k,head=26+16*k,roll=-11*k,grip=AIM['grip'],d=(.02+.34*k,-.30*k,1));return sp
Au('U_hit',8,0,.34,.62,U_hit)
Au('U_idle',12,1,2.6,.62,U_idle);Au('U_walk',16,1,1,.62,U_walk);Au('U_run',16,1,.72,.62,U_run);Au('U_sprint',16,1,.62,.66,U_sprint);Au('U_fire',6,0,.16,.62,U_fire);Au('U_reload',26,0,2.4,.62,U_reload)
CL={}
def clip(n,m=False):
    if (n,m) not in CL:CL[n,m]=Clip('/home/claude/anims/%s.pkl'%n,m)
    return CL[n,m]
def pc(n,u,m=False):return clip(n,m).pose(u)
def U_toss(t):
    sp=legstand();w=sm(cl(t/.34));th=sm(cl((t-.36)/.2));bk=sm(cl((t-.62)/.38));tw=(-26*w+64*th)*(1-bk)
    rh=key(t,[(0,(-9,133,31)),(.16,(-24,118,12)),(.36,(-40,150,-22)),(.47,(-27,176,16)),(.58,(-6,140,58)),(.70,(6,112,44)),(1,(-9,133,31))])
    upper(sp,rh,(0,.15,1),lhp=np.array([14,128,34])*(1-bk)+np.array([-6,130,48])*bk+np.array([0,0,-14])*th*(1-bk),yaw=-33+tw,pitch=6+12*th*(1-bk),head=26-tw*.8);sp['_g']=None;return sp
Au('U_toss',20,0,.95,.72,U_toss)
F=lambda n,nf,lo,du,h,f:A.__setitem__(n,('F',nf,lo,du,h,f))
F('death',20,0,1.5,1.15,lambda t:pc('Dying_1',.30+.56*t));F('deathR',20,0,1.5,1.15,lambda t:pc('Dying_1',.30+.56*t,True))
F('land',12,0,.6,.78,lambda t:pc('Jumping_Down_1',.5+.42*t))
def bk(t):
    sp={};u=sm(cl(t/.85))**1.3;stand(sp,lf=(13,FOOT_Y,8),rf=(-13,FOOT_Y,-4),drop=2);upper(sp,(-20-16*u,124-6*u,24-2*u),(.5+.4*u,.3,.7),lhp=(26+30*u,120+10*u,30-14*u),yaw=-20*(1-u),head=10*(1-u),pitch=0);sp['_g']=None;body_rot(sp,axang(X,math.radians(-88*u)),(0,60,0));sp['root']=np.array([0,-46*u,-18*u]);return sp
from gen import stand,body_rot
F('deathBk',16,0,.9,1.1,bk)
def kn(t):
    b=math.sin(2*math.pi*t);sp={'root':np.array([0,-44-.5*b,0.])};legs(sp,np.array([12,FOOT_Y,24]),np.array([-12,FOOT_Y+3,-32]));upper(sp,(-10,96,28),(1,0,.2),lhp=(9+3*b,97+4*abs(b),31),yaw=0,pitch=20,head=0);sp['_g']=None;return sp
F('kneel',10,1,1.4,.7,kn)
def pr_(t):
    s=math.sin(2*math.pi*t);sp={};stand(sp,lf=(16,FOOT_Y,0),rf=(-16,FOOT_Y,0),drop=0);upper(sp,(-8,170,16),(0,1,.02),lh=70,yaw=0,pitch=-4,head=0);body_rot(sp,axang(X,math.radians(84)),(0,95,0));sp['root']=np.array([0,-2,-20.+s*.5]);sp['_g']=(np.array([-8,24,58+s]),np.array([0,0,1.]));return sp
F('prone',4,1,1.6,1.15,pr_)
def sw(t):
    sp={};a=2*math.pi*t;f=math.sin(a*2);legs(sp,np.array([9,FOOT_Y+6+7*f,-14]),np.array([-9,FOOT_Y+6-7*f,-14]))
    for S,sd,ph in(('Right',-1,0),('Left',1,math.pi)):
        q=a+ph;ik(sp,S+'Arm',S+'ForeArm',S+'Hand',lambda P,S=S,sd=sd,q=q:P.childpos(IDX['Spine2'],IDX[S+'Arm'])+np.array([sd*(8+12*abs(math.sin(q/1))),42*math.cos(q),22*math.sin(q)+4]),(sd,0,.6),LEN[S[0]+'A'],LEN[S[0]+'F'])
    addf(sp,'Spine1',worldrot(axang(Y,.35*math.sin(a))));body_rot(sp,axang(X,math.radians(80)),(0,100,0));return sp
F('swim',18,1,1.2,1.05,sw)
F('dance',24,1,2.4,.78,lambda t:AN['dance'](t))
from gen import AN
def kk(t):
    u=math.sin(math.pi*cl(t*1.1))**1.4;sp={'root':np.array([2*u,-3,-4*u])};legs(sp,np.array([11,FOOT_Y,0]),np.array([-9,FOOT_Y+62*u,-10+92*u]));upper(sp,yaw=-33-10*u,pitch=6-14*u,head=26+10*u,**AIM);feet(sp,0,-35*u);return sp
F('kick',10,0,.46,1.05,kk)
def mel(kind):
    def f(t):
        sp={};q=sm(cl(t/.3)) if t<.3 else 1;h=sm(cl((t-.3)/.28));r=sm(cl((t-.62)/.38));tw=-34*q+76*h-42*r
        legs(sp,np.array([12,FOOT_Y,16+8*h*(1-r)]),np.array([-12,FOOT_Y,-14]));sp['root']=np.array([0,-6-5*h*(1-r),8*h*(1-r)])
        R0=np.array([-20,118,26.])
        if kind=='slash':a=math.radians(-118*q+190*h-72*r);rh=np.array([-6+44*math.sin(a)*1.0,122+16*q*(1-h),12+44*math.cos(a)])
        elif kind=='over':rh=R0+np.array([6,46,-16])*q*(1-h)+np.array([12,-14,28])*h*(1-r)
        else:rh=R0+np.array([-4,4,-22])*q*(1-h)+np.array([12,8,40])*h*(1-r)
        two=kind in('over','thrust2');lp=rh+np.array([13,3,18]) if two else np.array([18,122,28])
        upper(sp,rh,(0,.2,1),lhp=lp,yaw=tw if kind!='thrust2' else -25+20*h*(1-r),pitch=8+8*h*(1-r),head=-tw*.7);sp['_g']=None;return sp
    return f
for n,k in(('mSlash','slash'),('mOver','over'),('mBay','thrust2'),('mKnife','thrust')):F(n,12,0,.45,.88,mel(k))
# ---------- pilotes (moto, quad, volant) : -1/0/1 = braque a droite / droit / gauche ----------
HY=float(jpos(BIND[IDX['Hips']])[1])
def ride(kind,q,hands=True):
    hip,fw,bh,bw,ft,ln=dict(moto=(97,72,104,37,(25,46,24),30),quad=(93,56,97,37,(31,42,26),20),car=(80,46,101,16,(13,38,62),2))[kind]
    ps=.36*q if kind!='car' else 0;sp={'root':np.array([-3.*q if kind!='car' else 0,hip-HY,0.])}
    legs(sp,np.array([ft[0],ft[1],ft[2]]),np.array([-ft[0],ft[1],ft[2]]),pole=(0,1,.4) if kind=='car' else (0,.5,1))
    for b,k in(('Spine',.34),('Spine1',.33),('Spine2',.33)):addf(sp,b,worldrot(axang(X,math.radians(ln*k))@axang(Z,math.radians(9*q*k if kind!='car' else 3*q*k))@axang(Y,math.radians(12*q*k))))
    addf(sp,'Neck',worldrot(axang(X,math.radians(-ln*.45))));addf(sp,'Head',worldrot(axang(X,math.radians(-ln*.45))@axang(Y,math.radians(16*q))))
    c,s_=math.cos(ps),math.sin(ps);pv=np.array([0,bh,fw+0.])
    def hp(sd):
        if kind=='car':
            a=math.radians(90*sd+ -40*q);return pv+np.array([bw*math.sin(a),bw*.8*math.cos(a)*.9+3,-5-4*math.cos(a)])
        x,z=sd*bw,-5.;return pv+np.array([x*c+z*s_,0,-x*s_+z*c])
    o=np.array([0,0,0.])
    ik(sp,'LeftArm','LeftForeArm','LeftHand',hp(1)+np.array([0,2,-6]),(1,-.35,-.2),LEN['LA'],LEN['LF']);ik(sp,'RightArm','RightForeArm','RightHand',hp(-1)+np.array([0,2,-6]),(-1,-.35,-.2),LEN['RA'],LEN['RF']);fingers(sp);return sp
B={}
for kd in('moto','quad','car'):
    B['R_'+kd]=('F',3,0,1,.66,lambda t,kd=kd:ride(kd,t*2-1));B['S_'+kd]=('L',1,0,1,.66,lambda t,kd=kd:ride(kd,0))
def lower_tris():
    L=np.zeros(len(NM),bool)
    for i,n in enumerate(NM):
        if any(k in n for k in('UpLeg','Leg','Foot','Toe')):L[i]=1
        if n=='Hips':L[i]=1
    w=np.zeros(len(V))
    for j in range(4):w+=np.asarray(W)[:,j]*L[np.asarray(I)[:,j]]
    c=np.asarray(tri_cp).reshape(-1,3);return w[c].mean(1)>.62
if __name__=='__main__':
    Mm=H/1.8;names=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='all' else list(A);PX_='top'
    if names==['ride']:A=B;names=list(B);PX_='rid'
    if names==['L_side']:PX_='sid'
    if names==['U_hit']:PX_='hit'
    out=[];meta={}
    for n in names:
        la,nf,lo,du,h,f=A[n];hs=[];gs=[];hd=[]
        for k in range(nf):
            r=f(k/nf if lo else k/max(1,nf-1))
            if isinstance(r,dict):g=r.get('_g');sp={a:b for a,b in r.items() if a!='_g'};P=build(sp)
            else:P=r;g=None
            vs,_=skin(P);out.append(vs.astype(np.float32));q=lambda p:[round(p[2]/Mm*48,1),round(-p[0]/Mm*48,1)]
            hs.append(q(jpos(P.cur[IDX['RightHand']]))+q(jpos(P.cur[IDX['LeftHand']])));hd.append(q(jpos(P.cur[IDX['Head']])+np.array([0,8,3.])))
            gs.append(q(g[0])+[round(float(g[1][2]),3),round(float(-g[1][0]),3)] if g else None)
        meta[n]=dict(la=la,n=nf,loop=bool(lo),dur=du,half=h*48,hands=hs,g=gs if any(gs) else None,hd=hd)
    np.savez('/tmp/%s_%s.npz'%(PX_,cid),v=np.stack(out),tri=np.asarray(tri_cp).reshape(-1,3),low=lower_tris(),uv=np.asarray(UV)[np.asarray(UVI).reshape(-1)],m=np.asarray(tri_m).reshape(-1),tex=np.asarray(TEX),k=Mm/100);json.dump(meta,open('/tmp/%s_%s.json'%(PX_,cid),'w'));print(cid,len(out))
