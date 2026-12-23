# Volcan de Zembra, Cite du Ciel : batiments, decors, vehicules
import sys
_s=open('prest3.py').read();exec(_s[:_s.index("if want('md0')")])
LV=mat('lv',0xc02a00,.6,emit=0xff2a00,es=1.5,var=.6,vs=3,c2=0x501000);LV2=mat('lv2',0xe08000,.5,emit=0xff8a00,es=1.7)
ba=mat('ba',0x4e484a,.85,bump=.7,bs=6,var=.4,vs=1.6,c2=0x2a2628);ba2=mat('ba2',0x6e6260,.8,bump=.6,bs=9,var=.35,vs=2,c2=0x443a3a);ob=mat('ob',0x120e18,.08,.3,coat=1);irn=mat('irn',0x55504e,.4,.8,bump=.2,bs=20);bon=mat('bon',0xe6d8b8,.7,bump=.35,bs=14,var=.3,vs=4,c2=0xb29a70)
def crack(pts,r=.07,z=0):
    for p,q in zip(pts,pts[1:]):cyl((p[0],p[1],z),(q[0],q[1],z),r,r,LV,n=8);sph((q[0],q[1],z),(r*1.2,)*3,LV2,n=8)
def spike(x,y,h,r,m=None,lx=0,ly=0):cyl((x,y,-.05),(x+lx,y+ly,h),r,.03,m or ob,n=6)
light(4.6,(1,.86,.74),.8)
def bas(k):
    slab(L,W,ba,None,.5);rr=random.Random(k+3)
    for s in(-1,1):
        for i in range(8):box((-4.6+i*1.3,s*3.86,.75),(.6,.4,.5),ba2,bv=.05)
        for i in range(5):box((s*4.86,-2.6+i*1.3,.75),(.4,.6,.5),ba2,bv=.05)
        for t in(-1,1):spike(s*4.6,t*3.6,2.2,.38)
    if k==0:# forge : foyer de lave et cheminees
        cyl((-1.6,0,0),(-1.6,0,.75),2.3,2.1,ba2,n=10);cyl((-1.6,0,.75),(-1.6,0,.78),1.75,1.75,LV,n=34)
        for i in range(12):a=rr.random()*6.28;q=rr.random()*1.4;sph((-1.6+math.cos(a)*q,math.sin(a)*q,.8),(.36,.26,.06),ob if i%3 else LV2,n=8)
        for y in(-1.9,1.9):cyl((2.9,y,0),(2.9,y,2.1),1.0,.72,ba2,n=12);torus((2.9,y,2.1),.72,.1,irn,a=30);cyl((2.9,y,2.05),(2.9,y,2.12),.62,.62,LV,n=24)
        crack([(.6,0),(1.4,.3),(2.1,-.2),(2.9,.1),(4.4,0)],.1,.06);box((1.3,2.6,.35),(1.2,.6,.5),irn,bv=.08)
    else:# fort d'obsidienne
        box((0,0,.45),(6.4,4.6,.9),ba2,bv=.1);box((0,0,1.15),(4.2,2.8,.7),ba,bv=.1);cyl((0,0,1.5),(0,0,1.9),1.0,.8,irn,n=8);cyl((0,0,1.9),(0,0,1.95),.62,.62,LV2,n=26)
        for a in range(8):t=a/8*math.tau+.4;spike(math.cos(t)*2.2,math.sin(t)*1.6,2.6,.3,None,math.cos(t)*.5,math.sin(t)*.4)
        for s in(-1,1):crack([(s*2.2,-1.4),(s*2.9,-.6),(s*2.7,.4),(s*3.0,1.6)],.08,.92);crack([(-3,s*2.9),(-1.4,s*3.1),(.2,s*2.8),(1.8,s*3.1),(3.4,s*2.9)],.08,.05)
    rend('ba%d'%k,10.2,8.4,60)
for k in(0,1):
    if want('ba%d'%k):bas(k)
if want('volc'):# grand cone avec cratere et coulees
    rr=random.Random(5);n=72;m_=16;v=[];f=[]
    for j in range(m_+1):
        t=j/m_;r=8.6*(1-t)**1.25+2.3;z=5.4*t**1.15
        for i in range(n):a=i/n*math.tau;w=1+.07*math.sin(a*5+1)+.05*math.sin(a*11+j*.5)+.05*math.sin(a*23+j);v.append((math.cos(a)*r*w,math.sin(a)*r*w,z+.18*math.sin(a*9+j*1.3)))
    for j in range(m_):
        for i in range(n):f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    mesh(v,f,ba,None,True)
    mesh([(math.cos(i/n*math.tau)*2.36,math.sin(i/n*math.tau)*2.36,5.3) for i in range(n)]+[(math.cos(i/n*math.tau)*1.7,math.sin(i/n*math.tau)*1.7,4.5) for i in range(n)],[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],ba2,None,True)
    cyl((0,0,4.4),(0,0,4.72),1.95,1.95,LV,n=48)
    for i in range(16):a=rr.random()*6.28;q=rr.random()*1.6;sph((math.cos(a)*q,math.sin(a)*q,4.75),(.4,.3,.07),ob if i%3 else LV2,n=8)
    for a0,w0 in((-1.2,.46),(-2.3,.36),(.35,.4),(2.0,.4),(3.3,.3)):
        P_=[]
        for j in range(15):t=1-j/14*.93;a=a0+.10*math.sin(j*.55+a0*3);r=8.6*(1-t)**1.25+2.3;P_.append(Vector((math.cos(a)*r*1.02,math.sin(a)*r*1.02,5.4*t**1.15+.1)))
        for j,(p,q) in enumerate(zip(P_,P_[1:])):w=w0*(1.9-j*.075);cyl(p,q,w,w*1.03,LV,n=10);sph(q,(w*1.02,w*1.02,w*.9),LV,n=10);cyl(p+Vector((0,0,.14)),q+Vector((0,0,.14)),w*.45,w*.45,LV2,n=8)
    for i in range(60):a=rr.random()*6.28;q=8.6+rr.random()*2;s=.2+rr.random()*.5;sph((math.cos(a)*q,math.sin(a)*q,.1),(s,s*.8,s*.7),ba2,n=7)
    rend('volc',25.5,25,34,.32,2)
if want('drag'):# squelette de dragon
    P_=[Vector((math.sin(i*.24)*1.9*(1-i/34),-5.4+i*.34,.55+.25*math.sin(i*.4))) for i in range(33)]
    for i,(p,q) in enumerate(zip(P_,P_[1:])):r=.3*(1-abs(i-8)/34);cyl(p,q,r*.7,r*.7,bon,n=10);sph(p,(r*1.25,r*.8,r*1.15),bon,n=12);spike(p.x,p.y,p.z+.5+r,.09,bon)
    for i in range(4,17):
        p=P_[i];ln=1.5-.07*abs(i-10)*1.4
        for s in(-1,1):pr=p
        for s in(-1,1):
            pr=p
            for a in(.35,.8,1.25,1.7):q=p+Vector((s*math.sin(a)*ln,.12*a,.55*math.cos(a)*ln-.1));cyl(pr,q,.1,.08,bon,n=8);pr=q
    h=P_[0];sph(h+Vector((0,-.55,.2)),(.62,.75,.45),bon,n=26);sph(h+Vector((0,-1.35,.05)),(.38,.7,.28),bon,n=22)
    for s in(-1,1):
        sph(h+Vector((s*.34,-.75,.46)),(.19,.22,.16),LV,n=12);cyl(h+Vector((s*.4,-.15,.45)),h+Vector((s*1.0,.75,.95)),.17,.02,bon,n=10)
        for i in range(4):spike(h.x+s*(.32-.03*i),h.y-1.1-i*.2,.35,.06,bon)
        p=P_[7];e=p+Vector((s*2.6,-1.1,.7));cyl(p,e,.17,.13,bon,n=10);sph(e,(.2,.2,.2),bon,n=10)
        for k in range(4):cyl(e,e+Vector((s*(1.4-.5*k),1.3+k*.75,-.55)),.09,.03,bon,n=8)
    rend('drag',9,14,46,.2,.6)
if want('obs'):
    rr=random.Random(8)
    for i in range(11):a=i/11*6.28;q=.25+rr.random()*.7;spike(math.cos(a)*q,math.sin(a)*q,.9+rr.random()*1.6,.2+rr.random()*.14,None,math.cos(a)*.35,math.sin(a)*.35)
    for i in range(7):a=rr.random()*6.28;sph((math.cos(a)*.95,math.sin(a)*.95,.05),(.28,.22,.17),LV if i%3==0 else ba2,n=8)
    rend('obs',3.4,4.2,70,.5,.9)
if want('braz2'):
    cyl((0,0,0),(0,0,.3),.6,.5,ba2,n=8);cyl((0,0,.3),(0,0,1.1),.22,.26,irn,n=12);cyl((0,0,1.1),(0,0,1.55),.36,.68,irn,n=20);cyl((0,0,1.5),(0,0,1.56),.6,.6,LV2,n=24);[spike(math.cos(a)*.62,math.sin(a)*.62,2.0,.08,irn,math.cos(a)*.1,math.sin(a)*.1) for a in[i/6*math.tau for i in range(6)]];rend('braz2',2.4,3.4,70,.5,.9)
if want('pont'):# enclume geante et epees
    cyl((0,0,0),(0,0,.35),1.5,1.35,ba2,n=8);box((0,0,.75),(.9,.7,.9),irn,bv=.12);box((0,0,1.35),(2.1,.95,.45),irn,bv=.12);cyl((1.0,0,1.38),(1.9,0,1.42),.3,.05,irn,n=16)
    box((.1,0,1.62),(2.3,.2,.07),LV2,None,(0,0,.35),bv=.02);box((-1.1,-.4,1.65),(.16,.6,.12),gold,None,(0,0,.35),bv=.03);rend('pont',4.6,4.4,70,.5,.9)
# ---------- Cite du Ciel ----------
light(5.0,(1,.93,.86),1.05)
cl=mat('cl',0xffffff,1,0,emit=0xdfeaff,es=.18);wm=mat('wm',0xf8f5ee,.35,bump=.1,bs=10,var=.14,vs=2,c2=0xdcd6ca,coat=.4);az=mat('az',0x1f7ad8,.25,.1,bump=.1,bs=24,var=.25,vs=6,coat=1);gd2=mat('gd2',0xffc84a,.18,1);aq=mat('aq',0x7fe6ff,.05,.1,coat=1,emit=0x30b8ff,es=1.0);ros=mat('ros',0xffa8c4,.6,var=.3,vs=9)
def puff(x,y,s,rr,z=0,n=9):
    for i in range(n):a=rr.random()*6.28;q=rr.random()*s;r=s*(.45+rr.random()*.35);sph((x+math.cos(a)*q*1.3,y+math.sin(a)*q*.8,z+rr.random()*s*.25),(r,r*.85,r*.6),cl,n=18)
def pal(k):
    slab(L,W,wm,gd2,.45);rr=random.Random(k+4)
    if k==0:
        dome(-1.5,0,2.5,az,gd2,0,.9)
        for i in range(12):a=i/12*math.tau;cyl((-1.5+math.cos(a)*2.95,math.sin(a)*2.95,0),(-1.5+math.cos(a)*2.95,math.sin(a)*2.95,.9),.13,.11,wm,n=12);sph((-1.5+math.cos(a)*2.95,math.sin(a)*2.95,1.0),(.17,.17,.17),gd2,n=12)
        for y in(-2.4,2.4):dome(3.5,y,.95,az,gd2)
        cyl((3.5,0,0),(3.5,0,.4),1.0,1.0,wm,n=8);cyl((3.5,0,.4),(3.5,0,.43),.82,.82,aq,n=28)
    else:
        box((0,0,.02),(6.8,4.9,.05),aq,bv=0)
        for s in(-1,1):
            box((0,s*2.75,.35),(7.6,.6,.7),wm,bv=.08);box((s*3.8,0,.35),(.6,6.1,.7),wm,bv=.08)
            for i in range(8):cyl((-3.3+i*.94,s*2.4,0),(-3.3+i*.94,s*2.4,.9),.12,.1,gd2,n=12)
            for t in(-1,1):dome(s*4.1,t*3.1,.75,az,gd2,.1)
        cyl((0,0,0),(0,0,.7),.9,.7,wm,n=12);cyl((0,0,.7),(0,0,1.3),.16,.12,gd2);cyl((0,0,1.3),(0,0,1.42),.62,.75,wm,n=26);cyl((0,0,1.42),(0,0,1.45),.62,.62,aq,n=26)
        for i in range(10):a=rr.random()*6.28;sph((math.cos(a)*(1.5+rr.random()*1.4),math.sin(a)*(1.2+rr.random()*.8),.08),(.24,.24,.05),ros if i%2 else grn2,n=10)
    for x,y in((-4.4,-3.4),(4.5,3.5),(-4.4,3.4)):puff(x,y,.42,rr,.1,5)
    rend('cs%d'%k,10.2,8.4,60)
for k in(0,1):
    if want('cs%d'%k):pal(k)
if want('mongo'):# montgolfiere
    n=24;m_=18;v=[]
    for j in range(m_+1):
        t=j/m_;z=2.6+6.2*t;r=2.9*math.sin(math.pi*min(1,.16+.84*t))**.75 if t<1 else .02
        for i in range(n):a=i/n*math.tau;v.append((math.cos(a)*r,math.sin(a)*r,z))
    cm=[az,wm,gd2,wm]
    for i in range(n):
        vv=[];ff=[]
        for j in range(m_+1):vv+=[v[j*n+i],v[j*n+(i+1)%n]]
        mesh(vv,[(j*2,j*2+1,j*2+3,j*2+2) for j in range(m_)],cm[(i//2)%4],None,True)
    box((0,0,.55),(1.3,1.3,.9),mat('os',0xa8743c,.9,bump=.6,bs=26,var=.3,vs=8),bv=.08);torus((0,0,2.6),1.35,.06,gd2,a=40);[cyl((s*.6,t*.6,1.0),(s*.95,t*.95,2.6),.025,.025,wood,n=6) for s in(-1,1) for t in(-1,1)];sph((0,0,1.7),(.2,.2,.42),LV2,n=14)
    rend('mongo',7.4,11.5,54,.62,4.2)
if want('porte'):# grande arche doree
    for s in(-1,1):
        cyl((s*2.4,0,0),(s*2.4,0,.4),.85,.8,wm,n=8);cyl((s*2.4,0,.4),(s*2.4,0,4.4),.5,.44,wm,n=28);torus((s*2.4,0,4.4),.52,.1,gd2,a=30);sph((s*2.4,0,5.0),(.55,.55,.6),az,n=26);sph((s*2.4,0,5.7),(.12,.12,.2),gd2,n=12)
    for i in range(20):a,b=math.pi*i/20,math.pi*(i+1)/20;cyl((math.cos(a)*2.4,0,4.2+math.sin(a)*1.9),(math.cos(b)*2.4,0,4.2+math.sin(b)*1.9),.3,.3,wm,n=14);cyl((math.cos(a)*2.4,-.3,4.2+math.sin(a)*1.9),(math.cos(b)*2.4,-.3,4.2+math.sin(b)*1.9),.08,.08,gd2,n=10)
    sph((0,-.1,6.5),(.42,.42,.42),mat('sol2',0xffe090,.2,emit=0xffc040,es=5),n=24)
    for i in range(10):a=i/10*math.tau;cyl((math.cos(a)*.5,-.1,6.5+math.sin(a)*.5),(math.cos(a)*.95,-.1,6.5+math.sin(a)*.95),.07,.01,gd2,n=8)
    rend('porte',7.6,9.2,60,.95,3)
if want('peg'):# cheval aile en or et marbre
    cyl((0,0,0),(0,0,.5),1.7,1.55,wm,n=12);cyl((0,0,.5),(0,0,.6),1.4,1.4,az,n=36)
    sph((0,.1,1.9),(.48,1.05,.55),wm,n=30);sph((0,-.85,2.5),(.3,.4,.75),wm,n=22,rot=(.5,0,0));sph((0,-1.3,3.05),(.22,.52,.25),wm,n=20,rot=(.35,0,0))
    for s in(-1,1):
        for y in(-.7,.85):cyl((s*.28,y,1.6),(s*.32,y+.1,.6),.15,.1,wm,n=12)
        for i in range(8):t=i/7;a=.25+t*1.0;ln=2.3-t*1.1;cyl((s*.4,-.1+i*.13,2.2),(s*(.4+math.cos(a*.8)*ln),-.5+i*.38,2.9+ln*.32),.2,.05,gd2 if i%2==0 else wm,n=10);cyl((s*1.2,-.2+i*.22,2.5),(s*(.6+math.cos(a*.8)*ln),-.4+i*.4,2.8+ln*.3),.13,.03,wm,n=8)
        cyl((s*.1,-1.15,3.2),(s*.14,-1.1,3.5),.07,.01,gd2,n=8)
    for i in range(7):sph((0,-.5-i*.1,2.3+i*.16),(.09,.2,.16),gd2,n=10)
    cyl((0,1.05,2.1),(0,1.7,1.2),.16,.05,gd2,n=12);rend('peg',6.0,6.2,70,.55,1.8)
if want('nuage'):rr=random.Random(12);puff(0,0,1.3,rr,.2,22);rend('nuage',5.4,4.4,60,.35,.4)
if want('fleur'):
    rr=random.Random(3);cyl((0,0,0),(0,0,.55),.62,.8,wm,n=8);torus((0,0,.55),.78,.07,gd2,a=30)
    for i in range(30):a=rr.random()*6.28;q=rr.random()*.75;sph((math.cos(a)*q,math.sin(a)*q,.75+rr.random()*.35),(.2,.2,.17),(ros,grn2,mat('fl2',0xfff0f4,.6),az)[i%4],n=8)
    rend('fleur',2.4,2.6,70,.5,.6)
# ---------- vehicules ----------
so.rotation_euler=(-.5,-.55,0);light(3.6,(1,.95,.88),.9);k_=mat('k_',0x15171a,.6,.1);hl=mat('hlx',0xfff2cf,.2,emit=0xffe6b8,es=4)
if want('x_fbike'):# moto de feu
    for y in(-1.0,1.0):torus((0,y,.45),.4,.15,k_,rot=(0,math.pi/2,0),a=34,b=10);cyl((-.16,y,.45),(.16,y,.45),.24,.24,LV,n=20)
    sph((0,-.25,.95),(.27,.6,.26),ob,n=28);box((0,.55,.92),(.32,.75,.14),k_,bv=.06);sph((0,1.05,1.0),(.2,.42,.14),ob,n=20);box((0,0,.6),(.4,.9,.4),irn,bv=.08)
    for s in(-1,1):cyl((s*.2,.2,.55),(s*.27,1.4,.6),.09,.11,irn,n=14);cyl((s*.27,1.4,.6),(s*.27,1.46,.6),.09,.09,LV2,n=14);cyl((s*.1,-.7,1.05),(s*.48,-.52,1.1),.04,.04,irn,n=8);cyl((s*.14,-1.05,.95),(s*.34,-1.5,1.1),.09,.01,bon,n=8);box((s*.17,-.25,1.12),(.05,.8,.05),LV,None,(0,0,s*.12),bv=.01)
    sph((0,-1.05,.95),(.16,.2,.18),LV2,n=14);rv('x_fbike',3.4,1.4)
if want('x_lava'):# blinde de lave
    box((0,0,.75),(1.55,3.3,.6),ba2,bv=.16);box((0,-1.35,.95),(1.35,.9,.2),irn,bv=.08);box((0,.25,1.25),(1.25,1.4,.5),ob,bv=.16);box((0,.25,1.53),(.95,1.0,.06),irn,bv=.04);box((0,-.55,1.3),(1.1,.25,.3),mat('gls4',0xff9a30,.05,.3,coat=1,emit=0xff6a10,es=1.6),None,(.4,0,0),bv=.03);box((0,1.35,1.08),(1.25,.65,.15),irn,bv=.05)
    for s in(-1,1):
        for y in(-1.1,1.1):cyl((s*.72,y,.45),(s*1.05,y,.45),.46,.46,k_,n=30);cyl((s*1.05,y,.45),(s*1.07,y,.45),.22,.22,LV,n=20)
        box((s*.72,0,1.07),(.07,2.7,.05),LV,bv=.01);sph((s*.5,-1.72,.85),(.16,.1,.12),LV2,n=14);cyl((s*.45,-1.6,.95),(s*.62,-2.15,1.1),.12,.01,bon,n=8);cyl((s*.4,1.55,1.05),(s*.4,1.72,1.35),.1,.12,irn,n=12);cyl((s*.4,1.72,1.35),(s*.4,1.74,1.38),.09,.09,LV2,n=12)
    rv('x_lava',4.8,2.6)
if want('x_tapis'):# tapis volant
    rg=mat('rgA',0xb01830,.95,bump=.4,bs=40,var=.25,vs=14);rb=mat('rgB',0x1b3f8a,.95,bump=.4,bs=40)
    def wav(m,w,l,z):
        n=26;vv=[]
        for i in range(n+1):y=-l/2+l*i/n;q=z+.09*math.sin(i*.55);vv+=[(-w/2,y,q),(w/2,y,q)]
        mesh(vv,[(i*2,i*2+1,i*2+3,i*2+2) for i in range(n)],m,None,True)
    wav(gd2,1.36,2.72,.50);wav(rg,1.26,2.6,.52);wav(rb,.98,2.2,.54);wav(rg,.8,1.95,.56)
    for y in(-.62,0,.62):box((0,y,.67),(.4,.4,.02),gd2,None,(0,0,.785),bv=0);box((0,y,.69),(.24,.24,.02),wm,None,(0,0,.785),bv=0)
    for s in(-1,1):
        for i in range(15):cyl((-.62+i*.089,s*1.35,.5),(-.62+i*.089,s*1.55,.47),.016,.01,gd2,n=6)
        for t in(-1,1):sph((s*.66,t*1.34,.52),(.09,.09,.09),gd2,n=12)
    rv('x_tapis',3.4,1.7)
if want('x_ange'):# char celeste aile
    sph((0,.1,.75),(.92,2.0,.5),wm,n=46);sph((0,-.25,1.05),(.6,.8,.4),mat('gls5',0x5fc4ff,.04,.3,coat=1),n=34);torus((0,-.25,1.02),.7,.06,gd2,a=40,b=8);box((0,1.3,1.1),(.1,.9,.5),az,bv=.04);cyl((0,2.0,.8),(0,2.3,.8),.35,.42,gd2,n=26);cyl((0,2.3,.8),(0,2.32,.8),.33,.33,aq,n=24)
    for s in(-1,1):
        for i in range(6):cyl((s*.75,-.3+i*.18,.85),(s*(1.75-i*.17),.35+i*.33,.95),.15,.04,gd2 if i%2==0 else wm,n=10)
        sph((s*.45,-1.68,.75),(.14,.12,.1),hl,n=14);box((s*.5,.9,1.13),(.08,1.2,.05),az,bv=.01)
    rv('x_ange',5.0,3.9)
print('OK')
