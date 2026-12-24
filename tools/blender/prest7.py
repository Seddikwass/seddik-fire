# Gorges de Selja (Lezard Rouge), Chott El Jerid (lac rose), mobilier 3D, vehicules assortis
import random,math
_s=open('prest6.py').read();_a=_s[:_s.index("for k in range(3):\n    if want('ge%d'%k):bandr(k)")];_b=_s[_s.index("k_=mat('k_'"):_s.index("def ruin(k):")];rr=random.Random(12);exec(_a);exec(_b)
rr=random.Random(21);hl=mat('hl_',0xfff2c8,.2,emit=0xffe8a0,es=5)
rr_=mat('rr_',0xa81c1a,.28,.3,coat=.8,var=.12,vs=2);cre=mat('cre',0xf0e2c0,.4,coat=.3);gd=mat('gd',0xe8b040,.22,.95);noi=mat('noi',0x15161a,.5,.3);acr=mat('acr',0x5a5e64,.4,.8,bump=.2,bs=20,var=.4,vs=4,c2=0x3a3230);roc=mat('roc',0xc06a3c,.95,bump=1.0,bs=5,var=.6,vs=1.1,c2=0x8a3c20);roc2=mat('roc2',0xdc9660,.95,bump=.8,bs=7,var=.5,vs=1.6,c2=0xb05c34);bo=mat('bo',0x9a6a3c,.75,bump=.5,bs=12,var=.5,vs=3,c2=0x5c3a1e);bo2=mat('bo2',0x6a4526,.8,bump=.5,bs=12,var=.5,vs=3,c2=0x3a2412);tol=mat('tol',0x9a5a34,.7,.4,bump=.4,bs=10,var=.6,vs=1.6,c2=0x6c6e70);pho=mat('pho',0xc8b088,.95,bump=.9,bs=14,var=.4,vs=4,c2=0x8c7a58);wd=bo2;wd2=bo
sel=mat('sel',0xfbeef0,.4,bump=.8,bs=12,var=.35,vs=3,c2=0xf0b8c4,coat=.3);cri=mat('cri',0xffb0c8,.06,coat=1,var=.4,vs=2,c2=0xfff0f6,emit=0xff6a98,es=.18);cri2=mat('cri2',0xfff2f6,.05,coat=1);blan=mat('blan',0xf6f2ea,.5);toil=mat('toil',0xe8dcc0,.85,bump=.3,bs=30);bleu=mat('bleu',0x2a6ab0,.5,var=.5,vs=2,c2=0x8a5a3a)
def rock(p,s,m,n=40,seed=0,par=None):
    r2=random.Random(seed);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4,radius=1,location=p);o=bpy.context.object;ph=[r2.random()*6 for _ in range(6)]
    for v in o.data.vertices:
        c_=v.co;k=1+.18*math.sin(c_.x*3+ph[0])*math.sin(c_.y*3.4+ph[1])+.10*math.sin(c_.x*7+ph[2]+c_.z*5)*math.sin(c_.y*8+ph[3]);z=c_.z;z=round(z*4)/4*.72+z*.28;v.co=Vector((c_.x*k*(1.06-.2*max(0,z)),c_.y*k*(1.06-.2*max(0,z)),max(-.1,min(.86,z))))
    o.scale=s;o.data.materials.append(m);[setattr(q,'use_smooth',True) for q in o.data.polygons];return o
def srf(k):
    if k==0:
        slab(10,8,mat('tu2',0xb4542c,.7,bump=.3,bs=14,var=.4,vs=3,c2=0x7a3016),None,.6) if 0 else box((0,0,-.2),(9.9,7.9,1.0),cre,bv=.12)
        for s in(-1,1):
            for i in range(16):cyl((-4.85,s*(.2+i*.24),1.35-i*.062),(4.85,s*(.2+i*.24),1.35-i*.062),.15,.15,ter,n=10)
        box((0,0,1.42),(9.8,.35,.14),cre,bv=.05);box((-2.8,0,1.3),(1.3,1.5,.9),cre,bv=.06);cyl((-2.8,-.76,1.35),(-2.8,-.8,1.35),.35,.35,blan,n=30);box((2.9,1.6,1.3),(.6,.6,1.0),ter,bv=.04);cyl((2.9,1.6,1.8),(2.9,1.6,1.84),.18,.18,noi,n=16)
    elif k==1:
        box((0,0,-.2),(9.9,7.9,1.0),bo2,bv=.05)
        for i in range(20):box((-4.7+i*.495,0,.36+.04*(i%2)),(.47,7.9,.08),tol,None,(0,rr.uniform(-.05,.05),0),bv=.01)
        for i in range(5):box((0,-3.4+i*1.7,.5),(9.8,.1,.05),irn,bv=.01)
        box((2.2,1.2,.7),(2.0,1.5,.5),bo,bv=.03);cyl((-3.2,-1.8,.4),(-3.2,-1.8,1.6),.28,.28,irn,n=20);cyl((-3.2,-1.8,1.6),(-3.2,-1.8,1.8),.42,.2,tol,n=20);box((-1.0,2.2,.5),(1.6,1.0,.05),tol,None,(0,.1,.3),bv=.01)
    else:
        box((0,0,-.2),(9.9,7.9,1.0),roc2,bv=.1)
        for i in range(26):box((0,-3.75+i*.3,.36),(9.6-rr.random()*.2,.26,.07),bo if i%3 else bo2,bv=.01)
        box((-2.5,-1.6,.8),(2.4,2.0,.7),mat('auv',0x1f6a5a,.7),bv=.05);[box((-3.5+i*.5,-1.6,1.17),(.24,2.0,.03),cre,bv=0) for i in range(5)];cyl((2.8,1.8,.4),(2.8,1.8,1.5),.75,.75,bo,n=30);[torus((2.8,1.8,z),.76,.04,irn,a=36,b=6) for z in(.6,1.0,1.4)];cyl((2.8,1.8,1.5),(2.8,1.8,1.9),.85,.05,tol,n=30)
        for i in range(4):box((1.2+i*.55,-2.6,.6),(.45,.45,.45),bo,None,(0,0,i),bv=.02)
    rend('sg%d'%k,10.4,8.6,60)
def wheels(xs,y=.95):
    for x in xs:
        for s in(-1,1):cyl((x,s*y,.45),(x,s*(y+.14),.45),.45,.45,noi,n=24)
if want('loco'):# locomotive a vapeur rouge et or, avant a droite
    box((0,0,.75),(9.4,2.3,.4),noi,bv=.06);wheels([-3.4,-2.2,-1,.2,1.4,2.8,3.8]);cyl((-.9,0,1.9),(4.1,0,1.9),.98,.98,rr_,n=60);cyl((4.1,0,1.9),(4.32,0,1.9),.98,.82,noi,n=60);sph((4.32,0,1.9),(.1,.8,.8),gd,n=36)
    for x in(-.6,.7,2.0,3.3):torus((x,0,1.9),.99,.05,gd,rot=(0,math.pi/2,0),a=54,b=8)
    cyl((3.6,0,2.7),(3.6,0,3.7),.3,.36,noi,n=30);torus((3.6,0,3.7),.38,.07,gd,a=30,b=8);cyl((1.7,0,2.7),(1.7,0,3.2),.42,.42,gd,n=30);sph((1.7,0,3.2),(.42,.42,.24),gd,n=30);cyl((.1,0,2.7),(.1,0,3.05),.34,.34,rr_,n=26);sph((.1,0,3.05),(.34,.34,.2),gd,n=26)
    box((-2.6,0,2.0),(2.7,2.35,2.2),rr_,bv=.1);box((-2.6,0,3.2),(3.1,2.65,.2),noi,bv=.08);box((-2.6,0,3.32),(2.5,2.0,.06),rr_,bv=.03)
    for s in(-1,1):[box((-3.2+i*1.2,s*1.19,2.4),(.85,.04,.85),noi,bv=.02) for i in(0,1)];box((-2.6,s*1.2,1.55),(2.5,.03,.12),gd,bv=0);box((.9,s*1.12,1.15),(5.6,.1,.12),gd,bv=.02);cyl((-1.0,s*1.2,.5),(3.0,s*1.2,.5),.07,.07,acr,n=10);cyl((3.9,s*.82,2.35),(4.25,s*.82,2.35),.16,.19,gd,n=20);discm=cyl((4.26,s*.82,2.35),(4.28,s*.82,2.35),.16,.16,hl,n=20)
    cyl((4.1,0,3.0),(4.5,0,3.0),.24,.28,gd,n=24);cyl((4.5,0,3.0),(4.53,0,3.0),.25,.25,hl,n=24);box((-4.35,0,1.6),(.9,2.1,1.5),noi,bv=.05);[sph((-4.35+rr.uniform(-.35,.35),rr.uniform(-.85,.85),2.35),(.22,.2,.16),noi,n=8) for _ in range(26)]
    mesh([(4.7,-1.15,.75),(4.7,1.15,.75),(5.5,0,.15),(4.7,-1.15,.1),(4.7,1.15,.1)],[(0,1,2),(3,2,4),(0,2,3),(1,4,2)],acr)
    rend('loco',11.6,5.4,60,.55,1.2)
if want('wagon'):# voiture beylicale
    box((0,0,.75),(9.2,2.3,.35),noi,bv=.05);wheels([-3.4,-2.5,2.5,3.4]);box((0,0,1.9),(9.0,2.4,2.0),rr_,bv=.12);box((0,0,3.0),(9.3,2.7,.22),cre,bv=.1);box((0,0,3.14),(8.8,1.5,.16),cre,bv=.08);[box((-3.6+i*1.8,0,3.26),(.8,.5,.12),acr,bv=.03) for i in range(5)];[cyl((-3.6+i*1.03,s*1.05,3.12),(-3.6+i*1.03,s*1.05,3.17),.1,.1,gd,n=12) for i in range(8) for s in(-1,1)]
    for s in(-1,1):[box((-3.9+i*1.12,s*1.21,2.25),(.8,.04,.8),mat('vit',0x2a3a44,.08,.3,coat=1),bv=.03) for i in range(8)];[box((-3.9+i*1.12,s*1.22,2.7),(.86,.03,.08),gd,bv=0) for i in range(8)];box((0,s*1.22,1.55),(8.8,.03,.1),gd,bv=0);box((0,s*1.22,1.05),(8.8,.03,.07),gd,bv=0)
    rend('wagon',10,5.0,60,.55,1.2)
if want('benne'):# wagon de mine
    box((0,0,.75),(5.8,2.1,.3),noi,bv=.04);wheels([-1.9,1.9]);mesh([(-2.4,-.8,.9),(2.4,-.8,.9),(2.4,.8,.9),(-2.4,.8,.9),(-2.9,-1.2,2.2),(2.9,-1.2,2.2),(2.9,1.2,2.2),(-2.9,1.2,2.2)],[(0,3,2,1),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],tol);[box((0,s*1.2,2.2),(5.9,.12,.12),irn,bv=.02) for s in(-1,1)];[box((s*2.9,0,2.2),(.12,2.4,.12),irn,bv=.02) for s in(-1,1)];sph((0,0,1.9),(2.7,1.1,.75),pho,n=40)
    for i in range(70):x,y=rr.uniform(-2.5,2.5),rr.uniform(-1,1);s=.1+rr.random()*.2;box((x,y,2.0+.6*max(0,1-(x/2.7)**2-(y/1.1)**2)**.5),(s,s,s),pho if i%6 else gd,None,(rr.random()*3,rr.random()*3,0),bv=.02)
    rend('benne',6.6,4.2,60,.55,1.0)
def mesa(k):
    L=[((0,0,0),(4.6,3.0,3.2),3),((-3.4,.8,0),(2.2,1.9,2.2),4),((3.6,-.7,0),(2.3,1.7,1.8),5)] if k==0 else [((0,0,0),(2.6,2.4,4.2),7),((1.9,-1.2,0),(1.4,1.2,1.8),8),((-1.9,.9,0),(1.5,1.2,2.4),9)]
    for p,s,sd in L:
        rock(p,s,roc,seed=sd)
        for t in(.28,.5,.72):o=rock((p[0],p[1],p[2]),(s[0]*(1.05-.1*t),s[1]*(1.05-.1*t),.16),roc2,seed=sd);o.location.z=s[2]*t
    for i in range(46):a=rr.random()*6.28;q=(4.6 if k==0 else 2.9)*rr.uniform(.95,1.25);s=.1+rr.random()**2*.45;rock((math.cos(a)*q,math.sin(a)*q*.7,0),(s,s*.8,s*.7),roc,seed=i)
    leaves([((-2.6 if k==0 else -1.2,-2.4,.2),.6),((2.6 if k==0 else 1.7,-2.0,.2),.5),((.5,-.8,(2.8 if k==0 else 3.7)),.5)],700,.13);rend('mesa%d'%k,13 if k==0 else 7.6,10 if k==0 else 9.6,44,.5,1.3)
for k in(0,1):
    if want('mesa%d'%k):mesa(k)
if want('cheval'):# chevalement de mine
    for s in(-1,1):
        for t in(-1,1):cyl((s*1.7,t*1.3,0),(s*.55,t*.6,6.0),.17,.13,bo2,n=10)
        for z,q in((1.4,1.42),(3.0,1.12),(4.6,.82)):cyl((s*q,-1.15+z*.11,z),(s*q,1.15-z*.11,z),.1,.1,bo,n=8);cyl((-q,s*(1.15-z*.11),z),(q,s*(1.15-z*.11),z),.1,.1,bo,n=8)
        cyl((-1.5,s*1.2,.3),(1.1,s*.95,3.0),.07,.07,bo,n=8);cyl((1.5,s*1.2,.3),(-1.1,s*.95,3.0),.07,.07,bo,n=8)
    box((0,0,6.05),(1.9,1.9,.18),bo,bv=.02)
    for s in(-1,1):torus((s*.45,0,6.9),.85,.08,irn,rot=(0,math.pi/2,0),a=40,b=8);[box((s*.45,0,6.9),(.07,1.6,.06),irn,None,(a,0,0),bv=0) for a in(0,.785,1.57,2.36)]
    cyl((0,0,6.9),(0,1.9,.6),.03,.03,noi,n=6);box((0,3.0,.8),(2.6,1.6,1.6),bo,bv=.04);box((0,3.0,1.7),(3.0,2.0,.12),tol,None,(.1,0,0),bv=.02);cyl((0,0,-.05),(0,0,.05),1.3,1.3,noi,n=36);rend('cheval',5.6,11.6,56,.72,2.6)
if want('citer'):# chateau d'eau
    for i in range(6):a=i*1.047;cyl((math.cos(a)*1.35,math.sin(a)*1.35,0),(math.cos(a)*1.15,math.sin(a)*1.15,3.6),.12,.12,bo2,n=8);cyl((math.cos(a)*1.3,math.sin(a)*1.3,.4),(math.cos(a+1.047)*1.2,math.sin(a+1.047)*1.2,3.0),.05,.05,bo,n=6)
    cyl((0,0,3.6),(0,0,6.0),1.65,1.55,bo,n=40);[torus((0,0,z),1.62,.05,irn,a=44,b=6) for z in(3.9,4.8,5.7)];cyl((0,0,6.0),(0,0,7.0),1.85,.08,tol,n=40);cyl((1.5,-.4,4.0),(2.9,-1.0,3.0),.13,.13,irn,n=12);rend('citer',5.0,9.0,58,.7,2.6)
if want('tnt'):
    for x,y,z in((0,0,.4),(1.1,.1,.4),(.5,.9,.4),(.5,.3,1.2)):box((x,y,z),(.95,.8,.75),mat('cai',0xb8803c,.7,bump=.4,bs=14,var=.4,vs=3,c2=0x80501e),None,(0,0,rr.uniform(-.2,.2)),bv=.03);box((x,y-.41,z),(.5,.02,.35),rr_,bv=0)
    for i in range(5):cyl((-1.1+i*.17,-.8,.12),(-1.0+i*.17,-.1,.12),.09,.09,rr_,n=12)
    cyl((-1.2,.9,0),(-1.2,.9,.9),.36,.36,bo,n=22);[torus((-1.2,.9,z),.37,.03,irn,a=24,b=6) for z in(.2,.7)];rend('tnt',3.8,3.4,70,.5,.5)
if want('tas'):# phosphate et wagonnet
    sph((0,.3,0),(2.4,1.8,1.7),pho,n=40)
    for i in range(130):a=rr.random()*6.28;q=rr.random()**.5*2.5;s=.08+rr.random()*.22;box((math.cos(a)*q,.3+math.sin(a)*q*.75,1.6*max(0,1-(q/2.4)**2)**.5),(s,s,s),pho if i%9 else gd,None,(rr.random()*3,rr.random()*3,0),bv=.02)
    box((1.6,-1.5,.8),(1.7,1.0,.8),tol,None,(0,0,.2),bv=.05);sph((1.6,-1.5,1.15),(.75,.42,.3),pho,n=20);[cyl((1.6+q*.5,-2.0+q*.1,.25),(1.6+q*.5,-1.9+q*.1,.25),.25,.25,noi,n=16) for q in(-1,1)];cyl((-1.7,-1.4,.1),(-.6,-1.0,1.3),.05,.05,bo,n=6);rend('tas',6.0,4.8,62,.5,.6)
if want('quai'):# quai de gare
    box((0,0,.3),(12,2.6,.6),mat('qu',0xc8b496,.9,bump=.4,bs=8,var=.4,vs=2),bv=.05);box((0,-1.2,.62),(12,.2,.03),cre,bv=0);[cyl((x,.6,.6),(x,.6,2.9),.08,.08,rr_,n=10) for x in(-4.5,-1.5,1.5,4.5)];box((0,.6,3.0),(10.4,1.9,.12),mat('mrq',0x7a1a18,.5,coat=.3),bv=.03);[box((-5+i*.7,-.36,2.93),(.35,.05,.28),cre,bv=.02) for i in range(15)];[box((x,-.2,.85),(1.6,.5,.1),bo,bv=.02) for x in(-3,3)];rend('quai',12.6,5.4,50,.5,1.2)
# ---- Chott
def crf(k):
    if k==0:
        box((0,0,-.2),(9.9,7.9,1.0),sel,bv=.25)
        for i in range(30):
            y=-3.7+i*.255;box((0,y,.34+.02*(i%2)),(9.3,.2,.06),mat('ros',0xc8a468,.9,bump=.5,bs=20,var=.5,vs=5,c2=0x8a6a38),None,(0,0,rr.uniform(-.006,.006)),bv=.02)
        for x in(-3.6,0,3.6):cyl((x,-3.8,.45),(x,3.8,.45),.09,.09,bo2,n=8)
        sph((2.4,1.6,.4),(1.2,1.2,.9),sel,n=36);cyl((2.4,1.6,1.2),(2.4,1.6,1.5),.12,.04,gd,n=10)
    elif k==1:
        box((0,0,-.2),(9.9,7.9,1.0),blan,bv=.15)
        for i in range(3):
            for j in range(3):box((-3.1+i*3.1,-2.3+j*2.3,.75),(2.7,1.7,.08),mat('pv_',0x14285a,.08,.4,coat=1),None,(.25,0,0),bv=.02);[box((-3.1+i*3.1-1.0+q*.67,-2.3+j*2.3,.8),(.03,1.66,.03),fer if 'fer' in globals() else acr,None,(.25,0,0),bv=0) for q in range(4)]
    else:
        for i in range(18):
            x=-4.6+i*.54;c_=mat('tn%d'%(i%4),(0x4a2a1c,0xe8d8b8,0xb03040,0x2a2420)[i%4],.95,bump=.4,bs=26)
            mesh([(x,-3.9,.0),(x+.55,-3.9,.0),(x+.55,0,1.7+.25*math.cos(x*1.4)),(x,0,1.7+.25*math.cos((x-.5)*1.4)),(x+.55,3.9,.0),(x,3.9,.0)],[(0,1,2,3),(3,2,4,5)],c_)
        [cyl((x,0,0),(x,0,2.1),.07,.07,bo2,n=8) for x in(-3,0,3)]
    rend('cj%d'%k,10.4,8.6,60)
for k in range(3):
    if want('sg%d'%k):srf(k)
    if want('cj%d'%k):crf(k)
if want('chalut'):# chalutier echoue sur le sel
    g=empty('e',(0,0,0),.0);g.rotation_euler=(.12,0,.05);S_=[]
    for i in range(15):
        t=i/14;x=-5.2+10.6*t;w=1.75*(1-max(0,(t-.55)/.45)**2.2)*(.82+.18*min(1,t*5));S_.append((x,max(.04,w),1.9+1.2*max(0,t-.6)**1.4*2.2))
    V=[];F=[]
    for x,w,h in S_:V+=[(x,-w,h),(x,-w*.75,.7),(x,0,.0),(x,w*.75,.7),(x,w,h)]
    for i in range(14):
        for j in range(4):a=i*5+j;F.append((a,a+1,a+6,a+5))
    F.append((0,4,3,2,1));o=mesh(V,F,bleu);o.parent=g;D=[(x,-w*.93,h-.35) for x,w,h in S_]+[(x,w*.93,h-.35) for x,w,h in S_[::-1]];o=mesh(D,[tuple(range(len(D)))],bo);o.parent=g
    for i in range(14):
        for s in(-1,1):cyl((S_[i][0],s*S_[i][1],S_[i][2]),(S_[i+1][0],s*S_[i+1][1],S_[i+1][2]),.1,.1,rou,g,8)
    box((-2.7,0,2.5),(2.6,1.9,1.9),blan,g,bv=.08);box((-2.7,0,3.5),(3.0,2.2,.14),bleu,g,bv=.04);[box((-3.4+i*.75,-.97,2.8),(.5,.04,.55),noi,g,bv=.02) for i in range(3)];box((-1.38,0,2.8),(.04,1.5,.6),noi,g,bv=.02);cyl((-3.4,0,3.5),(-3.4,0,4.7),.28,.3,rou,g,20);cyl((1.0,0,1.6),(1.4,.1,6.4),.1,.06,bo2,g,10);cyl((1.2,0,3.0),(3.6,.3,4.4),.06,.05,bo2,g,8);cyl((1.4,.1,6.3),(5.0,0,3.0),.018,.018,noi,g,5);cyl((1.4,.1,6.3),(-2.6,0,3.6),.018,.018,noi,g,5)
    box((1.9,.1,1.6),(1.6,1.0,.16),noi,g,bv=.02);[sph((rr.uniform(-5.6,5.6),s*rr.uniform(1.5,2.5),0),(rr.uniform(.4,1.0),rr.uniform(.3,.6),rr.uniform(.2,.5)),sel,n=16) for _ in range(16) for s in(-1,1)];rend('chalut',13,10,50,.6,1.6)
def crystal(p,h,r,ax,m):
    p=Vector(p);d=Vector(ax).normalized();u=d.cross(Vector((0,.3,1))).normalized();w=d.cross(u);vs=[];n=6
    for t,q in((0,1),(.72,.86)):vs+=[p+d*h*t+(u*math.cos(i/n*math.tau)+w*math.sin(i/n*math.tau))*r*q for i in range(n)]
    vs.append(p+d*h);mesh(vs,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[(n+i,n+(i+1)%n,2*n) for i in range(n)],m)
if want('crisel'):
    sph((0,0,-.1),(1.9,1.5,.5),sel,n=30)
    for i in range(20):a=rr.random()*6.28;q=rr.random()**.6*1.25;crystal((math.cos(a)*q,math.sin(a)*q*.8,.1),rr.uniform(.9,2.8)*(1.2-q*.4),rr.uniform(.18,.38),(math.cos(a)*q*.55,math.sin(a)*q*.5,1),cri if i%3 else cri2)
    rend('crisel',5.0,5.0,70,.6,1.0)
if want('flam'):# flamants roses
    fl_=mat('fl_',0xff7a9a,.6,var=.3,vs=5,c2=0xffc0cc);fl2=mat('fl2',0xe83a5c,.6)
    for i,(x,y,a) in enumerate(((0,0,.3),(1.6,.5,2.2),(-1.5,.7,-.6),(.5,1.6,1.4),(-.8,-1.1,3.0),(1.5,-1.0,.0))):
        g=empty('f',(x,y,0),a);sph((0,0,1.5),(.3,.52,.28),fl_,g,24);sph((0,.42,1.52),(.18,.32,.14),fl2,g,16);[cyl((s*.1,.05,1.4),(s*.1,.05,0),.028,.024,fl2,g,6) for s in(-1,1)];N=[Vector((0,-.4,1.6)),Vector((0,-.75,1.85)),Vector((.06,-.72,2.25)),Vector((.05,-.45,2.5)),Vector((.0,-.62,2.72)),Vector((0,-.85,2.62))];[cyl(p,q,.065,.06,fl_,g,10) for p,q in zip(N,N[1:])];sph((0,-.88,2.62),(.09,.15,.09),fl_,g,14);cyl((0,-1.0,2.6),(0,-1.12,2.42),.05,.02,noi,g,8)
    rend('flam',5.4,5.6,70,.6,1.0)
if want('selpyr'):
    for x,y,s in((0,0,1.6),(2.0,.6,1.1),(-1.9,.5,1.2),(.6,-1.4,.9)):cyl((x,y,0),(x,y,s*1.1),s,.04,sel,n=26);sph((x,y,.05),(s*1.05,s*1.05,.18),sel,n=24)
    box((-1.4,-1.4,.5),(.9,.6,.4),bo,None,(0,0,.4),bv=.04);cyl((-.9,-1.2,.1),(.3,-.4,1.2),.04,.04,bo2,n=6);rend('selpyr',6.4,4.8,62,.5,.6)
if want('montg'):# montgolfiere rose posee
    for i in range(20):
        a0,a1=i/20*math.tau,(i+1)/20*math.tau;c_=mat('mg%d'%(i%4),(0xf2557a,0xfff0e0,0xf2a03c,0xfff0e0)[i%4],.5,coat=.3);V=[];n=14
        for j in range(n+1):
            t=j/n;ph=-1.25+t*2.82;R_=3.0*math.cos(ph) if ph<1.56 else .02;z=5.4+3.2*math.sin(ph);V+=[(math.cos(a0)*R_,math.sin(a0)*R_,z),(math.cos(a1)*R_,math.sin(a1)*R_,z)]
        mesh(V,[(2*j,2*j+1,2*j+3,2*j+2) for j in range(n)],c_)
    [cyl((s*.5,t*.5,1.0),(s*.85,t*.85,2.5),.025,.025,noi,n=5) for s in(-1,1) for t in(-1,1)];box((0,0,.6),(1.3,1.3,1.0),bo,bv=.08);rend('montg',7.0,10.4,58,.55,3.6)
if want('helios'):# tour solaire et miroirs
    cyl((0,0,0),(0,0,6.2),.6,.38,blan,n=30);cyl((0,0,6.2),(0,0,7.4),.62,.62,noi,n=30);cyl((0,0,6.45),(0,0,7.15),.64,.64,mat('hlo',0xfff0b0,.3,emit=0xffd060,es=7),n=30);cyl((0,0,7.4),(0,0,7.6),.7,.7,blan,n=30)
    for q,n in((3.4,12),(5.0,18)):
        for i in range(n):a=i/n*math.tau+q;x,y=math.cos(a)*q,math.sin(a)*q;g=empty('h',(x,y,0),a+math.pi/2);cyl((0,0,0),(0,0,.7),.06,.06,acr,g,8);box((0,0,.85),(1.15,.8,.06),mat('mir',0xc8e0f0,.02,1,coat=1),g,(.55,0,0),bv=.02);box((0,.02,.82),(1.2,.85,.05),blan,g,(.55,0,0),bv=.02)
    rend('helios',12.4,14,46,.5,1.6)
if want('cotes'):# squelette du grand serpent
    os_=mat('os_',0xf0e4d0,.6,bump=.3,bs=10,var=.4,vs=2,c2=0xc8b090);pr=None
    for i in range(16):
        t=i/15;x=-6+11*t;y=math.sin(t*5)*1.0;p=Vector((x,y,.5));sph(p,(.42,.36,.36),os_,n=16);h=2.0*math.sin(t*2.7+.35)
        if pr:cyl(pr,p,.22,.22,os_,n=10)
        pr=p
        for s in(-1,1):
            q0=p
            for j in range(7):b=(j+1)/7*2.3;q1=p+Vector((.1*j,s*math.sin(b)*h*.95,(1-math.cos(b))*h*.62));cyl(q0,q1,.13-.012*j,.12-.012*j,os_,n=8);q0=q1
    g=empty('c',(5.9,-.6,.6),-.3);sph((0,0,.3),(1.2,.85,.6),os_,g,30);sph((1.1,0,.1),(.9,.55,.36),os_,g,24);[sph((.35,s*.55,.6),(.3,.22,.2),noi,g,14) for s in(-1,1)];[cyl((1.0+j*.22,s*.45,.0),(1.02+j*.22,s*.5,-.4),.07,.01,blan,g,6) for j in range(4) for s in(-1,1)];rend('cotes',15.4,7.4,44,.5,.9)
if want('serp'):# le serpent de sel, gueule ouverte, vu de dessus (jaillit du sol)
    pe=mat('pe',0xd86a7c,.45,bump=.8,bs=9,var=.5,vs=2.5,c2=0x8a2a48,coat=.4);pe2=mat('pe2',0xffd8d0,.4,bump=.4,bs=9);gu=mat('gu',0x7a0c20,.25,coat=1);dn=mat('dn',0xfff6e0,.2,coat=.8);oe=mat('oe',0xffe040,.1,emit=0xffc810,es=5)
    for i in range(26):a=i/26*math.tau;q=3.7+rr.uniform(-.3,.4);rock((math.cos(a)*q,math.sin(a)*q,0),(rr.uniform(.5,.9),rr.uniform(.4,.7),rr.uniform(.4,.9)),sel,seed=i)
    for i in range(9):z=.2+i*.42;torus((math.sin(i*.4)*.25,0,z),2.35-.03*i,.42,pe if i%2 else pe2,a=60,b=14)
    c0=Vector((math.sin(3.4)*.25,0,4.1));cyl((c0.x,0,3.6),(c0.x,0,3.9),1.9,2.2,gu,n=60);torus((c0.x,0,4.2),2.35,.5,pe,a=60,b=16);sph((c0.x,0,3.5),(1.9,1.9,.7),noi,n=40)
    for R_,n,l in((2.05,22,1.0),(1.6,16,.8)):
        for i in range(n):a=i/n*math.tau+R_;d=Vector((math.cos(a),math.sin(a),0));p=c0+d*R_;cyl(p,p-d*l*.85+Vector((0,0,.35)),.17,.015,dn,n=8)
    for i in range(6):a=i/6*math.tau+.3;sph(c0+Vector((math.cos(a)*2.72,math.sin(a)*2.72,.25)),(.26,.26,.22),oe,n=16);sph(c0+Vector((math.cos(a)*2.8,math.sin(a)*2.8,.42)),(.1,.1,.08),noi,n=10)
    for i in range(12):a=i/12*math.tau;d=Vector((math.cos(a),math.sin(a),0));cyl(c0+d*2.7,c0+d*3.5+Vector((0,0,-.2)),.26,.03,cri,n=6)
    rend('serp',9.4,9.4,54,.12,1.0)
# ---- mobilier, vu exactement de dessus (il est tourne dans le jeu) ; 10 px du jeu = 1 unite
def fu(n,w,h,px=30):rend('m_'+n,w/10+.5,h/10+.5,px,.0005,0)
so.rotation_euler=(-.45,-.5,0) if False else so.rotation_euler
bl_=mat('blg',0x1e5aa8,.85,bump=.4,bs=30,var=.25,vs=4);cou=[mat('co%d'%i,c,.85,bump=.5,bs=34,var=.25,vs=4) for i,c in enumerate((0xc8402c,0x2a6aa8,0xe0a030,0x2f7a5a,0x8a3a6a))];nx=mat('nx',0x8a5a32,.45,bump=.25,bs=10,var=.4,vs=2.4,c2=0x5e3818,coat=.3);cla=mat('cla',0xc89a62,.5,bump=.2,bs=10,var=.35,vs=2.4,c2=0xa87a44,coat=.2);bln=mat('bln',0xf6f3ec,.8,bump=.3,bs=8);ino=mat('ino',0xc8ccd0,.2,.95);mbl=mat('mbl',0xe8e4dc,.15,bump=.02,var=.3,vs=3,c2=0xb8b4ac,coat=1);ver=mat('ver',0x5a6644,.6,.2,var=.3,vs=3);ecr=mat('ecr',0x3a9ae0,.2,emit=0x3a9ae0,es=1.6)
if want('m_sofa'):
    box((0,0,.25),(10.6,2.4,.5),nx,bv=.12);box((0,1.0,.75),(10.6,.55,1.1),cou[0],bv=.25);[box((s*4.95,-.1,.6),(.65,2.3,.8),cou[0],bv=.25) for s in(-1,1)]
    for i in range(3):box((-3.05+i*3.05,-.25,.62),(2.95,1.85,.55),cou[0],bv=.22)
    for i,x in enumerate((-4.0,-1.5,1.6,4.0)):box((x,.45,1.05),(1.25,.5,1.0),cou[(i%4)+1],None,(-.5,0,rr.uniform(-.2,.2)),bv=.22)
    fu('sofa',110,26)
if want('m_meida'):
    cyl((0,0,.0),(0,0,.5),.9,1.0,nx,n=36);cyl((0,0,.5),(0,0,.62),1.28,1.28,cla,n=50);torus((0,0,.6),1.26,.05,gd,a=46,b=8);cyl((0,0,.62),(0,0,.66),.85,.85,gd,n=40);sph((0,.1,.95),(.27,.27,.26),ino,n=22);cyl((.2,.1,.95),(.55,.2,1.15),.06,.04,ino,n=10);sph((0,.1,1.2),(.07,.07,.07),gd,n=10)
    for a in(3.6,4.7,5.8):cyl((math.cos(a)*.55,math.sin(a)*.55,.66),(math.cos(a)*.55,math.sin(a)*.55,.92),.11,.13,mat('teh',0xb85a14,.05,coat=1),n=16)
    fu('meida',26,26,40)
def lit(k):
    box((0,0,.25),(5.0,6.8,.5),nx,bv=.08);box((0,3.25,.8),(5.1,.3,1.5),nx,bv=.08);box((0,-.1,.62),(4.7,6.4,.5),bln,bv=.2);box((0,-1.15,.86),(4.85,4.3,.24),cou[1+k*2],bv=.12);box((0,.85,.99),(4.85,.75,.12),bln,bv=.06)
    for i in range(7):box((0,-3.1+i*.55,.985),(4.7,.09,.02),(cou[2] if k==0 else bln),bv=0)
    for s in(-1,1):box((s*1.12,2.2,1.0),(1.9,1.15,.4),bln,None,(.1,0,rr.uniform(-.06,.06)),bv=.2)
    box((.2,1.6,1.15),(1.1,.7,.3),cou[2],None,(.1,0,.2),bv=.14);fu('lit%d'%k,52,70)
for k in(0,1):
    if want('m_lit%d'%k):lit(k)
if want('m_armoi'):box((0,0,1.6),(4.6,1.8,3.2),nx,bv=.06);box((0,-.86,1.6),(.05,.1,3.0),noi,bv=0);box((-1.3,.1,3.3),(1.4,.9,.35),mat('val',0x7a4a28,.6),bv=.08);cyl((1.2,.1,3.2),(1.2,.1,3.75),.38,.26,ter,n=22);fu('armoi',48,20)
if want('m_cuis'):
    box((0,0,.85),(7.2,2.0,1.7),cla,bv=.04);box((0,0,1.75),(7.35,2.1,.14),mbl,bv=.04);box((-2.3,0,1.83),(1.7,1.3,.05),ino,bv=.04);box((-2.3,0,1.84),(1.4,1.0,.06),noi,bv=.1);cyl((-2.3,.8,1.8),(-2.3,.8,2.2),.06,.06,ino,n=8);cyl((-2.3,.8,2.2),(-2.3,.25,2.2),.05,.05,ino,n=8);box((1.3,0,1.84),(1.9,1.6,.06),noi,bv=.04)
    for x in(.85,1.75):
        for y in(-.4,.4):torus((x,y,1.89),.26,.05,irn,a=20,b=6)
    cyl((1.75,.4,1.9),(1.75,.4,2.35),.4,.4,rr_,n=26);cyl((1.75,.4,2.35),(1.75,.4,2.4),.42,.42,rr_,n=26);sph((1.75,.4,2.45),(.09,.09,.08),noi,n=10);cyl((3.0,.2,1.8),(3.0,.2,1.95),.35,.45,por,n=24);[sph((3.0+math.cos(i*1.6)*.18,.2+math.sin(i*1.6)*.18,2.02),(.17,.17,.16),(ora,pim,yel,gfeu)[i%4],n=12) for i in range(4)];box((-.4,-.2,1.86),(.9,.6,.07),bo,bv=.03);box((-.4,-.2,1.92),(.55,.12,.05),pate,bv=.02);fu('cuis',74,22,34)
if want('m_tv'):box((0,0,.4),(4.4,1.2,.8),nx,bv=.05);box((0,.2,1.5),(3.7,.14,1.7),noi,bv=.03);box((0,.11,1.5),(3.5,.03,1.5),ecr,bv=0);box((1.5,-.3,.88),(.8,.5,.14),noi,bv=.03);fu('tv',46,14)
if want('m_pote'):
    cyl((0,0,0),(0,0,.8),.42,.56,ter,n=30);torus((0,0,.8),.55,.07,ter,a=30,b=8);leaves([((0,0,.9+i*.16),.55-.05*i) for i in range(6)],520,.24);fu('pote',18,18,44)
if want('m_rayon'):
    box((0,0,1.0),(10.8,1.5,2.0),acr,bv=.03);box((0,0,2.0),(10.9,1.6,.08),ino,bv=.02)
    for i in range(27):
        for s in(-1,1):x=-5.1+i*.392;c_=(rr_,yel,gfeu,enam,por,ora,mat('vio',0x7a3a9a,.4))[rr.randrange(7)];(cyl((x,s*.4,2.05),(x,s*.4,2.45),.16,.16,c_,n=14) if (i//3+(s>0))%2 else box((x,s*.4,2.3),(.33,.5,.5),c_,bv=.03))
    fu('rayon',110,16,34)
if want('m_caisse'):box((0,0,.85),(6.8,1.8,1.7),nx,bv=.05);box((0,0,1.75),(7.0,2.0,.1),mbl,bv=.04);box((1.3,.1,2.0),(1.3,1.0,.45),noi,bv=.05);box((1.3,.25,2.3),(1.1,.1,.5),ecr,None,(-.5,0,0),bv=.02);cyl((-2.3,0,1.8),(-2.3,0,2.4),.32,.32,mat('boc',0xd8e8f0,.04,coat=1),n=22);[sph((-2.3+rr.uniform(-.2,.2),rr.uniform(-.2,.2),2.42),(.1,.1,.1),(rr_,yel,gfeu)[i%3],n=8) for i in range(9)];box((-.6,-.3,1.84),(.9,.6,.08),mat('jou',0xf0ece0,.9),bv=.01);fu('caisse',70,20,34)
if want('m_frigo'):box((0,0,1.4),(2.9,2.3,2.8),bln,bv=.08);box((0,.2,2.82),(2.5,1.5,.05),mat('vfr',0x9adcf0,.03,coat=1),bv=.02);[cyl((-.95+i*.38,.2+(j-.5)*.6,2.84),(-.95+i*.38,.2+(j-.5)*.6,2.9),.14,.14,(rr_,ora,gfeu,enam)[(i+j)%4],n=12) for i in range(6) for j in(0,1)];box((0,-.95,2.83),(2.6,.25,.06),rr_,bv=.02);fu('frigo',30,24,36)
if want('m_fruit'):
    box((0,0,.3),(2.3,1.7,.6),bo,bv=.03);[box((0,s*.82,.65),(2.35,.1,.16),bo2,bv=.02) for s in(-1,1)];[box((s*1.14,0,.65),(.1,1.7,.16),bo2,bv=.02) for s in(-1,1)]
    for i in range(6):
        for j in range(4):sph((-.92+i*.37,-.58+j*.38,.72+rr.random()*.08),(.19,.19,.18),(ora if i<3 else rr_),n=14)
    fu('fruit',24,18,44)
if want('m_couch'):box((0,0,.35),(2.8,6.4,.2),ver,bv=.05);[cyl((s*1.35,t*3.1,0),(s*1.35,t*3.1,1.2),.08,.08,acr,n=10) for s in(-1,1) for t in(-1,1)];box((0,0,.6),(2.6,6.1,.35),mat('kak',0x7a7f58,.9,bump=.4,bs=24,var=.3,vs=4),bv=.14);box((0,2.45,.88),(1.9,.95,.3),bln,bv=.14);box((0,-2.1,.84),(2.65,1.5,.16),mat('kk2',0x565c3c,.9,bump=.4,bs=24),bv=.06);fu('couch',30,66)
if want('m_casier'):box((0,0,1.6),(6.8,1.4,3.2),ver,bv=.04);[box((-3.4+i*1.36,-.1,3.21),(.04,1.3,.03),noi,bv=0) for i in range(6)];sph((-1.8,.1,3.4),(.45,.5,.32),ver,n=22);box((1.4,.1,3.35),(1.2,.7,.3),mat('sak',0x6a6a44,.9,bump=.4,bs=20),bv=.1);fu('casier',70,16)
if want('m_carte'):
    box((0,0,.8),(6.2,4.2,.16),nx,bv=.04);box((0,0,.9),(5.6,3.6,.03),mat('mer',0x5a9ac0,.8),bv=0);sph((.3,0,.9),(1.9,1.2,.05),mat('ile',0xd8c890,.9,bump=.4,bs=8,var=.6,vs=1.5,c2=0x7a9a50),n=30)
    for x,y,c_ in((.6,.3,rr_),(-.8,-.2,enam),(1.4,-.4,rr_),(-.1,.7,yel)):cyl((x,y,.95),(x,y,1.3),.025,.025,noi,n=6);sph((x,y,1.35),(.11,.11,.11),c_,n=10)
    box((-2.2,1.2,1.0),(.9,.6,.2),noi,bv=.03);cyl((2.1,1.2,.92),(2.1,1.2,1.3),.18,.18,por,n=16);box((2.0,-1.2,.96),(.12,1.2,.06),ino,None,(0,0,.6),bv=0);fu('carte',64,44,32)
if want('m_munit'):box((0,0,.45),(2.1,1.3,.9),ver,bv=.05);box((0,0,.92),(1.9,1.1,.06),ver,bv=.02);[box((s*1.0,0,.6),(.1,.5,.12),acr,bv=.02) for s in(-1,1)];box((0,0,.96),(1.0,.35,.02),yel,bv=0);fu('munit',22,14,46)
if want('m_bureau'):
    box((0,0,.8),(5.2,2.6,.14),cla,bv=.04);box((0,.7,1.4),(2.2,.12,1.1),noi,bv=.03);box((0,.63,1.4),(2.05,.03,.95),ecr,bv=0);box((0,.75,.92),(.8,.5,.06),noi,bv=.02);box((-.1,-.45,.92),(1.7,.55,.08),noi,bv=.02);[box((-.82+i*.16,-.45+(j-1)*.15,.97),(.12,.11,.03),mat('tch',0x5a5e66,.5),bv=0) for i in range(10) for j in range(3)];sph((1.15,-.45,.95),(.14,.2,.09),noi,n=12);cyl((2.0,.5,.88),(2.0,.5,1.15),.18,.18,rr_,n=16);box((-1.8,-.2,.9),(.8,1.1,.05),bln,None,(0,0,.2),bv=.01);box((-1.9,.8,1.0),(1.1,.4,.3),enam,bv=.02)
    sph((0,-2.05,.65),(.85,.8,.22),mat('chs',0x24282e,.6),n=28);box((0,-2.75,1.1),(1.4,.2,1.0),mat('chs',0x24282e,.6),bv=.1);rend('m_bureau',5.7,6.2,32,.0005,0)
if want('m_reun'):
    sph((0,0,.8),(4.4,2.3,.12),nx,n=60);sph((0,0,.86),(3.9,1.9,.09),mat('nx2',0x6a4224,.2,coat=1),n=60);[(sph((math.cos(a)*5.0,math.sin(a)*2.95,.6),(.55,.55,.2),mat('chs',0x24282e,.6),n=20),sph((math.cos(a)*3.4,math.sin(a)*1.55,1.0),(.3,.22,.02),bln,n=14)) for a in[i/8*math.tau for i in range(8)]];cyl((0,0,.9),(0,0,1.2),.22,.28,por,n=20);leaves([((0,0,1.25),.35)],140,.16);rend('m_reun',11.8,7.4,30,.0005,0)
if want('m_fontn'):box((0,0,.8),(1.25,1.25,1.6),bln,bv=.1);cyl((0,0,1.6),(0,0,2.7),.5,.5,mat('eau',0x6ac0f0,.03,coat=1),n=30);sph((0,0,2.7),(.5,.5,.2),mat('eau',0x6ac0f0,.03,coat=1),n=30);fu('fontn',14,14,50)
if want('m_foin'):box((0,0,.7),(4.3,2.5,1.4),mat('foi',0xe0b850,.95,bump=1.0,bs=30,var=.5,vs=6,c2=0xb08a2c),bv=.2);[box((s*1.1,0,.71),(.07,2.55,1.45),bo2,bv=.02) for s in(-1,1)];[cyl((rr.uniform(-2.2,2.2),rr.uniform(-1.3,1.3),1.42),(rr.uniform(-2.2,2.2),rr.uniform(-1.3,1.3),1.46),.018,.018,mat('foi',0xe0b850,.95),n=4) for _ in range(0)];fu('foin',44,26)
def tono(k):
    c_=(mat('tb0',0x2a5f96,.4,.4,var=.4,vs=3,c2=0x7a4a28),mat('tb1',0xa82c24,.4,.4,var=.4,vs=3,c2=0x6a3418))[k];cyl((0,0,0),(0,0,1.9),.74,.74,c_,n=36);torus((0,0,1.9),.72,.06,c_,a=36,b=8);cyl((0,0,1.86),(0,0,1.88),.68,.68,c_,n=36);cyl((.35,.2,1.88),(.35,.2,1.98),.12,.12,ino,n=12);fu('tono%d'%k,16,16,46)
for k in(0,1):
    if want('m_tono%d'%k):tono(k)
if want('m_sacs'):[sph((x,y,z),(.72,.6,.42),mat('jut',0xcdb488,.95,bump=.6,bs=26,var=.3,vs=4,c2=0xa88c5c),n=24,rot=(0,0,rr.uniform(-.3,.3))) for x,y,z in((-1.15,0,.4),(.05,.1,.4),(1.2,-.05,.4),(-.5,.05,1.0),(.65,.0,1.0))];fu('sacs',36,16,40)
if want('m_table'):
    box((0,0,.8),(4.8,2.8,.14),cla,bv=.05);[(cyl((s*3.0,t*.75,0),(s*3.0,t*.75,.5),.42,.42,nx,n=22),cyl((s*3.0,t*.75,.5),(s*3.0,t*.75,.6),.45,.45,cou[2],n=22)) for s in(-1,1) for t in(-1,1)];box((0,0,.89),(4.7,.9,.02),cou[0],bv=0)
    for x,y in((-1.4,.7),(1.4,.7),(-1.4,-.7),(1.4,-.7)):cyl((x,y,.88),(x,y,.94),.34,.42,por,n=24);torus((x,y,.94),.4,.03,enam,a=24,b=6)
    cyl((0,0,.9),(0,0,1.1),.4,.55,por,n=26);sph((0,0,1.1),(.45,.45,.22),cous,n=24);[sph((math.cos(i*2.1)*.2,math.sin(i*2.1)*.2,1.3),(.12,.12,.1),(car,gfeu,pim)[i],n=10) for i in range(3)];rend('m_table',7.4,3.4,38,.0005,0)
if want('m_palet'):
    [box((0,-1.55+i*.62,.4),(3.5,.45,.1),bo,bv=.02) for i in range(6)];[box((-.85+(i%2)*1.7,-.85+(i//2)*1.7,.95),(1.55,1.55,1.0),mat('crt',0xc89a60,.85,bump=.2,bs=14,var=.2,vs=3),None,(0,0,rr.uniform(-.05,.05)),bv=.04) for i in range(4)];[box((-.85+(i%2)*1.7,-.85+(i//2)*1.7,1.46),(.22,1.5,.02),mat('sco',0xe8d8b0,.4),bv=0) for i in range(4)];fu('palet',36,36,36)
if want('m_crate'):
    box((0,0,1.1),(2.4,2.4,2.2),bo,bv=.03);[box((s*1.1,0,2.23),(.3,2.45,.1),bo2,bv=.02) for s in(-1,1)];[box((0,s*1.1,2.23),(2.45,.3,.1),bo2,bv=.02) for s in(-1,1)];box((0,0,2.22),(.28,2.9,.07),bo2,None,(0,0,.785),bv=.02);fu('crate',26,26,40)
# ---- vehicules
L=[l for l in open('prest5.py').read().split('\n') if l.startswith('so.rotation_euler=(-.5,-.55') or l.startswith('def roue')]
exec('\n'.join(L))
if want('x_drais'):# moto du rail : side-car absent, chaudiere cuivre
    cui=mat('cu_',0xc8743a,.25,.95)
    for y in(-1.05,1.05):torus((0,y,.48),.42,.13,k_,rot=(0,math.pi/2,0),a=36,b=10);torus((0,y,.48),.28,.035,gd,rot=(0,math.pi/2,0),a=30,b=6);[box((0,y,.48),(.04,.6,.04),gd,None,(a,0,0),bv=0) for a in[i*.52 for i in range(6)]]
    cyl((0,-.75,.98),(0,.2,.98),.26,.26,rr_,n=30);sph((0,-.75,.98),(.26,.2,.26),gd,n=24);[torus((0,y,.98),.265,.025,gd,rot=(math.pi/2,0,0),a=30,b=6) for y in(-.5,-.1)];cyl((0,-.4,1.2),(0,-.4,1.5),.08,.1,cui,n=16);box((0,.6,.95),(.4,.8,.16),mat('cui',0x4a2a14,.7,bump=.3,bs=24),bv=.07);box((0,1.25,.92),(.5,.4,.12),nx,bv=.03)
    for s in(-1,1):cyl((s*.1,-.9,1.1),(s*.55,-.6,1.2),.035,.035,gd,n=8);cyl((s*.24,.1,.55),(s*.3,1.6,.6),.08,.1,cui,n=14);box((s*.36,1.0,.75),(.2,.6,.4),mat('cui',0x4a2a14,.7,bump=.3,bs=24),bv=.05)
    cyl((0,-1.2,1.05),(0,-1.4,1.05),.15,.18,gd,n=20);cyl((0,-1.4,1.05),(0,-1.42,1.05),.16,.16,hl,n=20);rv('x_drais',3.6,1.5)
if want('x_loco'):# buggy-locomotive
    box((0,0,.65),(1.7,4.0,.35),noi,bv=.06);cyl((0,-1.9,1.15),(0,.3,1.15),.62,.62,rr_,n=50);cyl((0,-2.0,1.15),(0,-1.9,1.15),.56,.62,noi,n=50);sph((0,-2.0,1.15),(.48,.08,.48),gd,n=30);[torus((0,y,1.15),.63,.04,gd,rot=(math.pi/2,0,0),a=46,b=8) for y in(-1.5,-.8,-.1)];cyl((0,-1.45,1.7),(0,-1.45,2.2),.2,.28,noi,n=26);torus((0,-1.45,2.2),.29,.05,gd,a=26,b=8);sph((0,-.5,1.78),(.26,.26,.24),gd,n=22)
    box((0,1.05,1.3),(1.6,1.5,1.1),rr_,bv=.08);box((0,1.05,1.92),(1.8,1.75,.12),noi,bv=.05);box((0,1.05,2.0),(1.3,1.2,.05),rr_,bv=.02);box((0,.28,1.55),(1.3,.04,.5),noi,bv=.02);box((0,1.95,.95),(1.4,.5,.5),noi,bv=.05);[sph((rr.uniform(-.6,.6),1.95+rr.uniform(-.15,.15),1.22),(.14,.13,.1),noi,n=8) for _ in range(14)]
    for s in(-1,1):[roue(s,y) for y in(-1.25,1.3)];cyl((s*.5,-1.95,1.55),(s*.5,-2.1,1.55),.12,.14,gd,n=18);cyl((s*.5,-2.1,1.55),(s*.5,-2.12,1.55),.13,.13,hl,n=18);box((s*.82,1.05,1.2),(.03,1.3,.08),gd,bv=0)
    mesh([(-.95,-2.1,.7),(.95,-2.1,.7),(0,-2.75,.2),(-.95,-2.1,.2),(.95,-2.1,.2)],[(0,2,1),(3,4,2),(0,3,2),(1,2,4)],acr);rv('x_loco',5.6,2.6)
if want('x_voile'):# char a voile
    for a,b in(((0,-1.5,.35),(0,1.1,.4)),((-.85,.95,.35),(.85,.95,.35))):cyl(a,b,.07,.07,ino,n=12)
    for x,y in((0,-1.5),(-.9,.95),(.9,.95)):cyl((x-.06,y,.34),(x+.06,y,.34),.34,.34,k_,n=26);cyl((x-.07,y,.34),(x+.07,y,.34),.22,.22,rr_,n=20)
    sph((0,.0,.52),(.32,1.15,.22),mat('cq',0xf2557a,.2,coat=1),n=36);box((0,.35,.66),(.4,.8,.12),noi,bv=.06);cyl((0,-.65,.5),(0,-.6,3.2),.05,.04,ino,n=10);V=[];n=10
    for i in range(n+1):t=i/n;b_=.55*math.sin(math.pi*t);V+=[(b_*.9,-.6+t*2.0,.95+.1*t),(b_*.25,-.6+t*.35,3.1)]
    c0=mat('vo0',0xfff4ea,.5);c1=mat('vo1',0xf2557a,.5)
    for i in range(n):mesh([V[2*i],V[2*i+2],V[2*i+3],V[2*i+1]],[(0,1,2,3)],c0 if i%4<2 else c1)
    cyl((0,-.6,.92),(.05,1.4,1.02),.035,.035,ino,n=8);rv('x_voile',3.8,2.4)
if want('x_record'):# bolide de record sur le sel
    cq=mat('cq2',0xf6f0ea,.15,coat=1);rz=mat('cq',0xf2557a,.2,coat=1);sph((0,-.1,.62),(.62,2.45,.42),cq,n=50);sph((0,.3,.98),(.36,.7,.26),mat('gv6',0x10202c,.04,.3,coat=1),n=34);box((0,1.7,1.15),(.07,1.0,.8),rz,None,(-.15,0,0),bv=.03);box((0,2.1,1.45),(1.3,.4,.05),rz,bv=.02);box((0,-.6,.99),(.3,2.2,.03),rz,None,(.1,0,0),bv=.01)
    for s in(-1,1):
        for y in(-1.3,1.25):cyl((s*.62,y,.42),(s*.98,y,.42),.42,.42,k_,n=30);cyl((s*.6,y,.42),(s*1.0,y,.42),.3,.3,ino,n=26);sph((s*.8,y,.52),(.26,.72,.42),cq,n=26);box((s*.8,y,.95),(.12,.9,.02),rz,bv=0)
        box((s*.6,0,.45),(.3,1.5,.3),cq,bv=.1);sph((s*.3,-2.3,.72),(.1,.08,.06),hl,n=12)
    cyl((0,2.2,.68),(0,2.55,.68),.28,.34,acr,n=26);cyl((0,2.5,.68),(0,2.52,.68),.27,.27,mat('fe2',0xff7a10,.5,emit=0xff6a00,es=3),n=26);rv('x_record',5.6,2.6)
print('OK7')
