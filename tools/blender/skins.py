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
 Punic=dict(cam=[0xe6d8bc,0xdccfb4,0xd3c6ac,0xe6d8bc,0xcabea5],gear=[2.5,1.75,.85],add=[34,20,2],mix=.55),
 Neon=dict(cam=[0x141a28,0x131826,0x121724,0x141a28,0x111623],gear=[.62,.68,.95],add=[4,6,14],mix=.7),
 Snow=dict(cam=[0xe6ecf2,0xdce2e8,0xd3d9de,0xe6ecf2,0xcacfd4],gear=[2.05,2.1,2.15],add=[46,52,60],mix=.8),
 Corsair=dict(cam=[0xece2cc,0xe2d8c3,0xd9cfbb,0xece2cc,0xcfc6b3],gear=[2.1,1.4,.72],add=[26,12,2],mix=.6),
 Diver=dict(cam=[0x3a5a5c,0x375658,0x355254,0x3a5a5c,0x334f50],gear=[1.6,1.45,.9],add=[18,14,4],mix=.7),
 Circus=dict(cam=[0xf0ece2,0xe6e2d8,0xdcd9cf,0xf0ece2,0xd3cfc6],gear=[.95,.9,.95],add=[10,6,10],mix=.6),
 Magma=dict(cam=[0x241c1c,0x221a1a,0x211919,0x241c1c,0x1f1818],gear=[.8,.62,.55],add=[16,5,2],mix=.7),
 Celeste=dict(cam=[0xf4f1ea,0xeae7e0,0xe0ddd7,0xf4f1ea,0xd6d4cd],gear=[2.4,1.95,1.1],add=[48,34,8],mix=.8),
 Raptor=dict(cam=[0x6a5a3a,0x655637,0x615235,0x6a5a3a,0x5d4f33],gear=[1.7,1.3,.75],add=[14,9,2],mix=.6),
 Djinn=dict(cam=[0x5a68b0,0x5663a8,0x525fa1,0x5a68b0,0x4f5b9a],gear=[2.2,1.65,.6],add=[34,22,4],mix=.65),
 Cheminot=dict(cam=[0x1c2846,0x1a2643,0x192440,0x1c2846,0x18233d],gear=[1.3,.75,.55],add=[14,7,3],mix=.6),
 Nomade=dict(cam=[0xf2ebe0,0xe8e1d7,0xded8ce,0xf2ebe0,0xd4cec5],gear=[1.7,1.15,1.15],add=[24,14,14],mix=.7),
 Jebba=dict(cam=[0xf0ead8,0xece4d0,0xf0ead8,0xf2ecdc,0xe8e0cc],gear=[1.9,1.05,.80],add=[30,8,8],mix=.75),
 Kachab=dict(cam=[0x8a8f86,0x80867e,0x767c74,0x949a90,0x6c726a],gear=[1.35,.95,.62],add=[16,9,3],mix=.72),
 Kerkni=dict(cam=[0xd8cdb0,0xcfc4a6,0xc6ba9a,0xe0d6bc,0xbcb090],gear=[1.7,1.4,.85],add=[20,14,6],mix=.70),
 Douz=dict(cam=[0xe8dec8,0xe2d8c0,0xdcd0b6,0xeee6d4,0xd8ccb2],gear=[1.6,1.05,.55],add=[22,11,2],mix=.75),
 Houli=dict(cam=[0x24303f,0x202b38,0x2a3848,0x1c2632,0x30404f],gear=[1.9,1.25,.60],add=[26,12,4],mix=.70),
 Forest=dict(cam=[0x3c4a2c,0x39472a,0x374428,0x3c4a2c,0x344126],gear=[1.45,1.10,.62],add=[12,12,4],mix=.72),
 Matmat=dict(cam=[0x8a6a48,0x846545,0x7e6142,0x8a6a48,0x795d3f],gear=[1.55,1.15,.70],add=[20,13,4],mix=.75),
 Gladia=dict(cam=[0xb0825a,0xa87c56,0xa17752,0xb0825a,0x9a724f],gear=[1.9,1.25,.55],add=[24,13,2],mix=.7),
 Beylik=dict(cam=[0x1c2a52,0x1a284e,0x19264b,0x1c2a52,0x182448],gear=[2.0,1.35,.55],add=[26,15,3],mix=.7),
 Marin=dict(cam=[0x3a4450,0x37414c,0x353e49,0x3a4450,0x333b46],gear=[.75,.85,1.0],add=[6,10,14],mix=.72),
 Chef=dict(cam=[0xf6f2ea,0xece8e0,0xe2ded7,0xf6f2ea,0xd8d4cd],gear=[2.2,.75,.6],add=[30,6,4],mix=.75),
 Rodeur=dict(cam=[0x4a4638,0x474335,0x444033,0x4a4638,0x413d31],gear=[1.35,1.05,.8],add=[10,8,4],mix=.55),
 Astro=dict(cam=[0xeef0f2,0xe4e6e8,0xdadcde,0xeef0f2,0xd1d3d4],gear=[2.2,2.25,2.3],add=[50,52,56],mix=.75))[cid]
t=T[0].astype(np.float32);r,g,b=t[...,0],t[...,1],t[...,2];blue=np.clip((b-r-14)/22.,0,1);blue=np.asarray(Image.fromarray((blue*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)))/255.
lum=(r*.3+g*.55+b*.15)/118.;P=[hx(c) for c in C['cam']];n1,n2,n3=noise(9),noise(12),noise(16);q=lambda n,p:n>np.quantile(n,p)
base=np.zeros((1024,1024,3),np.float32)+P[0]
if cid=='Corsair' and 0:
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
GLOWS=[];MET=[]
def metal(c,v=.10):
    i=solid(c,v,26);MET.append(i);return i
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
if cid=='Punic' and 0:
    gd=solid(0xd8a238,.35);rd=solid(0xb01a1c,.4,14);dr=solid(0x6e1012,.3);br=solid(0x8a5a24,.4)
    blob((0,173,-2),(14,10,16.5),gd,.9,bone=H);blob((0,185.5,-3),(2.4,6.5,18.5),rd,.55,bone=H);blob((0,180,-3),(3.1,3.4,17),dr,.5,bone=H);blob((0,165,12.5),(12.5,2,3),gd,.6,bone=H)
    blob((0,123,-38),(23,1.3,27),rd,.3,rx=-.95);blob((0,147,-15),(20,3.4,7),dr,.6);blob((0,128,-19),(17,1.5,17),gd,.95,rx=-1.15);blob((0,129,-20.5),(5,1.5,5),rd,.95,rx=-1.15)
    for s,bn in((1,LA),(-1,RA)):blob((s*20,149,-3),(8.5,4.5,9.5),gd,.85,bone=bn);blob((s*24,146,-3),(8,3.6,8.6),br,.85,bone=bn)
if cid=='Neon' and 0:
    bk=solid(0x141a26,.2);cy=lamp(0x18e4ff);mg=lamp(0xff2bd0);gy=solid(0x39455a,.2)
    blob((0,172,-2),(13.6,11.5,16.2),bk,.75,bone=H);blob((0,167,9.5),(11.2,3.2,6),cy,.5,bone=H);blob((0,183,-4),(1.2,1.6,12),cy,.4,bone=H);
    for s in(1,-1):blob((s*9,178.5,-5),(1.0,1.4,9),mg,.4,bone=H)
    blob((0,127,-22),(13,18,7),bk,.32);blob((0,142,-25),(8.6,4.2,8.6),gy,.9);blob((0,145.6,-25),(5.6,1.6,5.6),cy,.9)
    for s,bn in((1,LA),(-1,RA)):blob((s*11,128,-28),(1.2,13,1.8),mg if s>0 else cy,.3);blob((s*20.5,149,-3),(8.5,4.2,9),gy,.55,bone=bn);blob((s*20.5,153,-3),(1.3,1.0,8),cy,.35,bone=bn);blob((s*34,147.5,-4),(1.2,2.6,4.6),cy,.4,bone=bn)
if cid=='Snow' and 0:
    w_=solid(0xeef3f8,.12);bl=solid(0x9fb2c6,.2);orr=solid(0xf07a1c,.2);br=solid(0x8a5e34,.4);dk=solid(0x2a323c,.2)
    blob((0,172,-3),(14.4,12,17),w_,.85,bone=H);blob((0,168,10.5),(11.5,3.8,5),orr,.55,bone=H);blob((0,168,-1),(14.8,1.7,17.2),dk,.8,bone=H)
    blob((0,125,-22),(14,19,7.5),w_,.3);blob((0,110,-30),(9.5,8,3),bl);blob((0,151,-22),(18,5.8,5.8),bl,.6)
    for s in(1,-1):blob((s*6.6,138,-32),(5.2,1.1,14),br,.8,rx=-.75);blob((s*6.6,138.6,-32),(3.6,1.1,11.5),dk,.8,rx=-.75)
    for s,bn in((1,LA),(-1,RA)):blob((s*20.5,148.5,-3),(8.2,4,9),w_,.7,bone=bn)
if cid=='Corsair' and 0:
    rd=solid(0xb3202a,.35,14);gd=solid(0xe0ac3c,.3);st=solid(0xc4ccd4,.2);br=solid(0x5e3a1c,.4);wh=solid(0xefe6d0,.3)
    blob((0,173.5,-3),(14.6,8.2,17.2),rd,.8,bone=H);blob((0,179.5,-4),(12.6,6.4,14.6),wh,.9,bone=H);blob((0,176,13.6),(2.6,3.2,2),gd,.9,bone=H);blob((2,184,10),(1.6,6,2.6),rd,.8,bone=H,rx=-.5)
    for q_ in(-1,1):blob((q_*3.5,150,-19),(2.2,10,1.2),rd,.6,rx=-.5)
    blob((0,122,-30),(19,1.3,18),rd,.35,rx=-1.05);blob((2,135,-24),(3.0,1.0,25),st,.5,rx=-.55,rz=.5);blob((-6,150,-10),(5.5,1.4,3),gd,.6,rz=.5)
    for s,bn in((1,LA),(-1,RA)):blob((s*20,149,-3),(8.4,3.8,9),gd if s>0 else br,.85,bone=bn)
    blob((0,104,1),(18.5,4.2,13.5),rd,.9,bone='Spine')
if cid=='Diver' and 0:
    br=solid(0xb8762e,.35);gl=lamp(0x40ffe0);dk=solid(0x16242c,.2);ye=solid(0xf2b01c,.2);st=solid(0x9aa6ae,.2)
    blob((0,170,-1),(16.5,15.5,17.5),br,.95,bone=H);blob((0,170,12),(8.6,8.6,6),gl,.95,bone=H);blob((0,186,-2),(3.4,2.4,3.4),st,.8,bone=H)
    for s in(1,-1):blob((s*15.5,170,1),(3,5.4,5.4),gl,.95,bone=H);blob((s*7.4,126,-26),(6.6,21,6.6),ye,.8);blob((s*7.4,148.5,-26),(2.6,3,2.6),st,.8)
    blob((0,126,-20),(14,15,3),dk,.4);blob((0,150,0),(20,3.6,15),br,.8)
    for s,bn in((1,LA),(-1,RA)):blob((s*21,148.5,-3),(8,4.4,9),br,.85,bone=bn)
if cid=='Circus' and 0:
    bk=solid(0x15131a,.2);rd=solid(0xd01c38,.25);gd=solid(0xffc21a,.3);wh=solid(0xf6ecd8,.2)
    blob((0,171.5,-3),(18.5,1.6,20),bk,.95,bone=H);blob((0,179.5,-3),(12.8,9.5,15),bk,.7,bone=H);blob((0,174.5,-3),(13.4,2.4,15.6),rd,.75,bone=H);blob((0,189,-3),(13.3,1.0,15.4),gd,.8,bone=H)
    blob((0,120,-30),(17,1.3,22),rd,.35,rx=-1.0);blob((0,120.9,-30.6),(13,1.1,18),gd,.35,rx=-1.0);blob((0,121.6,-31.2),(11.6,1.1,16.4),rd,.35,rx=-1.0)
    for s,bn in((1,LA),(-1,RA)):
        blob((s*20.5,149.5,-3),(8.2,2.6,9),gd,.85,bone=bn)
        for q_ in range(5):blob((s*27,146.5,-10+q_*3.6),(1.6,3.6,1.3),gd,.7,bone=bn)
if cid=='Forest' and 0:# garde forestier d'Ain Draham : bonnet de laine a motif, echarpe rouge, veste verte doublee, corde et hachette
    g1_=solid(0x274430,.35,28);g2_=solid(0x3c6040,.35,28);ln=solid(0x7c2a24,.35,28);iv=solid(0xd8cba8,.3);vt=solid(0x2e4a2c,.35,30);co=solid(0xc89a5c,.35);br=solid(0x5e3c20,.35,30);st=solid(0xc4ccd4,.2)
    for j_,c_ in enumerate((g1_,g1_,iv,g2_,g1_)):blob((0,170+j_*3.5,-3),(14.0-j_*.9,2.9,15.8-j_*1.0),c_,.6,bone=H)
    blob((0,188.5,-3),(3.4,3.2,3.4),g2_,.7,bone=H);blob((0,158.5,1),(13.0,4.6,12.6),ln,.6,bone='Neck');blob((7,142,15.5),(3.4,13,2.4),ln,.6,rz=-.12);blob((7,130,16),(3.4,1.6,2.4),br,.7)
    blob((0,151,-12),(15,4.6,6.5),iv,.45);blob((0,128,-21),(13.5,17,4.2),vt,.45)
    for q_ in range(10):a_=q_/10*6.283;blob((math.cos(a_)*8.5,130+math.sin(a_)*10,-25.5),(2.4,2.4,1.6),co,.75)
    blob((0,104,1),(18.6,3.6,13.6),br,.85,bone='Spine');blob((-14.5,98,4),(2.0,10,2.2),br,.7,bone='Spine');blob((-14.5,107.5,7),(2.0,3.2,5.0),st,.7,bone='Spine');blob((13.5,99,9),(4.4,5.4,3.4),br,.6,bone='Spine')
if cid=='Matmat' and 0:# guerrier de Matmata : cheche clair, kachabia rayee a capuche, ceinture tissee, amulette
    ch=solid(0xe6d6b0,.35,28);c2=solid(0xcdb88c,.35,28);bl=solid(0x24508a,.3);br=solid(0x5a3c22,.35,30);st=solid(0xd8c49a,.3);rd=solid(0xa8281e,.3);sv=solid(0xc8ccd0,.2)
    for j_ in range(5):blob((0,170+j_*3.3,-3+(j_%2)*.8),(14.4-j_*.55,2.7,16.4-j_*.6),ch if j_%2 else c2,.55,bone=H,rz=(-1)**j_*.13)
    blob((0,185,-3),(9.5,3.0,11),c2,.6,bone=H);blob((0,158.5,1),(12.8,4.2,12.4),ch,.55,bone='Neck');blob((-9.5,146,-15.5),(3.6,13,2.6),c2,.55,rz=.2);blob((10,171,-9),(3,7,3),ch,.6,bone=H,rz=.4)
    for s in(1,-1):
        for j_ in range(3):blob((s*(8+j_*5.2),149.2-j_*1.1,-3),(1.7,2.4,14),(st,br,st)[j_],.7)
    blob((0,128,-21),(14.5,19,3.4),br,.45);[blob((-9+q_*6,128,-24),(1.3,17.5,1.5),st,.6) for q_ in range(4)]
    blob((0,104,1),(18.7,4.4,13.7),rd,.85,bone='Spine');[blob((-12+q_*4.8,104,13.6),(1.6,3.0,1.4),st,.8,bone='Spine') for q_ in range(6)];blob((0,137,17.5),(3.2,3.6,1.6),sv,.75);blob((0,137,18.8),(1.4,1.6,1.0),bl,.8);blob((-13.5,96,12),(2.4,9,2.4),sv,.6,bone='Spine',rz=.3)
if cid=='Gladia' and 0:# gladiateur d'El Jem : casque de bronze a cimier rouge, epauliere d'ecailles, plastron dore, glaive au dos
    bz=solid(0xb8782c,.3);gd=solid(0xe6b448,.25);rd=solid(0xb41820,.3,30);cu=solid(0x5a3018,.3);st=solid(0xc4ccd4,.2)
    blob((0,176,-3),(13.4,11.5,15.2),bz,.55,bone=H);blob((0,170,-3),(14.6,1.7,16.8),gd,.75,bone=H);blob((0,178,10.5),(2.0,8.5,2.2),gd,.8,bone=H)
    for q_ in range(9):a_=q_/8*3.1-.25;blob((0,178+math.sin(a_)*13.6,-3+math.cos(a_)*17.0),(1.9,4.2,3.9),rd,.8,bone=H,rx=-a_+1.57)
    for s in(1,-1):blob((s*12.4,167,3),(1.6,6.5,6.0),bz,.7,bone=H)
    for j_ in range(4):blob((18.5+j_*3.0,150.5-j_*3.8,-3),(5.8,2.6,9.0-j_*.6),bz if j_%2 else gd,.8,bone=LA)
    blob((0,136,15),(14,11,3.0),bz,.45);blob((0,146,17.0),(9,1.4,1.6),gd,.7);blob((0,127,17.0),(3.4,3.4,1.8),gd,.7)
    for q_ in range(7):blob((-13.5+q_*4.5,97,11.5),(1.9,8.0,1.6),cu,.7,bone='Spine');blob((-13.5+q_*4.5,91,12.4),(1.2,1.4,1.2),gd,.8,bone='Spine')
    blob((0,105,1),(18.6,3.4,13.6),gd,.75,bone='Spine');blob((5,132,-22),(2.2,24,1.4),st,.7,rz=.5);blob((-6.5,152,-22),(5.0,1.6,2.2),gd,.8,rz=.5);blob((0,128,-19.5),(13,17,2.6),rd,.45)
if cid=='Beylik' and 0:# garde beylical : chechia rouge a gland, epaulettes dorees, ceinture, sabre courbe
    rd=solid(0xb01c1e,.3,30);gd=solid(0xe0ac3c,.3);bl=solid(0x14224a,.3);wh=solid(0xefe8d8,.25);bk=solid(0x14121a,.2);st=solid(0xc4ccd4,.2)
    blob((0,176,-3),(13.2,8.6,15.0),rd,.55,bone=H);blob((0,184.6,-3),(11.6,1.6,13.2),rd,.7,bone=H);blob((0,186.6,-3),(1.6,1.6,1.6),bk,.9,bone=H);blob((-4,186.2,-11),(1.3,1.1,8.5),bk,.8,bone=H);blob((-6,180,-19),(2.0,5.5,2.0),bk,.9,bone=H);blob((0,168.4,-3),(13.6,1.5,15.6),gd,.75,bone=H)
    for s,bn in((1,LA),(-1,RA)):
        blob((s*20.5,149.5,-3),(8.4,2.8,9.2),gd,.85,bone=bn)
        for q_ in range(5):blob((s*27.5,146.4,-10+q_*3.6),(1.6,3.8,1.4),gd,.8,bone=bn)
    blob((0,104,1),(18.4,4.0,13.4),rd,.9,bone='Spine');blob((0,104,14),(4,3.4,1.6),gd,.8,bone='Spine');blob((0,126,-20),(12,15,4),bl,.4);blob((0,140,-23.6),(12.5,2,2.4),gd,.6)
    for s in(1,-1):blob((s*6,128,-24),(1.4,15,1.2),gd,.5,rz=s*.35)
    blob((13,112,-20),(1.6,1.6,22),st,.6,rx=.35);blob((13,119,0),(2.6,2.6,4),gd,.8,rx=.35)
if cid=='Magma' and 0:
    bk=solid(0x241c1e,.5,12);lv=lamp(0xff5a0c);bn_=solid(0xe2d2ae,.3);ir=solid(0x5a4a46,.3)
    blob((0,172,-2),(14.4,12,16.6),bk,.7,bone=H);blob((0,167.5,10),(10.6,2.0,5.6),lv,.5,bone=H);blob((0,182.5,-3),(1.4,2.2,13.5),lv,.45,bone=H)
    for s in(1,-1):
        for q_,(dx,dy,dz,r_) in enumerate(((14,176,-1,4.6),(19,179,3,3.9),(22.6,183,8,3.0),(24,187,13,2.0))):blob((s*dx,dy,dz),(r_,r_,r_*1.25),bn_,.95,bone=H)
        blob((s*7,180.5,-4),(1.0,1.6,10),lv,.4,bone=H)
    blob((0,125,-23),(15,19,7),bk,.35)
    for i_ in range(4):blob((0,112+i_*11,-31),(3.0,4.6,4.4),bn_,.9);
    for s in(1,-1):blob((s*9,126,-30),(1.3,14,1.6),lv,.35,rz=s*.25)
    for s,bn in((1,LA),(-1,RA)):blob((s*21,149,-3),(9.4,5,10),ir,.7,bone=bn);blob((s*22,154,-3),(1.4,1.2,8.4),lv,.4,bone=bn);blob((s*29,152,-3),(5.4,2.4,2.4),bn_,.9,bone=bn);blob((s*27,152,-10),(4.6,2.2,2.2),bn_,.9,bone=bn)
if cid=='Celeste' and 0:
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
if cid=='Raptor' and 0:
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
if cid=='Djinn' and 0:
    pu=solid(0x4a2290,.25);p2=solid(0x6a38c0,.25);gd=solid(0xf0b030,.3);em=lamp(0x20ffa0)
    blob((0,178,-3),(17.5,8.5,19),pu,.95,bone=H);blob((0,184,-3),(13.5,7,15),p2,.95,bone=H);blob((0,190,-3),(8,5,9),pu,.95,bone=H)
    for i_ in range(6):a_=i_/6*math.pi;blob((0,181.5,-3),(1.5,8.6,19),gd,.95,bone=H,rx=0) if i_==0 else None
    blob((0,174,-3),(16.8,2.2,18.4),gd,.95,bone=H);blob((0,181,16.5),(3.8,4.8,2.6),em,.95,bone=H);blob((0,196,-3),(2.2,4.2,2.2),gd,.95,bone=H)
    for s in(1,-1):blob((s*3.0,192,10),(1.4,8,2.2),(em),.9,bone=H,rz=-s*.35)
    blob((0,127,-23),(12,20,5),pu,.6);blob((0,130,-28),(5.5,5.5,2.4),gd,.95);blob((0,130,-30),(3.2,3.2,2.2),em,.95)
    for i_ in range(7):blob(((-1)**i_*2.2*(i_>2),108-i_*3.4,-27-i_*3.6),(15-i_*1.4,3.0,4.2),(pu,p2)[i_%2],.8)
    for s,bn in((1,LA),(-1,RA)):blob((s*21,149,-3),(9.8,4.6,10.5),gd,.8,bone=bn);blob((s*22,152.8,-3),(6.4,2.0,7),pu,.9,bone=bn);blob((s*22,154.4,-3),(2.8,1.6,2.8),em,.95,bone=bn);blob((s*31,152,-3),(5,2,3),gd,.95,bone=bn,rz=s*.35)
if cid=='Cheminot' and 0:
    ny_=solid(0x1a2748,.45);rd=solid(0xc4221c,.3);gd=solid(0xf0b840,.22);bk=solid(0x14161a,.3);le_=solid(0x5a3218,.45,14);cu_=solid(0xc8743a,.22);gl_=lamp(0xffc860);st=solid(0xa8aeb6,.25)
    blob((0,176,-3),(15.2,7.5,17),ny_,.6,bone=H);blob((0,183,-3),(17.6,3.4,19),ny_,.85,bone=H);blob((0,177,-3),(15.8,2.4,17.8),rd,.6,bone=H);blob((0,173.5,14),(11,1.4,7.5),bk,.75,bone=H,rx=.25);blob((0,180,14.6),(3.4,3.4,1.4),gd,.95,bone=H)
    for s in(1,-1):blob((s*5.6,174.2,17),(4.2,3.8,3),gl_,.95,bone=H);blob((s*5.6,174.2,15.4),(5.2,4.8,3),cu_,.95,bone=H)
    blob((0,166,12.6),(7.4,1.8,3.2),solid(0x3a2414,.5),.95,bone=H)
    blob((0,128,-24),(12.5,16,8),le_,.55);blob((0,140,-24.6),(12.8,4.6,8.4),ny_,.7);blob((0,128,-32),(7,6,2),le_,.7);blob((0,128,-34),(2,2.4,1),gd,.9)
    blob((14,124,-25),(4,11,4),cu_,.95);blob((14,136,-25),(2.6,2,2.6),gd,.9);blob((-14,122,-25),(4.4,6.4,4.4),rd,.8);blob((-14,129,-25),(3,2,3),gd,.9)
    for s,bn in((1,LA),(-1,RA)):
        blob((s*20.6,150,-3),(8.8,4.0,9.4),ny_,.7,bone=bn);blob((s*20.8,153.4,-3),(7.4,1.4,8),gd,.55,bone=bn)
        for q_ in range(5):blob((s*(27.0),150.4,-9+q_*3),(1.3,3.0,1.1),gd,.95,bone=bn)
TUN=('Jebba','Kachab','Kerkni','Douz','Houli','Punic','Gladia','Beylik','Corsair','Marin','Nomade','Matmat','Forest','Neon','Snow','Astro','Diver','Circus','Magma','Celeste','Raptor','Djinn','Chef','Rodeur','Cheminot')
if cid in TUN:# casque, lunettes et sangles enleves : il reste la vraie tete
    V0=R['V'];f0=np.asarray(R['tri_cp']).reshape(-1,3);dom=np.asarray(R['I'])[np.arange(len(V0)),np.argmax(np.asarray(R['W']),1)];c0=V0[f0].mean(1);pp_=np.arange(len(V0));kk={}
    for i_,v_ in enumerate(np.round(V0,2)):t_=tuple(v_);pp_[i_]=kk.setdefault(t_,i_)
    def fd(a):
        while pp_[a]!=a:pp_[a]=pp_[pp_[a]];a=pp_[a]
        return a
    for a_,b_,c_ in f0:a_,b_,c_=fd(a_),fd(b_),fd(c_);pp_[b_]=a_;pp_[fd(c_)]=a_
    rt=np.array([fd(i_) for i_ in range(len(V0))])[f0[:,0]];keep=np.ones(len(f0),bool)
    for g_ in np.unique(rt):
        m_=rt==g_;q_=V0[f0[m_]].reshape(-1,3);lo,hi=q_.min(0),q_.max(0)
        if lo[1]<150:continue
        eye=hi[1]<169 and lo[1]>165 and lo[2]>3.5 and hi[2]>7;den=lo[1]>158.2 and hi[1]<162.4 and hi[2]<9 and abs(lo[0]+hi[0])<9 and m_.sum()!=100 and m_.sum()!=44
        if not(eye or den):keep&=~m_
    hide=[BN(x) for x in nm if x in('Hips','Spine','Spine1','Spine2','LeftUpLeg','RightUpLeg')];keep&=~(np.isin(dom[f0],hide).all(1)&(c0[:,1]<147))
    tet_=np.isin(dom[f0],[BN('Head'),BN('Neck')]).all(1);tet_|=np.isin(dom[f0],[BN(x) for x in nm if x in('Head','Neck','Neck1','Jaw') or 'Eye' in x]).all(1);keep&=~((np.abs(c0[:,0])<39)&(c0[:,1]>120)&~tet_&~((np.abs(c0[:,0])<7.4)&(np.asarray(R['tri_m']).reshape(-1)==1)))
    cp[0]=cp[0].reshape(-1,3)[keep];uvi[0]=uvi[0].reshape(-1,3)[keep];ni[0]=ni[0].reshape(-1,3)[keep];tm[0]=tm[0].reshape(-1)[keep]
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
if len(sys.argv)>2:solid(0xffffff)
# ---------- v4.08 : tenues tunisiennes refaites, vraie tete, vrais tissus ----------
if cid in TUN:
    fT=np.asarray(R['tri_cp']).reshape(-1,3);uT=np.asarray(R['UV'])[np.asarray(R['UVI']).reshape(-1,3)];VT=R['V']
    from PIL import ImageDraw
    TJ=[BN(x) for x in nm if x in('Head','Neck','Neck1','Jaw') or 'Eye' in x];hdm=np.isin(dom[fT],TJ).all(1)&(c0[:,1]>150)&(np.asarray(R['tri_m']).reshape(-1)==1)&keep;HT=np.where(hdm)[0]
    def poil(fn,col,fo=1.,grain=(3,1)):# cheveux ou barbe peints dans la peau, dans le sens du poil
        im=Image.new('F',(1024,1024),0);d_=ImageDraw.Draw(im)
        for i_ in HT:
            v_=fn(VT[fT[i_]].mean(0))
            if v_>.01:
                p_=[(float(u_[0]%1*1023),float((1-u_[1]%1)*1023)) for u_ in uT[i_]]
                if max(q[0] for q in p_)-min(q[0] for q in p_)<300:d_.polygon(p_,fill=float(v_)*255,outline=float(v_)*255)
        a_=np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(3))).astype(np.float32)/255
        g_=rs.rand(1024,1024).astype(np.float32);g_=np.asarray(Image.fromarray((g_*255).astype(np.uint8)).resize((1024//grain[1],1024//grain[0])).resize((1024,1024),Image.BICUBIC)).astype(np.float32)/255
        k_=np.clip(a_*fo*(.62+.85*g_),0,1)[...,None]*(a_>.02)[...,None];T[1]=(T[1]*(1-k_)+hx(col)*(.7+.6*g_[...,None])*k_).clip(0,255).astype(np.uint8)
    st_=lambda a,b,x:min(1,max(0,(x-a)/(b-a)))
    chev=lambda c:st_(-.5,.8,c[1]-np.interp(c[2],[-11,-5,-1,3,6,9],[155,160,164.2,166.0,170.6,173.6]))*(0 if abs(c[0])>7.35 and -5<c[2]<3 and c[1]<167.4 else 1)
    def barbe(c,mo=1.,jo=1.):
        x,y,z=abs(c[0]),c[1],c[2]
        if z<-3.5 or y<153.6 or(x>7.35 and z<3):return 0
        lv=st_(3.3,3.9,x) if 158.6<y<161 else 1
        j_=st_(153.8,155,y)*st_(160.5,158.8,y-.5*max(0,x-3))*lv*st_(-3.5,-2,z);f_=st_(5.0,6.3,x)*st_(168,165,y)*st_(156,158,y);m_=st_(3.9,3.0,x)*st_(160.9,161.4,y)*st_(162.6,162.0,y);p_=st_(4.6,3.9,x)*st_(3.0,3.4,x)*st_(162.2,161.4,y)*st_(156,157,y)
        return max(jo*max(j_,.9*f_),mo*max(m_,p_))
    # peau plus chaude
    im_=Image.new('L',(1024,1024),0);d_=ImageDraw.Draw(im_)
    for i_ in HT:
        p_=[(float(u_[0]%1*1023),float((1-u_[1]%1)*1023)) for u_ in uT[i_]]
        if max(q[0] for q in p_)-min(q[0] for q in p_)<300 and VT[fT[i_]].mean(0)[1]>152:d_.polygon(p_,fill=255,outline=255)
    ms_=np.asarray(im_.filter(ImageFilter.GaussianBlur(1.5))).astype(np.float32)[...,None]/255;tn=np.array(dict(Jebba=(1.0,.90,.80),Kachab=(.93,.80,.67),Kerkni=(.90,.74,.60),Douz=(.88,.73,.58),Houli=(.99,.88,.77),Punic=(.93,.79,.66),Gladia=(.90,.75,.61),Beylik=(.97,.85,.74),Corsair=(.88,.73,.59),Marin=(.93,.80,.68),Nomade=(.90,.76,.62),Matmat=(.89,.74,.60),Forest=(.97,.86,.75),Neon=(.97,.86,.76),Snow=(1,.90,.82),Astro=(.97,.85,.74),Diver=(.95,.83,.72),Circus=(1,.90,.80),Magma=(.92,.74,.60),Celeste=(1,.90,.78),Raptor=(.92,.78,.65),Djinn=(.62,.66,1.02),Chef=(.98,.86,.74),Rodeur=(.93,.80,.68),Cheminot=(.94,.81,.69))[cid],np.float32)
    T[1]=(T[1]*(1-ms_)+T[1]*tn*ms_).clip(0,255).astype(np.uint8)
    def wtete(v):w=np.zeros((len(v),4));i=np.zeros((len(v),4),int);w[:,0]=1;i[:,0]=BN('Head');return w,i
    def wcou(v):# du cou aux epaules
        w=np.zeros((len(v),4));i=np.zeros((len(v),4),int);t=np.clip((v[:,1]-151)/7,0,1);i[:,0]=BN('Head');i[:,1]=BN('Spine2');i[:,2]=BN('Neck');w[:,0]=t*t;w[:,2]=2*t*(1-t);w[:,1]=(1-t)**2;return w,i
    def wrobe(v):
        w=np.zeros((len(v),4));ii=np.zeros((len(v),4),int);y=v[:,1];x=v[:,0];lg=np.clip((98-y)/34,0,1)*.86;sL=np.clip(x/16+.5,0,1);sL=sL*sL*(3-2*sL);tp=np.clip((y-108)/22,0,1);tp=tp*tp*(3-2*tp)
        ii[:,0]=BN('LeftUpLeg');ii[:,1]=BN('RightUpLeg');ii[:,2]=BN('Hips');ii[:,3]=BN('Spine2');w[:,0]=lg*sL;w[:,1]=lg*(1-sL);w[:,3]=(1-lg)*tp;w[:,2]=(1-lg)*(1-tp);return w,ii
    def wmanche(v):
        x=np.abs(v[:,0]);L_=v[:,0]>0;w=np.zeros((len(v),4));ii=np.zeros((len(v),4),int);ss=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1));f=ss((x-39)/15);s=1-ss((x-13)/9)
        ii[:,0]=np.where(L_,BN(LA),BN(RA));ii[:,1]=np.where(L_,BN('LeftForeArm'),BN('RightForeArm'));ii[:,2]=np.where(L_,BN('LeftShoulder'),BN('RightShoulder'));w[:,1]=f;w[:,2]=(1-f)*s;w[:,0]=(1-f)*(1-s);return w,ii
    def surf(P_,U_,m,wf,ep=.8,deh=None):# nappe parametree a deux faces ; deh(point) = decalage vers l'exterieur
        global nv,nu,nn
        P_=np.asarray(P_,float);A_=P_[1:-1,1:-1]
        du=np.gradient(P_,axis=1);dv=np.gradient(P_,axis=0)
        if np.linalg.norm(P_[:,0]-P_[:,-1],axis=1).max()<.05:du[:,0]=du[:,-1]=(P_[:,1]-P_[:,-2])/2
        Nn=np.cross(dv,du);Nn/=np.linalg.norm(Nn,axis=2,keepdims=True)+1e-9;K,N1=P_.shape[:2];ce=P_-(deh if deh is not None else P_.mean((0,1)))
        if (Nn*ce).sum()<0:Nn=-Nn
        for sd in((1,-1) if ep else (1,)):
            pp=(P_ if sd>0 else P_-Nn*ep).reshape(-1,3);a1=(np.arange(K-1)[:,None]*N1+np.arange(N1-1)[None]).reshape(-1);F=np.concatenate([np.stack([a1,a1+N1,a1+1],1),np.stack([a1+1,a1+N1,a1+N1+1],1)]);n0=np.cross(pp[F[:,1]]-pp[F[:,0]],pp[F[:,2]]-pp[F[:,0]]);ar=np.linalg.norm(n0,axis=1)>1e-6;F=F[ar];n0=n0[ar]
            if (n0*(Nn.reshape(-1,3)*sd)[F[:,0]]).sum()<0:F=F[:,[0,2,1]]
            w,i=wf(pp);V.append(pp.copy());NR.append((Nn*sd).reshape(-1,3));UV.append(np.asarray(U_,float).reshape(-1,2));cp.append(F+nv);uvi.append(F+nu);ni.append(F+nn);tm.append(np.full(len(F),m));W.append(w);I.append(i);nv+=len(pp);nu+=len(pp);nn+=len(pp)
    pli=lambda an,n,s:.55*np.sin(n*an+1.7*np.sin(an*2+s))+.30*np.sin(n*1.7*an+s*2.1+np.sin(an*3))+.15*np.sin(n*3.1*an+s)
    def tour(ring,m,amp=0,n=9,t0=0,N=110,K=60,wf=wtete,ep=.8,tr=None,s=1.,q0=.12,cx=0,dep=None):# solide de revolution elliptique : (y,rx,rz,dz) + plis
        ys=np.array([r_[0] for r_ in ring],float);ln=np.r_[0,np.cumsum(np.hypot(np.diff(ys),np.diff([r_[1] for r_ in ring])))];ln/=ln[-1];qq=np.linspace(0,1,K);Y,rx,rz,dz=(np.interp(qq,ln,[r_[i_] for r_ in ring]) for i_ in range(4))
        k3=np.array([.25,.5,.25])
        for _ in range(2):
            for a_ in(Y,rx,rz,dz):a_[1:-1]=(a_[:-2]*.25+a_[1:-1]*.5+a_[2:]*.25)
        u=np.linspace(0,1,N+1);an=t0+(math.tau-2*t0)*u;Q_=qq[:,None];fo=1+amp*np.clip((Q_-q0)/(1-q0),0,1)**1.1*pli(an[None],n,s)
        if dep is not None:fo=fo+dep(Q_,an[None])
        P_=np.stack([np.sin(an)[None]*rx[:,None]*fo+cx,Y[:,None]+0*fo,np.cos(an)[None]*rz[:,None]*fo+dz[:,None]],2);ax=np.stack([np.full(K,cx),Y,dz],1)[:,None]*np.ones((1,N+1,1))
        if tr is not None:P_=tr(P_);ax=tr(ax)
        surf(P_,np.stack([np.broadcast_to((u+.5)%1.0001 if not t0 else u,(K,N+1)),np.broadcast_to(1-Q_,(K,N+1))],2),m,wf,ep,ax)
    def inc(rx=0,rz=0,c=(0,172,-2)):# inclinaison autour d'un point
        cr,sr,cz,sz=math.cos(rx),math.sin(rx),math.cos(rz),math.sin(rz);M=np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])@np.array([[1,0,0],[0,cr,-sr],[0,sr,cr]]);c=np.array(c,float);return lambda P_:(P_-c)@M.T+c
    def manche(m,x1=66,r0=8.2,r1=9.5,amp=.05,n=5,K=64,N=48,ep=.7):# vraie manche, froissee au coude
        for s in(1,-1):
            q=np.linspace(0,1,K)[:,None];x=11.5+(x1-11.5)*q;an=np.linspace(0,math.tau,N+1)[None];r_=np.interp(q,[0,.12,.45,1],[r0*.78,r0,(r0*.55+r1*.45)*.93,r1]);co_=np.exp(-((x-45)/9)**2);ep_=np.exp(-((x-20)/7)**2)
            fo=1+amp*q**1.3*pli(an,n,2.+s)+.045*co_*np.sin(x*1.05+1.4*np.sin(an+.6))+.022*np.sin(x*.52+an*2+s)+.03*ep_*np.sin(x*.9+2*an)
            P_=np.stack([s*(x+0*an),146.4-.6*q+np.sin(an)*r_*fo*.96,-5.2+np.cos(an)*r_*fo],2);ax=np.stack([s*(x+0*an),146.4+0*x*an,-5.2+0*x*an],2);surf(P_,np.stack([np.broadcast_to(an/math.tau,P_.shape[:2]),np.broadcast_to(1-q,P_.shape[:2])],2),m,wmanche,ep,ax)
    def voile(sel,d,m,am=.0,fq=1.2,haut=None):# tissu plaque : double les faces choisies, un peu au-dessus de la peau
        global nv,nu,nn
        key={};mp=np.zeros(len(VT),int);co=[]
        for i_ in np.unique(fT[HT]):
            k_=tuple(np.round(VT[i_],2))
            if k_ not in key:key[k_]=len(co);co.append(i_)
            mp[i_]=key[k_]
        co=np.array(co);F=mp[fT[HT]];pv=VT[co].astype(float);fn=np.cross(pv[F[:,1]]-pv[F[:,0]],pv[F[:,2]]-pv[F[:,0]]);nr=np.zeros_like(pv)
        for j in range(3):np.add.at(nr,F[:,j],fn)
        nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-9;ok=np.array([sel(v_) for v_ in pv]);F=F[ok[F].all(1)];p2=pv+nr*(d+am*np.sin(pv[:,1:2]*fq+1.4*np.sin(pv[:,:1]*.5)))
        # lissage : le tissu ne colle pas a chaque relief
        ed=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);ed=np.concatenate([ed,ed[:,::-1]])
        for _ in range(3):
            if haut:o_=p2[:,1]>haut;p2[o_,2]+=.10*(p2[o_,1]-haut);p2[o_,1]=haut
            s_=np.zeros_like(p2);c_=np.zeros(len(p2));np.add.at(s_,ed[:,0],p2[ed[:,1]]);np.add.at(c_,ed[:,0],1);g_=c_>0;p2[g_]=.5*p2[g_]+.5*s_[g_]/c_[g_,None]
        if haut:p2[:,1]=np.minimum(p2[:,1],haut);p2[p2[:,1]>haut-.05,2]+=.25
        w,i=np.asarray(R['W'])[co],np.asarray(R['I'])[co];V.append(p2);NR.append(nr);UV.append(np.stack([pv[:,0]/20+.5,(pv[:,1]-150)/30],1));cp.append(F+nv);uvi.append(F+nu);ni.append(F+nn);tm.append(np.full(len(F),m));W.append(w);I.append(i);nv+=len(p2);nu+=len(p2);nn+=len(p2)
    def dessin(c,fn,v=.16,n=90):# etoffe dessinee : fn(ImageDraw 2x)
        im=Image.new('RGB',(2048,2048),tuple(int(q) for q in hx(c)));fn(ImageDraw.Draw(im));a_=np.asarray(im.resize((1024,1024),Image.LANCZOS)).astype(np.float32);yy,xx=np.mgrid[0:1024,0:1024];f_=(1-v/2+v*noise(n,3))*(.95+.05*np.sin(yy*1.6))*(.96+.04*np.sin(xx*1.3));TX.append(np.clip(a_*f_[...,None],0,255).astype(np.uint8));return len(T)+len(TX)-1
    def galon(d,y,c1,c2,h=26,p=32,x0=0,x1=2048):# galon brode a losanges
        c1,c2=('#%06x'%c1,'#%06x'%c2);d.rectangle((x0,y,x1,y+h),fill=c1);d.line((x0,y-7,x1,y-7),fill=c1,width=3);d.line((x0,y+h+7,x1,y+h+7),fill=c1,width=3)
        for x in range(x0,x1,p):d.polygon([(x+p/2,y+4),(x+p-6,y+h/2),(x+p/2,y+h-4),(x+6,y+h/2)],fill=c2)
    def galonv(d,x,y0,y1,c1,c2,h=26,p=32):
        c1,c2=('#%06x'%c1,'#%06x'%c2);d.rectangle((x-h/2,y0,x+h/2,y1),fill=c1);d.line((x-h/2-7,y0,x-h/2-7,y1),fill=c1,width=3);d.line((x+h/2+7,y0,x+h/2+7,y1),fill=c1,width=3)
        for y in range(int(y0),int(y1),p):d.polygon([(x,y+4),(x+h/2-4,y+p/2),(x,y+p-4),(x-h/2+4,y+p/2)],fill=c2)
    ROB2=[(155.6,8.0,8.6,-3.4),(153.6,11.5,10.4,-4.0),(151.2,16.5,12.0,-3.8),(147.5,19.4,14.2,-2.8),(140,19.8,16.6,-1.5),(128,19.4,17.2,-.8),(112,18.6,16.6,-.6),(98,19.4,17.0,-.8),(74,21.6,18.6,-1),(48,24.0,20.8,-1),(27,26.4,23,-1)]
    def devant(h=6.):# l'encolure descend devant, sous le menton
        def f(P_):Q=np.array(P_,float);t=np.clip((Q[...,2]+4)/11,0,1);t=t*t*(3-2*t);Q[...,1]=Q[...,1]-h*t*np.clip((Q[...,1]-141)/15,0,1);return Q
        return f
    COL=lambda m,h=3.2,g=1.:tour([(156.6+h*.4,7.6*g,8.4*g,-3.2),(156.9,8.3*g,9.2*g,-3.4),(154.2,9.4*g,10.2*g,-3.6),(152.8,10.6*g,10.8*g,-3.9)],m,0,K=14,wf=wcou,ep=.5)
    def ceinture(m,y=104,h=3.4,g=1.0,am=.02):tour([(y+h,19.0*g,17.0*g,-.6),(y+h*.6,19.9*g,17.9*g,-.6),(y,20.2*g,18.2*g,-.6),(y-h*.6,19.9*g,17.9*g,-.6),(y-h,19.1*g,17.1*g,-.6)],m,0,K=26,wf=wrobe,ep=0,dep=lambda q,a:am*np.sin(q*22+1.2*np.sin(a*2)))
    def pose(x_,y_,f_,g=1.0):# point du devant (f_=1) ou du dos (-1) de la robe
        Yr=[-q[0] for q in ROB2];rx,rz,dz=(np.interp(-y_,Yr,[q[i_] for q in ROB2]) for i_ in(1,2,3));return dz+f_*g*rz*np.sqrt(np.clip(1-(x_/(rx*1.02))**2,0,1))
    def besace(m,mr,md,s=-1):# sacoche de cuir a rabat
        blob((s*21.5,95,5),(2.6,8.6,8.6),m,.34,bone='Hips');blob((s*22.6,98.4,5),(2.3,5.6,8.9),mr,.34,bone='Hips');blob((s*25,94.4,5),(.5,1.5,1.3),md,.6,bone='Hips')
        n_=60;a_=np.linspace(0,1,n_)[:,None];x_=s*(19.5-33.5*a_);y_=101+51.6*np.sin(a_*math.pi*.5)**1.05;b_=np.linspace(-1,1,5)[None]
        for f_ in(1,-1):xx=x_+b_*1.0;yy=np.minimum(y_+b_*1.0*s,153.2);P_=np.stack([xx,yy+(.7*a_**6),pose(xx,yy,f_,1.03)+f_*.5],2);ax=np.zeros_like(P_);ax[...,1]=P_[...,1];ax[...,2]=-2;surf(P_,np.stack([np.broadcast_to(a_*6,P_.shape[:2]),np.broadcast_to(b_/2+.5,P_.shape[:2])],2),m,wrobe,.5,ax)
    def sarouel(m,R_=None,n=6,am=.06,hau=22.5):# pantalon bouffant ou droit, rentre dans la botte
        global_keep=keep&~(np.isin(dom[f0],[BN(x) for x in nm if x in('LeftLeg','RightLeg','LeftUpLeg','RightUpLeg')]).all(1)&(c0[:,1]>hau)&(c0[:,1]<112));cp[0]=np.asarray(R['tri_cp']).reshape(-1,3)[global_keep];uvi[0]=np.asarray(R['UVI']).reshape(-1,3)[global_keep];ni[0]=np.asarray(R['NI']).reshape(-1,3)[global_keep];tm[0]=np.asarray(R['tri_m']).reshape(-1)[global_keep]
        R_=[tuple(q) for q in(R_ or [(97,10.6,14.5,-1),(84,11.4,13.4,-1),(66,11.0,11.8,-.6),(46,10.6,11.4,-2.0),(33,9.6,10.6,-3.4),(27,7.2,8.4,-4),(24.6,6.6,7.8,-4.2)])]
        if R_[-1][0]<30:R_.append((R_[-1][0]-6,R_[-1][1]*1.04,R_[-1][2]*1.06,R_[-1][3]))
        for s in(1,-1):tour(R_ or [(97,10.6,14.5,-1),(84,11.4,13.4,-1),(66,11.0,11.8,-.6),(46,10.6,11.4,-2.0),(33,9.6,10.6,-3.4),(27,7.2,8.4,-4),(24.6,6.6,7.8,-4.2)],m,am,n,K=70,N=80,wf=wjb(s),cx=s*9.8,s=s*1.7)
    def wjb(s):
        def f_(v):
            w=np.zeros((len(v),4));ii=np.zeros((len(v),4),int);f=np.clip((58-v[:,1])/14,0,1);f=f*f*(3-2*f);h=np.clip((v[:,1]-84)/14,0,1);ii[:,0]=BN('LeftUpLeg' if s>0 else 'RightUpLeg');ii[:,1]=BN('LeftLeg' if s>0 else 'RightLeg');ii[:,2]=BN('Hips');w[:,1]=f;w[:,2]=(1-f)*h;w[:,0]=(1-f)*(1-h);return w,ii
        return f_
    def guetre(m,R_=((47,8.4,8.8,-2.6),(44,8.8,9.4,-2.7),(36,8.4,9.2,-3.4),(26,7.2,8.2,-4.0),(20,7.0,8.0,-4.2)),dep=None):
        for s in(1,-1):tour(list(R_),m,0,K=34,N=60,wf=wjb(s),cx=s*9.8,ep=.6,dep=dep)
    def bouclier(r,m,b,dessus=None,y=127,z=-24):# bouclier rond porte dans le dos
        q=np.linspace(0,1,22)[:,None];an=np.linspace(0,math.tau,73)[None];P_=np.stack([np.sin(an)*r*q,y+np.cos(an)*r*q,z-4.2*(1-q**2)-1.0*(q>.94)+0*an],2);wb=lambda v:(np.tile([1.,0,0,0],(len(v),1)),np.full((len(v),4),BN('Spine2')));surf(P_,np.stack([.5+np.sin(an)*q*.5,.5+np.cos(an)*q*.5],2),m,wb,1.0,np.array([0,y,z+40.]));tore((0,y,z-.4),r-.4,.9,b,'Spine2',rx=math.pi/2,ov=1.0,n=60)
        if dessus is not None:blob((0,y,z-5.0),(2.6,2.6,1.4),dessus,.95)
    def lames(m,y0,y1,rx,rz,n=18,w=.42,ep=.7,dz=-.8,y_=0,ouv=0):# lambrequins de cuir
        for i in range(n):
            a=i/n*math.tau;K=8;q=np.linspace(0,1,K)[:,None];b=np.linspace(-1,1,5)[None]*w*math.pi/n*2;R1=1+.10*q;P_=np.stack([np.sin(a+b)*rx*R1,y0+(y1-y0)*q+0*b-1.1*(q>.9)*(1-np.abs(b)/b.max()),np.cos(a+b)*rz*R1+dz],2);ax=np.zeros_like(P_);ax[...,1]=P_[...,1];surf(P_,np.stack([np.broadcast_to((b/b.max()+1)/2,P_.shape[:2]),np.broadcast_to(1-q,P_.shape[:2])],2),m,wrobe,ep,ax)
if cid=='Jebba' and len(sys.argv)<3:# jebba de fete : brodee, chechia de Tunis, sacoche
    G,Cm=0xb8862c,0xf4e8c8
    def dj(d):
        for y,h in((1930,30),(1990,40)):galon(d,y,G,Cm,h,h+6)
        for x in range(0,2048,64):d.arc((x,1862,x+64,1926),180,360,fill='#b8862c',width=4);d.ellipse((x+26,1884,x+38,1896),fill='#8a1a22')
        galonv(d,1024,0,1150,G,Cm,56,56)
        for s in(1,-1):
            galonv(d,1024+s*120,60,820,G,Cm,20,26)
            for y in range(90,1120,70):d.arc((1024+s*66-30,y,1024+s*66+30,y+60),0,360,fill='#b8862c',width=4);d.ellipse((1024+s*66-7,y+23,1024+s*66+7,y+37),fill='#8a1a22')
            for r in(70,56,40,22):d.ellipse((1024+s*120-r,860-r,1024+s*120+r,860+r),outline='#b8862c',width=6)
        d.polygon([(1024-64,1150),(1024+64,1150),(1024,1260)],fill='#b8862c')
        for x in(300,1748):galonv(d,x,1200,1880,G,Cm,14,22)
    je=dessin(0xeadfc6,dj);jm=dessin(0xeadfc6,lambda d:[galon(d,y,G,Cm,h,h+8) for y,h in((1700,36),(1800,60),(1920,90))]);gi=tissu(0xf6f2e8,.10,n=60);rd=solid(0xa81420,.30,200);bk=solid(0x120f0e,.5,60);le=solid(0x6e4022,.45,60);lr=solid(0x8a5530,.4,60);gd=solid(0xc89a3a,.35,60)
    poil(chev,0x1a1410,1.1);poil(lambda c:barbe(c,.9,.62),0x1c1512,.8)
    i_=inc(-.10,.03);tour([(180.9,.1,.1,-1.4),(181.1,3.5,4.4,-1.4),(181.0,5.6,7.3,-1.4),(180.0,6.7,8.8,-1.4),(177.6,7.15,9.4,-1.3),(173.6,7.45,9.8,-1.1),(170.6,7.5,9.95,-1.0),(170.3,7.2,9.6,-1.0)],rd,0,K=60,ep=0,tr=i_,dep=lambda q,a:.012*np.sin(a*2+1)*np.sin(q*5)+.010*np.sin(a*5+q*9)*np.sin(q*3.1))
    tour([(182.3,.3,.3,-1.4),(180.8,.55,.55,-1.4)],bk,0,K=6,N=14,ep=0,tr=i_)
    cx_=np.array([(0,181.6,-1.4),(3.2,181.7,-3.2),(6.4,180.6,-4.6),(8.1,178.0,-5.4),(8.6,175.4,-5.6),(8.9,174.2,-5.7),(9.1,171,-5.8),(9.2,167.4,-5.8)]);tq=np.linspace(0,1,40);pc=np.stack([np.interp(tq,np.linspace(0,1,8),cx_[:,k_]) for k_ in range(3)],1);rr=np.interp(tq,[0,.68,.72,.76,1],[.28,.28,.75,.6,1.25])[:,None];bb=np.linspace(0,math.tau,25)[None];hz=np.clip((tq-.3)/.3,0,1)[:,None];P_=np.stack([pc[:,:1]+rr*np.cos(bb)*(.3+.7*hz)*(1+.14*np.sin(bb*8)),pc[:,1:2]+rr*np.cos(bb)*(1-hz)*.8,pc[:,2:]+rr*np.sin(bb)*(1+.14*np.sin(bb*8))],2);surf(i_(P_),np.stack([np.broadcast_to(tq[:,None],P_.shape[:2]),np.broadcast_to(bb/6.3,P_.shape[:2])],2),bk,wtete,0,i_(pc[:,None]*np.ones((1,25,1))))
    COL(gi);tour(ROB2,je,.075,8,K=110,N=150,wf=wrobe);manche(jm,60,8.6,11.2,.05);besace(le,lr,gd)
if cid=='Kachab' and len(sys.argv)<3:# kachabia de laine rayee, capuche relevee
    ray_=((128,22,0xd8ccb2),(128,5,0x2e1c12),(256,9,0x8c2a22))
    br=tissu(0x5e4029,.42,ray=((64,8,0xcfc2a6),(64,3,0x35210f),(128,2,0x8c2a22)),n=160);bm=tissu(0x5e4029,.42,ray=((128,14,0xcfc2a6),(128,4,0x35210f)),bas=((.93,.95,0xcfc2a6),(.97,1,0x35210f)),n=160);b2=tissu(0x5e4029,.42,ray=((96,12,0xcfc2a6),(96,4,0x35210f)),n=160);tr_=solid(0xcfc2a6,.35,80);dk=solid(0x35210f,.3);pu=solid(0x7a8a86,.35,90)
    poil(chev,0x1c1612,1.1);poil(barbe,0x2a211b,.95,(4,1))
    # capuche : du bord du visage vers la pointe
    K,N=54,72;q=np.linspace(0,1,K)[:,None];an=np.linspace(-2.52,2.52,N+1)[None];zf=10.2-3.2*np.cos(an)*0-2.4*np.clip(-np.cos(an),0,1);zz=zf+(-17.5-zf)*q**.9;R_=np.sqrt(np.clip(1-np.clip((q-.42)/.58,0,1)**2.2,0,1));rx=(10.6+.5*np.sin(q*3))*R_;ry=(12.6+1.2*np.sin(q*2.6))*R_;yc=168.6+6.6*np.clip((q-.4)/.6,0,1)**1.6-1.2*q
    fo=1+.022*np.sin(q*17+1.5*np.sin(an*2))*(q>.03)+.018*np.sin(an*5+q*6);P_=np.stack([np.sin(an)*rx*fo,yc+np.cos(an)*ry*fo+(.9*(1-q)**6),zz+0*an],2);ax=np.stack([0*zz,yc+0*an,zz],2);surf(P_,np.stack([np.broadcast_to(an/5.04+.5,P_.shape[:2]),np.broadcast_to(1-q,P_.shape[:2])],2),b2,wtete,.9,ax)
    a_=np.linspace(-2.52,2.52,61)[:,None];b_=np.linspace(0,math.tau,11)[None];zf=10.2-2.4*np.clip(-np.cos(a_),0,1);P_=np.stack([np.sin(a_)*(10.4+.75*np.cos(b_)),168.6+np.cos(a_)*(12.4+.75*np.cos(b_))+.9,zf+.75*np.sin(b_)],2);ax=np.stack([np.sin(a_)*10.4+0*b_,168.6+np.cos(a_)*12.4+.9+0*b_,zf+0*b_],2);surf(P_,np.stack([np.broadcast_to(a_*2,P_.shape[:2]),np.broadcast_to(b_/6.3,P_.shape[:2])],2),tr_,wtete,0,ax)
    tour([(161.5,9.4,10.8,-2.8),(158.5,10.6,12.0,-3.4),(155.5,12.6,12.8,-3.8),(152.4,17.6,13.8,-3.8),(148,20.6,15.8,-2.8),(143.5,21.4,17.4,-2)],b2,.03,7,K=44,N=110,wf=wcou,ep=.9,tr=devant(8.5));tour([(156.4,8.2,9.0,-2.8),(155.6,9.8,11.0,-2.8),(153.4,11.0,12.4,-2.8),(150.6,11.4,12.8,-2.8),(148.4,10.8,12.0,-2.8)],pu,0,K=50,N=110,wf=wcou,ep=0,dep=lambda q,a:.05*np.sin(q*15+2*np.sin(a-.4))+.012*np.sin(a*40))
    tour([(y,rx*1.05,rz*1.06,dz) for y,rx,rz,dz in ROB2[2:]],br,.085,8,K=110,N=150,wf=wrobe,ep=1.1);manche(bm,64,9.4,11.4,.05,ep=1.0)
    for q in range(6):blob((0,146.6-q*4.3,(14.2,15.6,16.6,17.0,17.2,17.2)[q]),(1.9,.55,.7),dk,.9);blob((0,146.6-q*4.3,(14.8,16.2,17.2,17.6,17.8,17.8)[q]),(.8,.8,.7),tr_,.9)
if cid=='Kerkni' and len(sys.argv)<3:# pecheur de Kerkennah : chapeau de palme, vareuse, filet, sarouel
    def pal(d):
        for y in range(0,2048,16):
            for x in range(0,2048,32):o=16*((y//16)%2);c_=[(214,186,118),(198,166,98),(226,202,138),(186,152,86)][rs.randint(4)];d.polygon([(x+o,y),(x+o+26,y),(x+o+32,y+15),(x+o+6,y+15)],fill=c_)
        d.rectangle((0,2010,2048,2048),fill=(150,116,60))
    pa=dessin(0x8a6a34,pal,.3,120);rb=solid(0x9a2027,.3,60);va=dessin(0x2c4a66,lambda d:[d.line((x,0,x,2048),fill='#27425b',width=6) for x in range(0,2048,40)]+[galonv(d,1024,0,900,0x223a50,0x2c4a66,40,60)]+[d.ellipse((1012,y,1036,y+24),fill='#d8c9a0') for y in range(60,880,120)]+[d.rectangle((1024+s*230-90,560,1024+s*230+90,760),outline='#1c3044',width=8) for s in(1,-1)],.3,140);vm=tissu(0x2c4a66,.3,bas=((.90,.93,0xd8c9a0),(.95,1,0x223a50)),n=140);sa=tissu(0xc9b48c,.3,n=120);ro=solid(0x9a2027,.35,90);ne=dessin(0x2a5c56,lambda d:[d.line((x-2048,0,x,2048),fill='#6fae9f',width=16) for x in range(0,4097,110)]+[d.line((x,0,x-2048,2048),fill='#6fae9f',width=16) for x in range(0,4097,110)],.5,120);co=solid(0xb98a50,.5,90);or_=solid(0xe07a1c,.3)
    poil(chev,0x6e6862,1.0);poil(barbe,0x8a847c,1.0,(4,1))
    i_=inc(-.06,-.04);dp=lambda q,a:.012*np.sin(a*3+1)*q+.02*np.sin(a*2)*q**3
    tour([(183.8,.1,.1,-2.4),(183.7,4.2,5,-2.4),(182.6,5.9,7.4,-1.6),(179.4,7.0,8.9,-1.4),(174.4,7.7,9.9,-1.2),(173.4,8.8,11,-1.2),(173.2,13,15,-1.2),(172.4,18,20,-1.2),(171.0,21.6,23.4,-1.2)],pa,0,K=80,N=120,ep=.6,tr=i_,dep=dp);tour([(177.2,7.45,9.5,-1.3),(176.2,7.75,9.9,-1.25),(174.4,8.0,10.3,-1.2)],rb,0,K=12,N=80,ep=0,tr=i_)
    tour([(158.4,8.2,9.0,-3),(157.2,9.8,10.8,-3.2),(154.8,11.2,12.2,-3.0),(152.2,11.8,12.6,-3),(150.8,10.6,11.4,-3)],ro,.0,K=26,N=110,wf=wcou,ep=0,dep=lambda q,a:.05*np.sin(q*14+2.2*np.sin(a+.6))+.02*np.sin(a*7+q*5))
    blob((3,147.6,14.2),(1.7,3.8,.8),ro,.8,rz=.35);blob((-1.6,147.2,14.0),(1.6,4.2,.8),ro,.8,rz=-.25)
    tour(ROB2[1:7]+[(97,20.8,18.2,-.8),(87,23.4,20.4,-.8)],va,.05,8,K=70,N=140,wf=wrobe);manche(vm,62,8.0,7.8,.03);ceinture(ro,102,3.0,1.03,.03)
    LG=keep&~(np.isin(dom[f0],[BN('LeftLeg'),BN('RightLeg')]).all(1)&(c0[:,1]>27)&(c0[:,1]<62));f1=np.asarray(R['tri_cp']).reshape(-1,3)[LG];cp[0]=f1;uvi[0]=np.asarray(R['UVI']).reshape(-1,3)[LG];ni[0]=np.asarray(R['NI']).reshape(-1,3)[LG];tm[0]=np.asarray(R['tri_m']).reshape(-1)[LG]
    for s in(1,-1):
        def wj(v,s=s):w=np.zeros((len(v),4));ii=np.zeros((len(v),4),int);f=np.clip((58-v[:,1])/14,0,1);f=f*f*(3-2*f);h=np.clip((v[:,1]-84)/14,0,1);ii[:,0]=BN('LeftUpLeg' if s>0 else 'RightUpLeg');ii[:,1]=BN('LeftLeg' if s>0 else 'RightLeg');ii[:,2]=BN('Hips');w[:,1]=f;w[:,2]=(1-f)*h;w[:,0]=(1-f)*(1-h);return w,ii
        tour([(97,10.6,14.5,-1),(84,11.4,13.4,-1),(66,11.0,11.8,-.6),(46,10.6,11.4,-2.0),(33,9.6,10.6,-3.4),(27,7.2,8.4,-4),(24.6,6.6,7.8,-4.2)],sa,.06,6,K=70,N=80,wf=wj,cx=s*9.8,s=s*1.7)
    tour([(144,20.4,.1,0)],ne) if 0 else None
    # filet roule sur l'epaule et flotteurs de liege
    n_=80;a_=np.linspace(0,1,n_)[:,None];b_=np.linspace(0,math.tau,17)[None];x_=17.5-31*a_;y_=102+51*np.sin(a_*math.pi*.5)
    for f_ in(1,-1):
        cz_=pose(x_,y_,f_,1.03)+f_*1.3;r_=2.3*(1+.16*np.sin(a_*60+b_*2)+.10*np.sin(b_*5+a_*18));P_=np.stack([x_+r_*np.cos(b_)*.8,y_+r_*np.cos(b_)*.6+a_**6*1.2,cz_+r_*np.sin(b_)],2);ax=np.stack([x_+0*b_,y_+0*b_+a_**6*1.2,cz_+0*b_],2);surf(P_,np.stack([np.broadcast_to(a_*5,P_.shape[:2]),np.broadcast_to(b_/6.3,P_.shape[:2])],2),ne,wrobe,0,ax)
        for q in(.16,.34,.52,.7):k_=int(q*(n_-1));blob((float(x_[k_,0]),float(y_[k_,0]),float(cz_[k_,0])+f_*2.6),(2.0,1.5,1.3),co if int(q*100)%4 else or_,.8,bone='Spine2' if y_[k_,0]>118 else 'Hips')
if cid=='Douz' and len(sys.argv)<3:# cavalier de Douz : cheche, burnous de laine, gilet brode, sabre au cote
    wh=tissu(0xefe6d2,.24,n=70);je=dessin(0x27486e,lambda d:[galon(d,y,0xc8963a,0xf2e4bc,h,h+8) for y,h in((1900,26),(1970,46))]+[galonv(d,1024,0,1000,0xc8963a,0xf2e4bc,44,50)]+[galonv(d,1024+s*150,0,820,0xc8963a,0x27486e,18,24) for s in(1,-1)],.24,90);jm=dessin(0x27486e,lambda d:[galon(d,y,0xc8963a,0xf2e4bc,h,h+8) for y,h in((1780,40),(1900,80))],.24);bu=dessin(0xe6dac0,lambda d:[d.rectangle((0,0,26,2048),fill='#c8963a'),d.rectangle((2022,0,2048,2048),fill='#c8963a'),galon(d,1960,0xc8963a,0xf2e4bc,50,56)],.26,120);gd=solid(0xc8963a,.4,70);le=solid(0x5e3216,.5,60);rd=solid(0x9a1c26,.35,60);st=solid(0xc6ccd0,.2)
    poil(chev,0x17110e,1.1);poil(barbe,0x15100d,.95,(4,1))
    tur=lambda f1,f2,f3,am:(lambda q,a:am*np.sin(np.clip(q,0,1)*f1+f2*np.sin(a+f3))+am*.35*np.sin(q*f1*2.3+f2*1.5*np.sin(a*1.0+f3+.8)+a*2)+.012*np.sin(a*9+q*12))
    i_=inc(-.16,.07);tour([(186.6,.1,.1,-3),(186.4,4.5,5.2,-3),(184.4,7.6,9.2,-2.2),(181,10.0,11.9,-2.0),(177.2,10.7,12.7,-1.7),(173.6,10.0,12.0,-1.4),(171.4,8.2,10.4,-1.2),(171.6,7.2,9.2,-1.2)],wh,0,K=110,N=150,ep=0,tr=i_,dep=tur(26,2.4,.5,.045))
    tour([(156.8,8.2,9.0,-2.8),(156.2,10.4,11.6,-2.8),(153.9,12.6,13.6,-2.8),(150.8,13.4,14.4,-2.8),(148.4,12.4,13.4,-2.8)],wh,0,K=64,N=130,wf=wcou,ep=0,dep=tur(17,2.0,-.4,.055))
    tour(ROB2,je,.075,8,K=100,N=150,wf=wrobe);ceinture(rd,104,4.2,1.02,.035);manche(jm,62,8.2,9.4,.05)
    tour([(153.4,12.5,12.6,-3.6),(151,18,14.4,-3.6),(146.5,22.4,17.0,-3.6),(136,24.4,20,-4),(112,25.4,22,-5),(80,28,25,-6.5),(50,31,28,-8),(33,33,30,-9)],bu,.10,8,t0=.62,K=90,N=130,wf=wrobe,ep=.9,s=.4);blob((0,149.6,12.6),(3.6,1.2,1.0),gd,.7);[blob((s*4.4,149.6,12.2),(1.6,1.6,1.0),gd,.9) for s in(1,-1)]
    n_=60;a_=np.linspace(0,1,n_)[:,None];b_=np.linspace(0,math.tau,15)[None];z_=17-50*a_;y_=104-27*a_+9*a_**2.2;r_=np.interp(a_,[0,.02,.9,1],[1.7,2.0,1.7,.5]);P_=np.stack([21.6+r_*.55*np.cos(b_),y_+r_*np.sin(b_),z_+0*b_],2);ax=np.stack([21.6+0*a_*b_,y_+0*b_,z_+0*b_],2);wh_=lambda v:(np.tile([1.,0,0,0],(len(v),1)),np.full((len(v),4),BN('Hips')))
    surf(P_,np.stack([np.broadcast_to(a_*4,P_.shape[:2]),np.broadcast_to(b_/6.3,P_.shape[:2])],2),le,wh_,0,ax);blob((21.6,104.6,18),(1.5,2.3,1.0),gd,.6,bone='Hips');blob((21.6,106.6,22),(1.0,1.2,4.2),le,.9,bone='Hips',rx=-.35);blob((21.6,108.4,26.0),(1.3,1.5,1.3),gd,.9,bone='Hips')
    for q in(.12,.5,.9):k_=int(q*59);blob((21.6,float(y_[k_,0]),float(z_[k_,0])),(1.35,2.3,1.0),gd,.8,bone='Hips')
if cid=='Houli' and len(sys.argv)<3:# combattante du Sud : houli raye, litham, bijoux d'argent
    Or,Cr,Nb,Sf=0xd09a34,0xeee0c4,0x3a0a12,0xc65a1c
    def dh(d):
        for y,h,c1,c2 in((300,16,Or,Cr),(1180,20,Or,Nb),(1230,44,Cr,0x9a1826),(1300,20,Or,Nb),(1560,20,Or,Nb),(1610,70,Nb,Or),(1700,20,Or,Nb),(1860,24,Cr,Sf),(1910,60,Sf,Cr),(1995,40,Or,Nb)):galon(d,y,c1,c2,h,h+8)
    ho=dessin(0x9a1826,dh,.26,90);hm=dessin(0x9a1826,lambda d:[galon(d,y,c1,c2,h,h+8) for y,h,c1,c2 in((1640,24,Or,Nb),(1700,50,Cr,0x9a1826),(1790,24,Or,Nb),(1900,90,Nb,Or))],.26);fo_=dessin(0x9a1826,lambda d:[galon(d,y,c1,c2,h,h+8) for y,h,c1,c2 in((1790,20,Or,Nb),(1840,60,Cr,0x9a1826),(1930,20,Or,Nb),(1990,40,Nb,Or))],.26,80);li=tissu(0x24303f,.28,n=60);si=solid(0xd4d8dc,.25,60);gd=solid(0xd09a34,.4,60);cb=solid(0x1f6f86,.3);re=solid(0xc01a28,.2)
    poil(chev,0x120d0c,1.2)
    voile(lambda c:c[1]<166.2 and c[1]>150.4 and c[2]>-6,.6,li,.12,1.5,164.4)
    K,N=60,84;q=np.linspace(0,1,K)[:,None];an=np.linspace(-2.45,2.45,N+1)[None];zf=7.6-3.6*np.clip(-np.cos(an),0,1);zz=zf+(-14.8-zf)*q**.95;R_=np.sqrt(np.clip(1-np.clip((q-.30)/.70,0,1)**2.3,0,1));rx=9.7*R_;ry=11.6*R_;yc=168.0+2.6*q
    f2=1+.020*np.sin(q*20+2.2*np.sin(an*1.5))+.02*np.sin(an*6+q*4)*q;P_=np.stack([np.sin(an)*rx*f2,yc+np.cos(an)*ry*f2,zz+0*an],2);ax=np.stack([0*zz,yc+0*an,zz],2);surf(P_,np.stack([np.broadcast_to(an/4.9+.5,P_.shape[:2]),np.broadcast_to(q,P_.shape[:2])],2),fo_,wtete,.7,ax)
    tour([(163,8.6,9.6,-3.2),(159.5,10.2,11.4,-3.4),(156,12.2,12.8,-3.6),(152.6,17.4,13.8,-3.7),(147,20.8,16.2,-2.8),(138,22.2,18.6,-2),(127,22.8,19.6,-1.6)],fo_,.06,8,K=60,N=130,wf=wcou,ep=.8,tr=devant(9.5),dep=lambda q,a:.03*np.sin(q*15+2*np.sin(a))*(1-q))
    for q in range(-7,8):a1=q*.125;blob((math.sin(a1)*9.9,167.9+math.cos(a1)*11.7-.9,8.0+.2*math.cos(a1)),(.52,.75,.28),si,.9,bone=H)
    blob((0,177.0,8.6),(1.3,1.5,.5),si,.6,bone=H);blob((0,177.0,9.1),(.6,.7,.4),re,.95,bone=H)
    tour(ROB2[2:],ho,.08,9,K=110,N=150,wf=wrobe);manche(hm,60,8.4,10.6,.05);ceinture(gd,104,2.6,1.02,.03);[blob((s*3.5,97,18.6),(.7,5.6,.7),gd,.9,bone='Hips',rz=s*.08) for s in(1,-1)];[blob((s*3.9,90.4,18.8),(1.3,1.7,1.3),re,.9,bone='Hips') for s in(1,-1)]
    # fibules et collier
    for s in(1,-1):
        blob((s*11,143.4,15.6),(2.3,2.3,.45),si,.95);blob((s*11,143.4,16.1),(1.5,1.5,.35),cb,.95);blob((s*11,143.4,16.5),(.6,.6,.4),si,.95);blob((s*11,139.4,16.4),(1.4,1.9,.35),si,.35,rz=.785)
    for rw,(y0,n_,sp) in enumerate(((146.6,5,1.9),(143.2,6,1.75))):[blob((q*sp,y0-3.4+.055*q*q*sp,float(pose(np.array(q*sp),np.array(y0-3.4+.055*q*q*sp),1,1.08))+1.3),(.72,.72,.6),(si,gd)[(q+rw)%2],.95) for q in range(-n_,n_+1)]
# ---------- v4.09 : tenues Prestige refaites ----------
TOR=ROB2[1:7]+[(97,20.8,18.2,-.8),(88,22.2,19.4,-.8)] if cid in TUN else 0
if cid=='Punic' and len(sys.argv)<3:# hoplite de Carthage : casque de bronze a crete, cuirasse de lin, cape rouge, bouclier de Tanit
    br=metal(0xb8802c);bs=metal(0x7a5018);cr=solid(0x8a0c12,.5,220);dk=solid(0x3a1a0c,.4)
    def dl(d):
        for y in range(120,900,130):galon(d,y,0xb8862c,0xf4ead0,14,18)
        for x in(620,1428):galonv(d,x,0,1000,0x9a1a20,0xd8b050,40,46)
        d.ellipse((1024-150,330,1024+150,630),fill='#b8802c',outline='#6a4414',width=10);d.polygon([(1024,390),(950,560),(1098,560)],fill='#f0e2ba');d.rectangle((930,440,1118,458),fill='#f0e2ba');d.ellipse((994,350,1054,410),fill='#f0e2ba')
        galon(d,1780,0x9a1a20,0xd8b050,60,60);galon(d,1920,0xb8862c,0xf4ead0,50,54)
    li=dessin(0xe4d6b4,dl,.2,90);tu=dessin(0x9c1a20,lambda d:[galon(d,y,0xb8862c,0xf0dca8,h,h+8) for y,h in((1840,30),(1940,50))],.26,80);pl=dessin(0xe4d6b4,lambda d:[d.rectangle((0,1500,2048,1640),fill='#9a1a20'),d.rectangle((0,1700,2048,2048),fill='#b8862c'),d.rectangle((0,0,90,2048),fill='#8a6a34'),d.rectangle((1958,0,2048,2048),fill='#8a6a34')],.2);ca=tissu(0x9c161c,.3,bas=((.95,1,0xb8862c),),n=90)
    def bo(d):
        d.rectangle((0,0,2048,2048),fill='#a81c20')
        for r,c in((1000,'#b8802c'),(900,'#f0e2ba'),(850,'#a81c20')):d.ellipse((1024-r,1024-r,1024+r,1024+r),fill=c)
        d.polygon([(1024,760),(640,1560),(1408,1560)],fill='#f0e2ba');d.rectangle((560,760,1488,830),fill='#f0e2ba');d.rectangle((560,640,630,830),fill='#f0e2ba');d.rectangle((1418,640,1488,830),fill='#f0e2ba');d.ellipse((874,420,1174,720),fill='#f0e2ba')
    sh=dessin(0xa81c20,bo,.25,60);poil(chev,0x17110e,1.1);poil(barbe,0x18110d,1.0,(4,1))
    i_=inc(-.07,0);tour([(183.4,.1,.1,-1.4),(183.2,3.6,4.6,-1.4),(181.0,7.4,9.6,-1.3),(177,9.0,11.4,-1.1),(172,9.4,12.0,-1.0),(168.8,9.5,12.0,-1.0),(168.2,10.2,12.8,-1.0),(167.6,9.6,12.1,-1.0)],br,0,K=70,N=110,ep=.7,tr=i_)
    for s in(1,-1):# paragnathides
        q=np.linspace(0,1,16)[:,None];b=np.linspace(-1,1,13)[None];y=168.2-13.2*q;w_=.62*(1-.5*q**2);a=.95+b*w_*.62;P_=np.stack([s*np.sin(a)*(9.3-1.5*q),y+0*b,np.cos(a)*(11.6-1.2*q)-1.0],2);ax=np.zeros_like(P_);ax[...,1]=P_[...,1];surf(i_(P_),np.stack([np.broadcast_to(b*.5+.5,P_.shape[:2]),np.broadcast_to(q,P_.shape[:2])],2),br,wtete,.7,i_(ax))
    a_=np.linspace(-1.25,1.7,90)[:,None];b_=np.linspace(0,math.tau,25)[None];rg=1+.045*np.sin(a_*75);h_=7.2*np.sqrt(np.clip(np.sin((a_-(-1.25))/(1.7-(-1.25))*math.pi),0,1))**.7*rg+.3;cy_=175.8+np.cos(a_)*(8.6+h_*.5);cz_=-1.6-np.sin(a_)*(11.2+h_*.5);P_=np.stack([1.9*np.sin(b_)*(1+.10*np.sin(a_*75))+0*a_,cy_+np.cos(a_)*h_*.5*np.cos(b_),cz_-np.sin(a_)*h_*.5*np.cos(b_)],2);ax=np.stack([0*a_*b_,cy_+0*b_,cz_+0*b_],2);surf(i_(P_),np.stack([np.broadcast_to(a_*4,P_.shape[:2]),np.broadcast_to(b_/6.3,P_.shape[:2])],2),cr,wtete,0,i_(ax))
    a_=np.linspace(-1.2,1.5,40)[:,None];b_=np.linspace(0,math.tau,9)[None];P_=np.stack([1.9*np.cos(b_)+0*a_,176+np.cos(a_)*(8.4+1.1*np.sin(b_)),-1.6+np.sin(-a_)*(11.0+1.1*np.sin(b_))],2);ax=np.stack([0*a_*b_,176+np.cos(a_)*8.4+0*b_,-1.6+np.sin(-a_)*11.0+0*b_],2);surf(i_(P_),np.stack([np.broadcast_to(a_,P_.shape[:2]),np.broadcast_to(b_/6.3,P_.shape[:2])],2),bs,wtete,0,i_(ax))
    tour([(155,8.6,9.4,-3.4)]+ROB2[1:7]+[(98,20.2,17.8,-.8)],li,0,K=80,N=140,wf=wrobe,dep=lambda q,a:.012*np.sin(a*2)**2);ceinture(bs,103,2.4,1.05,.0);tour([(104,19.4,17.2,-.8),(84,21.2,19,-.8),(66,23,20.6,-.8)],tu,.07,9,K=44,N=130,wf=wrobe);lames(pl,101,78,20.6,18.6,18,.44)
    for s,bn in((1,LA),(-1,RA)):blob((s*19.6,151.2,-4.2),(6.4,3.4,7.4),br,.95,rz=-s*.42,bone=bn);tore((s*19.6,151.6,-4.2),5.2,.5,bs,bn,rz=-s*.42,ov=1.12)
    manche(tu,46,8.2,9.0,.05);tour([(153.8,12.8,12.6,-3.6),(151,18.4,14.2,-3.8),(146,22.4,17.0,-4),(130,24.4,21,-5),(96,27,25,-7),(56,31,29,-9),(40,32,31,-10)],ca,.10,8,t0=.95,K=90,N=120,wf=wrobe,ep=.9,s=.7);[blob((s*13.5,151.2,8.2),(2.6,2.6,1.2),br,.9) for s in(1,-1)];bouclier(24,sh,br,None,122,-30);sk=solid(0xb98262,.08,30);sarouel(sk,[(90,8.4,8.8,-.6),(74,8.0,8.4,-.4),(58,6.8,7.4,-1.2),(50,6.4,7.0,-2),(38,6.6,7.4,-3.6),(26,5.4,6.2,-4.2)],3,0);guetre(br,((50,7.4,8.0,-1.8),(46,7.9,8.6,-2.4),(37,7.8,8.8,-3.4),(26,6.8,7.8,-4.0),(19,7.4,8.8,-3.8)))
if cid=='Gladia' and len(sys.argv)<3:# gladiateur d'El Jem : casque a large bord et panache, manica de cuir, ceinturon, bouclier
    br=metal(0xb47a28);bs=metal(0x6e4616);cr=solid(0x7a0c10,.5,220);cu=solid(0x6a3c1e,.5,70);dk=solid(0x140d08,.3);fe=metal(0x8a8e92)
    cui_=dessin(0x744424,lambda d:[d.line((0,y,2048,y),fill='#4a2a14',width=8) for y in range(90,1500,130)]+[[d.ellipse((x-13,y+52,x+13,y+78),fill='#d0a040') for x in range(60,2048,128)] for y in range(90,1500,130)]+[galonv(d,1024,0,1500,0x4a2a14,0xc89a3a,50,60)],.4,110)
    man=dessin(0x744424,lambda d:[(d.rectangle((0,y,2048,y+70),fill='#8a5630'),d.line((0,y+74,2048,y+74),fill='#3a2010',width=10)) for y in range(0,2048,96)],.4,110);ju=dessin(0x8c1a1e,lambda d:[galon(d,1880,0xc89a3a,0xf0dca8,60,64)],.28,80);pl=dessin(0x6a3c1e,lambda d:[d.rectangle((0,1720,2048,2048),fill='#b8862c')]+[d.ellipse((924,y,1124,y+200),fill='#c89a3a') for y in(200,700,1200)],.4)
    poil(chev,0x17110e,1.1);poil(barbe,0x1a120d,.95,(4,1));i_=inc(-.08,0);tour([(183.2,.1,.1,-1.4),(183,3.4,4.4,-1.4),(180.6,7.4,9.6,-1.3),(176.4,8.8,11.2,-1.1),(171.6,9.1,11.6,-1.0),(170.6,10.4,13,-1),(169.4,15.4,17.8,-.8),(168.6,17.0,19.4,-.6)],br,0,K=80,N=120,ep=.7,tr=i_,dep=lambda q,a:.02*np.sin(a*2+1.57)*(q>.8));tore((0,172.2,-1.1),9.4,.8,bs,rx=-.08,ov=1.26)
    a_=np.linspace(-1.2,1.55,90)[:,None];b_=np.linspace(0,math.tau,25)[None];rg=1+.045*np.sin(a_*75);h_=6.6*np.sqrt(np.clip(np.sin((a_-(-1.2))/(1.55-(-1.2))*math.pi),0,1))**.7*rg+.3;cy_=175.8+np.cos(a_)*(8.2+h_*.5);cz_=-1.6-np.sin(a_)*(10.6+h_*.5);P_=np.stack([1.5*np.sin(b_)*(1+.10*np.sin(a_*75))+0*a_,cy_+np.cos(a_)*h_*.5*np.cos(b_),cz_-np.sin(a_)*h_*.5*np.cos(b_)],2);ax=np.stack([0*a_*b_,cy_+0*b_,cz_+0*b_],2);surf(i_(P_),np.stack([np.broadcast_to(a_*4,P_.shape[:2]),np.broadcast_to(b_/6.3,P_.shape[:2])],2),cr,wtete,0,i_(ax))
    tour(ROB2[1:7]+[(98,20.2,17.8,-.8)],cui_,0,K=80,N=140,wf=wrobe);COL(cu,1,.98);ceinture(br,104,4.6,1.05,.0);blob((0,104,18.9),(5.2,3.8,1.2),bs,.5,bone='Hips');blob((0,104,20.0),(2.4,2.4,.9),br,.95,bone='Hips');tour([(100,19.6,17.4,-.8),(82,21.4,19.4,-.8),(62,23.4,21,-.8)],ju,.08,9,K=44,N=130,wf=wrobe);lames(pl,99,74,20.8,18.9,14,.46)
    manche(man,67,8.7,8.4,.0,ep=.6)
    q=np.linspace(0,1,18)[:,None];b=np.linspace(-1.9,1.9,25)[None];x=9.5+15*q;P_=np.stack([x+0*b,147.6+np.cos(b)*(9.6-.8*q)+2.4*np.sin(q*3.1),-4.6+np.sin(b)*(10.6-.6*q)],2);ax=np.stack([x+0*b,146+0*x*b,-4.6+0*x*b],2);surf(P_,np.stack([np.broadcast_to(b/3.8+.5,P_.shape[:2]),np.broadcast_to(q,P_.shape[:2])],2),br,wmanche,.8,ax);blob((16,157.6,-4.6),(2.6,1.0,2.6),bs,.95,bone=LA)
    tour([(153,13,12.6,-3.8),(150.4,15.5,13.6,-3.6)],cu,0,K=8,N=60,wf=wrobe) if 0 else 0
    def bo(d):
        d.rectangle((0,0,2048,2048),fill='#7a4a22')
        for r,c in((1000,'#b8802c'),(900,'#5a1418'),(620,'#c89a3a'),(570,'#7a1a1e')):d.ellipse((1024-r,1024-r,1024+r,1024+r),fill=c)
        for k in range(8):a=k*math.tau/8;d.polygon([(1024+math.cos(a)*880,1024+math.sin(a)*880),(1024+math.cos(a+.16)*560,1024+math.sin(a+.16)*560),(1024+math.cos(a-.16)*560,1024+math.sin(a-.16)*560)],fill='#d8b050')
    bouclier(22,dessin(0x7a4a22,bo,.3,70),br,br,124,-24);sk=solid(0xa87050,.08,30);sarouel(sk,[(90,8.4,8.8,-.6),(74,8.0,8.4,-.4),(58,6.8,7.4,-1.2),(50,6.4,7.0,-2),(38,6.6,7.4,-3.6),(26,5.4,6.2,-4.2)],3,0);guetre(br,((50,7.4,8.0,-1.8),(46,7.9,8.6,-2.4),(37,7.8,8.8,-3.4),(26,6.8,7.8,-4.0),(19,7.4,8.8,-3.8)))
if cid=='Beylik' and len(sys.argv)<3:# garde beylical : veste a brandebourgs, ceinture de soie, sarouel rouge, chechia a grand gland
    G=0xc89a34;bl=dessin(0x1c2a5a,lambda d:[(d.rectangle((1024-300,y,1024+300,y+16),fill='#c89a34'),d.rectangle((1024-300,y+24,1024+300,y+34),fill='#c89a34'),d.ellipse((1024-340,y-8,1024-290,y+42),fill='#e0bc60'),d.ellipse((1024+290,y-8,1024+340,y+42),fill='#e0bc60'),d.ellipse((1024-20,y-6,1024+20,y+34),fill='#f0d890')) for y in range(110,1000,150)]+[galonv(d,1024+s*430,0,1900,G,0x1c2a5a,26,34) for s in(1,-1)]+[galon(d,1900,G,0x1c2a5a,60,60)],.2,120);bm=dessin(0x1c2a5a,lambda d:[galon(d,1880,G,0x8a1420,90,80),galon(d,1760,G,0x1c2a5a,30,34)]+[d.arc((874,1420,1174,1740),180,360,fill='#c89a34',width=16)],.2,120);ro=tissu(0xa01620,.26,n=100);rd=solid(0xa81420,.28,200);bk=solid(0x14122a,.5,120);wh=solid(0xf0ece2,.16,60);gd=metal(0xd0a23c);so=solid(0x8a1424,.3,60);le=solid(0x241812,.3)
    poil(chev,0x15100d,1.1);poil(lambda c:barbe(c,1.0,0),0x15100d,1.0)
    i_=inc(-.08,.02);tour([(182.4,.1,.1,-1.4),(182.6,3.8,4.8,-1.4),(182.4,6.0,7.7,-1.4),(181.2,6.9,9.0,-1.4),(177.6,7.3,9.6,-1.3),(173.2,7.6,9.95,-1.1),(170.6,7.65,10.05,-1.0),(170.3,7.3,9.7,-1.0)],rd,0,K=60,ep=0,tr=i_)
    cx_=np.array([(0,183,-1.4),(3.4,183.2,-3.0),(6.8,181.6,-4.6),(8.6,178,-5.4),(9.1,174.6,-5.6),(9.4,172.4,-5.7),(9.6,167,-5.8),(9.7,160.6,-5.8)]);tq=np.linspace(0,1,44);pc=np.stack([np.interp(tq,np.linspace(0,1,8),cx_[:,k_]) for k_ in range(3)],1);rr=np.interp(tq,[0,.66,.70,.76,1],[.3,.3,1.0,.8,1.9])[:,None];bb=np.linspace(0,math.tau,25)[None];hz=np.clip((tq-.3)/.3,0,1)[:,None];P_=np.stack([pc[:,:1]+rr*np.cos(bb)*(.3+.7*hz)*(1+.14*np.sin(bb*8)),pc[:,1:2]+rr*np.cos(bb)*(1-hz)*.8,pc[:,2:]+rr*np.sin(bb)*(1+.14*np.sin(bb*8))],2);surf(i_(P_),np.stack([np.broadcast_to(tq[:,None],P_.shape[:2]),np.broadcast_to(bb/6.3,P_.shape[:2])],2),bk,wtete,0,i_(pc[:,None]*np.ones((1,25,1))))
    blob((0,176.4,8.9),(1.7,1.7,.6),gd,.9,bone=H);COL(gd,1.6,1.0);tour(TOR,bl,.02,8,K=80,N=150,wf=wrobe);manche(bm,69,8.2,7.4,.03);ceinture(so,102.4,5.4,1.06,.035);sarouel(ro,[(97,11.4,15,-1),(84,13.0,15.2,-1),(66,13.4,14.6,-.6),(50,12.4,13.2,-1.6),(42,9.4,10.2,-2.6),(39,8.2,9.0,-3)],7,.09,20);guetre(wh,((42,8.0,8.8,-2.8),(36,8.4,9.2,-3.3),(26,7.4,8.4,-4.0),(18,7.2,8.4,-4.0)))
    for s,bn in((1,LA),(-1,RA)):blob((s*20.0,152.9,-4.8),(5.2,1.1,4.6),gd,.8,bone=bn,rz=-s*.34);[blob((s*(24.6-.02*(q-4)**2*3),150.0,-9.0+q*1.05),(.55,1.6,.48),gd,.95,bone=bn,rz=-s*.2) for q in range(9)]
    b_=np.linspace(-1,1,5)[None];a_=np.linspace(0,1,60)[:,None];x_=17.5-32*a_;y_=101+51.6*np.sin(a_*math.pi*.5)**1.05
    for f_ in(1,-1):xx=x_+b_*1.1;yy=np.minimum(y_+b_*1.1,153.2);P_=np.stack([xx,yy+.7*a_**6,pose(xx,yy,f_,1.04)+f_*.6],2);ax=np.zeros_like(P_);ax[...,1]=P_[...,1];ax[...,2]=-2;surf(P_,np.stack([np.broadcast_to(a_*6,P_.shape[:2]),np.broadcast_to(b_/2+.5,P_.shape[:2])],2),wh,wrobe,.5,ax)
if cid=='Corsair' and len(sys.argv)<3:# corsaire de Dragut : foulard, gilet, large ceinture, pistolet et cimeterre
    ro=solid(0xa81c24,.32,60);bl=tissu(0xeee6d4,.2,n=80);gi=dessin(0x234a5e,lambda d:[galonv(d,1024+s*330,0,1600,0xc8963a,0x234a5e,46,50) for s in(1,-1)]+[[d.ellipse((1024+s*430-34,y,1024+s*430+34,y+68),outline='#c8963a',width=8) for y in range(150,1300,140)] for s in(1,-1)]+[galon(d,1880,0xc8963a,0x234a5e,70,64)],.28,110);sa=tissu(0x7a2028,.26,ray=((64,26,0xe6dcc4),),n=90);ce=tissu(0xd09a34,.3,bas=((.45,.55,0x9a1c24),),n=60);gd=metal(0xd0a23c);st=metal(0xc8ced2);wo=solid(0x5a3218,.5,60);le=solid(0x4a2a14,.45,50)
    poil(chev,0x17110e,1.2);poil(barbe,0x15100d,1.15,(4,1));i_=inc(-.14,.03);tour([(178.6,.1,.1,-1.0),(178.5,3.2,4.4,-1.0),(177.2,5.8,7.8,-1.1),(174.4,7.3,9.6,-1.2),(171.0,7.8,10.2,-1.1),(168.6,7.9,10.3,-1.0),(168.0,7.4,9.8,-1.0)],ro,0,K=60,N=110,ep=0,tr=i_,dep=lambda q,a:.018*np.sin(q*16+2.4*np.sin(a+.4))+.010*np.sin(a*9+q*6));blob((6.4,169,-9.4),(2.0,1.8,1.8),ro,.9,bone=H);[blob((7.6+q*1.2,164.2-q*1.4,-11.4),(1.2,5.4-q,.6),ro,.7,bone=H,rz=.25+q*.3) for q in range(2)];[tore((s*8.8,162.0,-.6),1.1,.22,gd,ov=1,rz=1.57,n=20,k=8) for s in(1,-1)]
    COL(bl,.6,1.12);tour(TOR,bl,.05,8,K=80,N=150,wf=wrobe);tour([(152.6,14.2,11.8,-4.0),(150.6,17.9,13.2,-3.8),(147,20.4,15.2,-2.8),(136,20.9,17.8,-1.5),(118,20.4,17.8,-.8),(104,20.8,18.0,-.8),(93,22.8,19.8,-.8)],gi,.03,7,t0=.42,K=80,N=120,wf=wrobe,ep=.8);manche(bl,67,8.8,9.8,.045,7);ceinture(ce,103,6.0,1.10,.045);sarouel(sa,None,7,.08)
    blob((-9.5,107,20.6),(1.5,6.4,1.6),wo,.7,bone='Hips',rz=.5);blob((-13.0,112.6,20.0),(2.0,2.4,1.8),gd,.8,bone='Hips',rz=.5);blob((-6.6,101.6,21.2),(.9,4.4,.9),st,.8,bone='Hips',rz=.5)
    n_=60;a_=np.linspace(0,1,n_)[:,None];b_=np.linspace(0,math.tau,15)[None];z_=17-46*a_;y_=101-24*a_+13*a_**2;r_=np.interp(a_,[0,.02,.7,.9,1],[1.7,2.1,2.5,1.9,.4]);wh_=lambda v:(np.tile([1.,0,0,0],(len(v),1)),np.full((len(v),4),BN('Hips')));P_=np.stack([23.6+r_*.5*np.cos(b_),y_+r_*np.sin(b_),z_+0*b_],2);ax=np.stack([23.6+0*a_*b_,y_+0*b_,z_+0*b_],2);surf(P_,np.stack([np.broadcast_to(a_*4,P_.shape[:2]),np.broadcast_to(b_/6.3,P_.shape[:2])],2),le,wh_,0,ax);blob((23.6,102,18.4),(1.4,3.6,.9),gd,.6,bone='Hips');blob((23.6,104,22.6),(1.0,1.2,4.2),wo,.9,bone='Hips',rx=-.35);blob((23.6,106.2,26.4),(1.4,1.9,1.4),gd,.9,bone='Hips')
if cid=='Marin' and len(sys.argv)<3:# marin de Kerkouane : cire jaune, suroit, pull raye, cordage
    ye=tissu(0xe0a81e,.16,n=40);y2=solid(0xd49c18,.18,40);pu=tissu(0x22324a,.3,bas=tuple((q/12+.02,q/12+.055,0xe8e2d2) for q in range(12)),n=120);co=solid(0xb89a64,.5,120);dk=solid(0x1c2024,.3);me=metal(0xb8bec2);pa=tissu(0x33404e,.3,n=110);cr=dessin(0xe0a81e,lambda d:[d.line((1024,0,1024,2048),fill='#8a640e',width=10)]+[d.rectangle((1024-90,y,1024+90,y+44),fill='#c08a14',outline='#7a580c',width=6) for y in range(140,1100,190)]+[d.ellipse((1024+s*58-13,y+9,1024+s*58+13,y+35),fill='#d8dee2') for y in range(140,1100,190) for s in(1,-1)]+[(d.rectangle((1024+s*300-120,1080,1024+s*300+120,1150),fill='#c89218',outline='#8a640e',width=7),d.rectangle((1024+s*300-105,1150,1024+s*300+105,1370),outline='#8a640e',width=7)) for s in(1,-1)]+[d.rectangle((0,1960,2048,1972),fill='#a87a12')],.14,50)
    poil(chev,0x5e5852,1.0);poil(barbe,0x7a746c,1.05,(4,1));i_=inc(-.05,.02);tour([(182.6,.1,.1,-1.2),(182.4,3.6,4.8,-1.2),(180.6,6.6,8.6,-1.2),(176.6,7.9,10.1,-1.2),(172.6,8.4,10.7,-1.2),(171.6,9.4,11.8,-1.4),(169.8,13.0,14.8,-3.0),(167.2,15.6,17.6,-5.4)],ye,0,K=80,N=120,ep=.7,tr=i_,dep=lambda q,a:.018*np.sin(a*3+1)*q**2);tore((0,173.0,-1.2),8.5,.6,y2,rx=-.05,ov=1.27)
    tour([(158.2,8.2,9.0,-3),(156.6,9.4,10.2,-3.2),(154.2,10.2,11.0,-3.2),(152,10.4,11.2,-3.4)],pu,0,K=30,N=90,wf=wcou,ep=0,dep=lambda q,a:.012*np.sin(a*46))
    tour([(157.6,11.0,11.6,-3.8),(154.8,12.2,12.2,-3.8),(152.6,13.8,12.4,-3.9)],y2,0,t0=.35,K=16,N=80,wf=wcou,ep=.7);tour([(153.6,12.0,11.0,-4.0)]+ROB2[2:7]+[(96,20.8,18.4,-.8),(72,24,21.4,-1),(56,26,23.2,-1)],cr,.035,7,K=100,N=150,wf=wrobe);manche(ye,68,9.4,9.8,.045);sarouel(pa,[(97,10.4,13.4,-1),(84,11,13,-1),(66,10.2,11.2,-.6),(46,9.2,10.2,-2.4),(33,8.8,9.8,-3.4),(27,7.4,8.6,-4)],4,.03)
    n_=80;a_=np.linspace(0,1,n_)[:,None];b_=np.linspace(0,math.tau,13)[None];x_=-17.5+31*a_;y_=102+51*np.sin(a_*math.pi*.5)
    for k_ in range(3):
        for f_ in(1,-1):cz_=pose(x_,y_,f_,1.04)+f_*(1.0+k_*.2);r_=.95*(1+.14*np.sin(a_*150+b_*2));o_=(k_-1)*1.7;P_=np.stack([x_-o_*.8+r_*np.cos(b_)*.8,y_+o_*.7+r_*np.cos(b_)*.6+a_**6*1.2,cz_+r_*np.sin(b_)],2);ax=np.stack([x_-o_*.8+0*b_,y_+o_*.7+0*b_+a_**6*1.2,cz_+0*b_],2);surf(P_,np.stack([np.broadcast_to(a_*9,P_.shape[:2]),np.broadcast_to(b_/6.3,P_.shape[:2])],2),co,wrobe,0,ax)
if cid=='Nomade' and len(sys.argv)<3:# nomade du chott : grand cheche rose, litham, robe blanche, cape bleu nuit, cristaux de sel
    ro=tissu(0xc85a74,.26,n=80);wh=dessin(0xf2ece0,lambda d:[galon(d,y,a,b,h,h+8) for y,h,a,b in((1780,24,0x1f7a78,0xf2ece0),(1840,60,0xc85a74,0xf2ece0),(1940,40,0x1f7a78,0xe8c060))]+[galonv(d,1024,0,900,0x1f7a78,0xe8c060,50,54)],.18,80);wm=dessin(0xf2ece0,lambda d:[galon(d,y,a,b,h,h+8) for y,h,a,b in((1760,40,0x1f7a78,0xf2ece0),(1870,90,0xc85a74,0xf2ece0))],.18,80);ca=dessin(0x1c3a52,lambda d:[d.rectangle((0,0,30,2048),fill='#e0b850'),d.rectangle((2018,0,2048,2048),fill='#e0b850'),galon(d,1950,0xe0b850,0x1c3a52,56,60)],.28,90);gd=metal(0xd8aa40);sl=solid(0xf8eef0,.12,40);tq_=solid(0x1f7a78,.3,60);le=solid(0x6a4022,.45,60);lr=solid(0x8a5a34,.4)
    poil(chev,0x15100d,1.2);tur=lambda f1,f2,f3,am:(lambda q,a:am*np.sin(np.clip(q,0,1)*f1+f2*np.sin(a+f3))+am*.35*np.sin(q*f1*2.3+f2*1.5*np.sin(a+f3+.8)+a*2)+.012*np.sin(a*9+q*12))
    i_=inc(-.15,-.06);tour([(187.2,.1,.1,-2.6),(187,4.6,5.4,-2.6),(185,8.4,9.8,-2.6),(181,11.0,12.9,-2.2),(177,11.6,13.6,-1.8),(173.4,10.6,12.6,-1.4),(171.0,8.4,10.6,-1.2),(171.2,7.2,9.2,-1.2)],ro,0,K=120,N=150,ep=0,tr=i_,dep=tur(30,2.8,-.5,.05));voile(lambda c:c[1]<166.2 and c[1]>150.4 and c[2]>-6,1.05,ro,.10,1.4,163.6)
    blob((0,180.4,11.4),(1.9,2.3,.8),gd,.9,bone=H);blob((0,180.4,12.2),(1.0,1.3,.7),tq_,.9,bone=H)
    tour([(159.6,8.6,9.6,-2.8),(158.4,11.0,12.4,-2.8),(155.2,13.0,14.2,-2.8),(151.4,13.6,14.6,-2.8),(149,12.4,13.4,-2.8)],ro,0,K=60,N=130,wf=wcou,ep=0,dep=tur(18,2.2,.6,.06));tour(ROB2,wh,.08,9,K=100,N=150,wf=wrobe);ceinture(ro,103,4.4,1.03,.04);manche(wm,62,8.8,11.0,.06);tour([(153.6,12.8,12.6,-3.6),(151,18.2,14.4,-3.6),(146.5,22.4,17.0,-3.8),(134,24.4,20.4,-4),(108,26,23,-5.4),(76,29,26,-7),(44,33,30,-9)],ca,.10,8,t0=.80,K=90,N=130,wf=wrobe,ep=.9,s=1.1);[blob((s*12.6,150.8,8.6),(2.2,2.2,1.0),gd,.9) for s in(1,-1)];besace(le,lr,gd)
    for i_q,(x_,h_,r_) in enumerate(((-7,6.4,.18),(-3,9.0,.05),(1.6,7.2,-.1),(5.6,5.2,-.25))):blob((x_,142+h_*.5,-26.6),(1.7,h_,1.7),sl,.35,rz=r_)
    blob((-.8,137,-25.6),(10,6.4,4.6),le,.6)
if cid=='Matmat' and len(sys.argv)<3:# guerrier de Matmata : cheche ocre, barnous brun, cuir et couteau
    oc=tissu(0xc88a3c,.3,n=80);ga=dessin(0xb89468,lambda d:[galon(d,y,a,b,h,h+8) for y,h,a,b in((1500,20,0x6a3a1c,0xe0c890),(1880,60,0x6a3a1c,0xe0c890))]+[galonv(d,1024,0,760,0x6a3a1c,0xe0c890,40,46)],.34,120);gm=dessin(0xb89468,lambda d:[galon(d,1880,0x6a3a1c,0xe0c890,80,76)],.34,120);bu=dessin(0x5a3a24,lambda d:[d.rectangle((0,0,34,2048),fill='#c89a5a'),d.rectangle((2014,0,2048,2048),fill='#c89a5a'),galon(d,1960,0xc89a5a,0x5a3a24,50,56)]+[d.line((x,0,x,2048),fill='#4a2e1a',width=14) for x in range(100,2048,120)],.42,150);le=solid(0x5a3018,.5,60);lr=solid(0x7a4a28,.4);gd=metal(0xb8882e);st=metal(0xc0c6ca);sa=tissu(0x8a6a48,.32,n=110)
    poil(chev,0x17110e,1.1);poil(barbe,0x191310,1.1,(4,1));tur=lambda f1,f2,f3,am:(lambda q,a:am*np.sin(np.clip(q,0,1)*f1+f2*np.sin(a+f3))+am*.35*np.sin(q*f1*2.3+f2*1.5*np.sin(a+f3+.8)+a*2)+.012*np.sin(a*9+q*12))
    i_=inc(-.12,.10);tour([(184.6,.1,.1,-2.4),(184.4,4.4,5.2,-2.4),(182.6,7.8,9.4,-2.2),(179.4,10.0,11.9,-2.0),(176,10.6,12.6,-1.7),(173,9.8,11.9,-1.4),(171.2,8.2,10.4,-1.2),(171.4,7.2,9.2,-1.2)],oc,0,K=110,N=150,ep=0,tr=i_,dep=tur(24,2.6,.2,.05));blob((7.6,160,-11.4),(2.4,11,1.6),oc,.75,bone=H,rz=.12)
    tour([(157,8.4,9.2,-2.8),(156.2,10.6,11.8,-2.8),(153.6,12.4,13.4,-2.8),(150.6,13.0,14.0,-2.8),(148.4,12,13,-2.8)],oc,0,K=50,N=120,wf=wcou,ep=0,dep=tur(15,2,.3,.05));tour(ROB2[1:7]+[(98,19.8,17.4,-.8),(80,21.8,19.2,-.8),(62,23.6,21,-.8)],ga,.06,8,K=90,N=150,wf=wrobe);manche(gm,62,8.4,8.6,.05);ceinture(le,103,3.6,1.05,.0);blob((0,103,19.6),(3.4,3.0,1.0),gd,.6,bone='Hips');blob((9,98,19.6),(1.6,8.4,1.4),le,.8,bone='Hips',rz=-.3);blob((6.6,107.4,20.0),(1.1,3.2,1.1),gd,.8,bone='Hips',rz=-.3);besace(le,lr,gd);sarouel(sa)
    tour([(153.4,12.5,12.6,-3.6),(151,18,14.4,-3.6),(146.5,22.4,17.0,-3.6),(136,24.4,20,-4),(112,25.4,22,-5),(80,28,25,-6.5),(48,32,29,-8.5)],bu,.10,8,t0=.85,K=90,N=130,wf=wrobe,ep=1.0,s=.4);blob((0,149.8,12.4),(6.4,.8,.8),gd,.8);[blob((s*7.0,149.8,11.8),(1.8,1.8,1.0),gd,.9) for s in(1,-1)]
if cid=='Forest' and len(sys.argv)<3:# garde forestier de Kroumirie : chapeau de feutre, vareuse, liege
    ve=dessin(0x4a5a34,lambda d:[d.line((1024,0,1024,2048),fill='#2e3a20',width=8)]+[d.ellipse((1024-15,y,1024+15,y+30),fill='#a8803a') for y in range(120,1500,170)]+[(d.rectangle((1024+s*250-100,y,1024+s*250+100,y+60),fill='#54663c',outline='#2e3a20',width=7),d.rectangle((1024+s*250-90,y+60,1024+s*250+90,y+230),outline='#2e3a20',width=7),d.ellipse((1024+s*250-11,y+22,1024+s*250+11,y+44),fill='#a8803a')) for s in(1,-1) for y in(420,1250)],.3,130);vm=tissu(0x4a5a34,.3,bas=((.9,.915,0x2e3a20),),n=130);fe=solid(0x4a4a30,.35,120);ba=solid(0x6a3c1e,.4,60);pa=tissu(0x6a5a40,.3,n=110);le=solid(0x6a3c1e,.45,60);lr=solid(0x8a5530,.4);gd=metal(0xb8903a);ch_=solid(0xc8b890,.3,80);ec=tissu(0x8a2a22,.3,ray=((128,30,0x2e3a20),),bas=((.3,.36,0xd8c088),(.6,.66,0xd8c088)),n=90);pl_=solid(0xb8b0a0,.5,120);lg=solid(0xa87a4e,.55,90)
    poil(chev,0x3a2a1c,1.0);poil(barbe,0x4a3422,1.1,(4,1));i_=inc(-.07,.05);tour([(183.0,.1,.1,-1.4),(182.4,1.6,4.6,-1.4),(183.4,4.0,7.0,-1.4),(182.4,6.0,8.4,-1.4),(178.4,7.2,9.4,-1.3),(173.6,7.7,10.0,-1.2),(172.4,8.8,11.0,-1.2),(171.8,12.4,14.6,-1.2),(171.6,15.8,18.0,-1.2)],fe,0,K=90,N=130,ep=.6,tr=i_,dep=lambda q,a:.05*np.sin(a*2+1.57)*q**4);tour([(177.2,7.5,9.65,-1.3),(175.6,7.7,9.95,-1.25),(173.8,7.95,10.25,-1.2)],ba,0,K=10,N=80,ep=0,tr=i_);blob((8.4,178,-3.4),(.6,6.4,1.5),pl_,.8,bone=H,rx=-.45,rz=-.15)
    COL(ch_,1.2,1.0);tour([(157,8.6,9.4,-2.8),(156,10.4,11.6,-2.8),(153.4,12.0,13.0,-2.8),(150.6,12.4,13.4,-2.8),(148.6,11.4,12.6,-2.8)],ec,0,K=50,N=110,wf=wcou,ep=0,dep=lambda q,a:.05*np.sin(q*15+2*np.sin(a+.4)));blob((4.6,143,16.6),(2.6,7.4,.9),ec,.6,rz=.12);tour(ROB2[1:7]+[(98,20.2,17.8,-.8),(86,22.0,19.4,-.8)],ve,.035,7,K=80,N=150,wf=wrobe);manche(vm,69,8.4,7.8,.035);ceinture(le,104,2.2,1.05,.0);blob((0,104,19.4),(2.8,2.2,.9),gd,.5,bone='Hips');besace(le,lr,gd);sarouel(pa,[(97,10.4,13.4,-1),(84,11,13,-1),(66,10.2,11.2,-.6),(46,9.4,10.4,-2.4),(33,9.0,10,-3.4),(27,7.4,8.6,-4)],4,.03)
    tore((0,132,-24),0.1,.1,lg,'Spine2') if 0 else blob((0,132,-23.5),(12,5.6,5.6),lg,.55);[blob((s*7.6,132,-23.5),(1.0,5.9,5.9),le,.6) for s in(1,-1)]
# ---------- v4.10 : les douze autres tenues Prestige ----------
PAR=[(97,10.4,13.4,-1),(84,11,13,-1),(66,10.2,11.2,-.6),(46,9.4,10.4,-2.4),(33,9.0,10,-3.4),(27,7.4,8.6,-4)]
def ligne(m,P,r=.55,bone='Spine2',N=9):# filet lumineux ou passepoil le long d'un chemin de points
    P=np.array(P,float);t=np.linspace(0,1,len(P));q=np.linspace(0,1,max(24,len(P)*8));C_=np.stack([np.interp(q,t,P[:,k]) for k in range(3)],1);d=np.gradient(C_,axis=0);d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-9;u=np.cross(d,[.13,.21,.97]);u/=np.linalg.norm(u,axis=1,keepdims=True)+1e-9;v=np.cross(d,u);b=np.linspace(0,math.tau,N)[None,:,None];G=C_[:,None]+r*(np.cos(b)*u[:,None]+np.sin(b)*v[:,None]);wf=wrobe if bone=='robe' else (lambda a:(np.tile([1.,0,0,0],(len(a),1)),np.full((len(a),4),BN(bone))));surf(G,np.stack([np.broadcast_to(q[:,None],G.shape[:2]),np.broadcast_to(b[...,0]/6.3,G.shape[:2])],2),m,wf,0,C_[:,None]*np.ones((1,N,1)))
def surrobe(m,XY,f=1,r=.55,g=1.05,o=.4):ligne(m,[(x,y,float(pose(np.array(float(x)),np.array(float(y)),f,g))+f*o) for x,y in XY],r,'robe')
def capuche(m,bord,ry=12.6,rxx=10.6,zf0=10.2,zb=-17.5,pt=6.6,dy=0,ep=.9,amp=1.):# capuche ourlee
    K,N=54,72;q=np.linspace(0,1,K)[:,None];an=np.linspace(-2.52,2.52,N+1)[None];zf=zf0-2.4*np.clip(-np.cos(an),0,1);zz=zf+(zb-zf)*q**.9;R_=np.sqrt(np.clip(1-np.clip((q-.42)/.58,0,1)**2.2,0,1));rx=(rxx+.5*np.sin(q*3))*R_;ry_=(ry+1.2*np.sin(q*2.6))*R_;yc=168.6+dy+pt*np.clip((q-.4)/.6,0,1)**1.6-1.2*q
    fo=1+amp*(.022*np.sin(q*17+1.5*np.sin(an*2))*(q>.03)+.018*np.sin(an*5+q*6));P_=np.stack([np.sin(an)*rx*fo,yc+np.cos(an)*ry_*fo+(.9*(1-q)**6),zz+0*an],2);ax=np.stack([0*zz,yc+0*an,zz],2);surf(P_,np.stack([np.broadcast_to(an/5.04+.5,P_.shape[:2]),np.broadcast_to(1-q,P_.shape[:2])],2),m,wtete,ep,ax)
    if bord:
        mb,rb,fz=bord;a_=np.linspace(-2.52,2.52,120)[:,None];b_=np.linspace(0,math.tau,17)[None];zf=zf0-2.4*np.clip(-np.cos(a_),0,1);R=rb*(1+fz*np.sin(a_*40+b_*3)+fz*np.sin(a_*67-b_*5));P_=np.stack([np.sin(a_)*(rxx-.2+R*np.cos(b_)),168.6+dy+np.cos(a_)*(ry-.2+R*np.cos(b_))+.9,zf+R*np.sin(b_)],2);ax=np.stack([np.sin(a_)*(rxx-.2)+0*b_,168.6+dy+np.cos(a_)*(ry-.2)+.9+0*b_,zf+0*b_],2);surf(P_,np.stack([np.broadcast_to(a_*2,P_.shape[:2]),np.broadcast_to(b_/6.3,P_.shape[:2])],2),mb,wtete,0,ax)
def echarpe(m,amp=.05,h=0,am2=0):tour([(156.4+h,8.2,9.0,-2.8),(155.6+h,9.8,11.0,-2.8),(153.4+h,11.4,12.6,-2.8),(150.6,12.0,13.2,-2.8),(148.4,11.4,12.4,-2.8)],m,0,K=50,N=110,wf=wcou,ep=0,dep=lambda q,a:amp*np.sin(q*15+2*np.sin(a-.4))+am2*np.sin(a*40))
def lunettes(mv,mm,y=167.2):# masque enveloppant
    a_=np.linspace(-1.15,1.15,40)[None];q=np.linspace(-1,1,14)[:,None]
    for k,(m,h,o) in enumerate(((mm,2.6,0),(mv,2.0,.35))):P_=np.stack([np.sin(a_)*(8.6+o)+0*q,y+q*h*(1-.22*np.clip(1-np.abs(a_)*6,0,1)*(q<0)),np.cos(a_)*(10.9+o)*np.sqrt(np.clip(1-(q*.45)**2,0,1))-.6],2);ax=np.zeros_like(P_);ax[...,1]=y;surf(P_,np.stack([np.broadcast_to(a_/2.3+.5,P_.shape[:2]),np.broadcast_to(q*.5+.5,P_.shape[:2])],2),m,wtete,0,ax)
    tour([(y+1.1,8.0,10.4,-.8),(y,8.25,10.7,-.8),(y-1.1,8.0,10.4,-.8)],mm,0,K=8,N=70,t0=1.1,ep=.3)
CR_=lambda n,t0=0,t1=math.tau:np.linspace(t0,t1,n)
def epaul(m,f,rx=5.2,rz=4.6):# epaulettes a franges
    for s,bn in((1,LA),(-1,RA)):
        blob((s*20,152.9,-4.8),(rx,1.1,rz),m,.8,bone=bn,rz=-s*.34)
        if f:[blob((s*(24.6-.06*(q-4)**2),150,-9+q*1.05),(.55,1.6,.48),m,.95,bone=bn,rz=-s*.2) for q in range(9)]
TURB=lambda f1,f2,f3,am:(lambda q,a:am*np.sin(np.clip(q,0,1)*f1+f2*np.sin(a+f3))+am*.35*np.sin(q*f1*2.3+f2*1.5*np.sin(a+f3+.8)+a*2)+.012*np.sin(a*9+q*12))
JAMB=lambda s:'LeftLeg' if s>0 else 'RightLeg'
if cid=='Neon' and len(sys.argv)<3:
    bk=solid(0x161a26,.25,60);co=dessin(0x1a2030,lambda d:[d.line((1024,0,1024,2048),fill='#0a0d14',width=16)]+[d.rectangle((1024+s*330-120,980,1024+s*330+120,1010),fill='#0c1018') for s in(1,-1)],.22,70);cy=lamp(0x18d8f0);mg=lamp(0xf02ac0);gm=metal(0x5a6474);pa=tissu(0x141822,.2,n=80)
    poil(chev,0x17131a,1.2);poil(lambda c:barbe(c,.5,.5),0x17131a,.6);capuche(co,(bk,.8,0),12.4,10.4,8.6,-16.4,5.0);lunettes(cy,bk)
    ligne(cy,[(math.sin(a)*10.6,169.6+math.cos(a)*12.6,9.0-2.4*max(0,-math.cos(a))) for a in CR_(60,-2.4,2.4)],.42,H)
    COL(bk,2.2,1.06);tour([(153.6,12.6,11.4,-4.0)]+ROB2[2:7]+[(96,20.4,18.0,-.8),(66,23.6,21.2,-1),(40,27,24.4,-1)],co,.05,8,K=100,N=150,wf=wrobe);manche(co,69,8.6,8.2,.03);sarouel(pa,PAR,4,.02);ceinture(bk,103,2.6,1.06,0);blob((0,103,19.8),(3.6,2.6,.9),gm,.4,bone='Hips');blob((0,103,20.7),(2.2,1.2,.5),cy,.4,bone='Hips')
    for s,m in((1,cy),(-1,mg)):
        surrobe(m,[(s*4,152),(s*8,143),(s*8,128),(s*11,116),(s*11,107)]);surrobe(m,[(s*14,148),(s*16.5,132),(s*16,112)],-1)
        ligne(m,[(s*(18+q*4.2),146.2+8.3*math.sin(1.1),-5.2+8.7*math.cos(1.1)) for q in range(6)],.42,LA if s>0 else RA);ligne(m,[(s*(50+q*3.4),146.2+8.2*math.sin(1.1),-5.2+8.6*math.cos(1.1)) for q in range(6)],.42,'LeftForeArm' if s>0 else 'RightForeArm');blob((s*19.6,152.6,-4.6),(6.4,2.2,7),gm,.6,rz=-s*.34,bone=LA if s>0 else RA)
    blob((0,130,-22),(9,13,4.4),gm,.35);blob((0,134,-26.6),(5,1.0,.6),mg,.4);blob((0,130,-26.6),(5,1.0,.6),cy,.4)
if cid=='Snow' and len(sys.argv)<3:
    def dp(d):
        d.line((1024,0,1024,2048),fill='#aeb8c4',width=18)
        for y in(520,980,1440):d.line((0,y,2048,y),fill='#c4ccd6',width=12)
        for s in(1,-1):d.rectangle((1024+s*280-130,1120,1024+s*280+130,1190),fill='#f07a1c');d.rectangle((1024+s*280-120,1190,1024+s*280+120,1420),outline='#b4bec8',width=8);d.rectangle((1024+s*260-90,330,1024+s*260+90,470),outline='#b4bec8',width=8)
    pk=dessin(0xe8eef4,dp,.12,40);pm=dessin(0xe8eef4,lambda d:[d.line((0,y,2048,y),fill='#c4ccd6',width=14) for y in range(200,1900,330)]+[d.rectangle((0,1900,2048,2048),fill='#f07a1c')],.12,40);fu=solid(0xb8a488,.6,220);pa=tissu(0xc8d2de,.16,n=50);or_=solid(0xf07a1c,.2,40);dk=solid(0x2a323c,.2);vi=metal(0xe08a28);be=tissu(0x2c3a4a,.35,ray=((64,10,0xe8eef4),),n=110)
    poil(chev,0x3a2a1c,1.1);poil(barbe,0x4a3626,1.0,(4,1));tour([(180.2,.1,.1,-1.2),(180,3.4,4.6,-1.2),(178,6.2,8.2,-1.2),(174.6,7.5,9.8,-1.1),(171.2,7.9,10.3,-1.0),(169.8,8.1,10.5,-1.0)],be,0,K=50,ep=0,dep=lambda q,a:.010*np.sin(a*46));lunettes(vi,dk,172.6);capuche(pk,(fu,1.9,.10),13.2,11.2,8.4,-17.5,3.0,0,1.0)
    echarpe(or_,.05);tour(ROB2[1:7]+[(98,20.6,18.2,-.8),(84,22.6,20,-.8),(74,23.2,20.6,-.8)],pk,0,8,K=90,N=150,wf=wrobe,dep=lambda q,a:.018*np.abs(np.sin(q*17)));manche(pm,69,9.2,8.6,.03);ceinture(dk,101,2.2,1.09,0);sarouel(pa,None,5,.05)
    blob((0,128,-23.5),(11.5,15,6.4),pk,.4);blob((0,146,-23),(13,4,4.4),or_,.8);blob((0,120,-30),(8,5.5,2),dk,.4);[blob((s*8,130,-30.4),(1.2,15,.8),dk,.4) for s in(1,-1)];ligne(or_,[(9,142,-24),(12,132,-27),(9,120,-29),(11,110,-27)],.9)
if cid=='Astro' and len(sys.argv)<3:
    keep&=~hdm
    def da(d):
        d.line((1024,0,1024,1900),fill='#b8c0c8',width=14)
        for s in(1,-1):d.line((1024+s*420,0,1024+s*420,2048),fill='#e8762a',width=44)
        d.rectangle((760,420,1288,760),fill='#d4d9de',outline='#98a2ac',width=10)
        for i,c in enumerate(('#c8202a','#e8b23c','#2f8a5c','#2f6ab0')):d.ellipse((800+i*70,460,850+i*70,510),fill=c)
        d.rectangle((800,560,1060,720),fill='#1c2630');[d.line((810,580+k*28,1040-k*20,580+k*28),fill='#40d8a0',width=7) for k in range(5)];d.rectangle((1100,540,1250,720),fill='#c8202a');d.ellipse((1140,590,1210,660),fill='#f6f6f6')
    wh=dessin(0xeef0f2,da,.10,34);wm=dessin(0xeef0f2,lambda d:[d.rectangle((0,620,2048,680),fill='#e8762a')]+[d.line((0,y,2048,y),fill='#c0c8d0',width=12) for y in range(120,2000,150)],.1,34);or_=solid(0xe8762a,.15);gy=solid(0x8a949e,.2);vi=metal(0xe0a030);me=metal(0xb4bcc4);w2=solid(0xf2f3f5,.08,30);cy=lamp(0x40d8ff)
    blob((0,169.4,-1.2),(14.2,14.6,15.4),w2,.98,n=30,bone=H);q=np.linspace(-1,1,30)[:,None];a_=np.linspace(-1.25,1.25,50)[None];P_=np.stack([np.sin(a_)*np.cos(q*.86)*14.9,169.8+np.sin(q*.86)*14.6+0*a_,-1.0+np.cos(a_)*np.cos(q*.86)*16.4],2);ax=np.zeros_like(P_);ax[...,1]=169.8;surf(P_,np.stack([np.broadcast_to(a_/2.5+.5,P_.shape[:2]),np.broadcast_to(q*.5+.5,P_.shape[:2])],2),vi,wtete,0,ax)
    [blob((s*14.2,169,-2),(1.8,3.6,3.6),or_,.8,bone=H) for s in(1,-1)];blob((7.5,183.4,2),(1.6,1.4,3),cy,.6,bone=H);tour([(156.6,12.4,13.0,-2.4),(154.6,13.6,14.2,-2.6),(152.6,13.4,14.0,-2.8)],me,0,K=14,N=100,wf=wcou,ep=0)
    tour(ROB2[2:7]+[(97,20.2,17.8,-.8),(88,20.8,18.6,-.8)],wh,0,K=100,N=150,wf=wrobe,dep=lambda q,a:.022*np.abs(np.sin(q*20)));manche(wm,69,9.4,8.8,0);tour([(162,9.4,10.4,-2.4),(156,11.4,12.0,-2.6),(151,14.5,12.6,-3.2)],gy,0,K=12,N=70,wf=wcou,ep=0);ceinture(gy,102,2.4,1.09,0);blob((0,102,20.6),(3.4,2.6,1),me,.5,bone='Hips');sarouel(w2,[(97,11.4,14.4,-1),(84,12.2,14,-1),(66,11.6,12.8,-.6),(46,11,12,-2.2),(33,10.4,11.4,-3.4),(27,9,10.2,-4)],0,0)
    for s in(1,-1):tour([(62,11.8,12.6,-1),(60,12.2,13.2,-1.1),(58,11.8,12.6,-1.3)],or_,0,K=8,N=60,wf=wjb(s),cx=s*9.8,ep=0);surrobe(me,[(s*7,150),(s*11,140),(s*12,126),(s*15,116),(s*18,110)],1,.9)
    blob((0,128,-24.6),(13.5,18.5,7.6),w2,.4);blob((0,128,-32.6),(10,14,1.2),gy,.4);[blob((s*5.4,128,-33.6),(3.4,12.6,3.2),or_ if s>0 else me,.8) for s in(1,-1)];blob((0,144.6,-32.6),(5,1.6,1.4),cy,.5)
if cid=='Diver' and len(sys.argv)<3:
    keep&=~hdm
    br=metal(0xb87a34);bs=metal(0x7a5020);to=dessin(0x5a7470,lambda d:[d.line((1024+s*200,0,1024+s*200,2048),fill='#3c524e',width=12) for s in(1,-1)]+[d.rectangle((1024+s*330-110,1250,1024+s*330+110,1500),outline='#3c524e',width=9) for s in(1,-1)]+[d.rectangle((0,1900,2048,2048),fill='#c8822e')],.34,120);tmm=tissu(0x5a7470,.34,bas=((.88,.94,0xc8822e),),n=120);pa=tissu(0x506a66,.34,n=120);vi=solid(0x0e3a40,.2);gl=lamp(0x50e0c8);ro=solid(0xb89a64,.5,120);le=solid(0x5a3620,.45,60);pl=metal(0x7a7e82)
    blob((0,170.4,-1.4),(12.8,14.2,14.0),br,.98,n=30,bone=H)
    def hub(c,n,r):# hublot
        n=np.array(n,float)/np.linalg.norm(n);c=np.array(c,float);u=np.cross(n,[0,1,.01]);u/=np.linalg.norm(u);v=np.cross(n,u)
        for rr,t,m,o in((r,.9,bs,.5),(r*.62,.5,br,1.1)):ligne(m,[tuple(c+n*o+(u*math.cos(a)+v*math.sin(a))*rr) for a in CR_(40)],t,H)
        q=np.linspace(0,1,8)[:,None];a=np.linspace(0,math.tau,37)[None];G=c+n*(.7+.5*(1-q[...,None]**2))+(u*np.cos(a)[...,None]+v*np.sin(a)[...,None])*q[...,None]*r;surf(G,np.stack([.5+.5*q*np.cos(a),.5+.5*q*np.sin(a)],2),vi,wtete,0,c-n*20)
        [blob(tuple(c+n*1.3+(u*math.cos(k*math.tau/8)+v*math.sin(k*math.tau/8))*(r+.1)),(.55,.55,.55),br,.95,bone=H) for k in range(8)]
        for k in(-1,0,1):ligne(bs,[tuple(c+n*2.0+u*k*r*.45+v*w*r*math.sqrt(max(0,1-(k*.45)**2))) for w in(-1,1)],.28,H)
    hub((0,169.6,12.6),(0,0,1),5.6);[hub((s*11.8,170.4,.4),(s,.05,.15),3.8) for s in(1,-1)];hub((0,180.2,8.2),(0,.72,.7),3.0);blob((0,184.6,-3),(2.2,1.6,2.2),bs,.8,bone=H);ligne(ro,[(-6,176,-13),(-9,166,-20),(-10,150,-24),(-7,134,-29)],1.5,'Spine2')
    tour([(158.6,10.4,11.4,-2.2),(156.6,12.6,13.4,-2.6),(154.2,16.0,14.6,-3.0),(150.6,19.4,16.4,-3.0),(146.4,20.6,17.8,-2.6),(143.6,20.9,18.4,-2.2)],br,0,K=40,N=130,wf=wcou,ep=.9);[blob((math.sin(a)*19.9,149.0-.9*abs(math.cos(a)),-3+math.cos(a)*17.4),(.9,.9,.9),bs,.95) for a in np.arange(0,6.28,.52)]
    tour(ROB2[2:7]+[(98,20.4,18,-.8),(86,21.6,19.2,-.8)],to,.045,8,K=90,N=150,wf=wrobe);manche(tmm,69,9.4,8.8,.05);tour([(164,9.4,10.4,-2.0),(157,11.4,12.4,-2.4)],br,0,K=8,N=70,wf=wcou,ep=0);ceinture(le,103,2.8,1.08,0);[blob((math.sin(a)*20.6,101,-.6+math.cos(a)*19),(2.5,3.4,1.5),pl,.4,bone='Hips') for a in(-.9,-.45,.45,.9)];blob((0,103,20),(3.0,2.6,.9),br,.5,bone='Hips');sarouel(pa,None,6,.06);blob((0,136,18.8),(4.2,4.2,1.0),br,.95);blob((0,136,19.8),(2.6,2.6,.6),gl,.95);blob((0,126,-24),(8,14,6.4),br,.9);blob((0,141,-24),(3,2,3),bs,.9)
if cid=='Circus' and len(sys.argv)<3:
    ro=dessin(0xa8141e,lambda d:[d.rectangle((1024-130,0,1024+130,1500),fill='#f0ece0')]+[galonv(d,1024+s*170,0,1400,0xd0a23c,0xa8141e,34,40) for s in(1,-1)]+[d.ellipse((1024-16,y,1024+16,y+32),fill='#d0a23c') for y in range(260,1300,170)]+[galon(d,1930,0xd0a23c,0xa8141e,50,54)],.18,70);rm=dessin(0xa8141e,lambda d:[galon(d,1850,0xd0a23c,0x14100e,110,90)],.18,70);bk=solid(0x16141a,.25,120);rb=solid(0xa8141e,.25,60);wh=tissu(0xf2eee4,.10,n=50);gd=metal(0xd8a83a);bw=solid(0x1a1418,.2);qu=tissu(0xa8141e,.2,bas=((.93,.98,0xd0a23c),),n=70)
    poil(chev,0x1c1410,1.2);poil(lambda c:barbe(c,1.1,0),0x1c1410,1.1);i_=inc(-.06,.07);tour([(193.0,.1,.1,-1.2),(193.0,5.4,6.6,-1.2),(192.4,9.0,10.9,-1.2),(190,8.6,10.5,-1.2),(182,7.7,9.8,-1.2),(174.4,7.8,10.1,-1.1),(173,8.6,10.9,-1.1),(172.2,12.0,14.2,-1.1),(172.6,14.0,16.0,-1.1)],bk,0,K=90,N=120,ep=.6,tr=i_,dep=lambda q,a:.03*np.sin(a*2+1.57)*q**5);tour([(179.6,8.05,10.15,-1.2),(177,8.1,10.25,-1.2),(174.4,8.2,10.55,-1.1)],rb,0,K=10,N=90,ep=0,tr=i_)
    [blob((s*2.9,154.4,9.8),(2.8,1.7,1.3),bw,.6,rz=s*.25) for s in(1,-1)];blob((0,154.4,10.6),(1,1.2,1),gd,.8);COL(wh,2.0,1.0);tour(ROB2[1:7]+[(99,20,17.6,-.8)],ro,0,8,K=80,N=150,wf=wrobe);tour([(152.6,14.4,11.6,-4),(150,17.8,13.2,-3.8),(146,19.9,15.4,-2.6),(134,20.6,18,-1.4),(112,20,17.8,-.8),(100,20.6,18.2,-.8)],rb,0,t0=.66,K=60,N=110,wf=wrobe,ep=.8);tour([(101,20.4,18.2,-.8),(80,22.6,21.0,-2.6),(56,24.6,23.4,-5)],qu,.05,6,t0=1.35,K=50,N=100,wf=wrobe,ep=.8);manche(rm,68,8.4,8.0,.03);ceinture(bk,102,1.8,1.05,0);blob((0,102,18.9),(2.6,2,.8),gd,.5,bone='Hips');sarouel(wh,PAR,4,.03);guetre(bk,((48,9.2,9.8,-2.2),(42,9.8,10.8,-2.8),(33,9.4,10.4,-3.6),(24,8.0,9.2,-4.0),(16,7.6,9.2,-4)));epaul(gd,1)
if cid=='Magma' and len(sys.argv)<3:
    def lave(d,n=26):
        R_=np.random.RandomState(5)
        for _ in range(n):
            x,y=R_.rand(2)*2048;a=R_.rand()*6.3;P=[(x,y)]
            for _ in range(9):a+=R_.randn()*.6;x+=math.cos(a)*70;y+=math.sin(a)*70;P.append((x,y))
            d.line(P,fill='#7a1c06',width=26);d.line(P,fill='#f06a12',width=11);d.line(P,fill='#ffd060',width=4)
    ar=dessin(0x241a1a,lave,.5,160);am=dessin(0x241a1a,lambda d:lave(d,14),.5,160);gm=metal(0x4a3c3c);bz=metal(0x9a4a1c);lv=lamp(0xf0560e);l2=lamp(0xf8a020);ca=dessin(0x3a1010,lambda d:[d.line((x,0,x+30,2048),fill='#2a0a0a',width=22) for x in range(0,2048,140)]+[d.rectangle((0,1960,2048,2048),fill='#d8480c')],.4,120);pa=dessin(0x1e1616,lambda d:lave(d,10),.45,150);co=solid(0xc8b8a0,.4,60)
    poil(chev,0x120c0a,1.2);poil(barbe,0x2a0e06,1.1,(4,1));tour([(183,.1,.1,-1.4),(182.6,3.8,4.8,-1.4),(180,7.6,9.8,-1.3),(176,8.9,11.4,-1.1),(171.4,9.3,11.9,-1.0),(168.6,9.4,12.0,-1.0),(168,9.9,12.6,-1),(167.4,9.4,12,-1)],gm,0,K=70,N=110,ep=.7,dep=lambda q,a:.03*np.exp(-(np.sin(a/2)*6)**2))
    for s in(1,-1):
        q=np.linspace(0,1,16)[:,None];b=np.linspace(-1,1,13)[None];y=168-12*q;w_=.6*(1-.4*q**2);a=.98+b*w_*.6;P_=np.stack([s*np.sin(a)*(9.3-1.2*q),y+0*b,np.cos(a)*(11.6-.8*q)-1.0],2);ax=np.zeros_like(P_);ax[...,1]=P_[...,1];surf(P_,np.stack([np.broadcast_to(b*.5+.5,P_.shape[:2]),np.broadcast_to(q,P_.shape[:2])],2),gm,wtete,.7,ax)
        K=40;t=np.linspace(0,1,K);C_=np.stack([s*(8.4+12*np.sin(t*1.5)),176+16*t**1.5,-2+3*np.sin(t*2)],1);rr=(2.9*(1-t)**.8+.12)*(1+.06*np.sin(t*60));d=np.gradient(C_,axis=0);d/=np.linalg.norm(d,axis=1,keepdims=True);u=np.cross(d,[0,0,1.]);u/=np.linalg.norm(u,axis=1,keepdims=True);v=np.cross(d,u);b=np.linspace(0,math.tau,19)[None,:,None];G=C_[:,None]+rr[:,None,None]*(np.cos(b)*u[:,None]+np.sin(b)*v[:,None]);surf(G,np.stack([np.broadcast_to(t[:,None],G.shape[:2]),np.broadcast_to(b[...,0]/6.3,G.shape[:2])],2),co,wtete,0,C_[:,None]*np.ones((1,19,1)))
        blob((s*19.8,151.2,-4.4),(7.4,4.0,8.2),gm,.8,rz=-s*.42,bone=LA if s>0 else RA);[blob((s*(18+q*3.4),156.4-q*1.6,-4.4),(1.3,3.8-q*.5,1.3),co,1,rz=-s*(.25+q*.2),bone=LA if s>0 else RA) for q in range(3)];blob((s*20.4,150.4,3.4),(3.0,.7,.6),lv,.6,rz=-s*.42,bone=LA if s>0 else RA)
    tour([(155,8.6,9.4,-3.4)]+ROB2[1:7]+[(98,20.4,18,-.8)],ar,0,K=80,N=140,wf=wrobe);blob((0,138,17.4),(4.6,4.6,1.4),bz,.7,rz=.785);blob((0,138,18.8),(2.6,2.6,.8),l2,.9);ceinture(bz,103,3.4,1.06,0);blob((0,103,20),(3.4,3.4,1),gm,.6,bone='Hips');blob((0,103,21),(1.7,1.7,.6),lv,.9,bone='Hips');lames(gm,100,74,20.8,18.8,14,.46);sarouel(pa,PAR,4,.03);manche(am,68,8.6,8.2,.03);guetre(gm,((50,9.4,10,-1.8),(46,9.9,10.9,-2.4),(37,9.6,10.7,-3.4),(26,8.2,9.4,-4.0),(19,7.8,9.2,-3.8)));tour([(153.8,12.8,12.6,-3.6),(151,18.4,14.2,-3.8),(146,22.4,17.0,-4),(130,24.4,21,-5),(96,27,25,-7),(56,31,29,-9),(38,32,31,-10)],ca,.10,8,t0=.95,K=90,N=120,wf=wrobe,ep=.9,s=.7);[blob((s*13.5,151.2,8.2),(2.4,2.4,1.2),bz,.9) for s in(1,-1)]
if cid=='Celeste' and len(sys.argv)<3:
    G_=0xd8ac44;wh=dessin(0xf4f1ea,lambda d:[galonv(d,1024+s*120,0,1960,G_,0x2f6ab8,30,36) for s in(1,-1)]+[galon(d,1900,G_,0xf4f1ea,76,70),galon(d,1800,0x2f6ab8,0xf0dca0,30,34)]+[d.polygon([(1024,500+k*300),(1064,560+k*300),(1024,620+k*300),(984,560+k*300)],fill='#d8ac44') for k in range(4)],.10,50);wm=dessin(0xf4f1ea,lambda d:[galon(d,1860,G_,0xf4f1ea,110,90)],.1,50);bl=tissu(0x2f6ab8,.2,bas=((.94,1,G_),),n=70);gd=metal(0xe0b040);pl=solid(0xfaf8f4,.12,150);p2=solid(0xdfe4ee,.14,150);hl=lamp(0xf8d878);bs=solid(0x2f6ab8,.2,60)
    poil(chev,0x6a4a26,1.2);poil(barbe,0x6a4a26,.9,(4,1));ligne(gd,[(math.sin(a)*8.3,172.4+.6*math.cos(a),-1+math.cos(a)*10.8) for a in CR_(60)],.6,H);[blob((s*math.sin(a)*8.6,174.0,-1+math.cos(a)*11.0),(.6,2.3,1.1),gd,1,rz=-s*.5,bone=H) for s in(1,-1) for a in(.25,.55,.85,1.15,1.45,1.75)];blob((0,174.4,10.2),(1.3,1.9,.8),bs,.9,bone=H);ligne(hl,[(math.sin(a)*11.4,187.4,-4+math.cos(a)*12.4) for a in CR_(60)],.8,H)
    ha=solid(0x6a4a26,.55,200);tour([(178.4,.1,.1,-1.4),(178.2,3.0,4.0,-1.4),(176.8,5.6,7.4,-1.3),(174.4,7.0,9.2,-1.2),(172.2,7.4,9.6,-1.1)],ha,0,K=40,N=90,ep=0,dep=lambda q,a:.03*np.sin(a*17+q*9)*q+.02*np.sin(a*31-q*14));COL(wh,1.4,1.0);tour(ROB2,wh,.08,9,K=110,N=150,wf=wrobe);manche(wm,62,8.8,11.2,.06);ceinture(gd,104,3.0,1.03,0);blob((0,104,18.4),(3,3,1),bs,.9,bone='Hips');tour([(153.4,12.6,12.4,-3.6),(151,18.2,14.2,-3.7),(146.5,21.2,16.4,-3.4),(138,21.8,18.4,-3.0),(130,22.2,19.4,-3)],bl,.03,7,t0=.5,K=40,N=110,wf=wrobe,ep=.8);[blob((s*8.6,150.4,10.4),(2,2,1),gd,.9) for s in(1,-1)]
    for s in(1,-1):# ailes de plumes, repliees dans le dos
        for rw,(L0,n,w,m) in enumerate(((44,9,3.4,pl),(30,8,3.6,p2),(18,7,3.8,pl))):
            for k in range(n):
                t=k/(n-1);bx,by=s*(5+17*t**.8),147+10*math.sin(t*2.0)-3*t;ln=L0*(.62+.38*math.sin(.5+t*2.2));an=s*(.10+.62*t);cx,cy=bx+math.sin(an)*ln*.5,by-math.cos(an)*ln*.5;blob((cx,cy,-22.5-rw*1.3-.25*(k%2)),(w*.5,ln*.5,.55),m,.95,rz=an,n=10)
        ligne(gd,[(s*(4+18*t**.8),148+10*math.sin(t*2.0)-3*t,-23) for t in np.linspace(0,1,12)],1.3)
if cid=='Raptor' and len(sys.argv)<3:
    def ec(d):
        for j in range(26):
            for i in range(27):x=i*80+(j%2)*40;y=j*80;d.ellipse((x-46,y-30,x+46,y+66),fill='#%02x%02x%02x'%((96,112,50) if (i+j)%5 else (128,104,44)),outline='#3a4420',width=6)
    es=dessin(0x5c6a34,ec,.4,120);le=dessin(0x6a4526,lambda d:[d.line((1024,0,1024,2048),fill='#3c2612',width=12)]+[(d.rectangle((1024+s*270-110,y,1024+s*270+110,y+62),fill='#7a5230',outline='#3c2612',width=7),d.rectangle((1024+s*270-100,y+62,1024+s*270+100,y+230),outline='#3c2612',width=7)) for s in(1,-1) for y in(380,1200)],.45,130);lm=tissu(0x6a4526,.45,bas=((.9,.92,0x3c2612),),n=130);pa=tissu(0x7a7046,.36,n=120);fe=solid(0x6a5234,.45,120);bn_=solid(0x4a2e18,.4,60);cl=solid(0xe8dcc0,.2,40);fo=tissu(0xc87a2c,.3,n=90);gd=metal(0xa88a4a)
    poil(chev,0x3a2616,1.1);poil(barbe,0x3a2616,1.0,(4,1));i_=inc(-.06,.05);tour([(182.6,.1,.1,-1.4),(182,1.8,4.6,-1.4),(183,4.2,7.0,-1.4),(181.8,6.2,8.6,-1.4),(178,7.3,9.6,-1.3),(173.6,7.8,10.1,-1.2),(172.2,9.2,11.4,-1.2),(171.4,13.6,15.4,-1.2),(172.6,17.2,18.4,-1.2)],fe,0,K=90,N=130,ep=.7,tr=i_,dep=lambda q,a:.07*np.sin(a*2+1.57)*q**4);tour([(177,7.8,10.05,-1.3),(174,8.2,10.55,-1.2)],es,0,K=10,N=90,ep=0,tr=i_);[blob((math.sin(a)*8.6,176.6,-1.2+math.cos(a)*10.8),(.55,1.7,.55),cl,1,bone=H,rz=.2) for a in(-.7,-.35,0,.35,.7)]
    echarpe(fo,.05);tour(ROB2[1:7]+[(98,20.4,18,-.8),(88,21.8,19.4,-.8)],le,.03,7,K=80,N=150,wf=wrobe);manche(lm,68,8.6,8.0,.05)
    for s,b_ in((1,LA),(-1,RA)):blob((s*19.6,151.2,-4.4),(7.0,3.6,8.0),es,.9,rz=-s*.42,bone=b_);[blob((s*(16+q*3.6),155.6-q*1.7,-4.4),(.9,2.4,.9),cl,1,rz=-s*.4,bone=b_) for q in range(3)]
    ceinture(bn_,103,2.8,1.07,0);blob((0,103,20),(3,2.4,.9),gd,.5,bone='Hips');besace(bn_,le,gd);sarouel(pa,PAR,4,.04);guetre(es,((46,9.8,10.8,-2.4),(40,10.0,11.0,-3),(30,9.4,10.4,-3.8),(22,8.0,9.4,-4)))
    surrobe(bn_,[(-7,151),(-5,144),(0,139),(5,144),(7,151)],1,.4,1.07);[blob((x,138.4+abs(x)*.9,18.8),(.8,2.8,.8),cl,1,rz=x*.08) for x in(-3,0,3)]
if cid=='Djinn' and len(sys.argv)<3:
    G_=0xe0b040;pu=tissu(0x5a2c98,.26,n=80);gi=dessin(0x4a2288,lambda d:[galonv(d,1024+s*300,0,1700,G_,0x14a878,56,60) for s in(1,-1)]+[[d.ellipse((1024+s*430-44,y,1024+s*430+44,y+88),outline='#e0b040',width=9) for y in range(140,1500,150)] for s in(1,-1)]+[galon(d,1860,G_,0x14a878,80,70)],.24,80);sk=solid(0x6a78c0,.10,30);sa=dessin(0x128a68,lambda d:[[d.polygon([(x,y),(x+26,y+38),(x,y+76),(x-26,y+38)],fill='#e0b040') for x in range(60+(y//160%2)*90,2048,180)] for y in range(80,1950,160)],.26,90);gd=metal(0xe0b040);gm=lamp(0x20e0a0);ce=tissu(0xc83078,.28,n=70)
    poil(barbe,0x14101c,1.2,(4,1));i_=inc(-.14,.0);tour([(189.6,.1,.1,-2.2),(188.4,3.4,4.2,-2.4),(185.6,8.2,9.6,-2.4),(181.4,11.2,13.2,-2.2),(177,11.8,13.8,-1.8),(173.4,10.6,12.6,-1.4),(171,8.4,10.6,-1.2),(171.2,7.2,9.2,-1.2)],pu,0,K=120,N=150,ep=0,tr=i_,dep=TURB(28,2.6,.4,.05));blob((0,180.6,11.6),(2.6,3.2,.9),gd,.9,bone=H);blob((0,180.6,12.5),(1.6,2.1,.8),gm,.9,bone=H);[blob((s*.8,187.6,8.4-abs(s)*.4),(.8,6.0,1.6),(ce,pu)[k],1,bone=H,rx=-.25,rz=-s*.18) for k,s in enumerate((1,-1))];[ligne(gd,[(s*8.8+1.3*math.sin(a),161.4+1.3*math.cos(a),-.6) for a in CR_(24)],.22,H) for s in(1,-1)]
    tour([(154.8,7.8,8.6,-3.4)]+[(y,a*.965,b*.955,c) for y,a,b,c in ROB2[1:7]]+[(98,18.8,16.4,-.8)],sk,0,K=70,N=130,wf=wrobe,ep=0,dep=lambda q,a:.028*np.exp(-((q-.32)/.12)**2)*np.abs(np.sin(a))**.6);tour([(152.4,14,11.6,-4),(150.2,17.9,13.2,-3.8),(146.6,20,15.2,-2.8),(134,20.6,18,-1.4),(116,20.2,17.8,-.8),(107,20.4,18,-.8)],gi,.02,7,t0=.55,K=70,N=120,wf=wrobe,ep=.8);manche(sk,68,7.4,6.6,0,ep=0)
    for s in(1,-1):
        for x,w,b_ in((26,1.8,0),(63,3.0,1)):q=np.linspace(-1,1,9)[:,None];a=np.linspace(0,math.tau,49)[None];r=(8.0 if x<40 else 7.4)+.4*np.sqrt(np.clip(1-q**2,0,1));P_=np.stack([s*(x+q*w)+0*a,146.2+np.sin(a)*r,-5.2+np.cos(a)*r],2);ax=np.stack([s*(x+q*w)+0*a,146.2+0*q*a,-5.2+0*q*a],2);surf(P_,np.stack([np.broadcast_to(a/6.3,P_.shape[:2]),np.broadcast_to(q*.5+.5,P_.shape[:2])],2),gd,wmanche,.4,ax)
    surrobe(gd,[(-9,152),(-7,143),(0,137.6),(7,143),(9,152)],1,.7,.97);blob((0,136.6,16.4),(2.4,2.8,1),gd,.9);blob((0,136.6,17.4),(1.4,1.7,.7),gm,.9);ceinture(ce,101,5.4,1.02,.05);blob((0,101,18.6),(3.4,3.0,1),gd,.8,bone='Hips');blob((0,101,19.6),(1.7,1.6,.6),gm,.9,bone='Hips');blob((5.6,84,19.6),(3,15,.9),ce,.6,bone='Hips',rz=-.05);sarouel(sa,[(98,11.6,15,-1),(84,14.0,16.6,-1),(66,14.6,16.0,-.6),(46,13.4,14.4,-2.0),(34,10.4,11.4,-3.2),(28,7.6,8.6,-4)],7,.08);[tour([(29,8.6,9.7,-4),(27,9.0,10.1,-4),(25,8.6,9.7,-4)],gd,0,K=8,N=60,wf=wjb(s),cx=s*9.8,ep=0) for s in(1,-1)]
if cid=='Chef' and len(sys.argv)<3:
    def dc(d):
        d.line((1160,0,1100,2048),fill='#cfc8ba',width=14);[d.ellipse((1024+x-20,y,1024+x+20,y+40),fill='#c8202a') for x in(-110,60) for y in range(170,1300,170)];d.rectangle((1330,420,1480,540),outline='#cfc8ba',width=8);d.line((1360,380,1360,500),fill='#c8202a',width=12);d.line((1400,370,1400,500),fill='#2f7a3a',width=12)
    ve=dessin(0xf8f4ec,dc,.09,40);vm=tissu(0xf8f4ec,.09,bas=((.90,.93,0xc8202a),(.95,.97,0xc8202a)),n=40);to=solid(0xfaf7f0,.08,40);ta=dessin(0xa81820,lambda d:[galon(d,1840,0xe8b040,0xa81820,70,70)]+[d.rectangle((1024-260,420,1024+260,900),fill='#8e1018',outline='#e8b040',width=8)]+[d.polygon([(960,520),(1100,560),(1130,700),(1060,840),(1010,700)],fill='#e03a1c'),d.line((960,520,920,470),fill='#3f8a34',width=22)],.2,90);ro=solid(0xb81c20,.25,50);pi=solid(0xc81c14,.25,30);ve_=solid(0x3f7a2c,.3);pa=tissu(0x3a3e46,.2,ray=((40,12,0xe8e4da),),n=60);wo=solid(0x8a5a30,.5,50);st=metal(0xc4cad0)
    poil(chev,0x1a1410,1.1);poil(lambda c:barbe(c,1.25,.35),0x1a1410,1.15,(4,1));i_=inc(-.05,.05);tour([(191,.1,.1,-1.4),(191.4,4.6,5.6,-1.4),(191.0,9.8,11.6,-1.4),(188.4,12.6,14.6,-1.4),(184.8,12.4,14.4,-1.4),(182,9.6,11.6,-1.3),(180.6,8.0,10.3,-1.2),(175,7.9,10.2,-1.2),(170.6,7.8,10.1,-1.1)],to,0,K=110,N=180,ep=.5,tr=i_,dep=lambda q,a:.045*np.sin(a*15)*np.clip(1-np.abs(q-.36)/.34,0,1))
    COL(ve,1.6,1.06);echarpe(ro,.05,-1.4);blob((2.4,146.6,14.6),(2,3.8,.9),ro,.7,rz=.4);blob((-2.2,146.6,14.4),(1.9,4,.9),ro,.7,rz=-.35);tour(ROB2[1:7]+[(98,20.4,18,-.8),(86,21.8,19.2,-.8)],ve,.02,7,K=80,N=150,wf=wrobe);manche(vm,68,8.8,8.2,.04);tour([(106,20.9,18.6,-.8),(98,21.4,19.0,-.8),(80,23,20.8,-.8),(56,25,22.8,-.8)],ta,.03,6,K=60,N=140,wf=wrobe,ep=.6);ceinture(ro,105,1.6,1.10,.02);sarouel(pa,PAR,4,.04)
    for k in range(13):a=-1.05+k*.175;x,y=math.sin(a)*13.5,149-13*math.cos(a);z=float(pose(np.array(x),np.array(y),1,1.06))+1.0;blob((x,y,z),(1.05,2.9,1.05),pi,1,rz=a*.7+.15*(-1)**k);blob((x*.96,y+3.0,z-.2),(.5,.8,.5),ve_,.9)
    blob((14,122,-21.5),(1.0,20,1.0),wo,.9,rz=.35);blob((21,142,-21.5),(4.2,6.4,1.8),st,.95,rz=.35);blob((-12,118,-21.5),(.9,16,.9),wo,.9,rz=-.35);blob((-17.6,134,-21.8),(2.2,4.6,1.2),wo,.95,rz=-.35)
if cid=='Rodeur' and len(sys.argv)<3:
    ma=dessin(0x4e4a3a,lambda d:[d.rectangle((x,y,x+w,y+h),fill=c,outline='#2a2820',width=8) for x,y,w,h,c in((300,500,240,220,'#6a5436'),(1500,900,260,200,'#3c4634'),(700,1500,300,240,'#5a3c28'),(1200,200,180,180,'#5c5844'))]+[d.line((0,1980,2048,1960),fill='#2a2820',width=30)],.5,150);mm=tissu(0x4e4a3a,.5,n=150);ru=solid(0x26261f,.35,60);gr=solid(0x5e6a3c,.4,80);le=lamp(0x90e850);cu=solid(0x5c3f24,.45,70);pa=tissu(0x3a3a34,.4,n=130);or_=solid(0xc8641c,.35,50);co=solid(0x9a8058,.5,110);me=metal(0x8a8478)
    poil(chev,0x2a2018,1.1);capuche(ma,(mm,.9,.03),12.8,10.8,9.0,-17.4,5.6,0,1.0,1.7)
    voile(lambda c:c[1]<166.8 and c[1]>150.4 and c[2]>-4,.9,ru,.0,1.0,165.4);blob((0,159.4,11.8),(3.6,3.2,2.8),ru,.8,bone=H);ligne(me,[(math.sin(a)*3.0,159.2+math.cos(a)*3.0,14.4) for a in CR_(30)],.5,H)
    for s in(1,-1):blob((s*6.6,157.8,9.4),(3.2,3.2,3.4),gr,.7,bone=H,rz=s*.3);ligne(me,[(s*8.0+2.6*math.sin(a),157.2+2.6*math.cos(a),12.4) for a in CR_(30)],.45,H);ligne(me,[(s*3.7+2.9*math.sin(a),167.2+2.6*math.cos(a),10.9-.04*(s*3.7+2.9*math.sin(a))**2) for a in CR_(40)],.7,H);blob((s*3.7,167.2,9.8),(2.7,2.4,1.0),le,.95,bone=H)
    tour([(156,11,11.4,-3.6),(152.4,17.2,13.4,-3.8),(147.4,20.8,16.2,-2.8),(136,22.2,19,-1.8),(122,23.4,20.6,-1.6)],ma,.06,8,K=50,N=130,wf=wcou,ep=1.0,tr=devant(5));tour(ROB2[2:7]+[(98,20.4,18,-.8),(70,23.4,21,-1),(52,25.4,23,-1)],ma,.07,8,K=90,N=150,wf=wrobe);manche(mm,68,8.8,8.6,.06);ceinture(cu,103,3.0,1.06,0);blob((0,103,19.9),(3,2.6,.9),me,.5,bone='Hips');sarouel(pa,None,6,.06)
    besace(cu,gr,me);blob((0,128,-24),(12.5,16,7),gr,.5);blob((0,147,-24),(15.5,4.4,4.4),or_,.9);[blob((s*7,130,-31.4),(1.1,14,.8),cu,.4) for s in(1,-1)];blob((0,121,-31.6),(7.4,5.4,2),cu,.4);ligne(co,[(13.5,140,-25),(16.6,132,-26),(13,122,-27),(16,114,-26),(13.4,108,-25)],1.1)
if cid=='Cheminot' and len(sys.argv)<3:
    G_=0xc89a34;ve=dessin(0x1c2a4c,lambda d:[d.line((1024,0,1024,2048),fill='#0e1730',width=12)]+[d.ellipse((1024+s*110-20,y,1024+s*110+20,y+40),fill='#d0a23c') for s in(1,-1) for y in range(140,1300,190)]+[d.rectangle((1024+s*300-110,1240,1024+s*300+110,1300),fill='#24345c',outline='#0e1730',width=7) for s in(1,-1)]+[d.rectangle((1024+s*200-60,30,1024+s*200+60,110),fill='#8a1420') for s in(1,-1)],.24,120);vm=dessin(0x1c2a4c,lambda d:[galon(d,1840,G_,0x1c2a4c,30,34),galon(d,1910,G_,0x1c2a4c,30,34)],.24,120);pa=tissu(0x18223e,.24,n=120);cs=solid(0x1c2a4c,.24,100);bk=solid(0x0e0e12,.2);gd=metal(0xd0a23c);ro=tissu(0xa8181e,.26,ray=((110,22,0xf0e6d0),),n=70);wh=tissu(0xe8e4da,.14,n=60);ln=lamp(0xf8b840);me=metal(0x6a5040);le=solid(0x4a2c18,.45,60)
    poil(chev,0x4a4440,1.1);poil(lambda c:barbe(c,1.2,.55),0x5a544e,1.1,(4,1));i_=inc(-.04,.03);tour([(180.8,.1,.1,-1.0),(180.9,4,5,-1.0),(180.6,8.6,10.2,-1.0),(179.2,10.4,12.2,-1.0),(177.2,9.6,11.6,-1.0),(175.4,8.1,10.5,-1.0),(171,7.9,10.2,-1.0)],cs,0,K=70,N=120,ep=0,tr=i_);tour([(175.4,8.35,10.7,-1.0),(173.2,8.3,10.65,-1.0),(171.0,8.2,10.55,-1.0)],bk,0,K=8,N=90,ep=0,tr=i_);tour([(175.7,8.5,10.85,-1),(174.9,8.5,10.85,-1)],gd,0,K=5,N=90,ep=0,tr=i_)
    q=np.linspace(0,1,12)[:,None];a_=np.linspace(-1.05,1.05,40)[None];P_=np.stack([np.sin(a_)*(8.0+4.6*q*np.cos(a_)**.8),171.4-2.6*q+0*a_,-1+np.cos(a_)*(10.3+6.2*q)],2);ax=np.stack([0*q*a_,160+0*q*a_,0*q*a_],2);surf(i_(P_),np.stack([np.broadcast_to(a_/2.1+.5,P_.shape[:2]),np.broadcast_to(q,P_.shape[:2])],2),bk,wtete,.4,i_(ax));blob((0,178,10.6),(2.0,2.2,.7),gd,.9,bone=H)
    COL(wh,.8,1.0);echarpe(ro,.05);blob((3.4,143,16.4),(2.6,7,.9),ro,.6,rz=.1);tour(ROB2[1:7]+[(98,20.4,18,-.8),(84,22,19.6,-.8)],ve,.03,7,K=80,N=150,wf=wrobe);manche(vm,69,8.5,7.9,.035);ceinture(le,104,2.0,1.05,0);blob((0,104,19.4),(2.6,2,.9),gd,.5,bone='Hips');besace(le,le,gd);sarouel(pa,PAR,4,.03);epaul(cs,0,4.8,4.0)
    blob((21.8,84,4),(3.0,4.4,3.0),me,.6,bone='Hips');blob((21.8,84,4),(2.6,3.2,3.3),ln,.8,bone='Hips');blob((21.8,89.6,4),(2.2,1.4,2.2),me,.8,bone='Hips');ligne(me,[(21.8+2.2*math.sin(a),92.4+2.4*math.cos(a),4) for a in CR_(20,-2.2,2.2)],.3,'Hips')
if cid=='Nomade' and 0:
    ro=solid(0xf2708e,.5,16);wh=solid(0xfdf4ee,.5,16);cr_=solid(0xffa8c4,.08);gd=solid(0xf0b840,.22);vi_=solid(0x2a1830,.08);le_=solid(0x7a4a34,.5);tu=solid(0x2aa8a0,.3)
    blob((0,176,-4),(16,12,18),wh,.95,bone=H);blob((0,174,-3),(17.2,3.6,19),ro,.6,bone=H,rz=.12);blob((0,181,-3),(16,3.4,17.6),ro,.6,bone=H,rz=-.16);blob((0,187,-4),(11.5,3.6,12.6),wh,.95,bone=H);blob((0,163.5,9),(11.4,8,10),wh,.95,bone=H);blob((0,159,9.5),(12,2.4,10.6),ro,.7,bone=H)
    blob((0,171.6,16.6),(10.6,3.9,4.2),vi_,.45,bone=H);blob((0,182,15),(2.6,3.4,2),cr_,.95,bone=H);blob((0,178.6,15.4),(1.8,1.4,1.4),gd,.95,bone=H)
    blob((0,150,-15),(15,6,9),wh,.95);blob((5,134,-24),(5,16,3.4),ro,.9,rz=.1);blob((-4.5,130,-24.6),(4.6,18,3.2),wh,.9,rz=-.08)
    blob((0,122,-24),(12.8,11,7),le_,.5);blob((0,113,-25),(14,4.6,5),ro,.95)
    for i_,(x_,h_) in enumerate(((-7,9),(0,13),(6.5,8))):blob((x_,136+h_*.4,-27),(2.6,h_,2.6),cr_,.95,rz=x_*-.03)
    for s,bn in((1,LA),(-1,RA)):blob((s*20.6,149,-3),(9.4,4.6,10),wh,.9,bone=bn);blob((s*20.8,152.8,-3),(7.0,1.8,7.6),ro,.7,bone=bn);blob((s*21,154.6,-3),(2.4,1.8,2.4),tu,.95,bone=bn)
if cid=='Marin' and 0:
    yl=solid(0xe0a81c,.25);yd=solid(0xa87a10,.4);og=solid(0xe05a18,.5,14);rf=solid(0xd8dce0,.2);ro_=solid(0xb89a68,.7,18);bk=solid(0x181c20,.4);st=solid(0x8c949a,.25);gl_=lamp(0xfff0b8)
    blob((0,176,-3),(14.6,8,16.6),yl,.9,bone=H);blob((0,171,-6),(20,2.0,24),yl,.92,bone=H,rx=-.12);blob((0,174.5,-3),(15.4,1.8,17.2),yd,.8,bone=H);blob((0,177,14.6),(3.6,3.6,3),gl_,.95,bone=H);blob((0,177,13),(4.6,4.6,2.6),bk,.9,bone=H)
    blob((0,150,-10),(16,6,12),og,.7);blob((0,132,-23),(13,18,7),og,.55);[blob((0,122+k*9,-30.2),(12.6,1.6,1.6),rf,.7) for k in range(3)]
    for k in range(5):blob((-15,124+k*2.4,-26),(6.6-abs(k-2)*.6,1.5,6.6-abs(k-2)*.6),ro_,.95)
    blob((13,138,-28),(1.6,26,1.6),st,.9,rz=.18);blob((8.6,163,-28),(5.6,2.0,1.8),st,.8,rz=.18)
    for s,bn in((1,LA),(-1,RA)):blob((s*20.6,150,-3),(9.2,4.4,9.8),yl,.85,bone=bn);blob((s*20.8,153.8,-3),(7.6,1.4,2.0),rf,.7,bone=bn)
if cid=='Chef' and 0:
    wh=solid(0xfdfaf2,.12);rd=solid(0xd0241c,.25);gd=solid(0xe8b040,.3);st=solid(0xb8bec6,.25);wd_=solid(0x8a5a30,.4);gn=solid(0x3f8a34,.3);dk_=solid(0x9a1410,.3)
    blob((0,174,-3),(15.2,6,17),wh,.6,bone=H);blob((0,177.5,-3),(15.8,2.2,17.6),rd,.6,bone=H)
    for i_ in range(8):a_=i_/8*math.tau;blob((math.cos(a_)*10.5,188,-3+math.sin(a_)*11),(9.5,8,9.5),wh,.95,bone=H)
    blob((0,192,-3),(12,7,12.5),wh,.95,bone=H);blob((0,167,13),(5,2.2,3.2),rd,.7,bone=H)
    blob((0,128,-24),(12.5,17,8),rd,.75);blob((0,146,-24),(13.0,2.2,8.6),gd,.75);blob((0,110,-24),(13.0,2.2,8.6),gd,.75);blob((0,129,-32),(7,8,1.6),wh,.9);blob((0,129,-33.4),(2.2,5.2,1.2),dk_,.95,rz=.5);blob((2.6,134.5,-33.4),(1.6,1.6,1.2),gn,.95)
    for s in(1,-1):cyl_=0;blob((s*13,140,-27),(1.5,22,1.5),wd_,.9,rz=s*-.35);blob((s*20.5,160,-27),(4.6,7,1.6),st if s>0 else wd_,.9,rz=s*-.35)
    for s,bn in((1,LA),(-1,RA)):blob((s*20.5,149,-3),(8.8,4.2,9.4),wh,.8,bone=bn);blob((s*20.8,152.6,-3),(6.0,1.8,6.4),rd,.85,bone=bn);blob((s*20.8,154.2,-3),(2.4,1.4,2.4),gd,.95,bone=bn)
if cid=='Rodeur' and 0:
    ru=solid(0x24251f,.4,16);ld=solid(0x5c3f24,.45,14);st=solid(0x7c807c,.45,14);rs_=solid(0x9a5a2c,.6,12);ye=solid(0xe0a820,.35);le=lamp(0x9aff50);gr_=solid(0x5e6a3c,.4)
    blob((0,174,-4),(15,10.5,17),gr_,.95,bone=H);blob((0,166,13.5),(8.8,6.6,6.4),ru,.8,bone=H)
    for s in(1,-1):blob((s*5.6,171,17),(4.0,3.6,3.2),le,.95,bone=H);blob((s*5.6,171,15.6),(4.8,4.4,3),st,.95,bone=H);blob((s*8.4,162.5,17),(3.6,3.6,4.2),st,.7,bone=H,rx=.3)
    for i_ in range(4):blob((0,184.6,-14+i_*7),(2.0,2.6,2.2),st,.7,bone=H)
    blob((0,127,-23),(13.5,18,7.5),ld,.45);blob((0,148,-25),(17,5.4,5.4),gr_,.95);blob((8,124,-32),(5,8,3.6),ye,.5);blob((-7,126,-32),(4.4,10,4.0),st,.95);blob((-7,137,-32),(2.4,2.6,2.4),rs_,.8)
    for s,bn in((1,LA),(-1,RA)):
        blob((s*21,149,-3),(9.8,4.6,10.4),ru,.95,bone=bn);blob((s*22,152,-3),(7.4,2.0,8),rs_,.6,bone=bn)
        for q_ in(-5,1,7):blob((s*(24 if s>0 else 22),155.6,-4+q_),(1.2,4.4,1.2),st,.95,bone=bn,rz=-s*.4) if s>0 else None
if cid=='Astro' and 0:
    w_=solid(0xf2f3f5,.1);orr=solid(0xe8762a,.15);gd=solid(0xf2b63c,.15);gy=solid(0x6c7682,.2);cy=lamp(0x40d8ff)
    blob((0,169,-1),(17.5,16,18.5),w_,.95,bone=H);blob((0,170,7),(13.4,10,13.4),gd,.9,bone=H);
    for s in(1,-1):blob((s*17,170,-2),(2.4,4,4),orr,.7,bone=H);blob((s*8,184,4),(1.8,1.6,3),cy,.6,bone=H)
    blob((0,126,-24),(16,22,9.5),w_,.35);blob((0,150,-24),(12,3.4,8),gy,.5);blob((0,147.5,-31),(3.4,3,3.4),cy,.8)
    for s,bn in((1,LA),(-1,RA)):blob((s*11,126,-31),(4.2,19,4.2),orr,.6);blob((s*21,148.5,-3),(9.4,5.4,10.5),w_,.85,bone=bn);blob((s*29,148.5,-3),(2.2,5.9,9.6),orr,.8,bone=bn)
os.makedirs(D+cid,exist_ok=True)
R.update(V=np.concatenate(V),NRM=np.concatenate(NR),UV=np.concatenate(UV),tri_cp=np.concatenate(cp),UVI=np.concatenate(uvi),NI=np.concatenate(ni),tri_m=np.concatenate(tm),W=np.concatenate(W),I=np.concatenate(I).astype(R['I'].dtype))
pickle.dump(R,open(D+cid+'/rig.pkl','wb'));np.save(D+cid+'/tex.npy',np.concatenate([T,np.stack(TX)]));np.savez(D+cid+'/glow.npz',g=glow,l=np.array(GLOWS,int),met=np.array(MET,int));print(cid,len(TX))
