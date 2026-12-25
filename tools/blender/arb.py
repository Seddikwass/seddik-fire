# v4.00 — arbres a feuilles reelles (Cycles) : 2 etages (arbre entier + cime). python3 arb.py kind|all spp [res]
import bpy,sys,math,numpy as np,os
KS='olive orange pine oak bush palm ficus bouga jasmin cypress jaca'.split();A=sys.argv[1];SPP=int(sys.argv[2]);RES=int(sys.argv[3]) if len(sys.argv)>3 else 352
# (couleurs feuille, taille longueur/largeur, nb feuilles par sous-bouquet, nb bouquets, rayon bouquet, hauteur, fleurs)
C=dict(olive=([(.19,.24,.09),(.27,.32,.15),(.13,.17,.06),(.38,.42,.27)],(.085,.018),900,26,(.17,.27),.8,None),
 orange=([(.05,.16,.025),(.08,.22,.03),(.035,.11,.02),(.13,.28,.05)],(.085,.040),520,24,(.20,.32),.8,('f',(.90,.27,.015),34)),
 pine=([(.075,.15,.045),(.11,.20,.06),(.05,.105,.035),(.17,.25,.08)],(.11,.006),2300,24,(.17,.28),.6,None),
 oak=([(.08,.17,.03),(.12,.23,.045),(.05,.11,.02),(.19,.28,.07)],(.07,.036),700,30,(.18,.30),.85,None),
 bush=([(.09,.19,.04),(.14,.26,.06),(.06,.13,.03),(.21,.31,.10)],(.065,.028),620,15,(.17,.28),.5,None),
 ficus=([(.03,.10,.025),(.05,.15,.035),(.02,.065,.02),(.09,.21,.06)],(.06,.030),900,36,(.17,.27),.7,None),
 bouga=([(.42,.012,.14),(.60,.03,.24),(.30,.01,.09),(.07,.18,.04)],(.055,.040),760,20,(.17,.28),.6,None),
 jasmin=([(.06,.16,.03),(.10,.23,.05),(.04,.10,.02),(.15,.29,.08)],(.055,.022),700,15,(.17,.27),.45,('b',(.95,.93,.86),130)),
 cypress=([(.03,.085,.035),(.05,.12,.045),(.02,.055,.025),(.08,.16,.06)],(.06,.008),2600,11,(.15,.24),1.9,None),
 jaca=([(.24,.14,.55),(.34,.22,.68),(.16,.09,.40),(.11,.19,.06)],(.05,.032),820,24,(.17,.28),.7,None))
def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=SPP;s.cycles.use_denoising=True;s.cycles.max_bounces=5;s.cycles.transparent_max_bounces=6;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=RES;s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.55
    c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=2.0;o=bpy.data.objects.new('c',c);o.location=(0,0,12);s.collection.objects.link(o);s.camera=o
    l=bpy.data.lights.new('s','SUN');l.energy=4.6;l.angle=.03;l.color=(1,.93,.80);o=bpy.data.objects.new('s',l);o.rotation_euler=(-.62,-.62,0);s.collection.objects.link(o)
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;b=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground');b.inputs[0].default_value=(.50,.64,.86,1);b.inputs[1].default_value=.75;return s
def mat(n,leaf=True,col=None,rough=.5):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=rough
    if col:b.inputs['Base Color'].default_value=(*col,1);return m
    at=nt.nodes.new('ShaderNodeVertexColor');at.layer_name='Col';nt.links.new(at.outputs[0],b.inputs['Base Color']);t=nt.nodes.new('ShaderNodeBsdfTranslucent');nt.links.new(at.outputs[0],t.inputs[0]);x=nt.nodes.new('ShaderNodeMixShader');x.inputs[0].default_value=.32;o=nt.nodes['Material Output'];nt.links.new(b.outputs[0],x.inputs[1]);nt.links.new(t.outputs[0],x.inputs[2]);nt.links.new(x.outputs[0],o.inputs[0]);return m
def add(n,V,F,m,col=None,smooth=False):
    me=bpy.data.meshes.new(n);V=np.asarray(V,np.float32);F=np.asarray(F,np.int32);k=F.shape[1];me.vertices.add(len(V));me.vertices.foreach_set('co',V.ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.ravel());me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,k,dtype=np.int32));me.update(calc_edges=True)
    if col is not None:a=me.color_attributes.new('Col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[col,np.ones(len(col))].astype(np.float32).ravel())
    if smooth:me.polygons.foreach_set('use_smooth',np.ones(len(F),bool))
    me.materials.append(m);o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o);return o
nz=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def leaves(P,N,D,L,W,col):# losange plie le long de la nervure
    n=len(P);S=nz(np.cross(D,N));L=L[:,None];W=W[:,None];a=P;b=P+D*L*.45+S*W*.5+N*W*.18;c=P+D*L-N*L*.10;d=P+D*L*.45-S*W*.5+N*W*.18;e=P+D*L*.45
    V=np.stack([a,b,c,d,e],1).reshape(-1,3);i=np.arange(n)[:,None]*5;F=np.concatenate([i+[[0,1,4]],i+[[1,2,4]],i+[[4,2,3]],i+[[0,4,3]]]);return V,F,np.repeat(col,5,0)
def tube(p,q,r0,r1,n=9):
    p=np.array(p,float);q=np.array(q,float);d=nz(q-p);u=nz(np.cross(d,[.31,.2,.9]));v=np.cross(d,u);a=np.arange(n)/n*math.tau;R=np.cos(a)[:,None]*u+np.sin(a)[:,None]*v;V=np.r_[p+R*r0,q+R*r1];i=np.arange(n);return V,np.c_[i,(i+1)%n,(i+1)%n+n,i+n]
def ball(c,r,n=14,m=8):
    V=[];F=[]
    for j in range(m+1):
        for i in range(n):t=math.pi*j/m;q=i/n*math.tau;V.append((c[0]+r[0]*math.sin(t)*math.cos(q),c[1]+r[1]*math.sin(t)*math.sin(q),c[2]+r[2]*math.cos(t)))
    for j in range(m):
        for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    return np.array(V),np.array(F)
def tree(k,v):
    R=np.random.default_rng(KS.index(k)*101+v*7+3);cs,(ll,lw),nl,nb,(r0,r1),H,fl=C[k];cs=np.array(cs);RD=dict(cypress=.40,bush=.62,jasmin=.62,bouga=.70).get(k,.74)
    el=R.uniform(.86,1.1);B=[];nt_=0
    while len(B)<nb and nt_<4000:
        nt_+=1;a=R.uniform(0,math.tau);q=RD*math.sqrt(R.uniform(0,1));br=R.uniform(r0,r1);x,y=math.cos(a)*q*el,math.sin(a)*q/el;lob=1+.09*math.sin(a*3+v)+.10*math.sin(a*5+v*2.1)+.05*math.sin(a*8+v)
        if q>RD*lob*.86:continue
        z=H*(1-(q/RD)**2*.85)*(.62 if k=='pine' else 1)+R.uniform(-.17,.13)
        if any((x-b[0])**2+(y-b[1])**2+(z-b[2])**2*.6<(.62*(br+b[3])*(.74 if k in('ficus','oak') else .86))**2*.55 for b in B):continue
        B.append((x,y,z,br))
    TV=[];LV=[]
    for x,y,z,br in B:
        n=int(nl*(br/r1)**2);u=nz(R.normal(size=(n,3)));u[:,2]=np.where(u[:,2]<-.35,-u[:,2],u[:,2]);rad=br*R.uniform(.72,1.06,n)[:,None];P=np.array([x,y,z])+u*rad*[1,1,.78];N=nz(u*.55+R.normal(size=(n,3))*.42+[0,0,.55]);D=nz(np.cross(N,R.normal(size=(n,3)))+u*.75)
        if k in('pine','cypress'):D=nz(u*1.1+R.normal(size=(n,3))*.45);N=nz(np.cross(D,R.normal(size=(n,3))))
        sh=.62+.55*np.clip((P[:,2]-z)/br*.5+.5,0,1)*R.uniform(.8,1.2,n);ci=cs[R.choice(4,n,p=[.44,.28,.18,.10])]*sh[:,None]*R.uniform(.9,1.1);LV.append((P,N,D,ll*R.uniform(.7,1.25,n),lw*R.uniform(.8,1.2,n),ci,np.full(n,z)))
    P,N,D,L,W,ci,Z=[np.concatenate(q) for q in zip(*LV)];zc=np.quantile([b[2] for b in B],.52);return B,(P,N,D,L,W,ci,Z),zc,fl,R
def go(k,v):
    if k=='palm':return palm(v)
    B,(P,N,D,L,W,ci,Z),zc,fl,R=tree(k,v)
    for up in(0,1):
        s=scene();m=mat('f',rough=.38 if k in('ficus','orange') else .55);q=Z>=zc if up else np.ones(len(P),bool);V,F,c=leaves(P[q],N[q],D[q],L[q],W[q],ci[q]);add('l',V,F,m,c);dk=mat('d',col=tuple(np.array(C[k][0][2])*.35),rough=1)
        for b in B:
            if up and b[2]<zc:continue
            V,F=ball(b[:3],(b[3]*.74,b[3]*.74,b[3]*.55));add('n',V,F,dk,smooth=True)
        if not up:
            bk=mat('b',col=(.10,.07,.045),rough=.95);V,F=tube((0,0,-.9),(0,0,.1),.075,.055);add('t',V,F,bk)
            for b in B:V,F=tube((0,0,-.05),(b[0],b[1],b[2]-b[3]*.3),.035,.012);add('t',V,F,bk)
        if fl:
            t,co,n=fl;R2=np.random.default_rng(v+5);fm=mat('fl',col=co,rough=.45)
            for i in range(n):
                b=B[R2.integers(len(B))];u=nz(R2.normal(size=3));u[2]=abs(u[2])
                if up and b[2]<zc:continue
                p=np.array(b[:3])+u*b[3]*1.0*[1,1,.8];V,F=ball(p,(.030,)*3 if t=='f' else (.015,.015,.008),10,6);add('o',V,F,fm,smooth=True)
        s.render.filepath='/tmp/ar/%s%d%s.png'%(k,v,'u' if up else '');bpy.ops.render.render(write_still=True)
def palm(v):
    R=np.random.default_rng(77+v);nf=27+v*2;FR=[]
    for i in range(nf):
        t=i/nf;a=i*2.39996+R.uniform(-.12,.12);FR.append((a,.64+.36*(1-t)**.6 if t<.8 else .52-.5*(t-.8),1.15*(t**1.2)-.12,t))
    for up in(0,1):
        s=scene();m=mat('f',rough=.42);LS=[];ST=mat('st',col=(.30,.27,.10),rough=.6);DS=mat('ds',col=(.42,.16,.03),rough=.5);bk=mat('b',col=(.17,.11,.065),rough=.95)
        for a,Lf,el,t in FR:
            if up and t<.5:continue
            dr=np.array([math.cos(a),math.sin(a),0.]);n=66;u=np.linspace(.05,1,n);Q=dr*(Lf*np.sin(u*1.25+.1)/math.sin(1.35)*.98)[:,None];Q[:,2]=(el*u-1.05*u**2*(.62+.3*(1-t)))*Lf*1.05+.12*t;T=nz(np.gradient(Q,axis=0));sd=np.cross([0,0,1.],dr);UP=nz(np.cross(T,sd))*1;UP*=np.sign(UP[:,2:3]+1e-6);tw=R.uniform(-.3,.3)
            dead=t<.10;base=np.array((.34,.22,.10) if dead else [(.13,.20,.045),(.17,.25,.06),(.10,.16,.04)][R.integers(3)])*R.uniform(.85,1.15)
            for sg in(-1,1):
                ln=Lf*.25*(np.sin(np.clip(u*1.02,0,1)*math.pi*.84+.42)**.8)*R.uniform(.86,1.1,n);D=nz(sd*sg*.82+T*.72+UP*(.24+tw*sg*.3)+R.normal(size=(n,3))*.07);N=nz(UP-D*(UP*D).sum(1,keepdims=True)+R.normal(size=(n,3))*.18);LS.append((Q,N,D,ln,np.full(n,.0135)*R.uniform(.8,1.2,n),base*R.uniform(.75,1.3,n)[:,None]*(.75+.5*u[:,None])))
            for j in range(0,n-6,6):V,F=tube(Q[j],Q[j+6],.0085*(1-u[j]*.8),.0085*(1-u[j+6]*.8),6);add('r',V,F,ST)
        P,N,D,L,W,ci=[np.concatenate(q) for q in zip(*LS)];V,F,c=leaves(P,N,D,L,W,ci);add('l',V,F,m,c)
        V,F=ball((0,0,.02),(.03,.03,.07));add('c',V,F,ST,smooth=True)
        if not up:
            V,F=tube((0,0,-1.5),(0,0,0),.06,.055);add('t',V,F,bk)
            for i in range(5+v%2):
                a=R.uniform(0,6.28)
                for j in range(26):
                    q=R.uniform(.09,.24);V,F=ball((math.cos(a)*q+R.normal()*.022,math.sin(a)*q+R.normal()*.022,.10-q*.3+R.normal()*.02),(.011,.011,.015),8,5);add('da',V,F,DS,smooth=True)
        s.render.filepath='/tmp/ar/palm%d%s.png'%(v,'u' if up else '');bpy.ops.render.render(write_still=True)
os.makedirs('/tmp/ar',exist_ok=True)
for k in(KS if A=='all' else A.split(',')):
    for v in(range(4) if len(sys.argv)<5 else [int(sys.argv[4])]):go(k,v)
print('ARBOK')
