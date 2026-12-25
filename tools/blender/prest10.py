# v4.00 — Medina de Tunis : dars a patio, terrasses voutees, souk couvert, medersa, Zitouna, etals, triporteur. python3 prest10.py all|noms spp
import sys,random,math
AR=sys.argv[1:];NM='mz';SEED=1
_s=open('prest8.py').read();_h=_s[_s.index("src=open('real9.py')"):_s.index("def tanit(")];exec(_h)
if AR[0]=='all':only=None
rr=random.Random(31);U_=rr.uniform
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
def mz(k):
    if k==0:# dar a patio
        w,h=2.5,1.8;[box((sx*(w+4.95)/2,0,.6),(4.95-w,7.9,1.2),bc,bv=.03) for sx in(-1,1)];[box((0,sy*(h+3.95)/2,.6),(2*w,3.95-h,1.2),bc,bv=.03) for sy in(-1,1)];mosa(-w,-h,w,h,.02);para(9.9,7.9,1.2,bc)
        for sx in(-1,1):box((sx*(w+.12),0,1.28),(.5,2*h+.7,.16),tv,None,(0,sx*.25,0),.03)
        for sy in(-1,1):box((0,sy*(h+.12),1.28),(2*w+.7,.5,.16),tv,None,(-sy*.25,0,0),.03)
        for i in range(4):[cyl((-1.9+i*1.27,s*1.5,0),(-1.9+i*1.27,s*1.5,1.1),.10,.09,mbr,n=14) for s in(-1,1)]
        cyl((0,0,0),(0,0,.35),.72,.66,mbr,n=8);cyl((0,0,.35),(0,0,.37),.56,.56,eau,n=24);cyl((0,0,.35),(0,0,.75),.08,.08,mbr,n=10);cyl((0,0,.75),(0,0,.82),.28,.32,mbr,n=20);orange(-1.6,-.6,0,.95);orange(1.65,.65,0,.85)
        box((3.6,2.6,1.75),(1.7,1.5,1.1),bc,bv=.05);box((3.6,2.6,2.33),(1.85,1.65,.08),bc2,bv=.02);box((3.6,1.83,1.65),(.55,.05,.85),bw_,bv=.01);linge(-4.3,-2.9,-2.9,1.2);linge(-4.3,-1.0,2.9,1.2);chem(4.3,-3.1,1.2);pots(2.0,-3.35,1.2,4);box((-3.9,.2,1.24),(1.3,2.0,.05),TI[0],None,(0,0,.08),0);box((-3.9,.2,1.27),(.9,1.5,.04),TI[2],None,(0,0,.08),0)
    elif k==1:# terrasse voutee, coupoles
        box((0,0,.6),(9.9,7.9,1.2),bc,bv=.03);para(9.9,7.9,1.2,bc);[voute(-4.55,1.1,-2.6+i*1.75,.82,1.2,bc) for i in range(4)];dome(3.2,2.1,1.2,1.15,bc,.8);dome(3.2,-.6,1.2,1.0,bc,.75);cyl((3.2,2.1,1.1),(3.2,2.1,1.35),1.28,1.22,bc2,n=8)
        [box((-4.55+i*.9,-3.55,1.72),(.62,.08,.72),TI[i%7],None,(-.25,0,0),0) for i in range(9)];cyl((3.9,-2.9,1.2),(3.9,-2.9,1.9),.42,.42,mat('cit',0x3a6a98,.5,bump=.2),n=24);linge(1.5,3.2,-2.9,1.2);chem(1.7,3.2,1.2);pots(1.5,.9,1.2,2)
    elif k==2:# souk couvert : grande voute en brique, puits de lumiere, etals sous auvents rayes
        box((0,0,.5),(9.9,7.9,1.0),bc2,bv=.03);voute(-4.95,4.95,0,2.05,1.0,bq,.72,30)
        for i in range(6):x=-4.1+i*1.64;box((x,0,2.52),(.62,.62,.14),bc,bv=.02);box((x,0,2.61),(.44,.44,.04),vr,bv=0)
        for i in range(7):x=-4.75+i*1.583;V=[];F=[];N=16;[V.extend([(x-.09,-math.cos(math.pi*j/N)*2.12,1.0+math.sin(math.pi*j/N)*2.12*.72),(x+.09,-math.cos(math.pi*j/N)*2.12,1.0+math.sin(math.pi*j/N)*2.12*.72)]) for j in range(N+1)];mesh(V,[(2*j,2*j+1,2*j+3,2*j+2) for j in range(N)],bc)
        for s in(-1,1):
            box((0,s*3.05,1.03),(9.7,1.7,.06),bc,bv=0)
            for i in range(6):
                x=-4.1+i*1.64;c1=TI[(i*2+(s>0)*3)%7]
                for j in range(6):box((x-.62+j*.25,s*3.15,1.55),(.25,1.35,.03),c1 if j%2 else TI[4],None,(s*-.28,0,0),0)
                [cyl((x+q*.72,s*3.78,1.0),(x+q*.72,s*3.78,1.4),.03,.03,boi_,n=6) for q in(-1,1)]
    else:# medersa : arcs bicolores, toits de tuiles vertes
        w,h=2.9,2.0;[box((sx*(w+4.95)/2,0,.65),(4.95-w,7.9,1.3),bc,bv=.03) for sx in(-1,1)];[box((0,sy*(h+3.95)/2,.65),(2*w,3.95-h,1.3),bc,bv=.03) for sy in(-1,1)];box((0,0,.02),(2*w,2*h,.05),mbr,bv=0);[box((0,-h+.2+i*.72,.05),(2*w,.05,.02),noi,bv=0) for i in range(6)];[box((-w+.25+i*.9,0,.05),(.05,2*h,.02),noi,bv=0) for i in range(7)]
        for sx in(-1,1):
            for i in range(17):box((sx*(w+.62),-h-.5+i*.31,1.52),(1.5,.27,.10),tv,None,(0,sx*.34,0),.05)
        for sy in(-1,1):
            for i in range(20):box((-w-.0+i*.305,sy*(h+.62),1.52),(.27,1.5,.10),tv,None,(-sy*.34,0,0),.05)
        for i in range(5):
            for s in(-1,1):cyl((-2.4+i*1.2,s*1.75,0),(-2.4+i*1.2,s*1.75,1.2),.10,.09,mbr,n=14);[box((-2.4+i*1.2+q*.12,s*1.9,1.32),(.10,.3,.16),noi if q%2 else mbr,bv=0) for q in range(-4,5)]
        dome(4.0,-2.95,1.3,.85,bc,.8,8);dome(-4.0,2.95,1.3,.7,bc,.8);cyl((0,0,0),(0,0,.4),.62,.55,mbr,n=8);cyl((0,0,.4),(0,0,.42),.46,.46,eau,n=20);para(9.9,7.9,1.3,bc);[orange(sx*2.2,sy*1.1,0,.55) for sx in(-1,1) for sy in(-1,1)]
    rend('mz%d'%k,10.2,8.2,60)
for k in range(4):
    if want('mz%d'%k):mz(k)
if want('zit'):# grande mosquee Zitouna : cour de marbre, portiques, coupole nervuree, minaret carre
    box((0,-1.2,.02),(11.6,8.4,.05),mbr,bv=0);[box((-5.5+i*1.0,-1.2,.05),(.05,8.4,.02),pvt,bv=0) for i in range(12)];[box((0,-5.2+i*1.0,.05),(11.6,.05,.02),pvt,bv=0) for i in range(9)]
    for s in(-1,1):# portiques lateraux
        box((s*6.55,-.9,1.0),(1.9,9.4,2.0),bc,bv=.04);box((s*6.55,-.9,2.05),(1.8,9.2,.08),bc2,bv=.02);[cyl((s*5.45,-5.0+i*1.05,0),(s*5.45,-5.0+i*1.05,1.6),.13,.11,mbr,n=14) for i in range(9)];[box((s*5.55,-5.0+i*1.05,1.85),(.35,.2,.25),noi if i%2 else mbr,bv=.02) for i in range(9)];[box((s*5.75,-5.3+i*.34,2.12),(.8,.3,.09),tv,None,(0,s*.30,0),.04) for i in range(26)]
    for s in(-1,1):box((s*4.2,-5.75,.8),(6.6,.55,1.6),bc,bv=.04);box((s*4.2,-5.75,1.64),(6.7,.66,.08),bc2,bv=.02)
    box((0,4.6,1.1),(15.0,3.6,2.2),bc,bv=.05);para2=[box((0,2.85,2.36),(15.0,.24,.4),bc2,bv=.03),box((0,6.3,2.36),(15.0,.24,.4),bc2,bv=.03)]
    for i in range(7):
        x=-6.0+i*2.0
        if i!=3:voute(x-.85,x+.85,4.6,1.35,2.2,bc,.42);
    cyl((0,4.0,2.2),(0,4.0,2.75),1.6,1.6,bc,n=8);cyl((0,4.0,2.75),(0,4.0,3.2),1.42,1.42,mbr,n=16);dome(0,4.0,3.2,1.4,bc,.86,14,bq);[box((math.cos(a)*1.44,4.0+math.sin(a)*1.44,2.98),(.24,.24,.32),zb,None,(0,0,a),.02) for a in[i*math.tau/12 for i in range(12)]]
    dome(0,-5.7,1.65,.62,bc,.85,10,tv);[cyl((-2.4+i*.96,2.7,0),(-2.4+i*.96,2.7,1.9),.13,.11,mbr,n=14) for i in range(6)]
    x,y=-5.9,4.7;box((x,y,2.6),(2.3,2.3,5.2),mat('mnr',0xd8c49c,.9,bump=.7,bs=9,var=.35,vs=2,c2=0xa8906a),bv=.05);[box((x,y,5.25+.0),(2.55,2.55,.14),bc,bv=.02)];[box((x+a*1.18,y+b*1.18,5.5),(.2,.2,.4),bc,bv=.02) for a in(-1,-.5,0,.5,1) for b in(-1,1)];[box((x+a*1.18,y+b*1.18,5.5),(.2,.2,.4),bc,bv=.02) for a in(-1,1) for b in(-.5,0,.5)];box((x,y,5.9),(1.15,1.15,1.3),bc,bv=.04);box((x,y,6.58),(1.3,1.3,.08),zv,bv=.02);dome(x,y,6.6,.5,tv,1.2)
    for i in range(4):box((x,y-1.17,1.2+i*1.0),(1.3,.04,.6),zv if i%2 else zb,bv=.0)
    cyl((2.6,-2.6,0),(2.6,-2.6,.55),.16,.13,mbr,n=12);box((2.6,-2.6,.6),(.6,.6,.08),mbr,bv=.02);rend('zit',15.8,14.6,56,.30,1.4)
def toile(c1,c2,w=2.6,d=1.7,z=1.75):
    for j in range(8):box((-w/2+w/16+j*w/8,.35,z),(w/8,d*.72,.03),c1 if j%2 else c2,None,(.32,0,0),0)
    [cyl((s*w*.48,y,0),(s*w*.48,y,z+(.2 if y>0 else -.15)),.035,.035,boi_,n=8) for s in(-1,1) for y in(-.35,.95)]
if want('etal0'):# epices et olives
    box((0,-.45,.4),(2.7,1.15,.8),boi_,bv=.03);ep=[mat('ep%d'%i,c,1,bump=1.2,bs=60,var=.2) for i,c in enumerate((0xb83a18,0xd89a20,0x7a4a22,0x9c2a18,0x8a8a3a,0xc86a2a,0x5a3a1c,0xe0c060))]
    for i in range(8):x,y=-1.05+(i%4)*.7,-.75+(i//4)*.55;cyl((x,y,.8),(x,y,.98),.24,.28,osier if 'osier' in dir() else pi2,n=20);cyl((x,y,.98),(x,y,1.22),.25,.02,ep[i],n=20)
    toile(TI[0],TI[4]);rend('etal0',3.4,3.0,74,.45,.7)
if want('etal1'):# dinandier
    box((0,-.45,.4),(2.7,1.15,.8),boi_,bv=.03);box((0,-.45,.82),(2.7,1.15,.04),TI[3],bv=0)
    for i in range(6):x,y=-1.05+(i%3)*1.0,-.75+(i//3)*.6;cyl((x,y,.85),(x,y,.88),.30,.32,(cuv,lai)[i%2],n=30);torus((x,y,.89),.30,.02,(cuv,lai)[i%2],a=30,b=6);cyl((x,y,.88),(x,y,1.05),.10,.13,lai,n=16);cyl((x,y,1.05),(x,y,1.2),.13,.03,cuv,n=16)
    [(cyl((-1.0+i*.65,.2,1.0),(-1.0+i*.65,.2,1.35),.13,.13,mat('lv%d'%i,c,.1,emit=c,es=2.2),n=8),cyl((-1.0+i*.65,.2,1.35),(-1.0+i*.65,.2,1.5),.14,.02,lai,n=8)) for i,c in enumerate((0xe08a20,0x2a8ad0,0xc83a2a,0x3aa860))];toile(TI[1],TI[4]);rend('etal1',3.4,3.0,74,.45,.7)
if want('etal2'):# chechias, babouches et tissus
    box((0,-.45,.4),(2.7,1.15,.8),boi_,bv=.03)
    for i in range(12):x,y=-1.1+(i%6)*.44,-.82+(i//6)*.4;cyl((x,y,.8),(x,y,.98),.16,.14,rge,n=22);cyl((x,y,.98),(x+.07,y,1.0),.012,.012,noi,n=5)
    for i in range(6):box((-1.05+i*.42,.02,.92),(.34,.3,.22),TI[i%7],bv=.05)
    toile(TI[3],TI[4]);rend('etal2',3.4,3.0,74,.45,.7)
if want('tapi'):# marchand de tapis : rouleaux et tapis etales
    [box((U_(-.9,.9),U_(-.6,.5),.05+i*.05),(U_(1.6,2.2),U_(1.0,1.4),.05),TI[i%7],None,(0,0,U_(-.4,.4)),.01) for i in range(7)];[box((-.05,-.05,.40),(1.5,.9,.03),TI[2],None,(0,0,.1),0)];[box((-.05,-.05,.42),(1.0,.55,.03),TI[0],None,(0,0,.1),0)];[cyl((-1.3+i*.28,1.05,.16+(i%2)*.12),(-1.0+i*.28,2.0,.16+(i%2)*.12),.15,.15,TI[(i*3)%7],n=16) for i in range(8)];rend('tapi',4.0,4.0,66,.35,.2)
if want('jarr'):[jar(U_(-1.0,1.0),U_(-.7,.7),0,U_(.8,1.25)) for i in range(9)];[cyl((U_(-1.1,1.1),-1.0+U_(-.1,.1),0),(U_(-1.1,1.1),-1.0,.32),.18,.24,rr.choice((bw_,zv,tc)),n=18) for i in range(0)];rend('jarr',3.2,2.8,70,.5,.4)
if want('sabil'):# fontaine publique
    cyl((0,0,0),(0,0,.3),2.2,2.2,mbr,n=8);cyl((0,0,.3),(0,0,.7),1.7,1.6,zb,n=8);cyl((0,0,.7),(0,0,.76),1.75,1.75,mbr,n=8);cyl((0,0,.77),(0,0,.79),1.45,1.45,eau,n=8);cyl((0,0,.7),(0,0,1.7),.22,.16,mbr,n=16);cyl((0,0,1.7),(0,0,1.85),.6,.75,mbr,n=8);cyl((0,0,1.85),(0,0,1.87),.62,.62,eau,n=20);sph((0,0,2.1),(.15,.15,.25),lai,n=14);rend('sabil',5.0,5.0,62,.3,.8)
if want('lante'):# lanterne de rue en fer forge
    cyl((0,0,0),(0,0,.2),.3,.22,noi,n=8);cyl((0,0,.2),(0,0,2.6),.06,.05,noi,n=10);cyl((0,0,2.6),(0,0,3.1),.20,.26,mat('lg',0xffd080,.1,emit=0xffb850,es=6),n=8);cyl((0,0,3.1),(0,0,3.4),.30,.03,noi,n=8);rend('lante',1.6,3.6,70,.8,1.6)
if want('bab'):# Bab el Bhar : porte de la mer
    st=mat('stb',0xc8a878,.92,bump=.9,bs=8,var=.45,vs=2,c2=0x8c6e48)
    for s in(-1,1):box((s*2.7,0,2.0),(2.6,1.9,4.0),st,bv=.05);[box((s*2.7,-.97,.4+i*.55),(2.62,.05,.05),pvt,bv=0) for i in range(7)]
    box((0,0,3.55),(3.0,1.9,.9),st,bv=.03);N=14;[box((math.cos(math.pi*i/N)*1.42,-.98,1.85+math.sin(math.pi*i/N)*1.35),(.34,.12,.34),noi if i%2 else mbr,None,(0,-math.pi*i/N,0),.02) for i in range(N+1)]
    [box((-3.7+i*.74,q,4.25),(.44,.34,.5),st,bv=.04) for i in range(11) for q in(-.75,.75)];box((0,0,4.02),(8.0,1.2,.06),pi2,bv=0);rend('bab',8.8,7.0,60,.55,2.0)
if want('couff'):
    for x,y,k in((-.7,.2,0),(.5,.4,1),(-.1,-.6,2),(.9,-.4,3)):cyl((x,y,0),(x,y,.4),.3,.4,pi2,n=26);torus((x,y,.4),.4,.04,pi_,a=26,b=6);[sph((x+U_(-.25,.25),y+U_(-.25,.25),.42+U_(0,.08)),(.11,.11,.11),(ora,pim,alg,rge)[k],n=10) for _ in range(12)]
    rend('couff',2.8,2.4,72,.35,.2)
if want('x_mob'):# mobylette de livreur, deux couffins
    c1=mat('mbc',0x2a6a9c,.3,coat=.8);[torus((0,y,.34),.29,.07,k_,rot=(0,math.pi/2,0),a=32,b=10) for y in(-.85,.85)];[cyl((-.05,y,.34),(.05,y,.34),.24,.24,ino,n=20) for y in(-.85,.85)];cyl((0,-.8,.45),(0,.75,.72),.09,.08,c1,n=14);cyl((0,.8,.4),(0,.62,1.05),.05,.05,ino,n=10);sph((0,.1,.78),(.13,.34,.13),c1,n=22);box((0,-.35,.86),(.24,.62,.1),noi,bv=.05);cyl((-.34,.6,1.08),(.34,.6,1.08),.03,.03,noi,n=10);cyl((0,.78,.95),(0,.9,.95),.09,.10,hl,n=16);box((0,-.85,.78),(.3,.5,.05),ino,bv=.01)
    for s in(-1,1):cyl((s*.34,-.75,.35),(s*.34,-.75,.82),.18,.25,pi2,n=24);[sph((s*.34+U_(-.14,.14),-.75+U_(-.14,.14),.86),(.08,.08,.08),(ora,pim,alg)[i%3],n=8) for i in range(9)]
    rv('x_mob',2.6,1.3)
if want('x_trip'):# triporteur du souk
    c1=mat('tpc',0x2f7a56,.3,coat=.7);[roue(s,-1.0) for s in(-1,1)];torus((0,1.55,.42),.36,.12,k_,rot=(0,math.pi/2,0),a=34,b=10);box((0,-.85,.75),(1.75,2.2,.14),boi_,bv=.03);[box((s*.86,-.85,1.05),(.07,2.2,.5),c1,bv=.02) for s in(-1,1)];box((0,-1.93,1.05),(1.75,.07,.5),c1,bv=.02);box((0,.24,1.05),(1.75,.07,.5),c1,bv=.02);sph((0,.95,.85),(.52,.85,.38),c1,n=30);box((0,.55,1.2),(.6,.5,.12),noi,bv=.05);cyl((-.5,1.15,1.35),(.5,1.15,1.35),.035,.035,ino,n=10);sph((0,1.75,.95),(.14,.10,.14),hl,n=16)
    [cyl((U_(-.6,.6),-1.7+i*.33,1.0),(U_(-.6,.6)*.2+.1,-1.55+i*.33,1.22),.14,.14,TI[i%7],n=14) for i in range(5)];[sph((U_(-.65,.65),U_(-1.7,0),1.0),(.12,.12,.12),(ora,pim)[i%2],n=10) for i in range(24)];rv('x_trip',4.6,2.4)
if want('tresb'):# coffre du Bey ouvert
    box((0,0,.25),(1.1,.7,.5),boi_,bv=.05);[box((x,0,.26),(.08,.74,.54),lai,bv=.01) for x in(-.45,0,.45)];box((0,.52,.72),(1.1,.10,.55),boi_,None,(-.5,0,0),.05);[box((x,.50,.72),(.08,.13,.58),lai,None,(-.5,0,0),.01) for x in(-.45,0,.45)];sph((0,0,.44),(.48,.28,.16),lai,n=30);[cyl((x_,y_,z_),(x_+.01,y_,z_+.025),.055,.055,lai,n=14) for x_,y_,z_ in[(U_(-.45,.45),U_(-.25,.25),.50+U_(0,.12)) for _ in range(70)]];[sph((U_(-.35,.35),U_(-.2,.2),.62),(.05,.05,.05),mat('gm%d'%i,c,.1,coat=1),n=8) for i,c in enumerate((0xc01828,0x1858c0,0x18a050,0xc01828,0x1858c0))];[cyl((x_,y_,.01),(x_,y_,.03),.055,.055,lai,n=12) for x_,y_ in[(U_(-.9,.9),U_(-.75,-.4)) for _ in range(16)]];rend('tresb',2.2,2.0,90,.4,.4)
print('OK10')
