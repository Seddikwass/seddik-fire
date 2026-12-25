# v4.01 — El Jem : amphitheatre, villa romaine, thermes en ruine, mosaiques, char a moteur. python3 prest11.py all|noms spp
import sys,random,math
AR=sys.argv[1:];NM='ej';SEED=1
_s=open('prest8.py').read();_h=_s[_s.index("src=open('real9.py')"):_s.index("def tanit(")];exec(_h)
if AR[0]=='all':only=None
rr=random.Random(47);U_=rr.uniform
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
GA=2.5
def porte(x,y):return abs(y)<GA/2 or abs(x)<GA/2
if want('elj'):# amphitheatre : trois niveaux d'arcades, gradins, arene, fosse centrale ; un pan ruine
    A0,B0,A1,B1=13.2,10.8,6.2,4.7
    V=[(math.cos(i/90*math.tau)*A1*1.03,math.sin(i/90*math.tau)*B1*1.03,.03) for i in range(90)];mesh(V,[tuple(range(90))],sab)
    for x,y,w,h in((9.7,0,7.2,GA-.1),(-9.7,0,7.2,GA-.1),(0,7.8,GA-.1,6.2),(0,-7.8,GA-.1,6.2)):box((x,y,.0),(w,h,.05),sab,bv=0)
    R=random.Random(5);ruin=lambda q:max(0,1-abs(((q-2.3+math.pi)%math.tau)-math.pi)/.75)
    NS=11
    for k in range(NS):
        t=k/(NS-1);a=A1+(A0-1.7-A1)*t+.35;b=B1+(B0-1.7-B1)*t+.35;d=(A0-1.7-A1)/(NS-1)+.06;n=int(math.pi*(a+b)/.62)
        for i in range(n):
            q=i/n*math.tau;x,y=math.cos(q)*a,math.sin(q)*b
            if porte(x,y):continue
            ru=ruin(q);z=.55+t*3.2
            if R.random()<.08+ru*.55:z*=R.uniform(.45,.8)*(1-.4*ru)
            tan=math.atan2(math.cos(q)*b,-math.sin(q)*a);esc=(i%14==0);bloc(x,y,0,z-(.1 if esc else 0),.64,d,tan+R.uniform(-.02,.02),oc2 if esc or R.random()<.25 else och,.03)
    n=64
    for i in range(n):# mur exterieur a arcades
        q=(i+.5)/n*math.tau;x,y=math.cos(q)*(A0-.75),math.sin(q)*(B0-.75)
        if porte(x*1.0,y*1.0):continue
        ru=ruin(q);tan=math.atan2(math.cos(q)*B0,-math.sin(q)*A0);niv=3 if ru<.15 else 2 if ru<.5 else 1
        w=math.tau*math.sqrt((A0**2+B0**2)/2)/n
        for l in range(niv):
            z=l*1.75
            for s in(-1,1):bloc(x+math.cos(tan)*w*.37*s,y+math.sin(tan)*w*.37*s,z,z+1.66,w*.3,1.45,tan,och,.03)
            bloc(x,y,z+1.25,z+1.68,w*1.02,1.45,tan,och,.02);bloc(x+math.cos(q)*.05,y+math.sin(q)*.05,z+1.62,z+1.75,w*1.03,1.62,tan,oc2,.02);bloc(x,y,z+.02,z+1.24,w*.42,.7,tan,ngr,0)
        if niv<3:
            for _ in range(4):bloc(x+R.uniform(-.5,.5),y+R.uniform(-.5,.5),niv*1.75,niv*1.75+R.uniform(.1,.5),R.uniform(.3,.7),R.uniform(.3,.7),R.random()*3,oc2,.05)
    for sx,sy,hz in((1,0,0),(-1,0,0),(0,1,1),(0,-1,1)):# passages voutes
        for s in(-1,1):
            for j in range(8):
                f=j/7;x=sx*(A1+.5+(A0-A1-1.0)*f)+(s*GA/2 if hz else 0);y=sy*(B1+.5+(B0-B1-1.0)*f)+(0 if hz else s*GA/2);bloc(x,y,0,1.0+f*2.2,.5 if hz else 1.05,1.05*(B0-B1)/(A0-A1) if hz else .5,0,och)
    # fosse centrale (souterrains) avec grilles
    box((0,0,.05),(7.6,1.15,.05),ngr,bv=0)
    for i in range(24):box((-3.65+i*.318,0,.09),(.05,1.15,.05),irn,bv=0)
    for s in(-1,1):box((0,s*.68,.08),(7.9,.24,.14),och,bv=.02);box((s*3.9,0,.08),(.24,1.6,.14),och,bv=.02)
    for i in range(60):q=R.random()*math.tau;f=math.sqrt(R.random());box((math.cos(q)*A1*f*.95,math.sin(q)*B1*f*.95,.06),(R.uniform(.05,.2),R.uniform(.05,.16),R.uniform(.04,.12)),oc2,None,(0,0,R.random()*3),.02)
    for i in range(46):q=2.3+R.uniform(-.7,.7);f=R.uniform(.98,1.10);box((math.cos(q)*A0*f,math.sin(q)*B0*f,.15),(R.uniform(.2,.7),R.uniform(.2,.6),R.uniform(.2,.55)),och if i%2 else oc2,None,(R.uniform(-.3,.3),R.uniform(-.3,.3),R.random()*3),.05)
    for x,y in((-5.2,-1.9),(5.2,-1.9),(-5.2,1.9),(5.2,1.9)):cyl((x*.98,y,0),(x*.98,y,1.5),.07,.07,boi_,n=8);box((x*.98+.28,y,1.15),(.5,.03,.7),rug,bv=0)
    flush();rend('elj',28.6,24.6,50,.30,2.4)
def tuiles(cx,cy,w,h,z,ax=0,dv=.30,st=.30):# toit de tuiles a deux pentes
    L_,S_=(w,h) if ax==0 else (h,w);n=int(L_/st)
    for s in(-1,1):
        for i in range(n):
            u=-L_/2+(i+.5)*st;v=s*S_/4;x,y=(cx+u,cy+v) if ax==0 else (cx+v,cy+u);ro=(-s*dv,0,0) if ax==0 else (0,s*dv,0);cyl0=(st*.84,S_/2+.1,.10) if ax==0 else (S_/2+.1,st*.84,.10);box((x,y,z+S_/4*math.tan(dv)),cyl0,tui,None,ro,.045)
    box((cx,cy,z+S_/2*math.tan(dv)+.04),(L_,.26,.14) if ax==0 else (.26,L_,.14),oc2,bv=.05)
def mosaique(x0,y0,x1,y1,z,st=.19,c=None):
    cs=c or (zb,rug,zj,noi);cx,cy=(x0+x1)/2,(y0+y1)/2;nx_,ny_=int((x1-x0)/st),int((y1-y0)/st)
    for i in range(nx_):
        for j in range(ny_):
            x,y=x0+(i+.5)*st,y0+(j+.5)*st;e=min(i,j,nx_-1-i,ny_-1-j);r=math.hypot((x-cx)/(x1-x0),(y-cy)/(y1-y0));a=math.atan2(y-cy,x-cx)
            m=cs[0] if e in(0,3) else cs[2] if e==1 and (i+j)%2 else (cs[1] if math.sin(a*8+r*30)>.55 else cs[2] if r<.08 else cs[0] if abs(r-.33)<.03 else cs[3] if math.sin(a*8-r*30)>.8 else mbr) if e>3 else mbr
            bloc(x,y,z-.015,z+.015,st*.93,st*.93,0,m,0)
def ej(k):
    if k==0:# villa romaine : atrium, bassin, toits de tuiles
        for sx in(-1,1):box((sx*3.75,0,.7),(2.4,7.9,1.4),bc,bv=.03);tuiles(sx*3.75,0,2.5,8.0,1.4,1)
        for sy in(-1,1):box((0,sy*3.0,.65),(5.2,1.9,1.3),bc,bv=.03);tuiles(0,sy*3.0,5.2,2.0,1.35,0)
        mosaique(-2.5,-2.0,2.5,2.0,.02);box((0,0,.06),(1.9,1.3,.10),mbr,bv=.03);box((0,0,.12),(1.6,1.0,.02),eau,bv=0)
        for x in(-2.2,-.75,.75,2.2):
            for s in(-1,1):cyl((x,s*1.75,0),(x,s*1.75,1.35),.13,.11,mbr,n=16)
    elif k==1:# maison blanche d'El Jem : terrasse, coupole, vigne
        box((0,0,.65),(9.9,7.9,1.3),bc,bv=.03);para(9.9,7.9,1.3,bc);dome(-3.1,2.0,1.3,1.25,bc,.8);voute(.6,4.5,2.4,.95,1.3,bc);chem(4.2,-3.0,1.3);pots(-4.2,-3.3,1.3,5);linge(.8,4.3,-.9,1.3);box((-2.2,-1.2,1.33),(2.4,1.5,.05),TI[0],None,(0,0,.1),0);box((-2.2,-1.2,1.36),(1.7,.9,.04),TI[1],None,(0,0,.1),0)
        for i in range(3):cyl((1.2+i*1.2,-3.2,1.3),(1.2+i*1.2,-3.2,1.75),.36,.36,mat('ctn',0x3a6a98,.5),n=22)
    elif k==2:# thermes en ruine : mosaiques a ciel ouvert, colonnes brisees
        box((0,0,-.03),(9.9,7.9,.06),sab,bv=0);mosaique(-4.4,-3.4,-.2,.6,.02,.2);mosaique(.4,-3.4,4.4,3.4,.02,.22,(zv,zb,zj,noi));mosaique(-4.4,1.2,-.2,3.4,.02,.2,(rug,zj,zb,noi));R=random.Random(8)
        def mu(x0,y0,x1,y1):
            L_=math.hypot(x1-x0,y1-y0);n=int(L_/.5);a=math.atan2(y1-y0,x1-x0)
            for i in range(n):t=(i+.5)/n;h=R.uniform(.35,1.5);bloc(x0+(x1-x0)*t,y0+(y1-y0)*t,0,h,.52,.42,a+R.uniform(-.05,.05),och if R.random()<.7 else oc2,.05)
        mu(-4.75,-3.75,4.75,-3.75);mu(-4.75,3.75,4.75,3.75);mu(-4.75,-3.75,-4.75,3.75);mu(4.75,-3.75,4.75,3.75);mu(.1,-3.7,.1,-1.6);mu(.1,.8,.1,3.7);mu(-4.7,.9,-1.6,.9)
        for x,y in((1.3,-2.4),(3.6,-2.4),(1.3,0),(3.6,0),(1.3,2.4),(3.6,2.4)):h=R.uniform(.5,2.1);cyl((x,y,0),(x,y,h),.24,.22,mbr,n=20);cyl((x,y,0),(x,y,.16),.34,.34,mbr,n=20)
        cyl((-3.2,-2.4,.24),(-1.2,-1.7,.24),.22,.22,mbr,n=18)
    else:# boutique : toit de tuiles, auvent, enseigne
        box((0,.6,.7),(9.9,6.6,1.4),bc,bv=.03);tuiles(0,.6,10.0,6.8,1.4,0,.26);[box((-4.3+i*.72,-3.35,1.12),(.72,1.5,.04),TI[(0,4)[i%2]],None,(.32,0,0),0) for i in range(13)];chem(3.4,1.8,1.9)
    flush();rend('ej%d'%k,10.2,8.2,60)
for k in range(4):
    if want('ej%d'%k):ej(k)
if want('mosq'):mosaique(-2.6,-2.6,2.6,2.6,.02,.13);[box((x,y,.02),(.3,.2,.06),och,None,(0,0,x*y),.03) for x,y in((-2.6,1.2),(2.6,-1.8),(1.4,2.6),(-1.2,-2.65))];flush();rend('mosq',5.7,5.7,66,.05,0)
if want('stat'):# statue d'empereur sur socle
    box((0,0,.45),(1.2,1.2,.9),mbr,bv=.04);box((0,0,.95),(1.35,1.35,.12),mbr,bv=.03);cyl((-.16,0,1.0),(-.13,0,1.75),.13,.16,mbr,n=16);cyl((.16,0,1.0),(.13,0,1.75),.13,.16,mbr,n=16);sph((0,0,2.05),(.34,.24,.48),mbr,n=26);sph((0,-.02,2.72),(.17,.19,.22),mbr,n=22);torus((0,-.02,2.80),.18,.04,lai,a=22,b=6);cyl((.3,0,2.3),(.62,-.5,2.75),.10,.07,mbr,n=12);cyl((-.3,0,2.3),(-.45,-.15,1.7),.10,.08,mbr,n=12);sph((-.12,.12,2.0),(.36,.22,.55),mbr,n=20);rend('stat',2.6,3.6,72,.6,1.5)
if want('sarco'):box((0,0,.4),(2.5,1.1,.8),mbr,bv=.05);[box((-1.0+i*.4,-.57,.4),(.22,.04,.5),bc2,bv=.02) for i in range(6)];box((.12,.14,.92),(2.6,1.2,.22),mbr,None,(.05,0,.09),.05);box((.12,.14,1.08),(2.0,.7,.14),mbr,None,(.05,0,.09),.06);rend('sarco',3.2,2.4,70,.45,.5)
if want('trap'):# trappe des souterrains : cadre de pierre, escalier dans le noir
    box((0,0,.10),(2.5,2.5,.2),och,bv=.05);box((0,0,.205),(1.75,1.75,.02),ngr,bv=0);[box((0,-.72+i*.26,.20-i*.0+.012),(1.6-i*.08,.20,.02),(oc2,mat('m%d'%i,(0x8a6a40,0x6c5230,0x4e3a22,0x342616,0x20170e,0x120d08)[min(5,i)],.9))[1],bv=0) for i in range(6)];[torus((s*1.05,1.0,.24),.10,.025,irn,a=16,b=6) for s in(-1,1)];rend('trap',2.8,2.8,72,.15,0)
if want('torc'):cyl((0,0,0),(0,0,.12),.4,.3,och,n=8);cyl((0,0,.12),(0,0,1.5),.07,.09,brz,n=10);cyl((0,0,1.5),(0,0,1.75),.18,.42,brz,n=20);cyl((0,0,1.74),(0,0,1.76),.36,.36,mat('brs',0xff8020,.5,emit=0xff6a10,es=9),n=20);rend('torc',1.4,2.4,72,.7,1.0)
if want('ratel'):# armes et boucliers
    for i in range(4):x=-1.0+i*.66;cyl((x,.1,.5),(x,.02,.56),.42,.42,(rug,brz,zb,rug)[i],n=30);sph((x,-.02,.6),(.13,.13,.10),brz,n=16);torus((x,.06,.54),.42,.035,brz,a=30,b=6)
    for i in range(5):cyl((-1.1+i*.5,.55,.1),(-1.0+i*.5,.45,1.7),.025,.025,boi_,n=6);cyl((-1.0+i*.5,.45,1.7),(-.99+i*.5,.44,1.95),.06,.005,ino,n=6)
    box((0,.55,.25),(2.7,.2,.5),boi_,bv=.02);rend('ratel',3.2,2.6,70,.5,.7)
if want('press'):# pressoir a olives
    cyl((0,0,0),(0,0,.35),1.5,1.5,och,n=40);cyl((0,0,.35),(0,0,.38),1.25,1.25,oc2,n=40);cyl((0,0,.3),(0,0,1.3),.16,.16,boi_,n=12)
    for s in(-1,1):cyl((s*.45,0,.85),(s*.85,0,.85),.5,.5,mbr,n=36)
    cyl((-1.3,0,.95),(2.2,0,.95),.07,.07,boi_,n=10);[sph((U_(-1,1),U_(-1,1),.42),(.09,.09,.09),alg,n=8) for _ in range(60)];rend('press',4.6,3.6,66,.45,.6)
if want('x_char'):# char de course romain a moteur
    [roue(s,-.75,r=.55,w=.16,x=.84) for s in(-1,1)];[cyl((s*.99,-.75,.55),(s*1.02,-.75,.55),.34,.34,brz,n=8) for s in(-1,1)];sph((0,-.55,.75),(.86,.95,.62),rug,n=34);sph((0,-.75,.95),(.74,.85,.52),ngr,n=30);torus((0,-.62,1.05),.80,.07,lai,a=44,b=10);box((0,.75,.62),(.75,1.5,.45),brz,bv=.12);[cyl((s*.2,.35+j*.32,.85),(s*.2,.35+j*.32,1.02),.09,.09,ino,n=14) for s in(-1,1) for j in range(3)];[cyl((s*.46,.9,.55),(s*.62,-.2,.5),.05,.06,ino,n=10) for s in(-1,1)];torus((0,1.75,.42),.36,.13,k_,rot=(0,math.pi/2,0),a=34,b=10);sph((0,1.62,.85),(.26,.42,.20),lai,n=22);[sph((s*.2,2.0,.75),(.09,.07,.09),hl,n=12) for s in(-1,1)];cyl((-.5,.55,1.15),(.5,.55,1.15),.035,.035,ino,n=10);[cyl((s*1.0,-.75,.55),(s*1.35,-.75,.55),.07,.005,ino,n=8) for s in(-1,1)];rv('x_char',4.6,2.6)
if want('x_glad'):# moto-gladiateur : bouclier, cornes de bronze, cimier rouge
    [torus((0,y,.36),.30,.10,k_,rot=(0,math.pi/2,0),a=32,b=10) for y in(-.85,.85)];[cyl((-.07,y,.36),(.07,y,.36),.22,.22,brz,n=20) for y in(-.85,.85)];sph((0,.15,.82),(.24,.46,.2),rug,n=24);box((0,-.45,.88),(.32,.7,.12),noi,bv=.06);box((0,0,.5),(.36,.7,.36),brz,bv=.08);cyl((0,.85,.95),(0,.95,1.0),.36,.34,brz,n=30);sph((0,1.0,1.0),(.12,.08,.12),hl,n=16);cyl((-.42,.55,1.12),(.42,.55,1.12),.03,.03,ino,n=10);[cyl((s*.26,.92,1.1),(s*.46,1.2,1.25),.05,.005,lai,n=10) for s in(-1,1)];[box((0,-.62-i*.07,1.02+.02*i),(.05,.07,.2),rug,bv=.01) for i in range(7)];[cyl((s*.24,-.1,.42),(s*.27,-1.15,.5),.05,.07,ino,n=12) for s in(-1,1)];rv('x_glad',2.7,1.25)
print('OK11')
