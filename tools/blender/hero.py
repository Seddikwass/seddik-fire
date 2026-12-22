# Commandant Seddik : tenue camouflage desert, sac a dos avec drapeau tunisien (a partir du maillage SWAT de l'utilisateur)
import pickle,numpy as np,colorsys
from PIL import Image,ImageFilter
D='/home/claude/chars/'
R=pickle.load(open(D+'Swat/rig.pkl','rb'));T=np.load(D+'Swat/tex.npy');rs=np.random.RandomState(4)
def noise(n,o=4):
    a=np.zeros((1024,1024));w=1;t=0
    for k in range(o):
        g=Image.fromarray((rs.rand(n*2**k,n*2**k)*255).astype(np.uint8)).resize((1024,1024),Image.BICUBIC);a+=w*np.asarray(g)/255.;t+=w;w*=.5
    return a/t
t=T[0].astype(np.float32);r,g,b=t[...,0],t[...,1],t[...,2];blue=np.clip((b-r-14)/22.,0,1);blue=np.asarray(Image.fromarray((blue*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)))/255.
lum=(r*.3+g*.55+b*.15)/118.
hx=lambda h:np.array([h>>16&255,h>>8&255,h&255],np.float32)
base=np.zeros((1024,1024,3),np.float32)+hx(0xc4a878);n1,n2,n3=noise(9),noise(12),noise(16)
q=lambda n,p:n>np.quantile(n,p)
base[q(n1,.56)]=hx(0x9c7c4e);base[q(n2,.68)]=hx(0x6f5c39);base[q(n3,.84)]=hx(0xe0cda2);base[q(n1*.5+n3*.5,.93)]=hx(0x46402c)
base=np.asarray(Image.fromarray(base.astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))).astype(np.float32)
cam=base*np.clip(lum,0,1.7)[...,None]*1.12;k=blue[...,None]
dark=t*np.array([1.55,1.42,1.12])+np.array([14,12,6])  # equipement brun-olive au lieu de noir
T[0]=np.clip(cam*k+dark*(1-k),0,255).astype(np.uint8)
# "SWAT" efface sur le gilet
T[0][240:355,770:815]=np.median(T[0][240:355,735:765].reshape(-1,3),0)
# textures supplementaires : toile et drapeau
cv=np.zeros((1024,1024,3),np.float32)+hx(0x7d6a42);cv*=(.72+.5*noise(60,3))[...,None];
for x in range(0,1024,128):cv[:,x:x+8]*=.55;cv[x:x+8]*=.7
import cairo;S=cairo.ImageSurface(cairo.FORMAT_ARGB32,1024,1024);c=cairo.Context(S);c.set_source_rgb(.88,.03,.08);c.paint();c.translate(512,512);c.scale(1,1.5);c.set_source_rgb(1,1,1);c.arc(0,0,250,0,7);c.fill();c.set_source_rgb(.88,.03,.08);c.arc(0,0,188,0,7);c.fill();c.set_source_rgb(1,1,1);c.arc(50,0,150,0,7);c.fill();c.set_source_rgb(.88,.03,.08)
import math
for i in range(5):a=math.pi+i*4*math.pi/5;(c.move_to if i==0 else c.line_to)(62+112*math.cos(a),112*math.sin(a))
c.close_path();c.fill();fl=np.ndarray((1024,1024,4),np.uint8,S.get_data())[...,[2,1,0]].astype(np.float32)*(.86+.24*noise(8,3))[...,None]
T=np.concatenate([T,np.clip(cv,0,255).astype(np.uint8)[None],np.clip(fl,0,255).astype(np.uint8)[None]])
V=[R['V']];UV=[np.asarray(R['UV'])];NR=[np.asarray(R['NRM'])];cp=[np.asarray(R['tri_cp'])];uvi=[np.asarray(R['UVI'])];ni=[np.asarray(R['NI'])];tm=[np.asarray(R['tri_m'])];W=[R['W']];I=[R['I']];nv,nu,nn=len(V[0]),len(UV[0]),len(NR[0])
sp=[i for i,b in enumerate(R['order']) if R['name'][b]=='Spine2'][0]
def blob(c,h,m,e=.28,n=20,uvf=None,rx=0):
    global nv,nu,nn
    P=[];Q=[];U=[];sg=lambda a,p:np.sign(a)*abs(a)**p
    for i in range(n+1):
        for j in range(2*n+1):
            v=-math.pi/2+math.pi*i/n;u=-math.pi+math.pi*j/n;p=np.array([sg(math.cos(v),e)*sg(math.cos(u),e),sg(math.sin(v),e),sg(math.cos(v),e)*sg(math.sin(u),e)]);q=np.array([sg(math.cos(v),2-e)*sg(math.cos(u),2-e),sg(math.sin(v),2-e),sg(math.cos(v),2-e)*sg(math.sin(u),2-e)])/np.array(h);q/=np.linalg.norm(q)+1e-9
            U.append([p[0]*.5+.5,p[2]*.5+.5] if uvf=='top' else [p[0]*.5+.5,p[1]*.5+.5]);cr,sr=math.cos(rx),math.sin(rx);Rx=np.array([[1,0,0],[0,cr,-sr],[0,sr,cr]]);P.append(Rx@(p*np.array(h))+np.array(c));Q.append(Rx@q)
    F=[]
    for i in range(n):
        for j in range(2*n):a=i*(2*n+1)+j;F+=[[a,a+2*n+1,a+1],[a+1,a+2*n+1,a+2*n+2]]
    F=np.array(F)[:,::-1] if False else np.array(F);V.append(np.array(P));NR.append(np.array(Q));UV.append(np.array(U));cp.append(F+nv);uvi.append(F+nu);ni.append(F+nn);tm.append(np.full(len(F),m));w=np.zeros((len(P),4));w[:,0]=1;W.append(w);I.append(np.full((len(P),4),sp));nv+=len(P);nu+=len(P);nn+=len(P)
blob((0,127,-21.5),(13.5,18,6.8),2);blob((0,111,-29.5),(9.5,8,3),2);blob((-15.5,120,-22),(3.6,9,5.5),2);blob((15.5,120,-22),(3.6,9,5.5),2)
blob((0,150.5,-22),(17.5,5.4,5.4),2,e=.6)            # couchage roule
blob((0,142,-28.5),(12.2,1.0,7.6),3,e=.16,uvf='top',rx=-.62)   # drapeau visible d'en haut
R.update(V=np.concatenate(V),NRM=np.concatenate(NR),UV=np.concatenate(UV),tri_cp=np.concatenate(cp),UVI=np.concatenate(uvi),NI=np.concatenate(ni),tri_m=np.concatenate(tm),W=np.concatenate(W),I=np.concatenate(I).astype(R['I'].dtype))
pickle.dump(R,open(D+'Seddik/rig.pkl','wb'));np.save(D+'Seddik/tex.npy',T);Image.fromarray(T[0]).resize((700,700)).save('/tmp/tx.jpg')
