# v4.05 — maisons de chaque region et etals des souks. python3 prest14.py all|noms spp
import sys,random,math
AR=sys.argv[1:];NM='vil';SEED=1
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

blv=mat('blv14',0x1d5fa8,.4,bump=.2,bs=20,var=.2,vs=5);blc=mat('blc14',0xf6f3ec,.9,bump=.45,bs=9,var=.16,vs=1.3,c2=0xd6d0c2);ivo=mat('ivo14',0xefe4c8,.92,bump=.55,bs=9,var=.28,vs=1.5,c2=0xc2ae84);vrt=mat('vrt14',0x1f7a4c,.4,bump=.3,bs=20,var=.3,vs=5);brk=[mat('brk%d'%i,c,.95,bump=.9,bs=20,var=.3,vs=5) for i,c in enumerate((0xd2ac6c,0xc09455,0xe2c48a,0xa87c44))]
rgm=[mat('rgm%d'%i,c,.95,bump=1,bs=60,var=.2,vs=9) for i,c in enumerate((0xa81e28,0xe8dcc0,0x1c2c54,0xd9962a,0x1f6b4a,0x7a2c4a,0xc8603a))];fuc=mat('fuc14',0xc8288a,.6,bump=.8,bs=30,var=.4,vs=8);dat=mat('dat14',0x8a4a1c,.5,var=.4,vs=9);cui=mat('cui14',0xc87a34,.25,1,bump=.2,bs=30);pai=mat('pai14',0xd8bc78,1,bump=1.6,bs=40,var=.4,vs=10,c2=0xa88848);sto4=mat('sto14',0xa89c84,.95,bump=1.1,bs=8,var=.5,vs=2,c2=0x6e6450);toi=[mat('toi%d'%i,c,.9,bump=.5,bs=60,var=.12,vs=5) for i,c in enumerate((0xc8202c,0xf4efe2,0x1f5fae,0xe2a030,0x1f7a4c))];eau=mat('eau14',0x2a8ab0,.06)
def tuf(x,y,z,r,m,n=60,s=.07):# touffe de feuilles ou de petales
    V=[];F=[]
    for _ in range(n):
        a,b=U_(0,math.tau),U_(-.2,1.4);d=r*U_(.4,1);p=(x+math.cos(a)*math.cos(b)*d,y+math.sin(a)*math.cos(b)*d,z+math.sin(b)*d*.8);u=[U_(-1,1)*s for _ in range(3)];v=[U_(-1,1)*s for _ in range(3)];k=len(V);V+=[tuple(p[i]-u[i] for i in range(3)),tuple(p[i]+v[i] for i in range(3)),tuple(p[i]+u[i] for i in range(3)),tuple(p[i]-v[i] for i in range(3))];F.append((k,k+1,k+2,k+3))
    mesh(V,F,m)
def arbre(x,y,z,r,m2=None):
    cyl((x,y,z),(x,y,z+r*1.1),.10,.07,boi_,n=9);[tuf(x+U_(-.4,.4)*r,y+U_(-.4,.4)*r,z+r*U_(.9,1.3),r*.62,alg,170,.10) for _ in range(7)]
    if m2:[sph((x+U_(-.8,.8)*r,y+U_(-.8,.8)*r,z+r*U_(1.4,1.75)),(.075,)*3,m2,n=8) for _ in range(16)]
def tapis(x,y,z,w,h,a=0,s=0):# mergoum : bandes, losanges
    n=int(w/.11);c,q=math.cos(a),math.sin(a);P=[(0,1,2,1,0,3,0,1,4,1),(4,1,0,3,0,1,2,1,4,3),(5,1,6,3,6,1,5,2,3,2)][s%3]
    for i in range(n):u=-w/2+(i+.5)*w/n;bloc(x+u*c,y+u*q,z,z+.035,w/n*.99,h,a,rgm[P[i%10]],0)
    k=int(w/.62)
    for i in range(k):
        u=-w/2+(i+.5)*w/k
        for v in(-.22,.22):bloc(x+u*c-v*h*q,y+u*q+v*h*c,z+.03,z+.045,.26,.26,a+math.pi/4,rgm[(1,3,0)[(i+s)%3]],0);bloc(x+u*c-v*h*q,y+u*q+v*h*c,z+.04,z+.055,.13,.13,a+math.pi/4,rgm[(0,2,4)[(i+s)%3]],0)
def sol(x0,y0,x1,y1,z,st,ms,f=lambda i,j:(i+j)%2):
    a,b=int((x1-x0)/st),int((y1-y0)/st)
    for i in range(a):
        for j in range(b):bloc(x0+(i+.5)*st,y0+(j+.5)*st,z-.03,z+U_(0,.006),st*.94,st*.94,0,ms[f(i,j)%len(ms)],0)
def cour(x0,y0,x1,y1,z,ms,mur,st=.36,f=lambda i,j:(i+j)%2,g=None):# patio en creux avec galerie
    cx,cy=(x0+x1)/2,(y0+y1)/2;w,h=x1-x0,y1-y0;box((cx,cy,.05),(w,h,.1),bc2,bv=0);sol(x0+.1,y0+.1,x1-.1,y1-.1,.12,st,ms,f)
    for s in(-1,1):
        box((cx,cy+s*(h/2+.06),z/2+.1),(w+.24,.12,z),mur,bv=.01);box((cx+s*(w/2+.06),cy,z/2+.1),(.12,h,z),mur,bv=.01)
    if g:
        for s in(-1,1):box((cx,cy+s*(h/2+.02),z+.12),(w+.5,.42,.10),g,bv=.02);box((cx+s*(w/2+.02),cy,z+.12),(.42,h-.2,.10),g,bv=.02)
def socle(m,trou=None,z=.9):# terrasse avec ouverture de patio
    if not trou:box((0,0,z/2),(9.9,7.9,z),m,bv=.03);return
    x0,y0,x1,y1=trou
    for a,b,c,d in((-4.95,-3.95,4.95,y0),(-4.95,y1,4.95,3.95),(-4.95,y0,x0,y1),(x1,y0,4.95,y1)):
        if c-a>.05 and d-b>.05:box(((a+c)/2,(b+d)/2,z/2),(c-a,d-b,z),m,bv=0)
def table(x,y,z,m,r=.42):cyl((x,y,z),(x,y,z+.42),.05,.05,noi,n=8);cyl((x,y,z+.42),(x,y,z+.46),r,r,m,n=26);[cyl((x+.17*c,y+.17*s,z+.46),(x+.17*c,y+.17*s,z+.53),.035,.045,zj,n=10) for c,s in((1,.2),(-.6,.8),(-.2,-1))]
def tabou(x,y,z,m):cyl((x,y,z),(x,y,z+.3),.17,.19,m,n=18)
def maison(k):
    if k==0:# Kairouan
        T=(-1.7,-1.9,2.6,1.5);socle(ivo,T);para(9.9,7.9,.9,ivo,.3,.42,bc);cour(*T,.8,[mbr,zv],ivo,.42,lambda i,j:(i*j+i+j)%2,vrt);dome(-3.35,-1.9,1.05,1.12,ivo,.82,16);box((-3.35,-1.9,1.0),(2.5,2.5,.3),ivo,bv=.03);dome(3.75,2.55,1.05,.72,ivo,.85,12)
        [cyl((x,y,.1),(x,y,.95),.08,.07,mbr,n=14) for x in(-1.35,-.05,1.25,2.3) for y in(-1.6,1.2)];cyl((.45,-.2,.1),(.45,-.2,.4),.42,.42,mbr,n=8);cyl((.45,-.2,.4),(.45,-.2,.42),.34,.34,eau,n=24);tapis(-3.3,2.5,.93,2.6,1.7,.04,0);tapis(.2,2.75,.93,2.5,1.5,-.05,1);tapis(3.75,-2.7,.93,1.6,2.0,.03,2);chem(4.2,.6,.9);pots(-4.4,.6,.9,3)
    elif k==1:# Sfax
        socle(och);para(9.9,7.9,.9,och,.45,.5,oc2)
        for i in range(17):
            for s in(-1,1):box((-4.75+i*.594,s*3.76,1.62),(.36,.40,.42),och,bv=.05)
        for i in range(13):
            for s in(-1,1):box((s*4.76,-3.4+i*.567,1.62),(.40,.36,.42),och,bv=.05)
        box((-3.4,2.3,1.6),(2.2,2.2,1.5),och,bv=.04);[box((-3.4+a*.95,2.3+b*.95,2.5),(.34,.34,.36),oc2,bv=.05) for a in(-1,0,1) for b in(-1,0,1) if a or b]
        for i,(x,y) in enumerate(((-.6,2.2),(1.5,2.2),(3.4,2.1))):box((x,y,.93),(1.75,1.9,.04),toi[1],bv=0);V=[(x+U_(-.78,.78),y+U_(-.85,.85)) for _ in range(260)];[bloc(a,b,.95,1.02,.075,.055,U_(0,3),(dat,alg,ngr)[i],0) for a,b in V]
        voute(-4.2,.6,-1.2,1.1,.9,ivo);voute(-4.2,.6,-2.9,.8,.9,ivo);[jar(1.7+i*.62,-2.6+.2*(i%2),.9,.95) for i in range(5)];[jar(1.9+i*.62,-1.7+.2*(i%2),.9,.8) for i in range(4)];linge(1.2,4.2,-.4,.9);chem(.2,.3,.9)
    elif k==2:# Djerba
        T=(-1.6,-1.6,2.0,1.7);socle(blc,T,.8);para(9.9,7.9,.8,blc,.34,.3,blc);cour(*T,.7,[mbr],blc,.5)
        for x,y in((-3.55,2.45),(3.55,-2.45)):box((x,y,1.1),(2.2,2.2,.6),blc,bv=.06);dome(x,y,1.4,1.0,blc,.8)
        for i in range(3):voute(-4.6,-2.0,-2.9+i*1.45,.66,.8,blc,.6)
        for i in range(2):voute(2.4,4.6,.9+i*1.5,.7,.8,blc,.6)
        voute(-1.8,1.7,2.95,.72,.8,blc,.6);cyl((.9,-.5,.1),(.9,-.5,.55),.42,.40,blc,n=26);cyl((.9,-.5,.55),(.9,-.5,.56),.30,.30,ngr,n=20);[cyl((.9+s*.42,-.5,.5),(.9+s*.42,-.5,1.2),.07,.05,blc,n=8) for s in(-1,1)];cyl((.45,-.5,1.18),(1.35,-.5,1.18),.05,.05,boi_,n=8);arbre(-.75,.8,.1,.8,ora);[jar(-1.2+i*.5,-1.2,.1,.7) for i in range(3)];box((3.4,-.4,1.35),(.7,.08,1.1),blv,bv=.01);tapis(.2,-3.0,.83,2.3,1.0,0,2)
    elif k==3:# Sidi Bou Said
        T=(1.0,-2.3,4.0,.4);socle(blc,T);para(9.9,7.9,.9,blc,.28,.42,blc);cour(*T,.8,[zb,mbr],blc,.33,None or (lambda i,j:(i+j)%2),blv);sol(-4.4,-3.4,.5,.3,.93,.45,[mbr,mbr,zb],lambda i,j:(i*2+j)%3)
        box((-3.2,2.2,1.55),(2.8,2.6,1.3),blc,bv=.05);dome(-3.2,2.2,2.2,1.0,blc,.75);[sph((-4.6+.22*i,3.7-.05*(i%3),1.45),(.2,.2,.2),fuc,n=8) and 0 for i in range(0)]
        for i in range(26):t=i/25;tuf(-4.6+t*6.4+U_(-.2,.2),3.55+U_(-.25,.2)-1.2*max(0,t-.8),1.35+U_(-.1,.25),U_(.25,.5),fuc if i%4 else alg,110,.07)
        for x,y in((-3.0,-1.4),(-1.0,-2.4)):table(x,y,.93,blv);[tabou(x+.7*math.cos(a),y+.7*math.sin(a),.93,(blv,toi[0])[j%2]) for j,a in enumerate((.3,2.4,4.4))]
        for i in range(16):# parasol raye
            a0,a1=i/16*math.tau,(i+1)/16*math.tau;x,y=-1.6,-.6;mesh([(x,y,2.6),(x+1.15*math.cos(a0),y+1.15*math.sin(a0),2.15),(x+1.15*math.cos(a1),y+1.15*math.sin(a1),2.15)],[(0,1,2)],toi[2] if i%2 else toi[1])
        cyl((-1.6,-.6,.9),(-1.6,-.6,2.65),.03,.03,boi_,n=8);arbre(2.5,-.9,.1,.75,zj);[(cyl((x,2.9,.9),(x,2.9,1.25),.17,.22,blv,n=16),tuf(x,2.9,1.35,.3,alg,90,.07)) for x in(1.6,2.5,3.4,4.2)];linge(1.4,4.4,1.6,.9)
    elif k==4:# Tozeur : briques en relief
        T=(-2.2,-1.7,1.4,1.6);socle(brk[0],T);para(9.9,7.9,.9,brk[1],.5,.45,brk[2]);cour(*T,.8,[sab],brk[1],.6)
        for s in(-1,1):
            for i in range(64):x=-4.85+i*.154;bloc(x,s*3.71,1.40,1.47+.05*((i//2)%2),.14,.42 if (i//4)%2 else .26,0,brk[(i//2)%4],0)
            for i in range(50):y=-3.8+i*.154;bloc(s*4.71,y,1.40,1.47+.05*((i//2)%2),.42 if (i//4)%2 else .26,.14,0,brk[(i//2)%4],0)
        for i in range(14):cyl((1.75,-3.1+i*.44,.98),(4.4,-3.1+i*.44,.98),.17,.15,boi_,n=9)
        for i in range(9):bloc(3.0+U_(-.1,.1),-2.9+i*.62,1.12,1.16,2.6,.10,U_(-.05,.05),pai,0)
        for x,y in((-3.4,2.4),(-3.4,-2.4)):
            bloc(x,y,.9,.95,1.9,1.4,0,pai,0);[bloc(x+U_(-.8,.8),y+U_(-.55,.55),.95,1.03,.11,.06,U_(0,3),dat,0) for _ in range(230)]
        cyl((-.4,0,.1),(-.4,0,2.1),.16,.13,boi_,n=10)
        for i in range(17):
            a=i/17*math.tau;P=[(-.4+math.cos(a)*r,math.sin(a)*r,2.1+.55*math.sin(r*1.5)-.12*r*r) for r in(.1,.5,.9,1.3,1.7)]
            for j,(p,q) in enumerate(zip(P,P[1:])):
                w=.17-.03*j;u=(-math.sin(a)*w,math.cos(a)*w);mesh([(p[0]-u[0],p[1]-u[1],p[2]-.03),(p[0],p[1],p[2]+.03),(p[0]+u[0],p[1]+u[1],p[2]-.03),(q[0]+u[0]*.8,q[1]+u[1]*.8,q[2]-.03),(q[0],q[1],q[2]+.03),(q[0]-u[0]*.8,q[1]-u[1]*.8,q[2]-.03)],[(0,1,4,5),(1,2,3,4)],alg)
        [jar(-1.6+i*.5,1.1,.1,.75) for i in range(3)]
    elif k==5:# Nord-Ouest : pierre, tuiles, figuier
        T=(1.0,-3.1,4.3,.2);socle(sto4,T);cour(*T,.8,[sto4,bc2],sto4,.5,lambda i,j:(i*3+j)%2);toitr(-1.9,0,6.2,8.0,.9,1.7,0,0);toitr(3.05,2.2,3.9,3.6,.85,1.1,0,0,False);arbre(3.1,-1.3,.1,1.15);cyl((1.6,-2.5,.1),(1.6,-2.5,.5),.36,.34,sto4,n=18);cyl((1.6,-2.5,.5),(1.6,-2.5,.51),.27,.27,eau,n=18);[cyl((4.0,-2.9+i*.17,.15+.0*i),(4.0,-2.3+i*.17,.15),.07,.07,boi_,n=8) for i in range(6)];para(9.9,7.9,.75,sto4,.22,.2,sto4)
    elif k==6:# Nabeul : potiers
        socle(blc);para(9.9,7.9,.9,blc,.3,.4,zb);sol(-4.4,.2,-.6,3.4,.93,.38,[zj,mbr,zv,mbr],lambda i,j:(i+j*2)%4);cyl((-3.2,-2.0,.9),(-3.2,-2.0,1.8),1.15,.95,tc,n=30);dome(-3.2,-2.0,1.8,.95,tc,.6,0,None,False);cyl((-3.2,-2.0,2.3),(-3.2,-2.0,2.45),.28,.28,ngr,n=18)
        for i in range(8):
            for j in range(5):
                x,y=.2+i*.56,-3.1+j*.62;m=(tc,tc,mbr,zb,zj,zv)[(i*3+j*5)%6];r=.17+.05*((i+j)%3)
                if (i+j)%3:cyl((x,y,.9),(x,y,1.12),r*.6,r,m,n=18);cyl((x,y,1.121),(x,y,1.125),r*.84,r*.84,(zb,zj,mbr)[(i+j)%3] if m!=tc else ngr,n=18)
                else:jar(x,y,.9,.62)
        for i in range(6):x=.4+i*.72;cyl((x,1.2,.92),(x,1.2,.96),.30,.33,(zb,mbr,zj,zv)[i%4],n=26);cyl((x,1.2,.961),(x,1.2,.966),.20,.20,(mbr,zb,mbr,mbr)[i%4],n=22);cyl((x,1.2,.967),(x,1.2,.97),.09,.09,(zj,zj,zb,zj)[i%4],n=14)
        arbre(-1.0,-2.3,.9,.7,zj);arbre(3.6,2.7,.9,.75,ora);linge(-.2,2.6,2.7,.9);chem(1.4,3.3,.9)
    else:# Testour, Tunis : andalou
        T=(-2.5,-1.9,2.5,1.9);socle(bc,T);cour(*T,.8,[zb,mbr,zj,mbr],bc,.36,lambda i,j:(i+j)%4,tv);[(toitr(x,y,w,h,.9,.62,0,0,False)) for x,y,w,h in((0,3.0,9.9,2.0),(0,-3.0,9.9,2.0),(-3.75,0,2.3,4.0),(3.75,0,2.3,4.0))];cyl((0,0,.1),(0,0,.42),.62,.62,mbr,n=8);cyl((0,0,.42),(0,0,.44),.52,.52,eau,n=26);cyl((0,0,.4),(0,0,.85),.08,.05,mbr,n=12);cyl((0,0,.85),(0,0,.9),.26,.20,mbr,n=18);[arbre(x,y,.1,.55,ora) for x in(-1.75,1.75) for y in(-1.2,1.2)]
    flush();rend('vi%d'%k,10.4,8.4,60)
# --- etals : auvent raye bombe, comptoir devant (y negatif), marchandises
TF=[[mat('tf%d%d'%(i,j),c,.92,bump=.35,bs=70,var=.35,vs=2.2,c2=d) for j,(c,d) in enumerate(P)] for i,P in enumerate((((0xeee4cc,0xcdbf9e),(0xb8503e,0x8f3a2c)),((0xeae0c8,0xc8ba98),(0x3c648e,0x2a4a70)),((0xe8dfc6,0xc6b996),(0x5f7f5c,0x456248)),((0xe9d9b0,0xc9b27e),(0xc98a34,0xa06a22)),((0xb8603e,0x8e4428),(0xe9dcbc,0xc8b88e)),((0xf0e8d6,0xd2c6aa),(0x8a3f34,0x6a2c26))))]
KA=[0]
def auvent(w,a,b,y0=.1,y1=1.25,z0=1.75,z1=2.15):
    from mathutils import noise,Vector as Ve
    S=TF[{0:0,2:1,4:2,3:3}.get(a,0)] if k_ not in(2,5,7) else TF[{2:4,5:5,7:0}[k_]];y0-=.12;y1+=.05;sd=k_*7.3;NX=132;NY=34;nc=3
    # motif foutta : larges bandes creme, filets fins, une bande large au bord
    def col(u,v):
        q=(u*w/.62)%1
        return 1 if q<.30 or .40<q<.445 or .85<q<.895 or v<.045 else 0
    def P(i,j):
        u,v=i/NX,j/NY;x=-w/2+u*w;y=y0+(y1-y0)*v;s=abs(math.sin(u*math.pi*nc))
        z=z0+(z1-z0)*v-.13*math.sin(v*math.pi)*(.35+.65*s)-.05*s*(1-v)
        z+=.030*noise.noise(Ve((x*2.1,y*1.1,sd)))+.022*math.sin(x*21+3*noise.noise(Ve((x,y*2,sd+4))))*(.25+.75*abs(v-.5)*2)*s
        return(x,y-.07*s*(1-v)**4,z)
    G=[P(i,j) for j in range(NY+1) for i in range(NX+1)];F=[[],[]]
    for j in range(NY):
        for i in range(NX):n=j*(NX+1)+i;F[col((i+.5)/NX,(j+.5)/NY)].append((n,n+1,n+NX+2,n+NX+1))
    # tombant frange
    n0=len(G)
    for j in range(1,5):
        for i in range(NX+1):x,y,z=G[i];G.append((x,y-.02*j*(1+.6*math.sin(i*.5+sd)),z-.065*j))
    for j in range(4):
        for i in range(NX):p=(n0+(j-1)*(NX+1)+i) if j else i;q=n0+j*(NX+1)+i;F[1 if j in(1,2) else col((i+.5)/NX,.5)].append((q,q+1,p+1,p))
    for m,f in zip(S,F):mesh(G,f,m,None,True)
    for i in range(0,NX,2):x,y,z=G[n0+3*(NX+1)+i];cyl((x,y,z),(x+.006*math.sin(i),y-.01,z-.075),.007,.004,S[0],n=4)
    for i in range(nc+1):
        x=-w/2+i*w/nc;x*=.985
        for y,z in((y0+.05,z0),(y1-.05,z1)):cyl((x,y,0),(x,y,z+.03),.034,.030,boi_,n=9);sph((x,y,z+.05),(.045,.045,.04),boi_,None,10)
        cyl((x,y0,z0+.01),(x,y1,z1+.01),.026,.026,boi_,n=8)
    for s_ in(-1,1):cyl((s_*w/2*.985,y1,z1),(s_*(w/2+.28),y1+.42,.02),.010,.010,pai,n=5);cyl((s_*(w/2+.28),y1+.42,0),(s_*(w/2+.28),y1+.42,.12),.02,.015,boi_,n=6)
def compt(w,m=None,h=.55,d=1.0):box((0,-.55,h/2),(w,d,h),m or boi_,bv=.03);[box((-w/2+.2+i*(w-.4)/5,-1.06,h/2),(.05,.04,h*.9),brk[1],bv=0) for i in range(6)]
def cone(x,y,z,r,m,h=.9):cyl((x,y,z),(x,y,z+r*h),r,.02,m,n=26)
def cagette(x,y,z,m,n=22,r=.075,w=.62,d=.44):
    box((x,y,z+.02),(w,d,.04),pai,bv=0);[box((x+a*w/2,y+b*d/2,z+.09),(.03 if a else w,.03 if b else d,.16),boi_,bv=0) for a,b in((-1,0),(1,0),(0,-1),(0,1))]
    for _ in range(n):sph((x+U_(-.5,.5)*(w-.16),y+U_(-.5,.5)*(d-.14),z+U_(.10,.2)),(r,r,r*.92),m,n=10)
ep=[mat('ep%d'%i,c,1,bump=1,bs=80,var=.2,vs=9) for i,c in enumerate((0xc8301c,0xe0a01c,0x7a4a24,0xb8602a,0x6e7a30,0xe8d8a8,0x5a1c1c,0xd87a1c))];fr=[mat('frt%d'%i,c,.35,var=.25,vs=7) for i,c in enumerate((0xc4221c,0xe8851c,0x5a8a2c,0xe2c43a,0x5c2450,0x2f6a2c,0xd8586a))];poi=mat('poi14',0x9ab0bc,.2,.55,var=.3,vs=12);gla=mat('gla14',0xe4f0f6,.15);cha=mat('cha14',0x141210,1)
def etal(k):
    global k_;k_=k
    W=3.3
    if k==0:
        compt(W);auvent(W,0,1)
        for i in range(6):
            for j in range(2):x=-1.32+i*.53;y=-.32-j*.46;cyl((x,y,.55),(x,y,.68),.17,.23,jut if 'jut' in globals() else pai,n=20);cone(x,y,.67,.20,ep[(i*3+j*5)%8])
        [tuf(-1.4+i*.35,-1.15,.75,.12,fr[0],22,.05) for i in range(9)]
    elif k==1:
        compt(W,m=brk[1],h=.35,d=1.2);auvent(W,2,1)
        for i in range(7):
            for j in range(2):
                x=-1.38+i*.46;y=-.28-j*.5;m=(zb,mbr,zj,zv,tc)[(i*2+j)%5]
                if (i+j)%3==0:jar(x,y,.35,.55)
                else:cyl((x,y,.36),(x,y,.40),.17,.20,m,n=24);cyl((x,y,.401),(x,y,.405),.12,.12,(mbr,zb,mbr,zj,mbr)[(i*2+j)%5],n=18);cyl((x,y,.406),(x,y,.41),.05,.05,zj,n=10)
        [jar(-1.9+.0*i,-.2-i*.42,0,.75) for i in range(3)]
    elif k==2:
        tapis(0,-.55,.02,3.2,1.2,0,0);tapis(-.9,-1.35,.05,1.5,.9,.12,1);tapis(.95,-1.45,.05,1.5,.95,-.1,2);auvent(W,3,0,.25,1.35)
        for i in range(8):cyl((-1.45+i*.4,-.05,.17),(-1.45+i*.4,.9,.17),.15,.15,rgm[(0,2,4,5,6,3,0,2)[i]],n=16);cyl((-1.45+i*.4,-.06,.17),(-1.45+i*.4,-.05,.17),.09,.09,rgm[1],n=12)
        for i in range(5):cyl((-1.25+i*.6,.05,.44),(-1.25+i*.6,.9,.44),.15,.15,rgm[(6,0,4,2,5)[i]],n=16)
        flush()
    elif k==3:
        compt(W,m=mbr);auvent(W,2,1);box((0,-.55,.57),(W-.1,.9,.04),gla,bv=0);[sph((U_(-1.55,1.55),U_(-.95,-.15),.60),(.06,.05,.035),gla,n=6) for _ in range(120)]
        for i in range(17):x=-1.45+i*.182;y=-.55+.18*(i%2)-.09;sph((x,y,.63),(.055,.20,.04),poi if i%4 else fr[6],None,14);mesh([(x,y+.18,.64),(x-.06,y+.29,.64),(x+.06,y+.29,.64)],[(0,1,2)],poi)
        cagette(-1.95,-.6,0,fr[6],14,.05);cagette(1.95,-.7,0,poi,16,.05)
    elif k==4:
        compt(W,h=.4,d=1.2);auvent(W,4,1)
        for i in range(6):
            x=-1.35+i*.54;cyl((x,-.35,.40),(x,-.35,.43),.24,.25,cui,n=32);torus((x,-.35,.44),.24,.018,cui,a=34,b=8)
            if i%2:cyl((x,-.35,.43),(x,-.35,.60),.10,.13,cui,n=22);cone(x,-.35,.60,.13,cui,.9);sph((x,-.35,.74),(.03,)*3,cui,n=8)
            else:sph((x,-.35,.52),(.13,.13,.11),lai,n=20);cyl((x,-.35,.6),(x,-.35,.7),.05,.03,lai,n=12);cyl((x+.1,-.38,.53),(x+.22,-.42,.63),.025,.015,lai,n=8)
            cyl((x,-.88,.40),(x,-.88,.55+.08*(i%3)),.12,.10,(cui,lai)[i%2],n=20);cyl((x,-.88,.551+.08*(i%3)),(x,-.88,.555+.08*(i%3)),.08,.08,ngr,n=16)
    elif k==5:
        compt(W);auvent(W,0,1)
        for i in range(5):
            for j in range(2):cagette(-1.32+i*.66,-.32-j*.48,.55,fr[(i*2+j*3)%7],20,(.075,.07,.085)[(i+j)%3])
        for i in range(9):x,y=-1.2+U_(0,2.4),-1.5+U_(-.25,.2);sph((x,y,.17),(.21,.18,.17),fr[5],n=18)
        mesh([(1.5+.2*math.cos(a/16*math.tau),-1.5+.2*math.sin(a/16*math.tau),.24) for a in range(16)],[tuple(range(16))],fr[0])
    elif k==6:# cafe : nattes, tables basses, chicha
        tapis(0,0,.01,3.6,2.4,0,1);flush()
        for x,y in((-1.0,.35),(.95,.3),(0,-.6)):
            table(x,y,0,cui,.36);[tabou(x+.62*math.cos(a),y+.62*math.sin(a),0,(toi[0],blv,toi[4])[j%3]) for j,a in enumerate((.5,2.6,4.7))]
        for x,y in((-.1,.75),(1.55,-.75)):cyl((x,y,0),(x,y,.22),.12,.07,zb,n=16);cyl((x,y,.22),(x,y,.7),.025,.025,lai,n=8);cyl((x,y,.7),(x,y,.76),.07,.09,tc,n=12);[cyl((x+.05*i,y-.06*i*i*.25,.40-.05*i),(x+.05*(i+1),y-.06*(i+1)**2*.25,.40-.05*(i+1)),.012,.012,fr[0],n=6) for i in range(7)]
    elif k==7:# bambalouni et fricasse : chariot, friteuse
        box((0,-.1,.45),(2.0,1.0,.5),toi[0],bv=.05);box((0,-.1,.72),(2.1,1.1,.06),mbr,bv=.01);[torus((x,y,.25),.24,.05,ngr,rot=(math.pi/2,0,0),a=24,b=8) for x in(-.75,.75) for y in(-.66,.46)]
        cyl((-.5,-.1,.75),(-.5,-.1,.88),.34,.38,noi,n=28);cyl((-.5,-.1,.86),(-.5,-.1,.865),.33,.33,zj,n=26);[torus((-.5+.18*math.cos(a),-.1+.18*math.sin(a),.88),.085,.035,ep[7],a=18,b=8) for a in(0,1.6,3.1,4.7)]
        for i in range(12):torus((.3+(i%4)*.2,-.38+(i//4)*.2,.78+.0*i),.075,.032,ep[1],a=16,b=8)
        for i in range(8):sph((.32+(i%4)*.2,.24+(i//4)*.17,.80),(.09,.06,.05),ep[5],n=10)
        auvent(2.3,0,1,-.15,.95,1.6,1.9)
    elif k==8:# olives, harissa, piments en guirlandes
        compt(W);auvent(W,3,1)
        for i in range(6):
            for j in range(2):x=-1.32+i*.53;y=-.32-j*.46;cyl((x,y,.55),(x,y,.70),.20,.21,(zb,mbr,tc)[(i+j)%3],n=22);[sph((x+U_(-.14,.14),y+U_(-.14,.14),.71+U_(0,.04)),(.035,.045,.035),(alg,ngr,fr[4],fr[2],fr[0],fr[0])[(i+j*2)%6],n=7) for _ in range(26)]
        for g in range(4):
            for i in range(16):x=-1.5+g*.8+i*.045;z=1.62-.22*math.sin(i/15*math.pi);sph((x,.02,z),(.022,.022,.07),fr[0],n=6)
    rend('et%d'%k,4.6,4.0,96,.45,.9)
for k in range(9):
    if want('et%d'%k):etal(k)
