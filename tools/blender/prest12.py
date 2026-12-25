# v4.02 — Matmata : maisons troglodytes, ksar a ghorfas, marabout, gouffre, 4x4 des dunes, bateaux. python3 prest12.py all|noms spp
import sys,random,math
AR=sys.argv[1:];NM='mt';SEED=1
_s=open('prest8.py').read();_h=_s[_s.index("src=open('real9.py')"):_s.index("def tanit(")];exec(_h)
if AR[0]=='all':only=None
rr=random.Random(61);U_=rr.uniform
bc=mat('bc',0xece6d8,.92,bump=.5,bs=9,var=.32,vs=1.4,c2=0xb8ac96);bc2=mat('bc2',0xdcd2bc,.92,bump=.6,bs=8,var=.4,vs=1.2,c2=0xa49678);pvt=mat('pvt',0x9c9482,.9,bump=.8,bs=9,var=.45,vs=3,c2=0x6e6656);mbr=mat('mbr',0xe4dccb,.45,bump=.15,bs=10,var=.25,vs=2,c2=0xbcb098,coat=.2);noi=mat('nz_',0x2a2724,.6,bump=.2);tv=mat('tv',0x2c6a4a,.35,bump=.5,bs=20,var=.5,vs=6,c2=0x1c4430,coat=.5);bq=mat('bq',0xb07850,.95,bump=1.1,bs=18,var=.45,vs=5,c2=0x7c4e30);zb=mat('zb',0x24507c,.3,var=.3,vs=8,coat=.4);zj=mat('zj',0xc89438,.35,var=.3,vs=8,coat=.4);zv=mat('zv',0x2f7a56,.35,var=.3,vs=8,coat=.4);bw_=mat('bw_',0x2a5c8c,.6,bump=.4,bs=20,var=.4,vs=5,c2=0x1c3c5c);cuv=mat('cuv',0xc46a34,.25,.9,bump=.3,bs=30);lai=mat('lai',0xd8a83c,.22,.95);vr=mat('vr',0x7fa8b8,.08,.1,coat=1);boi_=mat('boi_',0x6e4626,.75,bump=.6,bs=16,var=.45,vs=5,c2=0x3e2614);rge=mat('rge',0xa8201e,.85,bump=.4,bs=30,var=.25,vs=6)
TI=[mat('tis%d'%i,c,.9,bump=.6,bs=26,var=.3,vs=6) for i,c in enumerate((0x9c2c24,0x24507c,0xc8963a,0x2f6a50,0xe4dcc8,0x6a3454,0xc4603a))]
def orange(x,y,z,s=1):
    cyl((x,y,z),(x,y,z+.9*s),.09*s,.07*s,boi_,n=10);[sph((x+U_(-.42,.42)*s,y+U_(-.42,.42)*s,z+(1.05+U_(-.15,.3))*s),(.34*s,.34*s,.28*s),alg,n=12) for _ in range(11)];[sph((x+U_(-.6,.6)*s,y+U_(-.6,.6)*s,z+(1.25+U_(-.05,.2))*s),(.055*s,)*3,ora,n=8) for _ in range(12)]
def mosa(x0,y0,x1,y1,z,st=.34):
    nx_,ny_=int((x1-x0)/st),int((y1-y0)/st)
    for i in range(nx_):
        for j in range(ny_):box((x0+(i+.5)*st,y0+(j+.5)*st,z),(st*.93,st*.93,.03),(zb,mbr,zj,mbr,zv,mbr)[(i*2+j*3+(i*j)%2)%6] if (i+j)%2 else mbr,bv=0)
def para(w,h,z,m,e=.32,H=.45,m2=None):
    for s in(-1,1):box((0,s*(h/2-e/2),z+H/2),(w,e,H),m,bv=.05);box((s*(w/2-e/2),0,z+H/2),(e,h-2*e,H),m,bv=.05);box((0,s*(h/2-e/2),z+H+.03),(w+.06,e+.08,.07),m2 or bc2,bv=.02);box((s*(w/2-e/2),0,z+H+.027),(e+.08,h-2*e+.02,.064),m2 or bc2,bv=.02)
def voute(x0,x1,y,r,z,m,h=.55,N=22):
    V=[];F=[]
    for x in(x0,x1):
        for i in range(N+1):a=math.pi*i/N;V.append((x,y-math.cos(a)*r,z+math.sin(a)*r*h))
    for i in range(N):F.append((i,i+1,N+2+i,N+1+i))
    F.append(tuple(range(N+1)));F.append(tuple(range(2*N+1,N,-1)));return mesh(V,F,m,None,True)
def dome(x,y,z,r,m,h=.8,rib=0,m2=None,tip=True):
    N=40;K=14;V=[];F=[]
    for k in range(K+1):
        a=math.pi/2*k/K
        for i in range(N):q=i/N*math.tau;w=1+(.035*math.cos(q*rib) if rib else 0);V.append((x+math.cos(q)*r*math.cos(a)*w,y+math.sin(q)*r*math.cos(a)*w,z+math.sin(a)*r*h))
    for k in range(K):
        for i in range(N):F.append((k*N+i,k*N+(i+1)%N,(k+1)*N+(i+1)%N,(k+1)*N+i))
    o=mesh(V,F,m,None,True)
    if m2:
        o.data.materials.append(m2)
        for p in o.data.polygons:
            if (p.index%N)//2%2:p.material_index=1
    if tip:[sph((x,y,z+r*h+.1+i*.2),(.09-.018*i,)*3,lai,n=12) for i in range(3)]
def linge(x0,x1,y,z):
    for x in(x0,x1):cyl((x,y,z),(x,y,z+1.0),.03,.03,boi_,n=6)
    x=x0+.2
    while x<x1-.4:w=U_(.3,.55);box((x+w/2,y+U_(-.05,.05),z+.72),(w,.03,.5),rr.choice(TI),None,(U_(-.5,-.2),0,0),0);x+=w+.12
def chem(x,y,z):box((x,y,z+.3),(.4,.4,.6),bc,bv=.03);box((x,y,z+.63),(.5,.5,.07),bc2,bv=.01);box((x,y,z+.67),(.22,.22,.04),noi,bv=0)
def jar(x,y,z,k=1):[cyl((x,y,z+a*k),(x,y,z+b*k),r*k,q*k,tc,n=22) for a,b,r,q in((0,.12,.12,.22),(.12,.38,.22,.27),(.38,.56,.27,.15),(.56,.66,.10,.10),(.66,.70,.14,.14))];cyl((x,y,z+.70*k),(x,y,z+.705*k),.10*k,.10*k,noi,n=16);[torus((x+s_*.17*k,y,z+.58*k),.07*k,.018*k,tc,rot=(math.pi/2,0,0),a=14,b=6) for s_ in(-1,1)]
def pots(x,y,z,n=3):[(cyl((x+i*.42,y,z),(x+i*.42,y,z+.3),.13,.17,tc,n=16),[sph((x+i*.42+U_(-.12,.12),y+U_(-.12,.12),z+.38+U_(0,.15)),(.11,.1,.09),alg,n=8) for _ in range(6)]) for i in range(n)]

och=mat('och',0xd0a368,.93,bump=.9,bs=7,var=.45,vs=1.6,c2=0x96703e);oc2=mat('oc2',0xb88c54,.93,bump=1,bs=9,var=.5,vs=2.2,c2=0x7c5a30);sab=mat('sab',0xe2c48c,1,bump=.7,bs=22,var=.35,vs=2.5,c2=0xb89658);tui=mat('tui',0xb4552e,.88,bump=.5,bs=20,var=.45,vs=4,c2=0x7c3420);brz=mat('brz',0x9a6a2c,.3,.9,bump=.25,bs=20);ngr=mat('ngr',0x1c1814,.9);rug=mat('rug',0xa01c1c,.85,bump=.4,bs=30,var=.3,vs=5)
_BL={}
def bloc(cx,cy,z0,z1,w,d,a,m,bv=.03):# blocs regroupes en un seul maillage par matiere, aretes chanfreinees a la main
    V,F=_BL.setdefault(m,([],[]));c,q=math.cos(a),math.sin(a);n=len(V);e=min(.05,w*.12,d*.12) if bv else 0
    for z,k in((z0,0),(z1-e,0),(z1,e)):
        for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1)):x,y=sx*(w/2-k),sy*(d/2-k);V.append((cx+x*c-y*q,cy+x*q+y*c,z))
    F.append((n+8,n+9,n+10,n+11))
    for l in(0,4):
        for i in range(4):F.append((n+l+i,n+l+(i+1)%4,n+l+4+(i+1)%4,n+l+4+i))
def flush():
    for m,(V,F) in _BL.items():mesh(V,F,m,None,False)
    _BL.clear()

import numpy as np
ter=mat('tmz',0xd6aa70,1,bump=1.1,bs=6,var=.5,vs=1.3,c2=0x9c6e40);te2=mat('tm2',0xbf9058,1,bump=1.2,bs=8,var=.5,vs=2,c2=0x7e5630);chx=mat('chx',0xf2ece0,.9,bump=.6,bs=9,var=.22,vs=2,c2=0xcabfaa);psm=mat('psm',0x8a6238,.95,bump=1.1,bs=20,var=.5,vs=5,c2=0x553818);osr=mat('osr',0xc9a35c,1,bump=1,bs=26,var=.4,vs=6)
_rn=np.random.default_rng(9);_pt=_rn.random((64,64))
def ns(x,y):
    i,j=int(math.floor(x)),int(math.floor(y));u,v=x-i,y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);f=lambda a,b:_pt[a%64][b%64];return (f(i,j)*(1-u)+f(i+1,j)*u)*(1-v)+(f(i,j+1)*(1-u)+f(i+1,j+1)*u)*v
def sst(a,b,x):t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)
def terrain(W,H,st,h,m,cut=None):
    nx_,ny_=int(W/st)+1,int(H/st)+1;V=[];ix={};F=[]
    for j in range(ny_):
        for i in range(nx_):
            x,y=-W/2+i*st,-H/2+j*st
            if cut and not cut(x,y):continue
            ix[i,j]=len(V);V.append((x,y,h(x,y)))
    for j in range(ny_-1):
        for i in range(nx_-1):
            q=[ix.get(k) for k in((i,j),(i+1,j),(i+1,j+1),(i,j+1))]
            if None not in q:F.append(tuple(q))
    return mesh(V,F,m,None,True)
def arche(x,y,a,w=.75,h=1.05,bl=True):# porte voutee blanchie, tournee vers l'interieur (a = direction de l'ouverture)
    c,s=math.cos(a),math.sin(a);P=lambda u,v,z:(x-s*u+c*v,y+c*u+s*v,z)
    N=12;V=[P(-w*.72,.0,.02),P(-w*.72,.12,.02)];V=[];F=[]
    for r,k in((w*.78,0),(w*.46,1)):
        for i in range(N+1):
            t=math.pi*i/N;V.append(P(math.cos(t)*r,.42-.30*(h*.55+math.sin(t)*r)/h,h*.55+math.sin(t)*r))
        V.append(P(-r,.42,0));V.append(P(r,.42,0))
    M=N+3
    for i in range(N):F.append((i,i+1,M+i+1,M+i))
    F.append((N,N+1,M+N+1,M+N));F.append((N+2,0,M,M+N+2));mesh(V,F,chx)
    mesh([V[M+i] for i in range(N+1)]+[V[M+N+1],V[M+N+2]],[tuple(range(N+3))],ngr)
def rocs(n,W,H,ok,m=te2):
    for _ in range(n):
        x,y=U_(-W/2,W/2),U_(-H/2,H/2);z=ok(x,y)
        if z is None:continue
        r=U_(.06,.24);sph((x,y,z+r*.2),(r*U_(.8,1.4),r*U_(.8,1.3),r*.8),m,n=8)
def mt(k):
    if k==0:# maison troglodyte : cour creusee dans la butte, portes blanchies, jarres, puits
        h=lambda x,y:(1.35+.35*ns(x*.6+3,y*.6)+.12*ns(x*2.4,y*2.4))*(sst(2.45,2.95,math.hypot(x/1.22,y))) *(1-.45*sst(3.4,4.6,max(abs(x)/1.22,abs(y))))
        terrain(10.0,8.0,.10,h,ter);[arche(math.cos(q)*2.55*1.22,math.sin(q)*2.55,q+math.pi) for q in(.0,.8,1.57,2.35,3.14,4.0,5.3)];[jar(U_(-2.2,2.2),U_(-1.7,1.5),0,U_(.6,.9)) for _ in range(6)];cyl((.3,-.2,0),(.3,-.2,.35),.5,.46,chx,n=22);cyl((.3,-.2,.33),(.3,-.2,.36),.36,.36,ngr,n=20);box((-1.4,.6,.03),(1.2,1.7,.05),TI[0],None,(0,0,.3),0);box((-1.4,.6,.05),(.7,1.2,.05),TI[2],None,(0,0,.3),0);cyl((2.1,-1.6,.2),(3.3,-2.5,1.75),.05,.05,boi_,n=6);cyl((2.4,-1.4,.2),(3.6,-2.3,1.75),.05,.05,boi_,n=6);[cyl((2.1+i*.2,-1.6-i*.15,.2+i*.26),(2.4+i*.2,-1.4-i*.15,.2+i*.26),.035,.035,boi_,n=5) for i in range(6)];rocs(60,9.4,7.4,lambda x,y:h(x,y) if math.hypot(x/1.22,y)>3.1 else None)
    elif k==1:# ghorfas : cellules voutees serrees
        box((0,0,.5),(9.9,7.9,1.0),ter,bv=.06)
        for r in range(2):
            for i in range(6):
                x=-4.1+i*1.64;y0=(-3.9,.25)[r];y1=(-.25,3.9)[r];V=[];N=16;F=[]
                for y in(y0,y1):
                    for t in range(N+1):a=math.pi*t/N;V.append((x-math.cos(a)*.79,y,1.0+math.sin(a)*(.78+.06*ns(i*3,r*5)) ))
                for t in range(N):F.append((t,t+1,N+2+t,N+1+t))
                F.append(tuple(range(N+1)));F.append(tuple(range(2*N+1,N,-1)));mesh(V,F,te2 if (i+r)%3==0 else ter,None,True)
        [cyl((U_(-4,4),s*3.6,1.35),(U_(-4,4)*.2+0,s*4.05,1.35),.04,.04,psm,n=6) for s in(-1,1) for _ in range(6)];[sph((U_(-4.5,4.5),U_(-.2,.2),1.1),(.16,.16,.12),te2,n=8) for _ in range(18)]
    elif k==2:# marabout blanc et cour
        box((0,0,.55),(9.9,7.9,1.1),chx,bv=.08);para(9.9,7.9,1.1,chx);dome(2.4,1.0,1.1,1.75,chx,.95);[sph((sx*4.55,sy*3.55,1.75),(.26,.26,.34),chx,n=14) for sx in(-1,1) for sy in(-1,1)];voute(-4.4,-.6,2.3,.95,1.1,chx,.7);voute(-4.4,-.6,.2,.95,1.1,chx,.7);[jar(-3.8+i*.75,-2.9,1.1,.7) for i in range(4)];box((.4,-2.4,1.13),(2.2,1.3,.05),TI[3],None,(0,0,.1),0);box((.4,-2.4,1.16),(1.5,.8,.04),TI[2],None,(0,0,.1),0);chem(4.0,-2.6,1.1)
    else:# maison berbere : pierres seches, toit de troncs de palmier et terre
        R=random.Random(4)
        for i in range(20):
            for s in(-1,1):bloc(-4.7+i*.495,s*3.7,0,R.uniform(1.1,1.35),.47,.5,R.uniform(-.06,.06),te2 if R.random()<.5 else ter,.05)
        for i in range(14):
            for s in(-1,1):bloc(s*4.7,-3.3+i*.507,0,R.uniform(1.1,1.35),.5,.48,R.uniform(-.06,.06),te2 if R.random()<.5 else ter,.05)
        flush();[cyl((-4.6+i*.42,-3.75+R.uniform(-.15,.1),1.05),(-4.6+i*.42+R.uniform(-.05,.05),3.75+R.uniform(-.1,.15),1.08),.13,.12,psm,n=10) for i in range(23)];h=lambda x,y:1.16+.10*ns(x*1.5,y*1.5)-.30*sst(.52,.75,ns(x*.55+7,y*.55+2));terrain(8.9,6.9,.12,h,ter);[jar(U_(-3.8,3.8),U_(-2.8,2.8),1.2,.6) for _ in range(3)];box((1.8,1.2,1.24),(2.0,1.4,.05),TI[5],None,(0,0,-.15),0);[box((-3.4+i*.36,-2.2,1.30),(.30,1.1,.10),(ora,rge,pim)[i%3] if 'pim' in globals() else ora,None,(0,0,0),.04) for i in range(6)]
    flush();rend('mt%d'%k,10.2,8.2,60)
for k in range(4):
    if want('mt%d'%k):mt(k)
CR=[(0,0,4.4),(-6.6,2.6,3.0),(6.6,2.4,3.0)]
def dedans(x,y):# distance signee a l'interieur des cours et tranchees (negatif = dedans)
    d=min(math.hypot(x-a,y-b)-r for a,b,r in CR)
    def seg(x0,y0,x1,y1,r):
        t=max(0,min(1,((x-x0)*(x1-x0)+(y-y0)*(y1-y0))/((x1-x0)**2+(y1-y0)**2)));return math.hypot(x-x0-(x1-x0)*t,y-y0-(y1-y0)*t)-r
    return min(d,seg(0,0,-6.6,2.6,1.25),seg(0,0,6.6,2.4,1.25),seg(0,0,0,-11,1.25),seg(-6.6,2.6,-13,4.2,1.2),seg(6.6,2.4,13,4.0,1.2))
if want('crat'):# grand habitat troglodyte : trois cours reliees par des tranchees
    def H(x,y):
        e=math.hypot(x/12.6,y/9.6)+.10*(ns(x*.35+4,y*.35)-.5)
        return .02+(2.5+.7*ns(x*.35,y*.35+8)+.22*ns(x*1.6,y*1.6))*(1-sst(.62,.985,e))*sst(-.12,.55,dedans(x,y))
    terrain(26.4,20.6,.13,H,ter,lambda x,y:math.hypot(x/12.6,y/9.6)+.10*(ns(x*.35+4,y*.35)-.5)<1.0 or dedans(x,y)<.1 and abs(x)<12.9 and abs(y)<9.9)
    for a,b,r in CR:
        n=9 if r>4 else 6
        for i in range(n):
            q=i/n*math.tau+.35;x,y=a+math.cos(q)*(r+.02),b+math.sin(q)*(r+.02)
            if dedans(a+math.cos(q)*(r+1.1),b+math.sin(q)*(r+1.1))<.35:continue
            arche(x,y,q+math.pi,.85,1.25)
    cyl((0,.2,0),(0,.2,.45),.75,.7,chx,n=26);cyl((0,.2,.43),(0,.2,.46),.55,.55,ngr,n=24);[cyl((s*.7,.2,.3),(s*.7,.2,1.5),.05,.05,psm,n=8) for s in(-1,1)];cyl((-.8,.2,1.5),(.8,.2,1.5),.05,.05,psm,n=8)
    for a,b,r in CR:[jar(a+math.cos(q)*r*.78,b+math.sin(q)*r*.78,0,U_(.8,1.2)) for q in[U_(0,6.28) for _ in range(5)] if dedans(a+math.cos(q)*(r+1.2),b+math.sin(q)*(r+1.2))>.4]
    box((-6.8,3.2,.05),(2.0,1.3,.05),TI[0],None,(0,0,.2),0);box((-6.8,3.2,.08),(1.3,.7,.04),TI[1],None,(0,0,.2),0);box((7.0,1.6,.05),(1.4,2.0,.05),TI[3],None,(0,0,.3),0)
    rocs(260,25,19,lambda x,y:H(x,y) if math.hypot(x/12.6,y/9.6)<.93 and dedans(x,y)>.6 else None);rend('crat',26.6,21.0,50,.26,1.5)
if want('ksr'):# ksar : deux rangees de ghorfas a etages autour d'une cour
    for s in(-1,1):
        for l in range(3):
            for i in range(9):
                if s<0 and i==4:continue
                x=-8.4+i*2.1+U_(-.05,.05);d=2.6-l*.55;y=s*(5.1+l*.20);z=l*1.35;w=1.02;V=[];N=14;F=[]
                if l==2 and rr.random()<.35:continue
                y0,y1=y-d/2,y+d/2
                for yy in(y0,y1):
                    V.append((x-w,yy,z));
                    for t in range(N+1):a=math.pi*t/N;V.append((x-math.cos(a)*w,yy,z+.55+math.sin(a)*w*.86))
                    V.append((x+w,yy,z))
                M=N+3
                for t in range(M-1):F.append((t,t+1,M+t+1,M+t))
                F.append(tuple(range(M)));F.append(tuple(range(2*M-1,M-1,-1)));mesh(V,F,te2 if (i+l)%3==0 else ter,None,False)
                yf=y0-.02 if s>0 else y1+.02;box((x,yf,z+.62),(.62,.06,.9),ngr,bv=0);cyl((x-.5,yf,z+1.18),(x-.5,yf-.45*s,z+1.18),.045,.04,psm,n=6)
                if l:[box((x-.7+t*.22,yf-s*(.12+t*.05),z-.10-t*.13),(.22,.42,.12),te2,bv=.02) for t in range(5)]
    for sx in(-1,1):
        for i in range(8):
            y=-3.6+i*1.02
            if abs(y)<1.3:continue
            bloc(sx*9.6,y,0,U_(1.6,2.2),1.0,.95,U_(-.05,.05),ter if i%2 else te2,.05)
    flush();[jar(U_(-7,7),U_(-2.6,2.6),0,U_(.7,1.1)) for _ in range(9)];rend('ksr',21.4,15.6,52,.30,1.6)
if want('puitm'):# puits a poulie
    cyl((0,0,0),(0,0,.55),1.0,.95,te2,n=24);cyl((0,0,.53),(0,0,.56),.72,.72,ngr,n=24);[cyl((s*.95,0,.3),(s*.75,0,2.0),.09,.07,psm,n=8) for s in(-1,1)];cyl((-.95,0,2.0),(.95,0,2.0),.08,.08,psm,n=8);cyl((-.12,0,1.95),(.12,0,1.95),.24,.24,boi_,n=18);cyl((0,-.2,.56),(0,-.2,1.95),.015,.015,osr,n=5);cyl((.9,-1.0,0),(.9,-1.0,.35),.22,.26,ino,n=18);rend('puitm',3.0,3.2,70,.5,1.0)
if want('tentm'):# tente berbere en poil de chevre rayee
    V=[];F=[];N=22;W2,D2=3.0,2.1
    for j in range(N+1):
        for i in range(N+1):
            u,v=i/N*2-1,j/N*2-1;z=1.9*(1-abs(v)**1.3)*(.72+.28*math.cos(u*math.pi*1.5)**2)*(1-.35*abs(u)**3);V.append((u*W2*(1-.06*math.cos(v*3)),v*D2*(1-.10*math.cos(u*4)),max(.05,z)))
    for j in range(N):
        for i in range(N):q=j*(N+1)+i;F.append((q,q+1,q+N+2,q+N+1))
    o=mesh(V,F,mat('tn0',0x3a2a20,1,bump=1,bs=40,var=.3,vs=6),None,True);[o.data.materials.append(m) for m in(rge,TI[2],mat('tn1',0x5a4230,1,bump=1,bs=40,var=.3,vs=6))]
    for p in o.data.polygons:k=(p.index//N);p.material_index=(1 if k in(3,18) else 2 if k in(5,16) else 3 if k%4==0 else 0)
    [cyl((sx*W2*1.0,sy*D2*.98,.1),(sx*W2*1.28,sy*D2*1.25,0),.02,.02,osr,n=5) for sx in(-1,1) for sy in(-1,1)];rend('tentm',8.0,5.8,60,.25,.6)
if want('metie'):# metier a tisser et margoum
    [cyl((s*1.2,0,0),(s*1.2,0,1.9),.07,.07,psm,n=8) for s in(-1,1)];[cyl((-1.3,0,z),(1.3,0,z),.07,.07,psm,n=8) for z in(.3,1.85)]
    for i in range(9):box((0,-.02,.42+i*.16),(2.1,.05,.15),TI[(i*2)%7],None,(0,0,0),0)
    for i in range(3):cyl((-.9+i*.8,-1.0,.14),(-.5+i*.8,-.75,.14),.14,.14,TI[i*2],n=14)
    box((0,-1.7,.03),(2.4,1.0,.05),TI[0],bv=0);[box((-.9+i*.45,-1.7,.06),(.26,.26,.03),TI[2],None,(0,0,.785),0) for i in range(5)];rend('metie',3.4,4.2,70,.6,.8)
if want('gouf'):# gouffre : effondrement du sol
    def H(x,y):
        r=math.hypot(x,y)*(1+.16*(ns(math.atan2(y,x)*1.6+9,3)-.5)+.10*(ns(x*1.2,y*1.2)-.5));return -2.6*(1-sst(1.75,2.35,r))+.22*sst(2.2,2.5,r)*(1-sst(2.5,3.5,r))+.05*ns(x*3,y*3)
    terrain(7.0,7.0,.07,H,ter,lambda x,y:math.hypot(x,y)*(1+.10*(ns(x*1.2,y*1.2)-.5))<3.45);[(lambda q,r:sph((math.cos(q)*r,math.sin(q)*r,H(math.cos(q)*r,math.sin(q)*r)+.05),(U_(.08,.3),U_(.08,.3),U_(.06,.2)),te2,n=8))(U_(0,6.28),abs(rr.gauss(1.9,.8))) for _ in range(70)]
    [cyl((math.cos(q)*2.6,math.sin(q)*2.6,.1),(math.cos(q+.3)*1.2,math.sin(q+.3)*1.2,-1.6),.06,.04,psm,n=6) for q in(.5,2.2,4.4)];rend('gouf',7.0,7.0,66,0,0)
if want('palmt'):cyl((-1.8,0,.2),(1.8,.15,.24),.24,.19,psm,n=18);[torus((-1.6+i*.24,.01+i*.01,.21),.225-i*.002,.03,boi_,rot=(0,math.pi/2,0),a=16,b=6) for i in range(14)];rend('palmt',4.2,1.4,66,.25,0)
if want('x_quat'):# 4x4 des dunes
    c1=mat('q4c',0xd8b070,.35,coat=.6,var=.12,vs=3,c2=0xb08648);[roue(s,y,r=.52,w=.40,x=.70) for s in(-1,1) for y in(-1.35,1.35)];box((0,0,.72),(1.75,4.3,.42),c1,bv=.16);box((0,1.45,.98),(1.60,1.25,.18),c1,bv=.10);box((0,-.35,1.25),(1.62,2.4,.62),c1,bv=.14);box((0,.72,1.24),(1.42,.42,.48),vr,None,(-.55,0,0),.04);[box((s*.83,-.35,1.32),(.04,1.9,.34),vr,bv=.01) for s in(-1,1)];box((0,-1.58,1.28),(1.3,.06,.36),vr,bv=.01);[box((s*.70,-.4,1.62),(.05,2.1,.05),noi,bv=.01) for s in(-1,1)];[box((0,-1.35+i*.32,1.62),(1.45,.05,.05),noi,bv=.01) for i in range(7)];box((-.3,-.95,1.75),(.6,.7,.22),TI[0],bv=.07);cyl((.15,.1,1.76),(.62,.1,1.76),.14,.14,TI[2],n=14);[box((.42,-.65-i*.36,1.76),(.32,.28,.24),mat('jc',0x4a5a34,.6),bv=.04) for i in range(2)];[cyl((s*.55,2.16,.80),(s*.55,2.22,.80),.15,.15,hl,n=18) for s in(-1,1)];[sph((-.45+i*.3,.75,1.66),(.09,.08,.08),hl,n=12) for i in range(4)];box((0,2.25,.55),(1.8,.16,.24),noi,bv=.05);cyl((0,-2.3,.95),(0,-2.12,.95),.46,.46,k_,n=28);cyl((0,-2.33,.95),(0,-2.30,.95),.24,.24,ino,n=18);rv('x_quat',5.0,2.5)
if want('x_sabl'):# moto des sables
    c1=mat('sbc',0xe8dcc0,.35,coat=.6);[torus((0,y,.38),.32,.11,k_,rot=(0,math.pi/2,0),a=34,b=10) for y in(-.88,.90)];[cyl((-.06,y,.38),(.06,y,.38),.21,.21,ino,n=20) for y in(-.88,.90)];sph((0,.16,.90),(.22,.42,.19),c1,n=24);box((0,.16,1.05),(.10,.6,.05),TI[0],bv=.02);box((0,-.45,.92),(.28,.8,.10),noi,bv=.05);box((0,.95,.86),(.18,.6,.05),c1,bv=.03);cyl((-.44,.55,1.15),(.44,.55,1.15),.03,.03,ino,n=10);sph((0,.80,1.02),(.12,.09,.11),hl,n=16);[box((s*.32,-.70,.72),(.24,.62,.42),TI[0 if s>0 else 2],bv=.09) for s in(-1,1)];[box((s*.445,-.70+i*.2-.2,.76),(.02,.10,.3),TI[4],bv=0) for s in(-1,1) for i in range(3)];cyl((-.24,-.98,1.05),(.24,-.98,1.05),.13,.13,TI[5],n=14);rv('x_sabl',2.7,1.25)
def coque(L,W,h,m,z=.0,pr=1.9,fl=.0,int_=None,ep=.10):# coque de bateau : proue pointue, fond, pont creux
    V=[];F=[];N=26;K=7
    def lar(t):return W/2*(1-max(0,(t-.45)/.55)**pr)*(1-.18*max(0,(.18-t)/.18))
    for i in range(N+1):
        t=i/N;y=-L/2+L*t;b=max(.015,lar(t));zz=z+h+.28*h*max(0,(t-.5)/.5)**2
        for k in range(K):a=-1+2*k/(K-1);V.append((b*a,y,z+(zz-z)*abs(a)**1.6))
    for i in range(N):
        for k in range(K-1):q=i*K+k;F.append((q,q+1,q+K+1,q+K))
    F.append(tuple(range(K)));mesh(V,F,m,None,True)
    for s in(-1,1):
        for i in range(N):
            t0,t1=i/N,(i+1)/N;f=lambda t:(s*max(.015,lar(t)),-L/2+L*t,z+h+.28*h*max(0,(t-.5)/.5)**2);cyl(f(t0),f(t1),ep/2,ep/2,int_ or m,n=8)
    return lar
if want('xb_fel'):# flouka tunisienne a moteur : coque bleue et blanche, oeil peint, filets
    fb=mat('flb',0x1f64a8,.45,coat=.4,bump=.3,bs=14,var=.2,vs=4);fw=mat('flw',0xf0ece2,.5,coat=.3);fo=mat('flo',0xb07a42,.8,bump=.5,bs=18,var=.4,vs=4,c2=0x7a5028);coque(5.2,1.9,.72,fb,0,1.8,int_=fw,ep=.13)
    for i in range(11):box((-.72+i*.145,-.35,.24),(.13,4.0,.04),fo,bv=.005)
    [box((0,y,.55),(1.72,.30,.06),fo,bv=.02) for y in(-1.5,-.35,.85)];box((0,1.85,.72),(.95,.95,.05),fw,bv=.03);[sph((s*.52,1.72,.66),(.05,.16,.12),mbr,n=12) for s in(-1,1)];[sph((s*.565,1.74,.67),(.03,.07,.07),ngr,n=10) for s in(-1,1)];box((0,-2.62,.72),(.42,.40,.62),noi,bv=.10);box((0,-2.62,1.05),(.36,.34,.10),rge,bv=.04);cyl((0,-2.4,1.0),(.25,-1.75,.95),.035,.035,noi,n=8);[sph((U_(-.5,.5),U_(.05,.65),.36),(U_(.12,.2),U_(.12,.2),.08),mat('nt%d'%i,c,1,bump=1.2,bs=60),n=10) for i,c in enumerate((0x2f7a6a,0x3a8a74,0x2f7a6a,0xd07a2a,0x2a6a5c,0x3a8a74))];torus((.45,-1.0,.62),.22,.06,rge,a=22,b=8);cyl((-.45,1.2,.6),(-.45,1.2,.95),.12,.12,brz,n=12);rv('xb_fel',5.9,2.3)
if want('xb_zod'):# semi-rigide des garde-cotes
    zg=mat('zdg',0x4a5258,.55,bump=.2,bs=20,coat=.2);zo=mat('zdo',0xd85a1c,.55,coat=.2);L=5.0
    for s in(-1,1):
        P=[(s*.86,-2.3,.45),(s*.88,.6,.47),(s*.72,1.6,.55),(s*.36,2.25,.64),(0,2.5,.68)]
        for a,b in zip(P,P[1:]):cyl(a,b,.27,.27,zg,n=20);sph(b,(.27,.27,.27),zg,n=16)
        sph(P[0],(.27,.30,.27),zg,n=16);[cyl((s*.87,y,.465),(s*.87,y+.22,.465),.278,.278,zo,n=20) for y in(-1.7,-.4,.35)]
    box((0,-.2,.30),(1.35,4.2,.10),mat('zdf',0x8a9298,.8,bump=.4,bs=30),bv=.02);box((0,.35,.75),(.62,.55,.75),mbr,bv=.08);box((0,.62,1.15),(.62,.06,.30),vr,None,(-.4,0,0),.02);torus((0,.05,1.05),.17,.025,noi,rot=(1.1,0,0),a=20,b=6);box((0,-.75,.62),(.7,.5,.5),noi,bv=.08);[box((s*.24,-2.5,.75),(.34,.42,.7),noi,bv=.10) for s in(-1,1)];[box((s*.24,-2.5,1.12),(.28,.34,.08),ino,bv=.03) for s in(-1,1)];[cyl((s*.62,-1.5,.4),(s*.62,-1.5,1.55),.03,.03,ino,n=8) for s in(-1,1)];cyl((-.62,-1.5,1.55),(.62,-1.5,1.55),.03,.03,ino,n=8);cyl((0,1.45,.4),(0,1.45,.95),.06,.05,noi,n=10);cyl((0,1.35,1.0),(0,2.25,1.05),.045,.035,noi,n=10);box((0,1.35,1.0),(.16,.45,.16),noi,bv=.02);rv('xb_zod',5.9,2.5)
if want('xb_jet'):
    j1=mat('jtc',0xe0b020,.25,coat=.8);coque(2.9,1.05,.42,j1,0,1.6,int_=noi,ep=.10);box((0,-.35,.52),(.72,1.9,.10),noi,bv=.05);box((0,-.55,.72),(.36,1.35,.30),noi,bv=.12);sph((0,.55,.72),(.36,.70,.28),j1,n=26);sph((0,.75,.80),(.22,.42,.24),mbr,n=20);cyl((-.42,.25,1.05),(.42,.25,1.05),.035,.035,noi,n=10);box((0,.42,1.04),(.34,.10,.18),vr,None,(-.5,0,0),.02);cyl((0,-1.5,.25),(0,-1.35,.25),.13,.13,ino,n=16);rv('xb_jet',3.2,1.5)
print('OK12')
