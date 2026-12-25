# v3.99 — flaques : contour bruite, bord mouille, ciel et nuages refletes
import numpy as np
from PIL import Image,ImageFilter
N=256;O=Image.new('RGBA',(N*4,N))
def nz(f,seed,oc=5):
    o=0;a=1;t=0
    for k in range(oc):
        g=Image.fromarray((np.random.default_rng(seed*17+k).random((f*2**k+1,)*2)*255).astype('u1')).resize((N,N),Image.BICUBIC);o=o+a*np.asarray(g)/255.;t+=a;a*=.5
    return o/t
Y,X=np.mgrid[0:N,0:N]/N*2-1.
for i in range(4):
    r=np.hypot(X*(1,.85,1.1,.95)[i],Y*(1.25,1.35,1.1,1.5)[i]);f=.78-r+(nz(3,i+1)-.5)*1.05+(nz(12,i+9)-.5)*.16;w=np.clip(f*16,0,1);wet=np.clip((f+.16)*5,0,1);d=np.clip(f*2.6,0,1)
    cl=np.clip((nz(3,i+40,6)-.42)*4,0,1);sky=np.array([112,134,158.])*(1-cl[...,None])+np.array([206,212,216.])*cl[...,None];sky=sky*(.62+.45*(1-(Y+1)/2))[...,None];rim=np.clip(1-np.abs(f-.03)/.035,0,1)*np.clip(-(X+Y)*.9+.3,0,1);c=sky*(.55+.45*d)[...,None]+rim[...,None]*70
    a=np.maximum(w*(.62+.22*d),wet*.42);m=w[...,None];c=c*m+np.array([26,22,18.])*(1-m);O.paste(Image.fromarray(np.dstack([np.clip(c,0,255),a*255]).astype('u1'),'RGBA'),(i*N,0))
O.save('/home/claude/bl/assets/fx/flaque.webp',quality=82,method=6)
