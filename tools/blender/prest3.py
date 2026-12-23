# Batiments 3D des cartes gratuites, Atlantide, Luna Park, vehicules marins et forains
import sys
src=open('prest.py').read();i=src.index('# ---------- Carthage ----------');exec(src[:i])
s2=open('prest2.py').read();exec(s2[s2.index("def rv(n"):s2.index("so.rotation_euler=(-.5")])
wht=mat('wht',0xf1ece0,.8,bump=.22,bs=10,var=.16,vs=1.6,c2=0xd2c7b2);cre=mat('cre',0xe3d3b2,.85,bump=.3,bs=10,var=.25,vs=1.8,c2=0xbfa67c);blu=mat('blu',0x1f63b8,.45,bump=.1,bs=20);clay=mat('clay',0xc88a56,.92,bump=.6,bs=7,var=.4,vs=1.5,c2=0x9a6238);clay2=mat('clay2',0xb57543,.95,bump=.7,bs=9,var=.35,vs=2);grn=mat('grn',0x3f8a3c,.8,var=.4,vs=6);grn2=mat('grn2',0x6aa84a,.8,var=.3,vs=6);pnk=mat('pnk',0xe0307a,.7,var=.3,vs=9);wat=mat('wat',0x1c9fc0,.06,.1,coat=1,emit=0x0a5a78,es=.5);stw=mat('stw',0xb8934c,.95,bump=.8,bs=26,var=.5,vs=5);stl=mat('stl',0x9aa2a8,.35,.7);dkr=mat('dkr',0x3a3f45,.5,.4);olv=mat('olv',0x5e6a40,.75,bump=.25,bs=14,var=.3,vs=2.5,c2=0x424b2c);olv2=mat('olv2',0x7d8656,.8,var=.3,vs=2);til=[mat('ti%d'%k,h,.35) for k,h in enumerate((0x1f63b8,0xf3efe4,0x2aa0a8,0xd9a22e))]
def slab(L,W,m=wht,trim=None,h=.55):
    box((0,0,-.25),(L,W,.5),m,bv=.05)
    for s in(-1,1):
        box((0,s*(W/2-.14),h/2),(L,.28,h),m,bv=.05);box((s*(L/2-.14),0,h/2-.004),(.28,W-.5,h),m,bv=.02)
        if trim:box((0,s*(W/2-.14),h+.02),(L+.02,.16,.05),trim,bv=.01);box((s*(L/2-.14),0,h+.017),(.16,W-.3,.05),trim,bv=.01)
def dome(x,y,r,m=wht,fin=gold,z=0,h=.8):
    cyl((x,y,z),(x,y,z+.35),r*1.08,r*1.04,m,n=8);sph((x,y,z+.33),(r,r,r*h),m,n=44)
    if fin:cyl((x,y,z+.3+r*h),(x,y,z+.75+r*h),.04,.02,fin,n=8);sph((x,y,z+.5+r*h),(.10,.10,.10),fin,n=12)
def pot(x,y,k=0):
    cyl((x,y,0),(x,y,.35),.16,.23,clay,n=16);rr=random.Random(int(x*31+y*17))
    for i in range(9):a=rr.random()*6.28;q=rr.random()*.24;sph((x+math.cos(a)*q,y+math.sin(a)*q,.5+rr.random()*.2),(.14,.14,.12),grn if rr.random()<.6 else pnk if k else grn2,n=8)
def rug(x,y,l,w,h,rz=0):
    g=empty('r',(x,y,.02),rz);box((0,0,.02),(l,w,.03),mat('ru%06x'%h,h,.95,var=.25,vs=12),g,bv=0);[box((s*(l/2-.14),0,.04),(.08,w*.9,.02),til[1],g,bv=0) for s in(-1,1)]
    for i in range(3):o=box(((i-1)*l*.26,0,.045),(l*.13,l*.13,.02),til[3],g,(0,0,.785),bv=0)
def tiles(x0,y0,x1,y1,st=.34,z=.01,a=0,b=1):
    nx=int((x1-x0)/st);ny=int((y1-y0)/st)
    for i in range(nx):
        for j in range(ny):box((x0+(i+.5)*st,y0+(j+.5)*st,z),(st*.96,st*.96,.03),til[a if (i+j)%2 else b],bv=0)
def tank(x,y):cyl((x,y,.1),(x,y,1.0),.42,.42,til[1],n=26);cyl((x,y,1.0),(x,y,1.08),.18,.18,blu,n=16)
def solar(x,y):box((x,y,.45),(1.5,1.0,.06),mat('sol',0x122a5c,.12,.5,coat=1),None,(.4,0,0),bv=.01);cyl((x-.6,y+.4,.75),(x+.6,y+.4,.75),.16,.16,stl,n=16)
L,W=10,8;light(5.4,(1,.95,.86),.95)
if want('md0'):# riad a patio
    slab(L,W,wht,blu);box((0,0,.03),(4.6,3.6,.06),til[1],bv=0);tiles(-2.2,-1.7,2.2,1.7,.34,.075)
    for sx in(-1,1):
        for sy in(-1,1):cyl((sx*2.1,sy*1.6,0),(sx*2.1,sy*1.6,.8),.13,.11,wht,n=14)
        box((0,sx*1.85,.75),(5.0,.42,.22),wht,bv=.04);box((sx*2.4,0,.75),(.42,3.7,.22),wht,bv=.04)
    cyl((0,0,0),(0,0,.4),.85,.85,til[2],n=8);cyl((0,0,.4),(0,0,.43),.7,.7,wat,n=30);cyl((0,0,.4),(0,0,.85),.1,.07,wht);sph((0,0,.88),(.22,.22,.08),wht)
    dome(-3.7,2.6,.95);tank(3.9,2.9);solar(3.6,-2.8);[pot(x,y,1) for x,y in((-4.4,-3.3),(-3.6,-3.3),(1.4,1.2),(-1.4,-1.2),(4.4,.4))];rug(-3.6,-1.2,1.6,2.4,0xa5322a);rend('md0',10.2,8.2,60)
if want('md1'):# terrasse avec pergola
    slab(L,W,cre,None);tiles(-4.6,-3.6,.2,.6,.4,.01,3,1)
    for x in(-4.2,-2.2,-.2):
        for y in(-3.2,.2):cyl((x,y,0),(x,y,1.7),.07,.07,wood)
    for i in range(9):box((-2.2,-3.3+i*.44,1.75),(4.6,.1,.1),wood,bv=.02)
    rr=random.Random(3)
    for i in range(60):sph((-4.4+rr.random()*4.4,-3.3+rr.random()*1.6,1.9+rr.random()*.12),(.26,.24,.10),grn if i%4 else pnk,n=8)
    rug(-2.2,-.7,2.6,1.4,0xa5322a);cyl((-2.2,-.7,.05),(-2.2,-.7,.4),.42,.42,wood);sph((-2.2,-.7,.55),(.14,.14,.16),gold)
    dome(3.0,1.7,1.45,cre);dome(2.4,-2.0,.8,cre);dome(4.0,-2.2,.7,cre);tank(-4.2,2.9);solar(-2,2.6);[pot(x,y,i%2) for i,(x,y) in enumerate(((-4.4,1.2),(.7,-3.3),(.7,3.3),(1.2,.4),(4.5,3.4)))];cyl((.6,2.2,0),(.6,2.2,.9),.35,.3,clay);cyl((.6,2.2,.9),(.6,2.2,.92),.22,.22,dk);rend('md1',10.2,8.2,60)
if want('md2'):# coupoles
    slab(L,W,wht,blu);dome(-1.7,0,2.3,wht,gold,0,.85)
    for x,y in((2.4,2.0),(2.4,-2.0),(4.0,0)):dome(x,y,1.0,wht)
    for i in range(12):a=i/12*math.tau;box((-1.7+math.cos(a)*2.45,math.sin(a)*2.45,.22),(.1,.3,.24),blu,None,(0,0,a),bv=.01)
    [pot(x,y,1) for x,y in((-4.4,-3.3),(-4.4,3.3),(.7,-3.3),(4.4,3.3))];tank(4.2,-3.1);rend('md2',10.2,8.2,60)
if want('md3'):# deux niveaux, linge et jardin
    slab(L,W,wht,blu);box((2.7,1.4,.6),(4.2,4.6,1.2),wht,bv=.05)
    for s in(-1,1):box((2.7,1.4+s*2.2,1.35),(4.2,.2,.35),wht,bv=.04);box((2.7+s*2.0,1.4,1.35),(.2,4.6,.35),wht,bv=.04)
    dome(2.0,2.0,1.1,wht,gold,1.2);solarz=box((3.8,.1,1.6),(1.3,.9,.06),mat('sol',0x122a5c,.12,.5,coat=1),None,(.4,0,0),bv=.01);tiles(-4.6,-3.6,.4,-.6,.42,.01,2,1)
    for x in(-4.3,.2):cyl((x,2.4,0),(x,2.4,1.5),.05,.05,wood)
    cyl((-4.3,2.4,1.45),(.2,2.4,1.45),.015,.015,dk,n=6)
    for i,h in enumerate((0xe9e2d0,0x3f6fb5,0xd84a3a,0xf0c24a,0x6aa75a,0xf2efe6)):box((-3.9+i*.68,2.3,1.1),(.5,.3,.05),mat('li%d'%i,h,.95),None,(1.0,0,0),bv=0)
    for i in range(3):box((-3.6+i*1.7,.3,.2),(1.3,.6,.35),clay,bv=.03);[sph((-4.1+i*1.7+j*.33,.3,.5),(.2,.24,.18),(grn,grn2,pnk)[(i+j)%3],n=8) for j in range(4)]
    rug(-2.2,-2,2.4,1.4,0x2a4f8a);tank(-4.2,3.4);rend('md3',10.2,8.2,60)
if want('mq0'):# mosquee : salle, cour a arcades, minaret carre
    slab(L,W,wht,None);dome(-2.9,0,1.75,mat('dg',0x2f8f6a,.4,bump=.15,bs=24,var=.2,vs=6),gold,0,.9)
    for y in(-2.7,2.7):dome(-3.5,y,.7,wht);dome(-1.9,y,.7,wht)
    box((2.0,0,.02),(5.2,6.6,.05),mar,bv=0);tiles(.0,-2.6,4.2,2.6,.42,.05,0,1);cyl((2.1,0,.05),(2.1,0,.5),.6,.6,mar,n=8);cyl((2.1,0,.5),(2.1,0,.53),.48,.48,wat,n=24)
    for i in range(7):
        for s in(-1,1):cyl((-.4+i*.86,s*2.75,0),(-.4+i*.86,s*2.75,.9),.09,.09,mar,n=12)
    for s in(-1,1):box((2.1,s*3.1,.95),(5.4,.75,.14),ter,None,(s*.12,0,0),bv=.02)
    box((4.1,2.9,2.4),(1.35,1.35,5.2),cre,bv=.05);box((4.1,2.9,5.1),(1.6,1.6,.24),wht,bv=.03);[box((4.1+x*.62,2.9+y*.62,5.4),(.22,.22,.4),wht,bv=.03) for x in(-1,0,1) for y in(-1,0,1) if x or y];box((4.1,2.9,5.7),(.62,.62,1.0),cre,bv=.03);sph((4.1,2.9,6.25),(.36,.36,.4),mat('dg',0x2f8f6a,.4),n=20);cyl((4.1,2.9,6.6),(4.1,2.9,7.3),.03,.02,gold)
    rend('mq0',10.2,8.2,60)
if want('ks0'):# ksar : ghorfas voutees autour de la cour
    box((0,0,-.25),(11.5,10,.5),clay,bv=.08);box((0,0,.02),(6.6,5.2,.05),sto,bv=0)
    for s in(-1,1):
        for i in range(9):x=-5.1+i*1.275;cyl((x,s*2.7,.0),(x,s*4.9,.0),.62,.62,clay if i%2 else clay2,n=26);sph((x,s*2.7,.05),(.3,.06,.34),dk,n=14)
        for j in range(4):y=-1.95+j*1.3;cyl((s*3.4,y,0),(s*5.6,y,0),.62,.62,clay2 if j%2 else clay,n=26);sph((s*3.4,y,.05),(.06,.3,.34),dk,n=14)
        for t in(-1,1):cyl((s*5.4,t*4.7,0),(s*5.4,t*4.7,1.5),.85,.7,clay,n=28);cyl((s*5.4,t*4.7,1.5),(s*5.4,t*4.7,1.52),.55,.55,clay2,n=24)
    cyl((0,0,0),(0,0,.6),.8,.75,sto,n=24);cyl((0,0,.6),(0,0,.62),.6,.6,wat,n=24);palm((2.1,1.2,0),1.8,(.1,.1),4,14,1.4);rug(-1.9,-1.2,1.8,1.1,0xa5322a);rug(-1.6,1.3,1.8,1.1,0x2a4f8a)
    for i in range(6):cyl((1.0+i*.35,-1.9,0),(1.0+i*.35,-1.9,.4),.12,.17,clay2,n=14)
    rend('ks0',11.9,10.4,60)
if want('fo0'):# fort
    box((0,0,-.25),(10,10,.5),sto,bv=.05);box((0,0,.03),(6.4,6.4,.05),mat('sab',0xd9bd88,.95,bump=.5,bs=9,var=.3),bv=0)
    for s in(-1,1):
        box((0,s*4.2,.55),(9.4,1.5,1.1),sto,bv=.05);box((s*4.2,0,.55),(1.5,9.4,1.1),sto,bv=.05)
        for i in range(12):box((-4.3+i*.78,s*4.85,1.3),(.42,.24,.45),sto,bv=.03);box((s*4.85,-4.3+i*.78,1.3),(.24,.42,.45),sto,bv=.03)
        for t in(-1,1):
            cyl((s*4.3,t*4.3,0),(s*4.3,t*4.3,2.1),1.2,1.1,sto,n=34);cyl((s*4.3,t*4.3,2.1),(s*4.3,t*4.3,2.13),.85,.85,mar2,n=28)
            for i in range(8):a=i/8*math.tau;box((s*4.3+math.cos(a)*1.0,t*4.3+math.sin(a)*1.0,2.3),(.26,.4,.4),sto,None,(0,0,a),bv=.03)
        cyl((s*2.2,4.2,1.35),(s*2.2,5.6,1.4),.17,.12,dkr,n=16)
    cyl((0,0,0),(0,0,.5),.7,.65,sto,n=24);cyl((0,0,.5),(0,0,.52),.52,.52,wat,n=20);dome(-1.9,1.7,.95,wht);cyl((4.3,4.3,2.1),(4.3,4.3,4.6),.05,.04,wood);box((4.95,4.3,4.2),(1.25,.03,.8),mat('drp',0xd8102a,.7),None,(.5,0,0),bv=0);[pot(x,y) for x,y in((2.4,-2.4),(-2.5,-2.4),(2.5,2.3))];rend('fo0',10.3,10.3,60)
def hang(k):
    c_=[(0x4f86a8,0x2f5870),(0x7f9a86,0x566e5c)][k];m=mat('tl%d'%k,c_[0],.38,.55,bump=.12,bs=18,var=.35,vs=1.4,c2=c_[1]);ru=mat('ru',0x8a4a26,.9,var=.4,vs=5)
    if k==0:
        n=30;v=[];f=[]
        for i in range(n+1):a=math.pi*i/n;y=-math.cos(a)*3.9;z=math.sin(a)*1.7-.1;v+=[(-5,y,z),(5,y,z)]
        mesh(v,[(i*2,i*2+1,i*2+3,i*2+2) for i in range(n)],m,None,True)
        for i in range(34):
            x=-4.95+i*.3
            for j in range(16):a0,a1=math.pi*j/16,math.pi*(j+1)/16;cyl((x,-math.cos(a0)*3.92,math.sin(a0)*1.71-.1),(x,-math.cos(a1)*3.92,math.sin(a1)*1.71-.1),.045,.045,m,n=6)
        for x in(-3.2,0,3.2):
            for s in(-1,1):box((x,s*1.9,1.50),(1.1,1.3,.14),mat('vr',0xbfe4f2,.15,coat=1),None,(-s*.46,0,0),bv=.01)
        for x in(-1.6,1.6):cyl((x,0,1.5),(x,0,1.95),.32,.32,stl,n=22);sph((x,0,2.0),(.4,.4,.2),stl,n=20)
        for i in range(9):sph((R.uniform(-4.6,4.6),R.uniform(-3,3),1.2),(.3,.2,.02),ru,n=8)
    else:
        box((0,0,-.2),(10,8,.4),m,bv=.03)
        for i in range(5):
            x=-4+i*2;mesh([(x-1,-3.9,0),(x-1,3.9,0),(x+.85,3.9,1.15),(x+.85,-3.9,1.15)],[(0,3,2,1)],m);mesh([(x+.85,-3.9,1.15),(x+.85,3.9,1.15),(x+1,3.9,0),(x+1,-3.9,0)],[(0,3,2,1)],mat('vr',0xbfe4f2,.15,coat=1))
            for j in range(26):cyl((x-1,-3.8+j*.304,.02),(x+.85,-3.8+j*.304,1.17),.04,.04,m,n=6)
            box((x+.85,0,1.16),(.12,7.9,.1),stl,bv=.02)
        for x,y in((-2.4,2.4),(1.6,-2.2)):cyl((x,y,.4),(x,y,1.9),.3,.26,stl,n=20);cyl((x,y,1.9),(x,y,1.95),.2,.2,dk,n=16)
    rend('hg%d'%k,10.2,8.2,60)
for k in(0,1):
    if want('hg%d'%k):hang(k)
def mili(k):
    slab(L,W,olv,None,.4)
    for i in range(14):box((-4.6+i*.71,0,.02),(.05,7.5,.05),olv2,bv=0)
    rr=random.Random(k+9)
    if k==0:
        cyl((-2.6,1.2,0),(-2.6,1.2,.12),1.9,1.9,dkr,n=40);torus((-2.6,1.2,.13),1.6,.06,mat('ja',0xf0c020,.5),a=44);box((-2.6,1.2,.14),(.26,1.5,.03),til[1],bv=0);[box((-2.6+s*.5,1.2,.14),(.26,1.7,.03),til[1],bv=0) for s in(-1,1)]
        box((2.7,2.0,.6),(2.6,2.2,1.1),olv2,bv=.06);cyl((2.7,2,1.1),(2.7,2,1.8),.09,.07,stl);cyl((2.7,1.6,1.9),(2.7,1.75,2.1),1.0,.9,stl,n=30)
        for i in range(4):box((1.4+i*1.0,-2.4,.4),(.8,.8,.7),stl,bv=.04);cyl((1.4+i*1.0,-2.4,.75),(1.4+i*1.0,-2.4,.8),.28,.28,dkr,n=18)
    else:
        for i in range(260):sph((rr.uniform(-4.4,.8),rr.uniform(-3.4,3.4),.75+rr.random()*.3),(.36,.28,.06),(olv,olv2,grn,mat('cb',0x8a7a4a,.9))[i%4],n=7)
        for i in range(12):a=i/12*math.tau;sph((3+math.cos(a)*1.2,1.7+math.sin(a)*1.2,.25),(.36,.24,.2),sto,n=12,rot=(0,0,a+1.57))
        cyl((3,1.7,.1),(3,1.7,.8),.4,.3,dkr,n=20);[cyl((3+s*.12,1.7,.85),(3+s*.12+.9,.2,1.3),.06,.05,dkr,n=10) for s in(-1,1)]
        for i in range(3):box((2.2+i*1.0,-2.5,.35),(.8,1.2,.6),mat('cv',0x4f5a34,.8,bump=.2,bs=20),bv=.05)
        cyl((4.4,3.4,0),(4.4,3.4,3.6),.05,.03,stl)
    rend('ml%d'%k,10.2,8.2,60)
for k in(0,1):
    if want('ml%d'%k):mili(k)
if want('fm0'):# ferme : grand toit de tuiles
    box((0,0,-.2),(9.4,7.2,.4),cre);gable(9.8,7.4,.1,1.9,ter,None,32,9);
    for x in(-2.6,2.6):box((x,-1.9,1.35),(1.2,1.6,.9),cre,bv=.03);box((x,-2.1,1.9),(1.5,2.0,.12),ter,None,(.3,0,0),bv=.02);box((x,-2.72,1.3),(.7,.05,.5),gls_ if False else mat('fe',0x24506e,.1,coat=1),bv=.01)
    box((0,1.4,1.9),(.9,.9,1.7),sto,bv=.05);box((0,1.4,2.8),(1.1,1.1,.14),sto,bv=.03);box((0,1.4,2.88),(.6,.6,.06),dk,bv=0);rend('fm0',10.4,8.6,60)
if want('ht0'):# hutte : palmes tressees
    rr=random.Random(4)
    for s in(-1,1):
        for j in range(10):
            t=(j+.5)/10
            for i in range(44):x=-4.9+(i+.5)*.223+rr.uniform(-.08,.08);y=s*4.0*(1-t);box((x,y,1.9*t+.08),(.2,1.0,.1),stw if rr.random()<.8 else grn2,None,(-s*.43,0,rr.uniform(-.2,.2)),bv=.02,seg=1)
    cyl((-4.9,0,2.0),(4.9,0,2.0),.24,.24,stw,n=12);[cyl((x,-1.2,1.75),(x,1.2,1.75),.05,.05,wood,n=8) for x in(-4,-2,0,2,4)];rend('ht0',10.4,8.6,60)
# ---------- Atlantide ----------
light(2.6,(.72,.94,1),1.0)
amar=mat('amar',0xd6e6de,.45,bump=.25,bs=9,var=.4,vs=2,c2=0x7fb4a4);alg=mat('alg',0x2f8a5a,.8,var=.4,vs=5);nac=mat('nac',0xf6eef4,.12,.2,coat=1);CO=[mat('co%d'%k,h,.6,bump=.4,bs=22,var=.3,vs=8) for k,h in enumerate((0xff5a6a,0xff9a3a,0xc05adf,0xffd23a,0x35c8c0))];tq=mat('tq',0x1f9aa0,.4,bump=.2,bs=20,var=.3,vs=4);GLW=mat('glw',0x40ffe0,.2,emit=0x20ffd0,es=7)
def branch(p,d,l,r,m,rr,n=0):
    q=p+d*l;cyl(p,q,r,r*.72,m,n=8);sph(q,(r*.74,)*3,m,n=8)
    if n<3:
        for i in range(3 if n<2 else 2):e=(d+Vector((rr.uniform(-.9,.9),rr.uniform(-.9,.9),rr.uniform(0,.5)))).normalized();branch(q,e,l*.74,r*.7,m,rr,n+1)
for k in range(3):
    if want('cor%d'%k):
        rr=random.Random(k*5+1)
        if k<2:
            for i in range(3):branch(Vector((rr.uniform(-.4,.4),rr.uniform(-.4,.4),0)),Vector((rr.uniform(-.4,.4),rr.uniform(-.4,.4),1)).normalized(),.62,.15,CO[(k*2+i)%5],rr)
        else:
            for i in range(9):a=i*2.4;q=.16*i**.8;h=.5+rr.random()*1.1;x,y=math.cos(a)*q*1.4,math.sin(a)*q*1.4;cyl((x,y,0),(x,y,h),.2,.28,CO[2 if i%2 else 3],n=18);cyl((x,y,h),(x,y,h+.01),.2,.2,dk,n=14)
        for i in range(7):a=rr.random()*6.28;sph((math.cos(a)*.9,math.sin(a)*.8,.08),(.24,.2,.15),amar,n=8)
        rend('cor%d'%k,3.2,3.6,70,.5,.7)
if want('perle'):
    for s,t in((1,.12),(-1,-.95)):
        for i in range(11):a=-1.35+i*.27;cyl((0,.55,.25),(math.sin(a)*1.35,.55-math.cos(a)*1.5,.25+(.12 if s>0 else 1.05)*1.0*(1 if s>0 else 1)),.09,.24,nac if s<0 else CO[2],n=12)
    sph((0,-.25,.72),(.46,.46,.46),mat('prl',0xfff4fb,.05,.1,coat=1,emit=0xffd8f0,es=.9),n=36);rend('perle',3.6,3.4,80,.5,.5)
if want('trident'):
    cyl((0,0,0),(0,0,.5),1.5,1.4,amar,n=8);cyl((0,0,.5),(0,0,.9),1.1,1.0,amar,n=8)
    sph((0,0,1.9),(.52,.4,.8),brz);sph((0,-.05,2.95),(.32,.32,.36),brz);sph((0,-.22,2.65),(.26,.2,.36),brz);cyl((-.5,0,2.4),(-1.0,-.25,1.8),.15,.12,brz);cyl((.5,0,2.4),(1.1,-.3,2.6),.15,.12,brz);torus((0,0,3.2),.3,.05,gold)
    cyl((1.1,-.3,.6),(1.1,-.3,4.2),.06,.06,gold);box((1.1,-.3,4.2),(.9,.1,.1),gold,bv=.02);[cyl((1.1+x,-.3,4.2),(1.1+x,-.3,4.95),.06,.02,gold) for x in(-.4,0,.4)]
    for s in(-1,1):cyl((s*.2,.05,1.2),(s*.75,.35,.95),.28,.12,brz)
    [sph((math.cos(a)*1.3,math.sin(a)*1.3,.55),(.25,.2,.12),alg,n=8) for a in(.4,2.1,4)];rend('trident',3.6,5.6,72,.6,2)
def atl(k):
    slab(L,W,amar,None,.35)
    if k==0:
        gable(9.6,7.0,.2,1.5,tq,None,30,9)
        for sx in(-1,1):[cyl((sx*4.9,s*3.6,.15),(sx*4.9,0,1.8),.16,.16,nac,n=12) for s in(-1,1)];sph((sx*4.9,0,2.05),(.3,.3,.3),mat('prl2',0xfff4fb,.05,.1,coat=1),n=20)
        rr=random.Random(2);[sph((rr.uniform(-4.5,4.5),rr.uniform(-3.2,3.2),1.0),(.4,.3,.5),alg if i%3 else CO[i%5],n=8) for i in range(16)]
    else:
        sph((-1.4,0,0),(3.2,3.2,2.0),mat('bul',0x8fe8ff,.03,.0,trans=.8),n=50);torus((-1.4,0,.05),3.22,.16,gold,a=60)
        for i in range(6):a=i/6*math.pi;pts=[Vector((-1.4+3.22*math.cos(e)*math.cos(a),3.22*math.cos(e)*math.sin(a),2.02*math.sin(e))) for e in[math.pi*j/14 for j in range(15)]];[cyl(p,q,.05,.05,gold,n=8) for p,q in zip(pts,pts[1:])]
        for i in range(12):a=i*2.4;sph((-1.4+math.cos(a)*.24*i*.8,math.sin(a)*.24*i*.8,.4),(.5,.5,.4),(grn,grn2,CO[0])[i%3],n=10)
        for y in(-2.3,2.3):dome(3.4,y,1.05,tq,gold);
        cyl((3.4,0,.1),(3.4,0,.4),.7,.7,GLW,n=30)
    rend('at%d'%k,10.2,8.2,60)
for k in(0,1):
    if want('at%d'%k):atl(k)
if want('meduse'):
    sph((0,0,1),(.9,.9,.62),mat('med',0xff9ae8,.1,trans=.55,emit=0xc040ff,es=1.6),n=40);torus((0,0,.9),.86,.06,mat('medt',0xffd0ff,.2,emit=0xff80ff,es=4),a=44)
    for i in range(12):
        a=i/12*math.tau;p=Vector((math.cos(a)*.7,math.sin(a)*.7,.8))
        for j in range(7):q=p+Vector((math.cos(a+math.sin(j+i)*.9)*.17,math.sin(a+math.sin(j+i)*.9)*.17-.06,-.06));cyl(p,q,.03,.026,mat('medt',0xffd0ff,.2),n=6);p=q
    rend('meduse',4,4,60)
# ---------- Luna Park ----------
light(1.9,(.86,.88,1),.62)
RB=[mat('rb%d'%k,h,.35,coat=.6) for k,h in enumerate((0xe02038,0xf8f4ea,0x1f6fe0,0xffc21a,0x1fb86a,0xf05ab8))];LB=[mat('lb%d'%k,h,.3,emit=h,es=8) for k,h in enumerate((0xffd060,0xff3a5a,0x40c8ff,0x60ff90,0xff60e0))]
def bulbs(pts,z,r=.09):
    for i,(x,y) in enumerate(pts):sph((x,y,z),(r,r,r),LB[i%5],n=8)
circ=lambda r,n,cx=0,cy=0:[(cx+math.cos(i/n*math.tau)*r,cy+math.sin(i/n*math.tau)*r) for i in range(n)]
def cone(cx,cy,r,h,A,Bc,z=0,n=24,sag=.25):
    m_=8
    for i in range(n):
        a0,a1=i/n*math.tau,(i+1)/n*math.tau;v=[]
        for j in range(m_+1):t=j/m_;rr_=r*(1-t);zz=z+h*(t**(1+sag));v+=[(cx+math.cos(a0)*rr_,cy+math.sin(a0)*rr_,zz),(cx+math.cos(a1)*rr_,cy+math.sin(a1)*rr_,zz)]
        mesh(v,[(j*2,j*2+1,j*2+3,j*2+2) for j in range(m_)],A if i%2 else Bc)
if want('chap'):
    cone(0,0,6.4,4.2,RB[0],RB[1],1.4,32);cyl((0,0,.0),(0,0,1.4),6.5,6.4,RB[1],n=64,caps=False);cyl((0,0,5.4),(0,0,7.4),.08,.05,gold);box((.7,0,7.0),(1.3,.03,.7),RB[3],None,(.6,0,0),bv=0);bulbs(circ(6.45,48),1.45,.13)
    for x,y in circ(3.0,8):cyl((x,y,2.6),(x*1.02,y*1.02,2.75),.08,.05,gold,n=8)
    rend('chap',13.6,14.6,52,.35,2)
if want('carr'):
    cyl((0,0,0),(0,0,.3),4.0,4.0,RB[5],n=48);bulbs(circ(3.95,40),.32,.1);cyl((0,0,.3),(0,0,3),.8,.8,gold,n=24)
    for i,(x,y) in enumerate(circ(3.0,10)):a=math.atan2(y,x)+math.pi/2;m=RB[(i*2)%6];cyl((x,y,.3),(x,y,3),.05,.05,gold,n=8);g=empty('h',(x,y,1.2),a);sph((0,0,0),(.6,.2,.26),m,g,16);sph((.62,0,.34),(.17,.11,.28),m,g,12);[cyl((sx*.35,s*.1,-.1),(sx*.5,s*.1,-.7),.06,.05,m,g,8) for sx in(-1,1) for s in(-1,1)]
    cone(0,0,2.5,1.6,RB[2],RB[3],3.0,20);bulbs(circ(2.5,24),3.0,.09);sph((0,0,4.8),(.2,.2,.2),gold);rend('carr',8.4,9.2,60,.45,1.4)
if want('roue'):
    for s in(-1,1):
        cyl((-2.6,s*1.0,0),(0,s*.8,6.6),.16,.14,RB[1],n=14);cyl((2.6,s*1.0,0),(0,s*.8,6.6),.16,.14,RB[1],n=14);o=torus((0,s*.62,6.6),5.4,.11,RB[2],rot=(math.pi/2,0,0),a=80);torus((0,s*.62,6.6),3.0,.07,RB[2],rot=(math.pi/2,0,0),a=60)
        for i in range(16):a=i/16*math.tau;cyl((0,s*.62,6.6),(math.cos(a)*5.4,s*.62,6.6+math.sin(a)*5.4),.045,.045,stl,n=8);sph((math.cos(a)*5.4,s*.7,6.6+math.sin(a)*5.4),(.13,)*3,LB[i%5],n=8);sph((math.cos(a+.2)*5.4,s*.7,6.6+math.sin(a+.2)*5.4),(.1,)*3,LB[0],n=8)
    cyl((0,-.9,6.6),(0,.9,6.6),.5,.5,gold,n=24)
    for i in range(12):a=i/12*math.tau;x,z=math.cos(a)*5.4,6.6+math.sin(a)*5.4;cyl((x,0,z-1.1),(x,0,z-.45),.5,.55,RB[i%6],n=18);sph((x,0,z-.05),(.6,.6,.24),RB[1 if i%6!=1 else 3],n=16)
    box((0,0,.15),(6.6,3.2,.3),stl,bv=.05);rend('roue',13,14.6,54,.95,6)
if want('stand0') or want('stand1'):
    for k in(0,1):
        A,Bc=((RB[0],RB[1]),(RB[2],RB[3]))[k];slab(L,W,RB[1],None,.3)
        for i in range(20):x=-4.9+i*.49+.245;m=A if i%2 else Bc;[mesh([(x-.245,s*4.0,.35),(x+.245,s*4.0,.35),(x+.245,0,1.6),(x-.245,0,1.6)],[(0,1,2,3)] if s<0 else [(3,2,1,0)],m) for s in(-1,1)];[sph((x,s*4.0,.25),(.245,.12,.25),m,n=10) for s in(-1,1)]
        bulbs([(-4.9+i*.52,s*3.95) for s in(-1,1) for i in range(20)],.5,.1);bulbs([(-4.8+i*.6,0) for i in range(17)],1.68,.1)
        if k==0:cyl((0,0,1.6),(0,0,2.3),.8,.6,RB[1],n=24);[sph((R.uniform(-.6,.6),R.uniform(-.6,.6),2.4),(.22,.2,.18),mat('pop',0xfff0b8,.8),n=8) for i in range(24)]
        else:[(sph((-1+j*.7,(i-.5)*.8,2.2+((i*j)%2)*.3),(.42,.42,.5),RB[(i+j*2)%6],n=16)) for i in range(2) for j in range(4)]
        rend('stand%d'%k,10.2,8.4,60)
if want('ballon'):
    rr=random.Random(6);cyl((0,0,0),(0,0,.5),.3,.24,RB[3],n=14)
    for i in range(12):a=rr.random()*6.28;q=rr.random()*.8;x,y,z=math.cos(a)*q,math.sin(a)*q,2.2+rr.random()*1.0;cyl((0,0,.5),(x,y,z-.4),.012,.012,dk,n=5);sph((x,y,z),(.36,.36,.44),RB[i%6],n=18)
    rend('ballon',2.8,4.4,70,.6,1.5)
if want('mont'):# montagnes russes : circuit en huit
    P_=[];n=150
    for i in range(n):t=i/n*math.tau;P_.append(Vector((math.sin(t)*8.6,math.sin(2*t)*3.9,2.6+1.9*math.cos(3*t+.6))))
    for i in range(n):
        p,q=P_[i],P_[(i+1)%n];d=(q-p).normalized();s_=d.cross(Vector((0,0,1))).normalized()*.34
        for s in(-1,1):cyl(p+s_*s,q+s_*s+d*.02,.075,.075,RB[0],n=8)
        cyl(p-s_*1.2,p+s_*1.2,.05,.05,RB[1],n=6)
        if i%5==0:cyl((p.x,p.y,0),p,.09,.07,RB[1],n=8)
        if i%6==0:sph(p+s_*1.4,(.11,)*3,LB[(i//6)%5],n=8)
    for c_ in range(5):
        i=20+c_*3;p,q=P_[i],P_[i+1];a=math.atan2((q-p).y,(q-p).x);box(p+Vector((0,0,.35)),(.95,.7,.5),RB[(2,3,4,5,0)[c_]],None,(0,0,a),bv=.12)
    rend('mont',18.4,9.6,50,.3,1.5)
# ---------- vehicules ----------
so.rotation_euler=(-.5,-.55,0);light(3.6,(1,.95,.88),.9);k_=mat('k_',0x15171a,.6,.1);hl=mat('hlx',0xfff2cf,.2,emit=0xffe6b8,es=4)
if want('x_scoot'):
    y=mat('sy',0xf2c21a,.25,coat=1);sph((0,-.5,.6),(.32,.95,.3),y,n=34);sph((0,-1.38,.6),(.2,.16,.2),hl,n=18);box((0,.55,.62),(.34,1.0,.16),k_,bv=.07)
    for s in(-1,1):cyl((s*.36,.1,.45),(s*.36,1.35,.45),.15,.13,stl,n=20);cyl((s*.36,1.35,.45),(s*.36,1.4,.45),.2,.2,k_,n=20);box((s*.44,-.35,.55),(.4,.4,.05),y,None,(0,0,s*.4),bv=.02)
    for i in range(6):a=i/6*math.tau;box((math.cos(a)*.2,1.62,.6+math.sin(a)*.2),(.3,.04,.1),stl,None,(0,-a,.4),bv=.01)
    torus((0,1.62,.6),.36,.05,y,rot=(math.pi/2,0,0),a=34,b=8);rv('x_scoot',3.6,1.6)
if want('x_sub'):
    y=mat('sy2',0xf0a81a,.25,coat=1);sph((0,.1,.8),(.95,2.1,.8),y,n=48);sph((0,-1.0,1.05),(.72,.8,.62),mat('gls3',0x123a52,.03,.5,coat=1),n=40);torus((0,-1.0,1.05),.75,.07,stl,a=40,b=8);cyl((0,.7,1.5),(0,.7,1.85),.36,.33,y,n=26);cyl((0,.7,1.85),(0,.7,1.9),.28,.28,stl,n=22)
    for s in(-1,1):
        box((s*.95,.9,.7),(.9,.6,.07),y,None,(0,0,s*-.2),bv=.02);cyl((s*.85,-.7,.55),(s*.85,-1.3,.55),.13,.15,stl,n=18);cyl((s*.85,-1.3,.55),(s*.85,-1.32,.55),.13,.13,hl,n=18);[cyl((s*.96,-.1+i*.6,.85),(s*.99,-.1+i*.6,.85),.17,.17,stl,n=18) for i in range(2)]
    torus((0,2.35,.8),.55,.07,stl,rot=(math.pi/2,0,0),a=34,b=8);[box((math.cos(a)*.27,2.35,.8+math.sin(a)*.27),(.5,.05,.16),stl,None,(0,-a,.4),bv=.01) for a in[i/4*math.tau for i in range(4)]];box((0,1.9,1.2),(.08,.7,.7),y,bv=.03);rv('x_sub',5.2,3.0)
def bump(n,c1,c2):
    a=mat('b'+n,c1,.2,coat=1);b=mat('c'+n,c2,.2,coat=1);cyl((0,0,.2),(0,0,.46),1.02,1.02,k_,n=48);torus((0,0,.33),1.02,.14,k_,a=54);sph((0,-.1,.55),(.92,1.0,.34),a,n=44);box((0,.35,.72),(1.0,.75,.2),k_,bv=.1);box((0,.75,.9),(1.05,.2,.42),b,bv=.08);box((0,-.62,.86),(.5,.5,.07),b,None,(.25,0,0),bv=.03)
    for s in(-1,1):sph((s*.45,-.93,.62),(.13,.1,.12),hl,n=14);torus((s*.74,.1,.62),.2,.05,LB[0 if s>0 else 2],a=24,b=8)
    cyl((0,.95,.7),(0,1.05,2.4),.025,.02,stl,n=8);rv(n,3.2,2.6)
if want('x_bump0'):bump('x_bump0',0xe02038,0xffc21a)
if want('x_bump1'):bump('x_bump1',0x1f6fe0,0xf8f4ea)
if want('x_kart'):
    r_=mat('rk',0x1fb86a,.22,coat=1);box((0,0,.28),(.75,2.0,.14),r_,bv=.05);sph((0,-.85,.42),(.42,.5,.2),r_,n=28);box((0,.35,.5),(.5,.5,.3),k_,bv=.08);box((0,.62,.72),(.5,.12,.5),k_,bv=.05);box((0,.95,.45),(.6,.34,.34),stl,bv=.05)
    for s in(-1,1):
        for y in(-.75,.8):cyl((s*.46,y,.28),(s*.72,y,.28),.26,.26,k_,n=24);cyl((s*.72,y,.28),(s*.735,y,.28),.13,.13,RB[3],n=16)
        box((s*.48,.05,.34),(.14,.9,.16),RB[1],bv=.05)
    rv('x_kart',2.8,1.8)
print('OK')
