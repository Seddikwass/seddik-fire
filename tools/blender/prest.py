# Decors des cartes Prestige : Carthage antique, Neo-Tunis 2126, Ain Draham sous la neige. Nord = +Y, vue du ciel inclinee
import sys,json;sys.path.insert(0,'.')
import bpy;bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *
SPP=int(sys.argv[2]) if len(sys.argv)>2 else 40;only=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else None
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=SPP;sc.cycles.use_denoising=True;sc.render.film_transparent=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.5
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;c.type='ORTHO';c.clip_end=400
sun=bpy.data.lights.new('s','SUN');sun.energy=4.2;sun.angle=.03;sun.color=(1,.94,.84);so=bpy.data.objects.new('s',sun);sc.collection.objects.link(so);so.rotation_euler=(-.62,-.62,0)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;B_=w.node_tree.nodes['Background'];B_.inputs[0].default_value=(.5,.6,.74,1);B_.inputs[1].default_value=.75
def rend(n,W,H,px,tilt=0,cz=0,clr=True):
    d=100;co.location=(0,-math.sin(tilt)*d,math.cos(tilt)*d+cz);co.rotation_euler=(tilt,0,0);sc.render.resolution_x=int(W*px);sc.render.resolution_y=int(H*px);c.ortho_scale=max(W,H);sc.render.filepath='/tmp/pr/%s.png'%n;bpy.ops.render.render(write_still=True)
    for o in list(bpy.data.objects):
        if o not in(co,so):bpy.data.objects.remove(o,do_unlink=True)
def light(e,col,world):sun.energy=e;sun.color=col;B_.inputs[1].default_value=world
want=lambda n:only is None or n in only
mar=mat('mar',0xe9dfca,.42,bump=.18,bs=9,var=.28,vs=2.4,c2=0xc7b592);mar2=mat('mar2',0xd8c8a6,.6,bump=.35,bs=12,var=.4,vs=2,c2=0xa98f66);sto=mat('sto',0xc9ad7c,.85,bump=.6,bs=7,var=.45,vs=1.6,c2=0x94754a)
ter=mat('ter',0xb5532e,.7,bump=.3,bs=14,var=.45,vs=3,c2=0x7d3118);brz=mat('brz',0x8a6a34,.34,.9,bump=.15,bs=16,var=.5,vs=4,c2=0x3f6b58);gold=mat('gold',0xe0ac3c,.22,1);red=mat('red',0xa81c1c,.8,var=.3);wood=mat('wood',0x7a4e28,.7,bump=.5,bs=10,var=.4,vs=3);dk=mat('dk',0x2a1c10,.8)
def column(p,h=3.6,r=.34,par=None,brk=None):
    x,y=p;box((x,y,.12),(r*3,r*3,.24),mar2,par,bv=.03);torus((x,y,.3),r*1.12,.09,mar,par,a=30,b=8);H=brk or h
    cyl((x,y,.24),(x,y,H),r,r*.86,mar,par,26)
    for i in range(14):a=i/14*math.tau;cyl((x+math.cos(a)*r*1.0,y+math.sin(a)*r*1.0,.35),(x+math.cos(a)*r*.86,y+math.sin(a)*r*.86,H-.02),.035,.03,mar,par,6)
    if not brk:
        cyl((x,y,h),(x,y,h+.22),r*.9,r*1.35,mar,par,26);box((x,y,h+.32),(r*3,r*3,.2),mar,par,bv=.03)
        for sx in(-1,1):torus((x+sx*r*1.1,y-r*1.2,h+.16),.13,.05,mar,par,(math.pi/2,0,0),16,6)
    else:
        rr=random.Random(int(x*9+y*5))
        for i in range(7):a=rr.random()*6.28;sph((x+math.cos(a)*r*.5,y+math.sin(a)*r*.5,H),(.16,.16,.1),mar,par,8)
def gable(L,W,z,rise,m,par,n=22,rows=8,over=.25):
    for s in(-1,1):
        an=math.atan2(rise,W/2);sl=math.hypot(rise,W/2)+over
        for i in range(n):
            x=-L/2+(i+.5)*L/n;a=Vector((x,s*(W/2+over*math.cos(an)),z-over*math.sin(an)));b=Vector((x,0,z+rise))
            cyl(a,b,L/n*.42,L/n*.42,m,par,10)
        o=box((0,s*W/4,z+rise/2-.05),(L,sl,.08),m,par,(-s*an,0,0),bv=0)
        for j in range(rows):
            t=(j+.5)/rows;box((0,s*(W/2)*(1-t),z+rise*t+L/n*.40),(L,.035,.03),mat('jt',0x6e2a14,.9),par,(-s*an,0,0),bv=0)
    cyl((-L/2,0,z+rise+.06),(L/2,0,z+rise+.06),.16,.16,m,par,14)
# ---------- Carthage ----------
if want('col'):column((0,0));rend('col',1.5,3.4,70,.62,1.9)
if want('colb'):
    column((0,.3),brk=1.5)
    for i,(x,y,a) in enumerate(((-.6,-.7,.5),(.55,-.75,2.2))):cyl((x-math.cos(a)*.35,y-math.sin(a)*.35,.34),(x+math.cos(a)*.35,y+math.sin(a)*.35,.34),.33,.31,mar,n=22)
    for i in range(12):r=R.random;sph((r()*2.2-1.1,r()*1.8-1.2,.06),(.1,.08,.07),mar2,n=8)
    rend('colb',2.8,2.8,70,.62,.6)
if want('temple'):
    box((0,0,.15),(11,7.6,.3),mar2);box((0,0,2.2),(9.6,6,.3),mar)
    gable(10.4,7,2.6,1.5,ter,None,34,10)
    for sx in(-1,1):
        mesh([(sx*5.3,-3.6,2.5),(sx*5.3,3.6,2.5),(sx*5.3,0,4.25)],[(0,1,2)],mar);
        for s in(-1,1):cyl((sx*5.3,s*3.75,2.5),(sx*5.3,0,4.35),.16,.16,mar,n=10)
        sph((sx*5.3,0,4.6),(.24,.24,.36),gold,n=16);
        for s in(-1,1):sph((sx*5.3,s*3.75,2.75),(.2,.2,.3),gold,n=14)
    for s in(-1,1):
        box((0,s*3.72,2.45),(10.8,.24,.26),mar)
        for i in range(12):box((-5+i*.91,s*3.86,2.52),(.18,.1,.2),gold,bv=.02)
    rend('temple',11.6,8.2,62,0)
if want('arena'):
    N=64
    for k in range(9):
        r0=4.4+k*.52;h=.7+k*.42;vs=[];fs=[]
        for i in range(N*2):
            a=i/(N*2)*math.tau;q=(a+math.pi/4)%(math.pi/2)-math.pi/4
            vs+=[(math.cos(a)*r0,math.sin(a)*r0,h),(math.cos(a)*(r0+.52),math.sin(a)*(r0+.52),h),(math.cos(a)*r0,math.sin(a)*r0,h-.42)]
        m=len(vs)//3
        for i in range(m):
            a=(i+.5)/m*math.tau;q=(a+math.pi/4)%(math.pi/2)-math.pi/4
            if abs(q)*(r0+.26)<.72:continue
            j=(i+1)%m;fs+=[(i*3,i*3+1,j*3+1,j*3),(i*3+2,i*3,j*3,j*3+2)]
        mesh(vs,fs,mar if k%3 else mar2)
        for i in range(32):
            a=i/32*math.tau
            if i%2 and k%1==0:box((math.cos(a)*(r0+.26),math.sin(a)*(r0+.26),h+.03),(.5,.1,.06),sto,None,(0,0,a),bv=.01)
    for i in range(44):
        a=(i+.5)/44*math.tau;q=(a+math.pi/4)%(math.pi/2)-math.pi/4
        if abs(q)<.11:continue
        x,y=math.cos(a)*9.2,math.sin(a)*9.2;box((x,y,2.6),(.62,.5,5.2),sto,None,(0,0,a),bv=.05)
        if i%4:box((x,y,5.3),(.7,1.36,.34),mar2,None,(0,0,a),bv=.04)
        if i%5==0:
            box((math.cos(a)*8.9,math.sin(a)*8.9,5.6),(.12,.7,.05),red,None,(0,0,a),bv=.01);box((math.cos(a)*8.45,math.sin(a)*8.45,5.0),(1.0,.62,.03),red,None,(0,.5,a),bv=0)
    for q in range(4):
        a=q*math.pi/2
        for s in(-1,1):
            for k in range(3):
                r=4.6+k*2.1;box((math.cos(a)*r-math.sin(a)*s*.86,math.sin(a)*r+math.cos(a)*s*.86,.5+k*.8),(2.0,.2,1.0+k*1.6),sto,None,(0,0,a),bv=.03)
    rend('arena',19.4,19.4,52,0)
if want('eleph'):
    box((0,0,.45),(2.0,3.3,.9),mar);box((0,0,.95),(1.7,3.0,.14),mar2)
    sph((0,.25,2.1),(.62,1.0,.66),brz);sph((0,-.85,2.35),(.42,.46,.48),brz)
    for sx in(-1,1):
        sph((sx*.55,-.72,2.35),(.40,.10,.46),brz,rot=(0,0,sx*.35));cyl((sx*.24,-1.2,2.1),(sx*.32,-1.85,1.95),.075,.03,gold,n=12)
        for y in(-.35,.85):cyl((sx*.34,y,1.0),(sx*.36,y,2.0),.2,.24,brz,n=16)
    pr=Vector((0,-1.25,2.3))
    for i in range(12):q=pr+Vector((0,-.10+.012*i,-.10+.002*i*i));cyl(pr,q,.155-.009*i,.147-.009*i,brz,n=14);pr=q
    box((0,.25,2.72),(.9,1.1,.12),red,bv=.05);box((0,.25,3.05),(.72,.8,.6),wood,bv=.03)
    for sx in(-1,1):
        for y in(-.12,.62):box((sx*.34,y,3.45),(.1,.1,.24),wood,bv=.01)
    cyl((0,.25,3.3),(0,.25,4.3),.03,.02,wood,n=8);box((.28,.25,4.1),(.55,.02,.34),red,bv=0);rend('eleph',3.2,5.2,80,.55,2)
if want('braz'):
    cyl((0,0,0),(0,0,.16),.42,.36,brz);cyl((0,0,.1),(0,0,1.1),.09,.07,brz);cyl((0,0,1.1),(0,0,1.45),.18,.56,brz,n=30);torus((0,0,1.45),.55,.05,gold)
    for i in range(16):r=random.Random(i);sph((r.uniform(-.35,.35),r.uniform(-.35,.35),1.42),(.12,.12,.1),mat('coal%d'%(i%2),0x2a1008,.9,emit=0xff5a10,es=6*(i%2)+.5),n=8)
    rend('braz',1.6,2.0,70,.5,.8)
if want('ship'):
    vs=[];fs=[];S=30
    for i in range(S+1):
        t=i/S;y=-9+18*t;hw=1.7*math.sin(math.pi*min(1,.06+t*.9))**.55;up=.9*abs(t-.5)**2*4
        vs+=[(-hw,y,1.2+up),(-hw*.8,y,1.0+up*.6),(hw*.8,y,1.0+up*.6),(hw,y,1.2+up)]
    for i in range(S):a=i*4;fs+=[(a,a+1,a+5,a+4),(a+1,a+2,a+6,a+5),(a+2,a+3,a+7,a+6)]
    mesh(vs,fs,wood)
    for i in range(0,S,1):
        t=i/S;hw=1.4*math.sin(math.pi*min(1,.06+t*.9))**.55;box((0,-9+18*t,1.04+.55*abs(t-.5)**2*4),(hw*1.9,.05,.05),dk,bv=0)
    for s in(-1,1):
        for i in range(17):y=-5.6+i*.66;cyl((s*1.3,y,1.35),(s*4.1,y-.5,.1),.045,.04,wood,n=8);box((s*4.15,y-.52,.08),(.7,.17,.04),mar,None,(0,0,s*.18),bv=.01)
        for i in range(9):y=-5+i*1.25;cyl((s*1.66,y,1.55),(s*1.74,y,1.55),.36,.36,red if i%2 else gold,n=22)
    cyl((0,-.6,1),(0,-.6,6),.13,.09,wood);n=9
    for i in range(n):
        x=-3+6*(i+.5)/n;z=[]
        for j in range(8):t=j/7;z.append((x-3/n,-.9-1.3*math.sin(math.pi*t),5.6-3.9*t));z.append((x+3/n,-.9-1.3*math.sin(math.pi*t),5.6-3.9*t))
        mesh(z,[(j*2,j*2+1,j*2+3,j*2+2) for j in range(7)],red if i%2==0 else mar)
    cyl((-3.2,-.8,5.7),(3.2,-.8,5.7),.09,.09,wood);box((0,7.0,2.1),(1.9,1.8,.7),wood);box((0,7.0,2.5),(2.1,2.0,.08),red);sph((0,-9.2,2.1),(.3,.9,.3),brz);rend('ship',10.4,21,34,0)
# ---------- Neo-Tunis ----------
light(1.5,(.75,.85,1),.5)
met=mat('met',0x39424f,.35,.7,var=.3,vs=2);met2=mat('met2',0x1d232d,.45,.6,bump=.1,bs=30);wh=mat('wh',0xc9d3dc,.3,.2);gls=mat('gls',0x0c1f30,.06,.6,coat=1)
CY=mat('cy',0x00e5ff,.3,emit=0x00d8ff,es=9);MG=mat('mg',0xff2bd0,.3,emit=0xff20c8,es=9);YE=mat('ye',0xffc21a,.3,emit=0xffb010,es=8);VI=mat('vi',0x8b5cff,.3,emit=0x7a3cff,es=10)
def strip(pts,m,z,r=.05):
    for a,b in zip(pts,pts[1:]):cyl((*a,z),(*b,z),r,r,m,n=8)
def neoroof(k):
    rr=random.Random(k+5);A,Bc=[(CY,MG),(MG,VI),(YE,CY)][k];box((0,0,-.3),(10,8.4,.6),met2,bv=.08);box((0,0,.04),(9.4,7.8,.1),met,bv=.03);e=[(-4.75,-3.95),(4.75,-3.95),(4.75,3.95),(-4.75,3.95),(-4.75,-3.95)];strip(e,A,.12,.075)
    for i in range(10):
        x=-4.5+i;box((x,0,.1),(.025,7.7,.02),met2,bv=0)
    if k==0:
        cyl((-1.6,.2,.1),(-1.6,.2,.3),2.5,2.4,met2,n=60);torus((-1.6,.2,.32),2.25,.07,Bc,a=70);torus((-1.6,.2,.32),1.3,.05,A,a=60)
        box((-1.6,.2,.33),(.24,1.4,.03),wh,bv=0);box((-2.1,.2,.33),(.24,1.6,.03),wh,bv=0);box((-1.1,.2,.33),(.24,1.6,.03),wh,bv=0)
        for i in range(4):
            box((3.1,-2.7+i*1.75,.55),(2.2,1.3,.8),met,bv=.06);cyl((2.6,-2.7+i*1.75,.95),(2.6,-2.7+i*1.75,1.02),.42,.42,met2,n=26);cyl((3.65,-2.7+i*1.75,.95),(3.65,-2.7+i*1.75,1.02),.42,.42,met2,n=26);torus((2.6,-2.7+i*1.75,1.02),.42,.03,A,a=30,b=6);torus((3.65,-2.7+i*1.75,1.02),.42,.03,A,a=30,b=6)
    if k==1:
        for s,z in((6.4,.6),(4.6,1.5),(2.9,2.4),(1.4,3.3)):
            box((-.9,0,z),(s,s,.9),met if s!=4.6 else gls,None,(0,0,0),bv=.06);h=s/2+.02;strip([(-.9-h,-h),(-.9+h,-h),(-.9+h,h),(-.9-h,h),(-.9-h,-h)],Bc if s in(6.4,2.9) else A,z+.45,.05)
        cyl((-.9,0,3.6),(-.9,0,5.4),.12,.03,wh);sph((-.9,0,5.4),(.16,.16,.16),MG)
        for i in range(5):box((3.7,-3+i*1.5,.3),(1.2,1.1,.4),met2,bv=.04);box((3.7,-3+i*1.5,.52),(.9,.08,.04),A,bv=0)
    if k==2:
        for i in range(4):
            for j in range(2):box((-3.4+i*1.7,-2.0+j*2.9,.42),(1.5,2.5,.06),gls,None,(.22,0,0),bv=.01);box((-3.4+i*1.7,-2.0+j*2.9,.46),(1.5,.03,.03),CY,None,(.22,0,0),bv=0)
        sph((3.3,1.6,.2),(1.35,1.35,1.2),mat('dome',0x9fe8ff,.05,.0,trans=.85),n=40);torus((3.3,1.6,.2),1.36,.07,A)
        for i in range(9):a=i*2.4;sph((3.3+math.cos(a)*.1*i,1.6+math.sin(a)*.1*i,.5),(.36,.36,.3),mat('ve%d'%(i%2),0x2f9a4a if i%2 else 0x57c46a,.8),n=12)
        box((3.3,-2.1,.5),(2.2,1.9,.8),met,bv=.06);strip([(2.4,-2.9),(4.2,-1.3)],MG,.95);strip([(2.4,-1.3),(4.2,-2.9)],MG,.95)
    for i in range(5):sph((-4.5+i*2.25,-4.05,.05),(.07,.07,.07),wh,n=8)
    rend('nr%d'%k,10.2,8.6,60,0)
for k in range(3):
    if want('nr%d'%k):neoroof(k)
def hover(n,col,A):
    p=mat('hc'+n,col,.2,.4,coat=1);sph((0,0,.55),(.92,2.2,.36),p,n=40);sph((0,-.25,.78),(.62,1.05,.34),gls,n=36);box((0,1.5,.8),(1.2,.7,.08),p,bv=.03);box((0,2.05,.6),(1.3,.08,.08),MG,bv=.01);strip([(-.45,-2.0),(.45,-2.0)],wh,.62,.05)
    for sx in(-1,1):
        strip([(sx*.9,-1.1),(sx*.98,0),(sx*.9,1.4)],A,.5,.05)
        for y in(-1.35,1.35):cyl((sx*.86,y,.3),(sx*.86,y,.5),.4,.42,met2,n=26);torus((sx*.86,y,.5),.36,.05,A,a=28,b=8);sph((sx*.86,y,.48),(.16,.16,.08),met,n=10)
    rend(n,2.8,5.0,76,0)
if want('hv0'):hover('hv0',0xd21f4a,CY)
if want('hv1'):hover('hv1',0xe8edf2,VI)
if want('drone'):
    sph((0,0,.4),(.42,.55,.2),met2);sph((0,-.4,.45),(.16,.12,.1),mat('eye',0xff2020,.2,emit=0xff1010,es=14));
    for sx in(-1,1):
        for s in(-1,1):cyl((0,0,.42),(sx*.85,s*.8,.45),.05,.04,met,n=10);torus((sx*.85,s*.8,.45),.4,.05,met2,a=30,b=8);torus((sx*.85,s*.8,.47),.4,.02,CY,a=30,b=6);cyl((sx*.85,s*.8,.44),(sx*.85,s*.8,.45),.36,.36,mat('bl',0x9fb4c4,.4,trans=.8),n=24)
    rend('drone',2.8,2.6,60,0)
if want('core'):
    cyl((0,0,0),(0,0,.3),1.3,1.2,met2,n=8);torus((0,0,.32),1.05,.06,CY,a=48)
    for i in range(4):a=i*math.pi/2+.78;cyl((math.cos(a)*.95,math.sin(a)*.95,.2),(math.cos(a)*.6,math.sin(a)*.6,2.3),.13,.07,met,n=10)
    sph((0,0,1.7),(.55,.55,.7),mat('corelt',0x40f0ff,.1,emit=0x20c8ff,es=16),n=30);torus((0,0,2.35),.62,.08,met);torus((0,0,1.7),.8,.03,MG,rot=(.5,.3,0));torus((0,0,1.7),.88,.03,VI,rot=(-.6,.4,0));rend('core',3.2,3.8,70,.55,1)
# ---------- Neige ----------
light(3.4,(1,.95,.88),1.0)
sn=mat('sn',0xf4f8fd,.6,bump=.25,bs=5,var=.12,vs=2,c2=0xd2e0f0);lg=mat('lg',0x6a4526,.8,bump=.6,bs=9,var=.4,vs=3);ice=mat('ice',0xb8dcee,.15,bump=.1,bs=4)
def snowroof(k):
    L,W=9.6,7.6;box((0,0,-.4),(L-.6,W-.6,.6),lg);an=math.atan2(1.7,W/2)
    for s in(-1,1):
        for i in range(13):box((-L/2+.37+i*.738,s*W/4,.75),(.70,math.hypot(1.7,W/2)+.35,.09),lg,None,(-s*an,0,0),bv=.02)
        o=box((0,s*(W/4+.12),.93),(L*.985,math.hypot(1.7,W/2)+.1,.26),sn,None,(-s*an,0,0),bv=.12,seg=5);rr=random.Random(k*3+s)
        for i in range(26):x=rr.uniform(-L/2+.3,L/2-.3);y=rr.uniform(.2,W/2-.2);sph((x,s*y,1.7*(1-y/(W/2))+.2),(rr.uniform(.4,1.0),rr.uniform(.4,.8),.15),sn,n=14,rot=(-s*an,0,0))
    cyl((-L/2,0,1.82),(L/2,0,1.82),.24,.24,sn,n=16)
    for sx in(-1,1):
        for s in(-1,1):box((sx*L/2,s*W/4,.86),(.16,math.hypot(1.7,W/2)+.4,.22),lg,None,(-s*an,0,0),bv=.03)
    x=2.2 if k==0 else -2.6;box((x,1.3,1.9),(.95,.95,1.7),sto,bv=.05);box((x,1.3,2.78),(1.12,1.12,.14),sto,bv=.03);box((x,1.3,2.87),(.6,.6,.06),dk,bv=0)
    for a in((-.45,0),(.45,0),(0,-.45),(0,.45)):sph((x+a[0],1.3+a[1],2.9),(.3 if a[1] else .14,.3 if a[0] else .14,.09),sn,n=12)
    if k==1:box((1.6,-1.9,1.25),(1.7,1.7,1.0),lg,bv=.04);box((1.6,-2.0,1.85),(2.0,2.1,.25),sn,None,(.1,0,0),bv=.1,seg=4);box((1.6,-2.76,1.35),(.9,.05,.55),mat('win',0xffd890,.3,emit=0xffb040,es=3),bv=.01)
    rend('cr%d'%k,10.2,8.2,60,0)
for k in(0,1):
    if want('cr%d'%k):snowroof(k)
if want('sman'):
    sph((0,0,.45),(.62,.62,.52),sn);sph((0,0,1.15),(.45,.45,.42),sn);sph((0,0,1.72),(.31,.31,.30),sn);cyl((0,-.28,1.72),(0,-.66,1.68),.06,.01,mat('car',0xf07818,.6));torus((0,0,1.45),.31,.075,mat('sc',0xd01c24,.9));box((.2,-.36,1.2),(.14,.06,.45),mat('sc',0xd01c24,.9),bv=.02);cyl((0,0,1.93),(0,0,1.97),.38,.38,dk);cyl((0,0,1.95),(0,0,2.35),.25,.25,dk);torus((0,0,2.0),.25,.03,mat('sc',0xd01c24,.9))
    for sx in(-1,1):sph((sx*.11,-.27,1.82),(.04,.03,.04),dk,n=8);cyl((sx*.4,0,1.2),(sx*1.0,-.1,1.6),.035,.02,lg,n=8);cyl((sx*.85,-.08,1.5),(sx*.95,-.05,1.78),.02,.012,lg,n=6)
    for z in(1.0,1.2,.6):sph((0,-.45 if z>.7 else -.6,z),(.045,.03,.045),dk,n=8)
    rend('sman',2.3,2.8,80,.6,1.1)
if want('iglo'):
    N=16
    for k in range(7):
        a0=k/7*1.5;r=2*math.cos(a0+.1);z=2*math.sin(a0+.1);n=max(5,int(N*r/2))
        for i in range(n):a=(i+(k%2)*.5)/n*math.tau;box((math.cos(a)*r,math.sin(a)*r,z),(.42,2*math.pi*r/n*.95,.44),sn if (i+k)%3 else ice,None,(0,-a0-.1,a),bv=.07)
    sph((0,0,1.96),(.5,.5,.12),sn);cyl((0,-1.6,.35),(0,-3.0,.35),.9,.9,sn,n=24);cyl((0,-2.6,.35),(0,-3.02,.35),.62,.62,dk,n=22);rend('iglo',4.8,6.0,64,.35,0)
if want('sled'):
    for s in(-1,1):cyl((s*.36,-1.0,.08),(s*.36,1.0,.08),.045,.045,mat('sc',0xd01c24,.9),n=10);cyl((s*.36,-1.0,.08),(s*.36,-1.25,.35),.045,.04,mat('sc',0xd01c24,.9),n=10)
    for i in range(4):box((-.3+i*.2,0,.36),(.17,2.0,.05),lg,bv=.015)
    box((0,.3,.62),(.6,.6,.45),wood);box((0,-.4,.55),(.55,.5,.34),mat('gift',0x1e8a4a,.6));box((0,-.4,.73),(.56,.09,.02),gold,bv=0);box((0,-.4,.735),(.09,.51,.02),gold,bv=0);rend('sled',1.4,2.9,90,.15)
if want('fir'):
    for v in range(1):
        cyl((0,0,0),(0,0,1),.2,.16,lg);rr=random.Random(4);gn=mat('fg',0x2a5a34,.8,var=.4,vs=5)
        for k in range(9):
            r=2.1*(1-k/9.5);z=.7+k*.52
            n=int(9+r*9)
            for i in range(n):
                a=i/n*math.tau+k*.7+rr.uniform(-.08,.08);q=r*rr.uniform(.86,1.08);cyl((0,0,z+.45),(math.cos(a)*q,math.sin(a)*q,z-.12),.12,.03,gn,n=6)
                if rr.random()<.72:t=rr.uniform(.45,.8);sph((math.cos(a)*q*t,math.sin(a)*q*t,z+.45-.57*t+.12),(.30*q/2+.1,.13,.07),sn,n=10,rot=(0,.28,a))
        sph((0,0,5.5),(.12,.12,.3),sn);rend('fir',4.6,4.6,62,0)
print('OK')
