# phares, feux et calandres modernes ; joints de pierre plus clairs
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
K=4
V=Image.open('src3d/veh0.webp').convert('RGBA')
def put(im,x,y,w,h):
  V.paste(Image.new('RGBA',(w,h),(0,0,0,0)),(x,y));V.paste(im.resize((w,h),Image.LANCZOS),(x,y))
def smooth(P,n=24):
  P=np.array(P,float);o=[]
  for i in range(len(P)):
    a,b,c=P[i-1],P[i],P[(i+1)%len(P)];r=.16;p=b+(a-b)*r;q=b+(c-b)*r
    for t in np.linspace(0,1,n):o.append(tuple((1-t)**2*p+2*t*(1-t)*b+t*t*q))
  return o
def grad(w,h,f):
  y,x=np.mgrid[0:h,0:w];return np.clip(f(x/w,y/h),0,255).astype('u1')
def lamp(w,h,shape,body):
  im=Image.new('RGBA',(w*K,h*K),(0,0,0,0));S=[(x*w*K,y*h*K) for x,y in smooth(shape)];m=Image.new('L',im.size,0);ImageDraw.Draw(m).polygon(S,fill=255)
  L=Image.new('RGBA',im.size,(14,16,19,255));body(L,ImageDraw.Draw(L,'RGBA'),w*K,h*K)
  g=grad(w*K,h*K,lambda x,y:90*np.exp(-((y-.16-.10*x)/.05)**2)+34*(1-y));L.alpha_composite(Image.merge('RGBA',[Image.new('L',im.size,255)]*3+[Image.fromarray(g)]))
  im.paste(L,(0,0),m);d=ImageDraw.Draw(im);d.line(S+S[:1],fill=(8,9,10,255),width=5*K);return im
def lens(L,cx,cy,r,col=(236,242,250)):
  n=int(r*2.6);y,x=np.mgrid[-1.3:1.3:n*1j,-1.3:1.3:n*1j];q=np.hypot(x,y);a=np.arctan2(y,x);o=np.zeros((n,n,4))
  ring=np.exp(-((q-.93)/.085)**2);met=.55+.45*np.cos(a*2+.8);z=np.sqrt(np.clip(1-(q/.84)**2,0,1))
  c=np.array(col)[None,None]*(.16+.62*z[...,None]**1.5)*(.72+.28*np.cos(3*q)[...,None]);hl=np.exp(-(((x+.32)/.20)**2+((y+.36)/.13)**2));hl2=np.exp(-((q-.58)/.05)**2)*np.clip(y,0,1)
  o[...,:3]=np.where((q<.84)[...,None],c+255*hl[...,None]+90*hl2[...,None],0)+ring[...,None]*(150+105*met[...,None]);o[...,3]=np.clip((1.02-q)*40,0,1)*255
  L.alpha_composite(Image.fromarray(np.clip(o,0,255).astype('u1'),'RGBA'),(int(cx-n/2),int(cy-n/2)))
def front(L,d,w,h):
  R=np.random.default_rng(1);y,x=np.mgrid[0:h,0:w];b=38+26*np.sin(x/w*34)*np.sin(y/h*9)+30*np.exp(-((y/h-.8)/.1)**2);L.paste(Image.fromarray(np.dstack([b,b*1.03,b*1.08,np.full_like(b,255.)]).clip(0,255).astype('u1'),'RGBA'))
  for cx,r in((.34,.30),(.62,.245)):d.ellipse([cx*w-r*h*1.25,.47*h-r*h*1.25,cx*w+r*h*1.25,.47*h+r*h*1.25],fill=(9,10,12,255));lens(L,cx*w,.47*h,r*h)
  d.polygon([(.80*w,.18*h),(.93*w,.26*h),(.95*w,.60*h),(.82*w,.66*h)],fill=(214,110,24,255))
  for i in range(9):d.line([(.80*w+i*.017*w,.18*h),(.80*w+i*.017*w,.68*h)],fill=(150,66,10,150),width=5)
  d.line([(.07*w,.80*h),(.40*w,.90*h),(.80*w,.84*h),(.93*w,.70*h)],fill=(250,252,255,255),width=int(.055*h),joint='curve')
put(lamp(512,256,[(.02,.34),(.30,.08),(.98,.06),(.985,.62),(.80,.92),(.30,.97),(.05,.76)],front),0,0,512,256)
def tail(L,d,w,h):
  a=grad(w,h,lambda x,y:120+60*np.sin(x*3.1));L.paste(Image.merge('RGBA',[Image.fromarray(a),Image.fromarray((a*.06).astype('u1')),Image.fromarray((a*.09).astype('u1')),Image.new('L',(w,h),255)]))
  for i in range(0,w,14):d.line([(i,0),(i,h)],fill=(70,0,4,70),width=3)
def tailv(L,d,w,h):
  tail(L,d,w,h);d.rectangle([0,.44*h,w,.58*h],fill=(222,120,26,255));d.rectangle([0,.60*h,w,.74*h],fill=(222,226,230,255))
  for q in(.10,.20,.30):d.line([(.18*w,q*h),(.82*w,q*h)],fill=(255,96,90,255),width=int(.022*h))
  for q in(.43,.59,.75):d.line([(0,q*h),(w,q*h)],fill=(26,4,6,255),width=int(.012*h))
def tailh(L,d,w,h):
  tail(L,d,w,h);d.polygon([(.10*w,.62*h),(.62*w,.62*h),(.58*w,.86*h),(.12*w,.86*h)],fill=(226,230,234,255));d.polygon([(.64*w,.62*h),(.92*w,.56*h),(.86*w,.84*h),(.60*w,.86*h)],fill=(220,122,28,255));d.line([(.12*w,.24*h),(.90*w,.20*h),(.94*w,.46*h)],fill=(255,104,98,255),width=int(.07*h),joint='curve')
put(lamp(256,512,[(.10,.02),(.92,.02),(.95,.98),(.14,.98)],tailv),512,0,256,512)
put(lamp(384,256,[(.02,.20),(.90,.06),(.98,.40),(.90,.94),(.10,.94)],tailh),768,0,384,256)
def grille(L,d,w,h):
  d.rectangle([0,0,w,h],fill=(10,11,12,255));s=15*K
  for j in range(-1,int(h/(s*.86))+2):
    for i in range(-1,int(w/s)+2):
      cx=i*s+(j%2)*s/2;cy=j*s*.86;P=[(cx+s*.46*np.cos(a),cy+s*.46*np.sin(a)) for a in np.arange(6)*np.pi/3+np.pi/6];d.polygon(P,fill=(3,3,4,255),outline=(58,61,65,255))
  for q in(.33,.66):
    for k,cl in((0,(238,241,244)),(1,(150,155,160)),(2,(80,84,88))):d.line([(0,q*h+k*h*.022),(w,q*h+k*h*.022)],fill=cl+(255,),width=int(.026*h))
g=lamp(640,256,[(.01,.10),(.99,.10),(.93,.92),(.07,.92)],grille);put(g,1152,0,640,256)
V.save('assets/veh.webp',quality=90,method=6)
def joints(n,lift,tint,sat=1.):
  a=cv2.imread(f'src3d/{n}_c0.jpg').astype('f4');t=np.tile(a,(3,3,1));N=a.shape[0];l=t.mean(2);m=cv2.GaussianBlur(l,(0,0),34);k=np.clip((m*.86-l)/(m*.36),0,1)[N:2*N,N:2*N]
  k=cv2.GaussianBlur(k,(0,0),.8);mc=cv2.GaussianBlur(t,(0,0),34)[N:2*N,N:2*N];g=np.array(tint)[None,None]*(mc.mean(2,keepdims=True));w=(k*lift)[...,None];o=a*(1-w)+g*w
  print(n,a.mean((0,1)).round(),o.mean((0,1)).round());cv2.imwrite(f'assets/{n}_c.jpg',o.clip(0,255).astype('u1'),[1,84])
joints('stone',1.0,(.84,.95,1.02));joints('pave',.95,(.62,.70,.75));joints('brick',.9,(.80,.90,.98))
