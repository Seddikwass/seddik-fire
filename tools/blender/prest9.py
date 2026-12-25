# v3.98 — conteneurs, gravats, breches de facade, trous de toiture. python3 prest9.py all|noms spp
import sys,random,math
AR=sys.argv[1:];NM='deg';SEED=1
_s=open('prest8.py').read();_h=_s[_s.index("src=open('real9.py')"):_s.index("def tanit(")];exec(_h)
if AR[0]=='all':only=None
rq=random.Random(12);ru_=rq.uniform
be=mat('be',0xa39c90,.95,bump=.9,bs=11,var=.4,vs=3,c2=0x6e685e);be2=mat('be2',0xc6bcaa,.95,bump=.8,bs=13,var=.35,vs=3,c2=0x8c8270);br_=mat('br_',0xa8553a,.95,bump=.9,bs=16,var=.45,vs=6,c2=0x74382a);pou=mat('pou',0x8f867a,1,bump=1.2,bs=5,var=.4,vs=2,c2=0x5a544c);fer=mat('fer',0x4a2c1c,.7,.6,bump=.4,bs=30);sui=mat('sui',0x12100f,1,bump=.8,bs=9,var=.4,vs=3,c2=0x050505);vid=mat('vid',0x040404,1);boi=mat('boi',0x6a4a2e,.85,bump=.7,bs=16,var=.4,vs=5)
def roc(x,y,z,s,m,q=None):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1)
    for v in bm.verts:v.co*=1+ru_(-.28,.28)
    me=bpy.data.meshes.new('r');bm.to_mesh(me);bm.free();o=obj('r',me,m);o.location=(x,y,z);o.scale=(s*ru_(.8,1.3),s*ru_(.7,1.1),s*ru_(.5,.9));o.rotation_euler=(ru_(0,3),ru_(0,3),ru_(0,3))
def bri(x,y,z,a=1):box((x,y,z),(.30*a,.15*a,.10*a),br_,None,(ru_(-.6,.6),ru_(-.6,.6),ru_(0,3)),.012)
def armat(x,y,z,L,a):
    p=(x,y,z);q=(x+math.cos(a)*L*.6,y+math.sin(a)*L*.6,z+ru_(.05,.35));r=(q[0]+math.cos(a+ru_(-.8,.8))*L*.4,q[1]+math.sin(a+ru_(-.8,.8))*L*.4,q[2]+ru_(-.15,.25));cyl(p,q,.022,.022,fer,n=6);cyl(q,r,.022,.02,fer,n=6)
CO=dict(ct0=(0x9b3a20,0x5a2414),ct1=(0x25527c,0x3a2c24),ct2=(0x2f6238,0x4a3420),ct3=(0xc08a1c,0x6a3a16),ct4=(0x7a2230,0x3c1814))
for n,(c1,c2) in CO.items():
    if not want(n):continue
    m=mat(n,c1,.5,.25,bump=.25,bs=24,var=.0);nt=m.node_tree;L=nt.links;b=nt.nodes['Principled BSDF'];tc_=nt.nodes.new('ShaderNodeTexCoord');z1=nt.nodes.new('ShaderNodeTexNoise');z1.inputs['Scale'].default_value=2.2;z1.inputs['Detail'].default_value=12;z1.inputs['Roughness'].default_value=.72;mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Location'].default_value=(ord(n[2])*3.1,2,0);L.new(tc_.outputs['Object'],mp.inputs['Vector']);L.new(mp.outputs['Vector'],z1.inputs['Vector']);rp=nt.nodes.new('ShaderNodeValToRGB');e=rp.color_ramp.elements;e[0].position=.36;e[0].color=lib.hexc(c2);e[1].position=.46;e[1].color=lib.hexc(c1);e2=e.new(.70);k=lib.hexc(c1);e2.color=(k[0]*1.25+.04,k[1]*1.25+.04,k[2]*1.25+.04,1);L.new(z1.outputs['Fac'],rp.inputs['Fac'])
    # le socle est uni : relief porte par la geometrie
    for l in list(b.inputs['Base Color'].links):L.remove(l)
    L.new(rp.outputs['Color'],b.inputs['Base Color'])
    X,Y,Z=6.06,2.44,2.5;box((0,0,Z/2),(X-.1,Y-.1,Z-.1),m,bv=.02)
    N=44
    for i in range(N):
        x=-X/2+.22+(X-.44)*(i+.5)/N;box((x,0,Z-.03),((X-.44)/N*.5,Y-.32,.07),m,bv=.018)
        box((x,-Y/2+.04,Z/2),((X-.44)/N*.5,.07,Z-.34),m,bv=.018)
    for s in(-1,1):
        box((0,s*(Y/2-.05),Z-.02),(X,.13,.16),m,bv=.02);box((0,s*(Y/2-.05),.08),(X,.13,.17),m,bv=.02);box((s*(X/2-.06),0,Z-.02),(.14,Y,.16),m,bv=.02)
        for q in(-1,1):box((s*(X/2-.07),q*(Y/2-.06),Z/2),(.17,.17,Z),m,bv=.02);box((s*(X/2-.09),q*(Y/2-.09),Z+.05),(.2,.18,.12),k_,bv=.02)
    rend(n,6.7,3.6,130,.40,Z*.5)
for k in range(3):
    n='gv%d'%k
    if not want(n):continue
    R=1.9
    for i in range(150):
        a=ru_(0,6.28);r=R*rq.random()**.75;h=max(0,(1-r/R))*.55;roc(math.cos(a)*r,math.sin(a)*r*.8,h*rq.random(),ru_(.05,.13) if i>34 else ru_(.16,.34),rq.choice((be,be2,be,pou)))
    for i in range(46):a=ru_(0,6.28);r=R*1.1*rq.random()**.6;bri(math.cos(a)*r,math.sin(a)*r*.8,max(.05,(1-r/R)*.5),ru_(.8,1.05))
    for i in range(4):x,y=ru_(-1,1),ru_(-.7,.7);box((x,y,.35),(ru_(.6,1.0),ru_(.4,.6),.16),be2,None,(ru_(-.5,.5),ru_(-.5,.5),ru_(0,3)),.03)
    for i in range(9):armat(ru_(-1,1),ru_(-.7,.7),.25,ru_(.6,1.1),ru_(0,6.28))
    for i in range(420):a=ru_(0,6.28);r=R*1.3*rq.random()**.5;roc(math.cos(a)*r,math.sin(a)*r*.82,.02,ru_(.015,.05),rq.choice((be2,be,pou)))
    rend(n,5.2,4.4,64,.25,.2)
def trou(n,W,H,face):# plaque percee : bord dechiquete, briques a nu, fers tordus, interieur noir
    NN=64;pts=[]
    for i in range(NN):a=i/NN*math.tau;r=1+.16*math.sin(a*3+face)+.10*math.sin(a*7+face*2)+ru_(-.07,.07);pts.append((math.cos(a)*r*W/2,math.sin(a)*r*H/2))
    mesh([(p[0]*.96,p[1]*.96,-.45) for p in pts],[tuple(range(NN))],vid)
    V=[(p[0]*.95,p[1]*.95,-.44) for p in pts]+[(p[0],p[1],.0) for p in pts];mesh(V,[(i,(i+1)%NN,NN+(i+1)%NN,NN+i) for i in range(NN)],br_)
    for i in range(NN*3):
        a=i/(NN*3)*math.tau;j=int(i/3);p=pts[j];s=ru_(.95,1.1);x,y=p[0]*s,p[1]*s
        if rq.random()<.75:box((x,y,ru_(-.18,.02)),(.26,.12,.12),br_,None,(ru_(-.3,.3),ru_(-.3,.3),(0 if rq.random()<.7 else 1.57)+ru_(-.2,.2)),.012)
        else:roc(x,y,0,ru_(.06,.13),rq.choice((be2,be)))
    for i in range(11):a=ru_(0,6.28);armat(math.cos(a)*W*.5,math.sin(a)*H*.5,-.1,ru_(.3,.62),a+math.pi+ru_(-.5,.5))
    for i in range(26):a=ru_(0,6.28);r=ru_(1.12,1.32);roc(math.cos(a)*r*W/2,math.sin(a)*r*H/2,.0,ru_(.02,.06),sui)
for k,(w,h) in enumerate(((2.3,2.0),(2.7,1.8))):
    if want('br%d'%k):trou('br',w,h,k+1);rend('br%d'%k,w*1.6,h*1.6,90,0,0)
for k in range(2):
    if want('tr%d'%k):
        trou('tr',2.6+k*.7,2.1,k+4);[box((ru_(-.8,.8),ru_(-.6,.6),-.36),(ru_(1.2,1.9),.12,.12),boi,None,(ru_(-.2,.2),ru_(-.2,.2),ru_(0,3)),.02) for _ in range(4)];[roc(ru_(-.8,.8),ru_(-.6,.6),-.38,ru_(.08,.2),be) for _ in range(16)];rend('tr%d'%k,5.0,3.8,80,0,0)
print('OK9')
