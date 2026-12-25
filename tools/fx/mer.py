# v3.98 — mer : houle calculee (spectre de Phillips, FFT, boucle parfaite 24 images) + bande d'ecume de plage raccordable
import numpy as np
from PIL import Image
N=256;L=46.;F=24;T=5.4;g=9.81;w0=2*np.pi/T;r=np.random.default_rng(11)
k=np.fft.fftfreq(N,1/N)*2*np.pi/L;KX,KY=np.meshgrid(k,k);K=np.hypot(KX,KY);K[0,0]=1e-6
V=5.2;Lp=V*V/g;wd=np.array([-.93,-.36]);c=(KX*wd[0]+KY*wd[1])/K
P=np.exp(-1/(K*Lp)**2)/K**4*(np.abs(c)**2*.85+.15)*np.where(c<0,.18,1)*np.exp(-(K*.16)**2);P[0,0]=0
h0=np.sqrt(P/2)*(r.normal(size=P.shape)+1j*r.normal(size=P.shape));om=np.maximum(1,np.round(np.sqrt(g*K)/w0))*w0
hm=np.conj(np.roll(np.flip(h0),(1,1),(0,1)));A=Image.new('RGBA',(N*6,N*4));sd=None
for f in range(F):
    t=f/F*T;H=h0*np.exp(1j*om*t)+hm*np.exp(-1j*om*t);h=np.real(np.fft.ifft2(H));hx=np.real(np.fft.ifft2(1j*KX*H));hy=np.real(np.fft.ifft2(1j*KY*H))
    if sd is None:sd=np.sqrt((hx**2+hy**2).mean());sh=h.std()
    q=.24/sd;nx,ny=-hx*q,-hy*q;nz=1/np.sqrt(nx**2+ny**2+1);nx*=nz;ny*=nz
    dif=(nx*-.62+ny*-.55)*1.0;sp=np.clip(nx*-.36+ny*-.33+nz*.875,0,1)**190;fr=(1-nz)**1.0
    s=dif*1.25+h/sh*.10-.02;hi=np.clip(s,0,1)**1.15*.75;lo=np.clip(-s,0,1)*.95
    al=np.clip(np.maximum(hi,lo)+sp*.95,0,.96);wh=np.clip((hi+sp*1.4)/(hi+lo+sp*1.4+1e-4),0,1)
    lc=np.array([176,222,232.])*(1-np.clip(sp*2,0,1))[...,None]+np.array([255,253,242.])*np.clip(sp*2,0,1)[...,None];dc=np.array([4,34,58.])
    a=np.dstack([lc*wh[...,None]+dc*(1-wh[...,None]),al*255]);A.paste(Image.fromarray(np.clip(a,0,255).astype('u1'),'RGBA'),(f%6*N,f//6*N))
A.save('/home/claude/bl/assets/fx/mer.webp',quality=40,alpha_quality=42,method=6)
# bande d'ecume : x le long du rivage (raccord), y de la terre (0) vers le large (1)
W,Hh=1024,256
def noise(sx,sy,seed,oc=6):
    o=np.zeros((Hh,W));a=1;n=0
    for q in range(oc):
        X,Y=sx*2**q,sy*2**q;G=np.random.default_rng(seed+q*77).random((Y+2,X));G=np.hstack([G,G[:,:1]]);y=np.arange(Hh)/Hh*Y;x=np.arange(W)/W*X;yi=y.astype(int);xi=x.astype(int);f=lambda t:t*t*(3-2*t);v=f(y-yi)[:,None];u=f(x-xi)[None]
        o+=a*((G[yi][:,xi]*(1-u)+G[yi][:,xi+1]*u)*(1-v)+(G[yi+1][:,xi]*(1-u)+G[yi+1][:,xi+1]*u)*v);n+=a;a*=.55
    return o/n
def cell(n,seed):# dentelle : bords de cellules de Voronoi deformees
    rr=np.random.default_rng(seed);P=rr.random((n,2))*[W,Hh];dx=(noise(10,3,seed+5,4)-.5)*70;dy=(noise(10,3,seed+9,4)-.5)*70;X=np.arange(W)[None]+dx;Y=np.arange(Hh)[:,None]+dy;d1=np.full((Hh,W),1e9);d2=d1.copy()
    for p in P:
        ex=np.abs(X-p[0])%W;ex=np.minimum(ex,W-ex);d=np.hypot(ex,Y-p[1]);m=d<d1;d2=np.where(m,d1,np.minimum(d2,d));d1=np.where(m,d,d1)
    return d2-d1
v=np.arange(Hh)[:,None]/Hh;n1=noise(9,3,1);n2=noise(40,10,2,5);body=noise(26,7,3,6);ed=.16+(n1-.5)*.26+(n2-.5)*.05;c=v-ed
l1=np.clip(1-cell(260,4)/7.5,0,1);l2=np.clip(1-cell(900,8)/4.,0,1);lace=np.clip(np.maximum(l1,l2*.75)*(.45+body*1.1),0,1)
front=np.clip(1-np.abs(c-.03)/.045,0,1)**.45*(c>-.02);dens=np.clip(1-c/.75,0,1)**1.3*(c>0);fo=np.clip(np.maximum(front*(.8+body*.8),lace*dens*1.25+np.clip(1-c/.34,0,1)*(c>0)*(body*2.1-.45)),0,1);sheet=np.clip(c/.02,0,1)*np.clip(1-c/.95,0,1)*.30
gz=np.gradient(fo+body*.4,axis=0)*20+np.gradient(fo+body*.4,axis=1)*20;col=np.clip(232+gz*30,150,255)[...,None]*np.array([.98,1,1]);wat=np.array([120,190,196.]);al=np.clip(fo+sheet*(1-fo),0,1);mx=(fo/np.maximum(al,1e-3))[...,None]
Image.fromarray(np.dstack([np.clip(col*mx+wat*(1-mx),0,255),al*255]).astype('u1'),'RGBA').save('/home/claude/bl/assets/fx/ecume.webp',quality=80,method=6)
b=Image.new('RGB',(1300,900),(24,92,116));m=Image.open('/home/claude/bl/assets/fx/mer.webp').crop((0,0,256,256))
for i in range(3):
    for j in range(2):b.paste(m,(i*256,j*256),m)
s=Image.new('RGB',(1300,300),(190,160,110));e=Image.open('/home/claude/bl/assets/fx/ecume.webp');s.paste((34,120,136),(0,90,1300,300));s.paste(e,(0,20),e);s.paste(e,(1024,20),e);b.paste(s,(0,560));m2=Image.open('/home/claude/bl/assets/fx/mer.webp').crop((256*3,512,256*4,768)).resize((512,512));b.paste(m2,(780,0),m2);b.save('/tmp/mer.jpg',quality=88)
