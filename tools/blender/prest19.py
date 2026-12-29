# v4.12 — caisses, conteneurs, rochers, parasols, transats, barques, decor mural. python3 prest19.py noms|all spp
import sys,random,math
A_=sys.argv[1]
_t=open('sol17.py').read();_t=_t[:_t.index("N='posi0")].replace("A_=sys.argv[1]\n","");S17_=_t;exec(_t)
ON=None if A_=='all' else A_.split(',')
sun.angle=.05
def R_(n,w,h,px,t=0,cz=0):rend('q_'+n,w,h,px,t,cz)
wd=[M('wd%d'%i,c,.8,bump=.9,bs=16,var=.5,vs=5,c2=d) for i,(c,d) in enumerate(((0xa8804e,0x6e4e2c),(0x96703f,0x5e4226),(0xb48c5a,0x7c5a34)))];fe=M('fe',0x6e7274,.5,.8,bump=.4,bs=30,var=.4,vs=8);mv=[M('mv%d'%i,c,.6,bump=.3,bs=30,var=.35,vs=4,c2=d) for i,(c,d) in enumerate(((0x59623c,0x3c4428),(0x4d5636,0x343c24),(0x6a6844,0x4a4a2e)))];ja=M('jau',0xc8a030,.7);cl_=M('clo',0x2a2826,.5,.8);co_l=M('cor',0xb89a68,.95,bump=1,bs=70)
def planche(p,s,m,r=(0,0,0)):box(p,s,m,None,r,bv=.012)
def caisse(k):# caisse de transport en planches
    W=1.0;m=wd[k%3];rr_=random.Random(k*7)
    box((0,0,.45),(W-.10,W-.10,.86),wd[(k+1)%3],bv=0)
    n=7
    for i in range(n):planche((-W/2+.05+(i+.5)*(W-.1)/n,0,.905+rr_.uniform(-.004,.006)),((W-.1)/n-.012,W-.12,.035),wd[(i*2+k)%3],(rr_.uniform(-.01,.01),0,rr_.uniform(-.008,.008)))
    for s in(-1,1):planche((s*(W/2-.05),0,.94),(.11,W,.05),m);planche((0,s*(W/2-.05),.945),(W-.2,.11,.05),wd[(k+2)%3])
    if k!=1:planche((0,0,.935),(1.02,.10,.04),wd[(k+1)%3],(0,0,.785 if k==0 else -.785))
    for a in(-1,1):
        for b in(-1,1):
            [cyl((a*(W/2-.05)+u,b*(W/2-.05)+v,.965),(a*(W/2-.05)+u,b*(W/2-.05)+v,.975),.011,.011,cl_,n=8) for u,v in((-.025,-.025),(.025,.025),(-.025,.025),(.025,-.025))]
            box((a*(W/2-.03),b*(W/2-.03),.62),(.10,.10,.66),fe,bv=.01)
    if k==1:[cyl((x,-W/2-.01,.968),(x,W/2+.01,.968),.018,.018,co_l,n=8) for x in(-.22,.22)]
    R_('cr0_%d'%k,1.28,1.28,150)
def caissem(k):
    W=1.0;m=mv[k%3];box((0,0,.42),(W,W*.96,.80),m,bv=.03);box((0,0,.86),(W*1.02,W*.98,.09),mv[(k+1)%3],bv=.02)
    for x in(-.32,.32):box((x,0,.912),(.09,W*.97,.02),m,bv=.006)
    for s in(-1,1):box((s*.32,-W/2-.0,.80),(.12,.05,.16),fe,bv=.01);cyl((s*(W/2+.04),-.14,.7),(s*(W/2+.04),.14,.7),.018,.018,co_l,n=8);[box((s*(W/2-.05),b*(W/2-.06),.88),(.14,.14,.10),fe,bv=.015) for b in(-1,1)]
    for i in range(5):cyl((-.14+i*.07,-.08,.908),(-.14+i*.07,.05,.908),.018,.018,ja,n=10);cyl((-.14+i*.07,.05,.908),(-.14+i*.07,.10,.908),.018,.004,ja,n=10)
    box((0,-.18,.908),(.42,.03,.006),ja,bv=0)
    if k==1:box((.0,.25,.93),(.5,.28,.05),M('ba',0x8a8258,.95,bump=.8,bs=20),None,(0,0,.1),.02)
    R_('cr1_%d'%k,1.28,1.28,150)
def conte(k):
    c,d=((0xa8502c,0x6e3018),(0x2f5a8a,0x1d3c60),(0x3c6e4c,0x264a32),(0xb8902e,0x7c5c18),(0x7c2c3a,0x501a24))[k];m=M('ct%d'%k,c,.55,.25,bump=.25,bs=14,var=.45,vs=1.6,c2=d);rs=M('rs',0x6e3c20,.95,bump=1,bs=30,var=.6,vs=8);L,W=6.0,2.4
    V=[];F=[];n=240
    for i in range(n+1):x=-L/2+.1+(L-.2)*i/n;z=2.55+.022*max(-1,min(1,2.2*math.sin(i/n*44*math.tau/2)));V+=[(x,-W/2+.08,z),(x,W/2-.08,z)]
    mesh(V,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)],m,None,True);box((0,0,1.25),(L-.05,W-.05,2.5),m,bv=.02)
    for s in(-1,1):box((0,s*(W/2-.05),2.55),(L,.11,.12),m,bv=.015);box((s*(L/2-.06),0,2.55),(.12,W,.12),m,bv=.015);[box((s*(L/2-.09),b*(W/2-.08),2.57),(.19,.17,.15),fe,bv=.02) for b in(-1,1)]
    for i in range(6):x,y=U(-2.6,2.6),U(-.9,.9);cail(x,y,.01,rs)
    R_('ct%d'%k,6.3,2.56,82)
_c=__import__('inspect')
src_=S17_[S17_.index('def cail'):S17_.index('def coqui')].replace('def cail','def cailx').replace('n=22;k=12','n=72;k=40').replace('+.10*noise.noise(p*4','+.10*noise.noise(p*3+Ve((1,sd,2)))+.045*noise.noise(p*8+Ve((sd,1,0)))+.05*noise.noise(p*4');exec(src_)
def roc(k,v):
    m=M('rk%d'%k,(0xb09c78,0x9a9488,0x8c7a62)[k],.95,bump=1.6,bs=7,var=.6,vs=2.4,c2=(0x776448,0x5c5850,0x54463a)[k]);R.seed(k*11+v*5+3);cailx(0,0,.44,m);[cailx(math.cos(a)*U(.36,.46),math.sin(a)*U(.36,.46),U(.07,.17),m) for a in [U(0,6.28) for _ in range(4)]];[cail(R.gauss(0,.34),R.gauss(0,.34),U(.015,.04),m) for _ in range(10)];R_('rk%d_%d'%(k,v),1.28,1.28,150)
def paras(k):
    A,B=(((0xb8402e),(0xf0e8d6)),((0x2f66a0),(0xf0ebde)),((0xd0a040),(0xf2ecdc)),((0x3c7c5c),(0xf0ebde)),((0xb0506e),(0xf2e8dc)),((0x2c4460),(0xc87a38)))[k];ma=M('pa%d'%k,A,.92,bump=.4,bs=60,var=.3,vs=3);mb=M('pb%d'%k,B,.92,bump=.4,bs=60,var=.18,vs=3);N=8;K=14;Q=12
    for s in range(N):
        a0,a1=s/N*math.tau,(s+1)/N*math.tau;V=[];F=[]
        for i in range(K+1):
            r=i/K
            for j in range(Q+1):
                t=j/Q;a=a0+(a1-a0)*t;sg=math.sin(t*math.pi);rr2=r*(1.0-.075*sg*r);z=2.3-.50*r**1.35-.075*sg*r**1.5+.010*math.sin(i*1.9+j*1.3+s)*r;V.append((math.cos(a)*rr2,math.sin(a)*rr2,z))
        for i in range(K):
            for j in range(Q):q=i*(Q+1)+j;F.append((q,q+1,q+Q+2,q+Q+1))
        n0=len(V)
        for j in range(Q+1):t=j/Q;a=a0+(a1-a0)*t;sg=math.sin(t*math.pi);r2=1.0-.075*sg+.012;V.append((math.cos(a)*r2,math.sin(a)*r2,1.70-.075*sg-.05*math.sin(t*math.pi*3)**2))
        for j in range(Q):F.append((K*(Q+1)+j,K*(Q+1)+j+1,n0+j+1,n0+j))
        mesh(V,F,ma if s%2==0 else mb,None,True);cyl((0,0,2.31),(math.cos(a0)*.99,math.sin(a0)*.99,1.815),.008,.006,wd[0],n=6)
    V=[];F=[]
    for i in range(3):
        for j in range(33):a=j/32*math.tau;r=(.02,.13,.20)[i];V.append((math.cos(a)*r,math.sin(a)*r,(2.40,2.355,2.30)[i]))
    for i in range(2):
        for j in range(32):q=i*33+j;F.append((q,q+1,q+34,q+33))
    mesh(V,F,mb,None,True);sph((0,0,2.42),(.032,.032,.05),wd[0],None,14);R_('pr%d'%k,2.16,2.16,110)
def trans(k):
    a,b=((0x2f66a0,0xf0ebde),(0xb8402e,0xf0ebde),(0x3c7c5c,0xf0ebde))[k];ma=M('ta%d'%k,a,.95,bump=.6,bs=60);mb=M('tb%d'%k,b,.95,bump=.6,bs=60);z=lambda x:.30+(.46*((x-.25)/.65) if x>.25 else 0)
    for s in(-1,1):cyl((-.95,s*.30,.28),(.25,s*.30,.28),.026,.026,wd[2],n=10);cyl((.25,s*.30,.28),(.92,s*.30,.76),.026,.026,wd[2],n=10);[cyl((x,s*.30,0),(x,s*.30,.28),.022,.022,wd[1],n=8) for x in(-.85,.1)]
    n=34
    for i in range(n):x0,x1=-.92+i*1.82/n,-.92+(i+1)*1.82/n;mesh([(x0,-.29,z(x0)),(x1,-.29,z(x1)),(x1,.29,z(x1)),(x0,.29,z(x0)),((x0+x1)/2,0,z((x0+x1)/2)-.035)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],ma if i%5<2 else mb)
    box((.78,0,z(.78)+.06),(.22,.44,.09),mb,None,(0,-.6,0),.04);box((-.35,.05,.33),(.5,.34,.03),(ma,mb)[k%2],None,(0,0,.2),.012);R_('tr%d'%k,2.16,1.08,100)
def coque(L,W,H,m,m2,pont,ze=.0):# coque pincee aux deux bouts, bordes, plat-bord
    N=48;K=8;w=lambda t:W/2*max(0,1-abs(2*t-1)**2.6*(1 if t<.5 else 1))**.62
    def P(t,u):x=-L/2+L*t;sh=.16*abs(2*t-1)**2.2*H;return x,w(t)*(.55+.45*u**.6),u*H+sh
    for s in(-1,1):
        V=[(P(i/N,j/K)[0],s*P(i/N,j/K)[1],P(i/N,j/K)[2]) for j in range(K+1) for i in range(N+1)];F=[[],[]]
        for j in range(K):
            for i in range(N):q=j*(N+1)+i;F[1 if j>=K-2 else 0].append((q,q+1,q+N+2,q+N+1))
        for f,mm in zip(F,(m,m2)):mesh(V,f,mm,None,True)
        T=[P(i/N,1) for i in range(N+1)];[cyl((a[0],s*a[1],a[2]),(b[0],s*b[1],b[2]),.065,.065,m,n=8) for a,b in zip(T,T[1:])]
        for q in(.62,.80):T=[P(i/N,q) for i in range(3,N-2)];[cyl((a[0],s*(a[1]-.03),a[2]),(b[0],s*(b[1]-.03),b[2]),.016,.016,pont,n=5) for a,b in zip(T,T[1:])]
    V=[];F=[]
    for i in range(N+1):x,y,z=P(i/N,.42);V+=[(x,-y+.02,.30*H+ze),(x,y-.02,.30*H+ze)]
    for i in range(N):F.append((2*i,2*i+2,2*i+3,2*i+1))
    mesh(V,F,pont);return P
def barq(k):
    c=((0x2f6cab,0xf2eee2),(0xf0ece0,0x2f6cab),(0x3c8068,0xf2eee2),(0xb8402e,0xf2eee2))[k];m,m2=[M('bq%d%d'%(k,i),q,.45,bump=.3,bs=12,var=.3,vs=2.5,coat=.3) for i,q in enumerate(c)];P=coque(6.2,2.0,.75,m,m2,wd[2])
    for i in range(26):t=.12+i*.03;x=-3.1+6.2*t;y=P(t,.42)[1];box((x,0,.25),(.012,2*y-.08,.012),wd[1],bv=0)
    for t in(.26,.46,.68):x=-3.1+6.2*t;box((x,0,.60),(.28,2*P(t,.8)[1]-.03,.05),wd[0],bv=.012)
    [cyl((-3.1+6.2*t,-P(t,.5)[1]+.05,.28),(-3.1+6.2*t,P(t,.5)[1]-.05,.28),.03,.03,wd[1],n=8) for t in(.18,.36,.56,.78)]
    # filet, flotteurs, rames, corde
    R.seed(k);[torus((-1.2+R.gauss(0,.22),R.gauss(0,.22),.32+U(0,.12)),U(.12,.3),.012,fi if k%2 else M('nf',0xb0703a,.9),rot=(U(-.3,.3),U(-.3,.3),0),a=20,b=5) for _ in range(34)];[cyl((-1.2+U(-.5,.5),U(-.45,.45),.42),(-1.2+U(-.5,.5),U(-.45,.45),.48),.05,.05,(jn,lg_)[i%2],n=12) for i in range(9)]
    for s in(-1,1):cyl((-1.3,s*.42,.68),(1.7,s*.55,.70),.028,.028,wd[2],n=8);box((1.95,s*.56,.70),(.55,.15,.02),wd[2],bv=.01)
    [torus((2.15,0,.34+i*.04),.17-.015*i,.024,co_l,a=24,b=7) for i in range(4)];sph((2.86,0,.92),(.05,.05,.07),wd[1],None,12);box((1.1,-.3,.40),(.42,.34,.26),(M('cag',0x4a7ab0,.7),wd[1])[k%2],None,(0,0,.2),.02)
    R_('bo%d'%k,7.0,2.47,60)
def chal(k):
    m=M('ch%d'%k,(0xf0ece0,0x2f6cab)[k],.4,bump=.2,bs=10,var=.25,vs=2,coat=.4);m2=M('cj%d'%k,(0x2f6cab,0xd8a83a)[k],.4,var=.25,vs=2,coat=.4);P=coque(9.6,3.1,1.3,m,m2,wd[2],.55);z=.95
    for i in range(44):t=.07+i*.02;box((-4.8+9.6*t,0,z),(.012,2*P(t,.6)[1]-.1,.012),wd[1],bv=0)
    cw=M('cw',0xf4f1e8,.4,var=.15,vs=2,coat=.3);box((-1.9,0,1.75),(2.3,1.7,1.6),cw,bv=.10);box((-1.9,0,2.58),(2.6,2.0,.08),m2,bv=.05);box((-1.9,0,2.64),(1.5,1.1,.05),cw,bv=.03);gz=M('gz',0x20323c,.05,.2,coat=1)
    box((-.72,0,2.05),(.04,1.5,.45),gz,None,(0,.25,0),.01);cyl((-2.2,.55,2.6),(-2.2,.55,2.75),.16,.13,et,n=20);cyl((-2.5,-.4,2.6),(-2.5,-.4,4.2),.03,.015,fe,n=8);torus((-1.4,-.5,2.68),.20,.055,et,a=26,b=9)
    cyl((1.0,0,z),(1.0,0,3.4),.07,.05,wd[0],n=12);cyl((1.0,0,3.2),(3.2,0,2.0),.035,.03,wd[0],n=8);cyl((1.0,0,3.4),(4.5,0,1.7),.01,.01,cl_,n=5)
    R.seed(k+9);[torus((2.4+R.gauss(0,.35),R.gauss(0,.35),1.05+U(0,.2)),U(.15,.42),.016,(fi,M('nf',0xb0703a,.9))[k],rot=(U(-.3,.3),U(-.3,.3),0),a=22,b=5) for _ in range(46)];[cyl((2.4+U(-.8,.8),U(-.7,.7),1.2),(2.4+U(-.8,.8),U(-.7,.7),1.28),.07,.07,(jn,et)[i%2],n=12) for i in range(12)]
    for i in range(5):x,y=.1+.45*(i%2),-.7+i*.33;box((x,y,1.1),(.42,.3,.24),M('cg%d'%(i%3),(0x3f74a8,0xd8d4c4,0xb04a30)[i%3],.6),None,(0,0,U(-.2,.2)),.015)
    cyl((-3.7,0,1.0),(-3.7,0,1.5),.22,.22,fe,n=18);[cyl((-3.7,s*.24,1.3),(-3.7,s*.5,1.3),.16,.16,fe,n=16) for s in(-1,1)]
    for s in(-1,1):[torus((-3+i*1.5,s*P((1.8+i*1.5)/9.6,1)[1]+s*.08,1.0),.20,.075,nr_,rot=(math.pi/2,0,0),a=20,b=8) for i in range(5)]
    R_('bo%d'%(4+k),10.6,3.85,42)
def yac(k):
    m=M('yc',0xf6f5f0,.2,var=.06,vs=2,coat=.8);bl=M('yb%d'%k,(0x24507c,0x7a2430)[k],.25,coat=.8);gz=M('gz',0x20323c,.05,.2,coat=1);tk=M('tk',0xb0824e,.6,bump=.3,bs=20,var=.3,vs=5);cu=M('cu',0xe8e2d2,.85,bump=.4,bs=30)
    N=60;L,W=11.5,3.4
    def w(t):return W/2*(1 if t<.45 else max(0,1-((t-.45)/.55)**2.3)**.75)
    for z0,z1,mm,sh in((0,.95,bl,.93),(.95,1.45,m,1)):
        for s in(-1,1):mesh([(-L/2+L*i/N,s*w(i/N)*q,z) for i in range(N+1) for z,q in((z0,sh),(z1,1))],[(2*i,2*i+2,2*i+3,2*i+1) for i in range(N)],mm,None,True)
    mesh([(-L/2+L*i/N,s*w(i/N),1.45) for i in range(N+1) for s in(-1,1)],[(2*i,2*i+2,2*i+3,2*i+1) for i in range(N)],m);mesh([(-L/2+.3+3.2*i/10,s*(W/2-.3),1.47) for i in range(11) for s in(-1,1)],[(2*i,2*i+2,2*i+3,2*i+1) for i in range(10)],tk)
    for i in range(18):box((-L/2+.4+i*.175,0,1.476),(.010,W-.62,.008),cl_,bv=0)
    for i in range(N):
        for s in(-1,1):
            a,b=i/N,(i+1)/N
            if a>.40:cyl((-L/2+L*a,s*(w(a)-.10),2.0),(-L/2+L*b,s*max(0,w(b)-.10),2.0),.018,.018,fe,n=6)
            if a>.40 and i%5==0:cyl((-L/2+L*a,s*(w(a)-.10),1.45),(-L/2+L*a,s*(w(a)-.10),2.0),.014,.014,fe,n=6)
    box((-.6,0,1.95),(5.0,2.5,1.0),m,bv=.35,seg=6);box((1.75,0,2.02),(.9,2.05,.5),gz,None,(0,.9,0),.12);box((-1.0,0,2.60),(3.1,2.2,.35),m,bv=.15,seg=5);box((.45,0,2.70),(.5,1.8,.4),gz,None,(0,.8,0),.08);[box((-1.7+i*.0,s*.55,2.86),(.6,.7,.16),cu,bv=.06) for i in range(1) for s in(-1,1)];box((-2.45,0,2.90),(.25,1.8,.30),cu,bv=.06);torus((-.25,.45,2.98),.15,.02,cl_,rot=(0,.8,0),a=24,b=7)
    box((3.3,0,1.56),(1.5,1.5,.14),cu,bv=.06);[box((2.7+i*.6,0,1.64),(.02,1.4,.01),bl,bv=0) for i in range(3)];box((-4.9,0,1.62),(.6,2.4,.3),cu,bv=.08);cyl((-1.9,0,2.8),(-1.9,0,3.7),.05,.03,m,n=10);box((-1.9,0,3.6),(.12,1.0,.1),m,bv=.03)
    R_('bo%d'%(6+k),12.2,3.8,40)
bf=M('bf',0x1f5fa8,.45,bump=.3,bs=20,var=.3,vs=5,c2=0x174880);bb=M('bb',0x7a4e2a,.5,bump=.5,bs=9,var=.5,vs=3,c2=0x4a2c14);mu=M('mu',0xefe9dc,.9,bump=.4,bs=10,var=.12,vs=1.5)
def mur(n):# decor mural vu de face ; largeur 2.4, hauteur 1.2
    F=math.pi/2;Z=.6
    if n=='fen':
        box((0,.10,Z),(1.5,.02,1.0),M('ci',0xd8ecf8,.3,emit=0xcfe6f8,es=1.6),bv=0);[box((s*.52,0,Z),(.07,.12,1.08),bf,bv=.012) for s in(-1,1)];[box((0,0,Z+s*.50),(1.12,.12,.07),bf,bv=.012) for s in(-1,1)];box((0,.02,Z),(.05,.08,1.0),bf,bv=.01);box((0,.02,Z+.05),(1.0,.08,.045),bf,bv=.01)
        for s in(-1,1):box((s*.86,-.05,Z),(.56,.05,1.04),bf,bv=.012);[box((s*.86,-.085,Z-.42+i*.094),(.44,.02,.062),bf,None,(.5,0,0),0) for i in range(10)]
        box((0,-.06,Z-.565),(1.3,.18,.05),mu,bv=.01)
    elif n=='pla':
        for i,(x,z,r) in enumerate(((-.78,.62,.27),(-.22,.74,.22),(.28,.52,.25),(.80,.70,.24))):
            c=[M('fa%d'%q,h,.2,coat=.7) for q,h in enumerate((0x1f5f96,0xc8963a,0x2f7a56,0xa83a2a))];cyl((x,0,z),(x,-.03,z),r,r*.96,M('cb',0xf6f2e8,.15,coat=.8),n=40);torus((x,-.035,z),r*.86,.018,c[i%4],rot=(F,0,0),a=36,b=6);torus((x,-.035,z),r*.55,.012,c[(i+1)%4],rot=(F,0,0),a=30,b=6);[sph((x+math.cos(a)*r*.70,-.036,z+math.sin(a)*r*.70),(.022,.006,.022),c[(i+2)%4],None,8) for a in [q*math.tau/10 for q in range(10)]];[sph((x+math.cos(a)*r*.26,-.036,z+math.sin(a)*r*.26),(.055,.006,.028),c[i%4],None,10,(0,-a,0)) for a in [q*math.tau/6 for q in range(6)]]
    elif n=='cad':
        box((0,0,Z),(1.5,.06,.95),bb,bv=.03);box((0,-.035,Z),(1.28,.01,.74),M('pp',0xf0e6cc,.9),bv=0);box((0,-.042,Z-.16),(1.18,.004,.32),M('me',0x3f8ab8,.6,var=.3,vs=4),bv=0);box((0,-.042,Z+.17),(1.18,.004,.32),M('cl2',0xbfdcec,.8),bv=0)
        for i in range(9):h=U(.10,.28);box((-.5+i*.125,-.047,Z-.02+h/2),(.115,.004,h),M('ms%d'%(i%3),(0xf8f4ea,0xe8dcc0,0xf4eee0)[i%3],.8),bv=0);box((-.5+i*.125,-.051,Z+.02),(.03,.003,.06),bf,bv=0)
    elif n=='tap':
        cs=[M('tl%d'%q,h,.95,bump=.8,bs=60) for q,h in enumerate((0x9c2e24,0xeee2c8,0x24446e,0xc8923a,0x2c5c44))];box((0,0,Z),(1.9,.04,.92),cs[0],bv=.01);cyl((-1.05,-.02,Z+.50),(1.05,-.02,Z+.50),.022,.022,bb,n=10)
        for i in range(7):[box((-.78+i*.26,-.025,Z+q*.0),(s_,.012,s_),cs[c_],None,(0,.785,0),0) for s_,c_,q in((.24,1,0),(.17,2,0),(.09,3,0))]
        for s in(-1,1):box((0,-.024,Z+s*.36),(1.86,.01,.10),cs[2],bv=0);[box((-.86+i*.123,-.031,Z+s*.36),(.055,.01,.055),cs[1],None,(0,.785,0),0) for i in range(15)]
    elif n=='eta':
        for z in(.28,.78):box((0,-.10,z),(1.8,.24,.04),bb,bv=.008);[box((s*.7,-.08,z-.07),(.04,.18,.12),bb,bv=.01) for s in(-1,1)]
        R.seed(5)
        for z in(.30,.80):
            x=-.80
            while x<.74:
                k=R.randrange(4);m=M('po%d'%k,(0x1f5f96,0xb8653a,0x2f7a56,0xe8dcc0)[k],.3,coat=.5)
                if k<2:cyl((x,-.10,z),(x,-.10,z+.12),.05,.075,m,n=18);cyl((x,-.10,z+.12),(x,-.10,z+.24),.075,.035,m,n=18);x+=.19
                elif k==2:sph((x,-.10,z+.08),(.08,.08,.08),m,None,18);cyl((x,-.1,z+.14),(x,-.1,z+.2),.03,.035,m,n=14);x+=.20
                else:[box((x+i*.045,-.1,z+.10),(.038,.15,.20+.02*(i%2)),M('lv%d'%(i%3),(0x7a2a24,0x24446e,0xc8a860)[i%3],.8),bv=.004) for i in range(4)];x+=.24
    elif n=='mir':
        cyl((0,0,Z),(0,-.03,Z),.44,.44,lt17 if 'lt17' in globals() else M('or',0xc89a3a,.3,1),n=50);cyl((0,-.031,Z),(0,-.036,Z),.33,.33,M('mr',0xe4eef2,.05,.9),n=50);[box((math.cos(a)*.39,-.03,Z+math.sin(a)*.39),(.07,.03,.05),M('or2',0xb07e28,.35,1),None,(0,-a,0),.01) for a in [q*math.tau/18 for q in range(18)]]
        for s in(-1,1):cyl((s*.82,-.12,Z-.10),(s*.82,-.12,Z+.12),.06,.10,M('lu',0xffe2a0,.4,emit=0xffc870,es=2.2),n=8);cyl((s*.82,-.12,Z+.12),(s*.82,-.12,Z+.26),.11,.01,cl_,n=8);cyl((s*.82,-.12,Z-.16),(s*.82,-.12,Z-.10),.03,.07,cl_,n=8);cyl((s*.82,0,Z+.2),(s*.82,-.12,Z+.2),.012,.012,cl_,n=6)
    R_('mu_'+n,2.4,1.24,120,F,Z)
J=[('cr0_%d'%i,lambda i=i:caisse(i)) for i in range(3)]+[('cr1_%d'%i,lambda i=i:caissem(i)) for i in range(3)]+[('ct%d'%i,lambda i=i:conte(i)) for i in range(5)]+[('rk%d_%d'%(k,v),lambda k=k,v=v:roc(k,v)) for k in range(3) for v in range(4)]+[('pr%d'%i,lambda i=i:paras(i)) for i in range(6)]+[('tr%d'%i,lambda i=i:trans(i)) for i in range(3)]+[('bo%d'%i,lambda i=i:barq(i)) for i in range(4)]+[('bo%d'%(4+i),lambda i=i:chal(i)) for i in range(2)]+[('bo%d'%(6+i),lambda i=i:yac(i)) for i in range(2)]+[('mu_'+n,lambda n=n:mur(n)) for n in 'fen pla cad tap eta mir'.split()]
for n,f in J:
    if ON is None or n in ON or any(n.startswith(q) for q in ON if q.endswith('*') and n.startswith(q[:-1])):R.seed(sum(map(ord,n)));f()
print('OKQ')
