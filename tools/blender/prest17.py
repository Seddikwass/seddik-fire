# v4.09 — toits-terrasses refaits en haute definition. python3 prest17.py all|noms spp
import sys,random,math
_t=open('prest14.py').read();exec(_t[:_t.index("for k in range(8):\n    if want('vi%d'%k)")].replace("NM='vil'","NM='bas'"))
PX=int(sys.argv[3]) if len(sys.argv)>3 else 76
etn=mat('etn',0xe4e2da,.75,bump=.5,bs=11,var=.30,vs=1.1,c2=0xb4afa2);gou=mat('gou',0x4a4845,.95,bump=.9,bs=60,var=.35,vs=1.6,c2=0x2c2a28);grv=mat('grv',0xa8a296,1,bump=1.8,bs=70,var=.45,vs=16,c2=0x7c766a);bet=mat('bet',0xb6b1a6,.95,bump=.8,bs=14,var=.4,vs=1.5,c2=0x8a857a);acr=mat('acr',0xd8dcde,.4,.3,bump=.1,bs=30,var=.2,vs=6);inx=mat('inx',0xc4c9cc,.25,.95,bump=.15,bs=30);bpl=mat('bpl',0x2a6ab0,.45,bump=.1,bs=20,var=.2,vs=4);npl=mat('npl',0x1d1f22,.5,bump=.15,bs=20);sol_=mat('spv',0x0e1a34,.12,.2,coat=1);cad=mat('cad',0xa8adb0,.35,.8);vrr=mat('vrr',0x9cc4d6,.08,.1,coat=1,var=.25,vs=1.4,c2=0x6c9ab4);rou=mat('rou17',0x8a4426,.9,bump=.8,bs=24,var=.5,vs=6,c2=0x54281a);bri=mat('bri',0xb4583a,.92,bump=.8,bs=22,var=.4,vs=5,c2=0x7c3824);eau2=mat('eau17',0x2aa8c8,.05,coat=1,bump=.25,bs=5,var=.3,vs=1.5,c2=0x1c84ac);pel=mat('pel',0x4c7a30,1,bump=1.8,bs=70,var=.5,vs=5,c2=0x2e5420);kak=mat('kak17',0x5c6444,.85,bump=.5,bs=14,var=.35,vs=2,c2=0x424a30);ka2=mat('ka217',0x747a54,.85,bump=.5,bs=14,var=.3,vs=3,c2=0x565c3c);sac=mat('sac17',0xb8a274,1,bump=1.2,bs=50,var=.35,vs=5,c2=0x8c764c);rge=mat('rge17',0xb01c22,.6)
def parab(x,y,z,a=.6,r=.46):# parabole : coupe creuse, bras et tete
    V=[];F=[];K=7;N=30;cx,cy=x,y;t=.75
    ax=(math.cos(a)*math.cos(t),math.sin(a)*math.cos(t),math.sin(t));u=(-math.sin(a),math.cos(a),0);v=(ax[1]*u[2]-ax[2]*u[1],ax[2]*u[0]-ax[0]*u[2],ax[0]*u[1]-ax[1]*u[0]);C=(x,y,z+.62)
    P=lambda p,q,w:tuple(C[i]+u[i]*p+v[i]*q+ax[i]*w for i in range(3))
    for k in range(K+1):
        for i in range(N):b=i/N*math.tau;d=r*k/K;V.append(P(math.cos(b)*d,math.sin(b)*d,.42*(d*d)/r*.8))
    for k in range(K):
        for i in range(N):F.append((k*N+i,k*N+(i+1)%N,(k+1)*N+(i+1)%N,(k+1)*N+i))
    mesh(V,F,acr,None,True);cyl((x,y,z),(x,y,z+.6),.035,.035,cad,n=10);cyl(P(0,-r*.95,.3),P(0,0,r*.95),.014,.014,noi,n=6);cyl(P(0,0,r*.9),P(0,0,r*1.08),.045,.045,etn,n=10)
def clim(x,y,z,a=0,n=1):
    for q in range(n):
        X=x+q*1.05;box((X,y,z+.36),(.9,.62,.6),acr,None,(0,0,a),bv=.03);cyl((X-.12,y,z+.66),(X-.12,y,z+.672),.25,.25,npl,n=30);[cyl((X-.12+.045*math.cos(i*1.2566),y+.045*math.sin(i*1.2566),z+.675),(X-.12+.23*math.cos(i*1.2566+.35),y+.23*math.sin(i*1.2566+.35),z+.675),.03,.05,cad,n=5) for i in range(5)];[torus((X-.12,y,z+.69),.07+i*.055,.006,acr,a=26,b=5) for i in range(4)];[box((X+.3,y-.2+i*.08,z+.665),(.2,.03,.012),cad,bv=0) for i in range(6)];[box((X+s*.35,y,z+.03),(.08,.7,.06),npl,bv=0) for s in(-1,1)]
def citer(x,y,z,m=None,r=.55,h=1.1):# citerne en plastique, cerclee
    m=m or bpl;cyl((x,y,z+.12),(x,y,z+.12+h),r,r*.97,m,n=40);[torus((x,y,z+.3+i*.22),r,.028,m,a=40,b=8) for i in range(4)];cyl((x,y,z+.12+h),(x,y,z+.3+h),r*.97,r*.45,m,n=40);cyl((x,y,z+.3+h),(x,y,z+.36+h),r*.42,r*.42,npl if m!=npl else bpl,n=26);[box((x+s*.4*r,y,z+.06),(.1,r*2,.12),bet,bv=.01) for s in(-1,1)];[cyl((x+math.cos(b)*r*.5,y+math.sin(b)*r*.5,z+.27+h),(x+math.cos(b)*r*.9,y+math.sin(b)*r*.9,z+.16+h),.02,.02,m,n=6) for b in [k*math.tau/10 for k in range(10)]]
def solaire(x,y,z,a=0,n=2):# chauffe-eau solaire tunisien : panneaux inclines et ballon
    c,s=math.cos(a),math.sin(a);P=lambda p,q,w:(x+p*c-q*s,y+p*s+q*c,z+w);W=1.0*n
    for i in range(n):
        o=box(P(-W/2+.5+i,-.25,.42),(.94,1.7,.07),cad,None,(.42,0,a),bv=.01);o=box(P(-W/2+.5+i,-.262,.452),(.86,1.62,.03),sol_,None,(.42,0,a),bv=0)
        for j in range(7):pass
        [box(P(-W/2+.18+i+j*.107,-.27,.472),(.008,1.6,.006),cad,None,(.42,0,a),bv=0) for j in range(7)]
    cyl(P(-W/2+.05,.72,.98),P(W/2-.05,.72,.98),.27,.27,acr,n=30);[sph(P(s_*(W/2-.05),.72,.98),(.12,.27,.27) if abs(c)>.5 else (.27,.12,.27),acr,n=20) for s_ in(-1,1)];[cyl(P(s_*(W/2-.2),.72,0),P(s_*(W/2-.2),.72,.8),.025,.025,cad,n=6) for s_ in(-1,1)];cyl(P(W/2+.05,-.9,.12),P(W/2+.05,.7,.85),.022,.022,rou,n=8)
def pvs(x,y,z,nx,ny):# champ photovoltaique
    for i in range(nx):
        for j in range(ny):
            X,Y=x+i*1.04,y+j*1.5;box((X,Y,z+.32),(1.0,1.36,.05),cad,None,(.24,0,0),bv=.006);[box((X-.36+.24*p,Y-.5+q*.2,z+.352+(-.5+q*.2)*.245),(.225,.185,.012),sol_,None,(.24,0,0),bv=0) for p in range(4) for q in range(6)]
def cagee(x,y,z,w,h,H=1.5,m=None,a=0,p=0):# cage d'escalier, porte en fer
    m=m or blc;box((x,y,z+H/2),(w,h,H),m,bv=.03);box((x,y,z+H+.05),(w+.18,h+.18,.12),bc2,bv=.02);box((x,y,z+H+.115),(w-.05,h-.05,.02),etn,bv=.01);d={0:(0,-h/2-.02),1:(w/2+.02,0),2:(0,h/2+.02),3:(-w/2-.02,0)}[p];box((x+d[0],y+d[1],z+.6),(.8,.05,1.15) if p%2==0 else (.05,.8,1.15),(blv,vrt,rou)[a],bv=.01);return z+H+.12
def bande(z,m=None,n=9,m2=None):# les laies d'etancheite, joints visibles
    m=m or etn;W=9.2;H=7.2;box((0,0,z),(W,H,.02),m,bv=0)
    for i in range(1,n):x=-W/2+i*W/n;box((x,0,z+.013),(.05,H,.006),m2 or bc2,bv=0)
def tache(z,m,n,r0=.2,r1=.7,W=8.6,H=6.6):# reprises et traces
    for i in range(n):
        x,y=U_(-W/2,W/2),U_(-H/2,H/2);r=U_(r0,r1);K=16;V=[(x+math.cos(k/K*math.tau)*r*U_(.7,1.1),y+math.sin(k/K*math.tau)*r*U_(.5,.9),z) for k in range(K)];mesh(V,[tuple(range(K))],m)
def fer(x,y,z,h=.5,m=None):# amorce de poteau, fers en attente
    box((x,y,z+h/2),(.42,.42,h),m or bet,bv=.02);[cyl((x+a*.13,y+b*.13,z+h),(x+a*.13+U_(-.1,.1),y+b*.13+U_(-.1,.1),z+h+U_(.55,.85)),.022,.022,rou,n=6) for a in(-1,1) for b in(-1,1)];[torus((x,y,z+h+.15+i*.16),.17,.012,rou,a=4,b=5) for i in range(2)]
def tube(P,r=.05,m=None):
    for a,b in zip(P,P[1:]):cyl(a,b,r,r,m or cad,n=10);sph(b,(r*1.25,)*3,m or cad,n=10)
def ante(x,y,z,a=0):
    cyl((x,y,z),(x,y,z+1.5),.025,.02,cad,n=8);c,s=math.cos(a),math.sin(a);cyl((x-.5*c,y-.5*s,z+1.4),(x+.6*c,y+.6*s,z+1.4),.014,.014,cad,n=6);[cyl((x+(-.45+i*.16)*c-s*(.3-.02*i),y+(-.45+i*.16)*s+c*(.3-.02*i),z+1.4),(x+(-.45+i*.16)*c+s*(.3-.02*i),y+(-.45+i*.16)*s-c*(.3-.02*i),z+1.4),.01,.01,cad,n=5) for i in range(7)]
def chaisep(x,y,z,a,m):# chaise en plastique
    c,s=math.cos(a),math.sin(a);box((x,y,z+.4),(.46,.44,.05),m,None,(0,0,a),bv=.02);box((x-.22*s*-1*-1,y+.22*c,z+.66),(.46,.05,.46),m,None,(-.15,0,a),bv=.02);[box((x+k*.23*c,y+k*.23*s,z+.56),(.05,.42,.04),m,None,(0,0,a),bv=.015) for k in(-1,1)]
def transat(x,y,z,a,m):
    c,s=math.cos(a),math.sin(a);P=lambda p,q:(x+p*c-q*s,y+p*s+q*c);X,Y=P(0,-.3);box((X,Y,z+.28),(.62,1.3,.07),m,None,(0,0,a),bv=.03);X,Y=P(0,.62);box((X,Y,z+.45),(.62,.75,.07),m,None,(.5,0,a),bv=.03);X,Y=P(0,.8);box((X,Y,z+.62),(.44,.24,.08),drp_,None,(.5,0,a),bv=.03)
drp_=mat('drp17',0xf4f1ea,.9,bump=.5,bs=40)
def parasol(x,y,z,r,a,b,H=1.7):
    for i in range(16):
        a0,a1=i/16*math.tau,(i+1)/16*math.tau;am=(a0+a1)/2;mesh([(x,y,z+H),(x+r*.55*math.cos(a0),y+r*.55*math.sin(a0),z+H-.18),(x+r*math.cos(a0),y+r*math.sin(a0),z+H-.42),(x+r*.96*math.cos(am),y+r*.96*math.sin(am),z+H-.47),(x+r*math.cos(a1),y+r*math.sin(a1),z+H-.42),(x+r*.55*math.cos(a1),y+r*.55*math.sin(a1),z+H-.18)],[(0,1,5),(1,2,3,4,5)],toi[a] if i//2%2 else toi[b])
    cyl((x,y,z),(x,y,z+H+.08),.03,.03,boi_,n=8);sph((x,y,z+H+.08),(.05,)*3,lai,n=10)
def pergola(x0,y0,x1,y1,z,H=1.5,vine=1,fl=0):
    [cyl((x,y,z),(x,y,z+H),.06,.06,boi_,n=10) for x in(x0,x1) for y in(y0,y1)];[box(((x0+x1)/2,y,z+H),(x1-x0+.4,.09,.12),boi_,bv=.01) for y in(y0,y1)];n=int((x1-x0)/.42);[box((x0+(i+.5)*(x1-x0)/n,(y0+y1)/2,z+H+.1),(.06,y1-y0+.5,.08),boi_,bv=.01) for i in range(n)]
    if vine:
        for i in range(int((x1-x0)*(y1-y0)*2.1*vine)):
            x,y=U_(x0,x1),U_(y0,y1)
            if ns(x*1.3+3,y*1.3+9)<.36:continue
            tuf(x,y,z+H+.12,U_(.2,.36),alg if not fl or i%3 else fuc,46,.075)
def haie(x0,y0,x1,y1,z,m=None,n=None):# jardiniere
    L=math.hypot(x1-x0,y1-y0);n=n or int(L/.28);box(((x0+x1)/2,(y0+y1)/2,z+.16),(abs(x1-x0)+.34,abs(y1-y0)+.34,.32),tc,bv=.02);[tuf(x0+(x1-x0)*(i+.5)/n,y0+(y1-y0)*(i+.5)/n,z+.38,.24,(m or alg) if i%3==1 else alg,56,.055) for i in range(n)]
def briques(x,y,z,n=3):[bloc(x+(i%n)*.44,y+(i//n%2)*.24,z+.2*(i//(2*n)),z+.18+.2*(i//(2*n)),.40,.2,U_(-.06,.06),bri) for i in range(n*2*2-2)]
def pneu(x,y,z):torus((x,y,z+.1),.28,.11,npl,a=30,b=12)
def verrier(x,y,z,w,h,H=.45,n=8):# verriere a deux pans
    box((x,y,z+.1),(w+.16,h+.16,.24),cad,bv=.02);V=[(x-w/2,y-h/2,z+.2),(x+w/2,y-h/2,z+.2),(x+w/2,y,z+.2+H),(x-w/2,y,z+.2+H),(x-w/2,y+h/2,z+.2),(x+w/2,y+h/2,z+.2)];mesh(V,[(0,1,2,3),(3,2,5,4),(0,3,4),(1,5,2)],vrr)
    for i in range(n+1):X=x-w/2+i*w/n;cyl((X,y-h/2,z+.215),(X,y,z+.215+H),.025,.025,acr,n=6);cyl((X,y,z+.215+H),(X,y+h/2,z+.215),.025,.025,acr,n=6)
    cyl((x-w/2,y,z+.22+H),(x+w/2,y,z+.22+H),.04,.04,acr,n=8);[cyl((x-w/2,y+s*h/4,z+.215+H/2),(x+w/2,y+s*h/4,z+.215+H/2),.018,.018,acr,n=6) for s in(-1,1)]
def gainev(x0,y0,x1,y1,z,w=.5):# gaine de ventilation en tole
    L=math.hypot(x1-x0,y1-y0);a=math.atan2(y1-y0,x1-x0);n=max(2,int(L/.75));[box((x0+(x1-x0)*(i+.5)/n,y0+(y1-y0)*(i+.5)/n,z+.42),(L/n*.985,w,.42),inx,None,(0,0,a),bv=.02) for i in range(n)];[box((x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,z+.42),(.05,w+.1,.52),cad,None,(0,0,a),bv=.01) for i in range(n+1)]
def onde(x0,y0,x1,y1,z,m,p=.16,am=.035,H=0,cy=None):# tole ondulee, eventuellement en pente vers le milieu
    n=int((x1-x0)/p*8);V=[];F=[];Y=[y0,y1] if cy is None else [y0,cy,y1]
    for i in range(n+1):
        x=x0+(x1-x0)*i/n;o=am*math.sin(i/8*math.tau)
        for k,y in enumerate(Y):V.append((x,y,z+o+(H if len(Y)==3 and k==1 else 0)))
    K=len(Y)
    for i in range(n):
        for k in range(K-1):F.append((i*K+k,(i+1)*K+k,(i+1)*K+k+1,i*K+k+1))
    return mesh(V,F,m,None,True)
def turb(x,y,z):# extracteur eolien
    cyl((x,y,z),(x,y,z+.25),.2,.2,cad,n=20);[mesh([(x+math.cos(a)*.1,y+math.sin(a)*.1,z+.72),(x+math.cos(a+.25)*.34,y+math.sin(a+.25)*.34,z+.52),(x+math.cos(a+.4)*.24,y+math.sin(a+.4)*.24,z+.27),(x+math.cos(a+.15)*.24,y+math.sin(a+.15)*.24,z+.27),(x+math.cos(a)*.33,y+math.sin(a)*.33,z+.5)],[(0,1,2,3,4)],inx) for a in [i*math.tau/16 for i in range(16)]];cyl((x,y,z+.7),(x,y,z+.75),.13,.11,inx,n=16)
def sacs(P,z,n=2,st=.46):# mur de sacs de sable le long d'un chemin ferme
    for j in range(n):
        for (x0,y0),(x1,y1) in zip(P,P[1:]):
            L=math.hypot(x1-x0,y1-y0);a=math.atan2(y1-y0,x1-x0);k=max(1,round(L/st))
            for i in range(k):t=(i+.5*(1+j%2)*.99)/k;t=min(t,.99);o=box((x0+(x1-x0)*t,y0+(y1-y0)*t,z+.12+j*.2),(st*.98,.3,.22),sac,None,(0,0,a+U_(-.06,.06)),bv=.1,seg=4)
def crenel(w,h,z,m,st=.6):
    n=int(w/st);[box((-w/2+(i+.5)*w/n,s*(h/2-.18),z+.2),(w/n*.55,.36,.4),m,bv=.03) for i in range(n) for s in(-1,1)];n=int(h/st);[box((s*(w/2-.18),-h/2+(i+.5)*h/n,z+.2),(.36,h/n*.55,.4),m,bv=.03) for i in range(1,n-1) for s in(-1,1)]
def palmier(x,y,z,s=1,sd=3):g=palm((x,y,z),1.6*s,(0,.05),sd,26,2.0*s)
Z=.9
def md(k):
    if k==0:# riad : patio bleu, bassin, orangers
        T=(-2.6,-1.9,1.9,1.6);socle(blc,T);para(9.9,7.9,Z,blc,.3,.42,blc);cour(*T,Z-.1,[zb,mbr],blc,.32,None or (lambda i,j:(i+j)%2),blv);cyl((-.35,-.15,.12),(-.35,-.15,.5),.7,.7,mbr,n=8);cyl((-.35,-.15,.5),(-.35,-.15,.52),.58,.58,eau2,n=30);cyl((-.35,-.15,.5),(-.35,-.15,.8),.09,.06,mbr,n=12);cyl((-.35,-.15,.8),(-.35,-.15,.86),.26,.2,mbr,n=20);[arbre(x,y,.12,.62,ora) for x,y in((-2.0,1.0),(1.3,1.0),(1.3,-1.3))]
        cagee(3.5,2.5,Z,2.0,1.7,1.35,blc,0,3);parab(4.3,-.2,Z,2.4);solaire(-3.6,-2.6,Z,0,2);citer(4.1,-3.0,Z,npl,.42,.8);linge(-2.6,1.6,2.6,Z);haie(-4.35,3.35,-3.0,3.35,Z,fuc);tapis(1.0,-2.95,Z+.02,2.3,1.2,.03,0);clim(-4.2,.6,Z,1.57);tube([(3.6,-3.3,Z+.1),(3.0,-3.6,Z+.1),(-2.3,-3.6,Z+.1)],.035,rou);ante(2.4,3.0,Z,.4)
    elif k==1:# maison du Sud : ocre, palmes, dattes
        T=(-1.2,-1.8,3.0,1.8);socle(och,T);para(9.9,7.9,Z,och,.42,.5,oc2);cour(*T,Z-.1,[sab],och,.55);palmier(.9,.1,.1,.75,5)
        voute(-4.4,-1.9,-2.5,.75,Z,och,.55);voute(-4.4,-1.9,-.85,.75,Z,och,.55);voute(-4.4,-1.9,.8,.75,Z,och,.55)
        for x,y in((-3.2,2.6),(.1,2.8)):bloc(x,y,Z,Z+.05,2.3,1.3,U_(-.03,.03),pai,0);[bloc(x+U_(-1.0,1.0),y+U_(-.52,.52),Z+.05,Z+.14,.11,.06,U_(0,3),dat,0) for _ in range(300)]
        [jar(3.8+.0*i,-3.0+i*.62,Z,.85) for i in range(4)];[bloc(2.3+U_(-.05,.05),2.3+i*.28,Z+.02,Z+.10,3.4,.09,U_(-.02,.02),psm,0) for i in range(4)];citer(4.0,2.8,Z,npl,.4,.75);tapis(-.4,-2.85,Z+.02,2.2,1.1,-.05,2);parab(-4.2,2.0,Z,2.2,.4);chem(1.9,-2.9,Z)
    elif k==2:# grande coupole
        socle(blc);para(9.9,7.9,Z,blc,.3,.42,blv);box((-1.6,.2,Z+.35),(4.6,4.6,.7),blc,bv=.06);dome(-1.6,.2,Z+.7,2.05,blc,.72);[sph((-1.6+2.1*math.cos(i*math.tau/12),.2+2.1*math.sin(i*math.tau/12),Z+.82),(.16,.16,.2),blv,n=10) for i in range(12)]
        for y in(2.5,.9):box((3.1,y,Z+.15),(1.7,1.45,.3),blc,bv=.04);dome(3.1,y,Z+.3,.66,blc,.8)
        solaire(2.6,-2.3,Z,0,2);tapis(-3.0,-3.05,Z+.02,2.3,1.0,.0,1);pots(-.9,-3.2,Z,3);linge(-3.8,.2,3.25,Z);citer(-4.2,3.0,Z,bpl,.36,.7);parab(4.2,-.6,Z,2.6,.4);haie(.9,3.4,1.9,3.4,Z,fuc)
    elif k==3:# terrasse a pergola et bougainvillier
        socle(ivo);para(9.9,7.9,Z,ivo,.3,.42,bc);sol(-4.6,-3.6,1.6,.2,Z+.04,.42,[mbr,zj,mbr,tc],lambda i,j:(i*2+j)%4);pergola(-4.2,-3.2,1.0,-.4,Z,1.5,.9,1);table(-2.9,-1.8,Z,blv,.5);[tabou(-2.9+.85*math.cos(a),-1.8+.85*math.sin(a),Z,toi[0]) for a in(.4,2.4,4.5)];tapis(-.5,-1.9,Z+.05,1.9,1.4,.0,0)
        cagee(3.4,2.4,Z,2.2,1.9,1.4,ivo,1,0);dome(3.4,2.4,Z+1.5,.85,ivo,.75,12);solaire(-3.4,2.1,Z,0,2);[jar(2.6+i*.55,-3.2,Z,.75) for i in range(4)];parab(4.2,-.4,Z,2.3);linge(-1.9,1.7,2.7,Z);chem(1.9,.9,Z);citer(3.0,-1.2,Z,npl,.4,.8);haie(-4.3,.7,-2.3,.7,Z,fuc)
    elif k==4:# etage en construction
        socle(bet);bande(Z+.01,bet,7,gou);para(9.9,7.9,Z,bc,.28,.32,bc2);tache(Z+.03,gou,3,.2,.5)
        [fer(x,y,Z) for x in(-4.2,-1.4,1.4,4.2) for y in(-3.2,3.2)];[fer(x,0,Z) for x in(-4.2,4.2)]
        for i in range(12):
            for j in range(4 if i<8 else 2):bloc(-3.7+i*.41,3.2,Z+j*.2,Z+.19+j*.2,.39,.2,0,bri)
        for i in range(9):
            for j in range(3):bloc(4.2,-2.7+i*.28 if i<9 else 0,Z+j*.2,Z+.19+j*.2,.2,.26,0,bri)
        briques(-3.0,-2.9,Z,4);briques(-3.1,-2.2,Z,3);[bloc(1.2+U_(-.08,.08),1.0+i*.13,Z+.02+.02*(i%2),Z+.07+.02*(i%2),3.0,.11,U_(-.05,.05),boi_,0) for i in range(7)];dome(-.2,-1.6,Z,.75,sab,.35,0,None,False);box((1.2,-1.9,Z+.25),(.6,.9,.3),blv,None,(0,0,.4),bv=.08);torus((1.5,-1.3,Z+.2),.18,.05,npl,rot=(math.pi/2,0,.4),a=20,b=8);citer(-2.6,.6,Z,bpl,.55,1.0);citer(-1.4,.9,Z,npl,.4,.8);[cyl((-3.8+i*.05,-1.2,Z+.04),(-3.6+i*.07,1.8,Z+.04),.018,.018,rou,n=5) for i in range(9)];parab(3.3,2.6,Z,2.0);cagee(2.9,-2.6,Z,1.7,1.5,1.2,bri,2,3)
    elif k==5:# cour au palmier, tabouna
        T=(-3.6,-2.6,-.2,.8);socle(oc2,T);para(9.9,7.9,Z,oc2,.4,.45,och);cour(*T,Z-.1,[sab,sto4],och,.5);palmier(-1.8,-.9,.1,.7,8)
        box((2.9,1.9,Z+.5),(3.4,3.2,1.0),och,bv=.05);[cyl((1.3,.5+i*.34,Z+1.02),(4.5,.5+i*.34,Z+1.02),.09,.08,psm,n=9) for i in range(9)];[bloc(2.9+U_(-.05,.05),.6+i*.3,Z+1.08,Z+1.12,3.0,.24,U_(-.03,.03),pai,0) for i in range(9)]
        cyl((1.6,-2.4,Z),(1.6,-2.4,Z+.6),.62,.48,tc,n=28);cyl((1.6,-2.4,Z+.6),(1.6,-2.4,Z+.61),.36,.36,ngr,n=24);[sph((2.6+.32*i,-2.9,Z+.1),(.15,.15,.05),dat if i%2 else tc,n=12) for i in range(4)];[bloc(3.8+U_(-.4,.4),-2.6+U_(-.3,.3),Z+.03,Z+.09,.8,.05,U_(0,3),boi_,0) for _ in range(16)];tapis(-2.0,2.4,Z+.02,2.6,1.4,.02,2);[jar(-4.2,-2.8+i*.6,Z,.8) for i in range(3)];linge(-4.1,-.4,3.3,Z);parab(.4,3.0,Z,2.4,.4);citer(.5,-3.2,Z,npl,.36,.7)
    elif k==6:# plusieurs coupoles et voutes blanches
        socle(blc);para(9.9,7.9,Z,blc,.32,.38,blc)
        for x,y,r in((-3.1,1.9,1.35),(-3.1,-1.7,1.15),(.1,2.2,1.0)):box((x,y,Z+.2),(r*2.15,r*2.15,.4),blc,bv=.05);dome(x,y,Z+.4,r,blc,.78)
        for i in range(3):voute(1.9,4.4,3.0-i*1.35,.62,Z,blc,.65)
        sol(-1.4,-3.5,1.6,-.3,Z+.03,.36,[mbr,mbr,zv],lambda i,j:(i+j*2)%3);table(.1,-1.9,Z,blv,.5);[chaisep(.1+1.0*math.cos(a),-1.9+1.0*math.sin(a),Z,a-1.57,drp_) for a in(.2,2.3,4.2)];solaire(3.3,-2.3,Z,0,2);[(cyl((-.9+i*.6,-3.3,Z),(-.9+i*.6,-3.3,Z+.34),.16,.21,blv,n=16),tuf(-.9+i*.6,-3.3,Z+.42,.24,fuc if i%2 else alg,70,.06)) for i in range(4)];parab(-1.2,.6,Z,2.2,.42);citer(1.3,.9,Z,npl,.36,.7)
    else:# deux niveaux, escalier, potager en bidons
        socle(blc);para(9.9,7.9,Z,blc,.3,.42,blv);box((2.4,1.3,Z+.7),(4.6,4.7,1.4),blc,bv=.04);box((2.4,1.3,Z+1.41),(4.3,4.4,.03),etn,bv=0);[box((2.4+a,1.3+b,Z+1.58),(c,d,.34),blc,bv=.03) for a,b,c,d in((0,2.22,4.6,.26),(0,-2.22,4.6,.26),(2.17,0,.26,4.3),(-2.17,0,.26,4.3))]
        for i in range(8):box((-.25,-1.0+i*.38,Z+.09+i*.09),(.7,.38,.18+i*.18),mbr,bv=.01)
        solaire(2.0,2.1,Z+1.42,0,2);citer(4.0,2.9,Z+1.42,bpl,.42,.8);parab(4.0,-.2,Z+1.42,2.4);tapis(2.4,-.1,Z+1.44,1.9,1.1,.05,1)
        for i in range(5):x=-4.2+i*.72;box((x,3.0,Z+.17),(.55,.55,.34),(blv,tc,vrt,zj,toi[0])[i],bv=.04);tuf(x,3.0,Z+.42,.28,alg if i%2 else her,80,.07);[sph((x+U_(-.2,.2),3.0+U_(-.2,.2),Z+.58),(.055,)*3,toi[0],n=7) for _ in range(4*(i%2))]
        linge(-4.2,-1.2,1.6,Z);sol(-4.6,-3.6,-1.0,-.6,Z+.03,.4,[mbr,zb,mbr,zj],lambda i,j:(i+j*2)%4);parasol(-2.9,-2.1,Z,1.1,2,1);table(-1.6,-2.9,Z,tc,.4);[chaisep(x,y,Z,a,drp_) for x,y,a in((-1.4,-2.0,0),(-3.9,-3.1,2.6))];pneu(4.0,-3.2,Z);clim(1.0,-2.9,Z,0,2);chem(2.9,-2.9,Z)
    flush();rend('md%d'%k,10.4,8.4,PX)
def cob(k):
    if k==0:# immeuble de bureaux : climatisation, panneaux, verriere
        socle(bet);bande(Z+.01,grv,6,gou);para(9.9,7.9,Z,bet,.3,.5,cad);pvs(-4.0,-2.6,Z,4,2);clim(.8,-2.9,Z,0,3);clim(.8,-2.1,Z,0,3);gainev(.6,-1.2,4.2,-1.2,Z);gainev(4.2,-1.0,4.2,2.0,Z);verrier(-2.2,2.0,Z,3.4,2.0,.5,9);T_=cagee(2.0,2.2,Z,2.1,1.8,1.5,bet,0,3);clim(1.7,2.2,T_);parab(3.9,3.1,Z,2.2);turb(.3,.6,Z);turb(1.3,.4,Z);tube([(-4.4,.4,Z+.1),(-.4,.4,Z+.1),(-.4,-1.0,Z+.1)],.06,rou);ante(.4,3.2,Z,.8)
    else:# atelier : bacs acier et sheds vitres
        socle(cad);para(9.9,7.9,Z,bet,.26,.34,cad);onde(-4.6,-3.6,4.6,3.6,Z+.06,mat('tol17',0xb9c2c6,.4,.6,bump=.2,bs=10,var=.3,vs=1.2,c2=0x8e9a9e),.2,.03)
        for y in(-2.2,.1,2.4):verrier(-1.4,y,Z+.08,5.4,.95,.36,14)
        clim(2.6,-2.9,Z+.1,0,2);clim(2.6,-1.9,Z+.1,0,2);[turb(3.3+(i%2)*.8,.2+i*.8,Z+.08) for i in range(4)];gainev(1.9,-3.1,1.9,3.0,Z+.05,.42);tache(Z+.105,rou,5,.08,.2);parab(4.2,3.1,Z,2.4,.42)
    flush();rend('co%d'%k,10.4,8.4,PX)
def im(k):
    if k==0:# immeuble d'habitation : citernes, chauffe-eau, paraboles
        socle(bet);bande(Z+.01,etn,8,gou);para(9.9,7.9,Z,bc,.28,.5,bc2);[citer(-4.1+i*1.15,3.0,Z,(bpl,npl,bpl,etn)[i%4],.45,.85) for i in range(4)];[solaire(-3.4+i*2.4,-2.4,Z,0,2) for i in range(3)];cagee(2.6,1.7,Z,2.6,2.2,1.6,bc,2,3);parab(2.0,1.4,Z+1.7,2.2,.5);parab(3.2,2.2,Z+1.7,2.5,.4);[parab(4.3,-1.4+i*.0-.9*i,Z,2.2+i*.2,.4) for i in range(2)];linge(-4.2,-.6,.9,Z);linge(-4.2,-.6,1.7,Z);clim(3.1,-3.1,Z,0,1);tapis(-2.2,-.4,Z+.03,2.0,1.1,.06,1);[ante(-.2+i*.7,3.3,Z,i*.8) for i in range(2)];tube([(-4.4,2.3,Z+.08),(.6,2.3,Z+.08),(.6,-1.2,Z+.08),(-3.6,-1.2,Z+.08)],.035,rou);pneu(.3,-.3,Z)
    elif k==1:# tour moderne : jardin de toit, atrium
        socle(bet);para(9.9,7.9,Z,acr,.22,.5,cad);box((-2.4,-.9,Z+.06),(4.4,5.6,.12),pel,bv=.02);sol(-.1,-3.6,4.6,-.6,Z+.04,.5,[bois17,bois17],lambda i,j:0) if 0 else [bloc(-.0+.115+i*.235,-2.1,Z,Z+.06,.22,3.0,0,boc17,0) for i in range(20)]
        [arbre(x,y,Z+.1,s) for x,y,s in((-3.9,.9,.75),(-3.7,-2.8,.8),(-1.1,.9,.6))];[tuf(U_(-4.4,-.5),U_(-3.4,1.6),Z+.16,U_(.16,.28),(alg,her,fuc,alg)[i%4],60,.06) for i in range(26)];[bloc(-2.4+.35*math.sin(i*.7),-3.4+i*.42,Z+.12,Z+.16,.55,.34,.2*math.sin(i*.7),mbr) for i in range(12)];parasol(1.3,-2.3,Z,1.1,1,1);[transat(2.8+i*.85,-2.1,Z,0,drp_) for i in range(2)];table(1.3,-2.3,Z,boc17,.45);verrier(2.6,1.7,Z,3.6,2.9,.7,9);[clim(-4.1+i*1.05,3.1,Z) for i in range(4)];haie(-.0,-.3,4.2,-.3,Z)
    elif k==2:# hotel : piscine sur le toit
        socle(mbr);para(9.9,7.9,Z,blc,.26,.45,blc);sol(-4.6,-3.6,4.6,3.6,Z+.03,.46,[mbr,mbr,bc2],lambda i,j:(i*3+j)%3);box((-1.2,-1.0,Z+.02),(5.4,3.1,.1),zb,bv=.02);box((-1.2,-1.0,Z+.075),(4.9,2.6,.03),eau2,bv=0);[box((-1.2,-1.0-1.05+i*.7,Z+.093),(4.6,.05,.004),mbr,bv=0) for i in range(4)];[cyl((1.0,-1.0+s*.25,Z+.05),(1.0,-1.0+s*.25,Z+.5),.03,.03,inx,n=8) for s in(-1,1)]
        [transat(-3.6+i*.9,1.5,Z,0,(drp_,blv)[i%2]) for i in range(6)];[parasol(-3.1+i*2.0,1.9,Z,.95,2,1) for i in range(3)];[transat(2.6+i*.85,-2.4,Z,3.14,drp_) for i in range(3)];cagee(3.4,2.4,Z,2.2,1.9,1.4,blc,0,3);haie(-4.35,3.35,1.6,3.35,Z,fuc);haie(-4.35,-3.35,1.2,-3.35,Z,fuc);[(cyl((x,y,Z),(x,y,Z+.4),.22,.28,tc,n=18),palmier(x,y,Z+.3,.42,int(x*3+9))) for x,y in((4.1,.6),(-4.3,.4))];clim(2.8,2.4,Z+1.52,0,2)
    else:# immeuble ancien de Tunis : balustres, cour vitree
        socle(ivo);bande(Z+.01,ivo,9,bc2);para(9.9,7.9,Z,blc,.24,.2,blc)
        for s in(-1,1):[cyl((-4.7+i*.235,s*3.83,Z+.2),(-4.7+i*.235,s*3.83,Z+.5),.05,.05,blc,n=8) for i in range(41)];box((0,s*3.83,Z+.54),(9.9,.24,.08),blc,bv=.02);[cyl((s*4.83,-3.6+i*.235,Z+.2),(s*4.83,-3.6+i*.235,Z+.5),.05,.05,blc,n=8) for i in range(31)];box((s*4.83,0,Z+.54),(.24,7.9,.08),blc,bv=.02)
        [box((a*4.83,b*3.83,Z+.35),(.36,.36,.7),blc,bv=.03) for a in(-1,1) for b in(-1,1)]
        verrier(-1.0,.2,Z,4.2,2.8,.7,11);[box((x,y,Z+.45),(.9,.45,.9),bri,bv=.02) for x,y in((-3.9,2.9),(3.9,-2.9))];[cyl((x+q*.22,y,Z+.9),(x+q*.22,y,Z+1.15),.08,.08,tc,n=12) for x,y in((-3.9,2.9),(3.9,-2.9)) for q in(-1,0,1)];cagee(3.3,2.2,Z,2.1,1.9,1.4,ivo,0,3);toitr(3.3,2.2,2.3,2.1,Z+1.45,.5,0,0,False);solaire(-3.3,-2.4,Z,0,2);citer(-.9,-2.9,Z,npl,.42,.8);citer(.1,-2.9,Z,bpl,.42,.8);linge(1.2,3.6,-1.4,Z);parab(4.2,.2,Z,2.3,.45);parab(-4.2,.4,Z,2.3,.4);clim(1.4,-2.9,Z,0,2);haie(-1.9,3.3,1.5,3.3,Z,fuc)
    flush();rend('im%d'%k,10.4,8.4,PX)
boc17=mat('boc17',0x9a6a3c,.6,bump=.4,bs=14,var=.4,vs=3,c2=0x6c4524);bois17=boc17
def hg(k):
    B=mat('tb%d'%k,(0x3a7494,0x5c7a68)[k],.45,.4,bump=.3,bs=8,var=.42,vs=1.1,c2=(0x2a5068,0x42584a)[k])
    if k==0:
        box((0,0,.4),(9.9,7.9,.8),bet,bv=.02);onde(-4.97,-3.97,4.97,3.97,.85,B,.2,.035,.9,0);[onde(x-.5,-3.3,x+.5,-.5,.0,vrr) if 0 else 0 for x in(0,)]
        for x in(-3.2,-.2,2.8):
            for s in(-1,1):o=box((x,s*2.1,1.345),(1.1,2.5,.03),vrr,None,(-s*.2235,0,0),bv=0);[box((x-.55+q*1.1,s*2.1,1.36),(.05,2.55,.05),cad,None,(-s*.2235,0,0),bv=0) for q in(0,1)];[box((x,s*2.1-1.0+q*.66,1.365-(-s*.2235)*0+(-(s*(s*2.1-1.0+q*.66)) +2.1)*.227),(1.1,.03,.03),cad,None,(-s*.2235,0,0),bv=0) for q in range(4)]
        cyl((-5,0,1.78),(5,0,1.78),.13,.13,cad,n=14);[turb(x,.0,1.8) for x in(-4.2,-1.7,1.3,4.2)];[box((x,s*3.93,.86),(.02,.02,.02),cad,bv=0) for x in(0,) for s in(1,)];[box((0,s*3.98,.84),(10,.16,.14),cad,bv=.02) for s in(-1,1)]
        for i in range(0):x=y=z=0;o=box((x,y,z+.012),(U_(.04,.09),U_(.3,1.0),.006),rou,None,(-math.copysign(.2235,y),0,0),bv=0)
        [cyl((x,y,.9+.9*(1-abs(y)/3.97)),(x,y,.9+.9*(1-abs(y)/3.97)+.05),.035,.02,cad,n=6) for x in [-4.8+i*.8 for i in range(13)] for y in(-3.4,-1.8,1.8,3.4)]
    else:
        box((0,0,.4),(9.9,7.9,.8),bet,bv=.02)
        for i in range(4):
            x0=-4.95+i*2.475;V=[(x0,-3.95,.85),(x0,3.95,.85),(x0+.55,3.95,1.75),(x0+.55,-3.95,1.75)];mesh(V,[(0,1,2,3)],vrr);[cyl((x0,-3.95+j*.66,.86),(x0+.55,-3.95+j*.66,1.76),.03,.03,acr,n=6) for j in range(13)];cyl((x0+.27,-3.95,1.31),(x0+.27,3.95,1.31),.02,.02,acr,n=6)
            n=200;Vv=[];Ff=[]
            for j in range(n+1):y=-3.97+7.94*j/n;o=.03*math.sin(j*.785*2);Vv+=[(x0+.52,y,1.78+o),(x0+2.5,y,.88+o)]
            for j in range(n):Ff.append((2*j,2*j+1,2*j+3,2*j+2))
            mesh(Vv,Ff,B,None,True);cyl((x0+.55,-3.97,1.79),(x0+.55,3.97,1.79),.08,.08,cad,n=10);turb(x0+1.4,-2.2+i*1.4,1.35)
            for q in range(6):y=U_(-3.6,3.6);box((x0+1.5+U_(-.4,.4),y,1.36),(U_(.4,.9),.06,.006),rou,None,(0,.426,0),bv=0) if 0 else 0
        gainev(-3.2,3.2,3.6,3.2,1.2,.42)
    flush();rend('hg%d'%k,10.4,8.4,PX)
def ml(k):
    socle(kak);bande(Z+.01,ka2 if k==0 else kak,7,kak);para(9.9,7.9,Z,kak,.34,.5,ka2)
    if k==0:
        cyl((-2.5,.6,Z+.02),(-2.5,.6,Z+.1),2.05,2.05,gou,n=60);torus((-2.5,.6,Z+.1),1.75,.06,zj,a=60,b=6);[box((-2.5+a,.6+b,Z+.115),(c,d,.012),drp_,bv=0) for a,b,c,d in((-.5,0,.26,1.7),(.5,0,.26,1.7),(0,0,.8,.26))];[cyl((-2.5+1.95*math.cos(i*math.tau/8),.6+1.95*math.sin(i*math.tau/8),Z+.1),(-2.5+1.95*math.cos(i*math.tau/8),.6+1.95*math.sin(i*math.tau/8),Z+.17),.06,.05,rge,n=10) for i in range(8)]
        T_=cagee(2.6,2.2,Z,2.6,2.2,1.4,kak,1,3);cyl((2.6,2.2,T_),(2.6,2.2,T_+.5),.14,.12,cad,n=16);box((2.6,2.2,T_+.62),(2.0,.12,.75),cad,None,(-.5,0,.5),bv=.03);[box((2.6-.8*math.cos(.5)+i*.27*math.cos(.5)+.1,2.2-.8*math.sin(.5)+i*.27*math.sin(.5)-.08,T_+.7),(.03,.03,.6),npl,None,(-.5,0,.5),bv=0) for i in range(7)]
        sacs([(1.0,-3.0),(3.6,-3.0),(3.6,-.9),(1.0,-.9),(1.0,-2.2)],Z,3);cyl((2.3,-1.9,Z),(2.3,-1.9,Z+.7),.08,.05,npl,n=10);box((2.3,-1.9,Z+.8),(.5,.16,.2),npl,None,(0,0,-.5),bv=.02);cyl((2.3,-1.9,Z+.82),(3.5,-2.55,Z+.85),.035,.03,npl,n=10);box((2.0,-1.6,Z+.7),(.3,.2,.24),kak,None,(0,0,-.5),bv=.01);[box((-4.1+i*.72,-3.0,Z+.22),(.62,.42,.44),(kak,ka2)[i%2],bv=.03) for i in range(5)];[box((-3.8+i*.72,-3.0,Z+.62),(.62,.42,.36),ka2,bv=.03) for i in range(3)];ante(4.3,.0,Z);ante(4.1,.6,Z,.8);citer(.4,3.0,Z,kak,.45,.8);clim(-.6,-2.9,Z,0,1)
    else:
        for i in range(330):
            x,y=U_(-4.5,1.0),U_(-3.5,3.5);h=.9+.35*math.sin(x*1.1+1)*math.cos(y*.9)-.25*(abs(y)/3.5)**2;tuf(x,y,Z+h,U_(.2,.36),(alg,ka2,pel,sac)[(int(ns(x*.9,y*.9)*7)+i%2)%4],26,.10)
        [cyl((x,y,Z),(x,y,Z+1.5),.05,.05,boi_,n=8) for x in(-4.3,-1.8,.8) for y in(-3.3,3.3)];sacs([(1.9,.4),(4.3,.4),(4.3,3.1),(1.9,3.1),(1.9,1.4)],Z,3);cyl((3.1,1.7,Z),(3.1,1.7,Z+.4),.3,.24,npl,n=16);cyl((3.0,1.75,Z+.35),(3.7,1.3,Z+1.4),.11,.1,kak,n=16);box((3.0,1.75,Z+.3),(.5,.5,.12),npl,bv=.03);[box((2.2+(i%3)*.8,-2.9+(i//3)*.62,Z+.24),(.7,.5,.48),(kak,ka2)[i%2],bv=.03) for i in range(6)];parab(4.2,-.6,Z,2.2,.5);[cyl((1.8+i*.4,-1.2,Z),(1.8+i*.4,-1.2,Z+.6),.18,.18,(kak,rou)[i%2],n=20) for i in range(4)];ante(1.6,3.2,Z,.4)
    flush();rend('ml%d'%k,10.4,8.4,PX)
def autres():
    if want('fm0'):# ferme : tuiles, appentis de tole, foin
        socle(ivo);toitr(-1.7,.0,6.5,8.0,Z,1.6,0,0);onde(1.6,-3.9,4.95,1.2,Z+.35,mat('tol18',0x9aa4a4,.45,.6,bump=.3,bs=9,var=.5,vs=2,c2=0x84543a),.2,.035);[box((U_(2.0,4.6),U_(-3.5,.8),Z+.42),(.3,.24,.14),sto4,None,(0,0,U_(0,3)),bv=.05) for _ in range(7)];sol(1.6,1.4,4.8,3.8,Z+.03,.42,[tc,tui],lambda i,j:(i+j)%2);[cyl((2.2+i*.95,2.6,Z+.42),(2.9+i*.95,2.6,Z+.42),.4,.4,pai,n=26) for i in range(2)];box((4.3,3.4,Z+.2),(.8,.5,.4),pai,bv=.04);pneu(1.9,3.4,Z);citer(4.3,1.9,Z,npl,.36,.7);flush();rend('fm0',10.4,8.4,PX)
    if want('tu0'):socle(bc);toitr(0,0,9.95,8.0,Z,1.9,0,2);solaire(2.6,-1.75,Z+1.05,0,2);parab(-3.6,-1.2,Z+.9,2.4,.4);flush();rend('tu0',10.4,8.8,PX)
    if want('ch0') or want('ch1'):
        for k in(0,1):
            if not want('ch%d'%k):continue
            R=random.Random(9+k)
            for s in(-1,1):
                for j in range(17):
                    v=.12+j*.245;z=Z+1.9*(1-v/4.1);x=-5.0
                    while x<5.0:w=R.uniform(.16,.34);w=min(w,5.02-x);bloc_x=x+w/2;o=(bloc_x,s*(4.02-0-(4.02-v)) if 0 else s*v);V,F=_BL.setdefault((sap,sap,boi_,lie)[R.randrange(4)] if not(k and ns(x*.8,v+s)>.62) else mou,([],[]));n=len(V);y0=s*(v-.02);y1=s*(v+.30);z0=z+.09;z1=z+.09-.32*1.9/4.1+.035;V+=[(x+.01,y0,z0-.03),(x+w-.01,y0,z0-.03),(x+w-.01,y1,z1),(x+.01,y1,z1),(x+.01,y1,z1-.05),(x+w-.01,y1,z1-.05)];F+=[(n,n+1,n+2,n+3),(n+3,n+2,n+5,n+4)];x+=w
            box((0,0,.45),(9.8,7.9,.9),ngr,bv=0);mesh([(-4.95,-3.95,Z-.05),(4.95,-3.95,Z-.05),(4.95,0,Z+1.8),(-4.95,0,Z+1.8),(-4.95,3.95,Z-.05),(4.95,3.95,Z-.05)],[(0,1,2,3),(3,2,5,4)],boi_);bloc(0,0,Z+1.9,Z+2.03,10.1,.34,0,boi_);box((2.6,1.5,Z+1.7),(.95,.8,1.6),roc,bv=.06);[sph((2.6+U_(-.45,.45),1.5+U_(-.38,.38),Z+2.45),(.16,.14,.1),sto4,n=8) for _ in range(9)];cyl((2.6,1.5,Z+2.45),(2.6,1.5,Z+2.7),.2,.17,tc,n=16);cyl((2.6,1.5,Z+2.7),(2.6,1.5,Z+2.705),.13,.13,ngr,n=14)
            [box((x,-2.1,Z+1.02),(1.1,1.4,.06),cad,None,(.434,0,0),bv=.01) for x in((-2.6,-.9) if k==0 else (-2.6,))];[box((x,-2.12,Z+1.06),(.96,1.26,.03),vrr,None,(.434,0,0),bv=0) for x in((-2.6,-.9) if k==0 else (-2.6,))];parab(-3.9,1.9,Z+.9,2.4,.4);flush();rend('ch%d'%k,10.4,8.6,PX)
    if want('mq0'):# mosquee : cour de marbre a arcades, salle a coupoles, minaret carre
        T=(-.6,-2.6,4.0,2.6);socle(blc,T);para(9.9,7.9,Z,blc,.3,.3,blc);cour(*T,Z-.1,[mbr],blc,.52,lambda i,j:0)
        for i in range(9):
            t=-.35+i*.54
            for y in(-2.35,2.35):cyl((t,y,.1),(t,y,Z),.075,.065,mbr,n=12)
        for i in range(9):
            y=-2.3+i*.57
            for x in(-.4,3.8):cyl((x,y,.1),(x,y,Z),.075,.065,mbr,n=12)
        for s in(-1,1):[bloc(-.7+i*.21,s*2.55,Z+.02,Z+.12,.19,.62,0,vrt) for i in range(24)];[bloc(4.0 if s>0 else -.65,-2.2+i*.21,Z+.02,Z+.12,.62,.19,0,vrt) for i in range(22)]
        cyl((1.7,0,.12),(1.7,0,.42),.62,.62,mbr,n=8);cyl((1.7,0,.42),(1.7,0,.44),.5,.5,eau2,n=28)
        box((-2.9,0,Z+.3),(3.3,3.3,.6),blc,bv=.05);dome(-2.9,0,Z+.6,1.42,vrt,.8,20,None);[(box((-2.9+a,s*2.75,Z+.15),(1.5,1.5,.3),blc,bv=.04),dome(-2.9+a,s*2.75,Z+.3,.6,blc,.8)) for s in(-1,1) for a in(-.95,.95)]
        box((3.9,3.2,Z+1.4),(1.5,1.2,2.8),ivo,bv=.03);box((3.9,3.2,Z+2.85),(1.75,1.45,.14),blc,bv=.02);[box((3.9+a*.7,3.2+b*.56,Z+3.02),(.2,.2,.24),blc,bv=.02) for a in(-1,-.33,.33,1) for b in(-1,0,1) if abs(a)==1 or abs(b)==1];box((3.9,3.2,Z+3.2),(.7,.6,.6),ivo,bv=.02);dome(3.9,3.2,Z+3.5,.3,vrt,1.0);flush();rend('mq0',10.4,8.4,PX)
    if want('ks0'):# ksar : ghorfas autour de la cour
        box((0,0,.08),(11.4,9.9,.16),sab,bv=0);[voute(x0,x1,y,.62,1.0,(och,oc2,ter)[(i+(x0>0))%3],.75) or box(((x0+x1)/2,y,.5),(x1-x0,1.22,1.0),och,bv=.03) for i,y in enumerate([-3.7+q*1.24 for q in range(7)]) for x0,x1 in((-5.7,-3.6),(3.6,5.7))]
        def vv(x,y0,y1,r,z,m):
            N=20;V=[];F=[]
            for y in(y0,y1):
                for i in range(N+1):a=math.pi*i/N;V.append((x-math.cos(a)*r,y,z+math.sin(a)*r*.75))
            F=[(i,N+1+i,N+2+i,i+1) for i in range(N)];F.append(tuple(range(N+1)));F.append(tuple(range(2*N+1,N,-1)));mesh(V,F,m,None,True)
        for i in range(6):
            x=-3.0+i*1.2
            for y0,y1 in((-4.95,-2.95),(2.95,4.95)):vv(x,y0,y1,.6,1.0,(oc2,och,ter)[i%3]);box((x,(y0+y1)/2,.5),(1.18,y1-y0,1.0),och,bv=.03)
        [arche(x,s*2.95,-s*math.pi/2,.62,.95) for x in [-3.0+i*1.2 for i in range(6)] for s in(-1,1)];[arche(s*3.6,-2.4+q*1.24,math.pi if s>0 else 0,.62,.95) for q in range(5) for s in(-1,1)]
        palmier(1.6,.9,.1,.85,7);cyl((-.6,-.3,.1),(-.6,-.3,.6),.62,.6,sto4,n=26);cyl((-.6,-.3,.6),(-.6,-.3,.61),.46,.46,eau2,n=22);tapis(-1.9,1.5,.2,2.0,1.2,.1,2);tapis(-1.6,-1.7,.2,2.2,1.2,-.08,0);[jar(2.4+i*.45,-1.9,.16,.8) for i in range(3)];rocs(60,6.4,5.2,lambda x,y:.16);flush();rend('ks0',11.9,10.4,PX)
    if want('fo0'):# fort : remparts creneles, tours rondes, cour pavee
        st=sto4;box((0,0,.1),(9.4,9.4,.2),st,bv=0);sol(-3.2,-3.2,3.2,3.2,.24,.44,[sto4,bc2,sto4,pvt],lambda i,j:(i*3+j*2)%4)
        for s in(-1,1):box((0,s*4.0,1.0),(9.4,1.5,2.0),oc2,bv=.04);box((s*4.0,0,1.0),(1.5,6.6,2.0),oc2,bv=.04);sol(-4.3,s*4.0-.62,4.3,s*4.0+.62,2.05,.42,[bc2,sto4],lambda i,j:(i*2+j)%3%2);sol(s*4.0-.62,-3.2,s*4.0+.62,3.2,2.05,.42,[bc2,sto4],lambda i,j:(i*2+j)%3%2)
        crenel(9.5,9.5,2.0,oc2,.62)
        for a in(-1,1):
            for b in(-1,1):
                x,y=a*4.1,b*4.1;cyl((x,y,0),(x,y,2.7),1.08,1.0,oc2,n=40);cyl((x,y,2.7),(x,y,2.74),.86,.86,bc2,n=36);[box((x+.92*math.cos(i*math.tau/12),y+.92*math.sin(i*math.tau/12),2.9),(.2,.3,.42),oc2,None,(0,0,i*math.tau/12),bv=.03) for i in range(12)]
        cyl((0,0,.2),(0,0,.7),.75,.72,sto4,n=28);cyl((0,0,.7),(0,0,.72),.56,.56,eau2,n=24);box((-1.9,1.9,.75),(1.7,1.7,1.1),blc,bv=.04);dome(-1.9,1.9,1.3,.78,blc,.8);arbre(2.0,1.9,.2,.9);palmier(2.1,-1.8,.2,.6,4)
        for x in(-1.6,1.6):cyl((x-.1,-3.7,2.25),(x+.0,-4.75,2.4),.14,.11,noi,n=16);[cyl((x+s*.22,-3.95,2.22),(x+s*.28,-3.95,2.22),.2,.2,boi_,n=18) for s in(-1,1)]
        cyl((4.1,4.1,2.7),(4.1,4.1,5.0),.045,.035,boi_,n=8);mesh([(4.12,4.1,4.9),(5.0,4.0,4.8),(5.0,4.05,4.3),(4.12,4.1,4.35)],[(0,1,2,3)],rge);[jar(-2.6+i*.5,-2.6,.2,.85) for i in range(4)];flush();rend('fo0',10.4,10.4,PX)
for k in range(8):
    if want('md%d'%k):rr.seed(70+k);md(k)
for k in range(2):
    if want('co%d'%k):cob(k)
    if want('hg%d'%k):hg(k)
    if want('ml%d'%k):ml(k)
for k in range(4):
    if want('im%d'%k):im(k)
autres();print('OK17')
