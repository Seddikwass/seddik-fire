# v4.03 — Ain Draham : chalets a tuiles rouges, falaise et cascade, mirador, liege, 4x4 forestier. python3 prest13.py all|noms spp
import sys,random,math
AR=sys.argv[1:];NM='kr';SEED=1
_s=open('prest8.py').read();_h=_s[_s.index("src=open('real9.py')"):_s.index("def tanit(")];exec(_h)
if AR[0]=='all':only=None
rr=random.Random(83);U_=rr.uniform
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

tr_=mat('trg',0xa63a22,.85,bump=.6,bs=20,var=.45,vs=4,c2=0x6e2414);nei=mat('nei',0xf2f5f8,.7,bump=.5,bs=7,var=.12,vs=2,c2=0xd4dee8);sap=mat('sap',0x7a5230,.85,bump=.7,bs=18,var=.45,vs=4,c2=0x4a2e18);roc=mat('roc',0x7c7a70,.95,bump=1.3,bs=4,var=.5,vs=1.2,c2=0x4c4a42);mou=mat('mou',0x4e6a2a,1,bump=1.4,bs=30,var=.5,vs=3,c2=0x2e4418);lie=mat('lie',0xa87850,1,bump=1.6,bs=14,var=.5,vs=4,c2=0x6c4426);lnu=mat('lnu',0x8a3a20,.8,bump=.5,bs=14,var=.3,vs=4,c2=0x5e2412);her=mat('her',0x5c7434,1,bump=1.2,bs=24,var=.5,vs=2.5,c2=0x38501e)
def toitr(cx,cy,w,h,z,H,neige=.0,dormers=0,ch=True):# toit a quatre pentes couvert de tuiles une a une
    f=min(w,h)/2;R=random.Random(int(cx*7+cy*3+w*11));st=.26
    def pente(L,D,ang,ox,oy,trap):
        n=int(D/st);sl=math.atan2(H,D)
        for j in range(n):
            d=(j+.5)*st;half=L/2-(d/D)*trap;m_=int(2*half/.24)
            for i in range(m_):
                u=-half+(i+.5)*2*half/max(1,m_);v=-D+d;zz=z+H*d/D
                c,s=math.cos(ang),math.sin(ang);x,y=ox+u*c-v*s,oy+u*s+v*c
                T.append((x,y,zz+.05+R.uniform(-.012,.012),ang,sl,ns(x*1.1+9,y*1.1+5)>1.08-neige*(1.25-.5*d/D)))
    T=[]
    if w>=h:pente(w,h/2,0,cx,cy,f);pente(w,h/2,math.pi,cx,cy,f);pente(h,f,math.pi/2,cx+w/2-f,cy,h/2);pente(h,f,-math.pi/2,cx-w/2+f,cy,h/2)
    else:pente(h,w/2,math.pi/2,cx,cy,f);pente(h,w/2,-math.pi/2,cx,cy,f);pente(w,f,0,cx,cy-h/2+f,w/2);pente(w,f,math.pi,cx,cy+h/2-f,w/2)
    B={0:([],[]),1:([],[]),2:([],[])}
    for x,y,zz,a,sl,nv in T:
        k=2 if nv else (1 if R.random()<.25 else 0);V,F=B[k];n=len(V);ca,sa=math.cos(a),math.sin(a)
        for p,q,r in((-.115,-.16,.0),(.115,-.16,.0),(.115,.14,0),(-.115,.14,0),(0,-.16,.075),(0,.14,.06)):
            yy=q*math.cos(sl);dz=q*math.sin(sl)+r+(.05 if nv else 0)+(.02 if q<0 else 0);V.append((x+p*ca-yy*sa,y+p*sa+yy*ca,zz+dz))
        F+=[(n,n+4,n+5,n+3),(n+4,n+1,n+2,n+5),(n,n+1,n+4)]
    for k,m in((0,tr_),(1,tui),(2,nei)):
        if B[k][0]:mesh(B[k][0],B[k][1],m,None,False)
    if w>=h:cyl((cx-w/2+f,cy,z+H+.06),(cx+w/2-f,cy,z+H+.06),.12,.12,tui,n=10)
    else:cyl((cx,cy-h/2+f,z+H+.06),(cx,cy+h/2-f,z+H+.06),.12,.12,tui,n=10)
    for sx in(-1,1):
        for sy in(-1,1):
            a=(cx+sx*w/2,cy+sy*h/2,z+.05);b=(cx+sx*(w/2-f),cy+sy*(h/2-f),z+H+.05);cyl(a,b,.10,.10,tui,n=8)
    if ch:
        for q in((.22,.18),):x,y=cx+w*q[0],cy+h*q[1];box((x,y,z+H*.75),(.7,.55,1.3),roc,bv=.03);box((x,y,z+H*.75+.68),(.85,.7,.10),bc2,bv=.02);box((x,y,z+H*.75+.73),(.4,.28,.04),ngr,bv=0)
    for i in range(dormers):x=cx-w*.28+i*w*.28;y=cy-h*.27;box((x,y,z+H*.42),(.9,1.0,.7),bc,bv=.02);box((x,y-.51,z+H*.45),(.6,.04,.4),vr,bv=0);[box((x+s_*.26,y,z+H*.42+.44),(.62,1.2,.07),tr_,None,(0,s_*.5,0),.02) for s_ in(-1,1)]
def kr(k):
    box((0,0,.45),(9.8,7.8,.9),bc if k!=1 else sap,bv=.03)
    if k==0:toitr(0,0,10.0,8.0,.9,2.0,0)
    elif k==1:# chalet de bois : deux pans, balcon, bardeaux
        for s in(-1,1):
            for j in range(15):
                y=s*(.15+j*.27);z=2.7-j*.125
                for i in range(20):box((-4.75+i*.5+rr.uniform(-.02,.02),y,z),(.48,.36,.05),sap if (i*7+j*3)%5 else lnu,None,(-s*.42,0,0),.01)
        cyl((-5,0,2.82),(5,0,2.82),.09,.09,sap,n=8);box((3.1,1.4,2.4),(.8,.7,1.5),roc,bv=.04);box((3.1,1.4,3.18),(.42,.34,.05),ngr,bv=0);[sph((U_(-4.6,4.6),s*U_(.8,3.2),2.75-1.2*.5*U_(.6,1.4)),(U_(.2,.5),U_(.15,.35),.07),mou,n=10) for s in(-1,1) for _ in range(9)]
    elif k==2:toitr(-2.0,0,5.8,8.0,.9,1.9,0);toitr(3.0,-1.0,4.0,6.0,.8,1.3,0,0,False);box((3.0,2.95,.95),(3.9,1.9,.12),roc,bv=.03);[sph((U_(1.3,4.7),U_(2.2,3.7),1.03),(U_(.2,.5),U_(.2,.4),.08),nei,n=10) for _ in range(12)]
    else:toitr(0,0,10.0,8.0,.95,2.3,0,3)
    rend('kr%d'%k,10.4,8.4,60)
for k in range(4):
    if want('kr%d'%k):kr(k)
if want('casc'):# falaise en croissant, la cascade tombe au centre vers le sud
    def H(x,y):
        d=math.hypot(x/12.8,(y+5.5)/11.6);c=sst(.60,.72,d+.05*(ns(x*.7,y*.7)-.5));e=1-sst(.90,1.0,d+.06*(ns(x*.5+9,y*.5)-.5));t=math.floor(5*sst(.58,.86,d+.08*(ns(x*1.1,y*1.1)-.5)))/5;g=1-.55*math.exp(-(x/1.3)**2);return .02+e*c*(1.2+3.6*t*g+.9*ns(x*.6,y*.6)+.35*ns(x*2.3,y*2.3))
    cut=lambda x,y:y>-5.4 and .60<math.hypot(x/12.8,(y+5.5)/11.6)+.05*(ns(x*.7,y*.7)-.5) and math.hypot(x/12.8,(y+5.5)/11.6)+.06*(ns(x*.5+9,y*.5)-.5)<1.0
    o=terrain(26,12.4,.11,H,roc,cut);o.data.materials.append(her);o.data.materials.append(mou)
    for p in o.data.polygons:
        q=p.center;p.material_index=0 if p.normal.z<.80 else (1 if ns(q.x*.8+3,q.y*.8)>.38 else 2 if ns(q.x*1.7,q.y*1.7)>.5 else 0)
    # lit du torrent et eau
    V=[];F=[];N=40
    for i in range(N+1):
        t=i/N;y=6.0-t*5.6;w=.75+.35*t+.12*math.sin(t*9)
        for j in range(9):x=(j/8-.5)*2*w+.25*math.sin(t*5);V.append((x,y,H(x,y)+.10))
    for i in range(N):
        for j in range(8):q=i*9+j;F.append((q,q+1,q+10,q+9))
    mesh(V,F,mat('ecu',0xe4f2f6,.25,bump=1.2,bs=12,var=.4,vs=5,c2=0x9cc6d2),None,True)
    for _ in range(90):
        x,y=U_(-12,12),U_(-5,6)
        if cut(x,y) and abs(x)>1.4:r=U_(.12,.55);sph((x,y,H(x,y)+r*.2),(r*U_(.8,1.3),r*U_(.8,1.2),r*.7),roc if rr.random()<.6 else mou,n=10)
    for _ in range(46):# fougeres
        x,y=U_(-12,12),U_(-3,6)
        if not cut(x,y) or abs(x)<1.5:continue
        for i in range(9):a=i/9*math.tau+U_(-.2,.2);box((x+math.cos(a)*.28,y+math.sin(a)*.28,H(x,y)+.22),(.62,.13,.02),mou if i%2 else alg,None,(0,-.35,a),0)
    rend('casc',26.4,13.0,50,.30,2.2)
if want('mira'):# mirador de garde forestier
    [cyl((sx*1.25,sy*1.25,0),(sx*.95,sy*.95,3.2),.11,.10,sap,n=8) for sx in(-1,1) for sy in(-1,1)];[box((0,-1.2+i*.27,3.25),(2.7,.25,.08),sap,bv=.01) for i in range(10)];[box((s*1.3,0,3.75),(.07,2.6,.08),sap,bv=.01) for s in(-1,1)];[box((0,s*1.3,3.75),(2.6,.07,.08),sap,bv=.01) for s in(-1,1)];toitr(0,0,2.3,2.3,4.3,.8,0,0,False);rend('mira',3.8,4.6,70,.45,2.2)
if want('lieg'):# piles d'ecorce de liege
    for j in range(4):
        for i in range(7-j):
            x=-1.5+i*.5+j*.25;V=[];F=[];N=9;r=.26
            for y in(-.95+U_(-.1,.1),.95+U_(-.1,.1)):
                for t in range(N+1):a=math.pi*(.02+.96*t/N);V+=[(x+math.cos(a)*r,y,.02+j*.27+math.sin(a)*r)]
            for t in range(N):F.append((t,t+1,N+2+t,N+1+t))
            mesh(V,F,lie if (i+j)%3 else lnu,None,True)
    [box((U_(-1.9,1.9),U_(-1.5,-1.1),.05),(U_(.3,.6),U_(.15,.25),.05),lie,None,(0,0,U_(0,3)),.02) for _ in range(9)];rend('lieg',4.4,3.4,68,.4,.4)
if want('buch'):# tas de buches et billot avec hache
    for j in range(4):
        for i in range(8-j):x=-1.4+i*.36+j*.18;cyl((x,-.7,.18+j*.31),(x,.7,.18+j*.31),.17,.17,sap,n=14);[cyl((x,s*.705,.18+j*.31),(x,s*.71,.18+j*.31),.15,.15,mat('bcl',0xd8b07a,.8,var=.3,vs=12),n=14) for s in(-1,1)]
    cyl((2.1,-.5,0),(2.1,-.5,.45),.36,.33,sap,n=18);cyl((2.1,-.5,.45),(2.1,-.5,.46),.30,.30,mat('bcl',0xd8b07a,.8),n=18);cyl((2.1,-.45,.5),(2.6,-.1,1.05),.03,.03,boi_,n=6);box((2.08,-.48,.55),(.22,.06,.2),ino,None,(0,0,.5),.01);rend('buch',5.0,2.8,68,.45,.5)
if want('trnc'):# tronc couche, mousse, champignons
    cyl((-2.1,0,.32),(2.0,.2,.30),.34,.27,lie,n=22);[sph((U_(-1.9,1.8),U_(-.15,.25),.60),(U_(.2,.45),U_(.12,.22),.08),mou,n=10) for _ in range(8)];[(cyl((x,-.45,0),(x,-.45,.16),.04,.05,bc,n=8),sph((x,-.45,.18),(.13,.13,.08),rge if i%2 else pi2,n=14)) for i,x in enumerate((-1.1,-.75,.4,.8,1.2))];rend('trnc',4.8,1.8,68,.4,.2)
if want('fouk'):
    for q in range(5):
        x,y=U_(-.7,.7),U_(-.6,.6)
        for i in range(10):
            a=i/10*math.tau+U_(-.2,.2);L_=U_(.5,.85)
            for t in range(6):f=(t+1)/6;[box((x+math.cos(a)*L_*f+math.sin(a)*s*.07*(1.2-f),y+math.sin(a)*L_*f-math.cos(a)*s*.07*(1.2-f),.12+.30*math.sin(f*2.6)),(.05,.20*(1.25-f),.01),mou if q%2 else alg,None,(0,0,a+s*.5),0) for s in(-1,1)]
    rend('fouk',3.2,3.0,74,.2,.2)
if want('foyr'):# grand feu de signal, bois empile non allume
    [sph((math.cos(i/12*math.tau)*1.05,math.sin(i/12*math.tau)*1.05,.12),(.24,.2,.18),roc,n=10) for i in range(12)];[cyl((math.cos(a)*.75,math.sin(a)*.75,.05),(math.cos(a)*.08,math.sin(a)*.08,1.35),.09,.07,sap if i%2 else lnu,n=8) for i,a in enumerate([j/11*math.tau for j in range(11)])];[cyl((-.6,y,.1),(.6,y,.12),.10,.10,sap,n=8) for y in(-.3,0,.3)];rend('foyr',2.8,3.0,74,.4,.4)
if want('x_fore'):# 4x4 forestier rouge, treuil, rondins
    c1=mat('fr4',0xa81e22,.35,coat=.7,var=.15,vs=3,c2=0x74141a);[roue(s,y,r=.50,w=.36,x=.72) for s in(-1,1) for y in(-1.3,1.35)];box((0,0,.70),(1.72,4.4,.40),c1,bv=.12);box((0,1.45,.96),(1.6,1.3,.2),c1,bv=.10);box((0,.25,1.28),(1.6,1.3,.66),c1,bv=.12);box((0,.98,1.24),(1.42,.40,.46),vr,None,(-.5,0,0),.04);[box((s*.82,.25,1.34),(.04,.95,.34),vr,bv=.01) for s in(-1,1)];box((0,.25,1.64),(1.3,1.0,.06),nei,bv=.03);box((0,-1.35,.98),(1.55,1.7,.12),sap,bv=.02);[box((s*.80,-1.35,1.18),(.07,1.75,.42),c1,bv=.02) for s in(-1,1)];[cyl((x,-2.1,1.18+z),(x,-.6,1.18+z),.16,.16,lie,n=16) for x,z in((-.45,0),(-.1,0),(.25,0),(.55,0),(-.25,.27),(.1,.27))];[cyl((s*.56,2.2,.80),(s*.56,2.27,.80),.15,.15,hl,n=18) for s in(-1,1)];box((0,2.32,.58),(1.8,.18,.26),noi,bv=.05);cyl((-.25,2.42,.62),(.25,2.42,.62),.10,.10,ino,n=14);[box((-.35+i*.23,.62,1.70),(.16,.10,.10),hl,bv=.02) for i in range(4)];rv('x_fore',5.1,2.4)
if want('x_mont'):# moto de montagne
    c1=mat('mtc',0x2f7a4a,.35,coat=.6);[torus((0,y,.40),.34,.12,k_,rot=(0,math.pi/2,0),a=34,b=10) for y in(-.92,.94)];[cyl((-.06,y,.40),(.06,y,.40),.22,.22,ino,n=20) for y in(-.92,.94)];sph((0,.18,.94),(.20,.42,.19),c1,n=24);box((0,-.45,.96),(.24,.95,.09),noi,bv=.04);box((0,-.98,1.0),(.20,.5,.05),c1,None,(.2,0,0),.03);box((0,1.02,.95),(.17,.62,.05),c1,bv=.03);cyl((-.46,.58,1.2),(.46,.58,1.2),.03,.03,ino,n=10);[box((s*.44,.62,1.2),(.12,.06,.12),c1,bv=.03) for s in(-1,1)];sph((0,.84,1.04),(.12,.09,.11),hl,n=16);cyl((.20,.1,.5),(.24,-1.05,.72),.05,.07,ino,n=12);cyl((-.22,-.88,1.12),(.22,-.88,1.12),.13,.13,rge,n=14);rv('x_mont',2.8,1.25)
print('OK13')
