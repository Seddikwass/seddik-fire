# Ciels du jeu : photos HDR Poly Haven (CC0) -> secteur avant de 120 degres, agrandi x3 avec detail fin recree
import cv2,numpy as np,sys
W,H=2048,1024;AZ=120.;E0,E1=-3.,57.
def noise(h,w,c,rng):
    g=rng.random((h//c+3,w//c+3)).astype(np.float32);return cv2.resize(g,(w+2*c,h+2*c),interpolation=cv2.INTER_CUBIC)[c:c+h,c:c+w]
def fbm(h,w,c,o,rng):
    s=0;a=1;t=0
    for i in range(o):
        if c<2:break
        s=s+a*noise(h,w,c,rng);t+=a;a*=.55;c//=2
    return s/t-.5
def make(src,center,out,gain=1,sat=1.15,tint=(1,1,1),expo=None,contrast=1.,flip=False,warp=1.,q=84):
    h=cv2.imread(f'/tmp/hdr/{src}.hdr',-1).astype(np.float32);hh,ww=h.shape[:2];rng=np.random.default_rng(5)
    xs=np.arange(W,dtype=np.float32);ys=np.arange(H,dtype=np.float32);X,Y=np.meshgrid(xs,ys)
    f=lambda c,o:fbm(H,W,c,o,rng)
    # deplacement fractal : les bords des nuages retrouvent leurs volutes
    amp=np.linspace(1,.45,H)[:,None]*warp;dx=(f(48,5)*11+f(12,3)*6)*amp;dy=(f(48,5)*9+f(12,3)*5)*amp
    if flip:X=W-1-X
    az=((X+dx)/W-.5)*AZ+center;el=E1-(Y+dy)/H*(E1-E0)
    mx=((az%360)/360*ww).astype(np.float32);my=((90-el)/180*hh).astype(np.float32)
    hp=np.concatenate([h,h[:,:8]],1);im=cv2.remap(hp,mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);im=np.maximum(im,1e-4)
    L=im@np.array([.11,.59,.3],np.float32);e=expo or np.percentile(L,60);im=im/e*.42*gain
    L=im@np.array([.11,.59,.3],np.float32)
    # masque des nuages : peu satures et lumineux
    s=(im.max(2)-im.min(2))/im.max(2);cl=np.clip((.42-s)/.30,0,1)*np.clip((L-.25)/.4,0,1);cl=cv2.GaussianBlur(cl,(0,0),3)
    d=f(24,4)*.55+f(6,2)*.30;g=cv2.GaussianBlur(np.abs(L-cv2.GaussianBlur(L,(0,0),14)),(0,0),16);g=np.clip(g/(L+.05)*9-.12,0,1);k=(1+cl*d*.55*g*np.clip(1.5-L,.2,1))[...,None];im=im*k
    # micro-contraste
    b=cv2.GaussianBlur(im,(0,0),2.2);im=np.maximum(im+(im-b)*.9,1e-4)
    x=im*np.array(tint[::-1],np.float32);x=x*(1+x/6.)/(1+x*.62);x=np.clip(x,0,1.05);l=(x@np.array([.11,.59,.3],np.float32))[...,None];x=l+(x-l)*sat
    x=np.clip(x,0,1)**(1/2.2);x=np.clip((x-.5)*contrast+.5,0,1)
    o=(x*255+rng.random(x.shape)*.999).astype(np.uint8);cv2.imwrite(out,o,[1,q,cv2.IMWRITE_JPEG_PROGRESSIVE,1]);return o
S={'a':dict(src='kloofendal_48d_partly_cloudy',center=62,gain=1.5,sat=1.22,tint=(.84,1.05,1.02),contrast=1.06),
'c':dict(src='sunflowers',center=335,gain=1.35,sat=1.35,tint=(.90,1.0,1.14),contrast=1.05),
'e':dict(src='wasteland_clouds',center=62,gain=1.35,sat=1.18,tint=(1,1,1),contrast=1.03),
'b':dict(src='kloofendal_overcast',center=95,gain=1.15,sat=.9,contrast=1.18),
'd':dict(src='kloppenheim_06',center=196,gain=1.0,sat=1.35,tint=(1.32,.97,.74),contrast=1.05),
'f':dict(src='belfast_sunset',center=172,gain=1.05,sat=1.35,tint=(1.16,1.0,.80),contrast=1.05)}
if __name__=='__main__':
    R=[]
    for k in (sys.argv[1] if len(sys.argv)>1 else ''.join(S)):
        o=make(out=f'/home/claude/b13/assets/ciel_{k}.jpg',**S[k]);R.append(cv2.resize(o,(1024,512)))
    if len(R)%2:R.append(R[0]*0)
    cv2.imwrite('/tmp/s.png',np.vstack([np.hstack(R[i:i+2]) for i in range(0,len(R),2)]))
