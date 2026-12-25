# ballast (cailloux) + tapis mergoum tissé
import numpy as np,cv2
from scipy.spatial import cKDTree
R=np.random.default_rng(4);N=1024
def stones(n,seed):
  r=np.random.default_rng(seed);g=int(n**.5);P=(np.stack(np.meshgrid(np.arange(g),np.arange(g)),-1).reshape(-1,2)+r.uniform(.08,.92,(g*g,2)))/g*N;k=len(P)
  T=np.concatenate([P+[a*N,b*N] for a in(-1,0,1) for b in(-1,0,1)]);id=np.tile(np.arange(k),9);Y,X=np.mgrid[0:N,0:N];d,i=cKDTree(T).query(np.stack([X,Y],-1).reshape(-1,2),k=2,workers=-1)
  i0=id[i[:,0]];e=(d[:,1]-d[:,0]).reshape(N,N);v=(np.stack([X,Y],-1).reshape(-1,2)-T[i[:,0]]).reshape(N,N,2);sz=N/g
  tilt=r.normal(0,.55,(k,2));h=np.clip(e/(sz*.30),0,1)**.55*.8+(v*tilt[i0].reshape(N,N,2)).sum(-1)/sz*.55+r.uniform(0,.5,k)[i0].reshape(N,N)*np.clip(e/(sz*.12),0,1)
  # facettes
  f2=r.normal(0,1,(k,2))[i0].reshape(N,N,2);h-=.35*np.maximum((v*f2).sum(-1)/sz,0);return h,i0.reshape(N,N),e/sz
h,i,e=stones(30*30,1);hb,ib,eb=stones(62*62,2);k=i.max()+1
base=np.array([[128,130,134],[150,145,138],[112,108,106],[168,158,142],[136,118,104],[98,98,102]],float)
def colr(i,k,s):r=np.random.default_rng(s);c=base[r.integers(0,6,k)]*r.uniform(.78,1.15,(k,1));return c[i]
m=h<.42;H=np.where(m,hb*.35,h)
C=np.where(m[...,None],colr(ib,ib.max()+1,5)*.62,colr(i,k,3))
def nz(s,a):
  F=np.fft.rfft2(R.normal(0,1,(N,N)));fy=np.fft.fftfreq(N)[:,None];fx=np.fft.rfftfreq(N)[None];q=np.fft.irfft2(F*np.exp(-(fx**2+fy**2)*(s*2*np.pi)**2/2),(N,N));return q/q.std()*a
occ=np.clip((np.where(m,eb*2.2,e*4.5)),0,1);C*=(.38+.62*occ**.7)[...,None];C*=(1+nz(1.2,.07)+nz(5,.05)+nz(40,.06))[...,None]
C+=np.array([26,14,-4])*np.clip(nz(60,.5)+.35,0,1)[...,None] # poussière de sable
cv2.imwrite('assets/ballast_c.jpg',np.clip(C[...,::-1],0,255).astype('u1'),[1,82])
H=cv2.GaussianBlur(np.tile(H,(3,3)).astype('f4'),(0,0),1.1)[N:2*N,N:2*N]+nz(1.5,.012);gx=(np.roll(H,-1,1)-np.roll(H,1,1))*4.2;gy=(np.roll(H,-1,0)-np.roll(H,1,0))*4.2;n=np.stack([-gx,gy,np.ones_like(H)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)
cv2.imwrite('assets/ballast_n.jpg',np.clip((n*.5+.5)*255,0,255).astype('u1')[...,::-1],[1,84])
# --- mergoum : dessin sur grille de noeuds, puis tissage
W,Hh=96,144;K=np.zeros((Hh,W),int);X,Y=np.meshgrid(np.arange(W),np.arange(Hh));cx=np.abs(X-47.5);cy=np.abs(Y-71.5)
bd=np.minimum(47.5-cx,71.5-cy)
K[bd<14]=1;K[bd<3]=2
zz=lambda a,p:np.abs((a%p)-p/2)
al=np.where(47.5-cx<71.5-cy,Y,X)
K[(bd>=4)&(bd<12)&(np.abs(bd-8)+zz(al,8)<4.2)]=3;K[(bd>=4)&(bd<12)&(np.abs(bd-8)+zz(al,8)<1.8)]=0;K[(bd>=12)&(bd<14)]=2;K[(bd>=13)&(bd<14)&(al%2==0)]=4
inn=bd>=14
for y0 in(-36,0,36):
  d=cx*1.05+np.abs(Y-71.5-y0);K[inn&(d<19)]=2;K[inn&(d<17)]=5;K[inn&(d<13)]=4;K[inn&(d<10)]=1;K[inn&(d<6)]=2;K[inn&(d<3)]=0
for x0 in(-24,24):
  for y0 in(-18,18,-50,50):
    d=np.abs(X-47.5-x0)+np.abs(Y-71.5-y0);K[inn&(d<7)]=4;K[inn&(d<4.5)]=5;K[inn&(d<2)]=2
PAL=np.array([[158,26,30],[28,34,58],[232,214,178],[196,60,34],[214,150,48],[30,92,96]],float)
S=8;c=PAL[K].repeat(S,0).repeat(S,1);h2,w2=c.shape[:2];yy,xx=np.mgrid[0:h2,0:w2]
c*=np.random.default_rng(1).normal(1,.07,(Hh,W)).repeat(S,0).repeat(S,1)[...,None]*np.random.default_rng(2).normal(1,.05,(Hh,1)).repeat(S,0)[...,None]
we=.72+.28*np.abs(np.sin(np.pi*(yy/4+.5*((xx//4)%2))))*(.75+.25*np.abs(np.sin(np.pi*xx/4)));c*=we[...,None];c*=(1+cv2.GaussianBlur(R.normal(0,1,(h2,w2)).astype('f4'),(0,0),1)*.12)[...,None]
cv2.imwrite('assets/kilim.jpg',cv2.resize(np.clip(c[...,::-1],0,255).astype('u1'),(512,768),interpolation=cv2.INTER_AREA),[1,85])
