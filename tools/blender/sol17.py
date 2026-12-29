# v4.10 — petits elements de sol en 3D (plage, maquis, olivette, ville). python3 sol17.py noms|all spp
import sys,random,math
A_=sys.argv[1]
_t=open('prest17.py').read();exec(_t[:_t.index("def md(k):")])
ON=None if A_=='all' else A_.split(',')
R=random.Random(4);U=R.uniform
def M(n,c,r=.7,me=0,**k):return mat('s17'+n,c,r,me,**k)
gA=[M('ga%d'%i,c,.6,var=.3,vs=8) for i,c in enumerate((0x5f8a34,0x7a9c44,0x486f28,0x93a85a))];gD=[M('gd%d'%i,c,.8,var=.3,vs=8) for i,c in enumerate((0xc9b06c,0xb09650,0xd8c48a,0x8f8a4a))]
po=[M('po%d'%i,c,.7) for i,c in enumerate((0x4a3826,0x6a5234,0x35281c,0x856a44))];bo=M('bo',0xc2b8a6,.85,bump=1.2,bs=26,var=.5,vs=9,c2=0x857a68);ro=[M('ro%d'%i,c,.9,bump=1.2,bs=9,var=.45,vs=3,c2=d) for i,(c,d) in enumerate(((0xb4a894,0x7a705e),(0x9a948a,0x625e56),(0xc8b48e,0x92805a)))]
ag=[M('ag%d'%i,c,.45,var=.3,vs=5) for i,c in enumerate((0x7fa08a,0x6a8f7a,0x94b09a))];coq_=[M('co%d'%i,c,.35,bump=.5,bs=20,var=.3,vs=20,coat=.4) for i,c in enumerate((0xf2e2cc,0xe8b8a0,0xd89a7a,0xf6f2ea))];rg=M('rg',0xd02818,.55,var=.2,vs=10);nr_=M('nr',0x1a1412,.6);jn=M('jn',0xf0c030,.5);bl_=M('bl',0xf6f4ee,.5);fg=[M('fg%d'%i,c,.5,bump=.3,bs=40,var=.25,vs=6) for i,c in enumerate((0x6f9a48,0x5f8a3e,0x82a858))];fr=[M('fr%d'%i,c,.45) for i,c in enumerate((0xc83a3a,0xe07a2a,0xb02a50))];ol=[M('ol%d'%i,c,.25,coat=.6) for i,c in enumerate((0x3a2a3a,0x6a7a2a,0x4a3048))];ft=M('ft',0x4c4a48,.45,.85,bump=.5,bs=40,var=.3,vs=8);fi=M('fi',0x2f7a68,.8);lg_=M('lg',0xb07a44,.85,bump=.6,bs=30);tc_=M('tc',0xb8653a,.8,bump=.5,bs=20,var=.3,vs=5);et=M('et',0xd8642a,.7,bump=1.5,bs=60)
def lame(x,y,a,L,w,h,m,cb=.5,k=6,z0=0,ov=0):# lame courbee : part du sol, monte et retombe
    V=[];c,s=math.cos(a),math.sin(a)
    for i in range(k+1):
        t=i/k;d=L*t;z=z0+h*math.sin(min(1,t*(1+cb))*math.pi/(1+cb))*1.0+.004;q=w*math.sin(math.pi*min(.97,.04+t*.96)**.8)*.5+.002 if ov else w*(1-t**1.6)*.5+.002
        for e in(-1,0,1):V.append((x+c*d-s*q*e,y+s*d+c*q*e,z+(abs(e)-.5)*w*.35))
    F=[]
    for i in range(k):
        for e in(0,1):F.append((i*3+e,i*3+e+1,i*3+e+4,i*3+e+3))
    mesh(V,F,m,None,True)
def touffe(n,L,w,h,ms,r=.06):[lame(U(-r,r),U(-r,r),U(0,6.283),L*U(.55,1.1),w*U(.7,1.2),h*U(.6,1.1),R.choice(ms),U(.3,.9)) for _ in range(n)]
def cail(x,y,r,m):
    from mathutils import noise,Vector as Ve
    V=[];F=[];n=22;k=12;sd=U(0,50);ax=(U(.8,1.25),U(.7,1.1),U(.55,.8));an=U(0,6)
    for j in range(k+1):
        for i in range(n):
            th=j/k*math.pi;ph=i/n*math.tau;p=Ve((math.sin(th)*math.cos(ph),math.sin(th)*math.sin(ph),math.cos(th)));q=1+.42*(noise.noise(p*1.4+Ve((sd,0,0))))+.10*noise.noise(p*4+Ve((sd,3,0)));p=p*r*q;X,Y=p.x*ax[0],p.y*ax[1];V.append((x+X*math.cos(an)-Y*math.sin(an),y+X*math.sin(an)+Y*math.cos(an),p.z*ax[2]+r*.25))
    for j in range(k):
        for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    mesh(V,F,m,None,True)
def coqui(x,y,r,a,m):# coquille saint-jacques a cotes
    V=[(x,y,.012)];F=[];n=40
    for k in(.35,.7,1):
        for i in range(n+1):b=a-1.25+2.5*i/n;rr=r*k*(1+.05*math.cos(i*math.pi*2/4*1.0) *k);V.append((x+math.cos(b)*rr,y+math.sin(b)*rr,.012+r*(.34*math.sin(k*1.9))+.018*math.cos(i*math.pi/2)*k*r*4))
    for i in range(n):F.append((0,1+i,2+i))
    for k in range(2):
        for i in range(n):p=1+k*(n+1)+i;F.append((p,p+1,p+n+2,p+n+1))
    mesh(V,F,m,None,True)
def spi(x,y,r,a,m):# coquillage spirale
    for i in range(16):t=i/15;b=a;q=r*(1-t)*.55+.004;sph((x+math.cos(b)*r*1.5*t+math.sin(i*2.2)*q*.25,y+math.sin(b)*r*1.5*t+math.cos(i*2.2)*q*.25,q),(q,q,q),m,None,16)
def fleur(x,y,z,r,m,c,n=5):[sph((x+math.cos(k*math.tau/n)*r*.6,y+math.sin(k*math.tau/n)*r*.6,z),(r*.5,r*.5,r*.18),m,None,12,(0,.3,k*math.tau/n)) for k in range(n)];sph((x,y,z+r*.1),(r*.24,r*.24,r*.2),c,None,10)
def feu(x,y,L,W,a,m,z=.02):lame(x,y,a,L,W,U(.01,.05),m,.2,6,z,1)
def fo(P,m,r=.03):[cyl(p,q,r*(1-i/len(P)*.7),r*(1-(i+1)/len(P)*.7),m,n=10) for i,(p,q) in enumerate(zip(P,P[1:]))]
def D(n):
    if n in('posi0','posi1'):
        W=1.6 if n=='posi0' else 1.0
        for i in range(620 if n=='posi0' else 380):
            t=max(-.85,min(.85,R.gauss(0,.40)))*W*.8;y=R.gauss(0,.16)+.12*math.sin(t*3);lame(t,y,U(0,6.28),U(.14,.34),.018,U(.02,.07),R.choice(po),.4,4,max(0,.10-abs(y)*.4)*U(.2,1))
        for i in range(5):sph((U(-.6,.6)*W*.7,U(-.2,.2),.09),(.05,.05,.045),po[3],None,14)
        return 3.2 if n=='posi0' else 2.2,1.4
    if n in('coq0','coq1'):
        for i in range(7):coqui(U(-.6,.6),U(-.3,.3),U(.05,.13),U(0,6),R.choice(coq_))
        for i in range(6):spi(U(-.6,.6),U(-.3,.3),U(.04,.075),U(0,6),R.choice(coq_))
        for i in range(26):cail(U(-.7,.7),U(-.4,.4),U(.012,.035),R.choice(ro))
        return 1.7,1.1
    if n=='bois':
        fo([(-1,-.1,.08),(-.5,.02,.1),(0,.0,.12),(.5,.1,.11),(1.0,.05,.08)],bo,.10);fo([(.1,.02,.12),(.3,.3,.14),(.42,.55,.1)],bo,.05);fo([(-.4,0,.1),(-.55,-.3,.1),(-.75,-.42,.07)],bo,.045);return 2.4,1.5
    if n=='etoi':
        for k in range(5):
            b=k*math.tau/5+.3
            for i in range(9):t=i/8;q=.075*(1-t*.75);sph((math.cos(b+.15*t)*.3*t,math.sin(b+.15*t)*.3*t,q*.5),(q,q,q*.6),et,None,14)
        [cail(U(-.4,.4),U(-.35,.35),U(.012,.03),R.choice(ro)) for _ in range(9)];return .95,.9
    if n=='fil':
        for i in range(-9,10):
            for s in(1,-1):
                P=[(t/8*.9,(i/9*.55+s*t/8*.35)*.9+.05*math.sin(t*1.3+i),.02+.05*math.sin(t*.9+i*.7)**2) for t in range(-8,9)];P=[p for p in P if (p[0]/.85)**2+(p[1]/.5)**2<1];[cyl(a,b,.006,.006,fi,n=5) for a,b in zip(P,P[1:])]
        P=[(math.cos(b/40*math.tau)*.85+.04*math.sin(b),math.sin(b/40*math.tau)*.5,.05) for b in range(41)];[cyl(a,b,.014,.014,lg_,n=6) for a,b in zip(P,P[1:])];[cyl((p[0],p[1],.03),(p[0],p[1],.10),.055,.055,lg_ if i%2 else jn,n=16) for i,p in enumerate(P[::4])];return 2.0,1.4
    if n in('alfa0','alfa1'):touffe(150,.52,.02,.40,gA[1:]+gD[:2] if n=='alfa0' else gD);return 1.4,1.4
    if n=='agave':
        for j,(q,L,h) in enumerate(((11,.62,.10),(10,.52,.26),(8,.40,.40),(6,.26,.46))):
            for i in range(q):b=i/q*math.tau+j*.35;lame(math.cos(b)*.03,math.sin(b)*.03,b,L*U(.92,1.08),.17-.015*j,h,ag[(i+j)%3],.12,8,.02*j)
        return 1.6,1.6
    if n=='barb':
        def rq(x,y,z,a,r,m,t):sph((x,y,z),(r,r*.28,r*.72),m,None,24,(t,0,a));
        for i in range(15):
            b=U(0,6.28);d=.10+.42*(i/15);z=.55-.35*(i/15);rq(math.cos(b)*d,math.sin(b)*d,z,b+1.57+U(-.4,.4),U(.17,.23),fg[i%3],U(.5,1.1))
            if i%2==0:[sph((math.cos(b+e)*(d+.17),math.sin(b+e)*(d+.17),z+.10),(.032,.032,.05),fr[i%3],None,12) for e in(-.28,0,.28)]
        return 1.6,1.6
    if n=='lys':
        touffe(26,.34,.05,.16,ag);[(fleur(math.cos(b)*d,math.sin(b)*d,.3,.10,bl_,jn,6)) for b,d in((.3,.12),(1.6,.18),(2.9,.10),(4.2,.2),(5.3,.14))];return 1.0,1.0
    if n in('coqu0','coqu1'):
        for i in range(60):a,b=R.gauss(0,.28),R.gauss(0,.24);[lame(a,b,U(0,6.28),U(.08,.2),.014,U(.05,.14),R.choice(gA),.4,4) for _ in range(3)]
        for i in range(22 if n=='coqu0' else 13):a,b=R.gauss(0,.27),R.gauss(0,.22);z=U(.16,.26);[sph((a+math.cos(k*1.57+i)*.028,b+math.sin(k*1.57+i)*.028,z),(.036,.036,.013),rg if n=='coqu0' or i%3 else jn,None,12) for k in range(4)];sph((a,b,z+.012),(.012,.012,.012),nr_,None,8)
        return 1.6,1.4
    if n=='chard':
        for i in range(9):
            b=i*.7;fo([(0,0,.02),(math.cos(b)*.2,math.sin(b)*.2,.18),(math.cos(b)*.36,math.sin(b)*.36,.22)],gD[3],.010);x,y=math.cos(b)*.37,math.sin(b)*.37;sph((x,y,.23),(.034,.034,.034),gD[1],None,12);[lame(x,y,U(0,6.28),.07,.007,.02,R.choice([M('mv',0x9a5ab0,.6),gD[2]]),.2,3,.22) for _ in range(16)];[lame(math.cos(b)*.13,math.sin(b)*.13,b+e,.15,.035,.05,gD[3],.3,4,.08) for e in(-.8,.8)]
        return 1.1,1.1
    if n in('pier0','pier1','pier2'):
        k=int(n[-1]);[cail(a*.9,b*.9,r,ro[(i+k)%3]) for i,(a,b,r) in enumerate(((0,0,.26),(.38,.12,.15),(-.34,.16,.13),(.12,-.32,.11),(-.2,-.28,.08))[:5 if k<2 else 3])];[cail(R.gauss(0,.36),R.gauss(0,.3),U(.015,.05),R.choice(ro)) for _ in range(30)];return 1.7,1.5
    if n=='palmf':
        P=[(-1.1+2.2*t/16,.18*math.sin(t/16*2.4),.04+.06*math.sin(t/16*3)) for t in range(17)];fo(P,gD[1],.032)
        for i in range(2,17):
            p=P[i]
            for s in(-1,1):
                for e in(0,.5):lame(p[0]+e*.13,p[1],s*(.95-.03*i)+U(-.08,.08),.52*(1-abs(i-7)/16),.032,U(.02,.07),R.choice(gD+[gA[3]]),.3,5,p[2])
        for i in range(9):sph((-.9+U(-.2,.2),U(-.25,.25),.03),(.034,.02,.02),M('dt',0x7a3a1a,.35,coat=.5),None,12,(0,0,U(0,3)))
        return 2.7,1.5
    if n=='olivf':
        for q in range(3):
            b=q*2.1+.3;P=[(math.cos(b+.1*t)*t*.13,math.sin(b+.1*t)*t*.13,.04) for t in range(7)];fo(P,lg_,.013)
            for p in P[1:]:
                for s in(-1,1):feu(p[0],p[1],.17,.04,b+s*.8+U(-.2,.2),R.choice([ag[0],ag[2],gA[3],gA[0]]),.05)
                if U(0,1)<.7:sph((p[0]+U(-.05,.05),p[1]+U(-.05,.05),.05),(.028,.021,.021),R.choice(ol),None,14,(0,0,U(0,3)))
        for i in range(22):sph((R.gauss(0,.4),R.gauss(0,.34),.02),(.026,.02,.02),R.choice(ol),None,12,(0,0,U(0,3)))
        for i in range(34):feu(R.gauss(0,.4),R.gauss(0,.36),.14,.034,U(0,6.28),R.choice([ag[0],gD[0],gD[3]]))
        return 2.1,1.9
    if n in('feui0','feui1'):
        c=[M('fe%d%s'%(i,n),c,.75,var=.3,vs=12) for i,c in enumerate((0xa8702c,0x8a5424,0xc89a3c,0x6e6a30,0xb84a22) if n=='feui0' else (0xc02a80,0xd84a98,0xa8206a,0x8a9a3a,0xe070b0))]
        for i in range(90):x,y=R.gauss(0,.42),R.gauss(0,.3);lame(x,y,U(0,6.28),U(.07,.13),U(.05,.08),U(.01,.05),R.choice(c),.3,7,.005,1)
        return 2.1,1.6
    if n=='plaq':
        cyl((0,0,0),(0,0,.02),.36,.36,ft,n=60);torus((0,0,.022),.335,.016,ft,a=60);torus((0,0,.022),.21,.010,ft,a=50)
        for k in range(8):b=k*math.tau/8;[box((math.cos(b)*d,math.sin(b)*d,.026),(.07,.05,.016),ft,None,(0,0,b),bv=.006) for d in(.275,)];box((math.cos(b)*.11,math.sin(b)*.11,.026),(.16,.018,.014),ft,None,(0,0,b),bv=.004)
        for k in(0,1):box((0,0,.026),(.15,.15,.014),ft,None,(0,0,k*.785),bv=.004)
        return .85,.85
    if n=='avalo':
        box((0,0,0),(1.0,.42,.03),nr_);[box((-.45+i*.082,0,.02),(.034,.40,.03),ft,bv=.006) for i in range(12)];[box((0,s*.2,.02),(1.02,.04,.035),ft,bv=.006) for s in(-1,1)];[box((s*.5,0,.02),(.04,.44,.035),ft,bv=.006) for s in(-1,1)];return 1.15,.6
    if n=='tess':
        for i in range(9):
            b=U(0,6);x,y=R.gauss(0,.24),R.gauss(0,.2);V=[];r=U(.06,.15)
            for j in range(5):
                for k in range(5):a=b+(j-2)*.28;V.append((x+math.cos(a)*r*2-math.cos(b)*r*2+0*k,y+math.sin(a)*r*2-math.sin(b)*r*2+(k-2)*.0+math.cos(b)*(k-2)*r*.4,.03+.05*math.cos((j-2)*.6)*r*6))
            cail(x,y,r*.55,tc_)
        cyl((-.1,.1,.12),(.32,.22,.12),.15,.09,tc_,n=30,caps=False);torus((.33,.225,.12),.10,.022,tc_,rot=(0,1.57,.28),a=30,b=8);return 1.3,1.1
    if n=='cart':
        k=M('ca',0xb88a58,.9,bump=.3,bs=30,var=.2,vs=6);box((0,0,.02),(.62,.44,.012),k,None,(0,0,.3),bv=.003);box((.3,.3,.03),(.4,.2,.01),k,None,(.15,.1,.3),bv=.003);box((-.36,-.26,.03),(.3,.24,.01),k,None,(-.1,.2,.32),bv=.003);j=M('jo',0xe6e2d6,.9,var=.25,vs=22,c2=0x8a867c);box((.32,-.3,.02),(.36,.27,.006),j,None,(0,0,-.4),bv=0);return 1.5,1.3
    if n=='potf':
        cyl((0,0,0),(0,0,.42),.22,.30,tc_,n=40);torus((0,0,.42),.30,.035,tc_,a=40,b=10);torus((0,0,.25),.262,.02,bl_,a=40,b=8);cyl((0,0,.3),(0,0,.40),.28,.28,po[0],n=30)
        for i in range(90):b=U(0,6.28);d=U(0,.12);feu(math.cos(b)*d,math.sin(b)*d,U(.16,.34),.10,b+U(-.5,.5),R.choice(gA),U(.4,.62))
        [fleur(U(-.28,.28),U(-.28,.28),U(.62,.72),.055,rg,jn,6) for _ in range(16)];return 1.1,1.1
N='posi0 posi1 coq0 coq1 bois etoi fil alfa0 alfa1 agave barb lys coqu0 coqu1 chard pier0 pier1 pier2 palmf olivf feui0 feui1 plaq avalo tess cart potf'.split()
for n in N:
    if ON and n not in ON:continue
    R.seed(hash_(n) if 0 else sum(map(ord,n))*7);w,h=D(n);rend('s_'+n,w,h,PX,0,0)
print('OKS')
