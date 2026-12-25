# v3.99 — habitants vus du ciel (jebba et chechia, safsari, hijab, agriculteur, jeunes...) : 8 pas de marche + debout + assis + scooter. python3 pop.py noms|all spp
import sys,math,random
AR=sys.argv[1:];NM='pop';SEED=1
_s=open('prest8.py').read();_h=_s[_s.index("src=open('real9.py')"):_s.index("def tanit(")];exec(_h.replace('[\'prest6.py\',','[\'prest6.py\','))
if AR[0]=='all':only=None
light(3.4,(1,.96,.88),1.15);so.rotation_euler=(-.42,.42,0)
sk=[mat('sk%d'%i,c,.55,bump=.12,bs=60,var=.12,vs=9) for i,c in enumerate((0xc98d62,0xb0744a,0xdba67c,0x8f5a38))];ch_n=mat('ch_n',0x15100c,.6,bump=1.4,bs=90,var=.3,vs=30);ch_g=mat('ch_g',0x8c8880,.7,bump=1.4,bs=90,var=.3,vs=30);ch_m=mat('ch_m',0x3a2416,.6,bump=1.4,bs=90,var=.3,vs=30)
def tis(n,c,c2=None,b=.9,bs=11):return mat(n,c,.88,bump=b,bs=bs,var=.28,vs=4,c2=c2)
jean=tis('jean',0x2c3f5e,0x1c2a42);noi_=tis('noi_',0x1c1c20,0x101012);kaki=tis('kaki',0x8c7a56,0x6a5a3c);bas=mat('bas',0xe8e6e0,.6,bump=.2);cuir=mat('cuir',0x3c2415,.5,bump=.3,bs=30);chec=mat('chec',0xa81c1c,.85,bump=.5,bs=60,var=.2,vs=9);pail=mat('pail',0xd8b870,.8,bump=1.2,bs=50,var=.35,vs=12,c2=0xa88440);osier=mat('osier',0xb08a4c,.8,bump=1.4,bs=40,var=.4,vs=14,c2=0x7a5a2c);cream=tis('cream',0xeee4cc,0xcabd9c,1.3,8)
P=dict(
 jebba=dict(top=tis('t0',0xcfc4a8,0xa89c80),robe=.98,sk=0,hair=ch_g,hat='chech',sl=1),
 jeune=dict(top=tis('t1',0xb02a26,0x8a1c1a),leg=jean,sk=1,hair=ch_n),
 safsari=dict(top=cream,robe=1,sk=2,hat='safsari',sl=1),
 hijab=dict(top=tis('t3',0x2a6a70,0x1c4c52),robe=1,sk=2,hat='hijab',hc=tis('h3',0xe0c8b4,0xc0a48c),sl=1),
 robe=dict(top=tis('t4',0xc0603c,0x9a4428),robe=.72,sk=2,hair=ch_m,long=1,bag='sac'),
 fellah=dict(top=tis('t5',0x2c4a7c,0x1e3458),leg=tis('l5',0x2c4a7c,0x1e3458),sk=3,hair=ch_g,hat='paille',bag='couffin',sl=1),
 chemise=dict(top=tis('t6',0xf0eee8,0xccd0d4),leg=noi_,sk=0,hair=ch_n,sl=1,bag='serv'),
 gamin=dict(top=tis('t7',0xe8e8e8,0xc8c8c8),stripe=chec,leg=tis('l7',0xb02424),sk=1,hair=ch_n,s=.80),
 tourist=dict(top=tis('t8',0x3c7a54,0x285a3c),leg=kaki,sk=2,hair=ch_m,hat='cap',bag='dos'),
 noire=dict(top=tis('t9',0x24222a,0x16141a),robe=1,sk=0,hat='hijab',hc=tis('h9',0xa8463c,0x84342c),sl=1,bag='sac'))
def seg(a,b,r0,r1,m,par):cyl(a,b,r0,r1,m,par,n=14);sph(b,(r1,r1,r1),m,par,n=12)
def perso(n,mode,ph=0):# regarde vers +X
    d=P[n];s=d.get('s',1);g=empty('p',(0,0,0));g.scale=(s,s,s);skm=sk[d['sk']];top=d['top'];leg=d.get('leg',skm if d.get('robe') and d['robe']<.9 else noi_);w=math.sin(ph*math.tau);sit=mode in('sit','ride');zb=-.42 if sit else .03*math.cos(ph*2*math.tau)*(mode=='walk');A=.35 if mode=='walk' else 0
    hip=.92+zb
    for sd in(-1,1):
        a=A*w*sd;y=sd*.095
        if sit:kn=(.42,y*1.7,hip-.02);an=(.44,y*1.7,hip-.45)
        else:kn=(math.sin(a)*.44+.03,y,hip-.44*math.cos(a));b=a-(.55*max(0,-math.cos(ph*math.tau+(0 if sd>0 else math.pi)))if mode=='walk' else 0);an=(kn[0]+math.sin(b)*.43,y,kn[2]-.43*math.cos(b))
        if d.get('robe',0)<.9 or sit:seg((0,y,hip),kn,.085,.062,leg,g);seg(kn,an,.06,.045,leg if d.get('robe',0)==0 else skm,g)
        o=sph((an[0]+.07,y if not sit else y*1.7,an[2]-.03),(.135,.052,.045),cuir if n not in('jeune','gamin','tourist') else bas,g,n=14)
    if d.get('robe'):# jupe ou tunique : cloche plissee
        L=d['robe']*(.88 if not sit else .5);N=48;K=9;V=[];F=[]
        for k in range(K):
            t=k/(K-1)
            for i in range(N):
                q=i/N*math.tau;pl=1+.05*t*math.sin(q*9+n.__len__())+.03*t*math.sin(q*17+2);r=.155+.13*t;x=math.cos(q)*r*pl*(1+abs(A)*.42*t*abs(w)*(1 if True else 0))+(.05*w*t*math.sin(q))+(.34*t*(math.cos(q)>0) if sit else 0);y=math.sin(q)*(r+.045*(1-t))*pl;V.append((x,y,hip+.06-L*t*(1 if not sit else 1)))
        for k in range(K-1):
            for i in range(N):F.append((k*N+i,k*N+(i+1)%N,(k+1)*N+(i+1)%N,(k+1)*N+i))
        mesh(V,F,top,g,True)
    tz=hip+.04;sph((0,0,tz+.07),(.125,.165,.14),top if d.get('robe') else leg,g,n=22);sph((.005,0,tz+.26),(.125,.175,.23),top,g,n=26);sph((-.005,0,tz+.40),(.115,.205,.115),top,g,n=26)
    if d.get('stripe'):[sph((.0,y,tz+.33),(.131,.028,.2),d['stripe'],g,n=14) for y in(-.1,0,.1)]
    sh=tz+.42
    for sd in(-1,1):
        a=-A*w*sd*1.05+(.06 if mode=='std' else 0);ys=sd*.215;m2=top if d.get('sl') else skm
        if mode=='ride':el=(.17,sd*.31,sh-.2);ha=(.44,sd*.27,sh-.2)
        elif mode=='sit':el=(.10,sd*.29,sh-.26);ha=(.33,sd*.16,sh-.32)
        else:el=(math.sin(a)*.27,sd*.265,sh-.27*math.cos(a));ha=(el[0]+math.sin(a+.35)*.25,sd*.255,el[2]-.25*math.cos(a+.35))
        sph((0,ys*.93,sh-.01),(.08,.078,.08),top,g,n=16);mid=tuple(p*.5+q*.5 for p,q in zip((0,ys,sh),el));seg((0,ys,sh),mid,.066,.06,top,g);seg(mid,el,.055,.048,m2,g);seg(el,ha,.05 if d.get('sl') else .044,.034 if not d.get('robe') or not d.get('sl') else .055,m2,g);sph((ha[0]+.02,ha[1],ha[2]-.03),(.045,.032,.055),skm,g,n=12)
        if sd<0 and mode in('walk','std'):
            if d.get('bag')=='couffin':cyl((ha[0],ha[1]-.03,ha[2]-.42),(ha[0],ha[1]-.03,ha[2]-.12),.13,.2,osier,g,n=26);[sph((ha[0]+math.cos(i)*.1,ha[1]-.03+math.sin(i)*.1,ha[2]-.11),(.06,.06,.06),(ora,pim)[i%2],g,n=10) for i in range(6)]
            if d.get('bag')=='sac':box((ha[0]-.02,ha[1]-.05,ha[2]-.22),(.28,.10,.22),cuir,g,bv=.04)
            if d.get('bag')=='serv':box((ha[0],ha[1]-.04,ha[2]-.24),(.40,.09,.28),cuir,g,bv=.02)
    if d.get('bag')=='dos':box((-.17,0,sh-.14),(.17,.29,.42),mat('sacd',0x4a3a6a,.8,bump=.6,bs=20,var=.3),g,None if False else (0,0,0),.06);box((-.27,0,sh-.2),(.06,.2,.2),mat('sacd2',0x2c2440,.8),g,bv=.03)
    cyl((0,0,sh+.04),(.01,0,sh+.15),.055,.05,skm,g,n=16);hz=sh+.235;sph((.012,0,hz),(.098,.077,.115),skm,g,n=26);sph((.108,0,hz-.015),(.022,.014,.02),skm,g,n=10);[sph((.0,y,hz-.01),(.02,.014,.03),skm,g,n=10) for y in(-.078,.078)]
    if d.get('hair'):
        sph((-.018,0,hz+.028),(.102,.086,.105),d['hair'],g,n=26)
        if d.get('long'):sph((-.085,0,hz-.09),(.07,.10,.19),d['hair'],g,n=22)
    h=d.get('hat')
    if h=='chech':cyl((-.012,0,hz+.045),(-.014,0,hz+.155),.099,.088,chec,g,n=34);sph((-.014,0,hz+.155),(.088,.088,.012),chec,g,n=26);cyl((-.014,0,hz+.16),(-.075,.03,hz+.165),.006,.006,noi_,g,n=6);cyl((-.075,.03,hz+.165),(-.11,.04,hz+.09),.012,.018,noi_,g,n=8)
    if h=='paille':
        N=56;V=[];F=[];Q=[(.0,.17),(.075,.165),(.105,.13),(.112,.05),(.18,.03),(.255,.015),(.27,.0)]
        for r,z in Q:
            for i in range(N):q=i/N*math.tau;V.append((math.cos(q)*r-.01,math.sin(q)*r,hz+z+.012*math.sin(q*2)*(r>.15)))
        for k in range(len(Q)-1):
            for i in range(N):F.append((k*N+i,k*N+(i+1)%N,(k+1)*N+(i+1)%N,(k+1)*N+i))
        mesh(V,F,pail,g,True);torus((-.01,0,hz+.062),.112,.012,chec,g)
    if h=='cap':sph((-.005,0,hz+.045),(.104,.089,.085),chec,g,n=26);box((.125,0,hz+.045),(.12,.135,.012),chec,g,bv=.005)
    if h in('hijab','safsari'):
        c_=d.get('hc',cream);sph((-.02,0,hz+.012),(.112,.098,.125),c_,g,n=28);sph((-.03,0,sh+.02),(.15,.20,.10),c_,g,n=28);sph((-.1,0,sh+.0),(.07,.13,.16),c_,g,n=20)
        if h=='safsari':# grand voile ivoire drape de la tete aux genoux
            N=60;K=12;V=[];F=[]
            for k in range(K):
                t=k/(K-1);rx=.035+.232*t**.42;ry=.03+.26*t**.42;z=hz+.145-(1.18 if not sit else .72)*t
                for i in range(N):q=i/N*math.tau;pl=1+(.02+.055*t)*math.sin(q*7+t*2.5)+.03*t*math.sin(q*13);front=max(0,math.cos(q));V.append((math.cos(q)*rx*pl*(1-.32*front*(t<.25))-.03,math.sin(q)*ry*pl,z))
            for k in range(K-1):
                for i in range(N):F.append((k*N+i,k*N+(i+1)%N,(k+1)*N+(i+1)%N,(k+1)*N+i))
            mesh(V,F,cream,g,True)
C=sc.cycles
for n in P:
    if not want(n):continue
    for f in range(8):perso(n,'walk',f/8);rend('po_%s_%d'%(n,f),1.28,1.28,112,0,0)
    perso(n,'std');rend('po_%s_8'%n,1.28,1.28,112,0,0);perso(n,'sit');rend('po_%s_9'%n,1.28,1.28,112,0,0);perso(n,'ride');rend('po_%s_10'%n,1.28,1.28,112,0,0)
print('OKP')
