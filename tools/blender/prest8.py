# v3.97 — Kerkouane engloutie : maisons puniques, baignoires roses, steles, signe de Tanit, epaves, digue. python3 prest8.py all|noms spp
import sys,random,math
AR=sys.argv[1:];NM='kk';SEED=1
src=open('real9.py').read();i=src.index('_m=lib.mat');j=src.index('CL="""');import bpy,lib;exec(src[i:j].replace("k=.55","k=.9").replace("(.16,.12,.085,1)","(.20,.17,.15,1)"))
sys.argv=['prest6.py','rien' if AR[0]=='all' else AR[0],AR[1] if len(AR)>1 else '30']
_s=open('prest6.py').read();_a=_s[:_s.index("for k in range(3):\n    if want('ge%d'%k):bandr(k)")];exec(_a);exec('\n'.join(l for l in open('prest5.py').read().split('\n') if l.startswith('def roue')))
if AR[0]=='all':only=None
k_=mat('k_9',0x17181a,.7,bump=.4,bs=40);ino=mat('ino',0xc4c8cc,.2,.95);hl=mat('hl9',0xfff2c8,.2,emit=0xffe8a0,es=5);rr=random.Random(8);light(4.2,(.94,.97,1),1.05)
pi_=mat('pi_',0xb49a72,.95,bump=1.2,bs=7,var=.5,vs=2,c2=0x7a6648);pi2=mat('pi2',0x9a8a72,.95,bump=1.2,bs=9,var=.45,vs=3,c2=0x665a48);en=mat('en',0xd8c8a8,.8,bump=.4,bs=9,var=.35,vs=2,c2=0xa89470);si=mat('si',0xb4685a,.55,bump=.3,bs=30,var=.4,vs=9,c2=0x8c4a40);ros=mat('ros',0xd88a7c,.35,bump=.2,bs=16,var=.3,vs=4,c2=0xb86a5e,coat=.5);bl9=mat('bl9',0xf0e8da,.6);wo=mat('wo',0x5c4630,.85,bump=.8,bs=14,var=.5,vs=4);alg=mat('alg',0x3c5a34,.85,bump=1,bs=20,var=.5,vs=5);tc=mat('tc',0xb06038,.75,bump=.4,bs=16,var=.4,vs=4,c2=0x7c4024);eau=mat('eau',0x2a5a5c,.04,.0,coat=1,bump=.5,bs=5);brz_=mat('brz_',0x5a7a60,.5,.7,bump=.4,bs=12,var=.5,vs=4,c2=0x8a6a34);cot=mat('cot',0x24282c,.7);lng=mat('lng',0x3a5a78,.55,bump=.3,bs=18,var=.4,vs=4,c2=0x24384c);org=mat('org',0xd8601c,.4,coat=.6);gris=mat('gris',0x8a9298,.5);feu=mat('feu_',0xff9a30,.5,emit=0xff8a20,es=9)
def tanit(x,y,z,s,m,rz=0,par=None):
    g=empty('tn',(x,y,z),rz,par);mesh([(-.5*s,-.7*s,0),(.5*s,-.7*s,0),(0,.35*s,0),(-.5*s,-.7*s,.06),(.5*s,-.7*s,.06),(0,.35*s,.06)],[(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)],m,g);box((0,.40*s,.03),(1.1*s,.13*s,.07),m,g,bv=.01);[box((q*.52*s,.52*s,.03),(.10*s,.26*s,.07),m,g,bv=.01) for q in(-1,1)];cyl((0,.68*s,0),(0,.68*s,.07),.21*s,.21*s,m,g,n=26)
def wall(x0,y0,x1,y1,h=.7,w=.42):
    L_=math.hypot(x1-x0,y1-y0);n=max(1,int(L_/.62));a=math.atan2(y1-y0,x1-x0)
    for i in range(n):
        t=(i+.5)/n;q=h*(1 if rr.random()<.75 else rr.uniform(.45,.85));box((x0+(x1-x0)*t,y0+(y1-y0)*t,q/2),(L_/n*.97,w*rr.uniform(.92,1.06),q),rr.choice((pi_,pi_,pi2)),None,(0,0,a+rr.uniform(-.03,.03)),.05)
def jar(x,y,z=0,s=1,tilt=(0,0),m=tc):
    g=empty('jr',(x,y,z));g.rotation_euler=(tilt[0],tilt[1],rr.random()*6);cyl((0,0,.0),(0,0,.25*s),.05*s,.2*s,m,g,n=20);cyl((0,0,.25*s),(0,0,.7*s),.2*s,.23*s,m,g,n=20);cyl((0,0,.7*s),(0,0,.86*s),.23*s,.09*s,m,g,n=20);cyl((0,0,.86*s),(0,0,1.0*s),.09*s,.11*s,m,g,n=20);cyl((0,0,.99*s),(0,0,1.005*s),.08*s,.08*s,cot,g,n=16);[torus((q*.17*s,0,.82*s),.08*s,.02*s,m,g,(math.pi/2,0,0),14,6) for q in(-1,1)]
def bath(x,y,z,s,rz=0):
    g=empty('ba',(x,y,z),rz)
    N=40;V=[];F=[];P=[(.95,.0),(1.0,.42),(.92,.50),(.78,.48),(.70,.18),(.0,.12)]
    for r_,h_ in P:
        for q in range(N):a=q/N*math.tau;k_=1.0 if math.cos(a)>0 else 1.0;ex=1.15+.35*(math.cos(a)<0);V.append((math.cos(a)*r_*ex*s,math.sin(a)*r_*.62*s,h_*s+(.10*s if math.cos(a)<-.3 and h_>.4 else 0)))
    for q in range(len(P)-1):
        for i in range(N):F.append((q*N+i,q*N+(i+1)%N,(q+1)*N+(i+1)%N,(q+1)*N+i))
    mesh(V,F,ros,g,True);box((.55*s,0,.24*s),(.32*s,.55*s,.2*s),ros,g,bv=.05)
def kk(k):
    box((0,0,-.25),(9.9,7.9,.5),en,bv=.05)
    if k==0:# cour, sol rouge a tessons blancs, signe de Tanit
        box((0,0,.01),(9.2,7.2,.04),si,bv=0);[box((rr.uniform(-4.4,4.4),rr.uniform(-3.4,3.4),.035),(.09,.05,.01),bl9,None,(0,0,rr.random()*3),0) for _ in range(420)];tanit(1.9,-1.5,.03,1.5,bl9)
        for a in((-4.75,-3.75,4.75,-3.75),(-4.75,3.75,4.75,3.75),(-4.75,-3.7,-4.75,3.7),(4.75,-3.7,4.75,3.7),(-1.2,-3.6,-1.2,-.2),(-4.6,.3,1.2,.3),(1.2,.3,1.2,2.4)):wall(*a)
        bath(-3.0,-2.0,.02,1.15,.2);bath(3.2,2.4,.02,.9,1.6);[jar(-4.2+i*.5,3.2,0,1) for i in range(5)];cyl((-2.6,1.9,0),(-2.6,1.9,.34),.7,.7,pi2,n=26);cyl((-2.6,1.9,.34),(-2.6,1.9,.36),.52,.52,eau,n=26)
    elif k==1:# toit de terrasse en terre, poutres, claies, plantes
        box((0,0,.45),(9.5,7.5,.9),en,bv=.12);[cyl((-4.9,-3.3+i*.95,.62),(4.95,-3.3+i*.95,.62),.10,.10,wo,n=10) for i in range(8)];box((-1.4,.2,.95),(6.2,6.4,.10),pi_,bv=.05);box((3.3,1.6,1.05),(2.6,3.2,.3),en,bv=.06);[box((3.3,.3+i*.26,1.24),(2.4,.12,.05),wo,None,(0,0,rr.uniform(-.04,.04)),.01) for i in range(11)]
        for x,y in((-3.6,2.2),(-3.0,2.5),(-3.4,1.6)):jar(x,y,1.0,1)
        bath(-.6,-1.6,1.0,.8,.6);[cyl((2.4+i*.6,-2.6,.9),(2.4+i*.6,-2.6,1.4),.22,.28,tc,n=18) for i in range(3)];[sph((2.4+i*.6+rr.uniform(-.2,.2),-2.6+rr.uniform(-.2,.2),1.5+rr.random()*.2),(.16,.15,.12),alg,n=8) for i in range(3) for _ in range(7)]
    else:# maison effondree envahie par l'eau
        box((0,0,-.02),(9.4,7.4,.05),eau,bv=0);[box((rr.uniform(-4.2,4.2),rr.uniform(-3.2,3.2),.06),(rr.uniform(.4,1.2),rr.uniform(.3,.8),.12),en,None,(rr.uniform(-.15,.15),rr.uniform(-.15,.15),rr.random()*3),.04) for _ in range(26)]
        for a in((-4.75,-3.75,1.5,-3.75),(-4.75,3.75,4.75,3.75),(-4.75,-3.7,-4.75,3.7),(4.75,-.5,4.75,3.7),(-.5,-3.6,-.5,1.0),(.0,1.2,4.6,1.2)):wall(*a,h=.8)
        [cyl((rr.uniform(-4,4),rr.uniform(-3,3),.1),(rr.uniform(-4,4),rr.uniform(-3,3),.4),.09,.09,wo,n=8) for _ in range(6)];bath(-2.8,1.8,.05,1,.9);[jar(rr.uniform(-4,4),rr.uniform(-3,3),.15,.9,(1.5,0)) for _ in range(7)];[sph((rr.uniform(-4.5,4.5),rr.uniform(-3.5,3.5),.05),(rr.uniform(.2,.5),.25,.08),alg,n=8) for _ in range(24)]
    rend('kk%d'%k,10.2,8.2,60)
for k in range(3):
    if want('kk%d'%k):kk(k)
if want('baign'):# petit bain public
    cyl((0,0,-.05),(0,0,.05),2.4,2.4,si,n=50);[box((math.cos(q)*2.3,math.sin(q)*2.3,.2),(.5,.3,.45),pi_,None,(0,0,q+1.57),.05) for q in[i*.26 for i in range(24)] if not 4.2<q<5.2];bath(-.7,.5,.05,.95,.3);bath(.8,-.5,.05,.95,2.4);jar(1.3,1.3,.0,1);jar(-1.4,-1.2,0,1,(1.5,0));rend('baign',5.6,5.6,60,.3,.2)
def stl(x,y,h,rz=0,lean=0):
    g=empty('s',(x,y,0),rz);g.rotation_euler=(lean,0,rz);box((0,0,h/2),(.8,.3,h),en,g,bv=.03);mesh([(-.4,-.15,h),(.4,-.15,h),(0,-.15,h+.45),(-.4,.15,h),(.4,.15,h),(0,.15,h+.45)],[(0,1,2),(4,3,5),(0,2,5,3),(1,4,5,2)],en,g);t=empty('t',(0,-.16,h*.62),0,g);t.rotation_euler=(math.pi/2,0,0);tanit(0,0,0,.55,mat('gra',0x5a4a36,.9),0,t)
if want('stele'):[stl(x,y,h,r,l) for x,y,h,r,l in((-1.1,.4,1.5,.1,0),(0,-.2,1.9,-.06,0),(1.15,.3,1.3,.2,-.25),(.5,1.0,1.1,0,0),(-.6,1.1,1.2,-.2,.1))];rend('stele',4.4,4.6,66,.75,.9)
if want('amphk'):[jar(rr.uniform(-1.5,1.5),rr.uniform(-.9,.9),.15 if i<10 else .45,1.15,(1.45+rr.uniform(-.2,.2),0)) for i in range(16)];[jar(-1.6+i*.55,1.2,0,1.2) for i in range(6)];box((.9,-1.1,.2),(1.4,.6,.35),wo,None,(0,0,.2),.03);rend('amphk',4.8,4.2,66,.6,.5)
if want('tanit'):# monument : signe de Tanit en bronze, bassins de feu
    cyl((0,0,0),(0,0,.4),3.0,3.0,pi2,n=60);cyl((0,0,.4),(0,0,.8),2.3,2.3,en,n=60);cyl((0,0,.8),(0,0,1.0),1.7,1.7,pi_,n=50)
    g=empty('m',(0,0,1.0));g.rotation_euler=(1.05,0,0);tanit(0,1.3,0,2.4,brz_,0,g)
    for q in range(6):a=q/6*math.tau+.5;x,y=math.cos(a)*2.65,math.sin(a)*2.65;cyl((x,y,.4),(x,y,.95),.12,.26,brz_,n=18);sph((x,y,1.02),(.2,.2,.24),feu,n=12)
    rend('tanit',7.2,8.4,56,.55,1.4)
def boat(m1,m2,L=5.2,b=.95):
    st_=[(-L/2,.06,.55,.95),(-L/2+.5,b*.55,.2,.9),(-L*.2,b*.95,.05,.72),(L*.15,b,.04,.70),(L*.4,b*.86,.1,.78),(L/2,b*.62,.25,.86)];V=[];F=[];N=12
    for y,w_,z0,z1 in st_:
        for i in range(N+1):a=math.pi*i/N;V.append((-math.cos(a)*w_,y,z1-math.sin(a)*(z1-z0)))
    for q in range(len(st_)-1):
        for i in range(N):F.append((q*(N+1)+i,q*(N+1)+i+1,(q+1)*(N+1)+i+1,(q+1)*(N+1)+i))
    g=empty('b');o=mesh(V,F,m1,g,True);md=o.modifiers.new('s','SOLIDIFY');md.thickness=.09
    for s in(-1,1):
        for q in range(len(st_)-1):y,w_,_,z=st_[q];y2,w2,_,z2=st_[q+1];cyl((s*w_,y,z+.02),(s*w2,y2,z2+.02),.05,.05,m2,g,8)
    [box((0,y,.62),(1.6*b,.24,.05),wo,g,bv=.01) for y in(-1.0,.3,1.5)];return g
if want('barq'):g=boat(lng,bl9);g.rotation_euler=(0,.35,1.2);box((.6,-1.4,.1),(.5,.5,.3),wo,bv=.03);rend('barq',6.6,4.6,62,.35,.3)
if want('barq1'):g=boat(mat('rgb',0x9a3a2c,.55,bump=.3,bs=18,var=.4,vs=4,c2=0x5c2018),bl9);g.rotation_euler=(0,2.8,-1.25);g.location=(0,0,.95);rend('barq1',6.6,4.6,62,.35,.3)
if want('filet'):# filets, flotteurs, casiers
    nt_=mat('nt_',0x4a6a6a,.95,bump=1.6,bs=26,var=.5,vs=8);[sph((rr.uniform(-1,1),rr.uniform(-.7,.7),.15),(rr.uniform(.5,.9),rr.uniform(.4,.7),.3),nt_,n=26) for _ in range(6)];[sph((rr.uniform(-1.6,1.6),rr.uniform(-1.1,1.1),.35),(.16,.16,.16),org if i%3 else bl9,n=14) for i in range(14)];[box((1.6,-.5+i*.8,.3),(.8,.7,.55),wo,None,(0,0,rr.uniform(-.2,.2)),.03) for i in range(2)];rend('filet',5.0,3.8,64,.45,.3)
if want('digue'):# brise-lames
    for i in range(34):x,y=rr.uniform(-4.4,4.4),rr.uniform(-1.3,1.3);s=rr.uniform(.45,.95);box((x,y,s*.35+.25*(abs(y)<.6)),(s*1.5,s*1.1,s),rr.choice((pi2,pi2,gris)),None,(rr.uniform(-.4,.4),rr.uniform(-.4,.4),rr.random()*3),.12)
    [sph((rr.uniform(-4.6,4.6),rr.choice((-1,1))*rr.uniform(1.1,1.7),.1),(.35,.22,.1),alg,n=10) for _ in range(20)];rend('digue',10.6,4.8,56,.45,.4)
if want('vague'):# crete de deferlante, raccordable : creux a gauche, dos a droite
    ea=mat('ea',0x1c4a50,.05,.0,coat=1,bump=.6,bs=3);nt=ea.node_tree;ec=mat('ec',0xf4faf8,.8,bump=1.2,bs=9)
    NX,NY=150,120;V=[];F=[];LX,LY=5.0,8.4
    f_=lambda x,y,s:math.sin(x*1.9+s)*math.sin(y*2.3+s*2)+.5*math.sin(x*4.3+s*3+y)*math.sin(y*5.1-s)+.25*math.sin(x*9+y*7+s)
    for j in range(NY+1):
        y=-LY/2+LY*j/NY
        for i in range(NX+1):
            u=i/NX;x=-LX/2+LX*u;p=.18*f_(0,y,1.3);c_=u-.34-p*.12;h=1.5*math.exp(-(c_/.10)**2 if c_<0 else -(c_/.36)**2);V.append((x-.55*max(0,h-.6),y,h+.05*f_(x*1.4,y*1.4,.7)*(.4+h)))
    for j in range(NY):
        for i in range(NX):k0=j*(NX+1)+i;F.append((k0,k0+1,k0+NX+2,k0+NX+1))
    o=mesh(V,F,ea,None,True)
    for q in range(1500):
        y=rr.uniform(-LY/2,LY/2);p=.18*f_(0,y,1.3);u=.34+p*.12+rr.gauss(-.045,.035)+(rr.random()**2*.42 if rr.random()<.45 else 0);x=-LX/2+LX*u;c_=u-.34-p*.12;h=1.5*math.exp(-(c_/.10)**2 if c_<0 else -(c_/.36)**2);r_=rr.uniform(.03,.15)*(1 if c_<.05 else .55);sph((x-.55*max(0,h-.6),y,h+r_*.3),(r_,r_*rr.uniform(.8,1.8),r_*.6),ec,n=8)
    rend('vague',5.0,8.0,56,0,0)
if want('x_jetk'):# moto des mers a roues
    cy=mat('cy',0x1f6a72,.2,coat=1);[torus((0,y,.42),.36,.13,k_,rot=(0,math.pi/2,0),a=34,b=10) for y in(-1.1,1.1)];sph((0,-.1,.75),(.42,1.55,.32),cy,n=40);sph((0,-1.0,.85),(.32,.7,.2),org,n=30);box((0,.55,1.02),(.4,1.1,.16),cot,bv=.07);cyl((-.45,-.5,1.25),(.45,-.5,1.25),.035,.035,cot,n=10);box((0,-.62,1.12),(.36,.3,.2),org,None,(.4,0,0),.04);[cyl((s*.28,.2,.45),(s*.28,1.6,.5),.09,.11,gris,n=16) for s in(-1,1)];[box((s*.42,.3,.62),(.12,1.5,.08),bl9,bv=.03) for s in(-1,1)];sph((0,-1.62,.78),(.13,.08,.09),hl,n=14);rv('x_jetk',3.6,1.5)
if want('x_zodk'):# semi-rigide amphibie
    [roue(s,y) for s in(-1,1) for y in(-1.25,1.3)]
    for s in(-1,1):cyl((s*.86,-1.3,.95),(s*.86,2.0,.95),.27,.27,org,n=30);sph((s*.86,2.0,.95),(.27,.3,.27),org,n=24);cyl((s*.86,-1.3,.95),(s*.12,-2.35,1.02),.27,.2,org,n=30);[torus((s*.86,y,.95),.275,.022,bl9,rot=(math.pi/2,0,0),a=30,b=6) for y in(-.9,.2,1.3)]
    sph((0,-2.36,1.02),(.24,.2,.2),org,n=20);box((0,.2,.75),(1.35,3.6,.16),gris,bv=.04);box((0,-.2,1.15),(.7,.5,.6),bl9,bv=.08);box((0,-.42,1.5),(.7,.05,.35),mat('gvk',0x142830,.05,.3,coat=1),None,(-.4,0,0),.01);torus((0,.12,1.38),.17,.025,cot,rot=(.9,0,0),a=24,b=8);[box((s*.3,.85,1.0),(.45,.45,.18),cot,bv=.05) for s in(-1,1)];box((0,2.15,1.1),(.55,.5,.75),cot,bv=.12);box((0,2.15,1.5),(.45,.36,.1),org,bv=.04)
    for s in(-1,1):cyl((s*.55,1.55,.8),(s*.5,1.65,2.0),.03,.03,gris,n=10)
    cyl((-.5,1.65,2.0),(.5,1.65,2.0),.03,.03,gris,n=10);[cyl((x,1.62,2.05),(x,1.52,2.05),.08,.08,hl,n=14) for x in(-.3,0,.3)];rv('x_zodk',5.4,2.6)
print('OK8K')
