# Tenues exclusives des cartes Prestige (maillage SWAT de l'utilisateur, tissus et equipements refaits)
import sys,math,pickle,os,numpy as np
from PIL import Image,ImageFilter
D='/home/claude/chars/';cid=sys.argv[1]
R=pickle.load(open(D+'Swat/rig.pkl','rb'));T=np.load(D+'Swat/tex.npy').copy();rs=np.random.RandomState(len(cid)*7)
nm=[R['name'][b] for b in R['order']];BN=lambda n:nm.index(n)
def noise(n,o=4):
    a=np.zeros((1024,1024));w=1;t=0
    for k in range(o):
        g=Image.fromarray((rs.rand(n*2**k,n*2**k)*255).astype(np.uint8)).resize((1024,1024),Image.BICUBIC);a+=w*np.asarray(g)/255.;t+=w;w*=.5
    return a/t
hx=lambda h:np.array([h>>16&255,h>>8&255,h&255],np.float32)
C=dict(
 Punic=dict(cam=[0xa8231c,0x8c1a16,0x74130f,0xc23a2a,0x5c0e0c],gear=[2.5,1.75,.85],add=[34,20,2],mix=.55),
 Neon=dict(cam=[0x1a2030,0x151a28,0x10141f,0x262f45,0x0b0e16],gear=[.62,.68,.95],add=[4,6,14],mix=.7,glow=1),
 Snow=dict(cam=[0xe8eef4,0xd3dde8,0xaebccb,0xf8fbff,0x8495a8],gear=[2.05,2.1,2.15],add=[46,52,60],mix=.8),
 Corsair=dict(cam=[0x2c5670,0x244a62,0x1c3a50,0xe8dcc0,0x162c3e],gear=[2.1,1.4,.72],add=[26,12,2],mix=.6),
 Diver=dict(cam=[0x0f4a5c,0x0c3c4c,0x092c3a,0x1f9aa0,0x061e28],gear=[1.6,1.45,.9],add=[18,14,4],mix=.7),
 Circus=dict(cam=[0xc21c30,0xa81628,0x8a1020,0xf6ecd8,0x5c0a16],gear=[.95,.9,.95],add=[10,6,10],mix=.6),
 Magma=dict(cam=[0x2a2224,0x201a1c,0x161214,0xd8420c,0x0e0b0c],gear=[.8,.62,.55],add=[16,5,2],mix=.7,glow=1),
 Celeste=dict(cam=[0xf4f1ea,0xe4e0d6,0xcfd6e2,0xffffff,0x2f7fd8],gear=[2.4,1.95,1.1],add=[48,34,8],mix=.8),
 Raptor=dict(cam=[0x5c6a34,0x4a5628,0x38421e,0x8c7a44,0x262e14],gear=[1.7,1.3,.75],add=[14,9,2],mix=.6),
 Djinn=dict(cam=[0x4a2a8c,0x3c2074,0x2c1658,0x14a878,0x1c0e3c],gear=[2.2,1.65,.6],add=[34,22,4],mix=.65,glow=1),
 Cheminot=dict(cam=[0x1c2a4a,0x24345a,0x16203a,0x2c3e68,0x10182c],gear=[1.3,.75,.55],add=[14,7,3],mix=.6),
 Nomade=dict(cam=[0xf4dfe0,0xe8b8c0,0xfaf0ec,0xd890a0,0xc8a8a0],gear=[1.7,1.15,1.15],add=[24,14,14],mix=.7),
 Jebba=dict(cam=[0xe6dcc4,0xdccfb2,0xcfc0a0,0xf0e8d6,0xb8a684],gear=[1.9,1.05,.80],add=[30,8,8],mix=.75),
 Kachab=dict(cam=[0x6e4c30,0x7c5838,0x5a3c26,0x8a6844,0x3c2818],gear=[1.35,.95,.62],add=[16,9,3],mix=.72),
 Kerkni=dict(cam=[0x2c5a94,0x244c80,0x3a6ca8,0x1c3c68,0xd8e0e8],gear=[1.7,1.4,.85],add=[20,14,6],mix=.70),
 Douz=dict(cam=[0xf2ece0,0xe6dcc8,0xd6c8ac,0xfbf8f0,0x2a5a9a],gear=[1.6,1.05,.55],add=[22,11,2],mix=.75),
 Houli=dict(cam=[0xa01c28,0x86141e,0xb82c34,0x6a0e18,0xd8a040],gear=[1.9,1.25,.60],add=[26,12,4],mix=.70),
 Forest=dict(cam=[0x34462a,0x2a3a22,0x44583a,0x1e2a1a,0x5a5038],gear=[1.45,1.10,.62],add=[12,12,4],mix=.72),
 Matmat=dict(cam=[0x6e5236,0x5c4228,0x82643f,0x4a3420,0xa08258],gear=[1.55,1.15,.70],add=[20,13,4],mix=.75),
 Gladia=dict(cam=[0x6a4a2c,0x5a3c22,0x7c5a38,0x4a3018,0x8a6844],gear=[1.9,1.25,.55],add=[24,13,2],mix=.7),
 Beylik=dict(cam=[0x1c2c54,0x16244a,0x111c3a,0x24386a,0x0c142a],gear=[2.0,1.35,.55],add=[26,15,3],mix=.7),
 Marin=dict(cam=[0xd8a018,0xc48e12,0xa87810,0xe4b23a,0x7a5a10],gear=[.75,.85,1.0],add=[6,10,14],mix=.72),
 Chef=dict(cam=[0xf6f2ea,0xe8e2d6,0xdcd4c6,0xfaf6ee,0xc8bfb0],gear=[2.2,.75,.6],add=[30,6,4],mix=.75),
 Rodeur=dict(cam=[0x4c4a3c,0x3c3a30,0x2c2b25,0x7a5a36,0x1c1c1a],gear=[1.35,1.05,.8],add=[10,8,4],mix=.55),
 Astro=dict(cam=[0xf0f1f2,0xe2e5e8,0xd3d8dd,0xffffff,0xe8762a],gear=[2.2,2.25,2.3],add=[50,52,56],mix=.75))[cid]
t=T[0].astype(np.float32);r,g,b=t[...,0],t[...,1],t[...,2];blue=np.clip((b-r-14)/22.,0,1);blue=np.asarray(Image.fromarray((blue*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)))/255.
lum=(r*.3+g*.55+b*.15)/118.;P=[hx(c) for c in C['cam']];n1,n2,n3=noise(9),noise(12),noise(16);q=lambda n,p:n>np.quantile(n,p)
base=np.zeros((1024,1024,3),np.float32)+P[0]
if cid=='Corsair':
    yy=np.arange(1024)[:,None]*np.ones((1,1024));base[(yy//22)%2==1]=P[3];base[540:]=P[1];base[540:][q(n1,.8)[540:]]=P[2]
elif cid=='Astro':
    base[q(n1,.7)]=P[1];base[q(n2,.86)]=P[2]
    for y in(560,700,860):base[y:y+26]=P[4]
elif cid=='Circus':
    xx=np.arange(1024)[None,:]*np.ones((1024,1));base[600:][((xx//30)%2==1)[600:]]=P[3];
    for y in range(0,600,120):base[y:y+6]=hx(0xffc21a)
elif cid=='Punic':
    base[q(n1,.6)]=P[1];base[q(n2,.8)]=P[2];yy=np.arange(1024)
    for y in range(0,1024,96):base[y:y+7]=hx(0xe0ac3c)
else:
    base[q(n1,.56)]=P[1];base[q(n2,.68)]=P[2];base[q(n3,.84)]=P[3];base[q(n1*.5+n3*.5,.93)]=P[4]
base=np.asarray(Image.fromarray(base.astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))).astype(np.float32)
cam=base*np.clip(C['mix']+(1-C['mix'])*lum*1.35,0,1.7)[...,None]*np.clip(.45+.62*lum,.3,1.25)[...,None]*1.1;k=blue[...,None]
dark=t*np.array(C['gear'],np.float32)+np.array(C['add'],np.float32);dark[:,:]=np.minimum(dark,250)
sk=((r>120)&(r-b>25))[...,None]  # peau conservee
T[0]=np.clip(np.where(sk,t*1.05,cam*k+dark*(1-k)),0,255).astype(np.uint8);T[0][240:355,770:815]=np.median(T[0][240:355,735:765].reshape(-1,3),0)
glow=np.zeros((1024,1024),np.float32)
if C.get('glow'):
    for i in range(0,1024,56):
        s=rs.rand(1024//32)>.42;m=np.repeat(s,32)
        glow[i:i+4,:]=np.maximum(glow[i:i+4,:],m[None]);glow[:,i:i+4]=np.maximum(glow[:,i:i+4],np.repeat(rs.rand(32)>.5,32)[:,None])
    glow*=(blue>.6)
TX=[]
def solid(c,v=.25,n=40):
    a=np.zeros((1024,1024,3),np.float32)+hx(c);a*=(1-v/2+v*noise(n,3))[...,None];TX.append(np.clip(a,0,255).astype(np.uint8));return len(T)+len(TX)-1
GLOWS=[]
def lamp(c):
    i=solid(c,0);GLOWS.append(i);return i
V=[R['V']];UV=[np.asarray(R['UV'])];NR=[np.asarray(R['NRM'])];cp=[np.asarray(R['tri_cp'])];uvi=[np.asarray(R['UVI'])];ni=[np.asarray(R['NI'])];tm=[np.asarray(R['tri_m'])];W=[R['W']];I=[R['I']];nv,nu,nn=len(V[0]),len(UV[0]),len(NR[0])
def blob(c,h,m,e=.28,n=16,bone='Spine2',rx=0,rz=0):
    global nv,nu,nn
    PP=[];Q=[];U=[];sg=lambda a,p:np.sign(a)*abs(a)**p;cr,sr=math.cos(rx),math.sin(rx);cz,sz=math.cos(rz),math.sin(rz);M=np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[1,0,0],[0,cr,-sr],[0,sr,cr]])
    for i in range(n+1):
        for j in range(2*n+1):
            v=-math.pi/2+math.pi*i/n;u=-math.pi+math.pi*j/n;p=np.array([sg(math.cos(v),e)*sg(math.cos(u),e),sg(math.sin(v),e),sg(math.cos(v),e)*sg(math.sin(u),e)]);w=np.array([sg(math.cos(v),2-e)*sg(math.cos(u),2-e),sg(math.sin(v),2-e),sg(math.cos(v),2-e)*sg(math.sin(u),2-e)])/np.array(h);w/=np.linalg.norm(w)+1e-9
            U.append([p[0]*.5+.5,p[2]*.5+.5]);PP.append(M@(p*np.array(h))+np.array(c));Q.append(M@w)
    F=[]
    for i in range(n):
        for j in range(2*n):a=i*(2*n+1)+j;F+=[[a,a+2*n+1,a+1],[a+1,a+2*n+1,a+2*n+2]]
    F=np.array(F);V.append(np.array(PP));NR.append(np.array(Q));UV.append(np.array(U));cp.append(F+nv);uvi.append(F+nu);ni.append(F+nn);tm.append(np.full(len(F),m));w=np.zeros((len(PP),4));w[:,0]=1;W.append(w);I.append(np.full((len(PP),4),BN(bone)));nv+=len(PP);nu+=len(PP);nn+=len(PP)
H='Head';LA,RA='LeftArm','RightArm'
if cid=='Punic':
    gd=solid(0xd8a238,.35);rd=solid(0xb01a1c,.4,14);dr=solid(0x6e1012,.3);br=solid(0x8a5a24,.4)
    blob((0,173,-2),(14,10,16.5),gd,.9,bone=H);blob((0,185.5,-3),(2.4,6.5,18.5),rd,.55,bone=H);blob((0,180,-3),(3.1,3.4,17),dr,.5,bone=H);blob((0,165,12.5),(12.5,2,3),gd,.6,bone=H)
    blob((0,123,-38),(23,1.3,27),rd,.3,rx=-.95);blob((0,147,-15),(20,3.4,7),dr,.6);blob((0,128,-19),(17,1.5,17),gd,.95,rx=-1.15);blob((0,129,-20.5),(5,1.5,5),rd,.95,rx=-1.15)
    for s,bn in((1,LA),(-1,RA)):blob((s*20,149,-3),(8.5,4.5,9.5),gd,.85,bone=bn);blob((s*24,146,-3),(8,3.6,8.6),br,.85,bone=bn)
if cid=='Neon':
    bk=solid(0x141a26,.2);cy=lamp(0x18e4ff);mg=lamp(0xff2bd0);gy=solid(0x39455a,.2)
    blob((0,172,-2),(13.6,11.5,16.2),bk,.75,bone=H);blob((0,167,9.5),(11.2,3.2,6),cy,.5,bone=H);blob((0,183,-4),(1.2,1.6,12),cy,.4,bone=H);
    for s in(1,-1):blob((s*9,178.5,-5),(1.0,1.4,9),mg,.4,bone=H)
    blob((0,127,-22),(13,18,7),bk,.32);blob((0,142,-25),(8.6,4.2,8.6),gy,.9);blob((0,145.6,-25),(5.6,1.6,5.6),cy,.9)
    for s,bn in((1,LA),(-1,RA)):blob((s*11,128,-28),(1.2,13,1.8),mg if s>0 else cy,.3);blob((s*20.5,149,-3),(8.5,4.2,9),gy,.55,bone=bn);blob((s*20.5,153,-3),(1.3,1.0,8),cy,.35,bone=bn);blob((s*34,147.5,-4),(1.2,2.6,4.6),cy,.4,bone=bn)
if cid=='Snow':
    w_=solid(0xeef3f8,.12);bl=solid(0x9fb2c6,.2);orr=solid(0xf07a1c,.2);br=solid(0x8a5e34,.4);dk=solid(0x2a323c,.2)
    blob((0,172,-3),(14.4,12,17),w_,.85,bone=H);blob((0,168,10.5),(11.5,3.8,5),orr,.55,bone=H);blob((0,168,-1),(14.8,1.7,17.2),dk,.8,bone=H)
    blob((0,125,-22),(14,19,7.5),w_,.3);blob((0,110,-30),(9.5,8,3),bl);blob((0,151,-22),(18,5.8,5.8),bl,.6)
    for s in(1,-1):blob((s*6.6,138,-32),(5.2,1.1,14),br,.8,rx=-.75);blob((s*6.6,138.6,-32),(3.6,1.1,11.5),dk,.8,rx=-.75)
    for s,bn in((1,LA),(-1,RA)):blob((s*20.5,148.5,-3),(8.2,4,9),w_,.7,bone=bn)
if cid=='Corsair':
    rd=solid(0xb3202a,.35,14);gd=solid(0xe0ac3c,.3);st=solid(0xc4ccd4,.2);br=solid(0x5e3a1c,.4);wh=solid(0xefe6d0,.3)
    blob((0,173.5,-3),(14.6,8.2,17.2),rd,.8,bone=H);blob((0,179.5,-4),(12.6,6.4,14.6),wh,.9,bone=H);blob((0,176,13.6),(2.6,3.2,2),gd,.9,bone=H);blob((2,184,10),(1.6,6,2.6),rd,.8,bone=H,rx=-.5)
    for q_ in(-1,1):blob((q_*3.5,150,-19),(2.2,10,1.2),rd,.6,rx=-.5)
    blob((0,122,-30),(19,1.3,18),rd,.35,rx=-1.05);blob((2,135,-24),(3.0,1.0,25),st,.5,rx=-.55,rz=.5);blob((-6,150,-10),(5.5,1.4,3),gd,.6,rz=.5)
    for s,bn in((1,LA),(-1,RA)):blob((s*20,149,-3),(8.4,3.8,9),gd if s>0 else br,.85,bone=bn)
    blob((0,104,1),(18.5,4.2,13.5),rd,.9,bone='Spine')
if cid=='Diver':
    br=solid(0xb8762e,.35);gl=lamp(0x40ffe0);dk=solid(0x16242c,.2);ye=solid(0xf2b01c,.2);st=solid(0x9aa6ae,.2)
    blob((0,170,-1),(16.5,15.5,17.5),br,.95,bone=H);blob((0,170,12),(8.6,8.6,6),gl,.95,bone=H);blob((0,186,-2),(3.4,2.4,3.4),st,.8,bone=H)
    for s in(1,-1):blob((s*15.5,170,1),(3,5.4,5.4),gl,.95,bone=H);blob((s*7.4,126,-26),(6.6,21,6.6),ye,.8);blob((s*7.4,148.5,-26),(2.6,3,2.6),st,.8)
    blob((0,126,-20),(14,15,3),dk,.4);blob((0,150,0),(20,3.6,15),br,.8)
    for s,bn in((1,LA),(-1,RA)):blob((s*21,148.5,-3),(8,4.4,9),br,.85,bone=bn)
if cid=='Circus':
    bk=solid(0x15131a,.2);rd=solid(0xd01c38,.25);gd=solid(0xffc21a,.3);wh=solid(0xf6ecd8,.2)
    blob((0,171.5,-3),(18.5,1.6,20),bk,.95,bone=H);blob((0,179.5,-3),(12.8,9.5,15),bk,.7,bone=H);blob((0,174.5,-3),(13.4,2.4,15.6),rd,.75,bone=H);blob((0,189,-3),(13.3,1.0,15.4),gd,.8,bone=H)
    blob((0,120,-30),(17,1.3,22),rd,.35,rx=-1.0);blob((0,120.9,-30.6),(13,1.1,18),gd,.35,rx=-1.0);blob((0,121.6,-31.2),(11.6,1.1,16.4),rd,.35,rx=-1.0)
    for s,bn in((1,LA),(-1,RA)):
        blob((s*20.5,149.5,-3),(8.2,2.6,9),gd,.85,bone=bn)
        for q_ in range(5):blob((s*27,146.5,-10+q_*3.6),(1.6,3.6,1.3),gd,.7,bone=bn)
if cid=='Forest':# garde forestier d'Ain Draham : bonnet de laine a motif, echarpe rouge, veste verte doublee, corde et hachette
    g1_=solid(0x274430,.35,28);g2_=solid(0x3c6040,.35,28);ln=solid(0x7c2a24,.35,28);iv=solid(0xd8cba8,.3);vt=solid(0x2e4a2c,.35,30);co=solid(0xc89a5c,.35);br=solid(0x5e3c20,.35,30);st=solid(0xc4ccd4,.2)
    for j_,c_ in enumerate((g1_,g1_,iv,g2_,g1_)):blob((0,170+j_*3.5,-3),(14.0-j_*.9,2.9,15.8-j_*1.0),c_,.6,bone=H)
    blob((0,188.5,-3),(3.4,3.2,3.4),g2_,.7,bone=H);blob((0,158.5,1),(13.0,4.6,12.6),ln,.6,bone='Neck');blob((7,142,15.5),(3.4,13,2.4),ln,.6,rz=-.12);blob((7,130,16),(3.4,1.6,2.4),br,.7)
    blob((0,151,-12),(15,4.6,6.5),iv,.45);blob((0,128,-21),(13.5,17,4.2),vt,.45)
    for q_ in range(10):a_=q_/10*6.283;blob((math.cos(a_)*8.5,130+math.sin(a_)*10,-25.5),(2.4,2.4,1.6),co,.75)
    blob((0,104,1),(18.6,3.6,13.6),br,.85,bone='Spine');blob((-14.5,98,4),(2.0,10,2.2),br,.7,bone='Spine');blob((-14.5,107.5,7),(2.0,3.2,5.0),st,.7,bone='Spine');blob((13.5,99,9),(4.4,5.4,3.4),br,.6,bone='Spine')
if cid=='Matmat':# guerrier de Matmata : cheche clair, kachabia rayee a capuche, ceinture tissee, amulette
    ch=solid(0xe6d6b0,.35,28);c2=solid(0xcdb88c,.35,28);bl=solid(0x24508a,.3);br=solid(0x5a3c22,.35,30);st=solid(0xd8c49a,.3);rd=solid(0xa8281e,.3);sv=solid(0xc8ccd0,.2)
    for j_ in range(5):blob((0,170+j_*3.3,-3+(j_%2)*.8),(14.4-j_*.55,2.7,16.4-j_*.6),ch if j_%2 else c2,.55,bone=H,rz=(-1)**j_*.13)
    blob((0,185,-3),(9.5,3.0,11),c2,.6,bone=H);blob((0,158.5,1),(12.8,4.2,12.4),ch,.55,bone='Neck');blob((-9.5,146,-15.5),(3.6,13,2.6),c2,.55,rz=.2);blob((10,171,-9),(3,7,3),ch,.6,bone=H,rz=.4)
    for s in(1,-1):
        for j_ in range(3):blob((s*(8+j_*5.2),149.2-j_*1.1,-3),(1.7,2.4,14),(st,br,st)[j_],.7)
    blob((0,128,-21),(14.5,19,3.4),br,.45);[blob((-9+q_*6,128,-24),(1.3,17.5,1.5),st,.6) for q_ in range(4)]
    blob((0,104,1),(18.7,4.4,13.7),rd,.85,bone='Spine');[blob((-12+q_*4.8,104,13.6),(1.6,3.0,1.4),st,.8,bone='Spine') for q_ in range(6)];blob((0,137,17.5),(3.2,3.6,1.6),sv,.75);blob((0,137,18.8),(1.4,1.6,1.0),bl,.8);blob((-13.5,96,12),(2.4,9,2.4),sv,.6,bone='Spine',rz=.3)
if cid=='Gladia':# gladiateur d'El Jem : casque de bronze a cimier rouge, epauliere d'ecailles, plastron dore, glaive au dos
    bz=solid(0xb8782c,.3);gd=solid(0xe6b448,.25);rd=solid(0xb41820,.3,30);cu=solid(0x5a3018,.3);st=solid(0xc4ccd4,.2)
    blob((0,176,-3),(13.4,11.5,15.2),bz,.55,bone=H);blob((0,170,-3),(14.6,1.7,16.8),gd,.75,bone=H);blob((0,178,10.5),(2.0,8.5,2.2),gd,.8,bone=H)
    for q_ in range(9):a_=q_/8*3.1-.25;blob((0,178+math.sin(a_)*13.6,-3+math.cos(a_)*17.0),(1.9,4.2,3.9),rd,.8,bone=H,rx=-a_+1.57)
    for s in(1,-1):blob((s*12.4,167,3),(1.6,6.5,6.0),bz,.7,bone=H)
    for j_ in range(4):blob((18.5+j_*3.0,150.5-j_*3.8,-3),(5.8,2.6,9.0-j_*.6),bz if j_%2 else gd,.8,bone=LA)
    blob((0,136,15),(14,11,3.0),bz,.45);blob((0,146,17.0),(9,1.4,1.6),gd,.7);blob((0,127,17.0),(3.4,3.4,1.8),gd,.7)
    for q_ in range(7):blob((-13.5+q_*4.5,97,11.5),(1.9,8.0,1.6),cu,.7,bone='Spine');blob((-13.5+q_*4.5,91,12.4),(1.2,1.4,1.2),gd,.8,bone='Spine')
    blob((0,105,1),(18.6,3.4,13.6),gd,.75,bone='Spine');blob((5,132,-22),(2.2,24,1.4),st,.7,rz=.5);blob((-6.5,152,-22),(5.0,1.6,2.2),gd,.8,rz=.5);blob((0,128,-19.5),(13,17,2.6),rd,.45)
if cid=='Beylik':# garde beylical : chechia rouge a gland, epaulettes dorees, ceinture, sabre courbe
    rd=solid(0xb01c1e,.3,30);gd=solid(0xe0ac3c,.3);bl=solid(0x14224a,.3);wh=solid(0xefe8d8,.25);bk=solid(0x14121a,.2);st=solid(0xc4ccd4,.2)
    blob((0,176,-3),(13.2,8.6,15.0),rd,.55,bone=H);blob((0,184.6,-3),(11.6,1.6,13.2),rd,.7,bone=H);blob((0,186.6,-3),(1.6,1.6,1.6),bk,.9,bone=H);blob((-4,186.2,-11),(1.3,1.1,8.5),bk,.8,bone=H);blob((-6,180,-19),(2.0,5.5,2.0),bk,.9,bone=H);blob((0,168.4,-3),(13.6,1.5,15.6),gd,.75,bone=H)
    for s,bn in((1,LA),(-1,RA)):
        blob((s*20.5,149.5,-3),(8.4,2.8,9.2),gd,.85,bone=bn)
        for q_ in range(5):blob((s*27.5,146.4,-10+q_*3.6),(1.6,3.8,1.4),gd,.8,bone=bn)
    blob((0,104,1),(18.4,4.0,13.4),rd,.9,bone='Spine');blob((0,104,14),(4,3.4,1.6),gd,.8,bone='Spine');blob((0,126,-20),(12,15,4),bl,.4);blob((0,140,-23.6),(12.5,2,2.4),gd,.6)
    for s in(1,-1):blob((s*6,128,-24),(1.4,15,1.2),gd,.5,rz=s*.35)
    blob((13,112,-20),(1.6,1.6,22),st,.6,rx=.35);blob((13,119,0),(2.6,2.6,4),gd,.8,rx=.35)
if cid=='Magma':
    bk=solid(0x241c1e,.5,12);lv=lamp(0xff5a0c);bn_=solid(0xe2d2ae,.3);ir=solid(0x5a4a46,.3)
    blob((0,172,-2),(14.4,12,16.6),bk,.7,bone=H);blob((0,167.5,10),(10.6,2.0,5.6),lv,.5,bone=H);blob((0,182.5,-3),(1.4,2.2,13.5),lv,.45,bone=H)
    for s in(1,-1):
        for q_,(dx,dy,dz,r_) in enumerate(((14,176,-1,4.6),(19,179,3,3.9),(22.6,183,8,3.0),(24,187,13,2.0))):blob((s*dx,dy,dz),(r_,r_,r_*1.25),bn_,.95,bone=H)
        blob((s*7,180.5,-4),(1.0,1.6,10),lv,.4,bone=H)
    blob((0,125,-23),(15,19,7),bk,.35)
    for i_ in range(4):blob((0,112+i_*11,-31),(3.0,4.6,4.4),bn_,.9);
    for s in(1,-1):blob((s*9,126,-30),(1.3,14,1.6),lv,.35,rz=s*.25)
    for s,bn in((1,LA),(-1,RA)):blob((s*21,149,-3),(9.4,5,10),ir,.7,bone=bn);blob((s*22,154,-3),(1.4,1.2,8.4),lv,.4,bone=bn);blob((s*29,152,-3),(5.4,2.4,2.4),bn_,.9,bone=bn);blob((s*27,152,-10),(4.6,2.2,2.2),bn_,.9,bone=bn)
if cid=='Celeste':
    wh=solid(0xfaf7f0,.1);gd=solid(0xf0b838,.3);bl=solid(0x2f7fd8,.2);cy=lamp(0x7fe6ff);cr=solid(0xe4e8f0,.15)
    blob((0,172.5,-3),(13.6,11,16),wh,.85,bone=H);blob((0,173,-3),(14.2,2.2,16.8),gd,.8,bone=H);blob((0,167.5,10.5),(10.4,2.6,4.6),cy,.6,bone=H);blob((0,184,-4),(1.7,4.6,14),gd,.6,bone=H)
    for s in(1,-1):blob((s*14,177,-6),(1.3,3.4,8.5),gd,.7,bone=H,rx=-.4)
    blob((0,128,-21),(9,16,5),gd,.5);blob((0,132,-26),(3.6,3.6,2.6),cy,.95)
    for s in(1,-1):
        for q_ in range(7):
            L_=26-q_*2.3;a_=.28+q_*.17;blob((s*(8+math.cos(a_)*L_),142-q_*3.4,-26-math.sin(a_)*L_),(L_*.98,1.5,3.5),(wh,cr,wh,gd,wh,cr,gd)[q_],.8,rx=0,rz=s*(-.10)) if 0 else None
            M_=5
            for k_ in range(M_):t_=(k_+.5)/M_;blob((s*(7+math.cos(a_)*L_*2*t_),143-q_*2.4+t_*4,-24-math.sin(a_)*L_*2*t_),(L_/M_*1.35,1.3,3.9*(1-t_*.35)),(wh,cr,wh,gd,wh,cr,gd)[q_],.9,n=10)
    for s,bn in((1,LA),(-1,RA)):blob((s*20.5,149,-3),(8.4,4.2,9),gd,.85,bone=bn);blob((s*21,152.4,-3),(5.4,1.8,6),bl,.9,bone=bn)
if cid=='Raptor':
    gn=solid(0x5a7a30,.5,18);dg=solid(0x38501c,.5,18);bn_=solid(0xefe4c4,.25);or_=solid(0xc87428,.4,14);ey=lamp(0xffb400);lt=solid(0x6a4424,.4)
    blob((0,174,-1),(14,11.5,17),gn,.8,bone=H);blob((0,177,14),(9.5,6.0,11),gn,.75,bone=H);blob((0,173.5,20),(7.5,3.2,8),or_,.7,bone=H)
    for s in(1,-1):
        blob((s*9.4,181,8),(2.8,2.6,3.0),ey,.95,bone=H);blob((s*8.6,184,7),(3.8,1.6,5.4),or_,.8,bone=H);blob((s*3.4,182.5,23),(1.2,.9,1.4),dg,.9,bone=H)
        for i_ in range(4):blob((s*(8-i_*1.0),171,13+i_*4),(1.0,2.6,1.0),bn_,.95,bone=H)
    for i_ in range(5):blob((0,187-i_*2.6,2-i_*5.4),(1.4,5.4-.5*i_,3.0),or_,.9,bone=H)
    blob((0,125,-22),(13,18,6),lt,.4)
    for i_ in range(5):blob((0,146-i_*9,-30),(1.6,4.6,4.6),or_,.9)
    for i_ in range(9):blob((0,104-i_*1.6,-24-i_*6.2),(8-i_*.8,7-i_*.7,5.0),(gn,dg)[i_%2],.9,bone='Hips')
    for s,bn in((1,LA),(-1,RA)):
        blob((s*20.5,149,-3),(8.8,4.6,9.6),dg,.8,bone=bn)
        for q_ in(-6,0,6):blob((s*25,152,-3+q_),(4.4,2.0,1.6),bn_,.9,bone=bn)
if cid=='Djinn':
    pu=solid(0x4a2290,.25);p2=solid(0x6a38c0,.25);gd=solid(0xf0b030,.3);em=lamp(0x20ffa0)
    blob((0,178,-3),(17.5,8.5,19),pu,.95,bone=H);blob((0,184,-3),(13.5,7,15),p2,.95,bone=H);blob((0,190,-3),(8,5,9),pu,.95,bone=H)
    for i_ in range(6):a_=i_/6*math.pi;blob((0,181.5,-3),(1.5,8.6,19),gd,.95,bone=H,rx=0) if i_==0 else None
    blob((0,174,-3),(16.8,2.2,18.4),gd,.95,bone=H);blob((0,181,16.5),(3.8,4.8,2.6),em,.95,bone=H);blob((0,196,-3),(2.2,4.2,2.2),gd,.95,bone=H)
    for s in(1,-1):blob((s*3.0,192,10),(1.4,8,2.2),(em),.9,bone=H,rz=-s*.35)
    blob((0,127,-23),(12,20,5),pu,.6);blob((0,130,-28),(5.5,5.5,2.4),gd,.95);blob((0,130,-30),(3.2,3.2,2.2),em,.95)
    for i_ in range(7):blob(((-1)**i_*2.2*(i_>2),108-i_*3.4,-27-i_*3.6),(15-i_*1.4,3.0,4.2),(pu,p2)[i_%2],.8)
    for s,bn in((1,LA),(-1,RA)):blob((s*21,149,-3),(9.8,4.6,10.5),gd,.8,bone=bn);blob((s*22,152.8,-3),(6.4,2.0,7),pu,.9,bone=bn);blob((s*22,154.4,-3),(2.8,1.6,2.8),em,.95,bone=bn);blob((s*31,152,-3),(5,2,3),gd,.95,bone=bn,rz=s*.35)
if cid=='Cheminot':
    ny_=solid(0x1a2748,.45);rd=solid(0xc4221c,.3);gd=solid(0xf0b840,.22);bk=solid(0x14161a,.3);le_=solid(0x5a3218,.45,14);cu_=solid(0xc8743a,.22);gl_=lamp(0xffc860);st=solid(0xa8aeb6,.25)
    blob((0,176,-3),(15.2,7.5,17),ny_,.6,bone=H);blob((0,183,-3),(17.6,3.4,19),ny_,.85,bone=H);blob((0,177,-3),(15.8,2.4,17.8),rd,.6,bone=H);blob((0,173.5,14),(11,1.4,7.5),bk,.75,bone=H,rx=.25);blob((0,180,14.6),(3.4,3.4,1.4),gd,.95,bone=H)
    for s in(1,-1):blob((s*5.6,174.2,17),(4.2,3.8,3),gl_,.95,bone=H);blob((s*5.6,174.2,15.4),(5.2,4.8,3),cu_,.95,bone=H)
    blob((0,166,12.6),(7.4,1.8,3.2),solid(0x3a2414,.5),.95,bone=H)
    blob((0,128,-24),(12.5,16,8),le_,.55);blob((0,140,-24.6),(12.8,4.6,8.4),ny_,.7);blob((0,128,-32),(7,6,2),le_,.7);blob((0,128,-34),(2,2.4,1),gd,.9)
    blob((14,124,-25),(4,11,4),cu_,.95);blob((14,136,-25),(2.6,2,2.6),gd,.9);blob((-14,122,-25),(4.4,6.4,4.4),rd,.8);blob((-14,129,-25),(3,2,3),gd,.9)
    for s,bn in((1,LA),(-1,RA)):
        blob((s*20.6,150,-3),(8.8,4.0,9.4),ny_,.7,bone=bn);blob((s*20.8,153.4,-3),(7.4,1.4,8),gd,.55,bone=bn)
        for q_ in range(5):blob((s*(27.0),150.4,-9+q_*3),(1.3,3.0,1.1),gd,.95,bone=bn)
TUN=('Jebba','Kachab','Kerkni','Douz','Houli')
if cid in TUN:# le casque disparait : on garde le visage
    V0=R['V'];f0=np.asarray(R['tri_cp']).reshape(-1,3);u0=np.asarray(R['UV'])[np.asarray(R['UVI']).reshape(-1,3)].mean(1);dom=np.asarray(R['I'])[np.arange(len(V0)),np.argmax(np.asarray(R['W']),1)];hd=(dom[f0]==BN('Head')).all(1);c0=V0[f0].mean(1)
    face=(c0[:,2]>1.5)&(c0[:,1]<176.5)&(np.abs(c0[:,0])<8.6);px=np.clip((u0[:,0]%1*1023).astype(int),0,1023);py=np.clip(((1-u0[:,1]%1)*1023).astype(int),0,1023);SK=((r>95)&(r-b>14));sk0=SK[py,px]
    keep=~hd|((sk0&(c0[:,1]<170.5)&(np.abs(c0[:,0])<9.6))|(face&(c0[:,1]<169)&(c0[:,1]>153)&(c0[:,2]>6)&(np.abs(c0[:,0])<7.6)))&hd
    if cid!='Kerkni':
        hide=[BN(x) for x in nm if x in('Hips','Spine','Spine1','Spine2','LeftUpLeg','RightUpLeg')];tr_=np.isin(dom[f0],hide).all(1)&(c0[:,1]<147);keep&=~tr_
    print('casque',hd.sum(),(~keep).sum(),V0[f0[hd]].reshape(-1,3).min(0),V0[f0[hd]].reshape(-1,3).max(0));cp[0]=cp[0].reshape(-1,3)[keep];uvi[0]=uvi[0].reshape(-1,3)[keep];ni[0]=ni[0].reshape(-1,3)[keep];tm[0]=tm[0].reshape(-1)[keep]
def tissu(c,v=.18,ray=(),bas=(),plastron=None,n=90):# etoffe tissee : ray=(periode,largeur,couleur) en u ; bas=(v0,v1,couleur)
    a_=np.zeros((1024,1024,3),np.float32)+hx(c);xx=np.arange(1024)[None,:]*np.ones((1024,1));yy=np.arange(1024)[:,None]*np.ones((1,1024))
    for p_,w_,c_ in ray:a_[(xx%p_)<w_]=hx(c_)
    for v0,v1,c_ in bas:a_[(yy>=v0*1024)&(yy<v1*1024)]=hx(c_)
    if plastron:
        g_,e_=plastron;d_=np.abs(xx-512)
        a_[(d_<34)&(yy<560)]=hx(g_);a_[(d_<22)&(yy<552)&(((xx+yy)//11)%2==0)]=hx(e_);a_[(d_>60)&(d_<70)&(yy<430)]=hx(g_);a_[(np.abs(np.hypot(d_-65,(yy-440)))<24)&(yy>400)]=hx(g_)
    f_=(1-v/2+v*noise(n,3))*(.94+.06*np.sin(yy*1.6))*(.95+.05*np.sin(xx*1.3));TX.append(np.clip(a_*f_[...,None],0,255).astype(np.uint8));return len(T)+len(TX)-1
def nappe(ring,m,plis=12,amp=.05,ouvert=0,N=72,jambes=1,ep=1.0):# robe ou cape : anneaux (y,rx,rz,dz), plis, suit les cuisses ; ouvert = demi-angle ouvert devant
    global nv,nu,nn
    ys=[q[0] for q in ring];K=34;Y=np.linspace(ys[0],ys[-1],K);f=lambda i:np.interp(-Y,[-y for y in ys],[q[i] for q in ring]);rx,rz,dz=f(1),f(2),f(3);P_=np.zeros((K,N+1,3));U_=np.zeros((K,N+1,2));t0=ouvert
    for k in range(K):
        q=(ys[0]-Y[k])/(ys[0]-ys[-1])
        for j in range(N+1):
            u=j/N;an=t0+(math.tau-2*t0)*u;fo=1+amp*q**1.2*math.sin(plis*an+1.3*math.sin(an*2));P_[k,j]=(math.sin(an+math.pi)*rx[k]*fo*-1 if 0 else math.sin(an)*rx[k]*fo,Y[k]+1.6*q*math.sin(plis*an*.5),math.cos(an)*rz[k]*fo+dz[k]);U_[k,j]=((u+.5)%1 if not ouvert else u,1-q)
    du=np.gradient(P_,axis=1);dv=np.gradient(P_,axis=0);Nn=np.cross(dv,du);Nn/=np.linalg.norm(Nn,axis=2,keepdims=True)+1e-9
    ce=P_-np.stack([np.zeros_like(P_[...,0]),P_[...,1],dz[:,None]*np.ones((1,N+1))],2)
    if (Nn*ce).sum()<0:Nn=-Nn
    for sd in(1,-1):
        pp=P_ if sd>0 else P_-Nn*ep;F=[]
        for k in range(K-1):
            for j in range(N):
                a1=k*(N+1)+j;q4=(a1,a1+1,a1+N+2,a1+N+1);tr=[[q4[0],q4[3],q4[1]],[q4[1],q4[3],q4[2]]]
                if U_[k,j,0]>U_[k,j+1,0]+.5:pass
                F+=tr if sd>0 else [[t_[0],t_[2],t_[1]] for t_ in tr]
        F=np.array(F);v_=pp.reshape(-1,3);n0=np.cross(v_[F[:,1]]-v_[F[:,0]],v_[F[:,2]]-v_[F[:,0]])
        if (n0*(Nn.reshape(-1,3)*sd)[F[:,0]]).sum()<0:F=F[:,[0,2,1]]
        M_=len(v_);V.append(v_.copy());NR.append((Nn*sd).reshape(-1,3));UV.append(U_.reshape(-1,2));cp.append(F+nv);uvi.append(F+nu);ni.append(F+nn);tm.append(np.full(len(F),m))
        w=np.zeros((M_,4));ii=np.zeros((M_,4),int);y=v_[:,1];x=v_[:,0];lg=np.clip((98-y)/34,0,1)*.86*jambes;sL=np.clip(x/16+.5,0,1);sL=sL*sL*(3-2*sL);tp=np.clip((y-112)/20,0,1)
        ii[:,0]=BN('LeftUpLeg');ii[:,1]=BN('RightUpLeg');ii[:,2]=BN('Hips');ii[:,3]=BN('Spine2');w[:,0]=lg*sL;w[:,1]=lg*(1-sL);w[:,3]=(1-lg)*tp;w[:,2]=(1-lg)*(1-tp);W.append(w);I.append(ii);nv+=M_;nu+=M_;nn+=M_
def coque(c,h,m,cone_=.62,bas_=-1,n=26,bone='Head',rx=0,ep=1.1,ov=None):# capuche ou foulard : coquille ouverte devant le visage
    global nv,nu,nn
    PP=[];U=[];cr,sr=math.cos(rx),math.sin(rx)
    for i in range(n+1):
        for j in range(2*n+1):v=-math.pi/2+math.pi*i/n;u=math.tau*j/(2*n);d=np.array([math.cos(v)*math.sin(u),math.sin(v),math.cos(v)*math.cos(u)]);PP.append(d);U.append([j/(2*n),i/n])
    PP=np.array(PP);w0=np.array(h);M=np.array([[1,0,0],[0,cr,-sr],[0,sr,cr]]);fo=1+.022*np.sin(PP[:,1]*22+PP[:,0]*5);op=ov or (lambda d:d[2]>cone_ and d[1]<.62 and d[1]>-.80)
    for sd in(1,-1):
        v_=((PP*fo[:,None])*(w0-(0 if sd>0 else ep)))@M.T+np.array(c);nn_=(PP/w0);nn_/=np.linalg.norm(nn_,axis=1,keepdims=True);nn_=nn_@M.T*sd;F=[]
        for i in range(n):
            for j in range(2*n):
                a1=i*(2*n+1)+j;d=PP[[a1,a1+1,a1+2*n+1,a1+2*n+2]].mean(0)
                if op(d) or d[1]<bas_:continue
                F+=[[a1,a1+1,a1+2*n+1],[a1+1,a1+2*n+2,a1+2*n+1]]
        F=np.array(F);n0=np.cross(v_[F[:,1]]-v_[F[:,0]],v_[F[:,2]]-v_[F[:,0]])
        if (n0*nn_[F[:,0]]).sum()<0:F=F[:,[0,2,1]]
        V.append(v_);NR.append(nn_);UV.append(np.array(U));cp.append(F+nv);uvi.append(F+nu);ni.append(F+nn);tm.append(np.full(len(F),m));w=np.zeros((len(v_),4));w[:,0]=1;W.append(w);I.append(np.full((len(v_),4),BN(bone)));nv+=len(v_);nu+=len(v_);nn+=len(v_)
def tore(c,R0,r0,m,bone='Head',rx=0,rz=0,ov=1.12,n=44,k=12):# tour de turban, collier
    global nv,nu,nn
    PP=[];Q=[];U=[];cr,sr,cz,sz=math.cos(rx),math.sin(rx),math.cos(rz),math.sin(rz);M=np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[1,0,0],[0,cr,-sr],[0,sr,cr]])
    for i in range(n+1):
        for j in range(k+1):a1=i/n*math.tau;b1=j/k*math.tau;q=r0*(1+.10*math.sin(a1*9+b1*2));PP.append(M@np.array([(R0+q*math.cos(b1))*math.sin(a1),q*1.15*math.sin(b1),(R0*ov+q*math.cos(b1))*math.cos(a1)])+np.array(c));Q.append(M@np.array([math.cos(b1)*math.sin(a1),math.sin(b1),math.cos(b1)*math.cos(a1)]));U.append([i/n*3,j/k])
    F=[]
    for i in range(n):
        for j in range(k):a1=i*(k+1)+j;F+=[[a1,a1+k+1,a1+1],[a1+1,a1+k+1,a1+k+2]]
    F=np.array(F);v_=np.array(PP);nn_=np.array(Q);n0=np.cross(v_[F[:,1]]-v_[F[:,0]],v_[F[:,2]]-v_[F[:,0]])
    if (n0*nn_[F[:,0]]).sum()<0:F=F[:,[0,2,1]]
    V.append(v_);NR.append(nn_);UV.append(np.array(U));cp.append(F+nv);uvi.append(F+nu);ni.append(F+nn);tm.append(np.full(len(F),m));w=np.zeros((len(v_),4));w[:,0]=1;W.append(w);I.append(np.full((len(v_),4),BN(bone)));nv+=len(v_);nu+=len(v_);nn+=len(v_)
def manches(m,b=None,L=1.0,g=1.0):# manches larges
    for s,bn,fb in((1,LA,'LeftForeArm'),(-1,RA,'RightForeArm')):
        blob((s*24,146,-3),(12.5*L,8.0*g,9.8*g),m,.8,bone=bn)
        if b is not None:blob((s*(24+12.4*L),146,-3),(1.3,8.3*g,10.1*g),b,.8,bone=bn)
ROB=[(151,11,12.5,-1),(146,17.5,16.5,-1),(136,21,21.5,-1),(118,20.5,21.5,-1),(100,20,19,-1),(74,22,20,-1),(46,25,22.5,-1),(27,27.5,25,-1)]
def tete(c=None):blob((0,170.5,-3.4),(9.9,10.6,11.2),c or solid(0x17120e,.5,70),.98,bone=H);[blob((s*8.9,164,-.5),(1.5,3.2,2.2),solid(0xb98660,.1),.95,bone=H) for s in(1,-1)]
if cid=='Jebba':# jebba brodee, chechia, sacoche de cuir
    je=tissu(0xeee4cc,.16,bas=((.965,1,0xc8963a),),plastron=(0xc8963a,0xf4ead2));gd=solid(0xc8963a,.4,60);rd=solid(0xb01824,.22,60);dk=solid(0x7c0f18,.3);bk=solid(0x14100d,.4,60);le=solid(0x7a4a28,.4);gr=solid(0x1f6b4a,.35,40)
    tete();blob((0,177.6,-3.6),(10.5,6.2,11.7),rd,.66,bone=H);blob((0,183.4,-3.6),(9.0,.8,10.0),dk,.8,bone=H);blob((0,184.8,-3.4),(1.2,1.6,1.2),bk,.95,bone=H);blob((-6.5,184,-13.5),(1.5,6.4,1.5),bk,.9,bone=H,rx=.2);tore((0,151.4,-1),8.6,1.5,gd,'Spine2')
    nappe(ROB,je,11,.05);manches(je,gd,1.0,1.05);blob((-19,100,8),(3.6,10,9),le,.5,bone='Hips');blob((-21.6,103,8),(1.4,5,8.6),gr,.6,bone='Hips');blob((-23,100,8),(.9,1.6,1.6),gd,.95,bone='Hips');nappe([(152,9,19,0),(149,12,20,0)],le,1,0,0,24,0) if 0 else None
if cid=='Kachab':# kachabia de laine rayee, capuche
    br=tissu(0x6a482c,.45,ray=((64,9,0xe2d6bc),(64,4,0x3a2416),(128,3,0x9a2420)),bas=((.97,1,0x3a2416),),n=120);b2=tissu(0x6a482c,.45,ray=((86,10,0xe2d6bc),),n=120);dk=solid(0x33200f,.3);rd=solid(0x9a2420,.4,60);wh=solid(0xe6dac0,.3)
    tete();coque((0,171,-4),(12.8,14.8,15.0),b2,.60,-1,rx=.0);blob((0,184,-17),(4.6,4.8,7.4),b2,.9,bone=H,rx=.75);coque((0,150,-3),(17,10,15),b2,.9,-.35,bone='Spine2',ov=lambda d:d[1]>.72)
    nappe([(y,rx*1.07,rz*1.07,dz) for y,rx,rz,dz in ROB],br,9,.06);manches(b2,wh,1.08,1.18);[blob((0,147-q*4.2,16.6+min(q,2)*2.6),(1.2,1.0,1.0),rd,.95) for q in range(6)]
if cid=='Kerkni':# pecheur de Kerkennah
    pa=solid(0xdcc078,.6,90);p2=solid(0xa8843e,.6,80);rd=solid(0xb8242c,.3,40);wh=solid(0xf0e8d6,.3);nt_=solid(0x2f7a70,.7,120);tc_=solid(0xb8643a,.35);co=solid(0xc89a5c,.5,90);or_=solid(0xf08a1c,.25)
    tete(solid(0x5c554e,.5,70));nappe([(180.5,10.2,11.4,-3),(178.6,15,16,-3),(176.8,20.5,21.8,-3),(174.4,24.2,25.6,-3)],pa,5,.05,0,56,0,.9) if 0 else None
    blob((0,178.2,-3),(23.5,1.1,25),pa,.98,bone=H);blob((0,179.1,-3),(18,1.0,19.4),p2,.98,bone=H);blob((0,179.8,-3),(16.4,1.0,17.6),pa,.98,bone=H);blob((0,183,-3),(10.7,5.8,11.9),pa,.8,bone=H);tore((0,180.6,-3),10.9,1.1,rd);blob((0,158,10.6),(5.6,3.6,3.0),solid(0x6a625a,.4,80),.95,bone=H)
    tore((0,151.6,0),9.4,2.6,rd,'Spine2',rx=.12);blob((-5,130,-23),(12.5,13.5,6.0),nt_,.85);[blob((-5+11*math.cos(a),130+12*math.sin(a),-26.4),(1.9,1.9,1.9),or_,.95) for a in np.arange(0,6.2,.79)]
    blob((11,122,-25),(6.2,8.4,6.0),tc_,.95);blob((11,132,-25),(2.6,3.6,2.6),tc_,.9);blob((11,136,-25),(3.4,1.0,3.4),co,.95)
    for s,bn in((1,LA),(-1,RA)):blob((s*22,148.4,-3),(9.6,6.0,8.8),wh,.85,bone=bn);blob((s*31,147.4,-3),(1.4,6.4,8.8),rd,.8,bone=bn)
if cid=='Douz':# cavalier de Douz : cheche, burnous, sabre
    wh=solid(0xf4eddc,.2,24);cr=solid(0xdccba4,.3,30);je=tissu(0x2a5492,.2,bas=((.95,.965,0xe2aa3c),(.98,1,0xe2aa3c)));bu=tissu(0xf2ead8,.2,bas=((.95,1,0xd8a238),));gd=solid(0xd8a238,.35);le=solid(0x6e3c1c,.45);rd=solid(0xa81e28,.3,50)
    tete();[tore((0,175.4+q*2.3,-3.2),(11.0,10.6,9.4,7.6)[q],(2.9,2.8,2.6,2.5)[q],(wh,cr,wh,wh)[q],H,rx=(-1)**q*.14,rz=(-1)**(q//2)*.13) for q in range(4)];blob((0,184,-3.2),(6.8,3.0,7.6),wh,.95,bone=H);blob((0,158.6,3.4),(10.2,6.2,9.6),wh,.92,bone=H);tore((0,153,-1),10.6,3.6,wh,'Spine2',rx=.10);blob((8,158,-13),(2.8,14,2.0),wh,.8,bone=H,rz=.10)
    nappe(ROB,je,10,.05);nappe([(153,15,14,-2),(148,24,18.5,-3),(134,27,24,-5),(100,28,27,-7),(62,31,31,-9),(34,34,35,-11)],bu,8,.07,.95,64,.5);manches(wh,gd,.9,1.0);tore((0,104,-1),20.4,2.0,rd,'Hips',ov=1.02);blob((0,104,20.6),(4.4,3.2,1.2),gd,.5,bone='Hips')
    blob((23.5,92,-4),(1.6,2.6,27),le,.7,bone='Hips',rx=.42);blob((23.5,104,21),(1.6,4.6,2.0),gd,.9,bone='Hips',rx=.42)
if cid=='Houli':# combattante du Sud : houli raye, fibules
    ho=tissu(0xa41a28,.24,bas=((.70,.715,0xe2aa3c),(.73,.755,0xf0e6d0),(.77,.785,0xe2aa3c),(.86,.875,0xd8641c),(.89,.93,0x4a0a12),(.945,1,0xe2aa3c)));fo=tissu(0xa41a28,.24,bas=((.30,.315,0xe2aa3c),(.34,.355,0xf0e6d0),(.38,.395,0xe2aa3c)));gd=solid(0xe2aa3c,.35,50);si=solid(0xdcdfe2,.2);bl=solid(0x24508e,.3,50);r2=solid(0x7c1420,.3,50);rd_=solid(0xc81e2c,.2)
    tete();coque((0,170,-4),(12.6,14.6,14.8),fo,.66,-1);[blob((10.0*math.sin(q*.16),176.2-q*q*.05,-3.4+12.2*math.cos(q*.16)),(.62,.95,.5),si,.95,bone=H) for q in range(-5,6)];blob((0,159.6,6.2),(8.8,5.4,7.6),r2,.85,bone=H)
    coque((0,149,-3),(20,13,17.5),fo,.9,-.55,bone='Spine2',ov=lambda d:d[1]>.70);nappe(ROB,ho,12,.055);tore((0,104,-1),20.2,1.9,gd,'Hips',ov=1.03);manches(ho,gd,1.0,1.08)
    for s in(1,-1):blob((s*13.4,145.5,14.6),(2.7,2.7,.9),si,.35,rz=.785);blob((s*13.4,145.5,15.6),(1.0,1.0,.8),rd_,.95)
    for rw,(y0,n_,sp) in enumerate(((150.0,4,2.3),(147.0,5,2.5),(143.6,6,2.7))):[blob((q*sp,y0-4.6+.11*q*q*sp*.6,14.6+rw*2.0-.035*q*q),(1.0,1.0,.8),(si,gd,si)[rw],.95) for q in range(-n_,n_+1)]
if cid=='Nomade':
    ro=solid(0xf2708e,.5,16);wh=solid(0xfdf4ee,.5,16);cr_=solid(0xffa8c4,.08);gd=solid(0xf0b840,.22);vi_=solid(0x2a1830,.08);le_=solid(0x7a4a34,.5);tu=solid(0x2aa8a0,.3)
    blob((0,176,-4),(16,12,18),wh,.95,bone=H);blob((0,174,-3),(17.2,3.6,19),ro,.6,bone=H,rz=.12);blob((0,181,-3),(16,3.4,17.6),ro,.6,bone=H,rz=-.16);blob((0,187,-4),(11.5,3.6,12.6),wh,.95,bone=H);blob((0,163.5,9),(11.4,8,10),wh,.95,bone=H);blob((0,159,9.5),(12,2.4,10.6),ro,.7,bone=H)
    blob((0,171.6,16.6),(10.6,3.9,4.2),vi_,.45,bone=H);blob((0,182,15),(2.6,3.4,2),cr_,.95,bone=H);blob((0,178.6,15.4),(1.8,1.4,1.4),gd,.95,bone=H)
    blob((0,150,-15),(15,6,9),wh,.95);blob((5,134,-24),(5,16,3.4),ro,.9,rz=.1);blob((-4.5,130,-24.6),(4.6,18,3.2),wh,.9,rz=-.08)
    blob((0,122,-24),(12.8,11,7),le_,.5);blob((0,113,-25),(14,4.6,5),ro,.95)
    for i_,(x_,h_) in enumerate(((-7,9),(0,13),(6.5,8))):blob((x_,136+h_*.4,-27),(2.6,h_,2.6),cr_,.95,rz=x_*-.03)
    for s,bn in((1,LA),(-1,RA)):blob((s*20.6,149,-3),(9.4,4.6,10),wh,.9,bone=bn);blob((s*20.8,152.8,-3),(7.0,1.8,7.6),ro,.7,bone=bn);blob((s*21,154.6,-3),(2.4,1.8,2.4),tu,.95,bone=bn)
if cid=='Marin':
    yl=solid(0xe0a81c,.25);yd=solid(0xa87a10,.4);og=solid(0xe05a18,.5,14);rf=solid(0xd8dce0,.2);ro_=solid(0xb89a68,.7,18);bk=solid(0x181c20,.4);st=solid(0x8c949a,.25);gl_=lamp(0xfff0b8)
    blob((0,176,-3),(14.6,8,16.6),yl,.9,bone=H);blob((0,171,-6),(20,2.0,24),yl,.92,bone=H,rx=-.12);blob((0,174.5,-3),(15.4,1.8,17.2),yd,.8,bone=H);blob((0,177,14.6),(3.6,3.6,3),gl_,.95,bone=H);blob((0,177,13),(4.6,4.6,2.6),bk,.9,bone=H)
    blob((0,150,-10),(16,6,12),og,.7);blob((0,132,-23),(13,18,7),og,.55);[blob((0,122+k*9,-30.2),(12.6,1.6,1.6),rf,.7) for k in range(3)]
    for k in range(5):blob((-15,124+k*2.4,-26),(6.6-abs(k-2)*.6,1.5,6.6-abs(k-2)*.6),ro_,.95)
    blob((13,138,-28),(1.6,26,1.6),st,.9,rz=.18);blob((8.6,163,-28),(5.6,2.0,1.8),st,.8,rz=.18)
    for s,bn in((1,LA),(-1,RA)):blob((s*20.6,150,-3),(9.2,4.4,9.8),yl,.85,bone=bn);blob((s*20.8,153.8,-3),(7.6,1.4,2.0),rf,.7,bone=bn)
if cid=='Chef':
    wh=solid(0xfdfaf2,.12);rd=solid(0xd0241c,.25);gd=solid(0xe8b040,.3);st=solid(0xb8bec6,.25);wd_=solid(0x8a5a30,.4);gn=solid(0x3f8a34,.3);dk_=solid(0x9a1410,.3)
    blob((0,174,-3),(15.2,6,17),wh,.6,bone=H);blob((0,177.5,-3),(15.8,2.2,17.6),rd,.6,bone=H)
    for i_ in range(8):a_=i_/8*math.tau;blob((math.cos(a_)*10.5,188,-3+math.sin(a_)*11),(9.5,8,9.5),wh,.95,bone=H)
    blob((0,192,-3),(12,7,12.5),wh,.95,bone=H);blob((0,167,13),(5,2.2,3.2),rd,.7,bone=H)
    blob((0,128,-24),(12.5,17,8),rd,.75);blob((0,146,-24),(13.0,2.2,8.6),gd,.75);blob((0,110,-24),(13.0,2.2,8.6),gd,.75);blob((0,129,-32),(7,8,1.6),wh,.9);blob((0,129,-33.4),(2.2,5.2,1.2),dk_,.95,rz=.5);blob((2.6,134.5,-33.4),(1.6,1.6,1.2),gn,.95)
    for s in(1,-1):cyl_=0;blob((s*13,140,-27),(1.5,22,1.5),wd_,.9,rz=s*-.35);blob((s*20.5,160,-27),(4.6,7,1.6),st if s>0 else wd_,.9,rz=s*-.35)
    for s,bn in((1,LA),(-1,RA)):blob((s*20.5,149,-3),(8.8,4.2,9.4),wh,.8,bone=bn);blob((s*20.8,152.6,-3),(6.0,1.8,6.4),rd,.85,bone=bn);blob((s*20.8,154.2,-3),(2.4,1.4,2.4),gd,.95,bone=bn)
if cid=='Rodeur':
    ru=solid(0x24251f,.4,16);ld=solid(0x5c3f24,.45,14);st=solid(0x7c807c,.45,14);rs_=solid(0x9a5a2c,.6,12);ye=solid(0xe0a820,.35);le=lamp(0x9aff50);gr_=solid(0x5e6a3c,.4)
    blob((0,174,-4),(15,10.5,17),gr_,.95,bone=H);blob((0,166,13.5),(8.8,6.6,6.4),ru,.8,bone=H)
    for s in(1,-1):blob((s*5.6,171,17),(4.0,3.6,3.2),le,.95,bone=H);blob((s*5.6,171,15.6),(4.8,4.4,3),st,.95,bone=H);blob((s*8.4,162.5,17),(3.6,3.6,4.2),st,.7,bone=H,rx=.3)
    for i_ in range(4):blob((0,184.6,-14+i_*7),(2.0,2.6,2.2),st,.7,bone=H)
    blob((0,127,-23),(13.5,18,7.5),ld,.45);blob((0,148,-25),(17,5.4,5.4),gr_,.95);blob((8,124,-32),(5,8,3.6),ye,.5);blob((-7,126,-32),(4.4,10,4.0),st,.95);blob((-7,137,-32),(2.4,2.6,2.4),rs_,.8)
    for s,bn in((1,LA),(-1,RA)):
        blob((s*21,149,-3),(9.8,4.6,10.4),ru,.95,bone=bn);blob((s*22,152,-3),(7.4,2.0,8),rs_,.6,bone=bn)
        for q_ in(-5,1,7):blob((s*(24 if s>0 else 22),155.6,-4+q_),(1.2,4.4,1.2),st,.95,bone=bn,rz=-s*.4) if s>0 else None
if cid=='Astro':
    w_=solid(0xf2f3f5,.1);orr=solid(0xe8762a,.15);gd=solid(0xf2b63c,.15);gy=solid(0x6c7682,.2);cy=lamp(0x40d8ff)
    blob((0,169,-1),(17.5,16,18.5),w_,.95,bone=H);blob((0,170,7),(13.4,10,13.4),gd,.9,bone=H);
    for s in(1,-1):blob((s*17,170,-2),(2.4,4,4),orr,.7,bone=H);blob((s*8,184,4),(1.8,1.6,3),cy,.6,bone=H)
    blob((0,126,-24),(16,22,9.5),w_,.35);blob((0,150,-24),(12,3.4,8),gy,.5);blob((0,147.5,-31),(3.4,3,3.4),cy,.8)
    for s,bn in((1,LA),(-1,RA)):blob((s*11,126,-31),(4.2,19,4.2),orr,.6);blob((s*21,148.5,-3),(9.4,5.4,10.5),w_,.85,bone=bn);blob((s*29,148.5,-3),(2.2,5.9,9.6),orr,.8,bone=bn)
os.makedirs(D+cid,exist_ok=True)
R.update(V=np.concatenate(V),NRM=np.concatenate(NR),UV=np.concatenate(UV),tri_cp=np.concatenate(cp),UVI=np.concatenate(uvi),NI=np.concatenate(ni),tri_m=np.concatenate(tm),W=np.concatenate(W),I=np.concatenate(I).astype(R['I'].dtype))
pickle.dump(R,open(D+cid+'/rig.pkl','wb'));np.save(D+cid+'/tex.npy',np.concatenate([T,np.stack(TX)]));np.savez(D+cid+'/glow.npz',g=glow,l=np.array(GLOWS,int));print(cid,len(TX))
