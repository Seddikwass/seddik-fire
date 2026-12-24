# v3.94 — herbes, fleurs, cailloux, litieres et butin en rendu realiste
import random,math
_s=open('prest6.py').read();_a=_s[:_s.index("for k in range(3):\n    if want('ge%d'%k):bandr(k)")];exec(_a)
rr=random.Random(5)
def leafm(n,c,c2,v=.5):return mat(n,c,.55,var=v,vs=1.2,c2=c2)
G4=[leafm('gA',0x5d7a2e,0x34491a),leafm('gB',0x7c9440,0x4d6426),leafm('gC',0x47622a,0x2a3d16),leafm('gD',0xa39a55,0x6c6a34)]
D4=[leafm('dA',0xc2a868,0x8a7440),leafm('dB',0xa88f52,0x6e5a30),leafm('dC',0xd8c48a,0xa08a54),leafm('dD',0x8c8648,0x5a5a2c)]
def blades(n,h,sp,ms,seed,w=.035,cur=.7,cx=0,cy=0):
    r=random.Random(seed)
    for mi,m in enumerate(ms):
        vs=[];fs=[]
        for i in range(n//len(ms)):
            a=r.random()*math.tau;d=sp*r.random()**.8;x=cx+math.cos(a)*d;y=cy+math.sin(a)*d;b=a+r.uniform(-.9,.9);L=h*r.uniform(.45,1.05);c_=cur*r.uniform(.4,1.3);W=w*r.uniform(.7,1.3);S=6;p=Vector((x,y,0));e=1.5-r.uniform(0,.35)-.25*d/sp;sd=Vector((-math.sin(b),math.cos(b),0));n0=len(vs)
            for s in range(S+1):
                k=W*(1-(s/S)**1.6)+.002;vs+=[p-sd*k,p+sd*k];ee=e-c_*(s/S)**1.5*1.5;p=p+Vector((math.cos(b)*math.cos(ee),math.sin(b)*math.cos(ee),math.sin(ee)))*(L/S)
            for s in range(S):q=n0+s*2;fs.append((q,q+1,q+3,q+2))
        mesh(vs,fs,m,None,True)
def bloom(n,h,sp,cm,cc,seed,R_=.17,pet=6):
    r=random.Random(seed)
    for i in range(n):
        a=r.random()*math.tau;d=sp*r.random()**.6;x,y=math.cos(a)*d,math.sin(a)*d;z=h*r.uniform(.6,1.05);tx,ty=x*1.3+r.uniform(-.1,.1),y*1.3+r.uniform(-.1,.1);cyl((x,y,0),(tx,ty,z),.018,.014,G4[0],n=6)
        for k in range(pet):
            b=k/pet*math.tau+i;o=sph((tx+math.cos(b)*R_*.62,ty+math.sin(b)*R_*.62,z+.04),(R_*.62,R_*.46,.035),cm,n=12,rot=(0,-.42,b))
        sph((tx,ty,z+.04),(R_*.26,R_*.26,.06),cc,n=10)
for k in range(4):
    if want('t_g%d'%k):blades(130+k*25,1.35+.25*(k%3),.42+.1*(k&1),G4,30+k);rend('t_g%d'%k,4.4,4.4,64,.78,.6)
for k in range(4):
    if want('t_d%d'%k):blades(110+k*20,1.5+.2*(k%3),.38+.08*(k&1),D4,60+k,.028,.55);rend('t_d%d'%k,4.4,4.4,64,.78,.6)
cq=mat('cq',0xc81e14,.5,var=.3,vs=5,c2=0x8a0e0a);bl_=mat('bl_',0xf4f0e6,.6);ja=mat('ja',0xe8b820,.5);vio=mat('vio',0x8a5ac0,.5,var=.3,vs=5);nr=mat('nr',0x14100c,.6);am=mat('am',0xd89a18,.6)
for k,(c9,cc,pt,R_) in enumerate(((cq,nr,5,.21),(bl_,am,9,.15),(ja,am,7,.14),(vio,nr,6,.13))):
    if want('t_f%d'%k):blades(70,1.0,.55,G4,90+k);bloom(8,1.15,.62,c9,cc,20+k,R_,pt);rend('t_f%d'%k,4.4,4.4,64,.6,.5)
def stone(p,s,m,seed):
    r2=random.Random(seed);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4,radius=1,location=p);o=bpy.context.object;pl=[(Vector((r2.uniform(-1,1),r2.uniform(-1,1),r2.uniform(-.2,1))).normalized(),r2.uniform(.62,.92)) for _ in range(9)]
    for v in o.data.vertices:
        for n_,d_ in pl:
            q=v.co.dot(n_)-d_
            if q>0:v.co-=n_*q*.86
    o.scale=s;o.rotation_euler=(0,0,r2.random()*6);o.data.materials.append(m);[setattr(q,'use_smooth',False) for q in o.data.polygons];return o
ST=[mat('st%d'%i,c,.92,bump=.7,bs=14,var=.45,vs=3,c2=c2) for i,(c,c2) in enumerate(((0xa79a86,0x6e6252),(0x8c8478,0x575048),(0xc4b498,0x8a7a60),(0x94745a,0x5e4632)))]
for k in range(4):
    if want('t_p%d'%k):
        r=random.Random(200+k)
        for i in range(16+k*5):a=r.random()*6.28;d=1.9*r.random()**.7;q=.05+.24*r.random()**2.6;stone((math.cos(a)*d,math.sin(a)*d*.8,q*.2),(q*r.uniform(.9,1.3),q,q*.7),ST[r.choice((0,1,2,3))],i+k*50)
        rend('t_p%d'%k,4.6,4.2,60,.2,0)
LF=[leafm('l0',0x8a5a24,0x4a2c10),leafm('l1',0xb0842e,0x70501a),leafm('l2',0x6a6a2c,0x3a3c18),leafm('l3',0x7a4420,0x3c2010)];tw=mat('tw',0x5c4630,.9,bump=.6,bs=18,var=.4)
def leaf(p,s,a,m,t):
    vs=[];fs=[];N=8
    for i in range(N+1):u=i/N;w=math.sin(math.pi*u**.8)*.32;vs+=[(u-.5,-w,.10*abs(u-.5)+.09),(u-.5,0,.02),(u-.5,w,.10*abs(u-.5)+.09)]
    for i in range(N):q=i*3;fs+=[(q,q+1,q+4,q+3),(q+1,q+2,q+5,q+4)]
    o=mesh(vs,fs,m,None,True);o.scale=(s,s,s);o.location=p;o.rotation_euler=(t,t*.6,a)
for k in range(3):
    if want('t_l%d'%k):
        r=random.Random(300+k)
        for i in range(46):a=r.random()*6.28;d=1.95*r.random()**.6;leaf((math.cos(a)*d,math.sin(a)*d,.02+.05*r.random()),r.uniform(.2,.4),r.random()*6,LF[r.randrange(4)],r.uniform(-.4,.4))
        for i in range(5):
            a=r.random()*6.28;x,y=r.uniform(-1.4,1.4),r.uniform(-1.4,1.4);L=r.uniform(.6,1.3);cyl((x,y,.06),(x+math.cos(a)*L,y+math.sin(a)*L,.09),.035,.018,tw,n=8);cyl((x+math.cos(a)*L*.5,y+math.sin(a)*L*.5,.08),(x+math.cos(a+.7)*L*.8,y+math.sin(a+.7)*L*.8,.12),.02,.01,tw,n=6)
        rend('t_l%d'%k,4.6,4.6,60,.12,0)
# ---- butin
ol=mat('ol',0x4e5a34,.5,.25,bump=.25,bs=30,var=.25,vs=4);brs=mat('brs',0xd0983a,.2,1);cuv=mat('cuv',0xb8683a,.25,1);stl=mat('stl',0x9aa0a6,.28,1,bump=.08,bs=40);blk=mat('blk',0x17191b,.5,.2,bump=.2,bs=40);crt=mat('crt',0xb48a56,.85,bump=.3,bs=30,var=.2,vs=4);rdp=mat('rdp',0xb01c18,.35,coat=.4);whp=mat('whp',0xeeeae2,.45,coat=.2);gz=mat('gz',0xe8e0cc,.95,bump=.8,bs=60);
def can(cm,rm,n=6,big=1,crtn=0):
    if crtn:
        box((0,0,.42),(1.7,1.1,.84),cm,bv=.02);box((0,.62,.98),(1.7,.05,.42),cm,None,(-.6,0,0),.01)
    else:
        box((0,0,.45),(1.8,1.0,.9),cm,bv=.06);box((0,.62,1.05),(1.84,.08,1.0),cm,None,(-.25,0,0),.03);cyl((-.5,.86,1.4),(.5,.86,1.4),.04,.04,stl,n=10);[box((s*.93,0,.62),(.05,.3,.16),stl,bv=.01) for s in(-1,1)]
    box((0,0,.86),(1.56,.82,.04),blk,bv=0)
    for i in range(n):
        for j in range(4 if big==1 else 3 if big>1 else 5):
            x=-.66+i*1.32/(n-1);y=-.3+j*.6/((4 if big==1 else 3 if big>1 else 5)-1);R_=.075*big if big>=1 else .06;cyl((x,y,.8),(x,y,1.02),R_,R_,rm,n=14);cyl((x,y,1.02),(x,y,1.2 if big<=1 else 1.26),R_*.86,R_*.12,cuv,n=14)
def it(n,cz=.5):rend('i_'+n,3.2,3.0,92,.62,cz)
if want('i_556'):can(ol,brs);it('556')
if want('i_762'):can(mat('ol2',0x6a4e2c,.55,.2,bump=.3,bs=20,var=.3,vs=4),brs,5,1.15);it('762')
if want('i_9mm'):can(crt,brs,8,.8,1);it('9mm')
if want('i_45'):can(mat('crb',0x3c4c66,.8,bump=.3,bs=30),brs,6,1,1);it('45')
if want('i_mag'):can(mat('ol3',0x24282c,.4,.5,bump=.2,bs=30),brs,4,1.5);it('mag')
if want('i_12g'):
    box((0,0,.3),(1.7,1.2,.6),crt,bv=.02)
    for i in range(5):
        for j in range(3):x=-.6+i*.3;y=-.35+j*.35;cyl((x,y,.5),(x,y,.98),.12,.12,rdp,n=18);cyl((x,y,.5),(x,y,.64),.128,.128,brs,n=18);cyl((x,y,.98),(x,y,1.0),.09,.05,rdp,n=18)
    cyl((1.0,-.7,.13),(1.5,-.45,.13),.12,.12,rdp,n=18);cyl((.95,-.72,.13),(1.06,-.67,.13),.128,.128,brs,n=18);it('12g')
if want('i_medkit'):
    box((0,0,.4),(1.9,1.35,.8),whp,bv=.1,seg=5);box((0,0,.81),(.9,.24,.03),rdp,bv=.01);box((0,0,.81),(.24,.9,.03),rdp,bv=.01);box((0,0,.42),(1.93,1.38,.05),mat('gr_',0x9a968c,.5),bv=.01);[box((x,-.7,.45),(.22,.06,.2),stl,bv=.02) for x in(-.55,.55)];torus((0,.72,.55),.28,.045,blk,rot=(1.2,0,0));it('medkit')
if want('i_bandage'):
    for x,y,a in((-.45,.1,.3),(.45,-.15,-.2)):
        d=Vector((math.cos(a),math.sin(a),0))*.42;cyl(Vector((x,y,.36))-d,Vector((x,y,.36))+d,.36,.36,gz,n=40);[cyl(Vector((x,y,.36))+d*s*1.001,Vector((x,y,.36))+d*s*1.02,.3-.07*q,.3-.07*q,(mat('gz2',0xc8bca0,.95) if q%2 else gz),n=30) for q in range(4) for s in(1,-1)]
    box((.75,.35,.03),(1.0,.55,.03),gz,None,(0,0,.4),.005);it('bandage',.3)
if want('i_drink'):
    cb=mat('cb',0x1f5a9c,.25,.6,coat=.6);co_=mat('co_',0xf07a1c,.3,.4,coat=.5)
    for x,y,s in((-.38,.1,1),(.45,-.1,1)):cyl((x,y,.06),(x,y,1.25),.36,.36,cb,n=48);cyl((x,y,.45),(x,y,.8),.366,.366,co_,n=48);cyl((x,y,1.25),(x,y,1.34),.36,.28,stl,n=48);cyl((x,y,.0),(x,y,.06),.28,.36,stl,n=48);cyl((x,y,1.31),(x,y,1.345),.25,.25,stl,n=40);sph((x+.08,y,1.36),(.11,.07,.015),stl)
    it('drink',.55)
if want('i_frag'):
    fr=mat('fr',0x46522c,.6,.2,bump=.4,bs=16,var=.3,vs=5);sph((-.1,0,.6),(.62,.62,.72),fr,n=40);[torus((-.1,0,.6+z),.62*math.sqrt(max(.05,1-(z/.74)**2)),.03,mat('fr2',0x2c351a,.8),a=40,b=6) for z in(-.4,-.15,.1,.35)]
    cyl((-.1,0,1.2),(-.1,0,1.5),.2,.17,stl,n=24);box((.18,0,1.35),(.62,.16,.06),stl,None,(0,.5,0),.02);box((.52,0,.95),(.06,.16,.75),stl,None,(0,-.15,0),.02);torus((-.5,-.1,1.42),.2,.03,stl,rot=(1.1,.3,0),a=30,b=8);it('frag',.6)
for n_,c1,c2_ in(('smoke',0x8d9088,0xd8d4c6),('flash',0x2f3437,0xe9e6dc)):
    if want('i_'+n_):
        m1=mat('m1'+n_,c1,.45,.3,bump=.2,bs=20,var=.2);m2=mat('m2'+n_,c2_,.5);cyl((0,0,.05),(0,0,1.35),.42,.42,m1,n=44);cyl((0,0,.6),(0,0,.85),.426,.426,m2,n=44);[torus((0,0,z),.42,.035,m1,a=44,b=8) for z in(.08,1.33)];cyl((0,0,1.35),(0,0,1.6),.2,.18,stl,n=24);box((.26,0,1.5),(.55,.16,.06),stl,None,(0,.6,0),.02);box((.5,0,1.05),(.06,.16,.7),stl,bv=.02);torus((-.35,-.1,1.55),.2,.03,stl,rot=(1.1,.3,0),a=30,b=8);it(n_,.7)
if want('i_molotov'):
    gl=mat('gl',0x7a4a14,.08,trans=.5,coat=1);cyl((0,0,.03),(0,0,.95),.42,.42,gl,n=44);cyl((0,0,.95),(0,0,1.3),.42,.15,gl,n=44);cyl((0,0,1.3),(0,0,1.6),.15,.15,gl,n=24);cyl((0,0,.3),(0,0,.75),.426,.426,mat('etq',0xe0d2a8,.9,var=.3,vs=3),n=44);[box((.05*i-.06,.03*i,1.75+.1*i),(.2-.03*i,.05,.3),gz,None,(.3*i,.2,i),.01) for i in range(3)];sph((.02,0,1.98),(.14,.12,.2),mat('fe',0xffa030,.5,emit=0xff7a18,es=7));it('molotov',.8)
VC=[0x7d8a5a,0x38506a,0x1f2124]
for k in(1,2,3):
    if want('i_v%d'%k):
        m=mat('v%d'%k,VC[k-1],.85,bump=.6,bs=40,var=.25,vs=3);m2=mat('vb%d'%k,[0x5d683e,0x263a50,0x0f1012][k-1],.8,bump=.5,bs=40)
        box((0,-.1,.3),(1.75,1.5,.5),m,bv=.2,seg=6);[box((s*.58,.85,.32),(.42,.75,.3),m,bv=.12,seg=5) for s in(-1,1)];[box((-.55+i*.55,-.4,.6),(.46,.6,.26),m2,bv=.06,seg=4) for i in range(3)];[box((-.55+i*.55,-.2,.73),(.46,.22,.06),m,bv=.02) for i in range(3)];box((0,.32,.58),(1.2,.4,.06),m2,bv=.02);box((-.35,.32,.62),(.4,.2,.03),mat('tnr',0xc0201c,.6),bv=.01);[box((s*.95,-.35,.3),(.12,.5,.35),m2,bv=.03) for s in(-1,1)]
        if k==3:[box((-.55+i*.55,-.2,.78),(.16,.07,.03),brs,bv=.01) for i in range(3)]
        it('v%d'%k,.3)
    if want('i_h%d'%k):
        m=mat('h%d'%k,VC[k-1],.55 if k<3 else .3,.1,bump=.3,bs=30,var=.2,vs=3,coat=.0 if k<3 else .5);o=sph((0,0,.25),(.92,1.02,.92),m,n=48);box((0,-.95,.42),(1.1,.4,.1),m,None,(.35,0,0),.05);torus((0,0,.28),.93,.06,blk,a=50,b=8);[box((s*.9,.1,.35),(.14,.6,.45),blk,bv=.05) for s in(-1,1)];box((0,-.86,.78),(.34,.14,.2),blk,None,(-.6,0,0),.03)
        if k>=2:box((0,-.5,1.08),(1.0,.3,.22),blk,None,(-.45,0,0),.08);[sph((s*.26,-.62,1.1),(.2,.1,.15),mat('vis',0x3a6a8a,.05,.4,coat=1)) for s in(-1,1)]
        it('h%d'%k,.45)
if want('i_sac'):
    sac=mat("sac",0x6a5a3a,.9,bump=.7,bs=30,var=.3,vs=3);box((0,0,.55),(1.5,1.1,1.1),sac,bv=.3,seg=6);box((0,-.6,.45),(1.0,.35,.7),sac,bv=.12,seg=4);cyl((-.75,0,1.2),(.75,0,1.2),.2,.2,ol,n=24);it('sac',.5)
print('OK8')
