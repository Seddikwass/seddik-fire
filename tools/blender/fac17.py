# v4.10 — facades tunisiennes refaites : 4 familles x 6 travees + portails. python3 fac17.py spp [noms]
import sys
_t=open('fac9.py').read();ON=sys.argv[2].split(',') if len(sys.argv)>2 else None
exec(_t[:_t.index("for t in 'abcm':")])
want=lambda n:ON is None or n in ON
PX=96
bl=mat('bl17',0x1f5fa8,.42,bump=.25,bs=18,var=.3,vs=4,c2=0x174880,coat=.25);bl2=mat('bl27',0x2f78c0,.45,bump=.2,bs=18,var=.2,vs=4,coat=.2);wt=mat('wt17',0xf4f1ea,.85,bump=.35,bs=9,var=.12,vs=1.2,c2=0xdcd6c8);st=mat('st17',0xd8c69c,.85,bump=.7,bs=12,var=.35,vs=2.4,c2=0xb09a6c);clo=mat('clo17',0x14120f,.4,.7);lt=mat('lt17',0xc89a3a,.25,1);oc=mat('oc17',0xd2a45e,.9,bump=.6,bs=10,var=.35,vs=1.6,c2=0xa87c40);gl2=mat('gl17',0x6f93a8,.06,.1,coat=1,var=.4,vs=1.1,c2=0x38566c);alu=mat('alu17',0xb8bcc0,.3,.8);feu=mat('feu17',0x3f7030,.6,var=.4,vs=9,bump=.5);bou_=mat('bou17',0xc02a80,.6,var=.3,vs=9);tct=mat('tct17',0xb05a34,.85,bump=.4,bs=16,var=.3,vs=5);zz=[mat('zz%d'%i,c,.25,coat=.5) for i,c in enumerate((0x1f5fa8,0xf0ece2,0xd8a23c,0x2a7a58))];tis=[mat('tis%d'%i,c,.95,bump=.5,bs=8) for i,c in enumerate((0xc03028,0xf0ece2,0x2f6ab0,0xd8a23c,0x3f8a58))]
def arc(x,z,w,h,m,d=.16,y=-.07,ep=.13,n=22,outre=.0):# encadrement en arc outrepasse
    r=w/2;P=[(x-r,z)]+[(x-math.cos(i/n*(math.pi+2*outre)-outre)*r*(1.0 if not outre else 1.04),z+h-r+math.sin(i/n*(math.pi+2*outre)-outre)*r) for i in range(n+1)]+[(x+r,z)]
    for (a,b),(c_,e) in zip(P,P[1:]):
        L=math.hypot(c_-a,e-b);box(((a+c_)/2,y,(b+e)/2),(L+ep*.45,d,ep),m,None,(0,-math.atan2(e-b,c_-a),0),bv=.012)
def trou(p,x,z0,w,h,arq,fond=None,Yf=.26):# mur perce, fond en retrait
    N=20;X=2.7;r=w/2;I=[(x-r,z0),(x+r,z0)];
    if arq:I+=[(x+math.cos(math.pi*i/N)*r,z0+h-r+math.sin(math.pi*i/N)*r) for i in range(N+1)]
    else:I+=[(x+r,z0+h),(x-r,z0+h)]
    Y=-.05;D=.3;V=[];F=[]
    def q(*p):n=len(V);V.extend(p);F.append(tuple(range(n,n+len(p))))
    xl,xr,zt=x-r,x+r,z0+h
    q((-X,Y,-.6),(xl,Y,-.6),(xl,Y,H_+.6),(-X,Y,H_+.6));q((xr,Y,-.6),(X,Y,-.6),(X,Y,H_+.6),(xr,Y,H_+.6))
    if z0>-.4:q((xl,Y,-.6),(xr,Y,-.6),(xr,Y,z0),(xl,Y,z0));q((xl,Y,z0),(xr,Y,z0),(xr,D,z0),(xl,D,z0))
    zs=zt-r if arq else zt
    q((xl,Y,z0),(xl,D,z0),(xl,D,zs),(xl,Y,zs));q((xr,Y,z0),(xr,Y,zs),(xr,D,zs),(xr,D,z0))
    if arq:
        A=[(x-math.cos(math.pi*i/N)*r,zs+math.sin(math.pi*i/N)*r) for i in range(N+1)]
        for (a,c),(e,f) in zip(A,A[1:]):q((a,Y,c),(e,Y,f),(e,Y,H_+.6),(a,Y,H_+.6));q((a,Y,c),(a,D,c),(e,D,f),(e,Y,f))
    else:q((xl,Y,zt),(xr,Y,zt),(xr,Y,H_+.6),(xl,Y,H_+.6));q((xl,Y,zt),(xl,D,zt),(xr,D,zt),(xr,Y,zt))
    mesh(V,F,p)
    if fond:box((x,Yf,z0+h/2),(w+.3,.04,h+.3),fond,bv=0)
def vitre(x,z0,w,h,m,c=2,r=2):
    [box((x-w/2+w*i/c,.17,z0+h/2),(.05,.06,h),m,bv=.004) for i in range(c+1)];[box((x,.17,z0+h*j/r),(w,.06,.05),m,bv=.004) for j in range(r+1)]
def grille(x,z0,w,h,m,bomb=.26):# fer forge bleu de Sidi Bou Said, bombe en bas, volutes
    n=int(w/.13)
    for i in range(n+1):
        X=x-w/2+i*w/n;pr=None
        for k in range(9):
            t=k/8;q=(X,-.10-bomb*math.sin(min(1,(1-t)*1.6)*math.pi)**1.0*(1 if t<1 else 0),z0+t*h)
            if pr:cyl(pr,q,.014,.014,m,n=6)
            pr=q
    for t in(.02,.33,.66,.98):y=-.10-bomb*math.sin(min(1,(1-t)*1.6)*math.pi);box((x,y-.01,z0+t*h),(w+.04,.03,.035),m,bv=.004)
    for i in range(int(w/.26)):
        for s in(-1,1):torus((x-w/2+.13+i*w/int(w/.26)+s*.045*0,-.12-bomb*.55,z0+h*.5+s*.07),.055,.010,m,rot=(math.pi/2,0,0),a=18,b=6)
def fleurs(x,y,z,w,m2=bou_,n=26):
    box((x,y,z),(w,.2,.17),tct,bv=.02);R=random.Random(int(x*100+z*10+7))
    for i in range(n):
        for m,r in((feu,.055),(m2,.035)):sph((x+R.uniform(-w/2,w/2),y+R.uniform(-.13,.09),z+R.uniform(.09,.26)-(.18 if R.random()<.25 else 0)),(r*R.uniform(.8,1.4),r,r*R.uniform(.7,1.2)),m,n=8)
def mouch(x,z,w,h,m):# moucharabieh (gannaria) en bois ajoure sur consoles
    box((x,-.30,z-h/2-.04),(w+.14,.62,.09),m,bv=.015);box((x,-.30,z+h/2+.04),(w+.2,.68,.09),m,bv=.015);[box((x+s*w*.36,-.24,z-h/2-.2),(.09,.4,.24),m,bv=.03) for s in(-1,1)]
    box((x,-.24,z),(w-.06,.34,h-.02),clo,bv=0);[box((x+s*w/2,-.5,z),(.07,.09,h),m,bv=.01) for s in(-1,1)];[box((x+q*w/6,-.51,z),(.05,.07,h),m,bv=.008) for q in(-1,1)]
    n=int(w/.075);k=int(h/.075)
    for i in range(-k,n):
        for s in(1,-1):
            a=max(0,i if s>0 else i);u0=max(0,i);v0=u0-i;u1=min(n,i+k);v1=u1-i
            if u1-u0<1:continue
            X=lambda u:x-w/2+u*w/n if s>0 else x+w/2-u*w/n;Z_=lambda v:z-h/2+v*h/k;cyl((X(u0),-.52,Z_(v0)),(X(u1),-.52,Z_(v1)),.011,.011,m,n=5)
    box((x,-.52,z+h*.02),(w,.06,.06),m,bv=.01)
    # petit toit de tuiles vertes
    [cyl((x-w/2-.05+i*.11,-.70,z+h/2+.06),(x-w/2-.05+i*.11,-.02,z+h/2+.24),.055,.055,zz[3],n=10) for i in range(int((w+.2)/.11))]
def lanterne(x,z,m=clo):cyl((x,-.04,z+.24),(x,-.24,z+.24),.014,.014,m,n=6);cyl((x,-.24,z-.12),(x,-.24,z+.14),.05,.075,mat('lum17',0xffd890,.3,emit=0xffc060,es=1.2),n=6);cyl((x,-.24,z+.14),(x,-.24,z+.25),.09,.01,m,n=6);cyl((x,-.24,z-.15),(x,-.24,z-.12),.06,.06,m,n=6)
def frise(z,h=.16,k=0):
    n=int(5.4/h);[box((-2.7+(i+.5)*h,-.06,z),(h*.95,.03,h*.95),zz[(1,0)[i%2] if k==0 else i%4],bv=.004) for i in range(n)];[box((-2.7+(i+.5)*h,-.08,z),(h*.42,.012,h*.42),zz[(0,2)[i%2] if k==0 else (i+2)%4],None,(0,.785,0),bv=0) for i in range(n)]
def linge(z,x0=-1.6,x1=1.6):
    cyl((x0,-.5,z),(x1,-.5,z),.008,.008,clo,n=5);[cyl((x,-.03,z),(x,-.5,z),.015,.015,clo,n=5) for x in(x0,x1)];x=x0+.15;i=0
    while x<x1-.35:w=rr.uniform(.24,.42);h=rr.uniform(.34,.56);box((x+w/2,-.5,z-h/2),(w,.02,h),tis[i%5],None,(rr.uniform(-.06,.06),0,0),bv=.006);x+=w+.06;i+=1
def porte(x,w,h,m,frm,ouv=1):# portail cloute, vantaux ouverts contre le mur
    trou(P_,x,-.5,w,h+.5,1,ngr17,1.2);arc(x,-.2,w+.18,h+.2+.10,frm,.2,-.09,.2);arc(x,-.2,w+.52,h+.2+.28,zz[0] if frm is st else st,.1,-.06,.08)
    for s in(-1,1):
        X=x+s*(w/2+.26+w/4*.94);box((X,-.13,h*.44),(w/2*.94,.07,h*.98),m,bv=.015);[box((X,-.18,h*(.06+.88*q)),(w/2*.9,.02,.05),m,bv=.006) for q in(0,.5,1)]
        for i in range(5):
            for j in range(9):
                a=w/2*.94;u=X-a/2+(i+.5)*a/5;v=h*(.02)+(j+.5)*h*.92/9
                if (i+j)%2==0 or j in(0,8) or i in(0,4):sph((u,-.185,v),(.028,.022,.028),clo if m is not wt else lt,n=10)
        torus((X-s*w*.12,-.21,h*.52),.07,.014,lt,rot=(math.pi/2,0,0),a=20,b=8)
ngr17=mat('ngr17',0x0c0a08,.9)
def enseigne(x,z,w,m):box((x,-.12,z),(w,.12,.3),m,bv=.02);[box((x-w*.36+i*w*.12,-.19,z),(w*.075,.02,.13),wt,bv=.004) for i in range(7)]
def store(x,z,w,a,b):
    n=int(w/.2)
    for i in range(n):x0,x1=x-w/2+i*w/n,x-w/2+(i+1)*w/n;m=tis[a] if i%2 else tis[b];mesh([(x0,-.06,z+.3),(x1,-.06,z+.3),(x1,-.62,z),(x0,-.62,z),(x0,-.63,z-.12),((x0+x1)/2,-.63,z-.17),(x1,-.63,z-.12)],[(0,1,2,3),(3,2,6,5,4)],m)
def tr(t,k):
    global P_
    P_=dict(a=wt,b=pl['b'],c=oc,m=pl['m'])[t]
    if t=='a':
        if k==0:trou(P_,0,.62,.95,1.15,1,vt);vitre(0,.62,.95,1.0,bl,2,2);arc(0,.62,1.02,1.2,st,.14,-.06,.12);grille(0,.60,1.12,1.02,bl);box((0,-.12,.52),(1.3,.3,.08),st,bv=.02)
        elif k==1:box((0,.0,H_/2),(5.4,.1,H_+1.2),P_,bv=0);mouch(0,1.12,1.5,1.12,bl);lanterne(1.55,1.25)
        elif k==2:trou(P_,0,.5,.95,1.2,0,vt);vitre(0,.5,.95,1.2,wt,2,3);[box((s*.74,-.09,1.1),(.48,.06,1.2),bl,bv=.01) or [box((s*.74,-.13,.58+j*.105),(.38,.02,.075),bl2,None,(.5,0,0),bv=0) for j in range(11)] for s in(-1,1)];fleurs(0,-.2,.4,1.25);arc(0,1.72,1.3,.0+.66,st,.1,-.06,.08) if 0 else 0
        elif k==3:box((0,.0,H_/2),(5.4,.1,H_+1.2),P_,bv=0);frise(.34,.18,0);lanterne(-.9,1.25);[box((.5+i*.5,-.055,1.5),(.13,.02,.3),clo,bv=.01) for i in range(3)];[arc(.5+i*.5,1.36,.2,.36,bl,.06,-.06,.05) for i in range(3)]
        elif k==4:trou(P_,-.5,.7,.8,.95,1,vt);vitre(-.5,.7,.8,.8,bl,2,2);arc(-.5,.7,.88,1.0,bl,.12,-.06,.1);box((-.5,-.1,.62),(1.1,.26,.07),st,bv=.02);acu(1.2,1.3);tuf_(1.7)
        else:trou(P_,0,.5,1.0,1.25,1,vt);vitre(0,.5,1.0,1.1,bl,2,2);arc(0,.5,1.08,1.3,st,.14,-.06,.13);box((0,-.4,.36),(2.2,.8,.12),wt,bv=.02);[cyl((-1.05+i*.15,-.76,.42),(-1.05+i*.15,-.76,.98),.014,.014,bl,n=6) for i in range(15)];box((0,-.76,1.0),(2.16,.05,.05),bl,bv=.01);[torus((-.9+i*.3,-.77,.7),.09,.012,bl,rot=(math.pi/2,0,0),a=20,b=6) for i in range(7)];fleurs(-.7,-.55,.5,.5);fleurs(.7,-.55,.5,.5,tct)
    elif t=='b':
        if k==0:trou(P_,0,.45,1.5,1.35,0,vt);vitre(0,.45,1.5,1.35,wt,3,2);box((0,-.09,.4),(1.8,.24,.09),wt,bv=.02);box((0,-.08,1.88),(1.8,.18,.12),wt,bv=.02);[box((s*.98,-.08,1.1),(.42,.05,1.35),gw,bv=.01) or [box((s*.98,-.115,.5+j*.105),(.34,.02,.075),gw,None,(.5,0,0),bv=0) for j in range(12)] for s in(-1,1)]
        elif k==1:trou(P_,-.5,.5,1.1,1.25,0,vt);vitre(-.5,.5,1.1,1.25,alu,2,1);box((-.5,-.05,1.62),(1.16,.1,.3),alu,bv=.02);[box((-.5,-.1,1.05+j*.06),(1.06,.02,.05),alu,bv=.004) for j in range(8)];acu(1.3,1.2);parab17(1.3,.35)
        elif k==2:trou(P_,0,.28,1.4,1.6,0,vt);vitre(0,.28,1.4,1.6,alu,2,2);box((0,-.5,.18),(3.2,1.0,.14),pl['b'],bv=.02);[box((0,-.96,.3+j*.12),(3.1,.02,.03),alu,bv=0) for j in range(5)];[cyl((-1.5+i*.75,-.96,.24),(-1.5+i*.75,-.96,.86),.02,.02,alu,n=8) for i in range(5)];linge(1.55);fleurs(1.1,-.8,.32,.6)
        elif k==3:box((0,.0,H_/2),(5.4,.1,H_+1.2),P_,bv=0);pipe(-1.7);pipe(-1.5);box((1.0,-.12,.75),(.6,.16,.8),alu,bv=.02);[box((1.0,-.21,.5+j*.09),(.4,.01,.04),clo,bv=0) for j in range(4)];[cyl((-2.6,-.08,1.75-.02*k_),(2.6,-.08,1.6-.03*k_),.012,.012,clo,n=5) for k_ in range(3)]
        elif k==4:trou(P_,0,.1,2.6,1.35,0,gl2);vitre(0,.1,2.6,1.35,alu,3,1);store(0,1.45,3.0,0,1);enseigne(0,1.95,2.6,tis[4]);[box((-.9+i*.45,.1,.35),(.3,.2,.3),tis[(i*2)%5],bv=.02) for i in range(5)]
        else:box((0,.05,H_/2),(5.4,.04,H_+1.2),gl2,bv=0);[box((-2.7+i*.77,-.0,H_/2),(.07,.1,H_+1.2),alu,bv=.006) for i in range(8)];[box((0,-.01,z),(5.4,.09,.07),alu,bv=.006) for z in(.0,1.05,2.1)]
    elif t=='c':
        def briq(z,n=2):[box((-2.7+(i+.5)*.17,-.07-.03*((i//2)%2),z+j*.075),(.155,.08,.06),oc if (i//2+j)%2 else st,bv=.006) for i in range(32) for j in range(n)]
        if k==0:trou(P_,0,.75,.8,.9,1,vt);[cyl((-.36+i*.12,-.02,.75),(-.36+i*.12,-.02,1.6),.016,.016,rl,n=6) for i in range(7)];arc(0,.75,.86,.95,st,.14,-.06,.11);briq(1.92,3);briq(.22,2)
        elif k==1:trou(P_,-.3,.7,.9,.95,0,vt);[box((-.3+s*.23,-.02,1.17),(.42,.05,.92),ww,bv=.01) for s in(-1,1)];[box((-.3,-.06,.8+j*.24),(.86,.02,.05),ww,bv=0) for j in range(4)];[box((x,-.16,1.92),(.15,.5,.15),ww,bv=.04) for x in(-1.9,-1.1,-.3,.5,1.3,2.1)];lanterne(1.2,1.1)
        elif k==2:box((0,.0,H_/2),(5.4,.1,H_+1.2),P_,bv=0);[box((-1.2+i*.6+((j%2)*.3),-.08,.6+j*.26),(.26,.08,.13),st,bv=.01) for i in range(5) for j in range(5)];briq(1.98,2)
        elif k==3:box((0,.0,H_/2),(5.4,.1,H_+1.2),P_,bv=0);[box((x,-.16,1.85),(.15,.5,.15),ww,bv=.04) for x in(-1.9,-1.1,-.3,.5,1.3,2.1)];briq(.3,3)
        elif k==4:[trou(P_,0,.95,.5,.55,1,vt)];arc(0,.95,.56,.6,wt,.1,-.06,.1);[torus((-1.3,-.16,1.1),.24,.035,mat('os17',0xb8904a,.9,bump=1,bs=40),rot=(math.pi/2,0,0),a=30,b=8)];[box((1.2,-.1,1.05),(.8,.03,1.0),tis[0],bv=.01)]+[box((1.2,-.125,.68+j*.18),(.78,.012,.07),tis[(1,3)[j%2]],bv=0) for j in range(5)];briq(1.95,2)
        else:trou(P_,0,.7,1.1,1.0,1,vt);vitre(0,.7,1.1,.85,ww,3,2);arc(0,.7,1.18,1.05,st,.16,-.07,.14);briq(1.95,2);fleurs(0,-.16,.58,1.1,tct)
    else:
        if k in(0,4):trou(P_,0,.7,1.1,.8,0,vt);[cyl((-.48+i*.12,-.04,.7),(-.48+i*.12,-.04,1.5),.018,.018,rl,n=6) for i in range(9)];box((0,-.1,.62),(1.4,.26,.09),bet17,bv=.02);box((0,-.12,1.6),(1.5,.3,.09),bet17,bv=.02)
        elif k==1:box((0,.0,H_/2),(5.4,.1,H_+1.2),P_,bv=0);acu(1.0,1.2);pipe(-1.4);box((-.4,-.1,1.0),(.5,.12,.6),pl['m'],bv=.02)
        elif k==2:trou(P_,0,1.15,1.8,.34,0,vt);box((0,-.16,1.6),(2.2,.36,.12),bet17,bv=.02);[box((-1.0+i*.42,-.18,.18+j*.2),(.4,.26,.18),mat('sc17',0xb8a274,1,bump=1,bs=30,var=.3,vs=4),bv=.08,seg=4) for i in range(6) for j in range(3)]
        else:box((0,.0,H_/2),(5.4,.1,H_+1.2),P_,bv=0);box((0,-.055,1.1),(1.1,.02,.7),wt,bv=0);[box((0,-.07,.86+i*.24),(1.1,.01,.12),tis[0],bv=0) for i in range(3)];pipe(1.8)
    if t in 'ab' and k!=5 or t=='a':box((0,-.06,.02),(5.4,.05,.16 if t=='b' else .10),pl['b'] if t=='b' else bl,bv=.01)
    rend('g_%s%d'%(t,k),W_,H_,PX,math.pi/2,H_/2)
bet17=mat('bet17',0xa8a498,.95,bump=.6,bs=14,var=.3,vs=2)
def tuf_(x):cyl((x,-.1,-.1),(x,-.1,H_+.1),.04,.04,wt,n=10)
def parab17(x,z):sph((x,-.35,z),(.3,.09,.3),wt,n=24,rot=(.3,0,.4));cyl((x,-.05,z),(x,-.3,z),.03,.03,clo,n=6)
def por(t):
    global P_
    P_=dict(a=wt,b=pl['b'],c=oc,m=pl['m'])[t]
    porte(0,1.35,1.62,dict(a=bl,b=ww,c=ww,m=gw)[t],dict(a=st,b=wt,c=st,m=bet17)[t]);box((0,-.2,-.02),(2.0,.4,.1),st,bv=.02)
    if t=='a':frise(1.98,.16,1);lanterne(1.95,1.35);lanterne(-1.95,1.35)
    if t=='c':[box((x,-.16,1.95),(.15,.5,.15),ww,bv=.04) for x in(-1.9,-1.1,-.3,.5,1.3,2.1)]
    if t=='b':enseigne(0,1.95,2.0,tis[2])
    rend('g_d%s'%t,W_,H_,PX,math.pi/2,H_/2)
for t in 'abcm':
    for k in range(6):
        if want('g_%s%d'%(t,k)) and not(t=='m' and k>3):tr(t,k)
    if want('g_d'+t):por(t)
print('OKG')
