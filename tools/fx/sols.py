# v3.99 — sols interieurs (carreaux de ciment, tomettes, parquet, granito, marbre, enduit) et tapis tunisiens ; raccords parfaits
import numpy as np
from PIL import Image,ImageFilter
N=512;Y,X=np.mgrid[0:N,0:N].astype(np.float32)
def nz(f,seed,oc=5,p=.55):
    o=np.zeros((N,N),np.float32);a=1;t=0
    for k in range(oc):
        F=f*2**k
        if F>N:break
        g=np.random.default_rng(seed*31+k).random((F,F)).astype(np.float32);x=X/N*F;y=Y/N*F;xi=x.astype(int);yi=y.astype(int);fx=x-xi;fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);r=lambda j,i:g[j%F,i%F]
        o+=a*((r(yi,xi)*(1-fx)+r(yi,xi+1)*fx)*(1-fy)+(r(yi+1,xi)*(1-fx)+r(yi+1,xi+1)*fx)*fy);t+=a;a*=p
    return o/t
hx=lambda h:np.array([h>>16&255,h>>8&255,h&255],np.float32)
def shade(col,h,k=1.):
    gx=np.roll(h,-1,1)-np.roll(h,1,1);gy=np.roll(h,-1,0)-np.roll(h,1,0);l=1+k*(gx+gy)*-.5;return col*np.clip(l,.55,1.5)[...,None]
def fin(col,seed,w=.22):
    s=nz(3,seed,6);d=nz(40,seed+1,4);col=col*(1-w+w*2*s[...,None])*(1-.10+.2*d[...,None]);st=np.clip((nz(5,seed+2,5)-.62)*5,0,1)[...,None];col=col*(1-st*.22)+hx(0x4a3c2c)*st*.08;return Image.fromarray(np.clip(col,0,255).astype('u1'))
def grout(T,g):
    u=(X%T);v=(Y%T);d=np.minimum(np.minimum(u,T-u),np.minimum(v,T-v));return np.clip(d/g,0,1)
def ciment():
    T=128;u=(X%T)/T*2-1;v=(Y%T)/T*2-1;a=np.abs(u);b=np.abs(v);r=np.hypot(u,v);th=np.arctan2(v,u);c=np.ones((N,N,3),np.float32)*hx(0xd9cdb4)
    star=r<.52+.16*np.cos(8*th);c[star]=hx(0x34566e);c[r<.40+.10*np.cos(8*th)]=hx(0xd9cdb4);c[r<.24]=hx(0x9c4a34);c[r<.13]=hx(0xd8b060)
    q=np.hypot(1-a,1-b);c[q<.46]=hx(0x9c4a34);c[q<.36]=hx(0xd9cdb4);c[q<.24]=hx(0x34566e);c[(np.maximum(a,b)>.93)]=hx(0x4a5a5e)
    g=grout(T,3.);id_=((X//T)*7+(Y//T)*13).astype(int)%5;c*=(.93+.035*id_)[...,None];c=c*(.45+.55*g)[...,None];wear=np.clip((nz(7,3,6)-.5)*3,0,1)[...,None];c=c*(1-wear*.35)+hx(0xb0a48e)*wear*.35;return fin(shade(c,g*3+nz(60,4,3)*2,.30),5)
def tomette():
    W=64;H=512/8.;c=np.zeros((N,N,3),np.float32);best=np.full((N,N),1e9);sec=best.copy();idd=np.zeros((N,N),int)
    for j in range(-1,10):
        for i in range(-1,10):
            cx=(i+.5*(j%2))*W;cy=j*H;dx=np.abs(X-cx);dy=np.abs(Y-cy);d=np.maximum(dx,dx*.5+dy*.8944)
            m=d<best;sec=np.where(m,best,np.minimum(sec,d));best=np.where(m,d,best);idd=np.where(m,(i%8)*17+(j%8)*31,idd)
    e=np.clip((sec-best)/5.,0,1);k=(np.sin(idd*12.9)*43758.5)%1;base=hx(0xa65a3a)*(.80+.34*k)[...,None]+hx(0x2a1408)*((k*7%1)*.12)[...,None];c=base*e[...,None]+hx(0x8c7c68)*(1-e)[...,None]*.8;return fin(shade(c,e*4+nz(50,8,4)*3,.28),9,.26)
def parquet():
    W=64;L=256;r=(Y//W).astype(int);off=np.array([0,130,50,190,90,220,20,160])[r%8];p=((X+off)//L).astype(int)%2;k=((r*5+p*3)*.377)%1;u=(X+off)%L;v=Y%W;g=np.minimum(np.clip(np.minimum(u,L-u)/2.2,0,1),np.clip(np.minimum(v,W-v)/2.2,0,1))
    fib=nz(4,11,3)*.0;s=np.zeros((N,N),np.float32)
    for q in range(5):f=2**q*8;gg=np.random.default_rng(50+q).random((f*2,max(1,f//8)));yy=(Y/N*f*2).astype(int)%(f*2);xx=X/N*max(1,f//8);xi=xx.astype(int)%gg.shape[1];t=xx-xx.astype(int);s+=(gg[yy,xi]*(1-t)+gg[yy,(xi+1)%gg.shape[1]]*t)/(1+q*.4)
    s/=s.max();c=(hx(0x7c5230)*(.75+.5*k)[...,None])*(.72+.55*s)[...,None]*(.35+.65*g)[...,None];return fin(shade(c,g*3+s*3,.3),13,.2)
def granito():
    c=np.ones((N,N,3),np.float32)*hx(0xb4aca0);r=np.random.default_rng(7);n=2600;P=r.random((n,2))*N
    im=c.copy();cols=[hx(h) for h in(0x7a7268,0xe6e0d4,0x8c5a44,0x4e5458,0xd0c0a4)]
    for i in range(n):
        x,y=P[i];s=r.uniform(1.2,5.5);x0,y0=int(x),int(y);R=int(s*1.5)+1;ys=np.arange(y0-R,y0+R+1);xs=np.arange(x0-R,x0+R+1);a=r.random()*3;k1=r.uniform(.5,1);gx,gy=np.meshgrid(xs-x,ys-y);m=np.abs(gx*np.cos(a)+gy*np.sin(a))/s+np.abs(-gx*np.sin(a)+gy*np.cos(a))/(s*k1)<1;im[np.ix_(ys%N,xs%N)]=np.where(m[...,None],cols[i%5]*r.uniform(.85,1.1),im[np.ix_(ys%N,xs%N)])
    g=grout(256,2.);im*=(.6+.4*g)[...,None];return fin(im,15,.24)
def marbre():
    v=nz(3,21,7,.6);w=nz(4,22,7,.6);ve=np.clip(1-np.abs(np.sin((X/N*2+v*3.2)*np.pi*2))*5.5,0,1)**1.6*.6+np.clip(1-np.abs(w-.5)*26,0,1)*.4;g=grout(170.667,2.2);k=(((X//170.667)*3+(Y//170.667)*5)%4)/4;c=(hx(0xd2c4aa)*(.92+.1*k)[...,None])*(1-ve*.28)[...,None]+hx(0x8a6a48)*(ve*.10)[...,None];return fin(shade(c*(.5+.5*g)[...,None],g*2,.3),23,.2)
def enduit():
    h=nz(8,31,7,.62);c=np.ones((N,N,3),np.float32)*232;c=shade(c,h*9+nz(90,33,3)*3,.4);cr=np.clip(1-np.abs(nz(5,35,6)-.5)*60,0,1)[...,None];c=c*(1-cr*.28);return fin(c,37,.18)
A=Image.new('RGB',(N*3,N*2))
for i,f in enumerate((ciment,tomette,parquet,granito,marbre,enduit)):A.paste(f(),(i%3*N,i//3*N))
A.save('/home/claude/bl/assets/fx/sols.webp',quality=82,method=6)
# tapis : margoum de Kairouan (losanges) et tapis rouge a medaillon, laine tissee, franges
def tapis(k):
    W,H=600,380;y,x=np.mgrid[0:H,0:W].astype(np.float32);q=6;u=np.floor(np.abs(x-W/2)/q);v=np.floor(np.abs(y-H/2)/q);C=[[0x7c241c,0x1f2f4a,0xd8c8a4,0xb0803a,0x2e2018],[0x24364c,0x7a2a20,0xd4c6a6,0xa87a3c,0x20242a]][k];pal=np.array([hx(h) for h in C]);id_=np.zeros((H,W),int);U,V=W/2/q,H/2/q
    d=u*.62+v;id_[(d%14)<2]=3;id_[((u+v*1.2)%18)<1.2]=2;m=(u*.7+v);id_[m<22]=1;id_[m<19]=2;id_[m<17]=0;id_[(m<17)&((u%4<1)&(v%4<1))]=3;id_[m<9]=1;id_[m<6]=3;id_[m<3]=2
    b=np.minimum(U-u,V-v);id_[b<11]=1;id_[(b<11)&(((u+v)%8)<3)]=2;id_[(b<11)&(((u-v)%8)<1)]=3;id_[(b<11.5)&(b>9.5)]=2;id_[b<3]=4;id_[(b<3)&(b>1.6)]=3
    c=pal[id_];r=np.random.default_rng(k+3);ab=np.repeat(r.random((H//5+1,1)),5,0)[:H];c=c*(.86+.22*ab)[...,None];wv=.82+.20*((x.astype(int)//2+y.astype(int)//2)%2)+.10*r.random((H,W));c=c*wv[...,None]
    big=np.asarray(Image.fromarray((r.random((9,14))*255).astype('u1')).resize((W,H),Image.BICUBIC))/255.;c=c*(.78+.36*big)[...,None];e=np.clip(np.minimum(np.minimum(x,W-x),np.minimum(y,H-y))/7,0,1);c*=(.6+.4*e)[...,None];im=Image.fromarray(np.clip(c,0,255).astype('u1')).convert('RGBA')
    O=Image.new('RGBA',(W+40,H),(0,0,0,0));px=np.zeros((H,W+40,4),np.uint8)
    for j in range(0,H,3):
        L=int(r.integers(11,19));t=r.uniform(.75,1.05)
        for s in(0,1):
            for i in range(L):yy=min(H-1,max(0,j+int(2*np.sin(i*.4+j))));xx=20-i if s==0 else W+19+i;px[yy:yy+2,xx]=(216*t,202*t,170*t,235)
    O=Image.fromarray(px,'RGBA');O.paste(im,(20,0));return O
B=Image.new('RGBA',(640,770),(0,0,0,0));B.paste(tapis(0),(0,0));B.paste(tapis(1),(0,385));B.save('/home/claude/bl/assets/fx/tapis.webp',quality=82,method=6)
S=Image.new('RGB',(1536+640,1024),(90,80,70));S.paste(A,(0,0));S.paste(B,(1536,0),B);S.save('/tmp/s.jpg',quality=86)
