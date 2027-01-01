import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
N=1024;rng=np.random.default_rng(7);g=lambda a,s:gf(a,s,mode='wrap')
def nz(s):
    a=g(rng.standard_normal((N,N)),s);return (a-a.mean())/a.std()
def fbm(s0,n=5,p=.55):return sum(nz(s0/2**i)*p**i for i in range(n))
def nrm(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k;n=np.stack([-dx,dy,np.ones_like(h)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True);return Image.fromarray(((n*.5+.5)*255).astype('uint8'))
sv=lambda a,f,q=86:(a if isinstance(a,Image.Image) else Image.fromarray((np.clip(a,0,1)*255).astype('uint8'))).save('out/'+f,quality=q)
Y,X=np.mgrid[0:N,0:N]/N
# sable : rides de vent + pas + coquillages
w=fbm(120,3);rip=np.sin(2*np.pi*(Y*26+.33*g(w,8)+X*2));rip=np.sign(rip)*np.abs(rip)**.8*np.clip(.55+.45*nz(90),0,1)
pas=np.zeros((N,N))
for _ in range(95):
    cx,cy,a=rng.random()*N,rng.random()*N,rng.normal(0,.5);dx=(X*N-cx+N/2)%N-N/2;dy=(Y*N-cy+N/2)%N-N/2;u=dx*np.cos(a)+dy*np.sin(a);v=-dx*np.sin(a)+dy*np.cos(a);r=np.sqrt((u/11)**2+(v/23)**2);pas+=-np.exp(-r**4)*1.0+.45*np.exp(-((r-1.25)/.22)**2)
h=rip*.55+fbm(40,5)*.35+pas*1.5+nz(.8)*.16
t=np.clip(.5+.13*fbm(60,6)+.05*rip+.09*pas+.05*nz(.7),0,1)[...,None]
c=np.array([.66,.52,.36])*(1-t)+np.array([.93,.81,.62])*t
peb=nz(2.2)>3.1;c[peb]*=.6
sv(c,'sable.webp',80);nrm(h,2.0).save('out/sable_n.webp',quality=82)
# pierre de taille calcaire, 8 assises
H=8;W=4;yy=Y*H;row=np.floor(yy).astype(int);xx=X*W+(row%2)*.5+.06*np.sin(row*9);col=np.floor(xx).astype(int)%W;fx,fy=xx%1,yy%1
e=np.minimum(np.minimum(fx,1-fx)*2.0,np.minimum(fy,1-fy))+.018*fbm(9,4);j=np.clip(e/.07,0,1);j=j*j*(3-2*j)
idv=rng.random((H,W))[row,col];pits=np.clip(nz(3)-1.5,0,2)
h=j*3.2+fbm(26,6)*.42*j-pits*.9*j+(idv-.5)*.8*j
t=np.clip(.42+.35*(idv-.5)+.14*fbm(70,7)-.16*pits,0,1)[...,None]
c=np.array([.52,.39,.26])*(1-t)+np.array([.90,.76,.55])*t;c*=(.38+.62*j)[...,None];st=np.clip(nz(50)*.5,0,1)[...,None];c=c*(1-.16*st)
sv(c,'pierre.webp',80);nrm(h,1.5).save('out/pierre_n.webp',quality=82)
# dallage de la terrasse
H=W=4;yy=Y*H;row=np.floor(yy).astype(int);xx=X*W+(row%2)*.5;col=np.floor(xx).astype(int)%W;fx,fy=xx%1,yy%1
e=np.minimum(np.minimum(fx,1-fx),np.minimum(fy,1-fy))+.010*fbm(9,4);j=np.clip(e/.035,0,1);idv=rng.random((H,W))[row,col];cr=np.exp(-(fbm(60,5)/.018)**2)
h=j*2.4+fbm(30,6)*.3-cr*.5;t=np.clip(.5+.4*(idv-.5)+.15*fbm(60,7),0,1)[...,None]
c=np.array([.55,.43,.31])*(1-t)+np.array([.86,.74,.56])*t;c*=(.42+.58*j)[...,None]*(1-.18*cr)[...,None]
sv(c,'dalle.webp',80);nrm(h,1.4).save('out/dalle_n.webp',quality=82)
# mer : somme d'ondes périodiques
h=np.zeros((N,N))
for _ in range(110):
    k=rng.integers(2,34);a=rng.normal(np.pi/2,.75);kx,ky=int(round(k*np.cos(a))),int(round(k*np.sin(a)));q=np.hypot(kx,ky)
    if q<1:continue
    h+=(1-np.abs(np.sin(np.pi*(X*kx+Y*ky)+rng.random()*6.28)))/q**1.05
h=(h-h.mean())/h.std()
n=nrm(h,7);n.resize((512,512),Image.LANCZOS).save('out/mer_n.webp',quality=88)
f=np.clip(.5+.22*fbm(36,6),0,1);a=np.clip(.5+.2*fbm(5,5),0,1);b=np.clip(.5+.2*fbm(110,4),0,1)
Image.fromarray((np.stack([f,a,b],-1)*255).astype('uint8')).resize((512,512),Image.LANCZOS).save('out/bruit.webp',quality=90)
