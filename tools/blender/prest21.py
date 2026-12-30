# v4.13 — avion, parachute, caisse de largage, objets de rue, linge, fanions, lanternes, stores. python3 prest21.py all|noms spp
_p=open('prest20.py').read();exec(_p[:_p.index("if __name__=='__main__':")])
c=co.data;w=sc.world;sc.view_settings.exposure=.72;sc.view_settings.look='AgX - Punchy';sun.angle=.05
def flagtex(p,W=256,H=256):# triangle rouge, disque blanc, croissant et etoile
    y,x=np.mgrid[0:H*3,0:W*3].astype('float32')/3;im=np.zeros((H*3,W*3,3),'float32')+np.array([196,24,34]);cx,cy=W/2,H*.34;r=W*.19;d=np.hypot(x-cx,y-cy);im[d<r]=(246,243,236);m=(d<r*.76)&(np.hypot(x-cx-r*.2,y-cy)>r*.6);im[m]=(196,24,34)
    sx,sy=cx+r*.22,cy;a=np.arctan2(y-sy,x-sx);q=np.hypot(x-sx,y-sy);k=np.cos(np.pi/5)/np.cos((a*1+np.pi/5*0)%(2*np.pi/5)-np.pi/5);st=q<r*.36*(.45+.55*np.abs(((a%(2*np.pi/5))/(2*np.pi/5))-.5)*2);im[st]=(196,24,34)
    Image.fromarray(im.astype('uint8')).resize((W,H),Image.LANCZOS).save(p)
flagtex('/tmp/fl.png')
def coc(p,S=256):
    y,x=np.mgrid[0:S*3,0:S*3].astype('float32')/3;im=np.zeros((S*3,S*3,4),'float32');d=np.hypot(x-S/2,y-S/2);r=S*.48;im[d<r]=(196,24,34,255);im[d<r*.72]=(246,243,236,255);m=(d<r*.54)&(np.hypot(x-S/2-r*.14,y-S/2)>r*.43);im[m]=(196,24,34,255);sx=S/2+r*.17;a=np.arctan2(y-S/2,x-sx)%(2*np.pi/5)/(2*np.pi/5);st=np.hypot(x-sx,y-S/2)<r*.25*(.42+.58*np.abs(a-.5)*2);im[st]=(196,24,34,255);Image.fromarray(im.astype('uint8'),'RGBA').resize((S,S),Image.LANCZOS).save(p)
coc('/tmp/coc.png')
def tmat(n,p,rough=.8,alpha=False,tr_=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;L=nt.links;b=nt.nodes['Principled BSDF'];t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(p);uv=nt.nodes.new('ShaderNodeUVMap');L.new(uv.outputs[0],t.inputs[0]);L.new(t.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=rough
    if alpha:L.new(t.outputs[1],b.inputs['Alpha'])
    return m
FL=tmat('fl','/tmp/fl.png');CO=tmat('co_','/tmp/coc.png',.4,True)
PXM=1
def cam(W,H,px,tilt=0,cz=0,cx=0,cy=0,front=False):
    d=60
    if front:co.location=(cx,-d,cz);co.rotation_euler=(math.pi/2,0,0)
    else:co.location=(cx,cy-math.sin(tilt)*d,math.cos(tilt)*d+cz);co.rotation_euler=(tilt,0,0)
    sc.render.resolution_x=int(W*px);sc.render.resolution_y=int(H*px);c.ortho_scale=max(W,H)
def out(n):
    flush();sc.render.filepath='/tmp/pr/r_%s.png'%n;bpy.ops.render.render(write_still=True)
    for o in list(bpy.data.objects):
        if o not in(co,so):bpy.data.objects.remove(o,do_unlink=True)
# ---------- avion de transport ----------
alu=mat('alu21',0xd6d8d2,.36,.2,bump=.04,bs=30,var=.10,vs=.9,c2=0xc6c9c4,coat=.35);al2=mat('al221',0x8d979c,.4,.4,bump=.06,bs=30,var=.2,vs=2.5,c2=0x747e84);vit=mat('vit21',0x0c1a26,.06,.1,coat=1);rge=mat('rge21',0xb01c28,.4,.1,coat=.4,var=.1,vs=3);mot_=mat('mot21',0x5a6268,.4,.6,var=.2,vs=4);jn=mat('jn21',0x23262a,.7);lig=mat('lig21',0x555f64,.6)
def avion():
    # fuselage : sections elliptiques, nez arrondi, queue relevee
    S=[(17.2,.02,.02,-.25),(17.0,.55,.5,-.2),(16.3,1.05,.95,-.1),(15.2,1.5,1.45,.02),(13.8,1.85,1.85,.12),(12,2.05,2.1,.15),(-4,2.05,2.1,.15),(-8,1.85,1.8,.5),(-12,1.3,1.2,1.2),(-15,.75,.7,1.8),(-17.2,.3,.3,2.2),(-17.6,.05,.05,2.25)];N=48;V=[];F=[]
    for x,a,b,z in S:
        for i in range(N):q=i/N*math.tau;V.append((x,a*math.cos(q),z+b*math.sin(q)))
    for j in range(len(S)-1):
        for i in range(N):F.append((j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i))
    mesh(V,F,alu,None,True)
    for x in range(-14,15,2):# rivets et tolerie : anneaux
        r=2.055 if -4<=x<=12 else None
        if r:torus((x,0,.15),r,.012,lig,rot=(0,math.pi/2,0),a=60,b=5)
    for y in(-.7,.7):cyl((-6,y,2.12),(11.5,y,2.12),.012,.012,lig,n=5)
    # bande rouge et cocarde
    def surf(x0,x1,y0,y1,m,dz=.02,k=10):
        V=[];F=[]
        for i in range(k+1):
            y=y0+(y1-y0)*i/k;z=.15+2.1*math.sqrt(max(0,1-(y/2.05)**2))+dz;V+=[(x0,y,z),(x1,y,z)]
        for i in range(k):F.append((2*i,2*i+1,2*i+3,2*i+2))
        return mesh(V,F,m,None,True)
    surf(-4,3.4,-.32,.32,rge);surf(6.2,11.6,-.32,.32,rge)
    # verriere
    for a in(-1.05,-.62,-.2,.2,.62,1.05):
        x=15.25-.75*abs(a);V=[];w_=.17
        for da,dx in((-w_,0),(w_,0),(w_,-1.05),(-w_,-1.05)):
            q=a+da;xx=x+dx*.9;R_=np.interp(xx,[13.8,15.2,16.3],[1.87,1.52,1.07]);Rb=np.interp(xx,[13.8,15.2,16.3],[1.87,1.47,.97]);V.append((xx,R_*math.sin(q)*1.01,.1+Rb*math.cos(q)*1.012))
        mesh(V,[(0,1,2,3)],vit)
    # ailes : profil epais, effilees, legeres
    def aile(xr,cr,xt,ct,span,z,th,m,s,dz=0,nz_=.0):
        P=[(0,.0),(.02,.35),(.08,.7),(.2,.97),(.35,1),(.55,.8),(.8,.38),(1,.03)];K=len(P);V=[];F=[]
        for y,xo,cc,tt in((0,xr,cr,th),(span*.5,(xr+xt)/2,(cr+ct)/2,th*.8),(span*.97,xt,ct,th*.45),(span,xt-.25,ct*.7,th*.12)):
            for u,h in P:V.append((xo-u*cc,s*y,z+dz*y/span+h*tt*.5))
            for u,h in reversed(P):V.append((xo-u*cc,s*y,z+dz*y/span-h*tt*.28))
        M_=2*K
        for j in range(3):
            for i in range(M_):F.append((j*M_+i,j*M_+(i+1)%M_,(j+1)*M_+(i+1)%M_,(j+1)*M_+i))
        F.append(tuple(3*M_+i for i in range(M_)));return mesh(V,F,m,None,False)
    for s in(-1,1):
        aile(4.6,4.7,3.6,2.5,18.4,2.15,.62,alu,s,.35)
        # volets, ailerons, joints
        for y0,y1 in((2.3,9.6),(9.9,17.2)):
            f=lambda y:(4.6-1.0*y/18.4)-(4.7-2.2*y/18.4)*.77;g=lambda y:(4.6-1.0*y/18.4)-(4.7-2.2*y/18.4)*.985;zz=lambda y:2.15+.35*y/18.4+.17-.05*y/18.4
            mesh([(f(y0),s*y0,zz(y0)),(f(y1),s*y1,zz(y1)-.03),(g(y1),s*y1,zz(y1)-.10),(g(y0),s*y0,zz(y0)-.13)],[(0,1,2,3)],al2)
        for y in(2.3,5,7.6,9.75,12.4,15,17.2):xr=4.6-1.0*y/18.4;cc=4.7-2.2*y/18.4;cyl((xr-.1*cc,s*y,2.15+.35*y/18.4+.255-.006*y),(xr-.75*cc,s*y,2.15+.35*y/18.4+.17),.012,.012,lig,n=5)
        mesh([(3.6-.1,s*18.0,2.7),(3.7,s*16.4,2.70),(2.2,s*16.4,2.70),(2.2,s*18.0,2.68)],[(0,1,2,3)],rge)
        aile(-13.6,2.7,-14.2,1.5,6.6,2.2,.34,alu,s,.1);mesh([(-14.1,s*6.5,2.46),(-13.95,s*5.3,2.47),(-15.6,s*5.3,2.38),(-15.6,s*6.5,2.38)],[(0,1,2,3)],rge)
        for y in(6.1,12.0):# turbopropulseurs
            z=2.0+.3*y/18.4;x=4.4-1.0*y/18.4;PR_=[(x+3.0,.02),(x+2.85,.24),(x+2.5,.36),(x+2.48,.52),(x+1.6,.72),(x+.2,.74),(x-1.8,.55),(x-3.2,.22)];V=[];F=[];n=28
            for px_,r in PR_:
                for i in range(n):q=i/n*math.tau;V.append((px_,s*y+r*math.cos(q),z+r*math.sin(q)*1.05))
            for j in range(len(PR_)-1):
                for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
            o=mesh(V,F,mot_,None,True);o.data.materials.append(rge)
            for p in o.data.polygons:
                if p.index<2*n:p.material_index=1
            box((x+.6,s*y,z+.77),(1.0,.34,.05),jn,bv=.02);[cyl((x-1.6,s*(y+q*.42),z+.35),(x-2.6,s*(y+q*.42),z+.3),.13,.10,jn,n=14) for q in(-1,1)]
        o=mesh([(4.0,s*14.9,2.76),(1.9,s*14.9,2.76),(1.9,s*12.8,2.76),(4.0,s*12.8,2.76)],[(0,1,2,3)],CO);uv=o.data.uv_layers.new(name='UVMap')
        for li,q in enumerate(((0,1),(0,0),(1,0),(1,1))):uv.data[li].uv=q
    # derive
    V=[(-11.2,0,1.9),(-14.4,0,7.2),(-16.6,0,7.2),(-16.9,0,2.2)];mesh([(x,y*(.22 if z<3 else .1),z) for x,_,z in V for y in(-1,1)],[(0,2,4,6),(1,3,5,7),(0,1,3,2),(2,3,5,4),(4,5,7,6)],alu);box((-15.6,0,7.2),(2.2,.24,.12),rge,bv=.04)
    [cyl((x,0,2.2),(x+.1,0,2.75),.02,.012,jn,n=6) for x in(9.6,1.0)];sph((-1.6,0,2.25),(.16,.16,.10),rge,n=14);box((4.9,0,2.25),(.7,.5,.12),al2,bv=.05)
def chute():# coupole a fuseaux gonfles, croissants au centre, suspentes
    N=24;K=16;V=[(0,0,4.6)];F=[];M_=N*6
    for i in range(1,K+1):
        t=i/K
        for j in range(M_):q=j/M_*math.tau;s=abs(math.sin(q*N/2));r=5.6*math.sin(t*1.45)/math.sin(1.45)*(1-.055*(1-s)*t);V.append((r*math.cos(q),r*math.sin(q),4.6*math.cos(t*1.38)+.32*s*t))
    F=[(0,1+j,1+(j+1)%M_) for j in range(M_)]+[(1+i*M_+j,1+(i+1)*M_+j,1+(i+1)*M_+(j+1)%M_,1+i*M_+(j+1)%M_) for i in range(K-1) for j in range(M_)]
    o=mesh(V,F,toi[1],None,True);o.data.materials.append(toi[0])
    for i,p in enumerate(o.data.polygons):
        if ((i%M_)//6)%2:p.material_index=1
        rg=(i//M_)
        if rg==K-2:p.material_index=1
    cyl((0,0,4.55),(0,0,4.7),.62,.62,mbr,n=36);cyl((0,0,4.7),(0,0,4.72),.30,.30,jn,n=24)
def caisse():
    vert=mat('ver21',0x4c5a3c,.7,bump=.2,bs=20,var=.3,vs=3,c2=0x36422a);san=mat('san21',0x24261f,.8,bump=.3,bs=60);box((0,0,.9),(2.1,2.1,1.8),vert,bv=.06)
    for a in(-1,1):box((a*.55,0,1.83),(.17,2.2,.05),san,bv=.01);box((0,a*.55,1.83),(2.2,.17,.05),san,bv=.01)
    for i in range(9):box((-.96+i*.24,0,1.80),(.02,2.04,.03),mil if 'mil' in globals() else vert,bv=0)
    [box((sx*.95,sy*.95,.95),(.26,.26,1.86),acr,bv=.03) for sx in(-1,1) for sy in(-1,1)];[torus((sx*.55,sy*.55,1.90),.12,.03,acr,a=20,b=8) for sx in(-1,1) for sy in(-1,1)]
    o=mesh([(-.36,-.36,1.88),(.36,-.36,1.88),(.36,.36,1.88),(-.36,.36,1.88)],[(0,1,2,3)],CO);uv=o.data.uv_layers.new(name='UVMap')
    for li,q in enumerate(((0,0),(1,0),(1,1),(0,1))):uv.data[li].uv=q
ecor=mat('ecor21',0x6a4c30,.95,bump=1.6,bs=9,var=.6,vs=3,c2=0x3a2718);coup=mat('coup21',0xcfa874,.8,bump=.4,bs=30,var=.3,vs=6,c2=0xa67c48);mous=mat('mous21',0x5a7434,1,bump=1.5,bs=30,var=.5,vs=5);chbn=mat('chbn21',0x1a1614,.95,bump=1.2,bs=14,var=.5,vs=5,c2=0x4a443e);cen=mat('cen21',0x8a837a,1,bump=1,bs=20,var=.4,vs=4,c2=0x4c4640);pie=[mat('pie21%d'%i,c_,.9,bump=.9,bs=5,var=.4,vs=2.5) for i,c_ in enumerate((0x9c9486,0x857d70,0xaaa08c))];pla=[mat('pla21%d'%i,c_,.35,bump=.05,bs=20,coat=.2) for i,c_ in enumerate((0xe6e3da,0x2a62a4,0xb3242a,0x2a7550,0xd4952e))];oliv_=mat('hui21',0x9a8a1c,.1,.0,coat=1);trp=mat('trp21',0xd9dcc8,.2,coat=.6);fgl=mat('fgl21',0xc82430,.6);grn=mat('grn21',0x477a34,.7,bump=.8,bs=30,var=.4,vs=8)
def rondin(L,r=.37):
    N=44;K=int(L*9);V=[];F=[]
    for i in range(K+1):
        x=-L/2+L*i/K
        for j in range(N):q=j/N*math.tau;d=r*(1+.05*math.sin(q*9+x*1.4)+.035*math.sin(q*17-x*3)+.05*(ns(x*2+9,q*2+3)-.5)+.03*math.sin(x*2.1));V.append((x,d*math.cos(q),r+d*math.sin(q)))
    for i in range(K):
        for j in range(N):F.append((i*N+j,i*N+(j+1)%N,(i+1)*N+(j+1)%N,(i+1)*N+j))
    mesh(V,F,ecor,None,True)
    for s in(-1,1):cyl((s*(L/2-.02),0,r),(s*(L/2+.03),0,r),r*.93,r*.9,coup,n=40);[torus((s*(L/2+.03),0,r),r*k,.008,ecor,rot=(0,math.pi/2,0),a=34,b=5) for k in(.3,.5,.7)]
    for x,y in((-L*.2,.15),(L*.28,-.1)):a=U_(0,6);cyl((x,y,2*r-.12),(x+.12,y+.10*(1 if y>0 else -1),2*r+.10),.09,.075,ecor,n=12);cyl((x+.12,y+.10*(1 if y>0 else -1),2*r+.10),(x+.125,y+.105*(1 if y>0 else -1),2*r+.108),.07,.07,coup,n=12)
    [sph((U_(-L/2,L/2),U_(-.2,.2),2*r-.05),(U_(.1,.25),U_(.06,.14),.06),mous,n=14) for _ in range(int(L*2))]
def feu_c():
    cyl((0,0,0),(0,0,.03),.62,.60,cen,n=40)
    for i in range(13):a=i/13*math.tau+U_(-.08,.08);sph((.72*math.cos(a),.72*math.sin(a),.10),(U_(.15,.21),U_(.13,.18),U_(.12,.17)),pie[i%3],n=14,rot=(U_(0,1),U_(0,1),a))
    for i in range(6):a=i/6*math.tau+.3;cyl((.5*math.cos(a),.5*math.sin(a),.08),(.02*math.cos(a+1),.02*math.sin(a+1),.42),.065,.05,chbn if i%2 else ecor,n=12)
    [sph((U_(-.3,.3),U_(-.3,.3),.05),(.05,.06,.04),chbn,n=8) for _ in range(26)]
def poteau():# traverse de bois avec isolateurs en porcelaine (vue de dessus, tournable)
    cyl((0,0,0),(0,0,.4),.17,.16,boi_,n=22);box((0,0,.42),(2.1,.15,.13),boi_,bv=.02);[(cyl((x,0,.48),(x,0,.56),.03,.03,acr,n=10),cyl((x,0,.56),(x,0,.66),.09,.06,cer21,n=20),cyl((x,0,.66),(x,0,.72),.075,.05,cer21,n=20)) for x in(-.92,-.55,.55,.92)];box((0,.0,.5),(.3,.22,.04),acr,bv=.01)
cer21=mat('cer21',0xf0ece2,.15,coat=1)
def lampad():# candelabre de rue, bras et lanterne (bras vers +x)
    box((0,0,.06),(.46,.46,.12),beto,bv=.03);cyl((0,0,.12),(0,0,.5),.15,.11,jn,n=24);cyl((0,0,.5),(0,0,4.6),.08,.055,jn,n=20);cyl((0,0,4.5),(1.45,0,4.8),.045,.035,jn,n=14);box((1.75,0,4.82),(.92,.34,.13),al2,None,(0,-.08,0),.05);box((1.75,0,4.9),(.5,.22,.04),lig,None,(0,-.08,0),.01);sph((0,0,4.62),(.08,.08,.1),jn,n=14)
def bonb():
    for y in(-.42,.42):
        cyl((0,y,0),(0,y,.09),.30,.30,rgaz,n=36);cyl((0,y,.09),(0,y,.72),.33,.33,rgaz,n=40);sph((0,y,.72),(.33,.33,.2),rgaz,n=36);torus((0,y,1.0),.19,.02,rgaz,a=30,b=8);[cyl((.19*math.cos(a),y+.19*math.sin(a),.82),(.19*math.cos(a),y+.19*math.sin(a),1.0),.018,.018,rgaz,n=8) for a in(.5,2.6,4.7)];cyl((0,y,.88),(0,y,1.02),.055,.045,lai,n=16);box((.06,y,.98),(.14,.03,.03),lai,bv=.008)
def cafset(m):
    cyl((0,0,0),(0,0,.04),.26,.24,acr,n=30);cyl((0,0,.04),(0,0,.72),.035,.035,acr,n=12);cyl((0,0,.72),(0,0,.76),.42,.42,pla[0],n=48);torus((0,0,.74),.42,.018,acr,a=44,b=8)
    [(cyl((x,y,.765),(x,y,.77),.075,.075,cer21,n=24),cyl((x,y,.77),(x,y,.85),.035,.045,vitr21,n=18),cyl((x,y,.78),(x,y,.835),.03,.04,chbn,n=16)) for x,y in((-.17,.08),(.16,-.1))];cyl((.05,.2,.765),(.05,.2,.80),.07,.06,vitr21,n=18);box((-.05,-.22,.768),(.2,.13,.006),pla[0],None,(0,0,.5),0)
    chaise(-.82,-.18,0,math.pi/2+.25,m);chaise(.74,.42,0,-math.pi/2-.5,m)
vitr21=mat('vit22',0xd8e8ea,.05,.0,coat=1)
def bidons():
    for x,y,a in((-.36,-.2,.1),(.3,-.26,-.2),(-.05,.38,.5)):
        g=empty('b',(x,y,0),a);box((0,0,.26),(.44,.32,.50),trp,g,bv=.07);box((0,0,.17),(.425,.305,.32),oliv_,g,bv=.06);cyl((-.12,0,.5),(-.12,0,.58),.055,.055,pla[3],g,n=18);[box((q,0,.57),(.03,.03,.07),trp,g,bv=.01) for q in(.0,.16)];box((.08,0,.605),(.2,.035,.03),trp,g,bv=.012)
def geran(c2):
    for x,y,r in((-.42,-.2,.24),(.36,.12,.21),(-.1,.45,.17)):
        cyl((x,y,0),(x,y,r*1.5),r*.68,r,tc,n=30);torus((x,y,r*1.5),r,.03,tc,a=34,b=8);cyl((x,y,r*1.4),(x,y,r*1.45),r*.92,r*.92,chbn,n=24);tuf(x,y,r*1.6,r*1.5,grn,150,.10);[tuf(x+U_(-r,r)*.9,y+U_(-r,r)*.9,r*2.1+U_(0,.12),.07,c2,26,.045) for _ in range(9)]
def bancp():[box((0,-.24+i*.12,.45),(1.9,.10,.04),boi_,bv=.01) for i in range(5)];[box((s*.8,0,.22),(.08,.5,.44),jn,bv=.02) for s in(-1,1)];[box((0,.31+i*.05,.62+i*.13),(1.9,.03,.10),boi_,None,(-.35,0,0),.01) for i in range(3)]
def charr(k):# charrette a bras
    [box((-1.1+i*.244,0,.62),(.235,1.3,.045),boi_,bv=.008) for i in range(10)];[box((0,s*.68,.76),(2.42,.05,.24),bop21,bv=.012) for s in(-1,1)];box((-1.2,0,.76),(.05,1.36,.24),bop21,bv=.012);box((1.2,0,.76),(.05,1.36,.24),bop21,bv=.012)
    for s in(-1,1):
        torus((-.1,s*.80,.42),.40,.045,jn,rot=(math.pi/2,0,0),a=40,b=10);cyl((-.1,s*.74,.42),(-.1,s*.86,.42),.09,.09,rge,n=18);[cyl((-.1,s*.8,.42),(-.1+.38*math.cos(a),s*.8,.42+.38*math.sin(a)),.018,.018,rge,n=6) for a in[i*.785 for i in range(8)]];cyl((1.2,s*.42,.62),(2.0,s*.42,.80),.04,.035,boi_,n=12)
    cyl((2.0,-.42,.8),(2.0,.42,.8),.03,.03,boi_,n=10)
    if k==0:
        for i in range(3):cagette(-.76+i*.72,-.32,.65,fr[(1,0,3)[i]],20,.075,.66,.54);cagette(-.76+i*.72,.32,.65,fr[(2,1,6)[i]],20,.075,.66,.54)
    elif k==1:
        for i in range(8):sph((-.95+(i%4)*.55+(i//4)*.12,-.3+(i//4)*.5,.85),(.27,.21,.2),mel,n=34,rot=(U_(-.4,.4),U_(-.3,.3),U_(0,3)))
        cyl((1.0,-.35,.66),(1.0,-.35,.86),.17,.2,mel,n=30);cyl((1.0,-.35,.86),(1.0,-.35,.865),.19,.19,mbr,n=30);cyl((1.0,-.35,.865),(1.0,-.35,.87),.17,.17,fgl,n=30)
    elif k==2:
        cyl((-.7,0,.65),(-.7,0,.80),.42,.46,jn,n=36);cyl((-.7,0,.79),(-.7,0,.795),.42,.42,oliv_,n=36);[torus((-.7+.22*math.cos(a),.22*math.sin(a),.81),.10,.042,ep[7],a=22,b=10) for a in(0,1.3,2.6,3.9,5.2)];box((.5,0,.67),(1.15,1.1,.03),pla[0],bv=.01)
        for i in range(20):torus((.08+(i%5)*.21,-.36+(i//5)*.24,.72),.085,.038,ep[1],a=20,b=10)
    else:
        box((0,0,.72),(1.9,1.0,.14),jn,bv=.02);[sph((U_(-.85,.85),U_(-.4,.4),.79),(.07,.07,.05),brs21 if i%3 else chbn,n=8) for i in range(70)];[box((0,-.42+i*.12,.85),(1.9,.02,.02),acr,bv=0) for i in range(8)]
        for i in range(9):x=-.78+i*.195;cyl((x,-.3,.93),(x+.02,.12,.93),.062,.05,mais21,n=16);cyl((x+.02,.12,.93),(x+.03,.36,.94),.05,.02,grn,n=10)
bop21=mat('bop21',0x2a6aa0,.5,bump=.4,bs=12,var=.4,vs=4,c2=0x1c4a74);brs21=mat('brs21',0xff6a20,.8,emit=0xff4a10,es=2.4);mais21=mat('mai21',0xe8bc3c,.4,bump=1.4,bs=40,var=.3,vs=12,c2=0xa87018)
# ---------- toiles vues de face : linge, fanions, lanternes (pendus en z=0) ----------
def tissu(W,H,mats,f,ph=0,amp=.07,nu=26,nv=24,shape=lambda u,v:True,uv=False):
    V=[];F=[]
    for j in range(nv+1):
        for i in range(nu+1):u,v=i/nu,j/nv;V.append(((u-.5)*W*(1-.04*v)+.012*math.sin(v*7+ph),amp*v**.6*math.sin(u*W*11+ph+v*1.3)+amp*.4*v*math.sin(u*W*23+ph*2),-v*H-.02*math.sin(u*W*11+ph)*v))
    Q=[]
    for j in range(nv):
        for i in range(nu):
            if shape((i+.5)/nu,(j+.5)/nv):q=j*(nu+1)+i;F.append((q,q+nu+1,q+nu+2,q+1));Q.append(((i+.5)/nu,(j+.5)/nv))
    o=mesh(V,F,mats[0],None,True);[o.data.materials.append(m) for m in mats[1:]]
    for p,(u,v) in zip(o.data.polygons,Q):p.material_index=f(u,v)
    if uv:
        l=o.data.uv_layers.new(name='UVMap')
        for p in o.data.polygons:
            for li in p.loop_indices:vi=o.data.loops[li].vertex_index;l.data[li].uv=((vi%(nu+1))/nu,1-(vi//(nu+1))/nv)
    return o
def pinces(xs):[box((x,-.02,.0),(.035,.05,.12),boi_,bv=.006) for x in xs]
def linges(k):
    if k==0:tissu(1.1,1.25,[tl[0],tl[2]],lambda u,v:1 if .10<v<.16 or .2<v<.23 or .80<v<.86 or .9<v<.93 else 0,.5,nv=60);pinces((-.5,0,.5))
    elif k==1:tissu(1.0,1.15,[tl[1],tl[0]],lambda u,v:int(u*18)%3==0,1.7,nu=54);pinces((-.45,.45))
    elif k==2:# chemise
        tissu(1.15,.95,[tl[5],tl[0]],lambda u,v:1 if abs(u-.5)<.02 else 0,.2,nu=52,nv=40,shape=lambda u,v:.24<u<.76 or v<.55-abs(u-.5)*.15);pinces((-.3,.3))
    elif k==3:# jebba
        tissu(1.25,1.5,[tl[0],rgm[3]],lambda u,v:1 if abs(u-.5)<.05 and v<.42 or v>.965 else 0,2.4,nu=60,nv=60,shape=lambda u,v:abs(u-.5)<.30+.10*v or v<.42);pinces((-.35,.35))
    elif k==4:# pantalon
        tissu(.72,1.2,[tl[2],jn],lambda u,v:1 if v<.05 else 0,3.1,nu=40,nv=40,shape=lambda u,v:v<.28 or abs(u-.5)>.045+.02*v);pinces((-.28,.28))
    elif k==5:tissu(1.3,1.05,[tl[3],tl[4],tl[0]],lambda u,v:(0,2,1,2)[int(v*12)%4],4.0,nv=48);pinces((-.6,0,.6))
def fanion(k):
    W,H=1.0,1.15;tri=lambda u,v:abs(u-.5)<.5*(1-v);o=tissu(W,H,[FL if k==0 else toi[1]],lambda u,v:0,.6+k*2,amp=.05,nu=60,nv=60,shape=tri,uv=True);cyl((-.52,0,.0),(.52,0,.0),.03,.03,toi[0] if k else toi[1],n=8)
def lant_(col):
    m=mat('gl%x'%col,col,.25,emit=col,es=.9,coat=.6);cyl((0,0,0),(0,0,-.14),.012,.012,lai,n=8);sph((0,0,-.18),(.05,.05,.05),lai,n=12);cyl((0,0,-.36),(0,0,-.2),.30,.05,lai,n=6)
    cyl((0,0,-.95),(0,0,-.36),.22,.30,m,n=6);[cyl((.30*math.cos(a),.30*math.sin(a),-.36),(.22*math.cos(a),.22*math.sin(a),-.95),.018,.018,lai,n=6) for a in[i*math.pi/3 for i in range(6)]];[torus((0,0,z),r,.018,lai,a=6,b=6) for z,r in((-.36,.30),(-.65,.265),(-.95,.22))]
    cyl((0,0,-1.12),(0,0,-.95),.03,.22,lai,n=6);sph((0,0,-1.15),(.04,.04,.06),lai,n=10)
def feut():# feu tricolore vu de face, visieres
    box((0,0,0),(.62,.34,1.62),jn,bv=.06);[(cyl((0,-.17,z),(0,-.20,z),.20,.20,lig,n=34),cyl((0,-.18,z),(0,-.42,z+.0),.235,.235,jn,n=34,caps=False)) for z in(.5,0,-.5)]
def store(a,b,L=4.2,D=1.15):# store de boutique : toile inclinee, lambrequin, bras (mur en haut, y=0)
    n=13;nu=n*6;nv=20;V=[];F=[]
    for j in range(nv+1):
        for i in range(nu+1):u,v=i/nu,j/nv;V.append(((u-.5)*L,-v*D,1.0-.72*v-.05*math.sin(v*math.pi)-.012*abs(math.sin(u*math.pi*4))+.008*math.sin(u*41+v*5)))
    B=len(V)
    for j in range(5):
        for i in range(nu+1):u=i/nu;q=j/4;s=.22+.08*abs(math.sin(u*math.pi*n));V.append(((u-.5)*L,-D-.02-.10*q-.02*q*math.sin(u*30),.28-s*q))
    F=[(j*(nu+1)+i,(j+1)*(nu+1)+i,(j+1)*(nu+1)+i+1,j*(nu+1)+i+1) for j in range(nv) for i in range(nu)]+[(B+j*(nu+1)+i,B+(j+1)*(nu+1)+i,B+(j+1)*(nu+1)+i+1,B+j*(nu+1)+i+1) for j in range(4) for i in range(nu)]
    o=mesh(V,F,a,None,True);o.data.materials.append(b)
    for p in o.data.polygons:
        if ((p.index%nu)//6)%2:p.material_index=1
    cyl((-L/2,-.02,1.0),(L/2,-.02,1.0),.06,.06,acr,n=16);cyl((-L/2,-D,.29),(L/2,-D,.29),.028,.028,acr,n=12)
_bt=[(0x2a7550,0xece4d2),(0x7a4024,0xe6d2a8),(0xc99a28,0xf0e6cc),(0x2a62a4,0xe8ecee),(0xa32424,0xeee2dc),(0x2f7568,0xe6efe8)];SM21=[]
for i,(a,b) in enumerate(_bt):
    q=[bpy.data.materials.new('st%d%d'%(i,j)) for j in(0,1)]
    for m,cc in zip(q,(a,b)):m.use_nodes=True;toile(m,cc)
    SM21.append(q)
def poub(m):# corbeille de rue a couvercle
    cyl((0,0,0),(0,0,.06),.30,.30,jn,n=36);cyl((0,0,.06),(0,0,.95),.29,.33,m,n=40);[box((.32*math.cos(a),.32*math.sin(a),.5),(.02,.05,.8),jn,None,(0,0,a),.005) for a in[i*math.pi/8 for i in range(16)]];cyl((0,0,.95),(0,0,1.0),.36,.36,jn,n=40);sph((0,0,1.0),(.34,.34,.16),m,n=36);cyl((0,0,1.13),(0,0,1.18),.05,.04,acr,n=16);box((0,-.26,1.05),(.3,.12,.08),jn,bv=.02)
def jardi(k):# jardiniere ronde en pierre
    cyl((0,0,0),(0,0,.42),.62,.66,mbr,n=52);torus((0,0,.42),.62,.06,mbr,a=60,b=10);cyl((0,0,.36),(0,0,.40),.57,.57,chbn,n=44)
    for i in range(9):a=i*2.4;r=.12+.13*(i%4);tuf(r*math.cos(a),r*math.sin(a),.5+U_(0,.12),.26,grn if i%3 else alg,95,.10)
    [tuf(U_(-.42,.42),U_(-.42,.42),.72,.09,(fgl,fuc)[k] if i%4 else tl[0],24,.05) for i in range(13)]
def borne():cyl((0,0,0),(0,0,.05),.16,.16,jn,n=24);cyl((0,0,.05),(0,0,.8),.10,.09,jn,n=24);torus((0,0,.66),.10,.02,acr,a=24,b=8);sph((0,0,.82),(.11,.11,.10),jn,n=24)
def paraso(a,b):paras(0,0,0,1.25,a,b)
L21={'bin0':(lambda:poub(pla[3]),(.9,.9,150)),'bin1':(lambda:poub(al2),(.9,.9,150)),'jrd0':(lambda:jardi(0),(1.6,1.6,130)),'jrd1':(lambda:jardi(1),(1.6,1.6,130)),'born':(borne,(.4,.4,150)),'plane':(avion,(37.6,40,30)),'chute':(chute,(11.8,11.8,58)),'crate':(caisse,(2.5,2.5,190)),'log0':(lambda:rondin(3.0),(3.3,1.0,150)),'log1':(lambda:rondin(4.6,.34),(4.9,1.0,150)),'camp':(feu_c,(2.0,2.0,150)),'pot':(poteau,(2.3,.7,150)),'lamp':(lampad,(3.2,.8,130)),
 'gaz':(bonb,(1.2,1.9,130)),'caf0':(lambda:cafset(pla[0]),(2.6,2.2,110)),'caf1':(lambda:cafset(pla[1]),(2.6,2.2,110)),'caf2':(lambda:cafset(pla[2]),(2.6,2.2,110)),'bid':(bidons,(1.4,1.6,130)),'ger0':(lambda:geran(fgl),(1.7,1.7,130)),'ger1':(lambda:geran(fuc),(1.7,1.7,130)),'banc':(bancp,(2.1,1.0,130)),**{'cha%d'%k:((lambda k:lambda:charr(k))(k),(4.4,2.2,110)) for k in range(4)},**{'par%d'%i:((lambda a,b:lambda:paraso(a,b))(a,b),(2.7,2.7,130)) for i,(a,b) in enumerate(((0,1),(2,1),(4,1),(3,1)))}}
F21={**{'lin%d'%k:((lambda k:lambda:linges(k))(k),(1.5,1.7,120,-.75)) for k in range(6)},'fan0':(lambda:fanion(0),(1.2,1.4,120,-.55)),'fan1':(lambda:fanion(1),(1.2,1.4,120,-.55)),**{'lan%d'%i:((lambda q:lambda:lant_(q))(q),(.8,1.4,130,-.6)) for i,q in enumerate((0xffa030,0x3a9ad8,0xe04030,0x58b468))},'feut':(feut,(.8,1.8,130,0))}
if __name__=='__main__':
    for n,(f,(W,H,px)) in L21.items():
        if want(n):f();cam(W,H,px,0,0,17.2*0+(.95 if n=='lamp' else .4 if n[:3]=='cha' and n!='chaise' else 0),0);out(n)
    for i,(a,b) in enumerate(SM21):
        if want('sto%d'%i):store(a,b);cam(4.4,1.5,130,0,0,0,-.62);out('sto%d'%i)
    e0=so.rotation_euler.copy();so.rotation_euler=(.75,-.45,0)
    for n,(f,(W,H,px,z)) in F21.items():
        if want(n):f();cam(W,H,px,cz=z,front=True);out(n)
    print('OK21')
