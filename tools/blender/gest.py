# Gestes v4.04 : roulade, arme basse, changement d'arme, ramassage, soin, radio, salutations et danse tunisiennes, chutes variees
import sys
_s=open('/home/claude/bl/mo.py').read();exec(_s[:_s.index("if __name__=='__main__':")])
import numpy as np
A={}
AP=np.array(AIM['grip'],float);AD=np.array(AIM['d'],float)
def Up(n,nf,lo,du,h,f):A[n]=('U',nf,lo,du,h,f)
def Fu(n,nf,lo,du,h,f):A[n]=('F',nf,lo,du,h,f)
lh0=lambda g,d,l=78:np.asarray(g,float)+nv(d)*l*GP+np.array([1.5,-4,0])
# --- arme basse : canon vers le sol, en travers du corps
LG,LD=(-13,109,19),(.60,-.52,.60)
def low(t):
    b=math.sin(2*math.pi*t);sp=legstand(b);upper(sp,grip=LG,d=LD,lh=74,off=(0,.8*b,0),yaw=-12,pitch=5,head=10+7*math.sin(2*math.pi*t+.8),roll=1.2*b);return sp
Up('U_low',14,1,3.6,.62,low)
def lowW(t):
    s=math.sin(2*math.pi*(t-.1));sp=legcyc(t,1.25,.6,9);upper(sp,grip=LG,d=LD,lh=74,off=(1.3*s,1.1*math.cos(4*math.pi*t),.8*s),yaw=-10+9*s,pitch=6,head=9-8*s,roll=2*s);return sp
Up('U_lowW',16,1,1,.62,lowW)
def lowR(t):
    s=math.sin(2*math.pi*(t-.1));sp=legcyc(t,1.95,.40,24,drop=7,bob=4);upper(sp,grip=(-16+1.6*s,113,18+4*s),d=(.72+.07*s,.12,.60-.09*s),lh=72,off=(0,1.4*math.cos(4*math.pi*t),0),yaw=-10+13*s,pitch=12,head=8-12*s,roll=2.4*s);return sp
Up('U_lowR',16,1,.72,.64,lowR)
# --- changement d'arme : la main passe dans le dos, l'arme revient
def sw_(t):
    sp=legstand();bk=np.array([-25,150,-15.]);g=key(t,[(0,AP),(.36,bk),(.48,bk),(.78,np.array([-14,140,24])),(1,AP)]);d=nv(key(t,[(0,AD),(.36,(-.1,.8,-.35)),(.48,(-.1,.85,-.3)),(.78,(.2,.35,.9)),(1,AD)]))
    k=math.sin(math.pi*cl(t))**.7;lp=key(t,[(0,lh0(AP,AD)),(.3,(17,112,22)),(.66,(17,114,24)),(.86,lh0(AP,AD)),(1,lh0(AP,AD))])
    upper(sp,g,d,lhp=lp,yaw=-33-15*k,pitch=6-3*k,head=26+6*k,roll=-3*k)
    if t<.46:sp['_g']=None
    return sp
Up('U_switch',12,0,.44,.66,sw_)
# --- ramasser : buste plonge, main droite au sol
def pk(t):
    k=math.sin(math.pi*cl(t))**.85;sp=legstand(crouch=30*k);rh=key(t,[(0,AP),(.42,(-10,42,52)),(.58,(-8,40,50)),(1,AP)])-np.array([0,-33*k,0])*0
    lp=key(t,[(0,lh0(AP,AD)),(.3,(20,104,14)),(.7,(20,104,14)),(1,lh0(AP,AD))]);o=np.array([0,30*k,0])
    upper(sp,rh+o,(0,-.4*k,1),lhp=lp,yaw=-33+44*k,pitch=6+44*k,head=26-26*k);sp['_g']=None;return sp
Up('U_pick',12,0,.46,.74,pk)
# --- se soigner debout ou en marchant : bandage serre autour de l'avant-bras
def he(t):
    a=2*math.pi*t;sp=legstand();upper(sp,(-3+9*math.cos(a),113+5*math.sin(a),27+4*math.sin(a)),(1,0,.2),lhp=(9,112,30),yaw=0,pitch=11,head=0,off=(0,0,0));sp['_g']=None;return sp
Up('U_heal',12,1,.8,.62,he)
def dr(t):
    k=sm(cl(t/.25))*sm(cl((1-t)/.2));sp=legstand();rh=key(t,[(0,(-12,108,26)),(.25,(-3,152,20)),(.8,(-2,154,19)),(1,(-12,108,26))]);upper(sp,rh,(0,1,.1),lhp=(17,104,18),yaw=-6,pitch=6-16*k,head=0);sp['_g']=None;return sp
Up('U_drink',14,0,1.6,.62,dr)
def ra(t):
    k=sm(cl(t/.2))*sm(cl((1-t)/.2));g=AP*(1-k)+np.array([-13,106,20])*k;d=nv(AD*(1-k)+np.array([.35,-.5,.75])*k);sp=legstand();upper(sp,g,d,lhp=lh0(AP,AD)*(1-k)+np.array([13,157,6])*k,yaw=-33+21*k,pitch=6+2*k,head=26-10*k+4*math.sin(12*t)*k,roll=3*k);return sp
Up('U_radio',14,0,1.7,.66,ra)
# --- corps entier
def T(sp,R=None,pv=(0,95,0),sh=(0,0,0)):
    sp['_T']=(np.eye(3) if R is None else R,np.array(pv,float),np.array(sh,float));return sp
def ro(t):
    u=cl(t);a=2*math.pi*sm(cl((u-.08)/.80))*1.0;k=sm(cl(u/.22))*sm(cl((1-u)/.24));sp={'root':np.array([0,-3-4*k,0.])}
    lf=np.array([11,FOOT_Y,13])*(1-k)+np.array([10,58,24])*k;rf=np.array([-12,FOOT_Y,-12])*(1-k)+np.array([-10,54,16])*k;legs(sp,lf,rf,pole=(0,.2,1))
    upper(sp,AP*(1-k)+np.array([-13,84,30])*k,nv(AD*(1-k)+np.array([.75,0,.5])*k),lhp=lh0(AP,AD)*(1-k)+np.array([14,82,30])*k,yaw=-33*(1-k),pitch=6+52*k,head=26*(1-k));feet(sp,20*k,20*k)
    sp['_g']=None if k>.35 else sp['_g'];return T(sp,axang(X,a),(0,88,10),(0,-54*k,0))
Fu('roll',18,0,.62,1.0,ro)
def df(t):
    u=sm(cl(t/.62))**1.25;v=sm(cl((t-.55)/.45));sp={'root':np.array([0,-4.,0])};legs(sp,np.array([12,FOOT_Y+4*u,-18*u+12*(1-u)]),np.array([-12,FOOT_Y+30*u*(1-v),-12-14*u]),pole=(0,0,1))
    upper(sp,AP*(1-u)+np.array([-28,176,22])*u,(.3,.2,1),lhp=lh0(AP,AD)*(1-u)+np.array([30,150-8*v,30])*u,yaw=-33*(1-u)+16*u,pitch=6+6*u,head=26*(1-u)+42*v,roll=5*v);sp['_g']=None
    return T(sp,axang(X,math.radians(88*u))@axang(Y,math.radians(10*v)),(0,60,0),(0,-46*u,-48*u))
Fu('deathF',16,0,.85,1.25,df)
def dk(t):
    a=sm(cl(t/.42));w=.5+.5*math.sin(9*t);u=sm(cl((t-.46)/.44))**1.3;sp={'root':np.array([0,-46*a,0.])};legs(sp,np.array([11,FOOT_Y+2,18*(1-a)-20*a]),np.array([-12,FOOT_Y+2,-10*(1-a)-32*a]),pole=(0,0,1))
    upper(sp,AP*(1-a)+np.array([-6,108,18])*a+np.array([-10,8,10])*u,(.5,-.3,.7),lhp=lh0(AP,AD)*(1-a)+np.array([4,104,20])*a+np.array([14,10,12])*u,yaw=-33*(1-a)-10*u,pitch=6+20*a-6*u,head=26*(1-a)+14*u,roll=8*a*(1-u));sp['_g']=None
    return T(sp,axang(Z,math.radians(82*u))@axang(X,math.radians(16*u)),(-14,34,0),(34*u,-10*u,0))
Fu('deathK',20,0,1.35,1.2,dk)
def ld(sp,x=11,z1=6,z2=-4,dr=2):sp['root']=np.array([0,-dr,0.]);legs(sp,np.array([x,FOOT_Y,z1]),np.array([-x,FOOT_Y,z2]));return sp
def es(t):# main sur le coeur, legere inclinaison
    k=sm(cl(t/.22))*sm(cl((1-t)/.22));sp=ld({},9,3,-1);upper(sp,(-26*(1-k)+3*k,92*(1-k)+133*k,8*(1-k)+20*k),(1,0,0),lhp=(26,90,6),yaw=-4*k,pitch=2+25*k*(.6+.4*math.sin(math.pi*t)),head=0);sp['_g']=None;return T(sp)
Fu('e_salam',18,0,2.0,.80,es)
def sa(t):
    k=sm(cl(t/.16))*sm(cl((1-t)/.16));sp=ld({},8,1,-1,1);upper(sp,(-26*(1-k)-15*k,92*(1-k)+168*k,6*(1-k)+12*k),(1,0,0),lhp=(25,90,3),yaw=0,pitch=1-4*k,head=0);sp['_g']=None;return T(sp)
Fu('e_salut',12,0,1.7,.80,sa)
def zk(t):# danse au son du mezoued : bras ouverts, epaules, petits pas croises
    a=2*math.pi*t;s=math.sin(a);c=math.cos(a);s2=math.sin(2*a);sp={'root':np.array([5*s,-6-2.5*abs(s2),3*c])}
    legs(sp,np.array([12+5*s,FOOT_Y+10*max(0,s2),10*c+4]),np.array([-12+5*s,FOOT_Y+10*max(0,-s2),-10*c-2]),pole=(.15,0,1))
    upper(sp,(-44+6*s,150+10*s2,16+12*c),(-1,0,0),lhp=(46+6*s,146-10*s2,14-12*c),yaw=20*s,pitch=-3,head=-24*s,roll=8*s2);sp['_g']=None;return T(sp)
Fu('e_zokra',28,1,1.9,.95,zk)
def cp(t):
    a=2*math.pi*t;k=.5+.5*math.cos(a);s=math.sin(a);sp=ld({},12+0*s,4,2,4+2*k);upper(sp,(-3-17*(1-k),150+4*k,34-3*(1-k)),(1,0,0),lhp=(3+17*(1-k),149+4*k,34-3*(1-k)),yaw=5*s,pitch=2,head=-4*s);sp['_g']=None;return T(sp)
Fu('e_clap',10,1,.52,.80,cp)
def br_(t):# baroud : fusil leve a bout de bras
    a=2*math.pi*t;s=math.sin(a);h=.5+.5*math.cos(2*a);sp=ld({},14,8,-6,5+4*(1-h));sp['root'][0]=2*s;upper(sp,(-20+3*s,176+9*h,14+3*s),(.94,.10,.12),lh=88,yaw=10*s,pitch=-5,head=-8*s,roll=4*s);return T(sp)
Fu('e_baroud',16,1,1.2,.90,br_)
# === v4.05 : pistolet a deux mains, culasse, pompe, boiterie, essuie-front
PG,PD=np.array([-3.,139,50]),np.array([.02,0,1.])
def pis(sp,off=(0,0,0),rec=0,yaw=-4,pitch=6,head=2,roll=0,g=None,d=None,lhp=None):
    G=(PG if g is None else np.asarray(g,float))-np.array([0,-2.2*rec,5.5*rec]);D_=nv(PD+np.array([0,.20*rec,0])) if d is None else nv(d);upper(sp,G,D_,lhp=(G+np.array([5,-3.5,-3])) if lhp is None else lhp,yaw=yaw,pitch=pitch,head=head,roll=roll,off=off);return sp
def pi0(t):b=math.sin(2*math.pi*t);return pis(legstand(b),(0,.7*b,0),roll=.8*b)
Up('U_pist',12,1,2.8,.62,pi0)
def pi1(t):s=math.sin(2*math.pi*(t-.1));return pis(legcyc(t,1.25,.6,9),(1.2*s,1.1*math.cos(4*math.pi*t),.6*s),yaw=-4+5*s,roll=1.6*s,head=2-4*s)
Up('U_pistW',16,1,1,.62,pi1)
def pi2(t):k=math.sin(math.pi*min(1,t*1.15))*(1-t)*1.5;return pis(legstand(),rec=k)
Up('U_pistF',6,0,.15,.62,pi2)
def pi3(t):# pistolet contre la poitrine, chargeur change
    k=sm(cl(t/.18))*sm(cl((1-t)/.16));g=PG*(1-k)+np.array([-8,126,30])*k;d=PD*(1-k)+np.array([.35,.55,.75])*k;lp=key(t,[(0,PG+np.array([5,-3.5,-3])),(.2,(-3,114,30)),(.36,(18,96,8)),(.5,(18,95,6)),(.68,(-4,114,29)),(.74,(-5,119,30)),(.86,(-4,130,30)),(1,PG+np.array([5,-3.5,-3]))])
    return pis(legstand(),yaw=-4-8*k,pitch=6+6*k,head=2+6*k,g=g,d=d,lhp=lp)
Up('U_pistR',18,0,1.7,.62,pi3)
def pi4(t):b=math.sin(2*math.pi*t);return pis(legstand(b),(0,.7*b,0),yaw=2,pitch=6,head=8*math.sin(2*math.pi*t+1),g=(-5,107,24),d=(.32,-.72,.6))
Up('U_pistL',12,1,3.4,.62,pi4)
def bo(t):# culasse : la main droite leve, tire, pousse
    k=sm(cl(t/.16))*sm(cl((1-t)/.18));h=AP+np.array([-3,6,9]);b_=AP+np.array([-8,9,-7]);rh=key(t,[(0,AP),(.18,h),(.28,h+np.array([-3,5,0])),(.46,b_),(.56,b_),(.74,h+np.array([-2,4,1])),(.84,h),(1,AP)]);sp=legstand();G=AP+np.array([0,-2*k,1*k]);D_=nv(AD+np.array([.06,.05,0])*k);upper(sp,G,D_,lhp=lh0(G,D_),yaw=-33-4*k,pitch=6+3*k,head=26-3*k,roll=3*k)
    ik(sp,'RightArm','RightForeArm','RightHand',rh,(-.9,-.7,-.4),LEN['RA'],LEN['RF']);return sp
Up('U_bolt',16,0,.85,.62,bo)
def pu_(t):# fusil a pompe : la main gauche recule puis avance
    k=math.sin(math.pi*cl(t/.95))**.8;sp=legstand();G=AP+np.array([0,2*k,-2*k]);D_=nv(AD+np.array([0,.07*k,0]));upper(sp,G,D_,lhp=lh0(G,D_,78-24*k),yaw=-33-3*k,pitch=6,head=26,roll=2*k);return sp
Up('U_pump',10,0,.42,.62,pu_)
def bot(t):# boiterie : appui court et affaisse a droite
    u=(t-.075*math.sin(2*math.pi*t))%1;sp=legcyc(u,1.0,.62,7,drop=7);sp['root']=sp['root']+np.array([-2.4*max(0,math.sin(2*math.pi*t)),-5*max(0,math.sin(2*math.pi*t)),0]);return sp
A['L_limp']=('L',20,1,1.15,.78,bot)
def es_(t):# s'essuyer le front
    k=sm(cl(t/.22))*sm(cl((1-t)/.22));sp=legstand();w=math.sin(math.pi*cl((t-.25)/.5));upper(sp,np.array(LG,float)+np.array([0,-4*k,-4*k]),LD,lhp=lh0(LG,LD,74)*(1-k)+np.array([12-20*w,160,20])*k,yaw=-12+8*k,pitch=5+3*k,head=10*(1-k)-6*w,roll=2*k);return sp
Up('U_front',16,0,2.0,.62,es_)
N2=['U_pist','U_pistW','U_pistF','U_pistR','U_pistL','U_bolt','U_pump','L_limp','U_front']
if __name__=='__main__':
    Mm=H/1.8;names=N2 if sys.argv[2:3]==['n2'] else sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2]!='all' else list(A);out=[];meta={}
    for n in names:
        la,nf,lo,du,h,f=A[n];hs=[];gs=[];hd=[]
        for k in range(nf):
            r=f(k/nf if lo else k/max(1,nf-1));g=r.get('_g');Tr=r.get('_T');P=build({a:b for a,b in r.items() if a[0]!='_'});vs,_=skin(P)
            if Tr:R_,pv,sh=Tr;fx=lambda p:(np.asarray(p)-pv)@R_.T+pv+sh
            else:R_=np.eye(3);fx=lambda p:np.asarray(p)
            vs=fx(vs);out.append(vs.astype(np.float32));q=lambda p:[round(p[2]/Mm*48,1),round(-p[0]/Mm*48,1)]
            hs.append(q(fx(jpos(P.cur[IDX['RightHand']])))+q(fx(jpos(P.cur[IDX['LeftHand']]))));hd.append(q(fx(jpos(P.cur[IDX['Head']])+np.array([0,8,3.]))))
            if g:gd=R_@g[1];gs.append(q(fx(g[0]))+[round(float(gd[2]),3),round(float(-gd[0]),3)])
            else:gs.append(None)
        meta[n]=dict(la=la,n=nf,loop=bool(lo),dur=du,half=h*48,hands=hs,g=gs if any(gs) else None,hd=hd)
    np.savez('/tmp/ges_%s.npz'%cid,v=np.stack(out),tri=np.asarray(tri_cp).reshape(-1,3),low=lower_tris(),uv=np.asarray(UV)[np.asarray(UVI).reshape(-1)],m=np.asarray(tri_m).reshape(-1),tex=np.asarray(TEX),k=Mm/100);json.dump(meta,open('/tmp/ges_%s.json'%cid,'w'));print(cid,len(out),'gestes')
