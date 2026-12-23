# Tataouine Jurassique, Medina des Djinns, toits et caisses des cartes gratuites
import sys
_s=open('prest3.py').read();exec(_s[:_s.index("if want('md0')")])
irn=mat('irn',0x6a6e72,.4,.8,bump=.2,bs=20);wd=mat('wd',0x7a4c2a,.8,bump=.6,bs=16,var=.4,vs=3,c2=0x4e2e18);wd2=mat('wd2',0xa06a3a,.8,bump=.5,bs=18,var=.35,vs=4,c2=0x6e4422);cc=mat('cc',0xb4aca0,.9,bump=.4,bs=18,var=.22,vs=2,c2=0x8e867a);cc2=mat('cc2',0xd6cebe,.85,bump=.3,bs=18,var=.18,vs=2,c2=0xb4aa98)
blk=mat('blk',0x1b1d20,.5,.2);sol=mat('sol',0x0e2450,.12,.4,coat=1);tuil=mat('tuil',0xb4532c,.8,bump=.5,bs=12,var=.4,vs=4,c2=0x7c3218);dkg=mat('dkg',0x2c5a24,.8,var=.5,vs=3,c2=0x173812);wht=mat('wht',0xe8e6e0,.5,bump=.1,bs=12)
light(5.0,(1,.94,.84),.95)
def ac(x,y,z=0,s=1):
    box((x,y,z+.28*s),(1.0*s,.8*s,.5*s),wht,bv=.05);cyl((x,y,z+.52*s),(x,y,z+.56*s),.32*s,.32*s,blk,n=26)
    for i in range(4):box((x,y,z+.57*s),(.56*s,.07*s,.02),irn,None,(0,0,i*.785),bv=0)
def panel(x,y,z,w=1.5,h=1.0,a=.22):box((x,y,z+.25),(w,h,.05),sol,None,(-a,0,0),bv=.01);[box((x-w/2+w*i/4,y,z+.28),(.02,h,.05),irn,None,(-a,0,0),bv=0) for i in range(5)]
# ---- cartes gratuites
def chal(k):
    for s in(-1,1):
        n=13
        for i in range(n):
            t=i/(n-1);x=-4.9+9.8*t
            box((x,s*2.05,1.12),(.80,4.6,.12),wd if (i+k)%2 else wd2,None,(-s*.42,0,0),bv=.03)
        for j in range(6):box((0,s*(.5+j*.68),1.98-j*.305),(9.9,.07,.1),wd,None,(-s*.42,0,0),bv=.01)
    for s in(-1,1):box((0,s*2.05,1.0),(9.9,4.5,.1),wd,None,(-s*.42,0,0),bv=0)
    box((0,0,2.1),(10.1,.42,.2),wd,bv=.05)
    box((2.6,1.6,1.9),(.95,.95,1.6),mat('brq',0x8a4a34,.9,bump=.6,bs=20,var=.4,vs=8),bv=.05);box((2.6,1.6,2.72),(1.15,1.15,.14),cc,bv=.03);cyl((2.6,1.6,2.7),(2.6,1.6,2.95),.26,.22,blk,n=18)
    if k:
        for i in range(2):box((-2.8+i*1.9,-1.9,1.35),(1.7,1.5,.08),sol,None,(.42,0,0),bv=.01)
        rr=random.Random(4);[sph((-4.5+rr.random()*5,1+rr.random()*2.4,1.75-.44*0-rr.random()*.1),(.3,.2,.08),grn2,n=8) for i in range(16)]
    else:
        box((-2.2,-2.0,1.45),(1.2,1.0,.14),irn,None,(.42,0,0),bv=.03);box((-2.2,-2.0,1.53),(1.0,.8,.05),mat('vt',0x9ed4ea,.08,.2,coat=1),None,(.42,0,0),bv=.01)
    rend('ch%d'%k,10.2,8.6,60)
for k in(0,1):
    if want('ch%d'%k):chal(k)
def comm(k):
    slab(L,W,cc if k==0 else cc2,None,.5);rr=random.Random(k+9)
    if k==0:
        for i in range(3):ac(-3.9+i*1.35,2.7);
        for i in range(4):panel(-3.6+i*1.7,.9,0)
        box((3.6,2.4,.7),(1.9,1.7,1.4),cc2,bv=.05);box((3.6,1.54,.6),(.8,.06,1.1),irn,bv=.01);cyl((3.7,.2,0),(3.7,.2,.9),.72,.72,wht,n=34);cyl((3.7,.2,.9),(3.7,.2,1.1),.74,.2,wht,n=34)
        for a,b in(((-3.9,2.2),(-3.9,-3.2)),((-3.9,-3.2),(2.8,-3.2))):cyl((a[0],a[1],.15),(b[0],b[1],.15),.12,.12,irn,n=12)
    else:
        for i in range(2):
            box((-2.9+i*3.0,2.1,.28),(2.3,1.7,.5),wht,bv=.06);box((-2.9+i*3.0,2.1,.58),(2.0,1.4,.12),mat('vt2',0x8fcbe6,.06,.2,coat=1),bv=.02);[box((-2.9+i*3.0-1+j*.5,2.1,.66),(.05,1.45,.05),irn,bv=0) for j in range(5)]
        for i in range(2):ac(3.7,-2.6+i*1.5,0,1.2)
        cyl((3.8,2.4,0),(3.8,2.4,.5),.12,.12,irn);cone_=sph((3.8,2.2,.95),(.72,.35,.72),wht,n=30,rot=(.5,0,0));cyl((-4.1,-2.9,0),(-4.1,-2.9,2.6),.06,.03,irn,n=8);[box((-4.1,-2.9,1+i*.5),(.9-.2*i,.05,.05),irn,bv=0) for i in range(4)]
    for i in range(7):x,y=-4+rr.random()*8,-3+rr.random()*.8;cyl((x,y,0),(x,y,.25),.1,.1,irn,n=10)
    rend('co%d'%k,10.2,8.4,60)
for k in(0,1):
    if want('co%d'%k):comm(k)
if want('tu0'):
    for s in(-1,1):
        for i in range(27):
            x=-4.94+i*.38
            for j in range(9):cyl((x,s*(.25+j*.47),2.02-j*.21),(x,s*(.78+j*.47),1.80-j*.21),.19,.21,tuil,n=9)
    cyl((-5.05,0,2.12),(5.05,0,2.12),.24,.24,tuil,n=14);box((3.0,1.7,1.8),(.8,.8,1.5),wht,bv=.04);box((3.0,1.7,2.58),(1.0,1.0,.12),tuil,bv=.03)
    for i in range(3):box((-3.2+i*1.75,-1.9,1.5),(1.6,1.6,.08),sol,None,(.42,0,0),bv=.01);[box((-3.2+i*1.75-.8+q*.4,-1.9,1.55),(.025,1.6,.06),irn,None,(.42,0,0),bv=0) for q in range(5)]
    rend('tu0',10.4,8.8,60)
if want('crate3'):
    box((0,0,.5),(1.0,1.0,1.0),wd2,bv=.02);[box((-.4+i*.2,0,1.0),(.185,1.0,.03),wd2 if i%2 else mat('wd3',0xb88048,.8,bump=.5,bs=20,var=.3,vs=5),bv=.012) for i in range(5)]
    for s in(-1,1):box((s*.44,0,1.03),(.13,1.03,.05),wd,bv=.015);box((0,s*.44,1.035),(1.03,.13,.05),wd,bv=.015);box((0,-.52,.5+s*.42),(1.03,.05,.14),wd,bv=.015);box((s*.44,-.52,.5),(.13,.05,1.0),wd,bv=.015)
    box((0,0,1.035),(1.15,.12,.04),wd,None,(0,0,.785),bv=.015)
    for s in(-1,1):
        for t in(-1,1):cyl((s*.44,t*.44,1.05),(s*.44,t*.44,1.08),.035,.035,irn,n=10);box((s*.5,t*.5,1.0),(.2,.2,.12),irn,bv=.02)
    rend('crate3',1.5,1.75,96,.3,.5)
# ---- Tataouine Jurassique
def leaf(p,a,ln,m,w=.3,up=.7,n=7):
    pr=Vector(p)
    for i in range(n):
        t=(i+1)/n;q=Vector((p[0]+math.cos(a)*ln*t,p[1]+math.sin(a)*ln*t,p[2]+up*math.sin(t*2.6)*ln*.3-.12*t*ln*.4))
        cyl(pr,q,.05*(1-t)+.02,.05*(1-t)+.012,dkg,n=6);ww=w*math.sin(min(1,t*1.1)*math.pi*.92+.12)
        for s in(-1,1):e=q+Vector((math.cos(a+s*1.15)*ww*ln*.5,math.sin(a+s*1.15)*ww*ln*.5,-.06));sph((q+e)/2,((e-q).length*.55,.085*ln*.5,.02),m,n=8,rot=(0,0,a+s*1.15))
        pr=q
if want('foug'):
    f1=mat('f1',0x5aa83a,.6,var=.4,vs=3,c2=0x2f7022);f2=mat('f2',0x7cc24a,.6,var=.3,vs=3,c2=0x4a8a2c);cyl((0,0,0),(0,0,.8),.3,.22,wd,n=12)
    for i in range(16):leaf((0,0,.8+.1*(i%3)),i*2.4,2.0-.05*i,f1 if i%2 else f2)
    rend('foug',4.8,4.8,56,.2,.5)
def dsk(c,c2):return mat('ds%x'%c,c,.7,bump=.9,bs=16,var=.6,vs=2.2,c2=c2)
if any(want('rex%d'%i) for i in range(6)) or want('rex0'):
    from lib import *
    sk=dsk(0x6e7a34,0x35401a);bl_=dsk(0xb07a34,0x6e3e18);tth=mat('tth',0xf4ecd4,.3);ey=mat('ey',0xffb000,.2,emit=0xff9000,es=2)
    old=set(bpy.data.objects)
    for f_ in range(6):
        ph=f_/6*math.tau
        def mv(y):return .28*math.sin(ph+y*.55)*max(0,(y-.5))*.32
        for i in range(24):
            y=-1.6+i*.34;r=(.82*math.exp(-((y-.4)/1.7)**2)+.12)*(1 if y<2 else max(.18,1-(y-2)/5));sph((mv(y),y,2.3+.12*math.sin(i*.4)),(r*.92,.42,r),sk,n=26)
            if i%2==0:sph((mv(y),y,2.3+r*.98),(.1,.16,.12),bl_,n=8);[sph((mv(y)+s*r*.62,y,2.3+r*.66),(r*.2,.13,.06),bl_,n=10) for s in(-1,1)]
        hx=-.12*math.sin(ph);sph((hx*.5,-1.9,2.75),(.55,.7,.55),sk,n=28);sph((hx,-2.75,3.0),(.76,.86,.6),sk,n=32);sph((hx,-3.5,2.9),(.55,.86,.42),sk,n=32);sph((hx,-3.35,2.45),(.36,.72,.16),bl_,n=26)
        for s in(-1,1):
            sph((hx+s*.56,-2.85,3.40),(.13,.16,.12),ey,n=16);sph((hx+s*.50,-2.75,3.52),(.2,.36,.11),bl_,n=14);sph((hx+s*.22,-4.2,3.12),(.06,.08,.05),blk,n=10)
            for i in range(8):cyl((hx+s*(.60-.03*i),-3.1-i*.15,2.85),(hx+s*(.68-.03*i),-3.1-i*.15,2.6),.055,.005,tth,n=7)
            st=math.sin(ph+(0 if s>0 else math.pi));fy=.3-st*1.05;lz=max(0,math.cos(ph+(0 if s>0 else math.pi)))*.5
            sph((s*.72,.45,1.95),(.42,.78,.72),sk,n=26);cyl((s*.86,.4,1.7),(s*.9,fy+.5,.95+lz),.3,.19,sk,n=20);cyl((s*.9,fy+.5,.95+lz),(s*.9,fy+.1,.2+lz),.18,.14,sk,n=18)
            for q in(-1,0,1):sph((s*.9+q*.2,fy-.25,.14+lz),(.13,.42,.12),sk,n=14,rot=(0,0,-q*.3));cyl((s*.9+q*.3,fy-.6,.14+lz),(s*.9+q*.36,fy-.82,.06+lz),.07,.01,blk,n=8)
            cyl((s*.62,-1.1,2.0),(s*.78,-1.62,1.75),.12,.08,sk,n=12);[cyl((s*.78,-1.62,1.75),(s*(.78+q*.07),-1.86,1.68),.045,.01,blk,n=6) for q in(-1,1)]
        rend('rex%d'%f_,4.6,11.4,60,.02,1.4) if 0 else None
        co_=[o for o in bpy.data.objects if o not in old]
        for o in co_:o.location.y-=1.1
        rend('rex%d'%f_,4.4,11.6,60,.001,1.4)
if want('trice'):
    sk=dsk(0x7a7468,0x4a443c);fr=dsk(0xb46a3a,0x7a3c1c);hn=mat('hn',0xefe2c0,.35)
    sph((0,.5,1.35),(1.15,1.95,1.05),sk,n=40);sph((0,2.4,1.1),(.55,1.0,.5),sk,n=26);cyl((0,2.8,1.05),(.3,4.2,.7),.36,.05,sk,n=18);sph((0,-1.5,1.35),(.75,.8,.7),sk,n=30);sph((0,-2.4,1.1),(.5,.85,.5),sk,n=28)
    sph((0,-1.35,2.0),(1.35,.3,1.0),fr,n=40,rot=(-.75,0,0));[cyl((math.cos(a)*1.25,-1.2+.62*math.sin(a),2.05+math.sin(a)*.72),(math.cos(a)*1.52,-1.1+.72*math.sin(a),2.1+math.sin(a)*.95),.12,.02,hn,n=8) for a in[-.2+i*.45 for i in range(9)]]
    for s in(-1,1):
        cyl((s*.38,-2.0,1.75),(s*.58,-3.5,2.35),.15,.02,hn,n=14);sph((s*.42,-2.2,1.45),(.09,.11,.1),blk,n=12)
        for y in(-.7,1.6):cyl((s*.8,y,1.0),(s*.88,y,.0),.34,.3,sk,n=20)
    cyl((0,-2.95,1.45),(0,-3.2,1.95),.13,.02,hn,n=12);[sph((0,-.6+i*.42,2.35-.05*(i-2)**2*.5),(.12,.2,.12),fr,n=8) for i in range(7)]
    rend('trice',4.0,8.6,58,.45,1.2)
if want('dipl'):
    sk=dsk(0x5f7f86,0x34505a);b2=dsk(0xa8b48c,0x6e7e58)
    P_=[Vector((.9*math.sin(i*.22),-6.6+i*.42,3.6-2.1*min(1,i/12)+.0*i)) for i in range(34)]
    for i,p in enumerate(P_):
        y=i;r=.24 if i<9 else .24+1.35*math.exp(-((i-16)/4.6)**2) if i<25 else max(.07,.42-(i-25)*.04);sph(p,(r,.42,r*.95),sk,n=26)
        if i%2:sph(p+Vector((0,0,r*.95)),(.07,.15,.08),b2,n=8);[sph(p+Vector((s*r*.6,0,r*.68)),(r*.18,.14,.05),b2,n=8) for s in(-1,1)]
    h=P_[0];sph(h+Vector((0,-.4,.05)),(.3,.5,.27),sk,n=24);[sph(h+Vector((s*.24,-.42,.17)),(.06,.08,.06),blk,n=10) for s in(-1,1)]
    for i in(13,19):
        for s in(-1,1):p=P_[i];cyl((p.x+s*.85,p.y,1.2),(p.x+s*.95,p.y,0),.36,.3,sk,n=18)
    rend('dipl',5.4,16.6,46,.3,1.8)
if want('nid'):
    rr=random.Random(6);[cyl((math.cos(a)*1.35,math.sin(a)*1.35,.15+rr.random()*.3),(math.cos(a+.5)*1.4,math.sin(a+.5)*1.4,.2+rr.random()*.3),.07,.05,wd if i%2 else wd2,n=7) for i,a in enumerate([rr.random()*6.28 for _ in range(70)])]
    cyl((0,0,0),(0,0,.12),1.4,1.4,mat('pai',0x8c6a34,.95,bump=.8,bs=20),n=30);eg=mat('eg',0xefe6cc,.45,var=.6,vs=7,c2=0x9a8a5a)
    for x,y,a in((0,0,.2),(.62,.2,.9),(-.58,.25,-.7),(.2,-.62,.4),(-.35,-.55,2),(.1,.68,1.4)):sph((x,y,.5),(.3,.3,.42),eg,n=24,rot=(.5*math.cos(a),.5*math.sin(a),0))
    rend('nid',3.4,3.6,70,.45,.4)
if want('ambre'):
    am=mat('am',0xff9a10,.04,.1,coat=1,emit=0xff7a00,es=.7);rr=random.Random(2);cyl((0,0,0),(0,0,.4),1.5,1.3,cc,n=9);torus((0,0,.42),1.2,.09,gold,a=40);sph((0,0,1.7),(.95,.85,1.35),am,n=44);sph((-.25,-.7,2.1),(.25,.12,.4),mat('am2',0xffd070,.03,emit=0xffc050,es=1.2),n=18)
    sph((0,-.82,1.65),(.1,.06,.24),blk,n=12);[cyl((0,-.86,1.65+z),(s*.32,-.84,1.65+z*2.1),.022,.012,blk,n=6) for s in(-1,1) for z in(-.12,0,.12)]
    [sph((s*.14,-.88,1.78),(.2,.02,.09),mat('wg',0xffe8b0,.2),n=10) for s in(-1,1)]
    rend('ambre',3.6,4.8,70,.6,1.3)
def lab(k):
    slab(L,W,cc2,mat('grnl',0x3f8a3a,.5),.5)
    gl=mat('glj',0x7fd8c8,.04,.2,coat=1,emit=0x2a9a80,es=.25)
    if k==0:
        for x,r in((-1.9,2.3),(2.9,1.35)):
            cyl((x,0,0),(x,0,.3),r*1.1,r*1.1,wht,n=40);sph((x,0,.3),(r,r,r*.75),gl,n=48)
            for i in range(6):
                a=i/6*math.pi;P_=[Vector((x+math.cos(a)*r*1.01*math.cos(t),math.sin(a)*r*1.01*math.cos(t),.3+r*.76*math.sin(t))) for t in[q/14*math.pi for q in range(15)]]
                for p,q in zip(P_,P_[1:]):cyl(p,q,.05,.05,wht,n=6)
        ac(4.0,2.8);ac(4.0,-2.8)
    else:
        box((-.8,0,.05),(6.6,5.0,.08),dkg,bv=0);rr=random.Random(5)
        f1=mat('f1',0x5aa83a,.6,var=.4,vs=3,c2=0x2f7022)
        for i in range(9):leaf((-3.2+(i%3)*2.4,-1.5+(i//3)*1.5,.2),0,0.01,f1) if 0 else [leaf((-3.2+(i%3)*2.4,-1.5+(i//3)*1.5,.2),j*1.05+i,.95,f1,n=4) for j in range(6)]
        for s in(-1,1):
            for i in range(9):cyl((-4.1+i*.83,s*2.6,0),(-4.1+i*.83,s*2.6,.9),.06,.06,mat('jau',0xf0b820,.4),n=8)
            for z in(.35,.62,.88):cyl((-4.1,s*2.6,z),(2.55,s*2.6,z),.02,.02,irn,n=5)
        box((3.9,1.4,.6),(1.4,2.4,1.2),wht,bv=.08);cyl((3.9,-2,0),(3.9,-2,.12),1.0,1.0,mat('jau',0xf0b820,.4),n=40);cyl((3.9,-2,.12),(3.9,-2,.14),.8,.8,cc,n=40)
    rend('do%d'%k,10.2,8.4,60)
for k in(0,1):
    if want('do%d'%k):lab(k)
if want('portj'):
    for s in(-1,1):
        cyl((s*2.6,0,0),(s*2.5,0,5.2),.62,.45,wd,n=14);[torus((s*2.56,0,.8+i*1.1),.58-.03*i,.08,wd2,a=22) for i in range(4)];cyl((s*2.5,0,5.2),(s*2.5,0,5.6),.35,.55,irn,n=16);sph((s*2.5,0,5.85),(.4,.4,.45),mat('fe',0xff8a10,.5,emit=0xff7a00,es=2),n=16)
        cyl((s*3.0,-.5,.2),(s*2.75,-.55,2.7),.17,.03,mat('hn',0xefe2c0,.35),n=12)
    box((0,0,4.6),(4.6,.5,.7),wd2,bv=.08);box((0,-.05,4.0),(3.6,.3,.35),wd,bv=.05);hn=mat('hn',0xefe2c0,.35);sph((0,-.4,4.75),(.6,.35,.55),hn,n=26);sph((0,-.75,4.4),(.36,.42,.3),hn,n=22);[sph((s*.27,-.68,4.85),(.14,.1,.15),blk,n=12) for s in(-1,1)];[cyl((s*(.1+.09*i),-1.0+.06*i,4.25),(s*(.1+.09*i),-1.0+.06*i,4.0),.05,.006,hn,n=6) for s in(-1,1) for i in range(3)]
    rend('portj',8,8.4,60,.95,2.6)
# ---- Medina des Djinns
light(4.8,(1,.92,.9),1.0)
vi=mat('vi',0x5a3a9a,.5,bump=.3,bs=12,var=.3,vs=3,c2=0x3a2270);vs_=mat('vs_',0x3c3558,.85,bump=.5,bs=12,var=.3,vs=2,c2=0x262040);em=mat('em',0x18e08a,.05,.1,coat=1,emit=0x08c070,es=1.6);gd=mat('gd',0xffbe3a,.18,1);dv=mat('dv',0x6a2ac0,.18,.3,coat=1,bump=.1,bs=20)
def onion(x,y,r,m,z=0):
    cyl((x,y,z),(x,y,z+.35*r),r*.92,r*.92,vs_,n=30);torus((x,y,z+.36*r),r*.92,.07*r+.02,gd,a=40);v=[(1.0,.4),(1.12,.7),(1.05,1.05),(.8,1.4),(.45,1.75),(.18,2.05),(.04,2.4)]
    for (a,b),(c,d) in zip(v,v[1:]):cyl((x,y,z+b*r),(x,y,z+d*r),a*r,c*r,m,n=36)
    for i in range(10):
        a=i/10*math.tau
        for (p,b),(c,d) in zip(v,v[1:]):cyl((x+math.cos(a)*p*r,y+math.sin(a)*p*r,z+b*r),(x+math.cos(a)*c*r,y+math.sin(a)*c*r,z+d*r),.035*r+.01,.035*r+.01,gd,n=6)
    sph((x,y,z+2.5*r),(.12*r+.04,)*3,em,n=16)
def dji(k):
    slab(L,W,vs_,gd,.5)
    if k==0:
        onion(-1.7,0,2.1,dv);[onion(3.4,y,.95,dv) for y in(-2.3,2.3)];cyl((3.4,0,0),(3.4,0,.08),.95,.95,em,n=8);torus((3.4,0,.1),1.0,.08,gd,a=8)
        [sph((s*4.3,t*3.3,.6),(.28,.28,.34),em,n=14) for s in(-1,1) for t in(-1,1)]
    else:
        box((0,0,.04),(6.4,4.4,.06),em,bv=0);[box((0,s*2.5,.3),(7.2,.5,.6),vi,bv=.06) for s in(-1,1)];[box((s*3.5,0,.3),(.5,5.4,.6),vi,bv=.06) for s in(-1,1)]
        for i in range(8):a=i/8*math.tau;box((math.cos(a)*1.2,math.sin(a)*1.2,.1),(1.5,.14,.05),gd,None,(0,0,a+1.17),bv=.01)
        onion(0,0,.75,dv,.1);[onion(s*4.1,t*3.1,.62,dv) for s in(-1,1) for t in(-1,1)]
    rend('dj%d'%k,10.2,8.4,60)
for k in(0,1):
    if want('dj%d'%k):dji(k)
if want('lampe'):
    cyl((0,0,0),(0,0,.5),2.3,2.0,vs_,n=8);torus((0,0,.5),2.05,.1,gd,a=8);cyl((0,0,.5),(0,0,.9),.9,.5,gd,n=36);cyl((0,0,.9),(0,0,1.2),.5,1.1,gd,n=36);sph((0,0,1.75),(2.0,1.35,.85),gd,n=50);torus((0,0,1.95),1.42,.09,em,a=50);sph((0,0,2.5),(.8,.65,.35),gd,n=36);sph((0,0,3.0),(.2,.2,.28),em,n=20)
    P_=[(1.6,1.8,.52),(2.4,2.0,.4),(3.0,2.5,.3),(3.4,3.0,.25),(3.75,3.15,.32)]
    for (x,z,r),(a,b,q) in zip(P_,P_[1:]):cyl((x,0,z),(a,0,b),r,q,gd,n=26);sph((a,0,b),(q,q,q),gd,n=20)
    torus((-2.3,0,2.1),.85,.15,gd,rot=(math.pi/2,0,0),a=40);[sph((math.cos(a)*1.9,-.0+math.sin(a)*1.28,1.75),(.16,.16,.16),em if i%2 else mat('rb',0xd01848,.05,.1,coat=1,emit=0x900020,es=.6),n=14) for i,a in enumerate([j/12*math.tau for j in range(12)])]
    rend('lampe',8.4,7.2,64,.6,1.5)
if want('djin'):
    bd=mat('bd',0x38e0b0,.3,.1,coat=1,emit=0x10b890,es=.55,var=.3,vs=2,c2=0x2a90d0);sm=mat('sm',0x50f0d0,.8,emit=0x20c0b0,es=.6)
    for i in range(16):t=i/15;sph((.5*math.sin(t*7)*(1-t),0,t*3.0),(.12+.55*t,.12+.42*t,.22),sm,n=20)
    sph((0,0,3.7),(1.0,.62,.85),bd,n=40);sph((0,-.08,5.05),(.48,.5,.55),bd,n=34);sph((0,.02,5.45),(.6,.6,.32),vi,n=30);torus((0,0,5.42),.52,.13,gd,a=36);sph((0,-.55,5.5),(.14,.1,.17),em,n=16);cyl((0,.05,5.6),(0,.1,6.2),.12,.02,gd,n=12)
    for s in(-1,1):
        sph((s*.17,-.52,5.1),(.09,.05,.06),mat('ye',0xffe060,.2,emit=0xffd040,es=4),n=12);cyl((s*.95,0,4.1),(s*1.55,-.3,3.5),.32,.24,bd,n=22);cyl((s*1.55,-.3,3.5),(s*.35,-.75,3.55),.23,.18,bd,n=20);torus((s*.95,-.55,3.52),.23,.08,gd,rot=(0,math.pi/2,0),a=26);sph((s*.95,0,4.12),(.4,.4,.38),bd,n=24)
    cyl((0,-.45,4.75),(0,-.62,4.35),.16,.03,blk,n=12);torus((0,0,3.05),.62,.12,gd,a=36);rend('djin',5.0,7.6,70,.95,3.1)
if want('crist'):
    rr=random.Random(3)
    for i in range(12):a=i*2.4;q=.15+rr.random()*.75;h=.8+rr.random()*1.7;x,y=math.cos(a)*q,math.sin(a)*q;e=Vector((x*1.6,y*1.6,h));cyl((x,y,0),e,.17,.2,em if i%3 else dv,n=6);cyl(e,e+Vector((x*.12,y*.12,.32)),.2,.01,em if i%3 else dv,n=6)
    [sph((math.cos(i)*1.0,math.sin(i)*1.0,.05),(.3,.24,.18),vs_,n=8) for i in range(7)];rend('crist',3.6,4.4,70,.55,.9)
if want('tresor'):
    rr=random.Random(5);sph((0,0,0),(1.7,1.4,.75),gd,n=40)
    for i in range(150):a=rr.random()*6.28;q=math.sqrt(rr.random());x,y=math.cos(a)*1.75*q,math.sin(a)*1.45*q;z=.75*math.sqrt(max(0,1-q*q*.95));cyl((x,y,z),(x+.03,y+.02,z+.04),.12,.12,gd,n=12)
    for i in range(16):a=rr.random()*6.28;q=rr.random()*.8;sph((math.cos(a)*1.7*q,math.sin(a)*1.4*q,.78*math.sqrt(1-q*q)+.05),(.13,.13,.11),(em,dv,mat('rb',0xd01848,.05,.1,coat=1,emit=0x900020,es=.6))[i%3],n=8)
    box((.2,.5,1.0),(1.3,.85,.6),wd,None,(.1,0,.3),bv=.05);box((.1,.95,1.6),(1.3,.12,.7),wd,None,(-.4,0,.3),bv=.05);sph((.2,.5,1.3),(.58,.36,.2),gd,n=24);rend('tresor',4.4,4.2,70,.5,.7)
if want('lant'):
    cyl((0,0,0),(0,0,.25),.45,.38,vs_,n=8);cyl((0,0,.25),(0,0,1.9),.08,.07,gd,n=12);cyl((0,0,1.9),(0,0,2.05),.4,.4,gd,n=8);cyl((0,0,2.05),(0,0,2.75),.32,.32,mat('lue',0xc050ff,.1,emit=0xa030ff,es=3),n=8);[cyl((math.cos(a)*.36,math.sin(a)*.36,2.05),(math.cos(a)*.36,math.sin(a)*.36,2.75),.035,.035,gd,n=6) for a in[i/8*math.tau for i in range(8)]];cyl((0,0,2.75),(0,0,3.15),.45,.05,gd,n=8);rend('lant',1.8,4.0,76,.7,1.4)
# ---- vehicules
so.rotation_euler=(-.5,-.55,0);light(3.6,(1,.95,.88),.9);k_=mat('k_',0x15171a,.6,.1);hl=mat('hlx',0xfff2cf,.2,emit=0xffe6b8,es=4)
def roue(s,y,r=.46,w=.34,x=.72,m=None):cyl((s*x,y,r),(s*(x+w),y,r),r,r,k_,n=30);cyl((s*(x+w),y,r),(s*(x+w+.02),y,r),r*.5,r*.5,m or irn,n=20)
if want('x_dino'):
    gv=dsk(0x4c7a2c,0x24441a);hn=mat('hn',0xefe2c0,.35)
    for y in(-1.0,1.0):torus((0,y,.45),.4,.16,k_,rot=(0,math.pi/2,0),a=34,b=10);cyl((-.17,y,.45),(.17,y,.45),.22,.22,irn,n=20)
    sph((0,-.2,.95),(.28,.6,.28),gv,n=28);box((0,.55,.92),(.34,.75,.14),k_,bv=.06);sph((0,1.05,1.0),(.2,.42,.14),gv,n=20);box((0,0,.6),(.42,.9,.4),irn,bv=.08);sph((0,-1.05,1.0),(.24,.36,.2),hn,n=24);sph((0,-1.4,.92),(.16,.24,.13),hn,n=20)
    for s in(-1,1):sph((s*.13,-1.12,1.14),(.07,.08,.06),mat('ey',0xffb000,.2,emit=0xff9000,es=3),n=12);cyl((s*.1,-.7,1.05),(s*.5,-.5,1.12),.04,.04,irn,n=8);cyl((s*.2,.2,.55),(s*.27,1.4,.6),.09,.1,irn,n=14)
    for i in range(6):cyl((0,-.6+i*.3,1.12),(0,-.52+i*.3,1.36),.07,.01,hn,n=7)
    rv('x_dino',3.4,1.4)
if want('x_ranger'):
    sb=mat('sb',0xd8b878,.45,.1,coat=.6);gz=mat('gz',0x3a6a2c,.5)
    box((0,0,.8),(1.6,3.5,.5),sb,bv=.14);box((0,-1.35,1.08),(1.45,.85,.14),sb,bv=.07);box((0,.35,1.35),(1.4,1.7,.5),blk,bv=.12);box((0,.35,1.62),(1.3,1.55,.06),sb,bv=.04)
    for i in range(6):box((-.5+i*.2,-1.35,1.16),(.09,.8,.02),gz,None,(0,0,.35),bv=0);box((-.5+i*.2,.35,1.66),(.09,1.4,.02),gz,None,(0,0,.35),bv=0)
    [cyl((-.6+i*.4,-.42,1.72),(-.6+i*.4,-.5,1.72),.12,.12,hl,n=16) for i in range(4)];box((0,-.44,1.7),(1.5,.08,.08),irn,bv=.01)
    for s in(-1,1):[roue(s,y) for y in(-1.15,1.15)];sph((s*.52,-1.78,.95),(.15,.08,.12),hl,n=14);cyl((s*.75,-1.95,.6),(s*.75,-1.95,1.15),.05,.05,irn,n=8);cyl((s*.7,-1.0,1.1),(s*.7,-.5,1.7),.045,.045,irn,n=8)
    cyl((-.75,-1.95,1.12),(.75,-1.95,1.12),.05,.05,irn,n=8);cyl((0,1.85,.95),(0,2.05,.95),.42,.42,k_,n=28);rv('x_ranger',4.9,2.6)
if want('x_sabre'):
    for y in(-1.05,1.0):torus((0,y,.45),.4,.13,k_,rot=(0,math.pi/2,0),a=34,b=10);torus((0,y,.45),.26,.05,em,rot=(0,math.pi/2,0),a=30)
    sph((0,-.25,.95),(.26,.62,.26),dv,n=28);box((0,.55,.92),(.32,.75,.14),mat('cu',0x4a1838,.7),bv=.06);sph((0,1.1,1.0),(.17,.5,.13),dv,n=20);box((0,0,.6),(.38,.9,.4),gd,bv=.08)
    P_=[Vector((.0+.34*math.sin(t*1.5),-.9-t*.85,1.05)) for t in[i/8 for i in range(9)]];[cyl(p,q,.09-.009*i,.08-.009*i,gd,n=12) for i,(p,q) in enumerate(zip(P_,P_[1:]))]
    for s in(-1,1):cyl((s*.1,-.7,1.05),(s*.5,-.5,1.1),.04,.04,gd,n=8);cyl((s*.2,.2,.55),(s*.27,1.45,.6),.08,.1,gd,n=14);cyl((s*.27,1.45,.6),(s*.27,1.5,.6),.08,.08,em,n=14)
    rv('x_sabre',4.0,1.4)
if want('x_lampe'):
    sph((0,.1,.95),(1.0,1.75,.55),gd,n=50);sph((0,-.1,1.35),(.62,.85,.34),mat('gv5',0x3a1870,.04,.3,coat=1),n=34);torus((0,-.1,1.3),.72,.06,em,a=40,b=8);cyl((0,-1.4,1.0),(0,-2.0,1.12),.4,.24,gd,n=24);cyl((0,-2.0,1.12),(0,-2.3,1.2),.24,.3,gd,n=24);cyl((0,-2.3,1.2),(0,-2.32,1.2),.24,.24,em,n=22);torus((0,2.0,1.05),.42,.1,gd,a=34)
    for s in(-1,1):[roue(s,y,.44,.3,.78,gd) for y in(-.95,1.1)];sph((s*.5,-1.35,1.05),(.13,.12,.1),hl,n=14);[sph((s*.86,.1+j*.42,1.18),(.08,.08,.08),em,n=10) for j in(-1,0,1)]
    rv('x_lampe',5.2,2.6)
print('OK')
