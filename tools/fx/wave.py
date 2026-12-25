# deferlante et ecume : champ de hauteur eclaire + dentelle d'ecume (raccord vertical)
import numpy as np
from PIL import Image
W,H=640,768;rg=np.random.default_rng(4)
def noise(sx,sy,seed,oc=6):
    r=np.random.default_rng(seed);o=np.zeros((H,W));a=1;n=0
    for k in range(oc):
        X,Y=sx*2**k,sy*2**k;g=r.random((Y,X+2));g=np.vstack([g,g[:1]]);y=np.arange(H)/H*Y;x=np.arange(W)/W*X;yi=y.astype(int);xi=x.astype(int);f=lambda t:t*t*(3-2*t);v=f(y-yi)[:,None];u=f(x-xi)[None]
        A=g[yi][:,xi];B=g[yi][:,xi+1];C=g[yi+1][:,xi];D=g[yi+1][:,xi+1];o+=a*((A*(1-u)+B*u)*(1-v)+(C*(1-u)+D*u)*v);n+=a;a*=.55
    return o/n
u=np.arange(W)[None]/W;w=(noise(2,3,1,4)-.5)*.16;c=u-.30-w;n1=noise(6,8,2,6);n2=noise(14,18,3,5)
h=np.where(c<0,np.exp(-(c/.075)**2),np.exp(-(np.abs(c)/.30)**1.5))*1.0+(n1-.5)*.16+(n2-.5)*.05
gx=np.gradient(h,axis=1)*W;gy=np.gradient(h,axis=0)*H;nx,ny=-gx*.10,-gy*.10;nz=np.ones_like(nx);L=np.sqrt(nx**2+ny**2+1);nx,ny,nz=nx/L,ny/L,nz/L
lx,ly,lz=-.5,-.55,.67;dif=np.clip(nx*lx+ny*ly+nz*lz,0,1);hx,hy,hz=-.27,-.30,.915;sp=np.clip(nx*hx+ny*hy+nz*hz,0,1)**70
deep=np.array([9,36,46]);mid=np.array([26,84,90]);teal=np.array([86,164,150]);t=np.clip(h,0,1)[...,None]
col=deep*(1-t)+mid*t;tr=np.clip(1-np.abs(c+.035)/.055,0,1)[...,None]*np.clip(h*1.3-.3,0,1)[...,None];col=col*(1-tr*.75)+teal*tr*.75;col=col*(.45+.85*dif[...,None])+sp[...,None]*np.array([190,205,210])
rid=1-np.abs(noise(9,11,7,6)-.5)*2;rid2=1-np.abs(noise(18,22,9,5)-.5)*2;lace=np.clip((np.maximum(rid,rid2*.97)-.86)*9,0,1);body=noise(10,12,12,6)
front=np.clip(1-np.abs(c+.055+(n1-.5)*.07)/.05,0,1)**.7;crest=np.clip((front*1.5+(body-.5)*1.4-.35),0,1);trail=np.clip(1-c/.62,0,1)*(c>-.03)*lace*(.35+.65*np.clip(body*1.6-.3,0,1));ahead=np.clip(1-(-c-.06)/.16,0,1)*(c<-.06)*lace*.9
fo=np.clip(np.maximum.reduce([crest,trail*.95,ahead]),0,1);fg=np.gradient(fo*(.6+body),axis=1)*30+np.gradient(fo*(.6+body),axis=0)*30;fc=np.clip(228+fg*26-30*(1-body),120,255)[...,None]*np.array([.985,1,1.0])
out=col*(1-fo[...,None])+fc*fo[...,None]
al=np.clip((c+.30)/.10,0,1)*np.clip((.66-c)/.42,0,1);al=np.where(c<-.10,np.maximum(ahead,np.clip((c+.20)/.10,0,1)*.55),al);al=np.clip(np.maximum(al,fo*np.clip((u*8),0,1)),0,1)*np.clip(u*14,0,1)*np.clip((1-u)*6,0,1)
im=Image.fromarray(np.dstack([np.clip(out,0,255),al*255]).astype('u1'),'RGBA');im.save('/home/claude/bl/assets/fx/vague.webp',quality=86,method=6)
b=Image.new('RGB',(1300,768),(150,130,100));b.paste(im,(0,0),im);b.paste(im,(650,-384),im);b.paste(im,(650,384),im);b.save('/tmp/w1.jpg')
