# Decors : Ile des Corsaires, Base Mars. Vehicules exclusifs : motoneige, moto volante, voiture volante, rover (avant = -Y, image tournee comme veh2.py)
import sys
src=open('prest.py').read();i=src.index('# ---------- Carthage ----------');exec(src[:i])
def palmtop(x,y,h=5.5,s=3):palm((x,y,0),h,(.03,.02),s,16,2.3)
rope=mat('rope',0xb8975a,.9,bump=.5,bs=30);sail=mat('sail',0xe9dfc8,.85,bump=.2,bs=6,var=.2,vs=2);blk=mat('blk',0x1b1c1f,.35,.8);wd2=mat('wd2',0x4c2e18,.75,bump=.5,bs=9,var=.4,vs=3);str_=mat('straw',0xb8934c,.95,bump=.8,bs=26,var=.5,vs=5);sto2=mat('sto2',0x9a8f7c,.9,bump=.6,bs=6,var=.4,vs=1.8);tor=mat('tor',0xffa030,.5,emit=0xff8a18,es=9)
def hull(L,Wd,par=None,z=1.6,m=wd2,deck=wood,cut=1.0):
    vs=[];fs=[];S=30
    for i in range(S+1):
        t=i/S*cut;y=-L/2+L*t;hw=Wd/2*(min(1,(t+.004)/.36)**.58*(1-.28*max(0,t-.6)/.4));up=1.1*abs(t-.45)**2*4
        vs+=[(-hw*.82,y,.0),(-hw,y,z+up),(-hw*.88,y,z-.35+up*.8),(hw*.88,y,z-.35+up*.8),(hw,y,z+up),(hw*.82,y,.0)]
    for i in range(S):
        a=i*6
        for j in range(5):fs.append((a+j,a+j+1,a+j+7,a+j+6))
    mesh(vs,fs,m,par)
    for i in range(int(S*1.6)):
        t=i/(S*1.6)*cut;y=-L/2+L*t;hw=Wd/2*(min(1,(t+.004)/.36)**.58*(1-.28*max(0,t-.6)/.4));up=1.1*abs(t-.45)**2*4;box((0,y,z-.33+up*.8),(hw*1.74,L*cut/(S*1.6)*.9,.06),deck,par,bv=.008,seg=1)
if want('galion'):
    hull(24,7);box((0,9.2,3.0),(5.6,4.4,1.5),wd2,bv=.08);box((0,9.2,3.8),(5.2,4.0,.12),wood,bv=.02);box((0,-8.2,2.7),(3.6,2.6,.8),wd2,bv=.06)
    for s in(-1,1):
        for i in range(7):cyl((s*2.9,-4.6+i*1.75,1.95),(s*4.2,-4.6+i*1.75,1.95),.17,.14,blk,n=14)
        for i in range(12):box((s*2.55,7.2+i*.36,4.1),(.1,.08,.5),gold,bv=.01)
    cyl((0,-11.6,2.6),(0,-15.4,4.4),.16,.08,wood)
    for y,wd,h in((-5.4,7.6,9.5),(.8,9.4,11.5),(6.6,6.6,8.6)):
        cyl((0,y,1.5),(0,y,h),.22,.12,wood);cyl((-wd/2,y-.1,h-1.2),(wd/2,y-.1,h-1.2),.11,.11,wood)
        n=14;m_=7;v=[]
        for j in range(m_+1):
            t=j/m_
            for i in range(n+1):x=(i/n-.5)*wd*(1+.06*t);v.append((x,y-.25-3.6*math.sin(math.pi*t*.55)*(1-.30*(2*i/n-1)**2),h-1.25-(h-4.4)*t))
        mesh(v,[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(m_) for i in range(n)],sail if y!=.8 else mat('sr',0x7c1a1c,.85,var=.3),None,True)
        cyl((0,y,h-3.4),(0,y,h-2.9),.75,.75,wood,n=20)
    box((.7,.9,11.6),(1.3,.03,.8),mat('pav',0x111111,.8),bv=0);rend('galion',12,31,30,0)
if want('epave'):
    hull(15,5.4,cut=.62)
    for i in range(9):a=-6.8+i*.95+3.2;cyl((-2.6+.05*i,a,.2),(-2.9,a,1.9-.12*i),.12,.08,wd2,n=8);cyl((2.6,a,.2),(2.9,a,1.7-.1*i),.12,.08,wd2,n=8)
    cyl((-1.2,-2,1.2),(3.8,2.4,.7),.24,.16,wood);
    for i in range(16):r=R.random;box((r()*8-4,r()*9-2,.08),(1.1+r(),.18,.08),wood,None,(0,0,r()*3),bv=.01)
    rend('epave',10,16,42,0)
if want('canon'):
    for s in(-1,1):
        for y in(-.35,.55):cyl((s*.5,y,.25),(s*.62,y,.25),.26,.26,wd2,n=20)
    box((0,.1,.42),(.8,1.5,.34),wood,bv=.04);cyl((0,.75,.8),(0,-1.5,.95),.27,.19,blk,n=26);torus((0,-1.5,.95),.19,.05,blk,rot=(math.pi/2,0,0));sph((0,.85,.8),(.14,.14,.14),blk)
    for i,(x,y) in enumerate(((1.0,.4),(1.25,.65),(1.0,.85),(1.12,.62))):sph((x,y,.16 if i<3 else .4),(.16,.16,.16),blk)
    rend('canon',3.0,3.4,80,.45,.5)
if want('coffre'):
    box((0,0,.4),(1.5,.9,.8),wood,bv=.05);box((0,.62,1.0),(1.5,.16,.9),wood,None,(-.35,0,0),bv=.05)
    for x in(-.6,0,.6):box((x,0,.4),(.1,.94,.84),gold,bv=.01)
    rr=random.Random(2)
    for i in range(150):a=rr.random()*6.28;q=rr.random()**.5;x,y=(math.cos(a)*q*.66,math.sin(a)*q*.36) if i<90 else (math.cos(a)*(q*1.0+.6),math.sin(a)*(q*.6+.55));cyl((x,y,.82+rr.random()*.12 if i<90 else .03),(x,y,.85+rr.random()*.12+.03 if i<90 else .06),.075,.075,gold,n=10)
    for c_,x,y in((0xd01838,.3,.1),(0x18a0ff,-.3,-.1),(0x20c060,.05,.2)):sph((x,y,1.0),(.09,.09,.09),mat('gem%d'%c_,c_,.05,.2,coat=1),n=8)
    rend('coffre',2.9,2.7,90,.6,.5)
if want('tour'):
    cyl((0,0,0),(0,0,4.6),3.5,3.1,sto2,n=48);cyl((0,0,4.6),(0,0,4.9),3.4,3.4,sto2,n=48);cyl((0,0,4.88),(0,0,4.95),2.9,2.9,sto,n=40)
    for i in range(16):a=i/16*math.tau;box((math.cos(a)*3.15,math.sin(a)*3.15,5.25),(.5,.75,.75),sto2,None,(0,0,a),bv=.05)
    for a in(.4,2.5,4.4):cyl((math.cos(a)*1.4,math.sin(a)*1.4,5.3),(math.cos(a)*3.7,math.sin(a)*3.7,5.4),.26,.19,blk,n=20)
    cyl((0,0,4.9),(0,0,8.4),.07,.05,wood);box((.75,0,7.9),(1.4,.03,.9),mat('pav',0x111111,.8),bv=0);rend('tour',8.4,9.4,56,.35,2)
if want('baril'):
    for x,y,z in((-.5,.2,0),(.45,.35,0),(0,-.55,0)):
        cyl((x,y,z),(x,y,z+.55),.33,.42,wood,n=22);cyl((x,y,z+.55),(x,y,z+1.1),.42,.33,wood,n=22)
        for h in(.2,.9):torus((x,y,z+h),.375,.03,blk,a=26,b=6)
        cyl((x,y,z+1.1),(x,y,z+1.11),.29,.29,wd2,n=20)
    rend('baril',2.4,2.8,80,.55,.5)
def strawroof(k):
    L,W=9.6,7.6;an=math.atan2(2.2,W/2);rr=random.Random(k)
    if k==0:
        for s in(-1,1):
            for j in range(9):
                t=(j+.5)/9
                for i in range(40):x=-L/2+(i+.5)*L/40+rr.uniform(-.08,.08);y=s*(W/2+.2)*(1-t);z=2.2*t;box((x,y,z+.10),(.25,1.1,.14),str_,None,(-s*an,0,rr.uniform(-.12,.12)),bv=.03,seg=1)
        cyl((-L/2,0,2.35),(L/2,0,2.35),.3,.3,str_,n=14)
        for i in range(9):cyl((-L/2+.6+i*1.05,-.8,2.1),(-L/2+.6+i*1.05,.8,2.1),.05,.05,rope,n=8)
    else:
        box((0,0,-.1),(L,W,.2),wd2,bv=.03)
        for i in range(26):box((-L/2+(i+.5)*L/26,0,.05),(L/26*.9,W,.1),wood,None,(0,0,rr.uniform(-.004,.004)),bv=.01,seg=1)
        for y in(-2.4,2.4):box((0,y,.16),(L,.3,.14),wd2,bv=.02)
        for s in(-1,1):box((0,s*(W/2-.08),.45),(L,.16,.7),wd2,bv=.03);box((s*(L/2-.08),0,.45),(.16,W,.7),wd2,bv=.03)
        cyl((-2.6,1,.1),(-2.6,1,.9),.45,.45,wood,n=20);cyl((-3.6,.6,.1),(-3.6,.6,.9),.45,.45,wood,n=20);box((2.4,-1,.5),(1.4,1.1,.8),wood,bv=.04);cyl((1,1.6,.2),(3.6,2.2,.35),.26,.19,blk,n=20)
    rend('tr%d'%k,10.2,8.2,60,0)
for k in(0,1):
    if want('tr%d'%k):strawroof(k)
# ---------- Mars ----------
light(4.0,(1,.86,.70),.55)
w1=mat('w1',0xe4e6e8,.35,.1,var=.12,vs=3);w2=mat('w2',0xaab0b6,.4,.3);org=mat('org',0xe06a1c,.4);dkm=mat('dkm',0x2c3138,.45,.5);sol=mat('sol',0x122a5c,.12,.5,coat=1);wing=mat('wn',0x9fe0ff,.1,emit=0x60c8ff,es=2.4);redd=mat('redd',0xa8492a,.95,bump=.6,bs=8,var=.4,vs=2);gls=mat('gls',0x14304a,.05,.5,coat=1);CY=mat('cy',0x00e5ff,.3,emit=0x00d8ff,es=9);MG=mat('mg',0xff2bd0,.3,emit=0xff20c8,es=9)
def hab(k):
    box((0,0,-.35),(9.8,7.8,.5),w2,bv=.12)
    if k==0:
        sph((-1.7,0,0),(3.1,3.1,1.9),w1,n=48);torus((-1.7,0,.05),3.12,.16,org,a=60);torus((-1.7,0,1.45),1.55,.07,dkm,a=50);sph((-1.7,0,1.2),(1.35,1.35,.95),gls,n=36)
        for i in range(12):a=i/12*math.tau;pts=[Vector((-1.7+3.13*math.cos(e)*math.cos(a),3.13*math.cos(e)*math.sin(a),1.92*math.sin(e))) for e in(0,.3,.6,.85)];[cyl(p,q,.05,.05,w2,n=8) for p,q in zip(pts,pts[1:])]
        box((3.1,1.9,.3),(2.6,2.4,.9),w1,bv=.12);box((3.1,1.9,.78),(2.0,1.8,.05),sol,bv=.01);box((3.1,-1.7,.3),(2.6,2.6,.9),w1,bv=.12);cyl((3.1,-1.7,.75),(3.1,-1.7,.95),.85,.85,dkm,n=30);torus((3.1,-1.7,.95),.85,.07,org)
    else:
        for s in(-1,1):
            cyl((-4.6,s*1.95,.1),(4.6,s*1.95,.1),1.7,1.7,w1,n=44)
            for x in(-4.4,-2.2,0,2.2,4.4):cyl((x-.09,s*1.95,.1),(x+.09,s*1.95,.1),1.77,1.77,org if x==0 else w2,n=44)
            for x in(-3.3,-1.1,1.1,3.3):box((x,s*1.95,1.8),(1.3,.7,.06),sol if s>0 else gls,bv=.02)
        box((0,0,.9),(2.2,2.2,.8),w1,bv=.15);cyl((0,0,1.3),(0,0,1.45),.7,.7,dkm,n=28);torus((0,0,1.45),.7,.06,wing)
    for x in(-4.6,4.6):
        for y in(-3.6,3.6):sph((x,y,0),(.12,.12,.1),wing,n=10)
    rend('ha%d'%k,10.2,8.2,60,0)
for k in(0,1):
    if want('ha%d'%k):hab(k)
if want('fusee'):
    cyl((0,0,0),(0,0,.25),3.6,3.4,dkm,n=48);torus((0,0,.27),2.9,.06,org,a=60);cyl((0,0,1.4),(0,0,8.6),1.15,1.15,w1,n=44);cyl((0,0,8.6),(0,0,11.6),1.15,.12,org,n=44);cyl((0,0,.7),(0,0,1.4),.8,1.05,dkm,n=36)
    for h in(3,6.2):cyl((0,0,h),(0,0,h+.16),1.18,1.18,org,n=44)
    for i in range(3):a=i/3*math.tau-.52;c_,s_=math.cos(a),math.sin(a);mesh([(c_*1.1,s_*1.1,3.4),(c_*2.7,s_*2.7,.5),(c_*2.7,s_*2.7,1.4),(c_*1.1,s_*1.1,1.4)],[(0,1,3),(0,2,1),(0,3,2),(1,2,3)],org)
    for z in(5,7.4):sph((0,-1.1,z),(.34,.12,.34),gls,n=20)
    box((-2.6,1.2,4),(.5,.5,8),w2,bv=.03);box((-1.7,.9,6.4),(1.6,.3,.3),w2,bv=.03);rend('fusee',8,13,46,.75,4)
if want('solaire'):
    for i in range(2):
        for j in range(3):box((-1.65+i*3.3,-1.9+j*1.9,.75),(3.1,1.7,.07),sol,None,(.32,0,0),bv=.01);[box((-2.95+i*3.3+q*.52,-1.9+j*1.9,.79),(.03,1.7,.02),w2,None,(.32,0,0),bv=0) for q in range(6)];cyl((-1.65+i*3.3,-1.9+j*1.9,0),(-1.65+i*3.3,-1.9+j*1.9,.75),.09,.09,w2)
    rend('solaire',7,6.4,60,.25,.3)
if want('parab'):
    cyl((0,0,0),(0,0,1.8),.3,.2,w2);vs=[];n=30
    for r in range(6):
        for i in range(n):a=i/n*math.tau;q=r/5*1.7;vs.append((q*math.cos(a),q*math.sin(a),2+q*q*.28))
    o=mesh(vs,[(r*n+i,r*n+(i+1)%n,(r+1)*n+(i+1)%n,(r+1)*n+i) for r in range(5) for i in range(n)],w1,None,True);o.rotation_euler=(.5,-.2,0);cyl((0,-.7,2.3),(-.1,-1.4,3.5),.04,.04,w2);sph((-.1,-1.4,3.5),(.14,.14,.14),org);rend('parab',4.2,5,70,.4,1.2)
if want('crist'):
    light(1.6,(1,.86,.7),.4);rr=random.Random(5)
    for i in range(11):a=rr.random()*6.28;t=rr.uniform(.1,.55);h=rr.uniform(.9,2.4);x,y=math.cos(a)*rr.uniform(0,.7),math.sin(a)*rr.uniform(0,.7);cyl((x,y,0),(x+math.cos(a)*t*h,y+math.sin(a)*t*h,h),.24,.05,mat('cr%d'%(i%2),(0x36f0c8,0x7a5cff)[i%2],.1,emit=(0x18e0b0,0x6a40ff)[i%2],es=3.2),n=6)
    for i in range(9):a=rr.random()*6.28;sph((math.cos(a)*1.1,math.sin(a)*1.1,.1),(.3,.25,.2),redd,n=8)
    rend('crist',3.4,3.8,70,.5,.8);light(4.0,(1,.86,.70),.55)
# ---------- vehicules (vue tournee : avant a droite) ----------
def rv(n,L,W,px=130):
    co.location=(0,0,12);co.rotation_euler=(0,0,-math.pi/2);sc.render.resolution_x=int(L*px);sc.render.resolution_y=int(W*px);c.ortho_scale=max(L,W);sc.render.filepath='/tmp/pr/%s.png'%n;bpy.ops.render.render(write_still=True)
    for o in list(bpy.data.objects):
        if o not in(co,so):bpy.data.objects.remove(o,do_unlink=True)
so.rotation_euler=(-.5,-.55,0);light(3.6,(1,.95,.88),.9);k_=mat('k_',0x15171a,.6,.1)
if want('x_snow'):
    bl=mat('bl',0x1f5fd0,.22,.2,coat=1);wt=mat('wt',0xf2f4f6,.25,coat=1)
    box((0,.45,.28),(.42,1.55,.3),k_,bv=.08)
    for i in range(14):box((0,-.28+i*.115,.44),(.44,.05,.04),mat('tr',0x2a2d31,.8),bv=.01)
    box((0,-.45,.62),(.62,.95,.36),bl,bv=.14,taper=(.72,.8,0));box((0,-.62,.82),(.26,.6,.1),wt,bv=.05);box((0,.5,.72),(.34,1.05,.2),k_,bv=.09);box((0,1.02,.8),(.36,.2,.24),bl,bv=.05);box((0,-.52,1.0),(.46,.05,.3),gls,None,(-.6,0,0),bv=.02)
    for s in(-1,1):box((s*.46,-.95,.1),(.15,1.1,.05),wt,bv=.02);cyl((s*.46,-1.48,.1),(s*.46,-1.62,.24),.07,.04,wt);cyl((s*.2,-.6,.4),(s*.46,-.9,.16),.035,.035,k_,n=10);box((s*.2,-.96,.66),(.14,.06,.09),mat('hl',0xfff2cf,.2,emit=0xffe6b8,es=4),bv=.02);box((s*.38,.45,.42),(.2,.9,.05),k_,bv=.02)
    rv('x_snow',3.6,1.5)
def hb(n,col,A):
    p=mat('p'+n,col,.2,.4,coat=1);sph((0,-.35,.62),(.30,.85,.24),p,n=36);box((0,.45,.66),(.3,.95,.16),k_,bv=.07);sph((0,1.0,.66),(.24,.42,.2),p,n=24)
    for y,r in((-1.15,.36),(1.2,.40)):
        cyl((0,y,.34),(0,y,.52),r,r,dkm,n=36);torus((0,y,.54),r,.05,A,a=40,b=8);cyl((0,y,.52),(0,y,.56),r*.35,r*.35,p,n=20)
        for i in range(6):a=i/6*math.tau;box((math.cos(a)*r*.6,y+math.sin(a)*r*.6,.53),(r*.62,.05,.02),w2,None,(.3,0,a),bv=0)
    for s in(-1,1):cyl((s*.12,-.9,.6),(s*.27,.9,.55),.035,.035,A,n=10);box((s*.3,.35,.4),(.16,.6,.05),k_,bv=.02)
    rv(n,3.6,1.4)
if want('x_hbike'):hb('x_hbike',0x161b28,CY)
if want('x_mbike'):hb('x_mbike',0xeef0f2,mat('orl',0xff8a2a,.3,emit=0xff7a18,es=7))
def hc(n,col,A,top=None):
    p=mat('c'+n,col,.18,.4,coat=1);sph((0,0,.5),(.95,2.2,.36),p,n=48);sph((0,-.15,.76),(.66,1.15,.36),gls,n=40);box((0,1.6,.78),(1.5,.42,.07),p,bv=.03);box((0,2.0,.55),(1.4,.07,.08),MG,bv=.01)
    for s in(-1,1):
        box((s*.45,-2.0,.52),(.42,.08,.08),mat('hl',0xfff2cf,.2,emit=0xffe6b8,es=4),bv=.01);cyl((s*.93,-1.0,.45),(s*.97,1.0,.45),.05,.05,A,n=10)
        for y in(-1.35,1.3):cyl((s*.9,y,.24),(s*.9,y,.46),.38,.40,dkm,n=30);torus((s*.9,y,.47),.34,.05,A,a=34,b=8)
    if top:box((0,.35,1.14),(.9,.2,.1),k_,bv=.03);box((-.24,.35,1.18),(.36,.17,.09),mat('pb',0x1040ff,.2,emit=0x2050ff,es=7),bv=.02);box((.24,.35,1.18),(.36,.17,.09),mat('pr2',0xff1010,.2,emit=0xff1818,es=7),bv=.02)
    rv(n,5.0,2.8)
if want('x_hcar'):hc('x_hcar',0xb01840,CY)
if want('x_htaxi'):hc('x_htaxi',0xf0b818,MG)
if want('x_hpol'):hc('x_hpol',0xe8ecf2,CY,1)
if want('x_rover'):
    box((0,0,.62),(1.25,2.9,.4),w1,bv=.12);sph((0,-.55,.86),(.62,.9,.5),gls,n=40);torus((0,-.55,.86),.66,.05,org,a=40,b=8);box((0,.95,.95),(1.15,1.0,.32),w1,bv=.08);box((0,.95,1.12),(1.0,.85,.03),sol,bv=.01);cyl((.4,1.35,1.1),(.4,1.35,1.8),.03,.02,w2,n=8);cyl((-.35,-1.5,.7),(-.35,-1.75,.7),.1,.1,mat('hl',0xfff2cf,.2,emit=0xffe6b8,es=4));cyl((.35,-1.5,.7),(.35,-1.75,.7),.1,.1,mat('hl',0xfff2cf,.2,emit=0xffe6b8,es=4))
    for s in(-1,1):
        box((s*.72,0,.5),(.07,2.4,.08),w2,bv=.02);box((s*.55,.95,1.13),(.08,1.0,.05),org,bv=.01)
        for y in(-1.15,0,1.15):
            cyl((s*.74,y,.36),(s*1.08,y,.36),.36,.36,dkm,n=30);cyl((s*1.075,y,.36),(s*1.1,y,.36),.2,.2,w2,n=20)
            for i in range(14):a=i/14*math.tau;box((s*.91,y+math.cos(a)*.37,.36+math.sin(a)*.37),(.34,.05,.04),k_,None,(a+math.pi/2,0,0),bv=0)
    rv('x_rover',4.4,2.8)
print('OK')
