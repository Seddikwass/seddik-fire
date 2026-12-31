# v4.14 — parachute du joueur, caleches, trains, mosaiques, tentes, bassins, dolmens, rails, gare. python3 prest23.py all|noms spp
_p1=open('prest21.py').read();exec(_p1[:_p1.rindex("\nif __name__")])
def coffre_aile(k):# aile de parachute a neuf caissons gonfles, vue du dessus (avant = +x, envergure selon y)
    A,B=((toi[0],toi[1]),(toi[2],toi[1]),(toi[4],tl[3]))[k];N=9;W=8.4;C=2.9;M=8;K=14;V=[];F=[];nu=N*M
    for s in(0,1):
        for i in range(nu+1):
            y=-W/2+W*i/nu;q=abs(math.sin(i/M*math.pi));arc=-.085*y*y
            for j in range(K+1):
                t=j/K;x=C*(.5-t)*(1-.05*(abs(y)/(W/2))**4);e=(1-(2*abs(t-.32)/(1.36 if t>.32 else .64))**2.2);z=arc+(.34*max(0,e)*(.62+.38*q) if s==0 else -.03);V.append((x+.05*q*(1-t),y,z))
    n1=(nu+1)*(K+1)
    for s in(0,1):
        for i in range(nu):
            for j in range(K):a=s*n1+i*(K+1)+j;f=(a,a+K+1,a+K+2,a+1);F.append(f if s==0 else f[::-1])
    o=mesh(V,F,A,None,True);o.data.materials.append(B);o.data.materials.append(jn)
    for p in o.data.polygons:
        i=(p.index//K)%nu;j=p.index%K;p.material_index=1 if (i//M)%2 else 0
        if j==K-1 or j==0:p.material_index=0 if (i//M)%2 else 1
    for i in range(N+1):
        y=-W/2+W*i/N;P=[(C*(.5-t)*(1-.05*(abs(y)/(W/2))**4),y,-.085*y*y+.34*.62*max(0,1-(2*abs(t-.32)/(1.36 if t>.32 else .64))**2.2)+.012) for t in[j/10 for j in range(11)]];[cyl(a,b,.014,.014,tl[5] if k!=1 else tl[0],n=5) for a,b in zip(P,P[1:])]
    if k==0:
        o=mesh([(-.62+.12,-.62,.40),(.62+.12,-.62,.40),(.62+.12,.62,.40),(-.62+.12,.62,.40)],[(0,1,2,3)],CO);uv=o.data.uv_layers.new(name='UVMap')
        for li,q in enumerate(((0,1),(0,0),(1,0),(1,1))):uv.data[li].uv=q
robe=mat('robe23',0x7a4a28,.55,bump=.2,bs=30,var=.3,vs=3,c2=0x4e2c16,coat=.15);crin=mat('crin23',0x1e1612,.9,bump=.8,bs=40);cuirn=mat('cuir23',0x241812,.5,bump=.3,bs=30,coat=.3);laqs=[mat('lq23%d'%i,c_,.25,.05,coat=.9,var=.06,vs=3) for i,c_ in enumerate((0xece8da,0xb02a2a,0x265f9c,0xd6a834))]
def cheval_(x,y,m=None):# cheval attele, vu de dessus, tete vers +x
    m=m or robe;sph((x,y,1.15),(.78,.30,.34),m,n=30);sph((x+.55,y,1.2),(.38,.31,.36),m,n=26);sph((x-.55,y,1.2),(.42,.33,.36),m,n=26);P=[(x+.75,y,1.35,.22),(x+1.0,y,1.6,.18),(x+1.22,y,1.82,.15)];[cyl(a[:3],b[:3],a[3],b[3],m,n=20) for a,b in zip(P,P[1:])]
    o=sph((x+1.48,y,1.80),(.30,.13,.15),m,n=22);sph((x+1.72,y,1.72),(.12,.10,.10),cuirn,n=16);[cyl((x+1.28,y+s*.09,1.93),(x+1.24,y+s*.13,2.10),.045,.01,m,n=8) for s in(-1,1)];[box((x+.7+i*.085,y,1.55+i*.062),(.09,.07,.10),crin,None,(0,-.6,U_(-.4,.4)),.02) for i in range(8)]
    [cyl((x-.92,y,1.25),(x-1.35+U_(-.1,.1),y+U_(-.10,.10),.75),.05,.02,crin,n=8) for _ in range(7)];[cyl((x+a,y+s*.2,1.0),(x+a+U_(-.12,.12),y+s*.2,.05),.09,.06,m,n=12) for a in(-.6,.6) for s in(-1,1)]
    torus((x+.42,y,1.18),.36,.045,cuirn,rot=(0,math.pi/2,0),a=30,b=8);box((x-.05,y,1.5),(.34,.42,.05),laqs[1],bv=.02);[cyl((x+.4,y+s*.36,1.15),(x-1.7,y+s*.42,.95),.028,.028,boi_,n=8) for s in(-1,1)];[cyl((x+1.5,y+s*.12,1.75),(x-1.6,y+s*.12,1.55),.012,.012,cuirn,n=5) for s in(-1,1)]
def caleche(k):
    L=laqs[k];cheval_(1.35,0,[robe,mat('gris23',0xb8b2a8,.55,bump=.2,bs=30,var=.3,vs=3,c2=0x8a847a),mat('noir23',0x241c18,.45,bump=.2,bs=30,coat=.2),robe][k])
    for x,r in((-.7,.42),(-2.1,.55)):
        for s in(-1,1):
            torus((x,s*.86,r),r-.04,.045,jn,rot=(math.pi/2,0,0),a=44,b=10);cyl((x,s*.80,r),(x,s*.94,r),.09,.09,lai,n=16);[cyl((x,s*.86,r),(x+(r-.05)*math.cos(a),s*.86,r+(r-.05)*math.sin(a)),.016,.016,L,n=6) for a in[i*math.pi/5 for i in range(10)]]
    box((-1.5,0,.78),(1.9,1.3,.30),L,bv=.12,seg=5);box((-1.5,0,.95),(1.6,1.05,.10),cuirn,bv=.04);[box((x,0,1.08),(.42,1.0,.16),laqs[1] if k!=1 else laqs[3],bv=.06,seg=4) for x in(-1.05,-1.9)];box((-2.18,0,1.3),(.14,1.0,.42),laqs[1] if k!=1 else laqs[3],bv=.06)
    V=[];F=[];N=16# capote a demi ouverte
    for j in range(5):
        a=.25+j*.30;[V.append((-2.3+math.cos(a+math.pi*.0)*.0+(-.05+j*.14),-math.cos(i/N*math.pi)*.68,1.2+math.sin(i/N*math.pi)*(.55+.09*j)+.04*(j%2))) for i in range(N+1)]
    for j in range(4):
        for i in range(N):q=j*(N+1)+i;F.append((q,q+1,q+N+2,q+N+1))
    mesh(V,F,cuirn,None,True);box((-.45,0,1.12),(.36,.95,.1),cuirn,bv=.04);[(cyl((-.4,s*.66,1.0),(-.4,s*.66,1.25),.06,.07,lai,n=14),sph((-.4,s*.66,1.3),(.06,.06,.05),jaun,n=12)) for s in(-1,1)];[box((-1.5,s*.655,.86),(1.5,.02,.03),lai,bv=.004) for s in(-1,1)]
jaun=mat('jn23',0xffe0a0,.3,emit=0xffc060,es=1.5)
TRN=[((0x2c7448,0xece8da,0xd0aa48)),((0x1f5a98,0xece8da,0xe0ba58)),((0x74191c,0x9c2428,0xdcb45c))]
def train(k,loco):# voiture vue de dessus, avant +x
    a,b,c_=[mat('tr23%d%d'%(k,i),q,.35,.1,coat=.5,var=.08,vs=2) for i,q in enumerate(TRN[k])];L=7.2;W=2.9;box((0,0,.5),(L-.3,W-.5,.6),jn,bv=.05);box((0,0,1.7),(L,W,2.2),a,bv=.16,seg=4);box((0,0,1.9),(L*.985,W+.02,.5),b,bv=.04)
    V=[];F=[];N=18# toit bombe
    for x in(-L/2,L/2):
        for i in range(N+1):t=i/N*math.pi;V.append((x,-math.cos(t)*W/2,2.78+.36*math.sin(t)))
    for i in range(N):F.append((i,i+1,N+2+i,N+1+i))
    F.append(tuple(range(N+1)));F.append(tuple(range(2*N+1,N,-1)));mesh(V,F,b if not loco else a,None,True);[torus((x,0,2.78),W/2*0+.001,.001,lig) if 0 else [cyl((x,-math.cos(i/12*math.pi)*W/2,2.79+.36*math.sin(i/12*math.pi)),(x,-math.cos((i+1)/12*math.pi)*W/2,2.79+.36*math.sin((i+1)/12*math.pi)),.018,.018,lig,n=5) for i in range(12)] for x in[-3+i*1.0 for i in range(7)]]
    for s in(-1,1):box((0,s*(W/2-.12),2.86),(L,.10,.06),c_,bv=.02)
    if loco:
        box((L/2-.55,0,2.5),(.9,W*.86,.5),vit,bv=.10);cyl((.6,0,3.0),(.6,0,3.30),.75,.75,al2,n=36);cyl((.6,0,3.3),(.6,0,3.32),.62,.62,jn,n=36);[box((.6,0,3.33),(1.2,.05,.02),acr,None,(0,0,i*math.pi/6),0) for i in range(6)];[box((-1.4+i*.0,s*.55,3.12),(1.8,.5,.12),al2,bv=.03) for i in range(1) for s in(-1,1)];[cyl((-2.7,s*.3,3.0),(-2.7,s*.3,3.4),.12,.12,jn,n=18) for s in(-1,1)];[sph((L/2,s*.95,1.5),(.06,.13,.13),jaun,n=14) for s in(-1,1)]
    else:
        for x in(-2.1,0,2.1):box((x,0,3.16),(1.1,1.15,.16),al2,bv=.05);[box((x-.4+i*.16,0,3.25),(.05,1.0,.02),lig,bv=0) for i in range(6)]
    [cyl((s*(L/2),y,.8),(s*(L/2+.28),y,.8),.07,.11,jn,n=16) for s in(-1,1) for y in(-.8,.8)]
def mostex(p,W=1100,H=800):# mosaique romaine : tesselles, tresse, medaillons
    y,x=np.mgrid[0:H,0:W].astype('float32');im=np.zeros((H,W,3),'float32')+rgb(0xe6dcc6);C=[rgb(q) for q in(0x9c3428,0x2c4a68,0xc4962c,0x3f6a44,0x2a2420,0xe6dcc6)];d=np.minimum(np.minimum(x,W-1-x),np.minimum(y,H-1-y));im[(d>14)&(d<24)]=C[4];im[(d>34)&(d<92)]=C[1]
    s=np.where(np.minimum(x,W-1-x)<np.minimum(y,H-1-y),y,x);t=np.where(np.minimum(x,W-1-x)<np.minimum(y,H-1-y),np.minimum(x,W-1-x),np.minimum(y,H-1-y))-63
    for ph,c1,c2_ in((0,C[0],C[5]),(math.pi,C[2],C[5])):q=np.abs(t-17*np.sin(s*2*math.pi/64+ph));m=(d>36)&(d<90);im[m&(q<11)]=c1;im[m&(q<4)]=c2_
    im[(d>98)&(d<106)]=C[4]
    for i in range(3):
        for j in range(2):
            cx,cy=W*(.255+.245*i),H*(.335+.33*j);r=np.hypot(x-cx,y-cy);a=np.arctan2(y-cy,x-cx);im[r<112]=C[4];im[r<104]=C[(i+j)%2*2];im[r<92]=C[5];pet=78*np.abs(np.cos(a*(4 if (i+j)%2 else 3)))**.7+10;im[r<pet]=C[(i*2+j)%4];im[r<pet*.62]=C[(i+j+2)%3];im[r<18]=C[2];im[r<9]=C[4]
    T=9;gx=(x//T);gy=((y+((gx%2)*3))//T);h=((gx*7919+gy*104729)%997)/997;cen=im[np.clip((gy*T+T//2).astype(int),0,H-1),np.clip((gx*T+T//2).astype(int),0,W-1)];im=cen*(.78+.4*h)[...,None];g=((x%T)<1.4)|(((y+((gx%2)*3))%T)<1.4);im[g]=im[g]*.3+np.array([150,132,104])*.7
    us=nz(W,H,90)*.6+nz(W,H,24)*.4;m=us>.70;im[m]=np.array([176,150,108])*(.8+.3*nz(W,H,5)[m])[:,None];Image.fromarray(np.clip(im*(.86+.24*nz(W,H,40))[...,None],0,255).astype('uint8')).save(p)
mostex('/tmp/mos.png');MOS=imat('mos23','/tmp/mos.png',.6,.1,.5)
def mosq_():
    nappe(0,0,.05,3.7,2.7,0,MOS,1,1,lambda p,q:.012*math.sin(p*3)*math.sin(q*4),30,22)
    R_=random.Random(5)
    for i in range(46):# bordure de dalles cassees
        t=i/46*4;s=int(t);u=t-s;x,y=((-1.95+3.9*u,-1.45),(1.95,-1.45+2.9*u),(1.95-3.9*u,1.45),(-1.95,1.45-2.9*u))[s]
        if R_.random()<.86:box((x,y,.05),(R_.uniform(.28,.42),R_.uniform(.22,.32),R_.uniform(.10,.18)),pie[i%3],None,(R_.uniform(-.05,.05),R_.uniform(-.05,.05),(s%2)*math.pi/2+R_.uniform(-.15,.15)),.04)
    for x,y in((-1.7,1.15),(1.6,-1.0)):cyl((x,y,0),(x,y,.55),.24,.22,mbr,n=26);[cyl((x+.23*math.cos(a),y+.23*math.sin(a),.02),(x+.21*math.cos(a),y+.21*math.sin(a),.55),.022,.022,mbr,n=6) for a in[i*math.pi/8 for i in range(16)]]
def khaima():# tente bedouine en poil de chevre
    n=14;nu=70;nv=34;V=[];F=[]
    f=lambda u,v:.25+1.55*(1-abs(v)**1.7)*(.72+.28*math.cos(u*math.pi*2.5))-.10*abs(math.sin(u*math.pi*2.5+1.57))
    for j in range(nv+1):
        for i in range(nu+1):u,v=i/nu*2-1,j/nv*2-1;V.append((u*2.5,v*1.55*(1+.05*math.cos(u*7.8)),max(.12,f(u,v)*(1-.5*max(0,abs(u)-.86)*7))+.012*math.sin(u*60)))
    F=[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)];poil=mat('poil23',0x3a2c22,1,bump=1.2,bs=90,var=.4,vs=6,c2=0x221812);po2=mat('po223',0x6a5038,1,bump=1.2,bs=90,var=.3,vs=6,c2=0x4a3626);o=mesh(V,F,poil,None,True);o.data.materials.append(po2);o.data.materials.append(rgm[0]);o.data.materials.append(rgm[1])
    for p in o.data.polygons:j=p.index//nu;p.material_index=2 if j in(16,17) else 3 if j in(15,18) else (1 if j%6==2 else 0)
    [sph((x,0,f(x/2.5,0)+.02),(.09,.09,.10),boi_,n=12) for x in(-2.0,0,2.0)];[(cyl((x*2.45,y*1.6,.3),(x*3.05,y*2.15,.02),.015,.015,rgm[1],n=5),cyl((x*3.05,y*2.15,0),(x*3.08,y*2.18,.18),.03,.02,boi_,n=6)) for x in(-1,-.33,.33,1) for y in(-1,1)];tapis(0,-2.15,.02,1.7,.9,.05,0)
def dolm():
    for x,y,r in((-1.1,-.7,.36),(1.0,-.75,.38),(-1.05,.65,.34),(1.0,.7,.36)):sph((x,y,.42),(r,r*.8,.55),roc if 'roc' in globals() else pie[1],n=20)
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=5,radius=1)
    for v in bm.verts:q=v.co;k=1+.16*(ns(q.x*2+5,q.y*2+3)-.5)+.07*(ns(q.x*6,q.y*6+q.z*4)-.5);v.co=Vector((q.x*1.72*k,q.y*1.18*k*(1+.10*q.x),max(-.16,min(.20,q.z*.42*k))+.05*ns(q.x*3+1,q.y*3)))
    me=bpy.data.meshes.new('d');bm.to_mesh(me);bm.free();o=obj('dal',me,pie[0],None,True);o.location=(0,0,1.08);o.rotation_euler=(.04,-.05,.12);[sph((U_(-1.2,1.2),U_(-.7,.7),1.30),(U_(.10,.24),U_(.08,.18),.03),mous,n=12) for _ in range(9)];rocs(16,4.6,3.4,lambda x,y:0 if (x/1.7)**2+(y/1.2)**2>1.1 else None,pie[2])
eaup=mat('eaup23',0x36b4c8,.04,coat=1,bump=.25,bs=4,var=.35,vs=1.6,c2=0x1c86a8)
def bassin():# bassins romains de Gafsa
    box((0,0,.3),(6.3,4.5,.6),bc2,bv=.03);box((0,0,.62),(5.1,3.3,.04),eaup,bv=0)
    for i in range(15):
        for s in(-1,1):box((-2.92+i*.417,s*1.94,.72+U_(-.015,.015)),(.405,.56,.26),(bc2,bc,sto4)[rr.randrange(3)],bv=.03)
    for i in range(8):
        for s in(-1,1):box((s*2.86,-1.45+i*.414,.72+U_(-.015,.015)),(.56,.402,.26),(bc2,bc,sto4)[rr.randrange(3)],bv=.03)
    for i in range(5):box((-2.35+.0*i+i*.16,1.3-i*.0,.80-i*.05),(.17,.75,.10),mbr,bv=.01)
def piscine():# piscine d'hotel haricot
    box((0,0,.04),(5.2,3.2,.08),mbr,bv=.02);zellige(-2.55,-1.55,2.55,1.55,.09,zb);P=[]
    for i in range(72):a=i/72*math.tau;r=1+.16*math.cos(2*a+.5)+.05*math.sin(3*a);P.append((-.1+1.75*r*math.cos(a),.12+.98*r*math.sin(a)))
    mesh([(x*1.07,y*1.10-.01,.105) for x,y in P],[tuple(range(72))],mbr);mesh([(x,y,.115) for x,y in P],[tuple(range(72))],eaup)
    for i in range(4):x=-2.0+i*.75;box((x,-1.32,.22),(.40,.0+.62,.08),pla[0] if i%2 else tl[2],bv=.03);box((x,-1.05,.32),(.38,.22,.06),pla[0],None,(.6,0,0),.02)
    paras(1.95,-1.0,.1,.62,2,1);[(cyl((x,y,.1),(x,y,.42),.16,.2,tc,n=20),tuf(x,y,.6,.36,alg,130,.10)) for x,y in((-2.2,1.2),(2.2,1.2))]
def gare():# petite gare blanche et bleue
    box((0,0,.06),(5.6,3.0,.12),beto,bv=.02);box((0,.35,1.3),(3.8,1.9,2.5),blc,bv=.04);para(3.8,1.9,0,blc) if 0 else None
    for s in(-1,1):box((0,.35+s*.90,2.72),(3.9,.16,.34),blc,bv=.03);box((s*1.87,.35,2.72),(.17,1.98,.335),blc,bv=.03)
    dome(-1.1,.45,2.55,.55,blc,.7);clim(.6,.75,2.55);parab(1.35,.6,2.55,.5,.34);box((0,-1.05,1.95),(4.2,1.15,.06),blv,None,(-.10,0,0),.02);[box((-1.95+i*.30,-1.05,1.99),(.03,1.14,.03),pvc,None,(-.10,0,0),0) for i in range(14)];[cyl((x,-1.5,.1),(x,-1.5,1.9),.045,.045,jn,n=12) for x in(-1.9,-.65,.65,1.9)];[box((-1.4+i*2.8,-1.25,.35),(1.0,.3,.08),boi_,bv=.02) for i in range(2)]
def voie():# 4 traverses, ballast, deux rails (longueur 2.4 m, raccordable)
    for i in range(520):x,y=U_(-1.2,1.2),U_(-.98,.98)*(1-.12*U_(0,1));sph((x,y,.03+.10*(1-abs(y))),(U_(.03,.06),)*2+(.03,),pie[i%3],n=6)
    [box((-.9+i*.6,0,.14),(.24,1.9,.12),boi_,None,(0,0,U_(-.02,.02)),.02) for i in range(4)]
    for s in(-1,1):box((0,s*.53,.26),(2.42,.11,.04),acr,bv=0);box((0,s*.53,.29),(2.42,.055,.05),inx23,bv=0);[box((-.9+i*.6,s*.53,.22),(.13,.24,.03),jn,bv=.005) for i in range(4)]
inx23=mat('inx23',0xc8ccd0,.18,.95)
L23={**{'voil%d'%k:((lambda k:lambda:coffre_aile(k))(k),(3.3,8.8,90,0)) for k in range(3)},**{'cal%d'%k:((lambda k:lambda:caleche(k))(k),(6.0,2.2,130,.2)) for k in range(4)},**{'tra%d%d'%(k,l):((lambda k,l:lambda:train(k,l))(k,l),(8.0,3.2,80,0)) for k in range(3) for l in(0,1)},'mosr':(mosq_,(4.4,3.4,150,0)),'khai':(khaima,(6.6,5.4,90,0)),'dolm':(dolm,(4.6,3.4,110,0)),'bass':(bassin,(6.5,4.7,120,0)),'pisc':(piscine,(5.6,3.7,130,0)),'gare':(gare,(6.0,3.6,120,0)),'voie':(voie,(2.4,2.1,120,0))}
if __name__=='__main__':
    for n,(f,(W,H,px,cx)) in L23.items():
        if want(n):f();cam(W,H,px,0,0,cx,0);out(n)
    print('OK23')
