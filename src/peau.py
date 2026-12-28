# teintes de peau tunisiennes : du clair olive au brun, tete et corps accordes
import cv2,numpy as np,sys
O='../orig/';A='assets/'
# nom : (tete, corps, cible RGB, cheveux assombris, barbe (cx,cy,rx,ry) en fraction d'image et force)
T={'seddik':('seddik','seddik',(190,136,98),0,None),'skander':('y_skander',)*2+((198,150,114),.15,(.5,.40)),'emna':('y_emna',)*2+((186,134,98),0,None),'dali':('y_dali',)*2+((176,124,88),0,None),
'nour':('nour','n6',(204,158,124),.35,None),'nouh':('y_nouh',)*2+((184,134,98),0,None),'molka':('y_molka',)*2+((192,142,106),0,None),'mazen':('mazen','mazen',(170,120,84),0,(.5,.41)),
'rayhane':('n3','n3',(182,130,94),0,None),'haroun':('y_haroun',)*2+((166,114,78),0,(.5,.41)),'yasmine':('y_yasmine',)*2+((196,146,110),0,None),'aziz':('y_aziz',)*2+((158,108,74),0,None),
'joseph':('y_joseph',)*2+((188,138,102),0,None),'yassine':('y_yassine',)*2+((180,130,94),0,None),'arafet':('y_arafet',)*2+((172,120,82),0,(.5,.40))}
def soft(m,r):return cv2.GaussianBlur(m.astype('f4'),(0,0),r)
def mask(I,head):
  h=cv2.cvtColor(I,cv2.COLOR_BGR2HSV).astype('f4');H,S,V=h[...,0]*2,h[...,1]/255,h[...,2]/255;H=np.where(H>180,H-360,H)
  n=I.shape[0];Y=np.mgrid[0:n,0:n][0]/n
  m=(H>-6)&(H<42)&(S>.13)&(S<.62)&(V>.42)
  lo=(H>-25)&(H<46)&(S>(.05 if head else .075))&(S<.62)&(V>.5)
  return m|(lo&(((Y>.1)&(Y<.62)) if head else ((Y>.8)|(Y<.27))))
def fill(m,head):
  c,h=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_SIMPLE);n=m.shape[0]
  for q,r in zip(c,h[0]):
    if r[3]>=0 and cv2.contourArea(q)<(n*n*.0012):
      x,y,w,z=cv2.boundingRect(q)
      cv2.drawContours(m,[q],-1,1,-1)
  return m
def lin(x):return (np.asarray(x,'f4')/255)**2.2
def tan(f,tgt,head):
  I=cv2.imread(O+f+'_c.jpg');k=I.shape[0]/1024;m=mask(I,head)
  Y,X=np.mgrid[0:I.shape[0],0:I.shape[1]]/I.shape[0]
  if head:m&=~(((X<.36)&(Y>.81))|((X<.17)&(Y>.55)))
  m=cv2.morphologyEx(m.astype('u1'),cv2.MORPH_OPEN,np.ones((5,5),'u1'));m=fill(m.copy(),head);w=soft(m,2.2*k)[...,None]
  L=lin(I);core=(m>0)&(cv2.erode(m,np.ones((9,9),'u1'))>0)
  if head:core&=(Y>.38)&(Y<.62)
  if core.sum()<500:print('  peu de peau',f);return I
  mu=np.median(L[core],0);g=lin(tgt[::-1])/mu;R=L*g
  # garde le relief : un peu plus de contraste et de rouge aux creux
  lum=R.mean(2,keepdims=True);b=cv2.GaussianBlur(lum,(0,0),7*k)[...,None];R*=np.clip((lum+1e-4)/(b+1e-4),.6,1.6)**.35
  o=L*(1-w)+R*w;return (np.clip(o,0,1)**(1/2.2)*255)
for n,(hd,bd,t,dk,brd) in T.items():
  if len(sys.argv)>1 and n not in sys.argv[1:]:continue
  h=tan(hd+'_head',t,1);b=tan(bd+'_body',t,0);S=h.shape[0]
  if brd:
    cx,cy=brd;Y,X=np.mgrid[0:S,0:S]/S;x=(X-cx);y=(Y-cy)
    # machoire + moustache, sans les levres
    jaw=(((x/.165)**2+((y-.0)/.095)**2<1)&(y>.012));cheek=((abs(x)>.115)&(abs(x)<.165)&(y>-.02)&(y<.05));mus=((x/.062)**2+((y+.022)/.012)**2<1);lip=((x/.042)**2+((y-.002)/.014)**2<1)
    m=soft(((jaw|mus|cheek)&~lip),S*.02)*(.55+.45*np.random.default_rng(3).random((S,S)));m=cv2.GaussianBlur(m.astype('f4'),(0,0),.6)[...,None]
    h=h*(1-m*.42)+np.array([30,34,42.])*m*.42
  if dk:
    hv=cv2.cvtColor(h.clip(0,255).astype('u1'),cv2.COLOR_BGR2HSV);m=soft((hv[...,2]<120)&(hv[...,1]>60),2)[...,None];h=h*(1-m*dk)
  cv2.imwrite(A+hd+'_head_c.jpg',h.clip(0,255).astype('u1'),[1,91]);cv2.imwrite(A+bd+'_body_c.jpg',b.clip(0,255).astype('u1'),[1,91])
