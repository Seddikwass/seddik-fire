# La Table du Geant, Tunis Sauvage (ville abandonnee), vehicules assortis
_s=open('prest5.py').read();exec(_s[:_s.index("# ---- cartes gratuites")])
enam=mat('enam',0x1d5fae,.18,.1,coat=1,var=.12,vs=3);por=mat('por',0xf4efe2,.16,coat=1);redc=mat('redc',0xc41a14,.28,.35,coat=.6);yel=mat('yel',0xf2b61c,.3,.1,coat=.5);tin=mat('tin',0xb8bcc0,.22,.95,bump=.05,bs=30);cous=mat('cous',0xe2a848,.85,bump=1.0,bs=46,var=.45,vs=14,c2=0xb87826);car=mat('car',0xe8701a,.4,bump=.2,bs=14);cour=mat('cour',0x4c8a2c,.45,var=.5,vs=5,c2=0x9ac25a);pch=mat('pch',0xe6c476,.5,bump=.2,bs=20);viande=mat('via',0x8a4a26,.6,bump=.7,bs=12,var=.4,vs=5);pim=mat('pim',0xcf1a10,.14,coat=1);pv=mat('pv',0x3f8a28,.4);pate=mat('pate',0xd8963c,.55,bump=.5,bs=18,var=.4,vs=6,c2=0xa8621c);miel=mat('miel',0xc8741a,.08,coat=1);oli=mat('oli',0x5a6a20,.22,coat=1);oln=mat('oln',0x2a1a24,.16,coat=1);ora=mat('ora',0xf08018,.45,bump=.35,bs=60);pulp=mat('pulp',0xffa030,.22,coat=.8,var=.3,vs=12);blc=mat('blc',0xfffaf0,.5);the=mat('the',0x9a4a10,.04,coat=1,emit=0x5a2404,es=.25);verre=mat('vr',0xd8ece8,.02,coat=1);bois=mat('bois',0xb87a40,.5,bump=.3,bs=10,var=.4,vs=2.2,c2=0x85501f);fer=mat('fer',0xd0d4d8,.16,1);sard=mat('sard',0x9ab0bc,.18,.75,var=.4,vs=5,c2=0x4a6474);huile=mat('hui',0xd8a020,.05,coat=1)
gfeu=mat('gf',0x4e8a34,.6,var=.5,vs=2,c2=0x2c5e1c);gfe2=mat('gf2',0x78a83c,.6,var=.4,vs=2,c2=0x4a7a24)
def pepper(p,a,L,r,m=pim):
    g=empty('pp',p,a);pr=Vector((0,0,r))
    for i in range(12):t=(i+1)/12;q=Vector((L*t,math.sin(t*2.6)*L*.16,r));w=r*(1-t)**.6+.02;cyl(pr,q,r*(1-i/12)**.6+.02,w,m,g,16);sph(q,(w,w,w),m,g,14);pr=q
    sph((0,0,r),(r*.9,r*1.02,r*1.02),m,g,16);cyl((-.05,0,r),(-r*1.2,r*.4,r*1.5),r*.34,r*.18,pv,g,10);return g
def bandr(k):
    # toits : boite a the, sardines, boite de harissa couchee
    if k==0:
        box((0,0,-.2),(9.9,7.9,1.0),mat('bt',0x0e6a5a,.25,.4,coat=.7,var=.15,vs=2),bv=.35);box((0,0,.32),(9.1,7.1,.12),mat('bt2',0xe8c25a,.25,.8),bv=.05);box((0,0,.38),(8.5,6.5,.12),mat('bt',0x0e6a5a,.25,.4),bv=.05)
        cyl((0,0,.4),(0,0,.5),2.35,2.35,mat('bt2',0xe8c25a,.25,.8),n=60);cyl((0,0,.5),(0,0,.54),2.1,2.1,por,n=60)
        for i in range(8):a=i*.785;sph((math.cos(a)*1.0,math.sin(a)*1.0,.56),(.95,.3,.07),gfeu,n=16,rot=(0,0,a))
        for x in(-3.5,3.5):
            for y in(-2.4,2.4):[box((x,y,.46),(1.1,1.1,.06),mat('bt2',0xe8c25a,.25,.8),None,(0,0,q*.785),bv=.02) for q in(0,1)];sph((x,y,.5),(.3,.3,.1),redc,n=16)
    elif k==1:
        box((0,0,-.15),(9.9,7.9,1.1),tin,bv=.5);box((0,0,.38),(9.0,7.0,.05),huile,bv=.02)
        for s in(-1,1):box((0,s*3.75,.5),(9.4,.2,.3),tin,bv=.08);box((s*4.75,0,.5),(.2,7.3,.3),tin,bv=.08)
        for i in range(6):
            x=-3.6+i*1.18;sph((x,.2,.55),(.56,2.7,.36),sard,n=30);cyl((x,-2.3,.55),(x,-2.9,.55),.2,.42,sard,n=12);sph((x+.2,2.1,.78),(.1,.1,.08),blk,n=10)
        cyl((3.9,-3.6,1.1),(3.9,3.6,1.1),.75,.75,tin,n=40);[cyl((3.9,-3.5+i*1.0,1.1),(3.9,-3.4+i*1.0,1.1),.79,.79,tin,n=40) for i in range(8)]
        for i in range(4):pepper((-3.4+i*1.9,-1.4+(i%2)*1.6,.9),i*1.7,1.0,.11)
    else:
        box((0,0,-.2),(9.9,7.9,1.0),redc,bv=.3);box((0,0,.32),(9.2,3.2,.08),yel,bv=.03);box((0,0,.37),(8.8,2.7,.06),redc,bv=.02);[pepper((-2.9+i*2.4,-.35,.4),.25,2.0,.3) for i in range(3)]
        for s in(-1,1):box((0,s*2.9,.33),(9.2,.3,.08),yel,bv=.03);[sph((-4+i*1.0,s*2.3,.33),(.26,.26,.08),blc,n=14) for i in range(9)]
    rend('ge%d'%k,10.4,8.6,60)
for k in range(3):
    if want('ge%d'%k):bandr(k)
rr=random.Random(12)
if want('cousc'):# grand plat de couscous
    cyl((0,0,0),(0,0,.5),1.6,2.0,por,n=60);cyl((0,0,.5),(0,0,1.1),2.6,4.1,por,n=80);torus((0,0,1.1),4.1,.16,enam,a=90,b=12);torus((0,0,1.02),3.75,.07,enam,a=90,b=8)
    for i in range(24):a=i/24*math.tau;sph((math.cos(a)*3.92,math.sin(a)*3.92,1.13),(.13,.13,.05),yel,n=10)
    sph((0,0,1.0),(3.55,3.55,1.45),cous,n=70)
    for i in range(420):a=rr.random()*6.28;q=3.5*math.sqrt(rr.random());z=1.0+1.45*math.sqrt(max(0,1-(q/3.55)**2));sph((math.cos(a)*q,math.sin(a)*q,z),(.07,.07,.06),cous,n=6)
    for i in range(7):a=i/7*math.tau;p=Vector((math.cos(a)*1.9,math.sin(a)*1.9,2.25));d=Vector((-math.sin(a),math.cos(a),.0));cyl(p-d*.75,p+d*.75,.36,.2,car if i%2 else cour,n=22);sph(p-d*.75,(.36,.36,.36),car if i%2 else cour,n=18)
    for x,y in((.3,.2),(-.55,-.3),(.35,-.65)):sph((x,y,2.75),(.62,.5,.46),viande,n=24,rot=(.2,.3,x*3))
    for i in range(34):a=rr.random()*6.28;q=1.2+rr.random()*2.0;z=1.0+1.45*math.sqrt(max(0,1-(q/3.55)**2));sph((math.cos(a)*q,math.sin(a)*q,z+.08),(.16,.16,.15),pch,n=12)
    for i in range(3):a=i*2.1+.6;pepper((math.cos(a)*2.7,math.sin(a)*2.7,1.75),a+1.2,1.7,.2,pim if i else pv)
    rend('cousc',9.2,9.4,54,.42,1.0)
if want('theiere'):# theiere emaillee
    cyl((0,0,0),(0,0,.3),1.3,1.5,enam,n=50);sph((0,0,1.75),(2.0,2.0,1.65),enam,n=64);cyl((0,0,3.05),(0,0,3.35),1.15,1.05,enam,n=50);torus((0,0,3.3),1.1,.08,gold,a=50,b=10);sph((0,0,3.35),(1.05,1.05,.45),enam,n=44);sph((0,0,3.9),(.24,.24,.24),gold,n=20)
    pr=Vector((1.6,0,1.3))
    for i in range(14):t=(i+1)/14;q=Vector((1.6+1.9*t,0,1.3+2.1*t**1.5));cyl(pr,q,.52-.3*t+.03,.5-.3*t,enam,n=22);pr=q
    torus(pr,.24,.05,gold,rot=(0,.7,0),a=24,b=8);H_=[Vector((-1.7-1.3*math.sin(t*math.pi),0,.9+2.1*t)) for t in[i/16 for i in range(17)]];[cyl(p,q,.17,.17,enam,n=14) for p,q in zip(H_,H_[1:])]
    for i in range(9):a=-1.57+(i-4)*.3;x,y=math.cos(a)*1.9,math.sin(a)*1.9;[sph((x*.99+math.cos(j*1.256)*.0,y,1.75+math.sin(j*1.256)*.22),(.13,.1,.13),blc,n=8) for j in range(5)];sph((x*1.02,y*1.02,1.75),(.1,.1,.1),yel,n=8)
    rend('theiere',7.6,7.0,64,.65,1.7)
if want('verre'):# verre de the a la menthe et pignons
    cyl((0,0,0),(0,0,.12),.8,.8,verre,n=40);cyl((0,0,.12),(0,0,2.0),.78,1.0,the,n=46);torus((0,0,2.05),1.0,.06,gold,a=50,b=10);torus((0,0,1.4),.955,.04,gold,a=50,b=8);torus((0,0,.7),.875,.04,gold,a=50,b=8);cyl((0,0,2.0),(0,0,2.02),.96,.96,mat('the2',0xc86a18,.03,coat=1,emit=0x7a3408,es=.3),n=46)
    for i in range(9):a=rr.random()*6.28;q=rr.random()*.7;sph((math.cos(a)*q,math.sin(a)*q,2.05),(.13,.07,.06),blc,n=10,rot=(0,0,a))
    for i in range(6):a=i*1.05;sph((.35+math.cos(a)*.38,.3+math.sin(a)*.3,2.18+.05*i),(.36,.2,.05),gfe2 if i%2 else gfeu,n=14,rot=(.2,0,a))
    rend('verre',2.8,3.6,86,.62,1.0)
if want('harissa'):# boite debout
    cyl((0,0,0),(0,0,3.6),1.55,1.55,tin,n=70);cyl((0,0,.25),(0,0,3.35),1.575,1.575,yel,n=70);cyl((0,0,.9),(0,0,2.7),1.59,1.59,redc,n=70);[torus((0,0,z),1.56,.07,tin,a=70,b=8) for z in(.05,3.58)];cyl((0,0,3.5),(0,0,3.55),1.42,1.42,mat('har',0xb81a0a,.35,bump=.8,bs=14,coat=.5),n=60)
    g=empty('l',(1.35,-.2,3.75));cyl((1.3,.6,3.6),(1.75,.7,4.9),1.35,1.35,tin,n=60) if 0 else None
    for s in range(3):a=-1.57+(s-1)*.62;x,y=math.cos(a)*1.62,math.sin(a)*1.62;cyl((x,y,2.35),(x*1.0,y,1.25),.2,.03,pim,n=14);sph((x,y,2.35),(.2,.12,.2),pim,n=12);cyl((x,y,2.4),(x+.05,y,2.62),.06,.04,pv,n=8)
    sph((.1,.2,3.62),(.9,.8,.25),mat('har',0xb81a0a,.35),n=30);rend('harissa',4.2,6.0,64,.62,1.8)
if want('brik'):# brik a l'oeuf, citron
    vs=[(-1.8,-1.0,0),(1.8,-1.0,0),(0,1.7,0),(-1.6,-.85,.5),(1.6,-.85,.5),(0,1.45,.55)];cyl((0,.1,-.02),(0,.1,.06),2.4,2.4,por,n=60);torus((0,.1,.08),2.35,.08,enam,a=60,b=8);mesh(vs,[(0,1,4,3),(1,2,5,4),(2,0,3,5),(3,4,5)],pate)
    for i in range(70):u,v=rr.random(),rr.random();u,v=(u,v) if u+v<1 else (1-u,1-v);p=Vector(vs[3])+(Vector(vs[4])-Vector(vs[3]))*u+(Vector(vs[5])-Vector(vs[3]))*v;sph(p,(.12+rr.random()*.16,.1+rr.random()*.14,.07),pate if i%3 else mat('pat2',0xf0c060,.5),n=9)
    sph((.5,-.6,.5),(.4,.3,.14),yel,n=18);cyl((1.5,1.1,.1),(1.5,1.1,.3),.55,.55,yel,n=30);cyl((1.5,1.1,.3),(1.5,1.1,.32),.48,.48,mat('cit',0xfff0a0,.2,coat=1),n=30);[box((1.5,1.1,.33),(.9,.03,.02),blc,None,(0,0,i*.785),bv=0) for i in range(4)];rend('brik',5.2,5.0,62,.4,.2)
if want('piment'):pepper((-2.3,0,0),0,4.6,.62);rend('piment',6.0,3.0,56,.35,.4)
if want('orangeg'):
    sph((0,0,1.4),(1.45,1.45,1.38),ora,n=60);cyl((0,0,2.74),(0,0,2.8),.14,.12,pv,n=10);sph((.5,.3,2.75),(.7,.3,.06),gfeu,n=18,rot=(.1,.3,.5));cyl((1.9,-1.5,.0),(1.9,-1.5,.35),1.05,1.05,ora,n=44);cyl((1.9,-1.5,.35),(1.9,-1.5,.37),.97,.97,blc,n=44);[sph((1.9+math.cos(i*.785)*.5,-1.5+math.sin(i*.785)*.5,.37),(.42,.17,.05),pulp,n=14,rot=(0,0,i*.785)) for i in range(8)];rend('orangeg',6.2,5.6,62,.5,1.0)
if want('makroud'):
    for i,(x,y,z,a) in enumerate(((0,0,.3,.2),(1.5,.2,.3,-.5),(-1.4,.4,.3,.9),(.3,1.3,.3,.4),(.2,.5,.95,1.1))):
        g=empty('m',(x,y,z),a);vs=[(-.85,-.4,-.3),(.45,-.4,-.3),(.85,.4,-.3),(-.45,.4,-.3)];vs=vs+[(a_,b_,.3) for a_,b_,c_ in vs];mesh(vs,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],pate,g);[box((-.5+j*.3,0,.31),(.05,.8,.03),miel,g,(0,0,-.46),bv=0) for j in range(4)];sph((.35,-.41,0),(.3,.04,.17),mat('dat',0x4a2010,.3),g,14);sph((.1,.1,.32),(.3,.2,.03),miel,g,14);[sph((rr.uniform(-.5,.5),rr.uniform(-.3,.3),.33),(.05,.035,.03),blc,g,6) for _ in range(6)]
    rend('makroud',4.8,4.2,66,.5,.5)
if want('olives'):
    for i,(x,y) in enumerate(((0,0),(1.0,.3),(-.9,.4),(.3,1.0),(-.5,-.8),(.8,-.8))):sph((x,y,.46),(.46,.62,.46),oli if i%2 else oln,n=28,rot=(0,0,i));sph((x+.1,y-.5,.6),(.09,.09,.09),pim,n=10) if i%2 else None
    [sph((-1.6+i*.2,1.4,.4),(.4,.16,.05),gfeu,n=12,rot=(0,0,i*1.3)) for i in range(5)];rend('olives',4.2,4.0,70,.45,.4)
if want('sucre'):
    for x,y,z,a in((0,0,.5,.1),(1.2,.3,.5,.7),(.4,1.2,.5,-.3),(.5,.45,1.5,.4)):box((x,y,z),(1,1,1),mat('suc',0xfffdf6,.75,bump=.7,bs=50),None,(0,0,a),bv=.1)
    rend('sucre',4.4,4.0,70,.5,.8)
if want('chech'):# chechia geante
    cyl((0,0,0),(0,0,2.1),2.1,1.95,mat('ch_',0xb4141c,.85,bump=.6,bs=40,var=.2,vs=3),n=70);sph((0,0,2.05),(1.95,1.95,.35),mat('ch_',0xb4141c,.85),n=60);cyl((0,0,2.3),(0,0,2.6),.12,.1,blk,n=12)
    for i in range(26):a=-1.2+rr.random()*.8;q=.0;pr=Vector((0,0,2.55));[None]
    for i in range(22):a=-1.0+rr.random()*.7;e=Vector((math.cos(a)*2.05,math.sin(a)*2.05,2.2));f_=e+Vector((math.cos(a)*.15,math.sin(a)*.15,-1.4));cyl((0,0,2.5),e,.035,.035,blk,n=5);cyl(e,f_,.035,.03,blk,n=5)
    rend('chech',5.0,5.2,64,.6,1.1)
if want('four'):# fourchette et couteau a plat
    cyl((-1.4,-7,.25),(-1.4,1.8,.25),.32,.2,fer,n=16);sph((-1.4,-7,.25),(.5,.9,.2),fer,n=20);sph((-1.4,3.1,.25),(1.05,1.5,.18),fer,n=30);[cyl((-2.2+i*.53,3.7,.25),(-2.2+i*.53,7.2,.25),.17,.09,fer,n=12) for i in range(4)]
    cyl((1.6,-7,.25),(1.6,-.6,.25),.42,.36,bois,n=18);box((1.75,3.2,.25),(.95,7.6,.12),fer,bv=.05);sph((1.75,7.0,.25),(.47,.9,.06),fer,n=22);rend('four',6.4,16,34,.12,.2)
if want('cuill'):# cuillere de bois geante (evenement)
    sph((0,-3.4,.4),(1.9,2.4,.6),bois,n=50);sph((0,-3.4,.75),(1.55,2.0,.45),mat('boi2',0x8a5628,.6,bump=.3,bs=10),n=44);cyl((0,-1.3,.45),(0,6.5,.45),.42,.34,bois,n=24);sph((0,6.5,.45),(.45,.5,.4),bois,n=20);torus((0,5.9,.45),.4,.06,redc,rot=(math.pi/2,0,0),a=24,b=8);rend('cuill',5.0,13.6,50,.05,.2)
# ---- Tunis Sauvage
k_=mat('k_',0x15171a,.6,.1)
bet=mat('bet',0x9a948a,.95,bump=.9,bs=9,var=.5,vs=1.6,c2=0x5e5a52);bet2=mat('bet2',0xb8a88c,.95,bump=.9,bs=8,var=.55,vs=1.4,c2=0x6e6250);rou=mat('rou',0x8a4a22,.85,.2,bump=.7,bs=12,var=.6,vs=4,c2=0x4a2412);noi=mat('noi',0x1a1816,.95)
IV=[mat('iv%d'%i,c,.55) for i,c in enumerate((0x3c7a24,0x55962e,0x2c5e1c,0x7aac3c))]
def leaves(pts,n,s=.16,up=.25):
    # feuilles : un seul maillage par teinte
    for k in range(4):
        vs=[];fs=[]
        for _ in range(n//4):
            c,r=pts[rr.randrange(len(pts))];a=rr.random()*6.28;q=r*math.sqrt(rr.random());p=Vector((c[0]+math.cos(a)*q,c[1]+math.sin(a)*q,c[2]+rr.random()*up));b=rr.random()*6.28;t=rr.uniform(-.7,.7);l=s*rr.uniform(.7,1.5);u=Vector((math.cos(b),math.sin(b),t)).normalized();w=u.cross(Vector((0,0,1))).normalized()+Vector((0,0,rr.uniform(-.5,.5)));n0=len(vs);vs+=[p-u*l,p+w*l*.55+u*l*.1,p+u*l,p-w*l*.55+u*l*.1];fs.append((n0,n0+1,n0+2,n0+3))
        mesh(vs,fs,IV[k])
def vine(a,b,w=.3,n=9):
    a,b=Vector(a),Vector(b);P_=[];s=Vector((-(b-a).y,(b-a).x,0)).normalized()
    for i in range(n+1):t=i/n;p=a.lerp(b,t)+s*(math.sin(t*7+a.x)*.35);P_.append(p)
    [cyl(p,q,.045,.04,wd,n=6) for p,q in zip(P_,P_[1:])];return[((p.x,p.y,p.z),w) for p in P_]
def ruin(k):
    m=bet if k!=1 else bet2;slab(10,8,m,None,.7);H_=[((-1.6,.8),1.9),((2.7,-1.6),1.3)] if k==0 else [((1.8,1.2),2.1)] if k==1 else [((-2.8,-1.6),1.4),((.8,1.6),1.6),((3.6,-2.2),.9)]
    for (x,y),r in H_:
        vs=[];n=22
        for i in range(n):a=i/n*math.tau;q=r*(1+.24*math.sin(a*3+k)+.12*math.sin(a*7));vs.append((x+math.cos(a)*q,y+math.sin(a)*q,.03))
        mesh(vs,[tuple(range(n))],noi)
        for i in range(n):p=Vector(vs[i]);sph(p,(.2+rr.random()*.25,.2+rr.random()*.2,.16),m,n=7);[cyl(p,p+(Vector((x,y,.2))-p)*rr.uniform(.2,.5)+Vector((0,0,.25)),.03,.03,rou,n=5)] if i%2 else None
        for i in range(16):a=rr.random()*6.28;q=rr.random()*r*.8;s=.12+rr.random()*.3;box((x+math.cos(a)*q,y+math.sin(a)*q,-.0),(s,s*.8,s*.6),bet2 if i%2 else m,None,(rr.random(),rr.random(),a),bv=.02)
    for i in range(46):x,y=rr.uniform(-4.6,4.6),rr.uniform(-3.6,3.6);s=.07+rr.random()*.2;box((x,y,.08),(s,s,s*.7),m,None,(rr.random(),0,rr.random()*3),bv=.01)
    P_=[];
    for a,b in(((-4.9,3.9,.75),(-1.8,1.6,.1)),((-4.9,-1.0,.75),(-2.0,-2.4,.1)),((4.9,3.6,.75),(1.6,2.8,.1)),((4.9,-3.4,.75),(2.2,-3.0,.1)),((-1,-3.9,.75),(.6,-1.2,.1)),((-4.8,3.9,.75),(3.2,3.85,.75)),((4.85,3.5,.75),(4.85,-1.8,.75)))[k%2:]:P_+=vine(a,b,.5)
    P_+=[((-4.0,3.0,.15),1.1),((4.1,-2.9,.15),1.0),((-4.2+k*2,-3.1,.15),.9)];leaves(P_,2600,.13)
    if k==0:ac(3.4,2.2);cyl((-3.9,-2.4,0),(-3.9,-2.4,1.0),.5,.5,rou,n=24)
    if k==1:box((-3.0,-1.6,.3),(2.2,1.6,.5),rou,None,(.1,.12,.2),bv=.04);panel(-3,1.6,0)
    if k==2:cyl((3.3,2.4,.2),(1.2,3.1,.6),.06,.05,irn,n=8);sph((3.4,2.3,.5),(.6,.6,.25),wht,n=24)
    rend('ap%d'%k,10.4,8.8,60)
for k in range(3):
    if want('ap%d'%k):ruin(k)
def wreckbody(L,W,H_,m,win=5):
    box((0,0,H_/2+.35),(L,W,H_),m,bv=.18);box((0,0,H_+.36),(L-.5,W-.4,.06),m,bv=.03)
if want('busr'):
    yb=mat('yb',0xd8a81c,.6,.2,bump=.3,bs=10,var=.55,vs=1.5,c2=0x7a4a1c);wreckbody(9.6,2.6,2.3,yb)
    for s in(-1,1):[box((-3.9+i*1.3,s*1.31,1.95),(1.05,.05,.85),noi,bv=.02) for i in range(7)];box((0,s*1.32,1.1),(9.2,.04,.22),mat('rb',0xa8261c,.6,var=.4,vs=3),bv=0);[cyl((x,s*1.05,.45),(x,s*1.38,.45),.5,.5,k_,n=26) for x in(-3.1,3.0)]
    box((-1.5,0,2.72),(1.6,1.5,.03),noi,bv=.02);box((2.4,.1,2.72),(1.3,1.4,.14),rou,bv=.03);box((4.82,0,1.85),(.05,2.2,1.1),noi);leaves(vine((-4.8,1.2,2.8),(3.8,-.9,2.8),.55)+vine((-1,-1.3,2.7),(4.7,1.2,2.8),.5)+[((-4.2,-.6,2.75),.8),((4.2,.8,2.75),.7),((-4.6,-1.5,.2),1.0),((4.4,-1.6,.2),1.0),((0,-1.7,.2),.8)],3200,.14);rend('busr',11,6.4,56,.6,1.2)
if want('metro'):# rame verte de Tunis deraillee
    vg=mat('vg',0x1f7a4a,.5,.2,bump=.25,bs=10,var=.5,vs=1.3,c2=0x4a4a2c);bl2=mat('bl2',0xe6e2d4,.6,var=.4,vs=2,c2=0x9a8a6a)
    for i,(x,y,a) in enumerate(((-6.2,0,.06),(3.4,.5,-.16))):
        g=empty('w',(x,y,0),a);box((0,0,1.55),(9.0,2.5,2.3),vg,g,bv=.3);box((0,0,2.72),(8.4,2.1,.1),bl2,g,bv=.04);[box((-3.6+j*1.2,s*1.26,2.0),(.95,.05,.8),noi,g,bv=.02) for j in range(7) for s in(-1,1)];[box((0,s*1.27,1.35),(8.7,.04,.3),bl2,g,bv=0) for s in(-1,1)];box((-1.5+i*2,0,2.85),(2.2,1.3,.25),irn,g,bv=.05);[cyl((-3+q*6,-1.1,.35),(-3+q*6,1.1,.35),.35,.35,k_,g,20) for q in(0,1)];box((1.6,.2,2.79),(1.3,1.0,.03),noi,g,bv=0)
    cyl((-1.7,.1,1.3),(-1.0,.2,1.3),.8,.8,k_,n=20);leaves(vine((-10.4,1.0,2.85),(-2.4,-1,2.85),.6)+vine((-.6,-.8,2.85),(7.6,.4,2.85),.6)+[((-10.5,-1.6,.2),1.2),((-1.4,-1.5,.2),1.2),((7.6,-1.7,.2),1.1),((-5,-1.8,.2),.8)],4200,.15);rend('metro',20.5,7.2,46,.6,1.2)
if want('heli'):
    kh=mat('kh',0x5a6238,.6,.2,bump=.3,bs=10,var=.5,vs=1.6,c2=0x34381e);g=empty('h',(0,0,0),0);g.rotation_euler=(.16,-.05,.1);sph((0,-1.2,1.3),(1.35,2.5,1.2),kh,g,50);sph((0,-2.7,1.55),(1.05,1.2,.9),mat('gl9',0x1c2a30,.05,.3,coat=1),g,36);cyl((0,.8,1.5),(0,6.4,1.9),.6,.2,kh,g,24);box((0,6.3,2.4),(.1,.9,1.5),kh,g,bv=.03);cyl((0,-.9,2.3),(0,-.9,2.9),.25,.2,irn,g,16)
    for a,L_ in((.4,5.6),(1.97,3.0),(3.54,5.4),(5.1,4.2)):g2=empty('p',(0,-.9,2.9),a,g);box((L_/2,0,0),(L_,.34,.06),irn,g2,(0,.05,0),bv=.02)
    for s in(-1,1):box((s*1.35,-.9,1.25),(.06,1.4,1.3),noi,g,bv=.03);cyl((s*1.1,-2.6,.2),(s*1.1,1.2,.2),.09,.09,irn,g,10)
    leaves(vine((-1,-2.6,2.2),(.4,5.4,2.4),.5)+[((-1.8,-.4,.2),1.3),((1.8,.8,.2),1.2),((.5,4.6,.2),.9)],2600,.15);rend('heli',11.6,12.8,50,.45,1.4)
if want('horl'):# tour de l'horloge, penchee et couverte de lierre
    g=empty('t',(0,0,0));g.rotation_euler=(0,.05,0);box((0,0,.4),(4.2,4.2,.8),bet2,None,bv=.1)
    for s in(-1,1):
        for t in(-1,1):box((s*1.0,t*1.0,3.6),(.5,.5,6.0),bet,g,bv=.06)
    for i in range(6):
        for s in(-1,1):box((0,s*1.0,1.4+i*1.0),(1.7,.16,.5),brz,g,bv=.03);box((s*1.0,0,1.4+i*1.0),(.16,1.7,.5),brz,g,bv=.03)
    box((0,0,7.1),(3.1,3.1,1.9),bet2,g,bv=.12);cyl((0,-1.5,7.1),(0,-1.62,7.1),.85,.85,mat('cad',0xf2ead0,.4,emit=0xffe0a0,es=.25),g,40);torus((0,-1.6,7.1),.85,.08,brz,g,(math.pi/2,0,0),a=40,b=8);cyl((0,-1.66,7.1),(.1,-1.66,7.6),.05,.03,blk,g,6);cyl((0,-1.66,7.1),(-.5,-1.66,6.9),.05,.03,blk,g,6);cyl((0,0,8.0),(0,0,9.6),1.4,.1,brz,g,8)
    P_=[]
    for s,t in((-1,-1),(1,-1),(1,1)):P_+=[((s*1.1,t*1.15,.6+i*.55),.4) for i in range(11 if s<0 else 8)]
    P_+=[((-1.4,-1.5,6.4),.7),((1.2,-1.4,8.0),.6),((-1.5,-2.3,.3),1.2),((1.8,-2.2,.3),1.1),((0,2,.4),1.2)];leaves(P_,3800,.15,.5);rend('horl',6.4,11.6,56,.8,4.0)
if want('barri'):
    for i in range(5):
        for j in range(3-(i%2)):torus((-1.8+i*.95,0+.1*(j%2),.22+j*.34),.42,.17,k_,a=26,b=10)
    box((1.9,.1,.75),(1.4,.12,1.4),rou,None,(.2,0,.1),bv=.02);[box((-1.4+i*1.3,-.5,.7),(1.9,.1,.22),wd2,None,(0,.3*(-1)**i,.1),bv=.02) for i in range(3)];cyl((-2.7,-.2,0),(-2.7,-.2,1.1),.42,.42,rou,n=26);sph((-2.7,-.2,1.12),(.36,.36,.16),mat('fe2',0xff7a10,.5,emit=0xff6a00,es=3),n=16);cyl((2.6,-.4,0),(2.6,-.4,1.0),.38,.38,mat('brb',0x2a5a8a,.5,.4,var=.5,vs=3),n=24);[box((-.4+i*.5,-.95,.15),(.5,.32,.26),mat('sac',0x9a8a60,.95,bump=.5,bs=20),None,(0,0,.1*i),bv=.1) for i in range(4)];rend('barri',6.6,3.8,66,.55,.5)
if want('gravat'):
    for i in range(44):a=rr.random()*6.28;q=rr.random()**.7*1.5;s=.18+rr.random()*.5*(1-q/2.2);box((math.cos(a)*q,math.sin(a)*q,.15+.5*max(0,1-q)),(s,s*.8,s*.6),(bet,bet2,rou)[i%7//3],None,(rr.random()*2,rr.random(),a),bv=.03)
    [cyl((rr.uniform(-.8,.8),rr.uniform(-.8,.8),.2),(rr.uniform(-1.4,1.4),rr.uniform(-1.2,1.2),1.0),.03,.03,rou,n=5) for _ in range(7)];leaves([((-.9,-.6,.3),.7),((.8,.7,.3),.6)],600,.13);rend('gravat',4.0,3.8,66,.45,.3)
for f_ in range(4):
    if want('inf%d'%f_):# infecte vu de dessus : 4 images de marche
        ph=f_/4*math.tau;sk=mat('skn',0x7a9a6a,.7,var=.5,vs=5,c2=0x4c6844);cl=mat('clo',0x4a4438,.95,bump=.5,bs=18,var=.6,vs=5,c2=0x6e2a1c);pa=mat('pan',0x2c3038,.95,var=.5,vs=5);ey=mat('eyz',0xd8ff40,.3,emit=0xc8ff20,es=6);w=math.sin(ph)
        sph((0,0,1.3),(.34,.2,.42),cl,n=26);sph((.06*w,-.12,1.86),(.17,.2,.2),sk,n=24);sph((.06*w,-.04,1.97),(.16,.18,.13),blk,n=16);[sph((.06*w+s*.07,-.31,1.88),(.035,.03,.03),ey,n=8) for s in(-1,1)]
        for s in(-1,1):
            q=s*w;cyl((s*.3,0,1.55),(s*.36,-.32-.1*q,1.45),.1,.08,cl,n=12);cyl((s*.36,-.32-.1*q,1.45),(s*(.26+.05*q),-.72-.12*q,1.5),.07,.06,sk,n=12);sph((s*(.26+.05*q),-.82-.12*q,1.5),(.07,.12,.05),sk,n=10);cyl((s*.14,.05,.95),(s*.16,-.3*q,.5),.13,.1,pa,n=12);cyl((s*.16,-.3*q,.5),(s*.16,-.38*q+.15*max(0,-q),.08),.09,.08,pa,n=12);sph((s*.16,-.38*q-.1,.06),(.09,.2,.07),blk,n=10)
        rend('inf%d'%f_,1.5,2.0,110,.001,1.0)
# ---- vehicules
so.rotation_euler=(-.5,-.55,0);light(3.6,(1,.95,.88),.9);k_=mat('k_',0x15171a,.6,.1);hl=mat('hlx',0xfff2cf,.2,emit=0xffe6b8,es=4)
def roue(s,y,r=.46,w=.34,x=.72,m=None):cyl((s*x,y,r),(s*(x+w),y,r),r,r,k_,n=30);cyl((s*(x+w),y,r),(s*(x+w+.02),y,r),r*.5,r*.5,m or irn,n=20)
if want('x_theb'):# scooter-citron
    lm=mat('lm',0xffd21a,.35,bump=.3,bs=40,coat=.6)
    for y in(-1.05,1.05):torus((0,y,.45),.4,.15,k_,rot=(0,math.pi/2,0),a=34,b=10);cyl((-.16,y,.45),(.16,y,.45),.3,.3,lm,n=30);[cyl((s*.165,y,.45),(s*.17,y,.45),.25,.25,mat('cit',0xfff0a0,.2,coat=1),n=30) for s in(-1,1)]
    sph((0,-.35,.98),(.32,.7,.3),lm,n=34);sph((0,-1.1,.96),(.15,.24,.14),lm,n=20);box((0,.55,.95),(.36,.8,.16),mat('sel',0x3a7a28,.7),bv=.07);sph((0,1.15,1.0),(.26,.4,.2),lm,n=24);sph((0,1.55,1.0),(.1,.16,.09),pv,n=14)
    for s in(-1,1):sph((s*.13,-1.2,1.08),(.08,.06,.07),hl,n=12);cyl((s*.1,-.75,1.1),(s*.5,-.55,1.16),.04,.04,irn,n=8);sph((s*.34,.9,.75),(.3,.16,.05),gfeu,n=14,rot=(0,.3,s*.6));cyl((s*.2,.2,.55),(s*.27,1.4,.6),.07,.09,irn,n=14)
    rv('x_theb',3.6,1.4)
if want('x_chech'):# voiture-chechia : carrosserie boite de harissa
    cyl((0,-1.9,.95),(0,1.9,.95),.92,.92,yel,n=60);cyl((0,-1.2,.95),(0,1.2,.95),.935,.935,redc,n=60);[torus((0,y,.95),.92,.06,tin,rot=(math.pi/2,0,0),a=50,b=8) for y in(-1.9,1.9)];cyl((0,-1.95,.95),(0,-1.9,.95),.86,.86,tin,n=50)
    sph((0,.1,1.68),(.7,.95,.42),mat('gv6',0x10202c,.04,.3,coat=1),n=40);cyl((0,.35,2.0),(0,.35,2.35),.5,.46,mat('ch_',0xb4141c,.85),n=34);pepper((-.55,-1.0,1.68),1.25,1.0,.13) if 0 else None
    for s in(-1,1):[roue(s,y) for y in(-1.15,1.15)];sph((s*.45,-1.96,1.05),(.17,.08,.17),hl,n=16);cyl((s*.62,1.6,.55),(s*.62,2.2,.6),.1,.12,irn,n=14);g=pepper((s*.75,-.9,1.45),1.57,1.8,.13)
    rv('x_chech',4.9,2.6)
if want('x_rat'):
    for y in(-1.05,1.05):torus((0,y,.48),.4,.17,k_,rot=(0,math.pi/2,0),a=30,b=9);cyl((-.17,y,.48),(.17,y,.48),.2,.2,rou,n=16);[box((math.sin(0)*0,y+math.cos(a)*.55,.48+math.sin(a)*.55),(.3,.1,.1),k_,bv=.02) for a in[i*.52 for i in range(12)]]
    sph((0,-.35,1.0),(.25,.5,.22),rou,n=24);box((0,.4,.95),(.34,.8,.12),mat('cui',0x4a3018,.8),bv=.05);box((0,0,.62),(.44,.8,.4),irn,bv=.05);box((0,1.2,1.02),(.7,.5,.4),mat('jer',0x4c5a30,.6,var=.5,vs=3),bv=.06);[cyl((s*.1,-.75,1.1),(s*.56,-.5,1.2),.04,.04,rou,n=8) for s in(-1,1)];cyl((.24,.1,.55),(.34,1.5,.8),.08,.1,rou,n=12);sph((0,-1.2,1.05),(.17,.1,.17),hl,n=16);sph((0,-1.45,.75),(.2,.24,.18),mat('os',0xe8dfc4,.5),n=16);[cyl((s*.12,-1.4,.9),(s*.42,-1.7,1.2),.05,.01,mat('os',0xe8dfc4,.5),n=8) for s in(-1,1)]
    rv('x_rat',3.6,1.5)
if want('x_blin'):
    bl3=mat('bl3',0x5a5c4c,.7,.35,bump=.4,bs=9,var=.55,vs=1.8,c2=0x6e3c1c);box((0,0,.95),(1.8,4.0,.8),bl3,bv=.12);box((0,.35,1.55),(1.55,1.9,.6),bl3,bv=.1);box((0,.35,1.88),(1.4,1.7,.06),rou,bv=.02);[box((0,-.72+i*.0,1.6),(1.2,.05,.16),noi,bv=0) for i in(0,)]
    for i in range(7):cyl((-.9+i*.3,-2.05,.8),(-.9+i*.3,-2.65,.85),.09,.01,irn,n=8)
    box((0,-2.05,.8),(2.1,.16,.4),rou,bv=.03);box((0,-1.4,1.38),(1.3,.9,.08),rou,bv=.02);[box((-.45+i*.3,-1.4,1.43),(.12,.8,.03),noi,bv=0) for i in range(4)];cyl((0,.5,1.9),(0,.5,2.05),.42,.42,irn,n=30);torus((-.0,1.2,1.98),.36,.13,k_,a=26,b=9)
    for s in(-1,1):[roue(s,y,.5) if 0 else roue(s,y) for y in(-1.25,1.3)];sph((s*.65,-2.0,1.15),(.15,.08,.13),hl,n=14);box((s*.98,0,1.0),(.08,2.6,.5),rou,None,(0,s*.15,0),bv=.02);[cyl((s*1.0,-1+i*.7,1.0),(s*1.3,-1+i*.7,1.02),.06,.01,irn,n=7) for i in range(4)];cyl((s*.7,1.2,1.4),(s*.7,2.1,1.75),.08,.1,irn,n=12)
    rv('x_blin',5.4,2.8)
print('OK6')
