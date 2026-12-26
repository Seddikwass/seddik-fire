# Lobby v4.04 : terrasse de Sidi Bou Said au-dessus du golfe de Tunis
import sys;_s=open('/home/claude/bl/scene.py').read().replace('from jeep import jeep;from soldier import soldier','')
exec(_s[:_s.index('# --- terrain')])
SEA=-12.;hz=lambda x,y:0.
r=random.Random(12);U=lambda a,b:r.uniform(a,b)
wh=mat('chaux',0xf4f0e8,.82,bump=.35,bs=9,var=.07,vs=1.3);bl=mat('bleu',0x1663b8,.38,bump=.12,bs=30,var=.12,vs=5);bd=mat('bleu2',0x0f4a92,.42,bump=.15,bs=26,var=.15,vs=4)
sto=mat('taille',0xd9b77c,.8,bump=.4,bs=14,var=.2,vs=3);blk=mat('clou',0x14161a,.35,.6);gold=mat('laiton',0xc98f35,.25,1);iron=mat('ferb',0x1558a8,.4,.2)
def grid(vs,fs,m,smooth=False):return mesh(vs,fs,m,None,smooth)
class Q:# faces groupees
    def __init__(s):s.v=[];s.f=[]
    def add(s,p,f):n=len(s.v);s.v+=p;s.f+=[tuple(i+n for i in q) for q in f]
    def box(s,c,d,a=0):
        x,y,z=c;w,h,t=(k/2 for k in d);C,S=math.cos(a),math.sin(a);s.add([(x+u*w*C-v*h*S,y+u*w*S+v*h*C,z+q*t) for u in(-1,1) for v in(-1,1) for q in(-1,1)],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)])
    def out(s,m,sm=False):return grid(s.v,s.f,m,sm)
# --- sol : dalles de pierre claire et frise de zellige
grid([(-30,-14,-.03),(30,-14,-.03),(30,7.2,-.03),(-30,7.2,-.03)],[(0,1,2,3)],mat('joint',0x8d8070,.95))
SL_=[Q() for _ in range(5)]
for j in range(-22,10):
    for i in range(-26,27):
        w=.74;x=(i+(j%2)*.5)*w;y=j*w
        if y>5.75 or math.hypot(x,y)<1.25:continue
        SL_[r.randrange(5)].box((x,y,-.02+U(-.002,.003)),(w-.014,w-.014,.05))
for q,c in zip(SL_,(0xe2d3b6,0xd9c8a8,0xe8dcc4,0xcfbd9c,0xdccab0)):
    q.out(mat('dalle%x'%c,c,.34,bump=.22,bs=7,var=.16,vs=2.2))
tl=[mat('z%d'%i,c,.22,coat=.4) for i,c in enumerate((0x1f5fae,0xf2ecdc,0x1d8a80,0xd9962a,0xb3202c))]
Z=[Q() for _ in tl]
for i in range(-120,121):
    x=i*.115
    for j,(a,b) in enumerate(((0,1),(1,0),(3,1),(1,0),(0,1))):Z[(a,b)[(i+j)%2] if j!=2 else (3,0,1,0)[i%4]].box((x,6.02+j*.115,.006),(.107,.107,.02))
for q,m in zip(Z,tl):q.out(m)
# --- estrade
a_=_s.index('# --- estrade ronde');b_=_s.index('# --- jeep, soldats');exec(_s[a_:b_].replace("tl=[mat('z%d'%i,c,.38)","tl_=[mat('z%d'%i,c,.38)").replace("torus((0,0,.10),1.61,.035,mat('laiton',0xc98f35,.25,1),a=120)","torus((0,0,.10),1.61,.03,gold,a=120)"))
# --- mer, golfe et Boukornine
sea=mat('mer',0x0d5a86,.09);nt=sea.node_tree;tc=nt.nodes.new('ShaderNodeTexCoord');b=nt.nodes['Principled BSDF'];pb=None
for sc_,st,ds in((.05,.6,3),(.35,.5,.6),(1.4,.35,.2)):
    n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc_;n.inputs['Detail'].default_value=5;mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.4,1,1);nt.links.new(tc.outputs['Object'],mp.inputs['Vector']);nt.links.new(mp.outputs['Vector'],n.inputs['Vector']);q=nt.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=st;q.inputs['Distance'].default_value=ds;nt.links.new(n.outputs['Fac'],q.inputs['Height'])
    if pb:nt.links.new(pb.outputs['Normal'],q.inputs['Normal'])
    pb=q
nt.links.new(pb.outputs['Normal'],b.inputs['Normal']);mesh([(-6000,20,SEA),(6000,20,SEA),(6000,9000,SEA),(-6000,9000,SEA)],[(0,1,2,3)],sea)
def ridge(y,f,c,e,x0=-2600,x1=2600,n=360):
    vs=[];fs=[]
    for i in range(n+1):
        x=x0+(x1-x0)*i/n;h=f(x);vs+=[(x,y,SEA-1),(x,y+h*.6,SEA+h)]
        if i:k=2*i;fs.append((k-2,k,k+1,k-1))
    m=mat('mt%x'%c,c,1,emit=c,es=e,bump=0,var=.12,vs=.02);mesh(vs,fs,m,None,True)
nz=lambda x,s,k:noise.fractal((x*s,k,0),1,2,6)
g_=lambda x,c,w:math.exp(-((x-c)/w)**2)
E1=(.10,.02)[NIGHT]
ridge(3600,lambda x:max(0,60+50*nz(x,.002,3))*g_(x,-300,2200),0x9db4cc if not NIGHT else 0x1c2a4c,E1*3)
ridge(2500,lambda x:max(2,(112*g_(x,-230,130)+138*g_(x,60,120)+96*g_(x,-60,430))*(1+.14*nz(x,.010,1))+15*nz(x,.02,7)),0x86a3c4 if not NIGHT else 0x16233f,E1*1.6)
# voiles et barques
sv=mat('voile',0xfaf6ec,.8,emit=0xfff4e0,es=.25 if not NIGHT else .02);co_=mat('coque',0x1c4f8e,.6)
for x,y,s in((-52,430,1.),(38,520,1.1),(96,700,1.2),(-120,640,1)):
    mesh([(x,y,SEA+1.5),(x+6*s,y,SEA+1.8),(x+.4,y,SEA+13*s)],[(0,1,2)],sv);mesh([(x-3.5*s,y,SEA+1.4),(x-.5,y,SEA+1.5),(x-.2,y,SEA+10*s)],[(0,1,2)],sv);box((x+.5,y,SEA+.7),(8*s,2,1.3),co_,bv=.3)
# --- village accroche a la colline, a droite au loin
rock=mat('cap',0x8f8a58,.95,var=.45,vs=.08,c2=0x4f6a36)
def hill(cx,cy,rx,ry,h,seed):
    vs=[];fs=[];n=110;f=lambda u,v:h*max(0,1-u*u-v*v)**.75*(1+.35*noise.fractal((u*2.2+seed,v*2.2,seed),1,2,5))
    for j in range(n+1):
        for i in range(n+1):u=i/n*2-1;v=j/n*2-1;vs.append((cx+u*rx,cy+v*ry,SEA-1+f(u,v)))
    for j in range(n):
        for i in range(n):a=j*(n+1)+i;fs.append((a,a+1,a+n+2,a+n+1))
    mesh(vs,fs,rock,None,True);return lambda x,y:SEA-1+f((x-cx)/rx,(y-cy)/ry)
hf=hill(92,190,86,64,42,2);wn=mat('fen',0x16324e,.25,emit=0xffb45a,es=7 if NIGHT else 0)
W_,B_,N_,T_=Q(),Q(),Q(),Q();pos=[]
for i in range(6000):
    x=U(14,150);y=U(132,190);z=hf(x,y)
    if z<SEA+4 or any(abs(x-a)<6.4 and abs(y-c)<5.4 for a,c in pos):continue
    pos.append((x,y));w,d,h=U(4.6,7.4),U(4.5,6.5),U(3.2,6.4);W_.box((x,y,z+h/2-2),(w,d,h+4));W_.box((x,y,z+h+.12),(w+.25,d+.25,.28))
    if r.random()<.5:W_.box((x+U(-.8,.8),y+.8,z+h+1.3),(w*.45,d*.5,2.4))
    if r.random()<.22:sph((x,y,z+h),(1.5,1.5,1.4),wh,None,20)
    for q in range(r.choice((2,3))):
        fx=x-w/2+w*(q+.5)/3+U(-.1,.1);fz=z+h*r.choice((.40,.66));B_.box((fx,y-d/2-.02,fz),(1.15,.12,1.45));N_.box((fx,y-d/2-.09,fz),(.75,.06,1.1))
    if r.random()<.4:T_.box((x,y-d/2-.05,z+1),(1.2,.14,2.1))
    if len(pos)>95:break
W_.out(wh);B_.out(bl);N_.out(wn);T_.out(bd)
for i in range(260):
    x=U(10,150);y=U(128,192);z=hf(x,y)
    if z>SEA+2:s=U(.9,2.2);t_=U(.8,2.4);[sph((x+U(-.6,.6)*s,y+U(-.6,.6)*s,z+s*(.2+.3*q*t_)),(s*U(.4,.7),s*U(.4,.7),s*U(.4,.7)*(1+.3*t_)),mat('cy%d'%(i%3),(0x33502a,0x4a6432,0x284424)[i%3],.95,var=.5,vs=.9),None,10) for q in range(4)]
mx,my=52,150;mz=hf(mx,my);box((mx,my,mz+8),(4,4,18),wh,bv=.1);box((mx,my,mz+17.3),(5,5,.6),wh,bv=.1);box((mx,my,mz+19.4),(2.6,2.6,4),wh,bv=.1);sph((mx,my,mz+21.6),(1.4,1.4,1.7),mat('tv',0x1d7a5a,.5))
# --- parapet blanc et garde-corps bleu
Pp=Q();Pp.box((.3,7.0,.26),(8.2,.34,.58));Pp.box((.3,7.0,.57),(8.2,.44,.07));Pp.out(wh)
Z2=[Q() for _ in tl]
for i in range(-36,37):
    for j in range(2):Z2[(0,1,2,1,3,1)[(i+j*3)%6]].box((.3+i*.112,6.822,.10+j*.112),(.104,.012,.104))
for q,m in zip(Z2,tl):q.out(m)
Ir=Q();x=-3.3
while x<4.0:
    Ir.box((x,7.0,.86),(.022,.022,.52));x+=.115
Ir.box((.3,7,.63),(7.6,.03,.03));Ir.box((.3,7,1.12),(7.6,.05,.045));Ir.out(iron)
for i in range(10):torus((-3.05+i*.76,6.97,.87),.15,.013,iron,rot=(math.pi/2,0,0),a=26,b=6);torus((-3.05+i*.76,6.97,.87),.075,.011,iron,rot=(math.pi/2,0,0),a=20,b=6)
ter=mat('terre',0xb5683c,.85,bump=.35,bs=18,var=.2)
def feuilles(c,rad,n,cols,fl=0,fc=(0xc8202c,),s=.05,sq=.75):
    G=[Q() for _ in cols];F=[Q() for _ in fc]
    for i in range(n):
        d=Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized()*rad*U(.45,1.05);d.z*=sq;p=Vector(c)+d;u=Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized();v=u.cross(d+Vector((.01,0,0))).normalized();q=(F[r.randrange(len(fc))] if r.random()<fl else G[r.randrange(len(cols))]);k=s*U(.6,1.25);q.add([tuple(p-u*k),tuple(p+v*k*.5),tuple(p+u*k),tuple(p-v*k*.5)],[(0,1,2,3)])
    for q,c_ in zip(G,cols):
        if q.v:q.out(mat('fe%x'%c_,c_,.5))
    for q,c_ in zip(F,fc):
        if q.v:q.out(mat('fl%x'%c_,c_,.6,emit=c_,es=.05))
LV=(0x3f6a2a,0x557f36,0x2f5522)
def pot(x,y,s,fl=.35,fc=(0xd0202e,0xe85060),z=0):
    vs=[];fs=[];pr=((0,0),(.20,0),(.24,.10),(.27,.30),(.24,.42),(.29,.44),(.29,.49),(.23,.49),(.21,.40));n=28
    for a,b in pr:
        for i in range(n):q=i/n*math.tau;vs.append((x+a*s*math.cos(q),y+a*s*math.sin(q),z+b*s))
    for k in range(len(pr)-1):
        for i in range(n):fs.append((k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i))
    mesh(vs,fs,ter,None,True);feuilles((x,y,z+.74*s),.34*s,int(900*s),LV,fl,fc,.055*s)
for x in(-3.55,4.15):box((x,7,.62),(.5,.5,1.3),wh,bv=.03);box((x,7,1.3),(.62,.62,.10),wh,bv=.03);pot(x,7,.8,z=1.34)
# --- facades : murs, porte cloutee, moucharabieh, arcades
def arc(cx,w,h0,n=22,k=1.0):# arc outrepasse : montants jusqu'a h0
    R_=w/2*1.06;p=[(cx-w/2,0),(cx-w/2,h0)]+[(cx-R_*math.cos(t/n*math.pi),h0+.12+R_*k*math.sin(t/n*math.pi)) for t in range(n+1)]+[(cx+w/2,h0),(cx+w/2,0)];return p
def plaque(p,y,d,m,bev=0):# contour extrude vers la camera
    n=len(p);mesh([(x,y,z) for x,z in p]+[(x,y-d,z) for x,z in p],[tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],m)
def ruban(p,q,y,d,m):# bande entre deux contours
    n=len(p);vs=[(x,y-d,z) for x,z in p]+[(x,y-d,z) for x,z in q]+[(x,y,z) for x,z in p]+[(x,y,z) for x,z in q];fs=[]
    for i in range(n-1):fs+=[(i,i+1,n+i+1,n+i),(n+i,n+i+1,3*n+i+1,3*n+i),(i,i+1,2*n+i+1,2*n+i)]
    mesh(vs,fs,m)
def porte(cx,y,w,h,z0=0):
    p=[(x,z+z0) for x,z in arc(cx,w,h)];q=[(cx+(x-cx)*1.30,(z-z0)*1.10+z0 if z>z0 else z) for x,z in p];q2=[(cx+(x-cx)*1.42,(z-z0)*1.14+z0 if z>z0 else z) for x,z in p]
    plaque(p,y-.01,.05,bl);ruban(p,q,y,.13,sto);ruban(q,q2,y,.09,wh)
    top=z0+h+.12+w/2*1.06
    # claveaux noirs et blancs
    n=17
    for i in range(n):
        a=(i+.5)/n*math.pi;R0=w/2*1.06;x=cx-R0*1.16*math.cos(a);z=z0+h+.12+R0*1.12*math.sin(a);
        if i%2:box((x,y-.135,z),(.05*w,.02,.26*w),blk,rot=(0,-(math.pi/2-a),0),bv=.004)
    box((cx,y-.07,z0+(top-z0)/2),(.02,.03,top-z0-.05),bd,bv=.003)
    S=Q();rr=.017*w/1.2
    def st(x,z,k=1):sph((x,y-.065,z),(rr*k,rr*.8*k,rr*k),blk,None,8)
    for sd in(-1,1):
        c=cx+sd*w*.25
        for k in range(16):a=k/16*math.tau;st(c+w*.17*math.cos(a),z0+h*.62+w*.17*math.sin(a))
        for k in range(9):a=k/9*math.tau*.72+.9;st(c+w*.095*math.cos(a),z0+h*.62+w*.095*math.sin(a),.9)
        for k in range(12):st(c-w*.18+w*.36*k/11,z0+h*.36);st(c-w*.18+w*.36*k/11,z0+h*.92)
        for k in range(14):
            for e in(-1,1):st(c+e*w*.19,z0+.12+h*.98*k/13)
        for k in range(8):a=k/8*math.tau;st(c+w*.10*math.cos(a),z0+h*.18+w*.10*math.sin(a))
        st(c,z0+h*.62,1.8);torus((cx+sd*w*.07,y-.075,z0+h*.52),.055*w/1.2,.010,blk,rot=(math.pi/2,0,0),a=22,b=7)
    box((cx,y-.32,z0-.02),(w*1.6,.5,.10),sto,bv=.02)
def mouch(cx,y,z,w,h,d=.5):
    g=Q()
    for sx in(-1,1):
        for yy in(0,-d):g.box((cx+sx*w/2,y+yy-.0,z),(.07,.07,h))
    for zz in(-h/2,-h*.12,h/2):g.box((cx,y-d/2,z+zz),(w+.12,d+.12,.07))
    n=11
    for k in range(-n,n+1):
        for s in(1,-1):
            pts=[]
            for t in range(19):
                u=t/18;xx=-w/2+w*u;zz=(k*.19)+s*xx
                if -h*.10<zz<h/2:g.box((cx+xx,y-d-.0,z+zz),(w/18*1.45,.018,.018)) if 0 else pts.append((cx+xx,z+zz))
            if len(pts)>1:cyl((pts[0][0],y-d,pts[0][1]),(pts[-1][0],y-d,pts[-1][1]),.009,.009,iron,None,5)
    g.box((cx,y-d,z-h*.32),(w,.04,h*.36));g.out(bl);plaque([(cx-w/2,z-h/2),(cx+w/2,z-h/2),(cx+w*.32,z-h/2-.34),(cx-w*.32,z-h/2-.34)],y-.05,d*.8,wh);box((cx,y-d/2-.02,z+h/2+.10),(w+.3,d+.22,.10),wh,bv=.02);box((cx,y-.02,z+.1),(w*.94,.02,h*.8),mat('noirf',0x0c1a28,.3,emit=0xffa850,es=2.5 if NIGHT else .12),bv=0)
# gauche
YL=5.0;box((-9.3,YL+2.5,2.9),(11.6,5,6.2),wh,bv=.06);box((-9.3,YL+2.4,6.05),(11.9,5.3,.22),wh,bv=.05);porte(-5.15,YL,1.45,1.75);mouch(-7.65,YL,2.9,1.25,1.5)
box((-3.9,YL-.55,1.0),(.42,.5,2.0),wh,bv=.05) if 0 else None
# lampe murale et plaque de rue
def lanterne(x,y,z,e,mur=0):
    k=blk;cyl((x,y,z),(x,y,z+.05),.09,.08,k);cyl((x,y,z+.05),(x,y,z+.24),.06,.075,mat('verre',0xffd8a0,.2,emit=0xffa03a,es=24 if NIGHT else 7),n=6);cyl((x,y,z+.24),(x,y,z+.34),.10,.02,k,n=6)
    if mur:cyl((x,y,z+.34),(x,y,z+.42),.01,.01,k,n=6);cyl((x,y,z+.42),(x,y+.35,z+.42),.012,.012,k,n=6)
    l=bpy.data.lights.new('l','POINT');l.energy=e;l.color=(1,.60,.27);l.shadow_soft_size=.08;o=bpy.data.objects.new('l',l);o.location=(x,y-.16,z+.18);sc.collection.objects.link(o)
E_=130 if NIGHT else 9
lanterne(-1.75,.75,0,E_);lanterne(1.80,.65,0,E_);lanterne(-3.95,YL-.38,2.35,E_*1.2,1);lanterne(4.55,YL-.02,2.35,E_*1.2,1)
# droite : galerie a trois arcades
YR=5.4;X0,X1,HW=4.4,16,5.2;ar=[(6.0,1.75),(8.5,1.75),(11.0,1.75)];q=Q();xs=[X0]
for c,w in ar:xs+=[c-w/2*1.06+w*1.06*t/26 for t in range(27)]
xs+=[X1]
def bas(x):
    for c,w in ar:
        R_=w/2*1.06
        if abs(x-c)<=R_+1e-6:return 2.02+math.sqrt(max(0,R_*R_-(x-c)**2))
    return 0
for a,b in zip(xs,xs[1:]):
    m_=(a+b)/2;za,zb=(bas(a),bas(b)) if bas(m_) else (0,0)
    for yy in(YR,YR+.42):q.add([(a,yy,za),(b,yy,zb),(b,yy,HW),(a,yy,HW)],[(0,1,2,3)])
    if bas(m_):q.add([(a,YR,za),(b,YR,zb),(b,YR+.42,zb),(a,YR+.42,za)],[(0,1,2,3)])
q.add([(X0,YR,0),(X0,YR+4,0),(X0,YR+4,HW),(X0,YR,HW)],[(0,1,2,3)]);q.out(wh);box((10.1,YR+.9,HW+.08),(11.9,2.4,.2),wh,bv=.05);box((10.2,YR+3.2,2.6),(11.6,.3,5.2),wh,bv=.02);box((10.2,YR+1.8,HW-.3),(11.6,3,.2),wh,bv=0)
for c,w in ar:
    p=[(c-w/2*1.06*math.cos(t/24*math.pi),2.02+w/2*1.06*math.sin(t/24*math.pi)) for t in range(25)];qx=[(c+(x-c)*1.14,2.02+(z-2.02)*1.14) for x,z in p];n=len(p)
    for i in range(n-1):mesh([(p[i][0],YR-.03,p[i][1]),(p[i+1][0],YR-.03,p[i+1][1]),(qx[i+1][0],YR-.03,qx[i+1][1]),(qx[i][0],YR-.03,qx[i][1])],[(0,1,2,3)],blk if (i//2)%2 else sto)
mb=mat('marbre',0xe9e2d4,.3,bump=.1,bs=6,var=.12,vs=2)
for x in(4.95,7.25,9.75,12.25):
    for dx in((-.0,)):cyl((x+dx,YR+.2,.12),(x+dx,YR+.2,1.78),.115,.10,mb,None,28);box((x,YR+.2,.06),(.36,.36,.14),mb,bv=.02);cyl((x,YR+.2,1.76),(x,YR+.2,1.92),.10,.19,mb,None,28);box((x,YR+.2,1.97),(.44,.46,.10),mb,bv=.015)
exec("for a in(0,):porte(6.05,YR+3.0,1.15,1.6)")
# --- bougainvillier
BG=(0xc0207a,0xd63a92,0xa81868,0xe05aa8)
def liane(P,n,rad,seed):
    F=[Q() for _ in BG];G=[Q() for _ in LV];P=[Vector(p) for p in P];L_=[(b-a).length for a,b in zip(P,P[1:])];T0=sum(L_)
    for i in range(n):
        t=r.random()*T0;k=0
        while k<len(L_)-1 and t>L_[k]:t-=L_[k];k+=1
        c=P[k].lerp(P[k+1],min(1,t/L_[k]));w=rad*(.55+.6*noise.noise((c.x*2,c.y*2,c.z*2+seed))+.25);d=Vector((r.gauss(0,.5),r.gauss(0,.42),r.gauss(0,.5)))*w;p=c+d
        if noise.noise((p.x*3.2,p.y*3.2,p.z*3.2))<-.28:continue
        gr=r.random()<.24 or noise.noise((p.x*1.7+9,p.y*1.7,p.z*1.7))>.33;A=G[r.randrange(3)] if gr else F[r.randrange(4)]
        for _ in range(1 if gr else 3):
            u=Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized();v=u.cross(Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1)))).normalized();s=U(.022,.036) if not gr else U(.03,.05);p2=p+u*s*.6;A.add([tuple(p2-u*s),tuple(p2+v*s*.62),tuple(p2+u*s*1.1),tuple(p2-v*s*.62)],[(0,1,2,3)])
    for q_,c_ in zip(F,BG):q_.out(mat('bg%x'%c_,c_,.55,emit=c_,es=.06))
    for q_,c_ in zip(G,LV):q_.out(mat('fe%x'%c_,c_,.5))
liane([(-3.6,YL-.1,0.2),(-3.62,YL-.15,1.6),(-3.7,YL-.2,2.9),(-4.4,YL-.25,3.5),(-5.6,YL-.25,3.75),(-6.6,YL-.2,4.3)],9500,.55,1);liane([(-3.55,YL,3.2),(-3.4,YL+.1,4.6),(-3.6,YL,6.1),(-5.4,YL-.1,6.15)],7000,.62,5)
liane([(4.5,YR-.1,5.3),(5.6,YR-.15,5.0),(7.0,YR-.12,5.2),(9,YR-.12,4.9),(11,YR-.1,5.3)],9000,.6,9);liane([(4.4,YR-.1,5.2),(4.35,YR-.12,4.2),(4.5,YR-.1,3.4)],2600,.42,3)
for k in range(5):cyl((-3.55+.03*k,YL-.08,0),(-3.62+.05*math.sin(k),YL-.12,3.0),.018,.012,mat('tige',0x5a4630,.9),None,7)
# --- cage a oiseaux, jarres de Nabeul, the a la menthe
def cage(x,y,s):
    w=mat('cagb',0xf6f4ee,.45);box((x,y,.36*s),(.5*s,.5*s,.72*s),bl,bv=.02);z=.74*s;cyl((x,y,z),(x,y,z+.05*s),.27*s,.27*s,bl,None,40)
    for i in range(28):
        a=i/28*math.tau;c,q=math.cos(a),math.sin(a);p=[(x+.25*s*c,y+.25*s*q,z+.05*s),(x+.25*s*c,y+.25*s*q,z+.46*s)]+[(x+.25*s*c*math.cos(t),y+.25*s*q*math.cos(t),z+.46*s+.30*s*math.sin(t)) for t in(.3,.6,.9,1.2,1.5)]
        for a_,b_ in zip(p,p[1:]):cyl(a_,b_,.0055*s,.0055*s,w,None,5)
    for zz,rr in((.05,.255),(.20,.253),(.46,.257)):torus((x,y,z+zz*s),rr*s,.011*s,bl if zz!=.2 else w,a=40,b=7)
    for i in range(12):a=i/12*math.tau;torus((x+.262*s*math.cos(a),y+.262*s*math.sin(a),z+.33*s),.045*s,.006*s,bl,rot=(math.pi/2,0,a+math.pi/2),a=16,b=5)
    cyl((x,y,z+.75*s),(x,y,z+.92*s),.02*s,.004*s,gold,None,10);sph((x,y,z+.80*s),(.03*s,)*3,gold,None,14);cyl((x-.25*s,y,z+.24*s),(x+.25*s,y,z+.24*s),.008*s,.008*s,mat('perch',0x8a6236,.8),None,6)
    for dx,c in((-.06,0xe8c23a),(.07,0xe0b030)):sph((x+dx*s,y,z+.285*s),(.026*s,.045*s,.034*s),mat('can%x'%c,c,.7),None,14);sph((x+dx*s,y-.03*s,z+.325*s),(.02*s,)*3,mat('can%x'%c,c,.7),None,12)
cage(-2.75,2.95,1.12)
def jarre(x,y,s,m,m2=None):
    vs=[];fs=[];pr=((.10,0),(.17,.06),(.25,.25),(.27,.42),(.22,.62),(.12,.76),(.11,.84),(.15,.90),(.12,.90),(.09,.82));n=36
    for a,b in pr:
        for i in range(n):q=i/n*math.tau;vs.append((x+a*s*math.cos(q),y+a*s*math.sin(q),b*s))
    for k in range(len(pr)-1):
        for i in range(n):fs.append((k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i))
    mesh(vs,fs,m,None,True)
    if m2:
        for z,rr in((.36,.272),(.46,.268)):torus((x,y,z*s),rr*s,.009*s,m2,a=40,b=7)
        for i in range(14):a=i/14*math.tau;mesh([(x+.274*s*math.cos(a+t),y+.274*s*math.sin(a+t),zz*s) for t,zz in((-.10,.41),(0,.375),(.10,.41),(0,.445))],[(0,1,2,3)],m2)
nab=mat('nab',0xf0ead8,.25,coat=.5);jarre(-3.75,3.75,1.0,nab,tl[0]);jarre(-4.35,3.5,.72,ter);jarre(-3.2,4.1,.6,mat('nabv',0x1d7a5a,.25,coat=.5),gold)
pot(3.15,5.6,1.15,.0);pot(-2.5,5.9,.9,.4);pot(2.35,6.2,.8,.45,(0xf4f0e6,0xffffff))
# natte rayee, coussins, table et plateau
nt_=[mat('nat%d'%i,c,.95,bump=.6,bs=60) for i,c in enumerate((0xb3202c,0xe9dcc0,0x1f6b4a,0xe2b04a))];N4=[Q() for _ in nt_]
for i in range(44):N4[(0,1,2,1,0,3,0,1)[i%8]].box((3.55+(-22+i)*.062,3.0,.012+.002*math.sin(i)),(.0615,1.9,.018),0)
for q,m in zip(N4,nt_):q.out(m)
for x,y,c,a in((2.75,3.65,0xb3202c,.2),(4.35,3.7,0x1f5fae,-.15),(3.55,3.9,0xe9dcc0,0)):sph((x,y,.13),(.30,.27,.12),mat('cou%x'%c,c,.95,bump=.5,bs=50),None,28,(0,0,a))
wd=mat('bois',0x6e4a2a,.5,bump=.3,bs=20,var=.3);cyl((3.55,2.95,.27),(3.55,2.95,.31),.36,.36,wd,None,8);[cyl((3.55+.25*math.cos(a),2.95+.25*math.sin(a),0),(3.55+.25*math.cos(a),2.95+.25*math.sin(a),.28),.025,.025,wd,None,8) for a in(.4,1.97,3.54,5.11)]
cyl((3.55,2.95,.315),(3.55,2.95,.325),.30,.31,gold,None,48);torus((3.55,2.95,.335),.31,.012,gold,a=50,b=8);sil=mat('argent',0xd8d8d4,.18,1);sph((3.55,3.02,.42),(.085,.085,.095),sil,None,26);cyl((3.55,3.02,.50),(3.55,3.02,.56),.05,.012,sil);cyl((3.47,2.99,.40),(3.37,2.95,.50),.02,.010,sil,None,10);torus((3.65,3.05,.43),.05,.009,sil,rot=(math.pi/2,0,.3),a=18,b=6)
for x,y in((3.42,2.80),(3.60,2.77),(3.73,2.87)):cyl((x,y,.33),(x,y,.40),.022,.027,mat('the',0xb87a20,.1,emit=0x9a5a10,es=.12),None,16);sph((x,y,.405),(.016,.016,.01),mat('menthe',0x3f8a35,.6),None,8)
# oliviers en pot derriere le parapet, palmier au loin
palm((-14.5,14,-3),10,(.4,0),3,26,3.4);palm((17.5,16,-4),11,(-.6,0),6,26,3.4)
# --- drapeau
c0=_s.index('# --- drapeau tunisien');c1=_s.index('# --- touffes');exec(_s[c0:c1].replace('px,py=-1.95,5.2','px,py=-3.0,7.4').replace('pz+5.0)','pz+5.3)').replace('pz+5.03','pz+5.33').replace('pz+3.62','pz+3.95').replace('1.86*u','1.62*u').replace('1.30*v','1.12*v'))
# --- mouettes
gm=mat('mou',0xf4f4f2,.8)
for x,y,z,s,a in((-1.2,30,7.6,.8,.3),(2.4,42,9.2,.9,-.2),(4.6,55,11.5,1,.1),(-5,60,13.5,1,.5)):
    for k in(-1,1):mesh([(x,y,z),(x+k*.55*s,y+.15,z+.22*s),(x+k*1.25*s,y+.35,z+.05*s+.05*a),(x+k*.5*s,y-.12,z+.12*s)],[(0,1,2,3)],gm)
    sph((x,y,z),(.09*s,.34*s,.08*s),gm,None,12)
# --- ciel et lumiere
t0=_s[_s.index('# --- ciel'):]
if not NIGHT:
    t0=t0.replace("[(0,0xffb060),(.035,0xffa45c),(.11,0xf28f72),(.24,0xb088a0),(.45,0x6a88b8),(.9,0x3a5f9a)]","[(0,0xf6dcb4),(.03,0xf0dcc6),(.09,0xb8d0e4),(.22,0x5f9cd8),(.5,0x2f74c0),(.95,0x1a4f9a)]").replace("[(0,0xfff0c0),(.12,0xffc48a),(.3,0xf4a0a0),(.7,0xd8c0d0)]","[(0,0xfff2dc),(.12,0xfff0e2),(.3,0xffffff),(.7,0xffffff)]").replace("res=addc(addc(addc(res,powr(9000,45),0xfff0c8),powr(180,1.6),0xffc070),powr(9,.65),0xff9048)","res=addc(res,powr(3,.18),0xffd8a8)").replace("(math.radians(14),-.42)","(math.radians(33),-2.42)").replace("sun(9 if not NIGHT","sun(7.6 if not NIGHT").replace("(1,.62,.32) if not NIGHT","(1,.84,.62) if not NIGHT").replace("420 if not NIGHT","130 if not NIGHT").replace("200 if not NIGHT","60 if not NIGHT")
sc.view_settings.exposure=.06 if not NIGHT else 1.35
t0=t0.replace('sc.camera=co','sc.camera=co;c_.clip_end=12000').replace("default_value=1.0 if not NIGHT","default_value=1.05 if not NIGHT")
exec(t0)
