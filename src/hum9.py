import sys;sys.argv=['x']
import cv2,numpy as np
from hum import rd,rs,young,tone
S='/home/claude/dl/rbx/Assets/Avatars/Adults/Female_Adult_17/Textures/f006_';A='assets/y_yasmine_'
N=1024;Y,X=np.mgrid[0:N,0:N].astype('f4')/N
h=young(rs(rd(S+'head_color.tga')[...,:3],N)).astype('f4')
L=[(0,262),(0,0),(320,0),(320,72),(290,84),(256,100),(232,126),(216,160),(204,188),(180,196),(158,192),(138,204),(130,226),(110,262),(60,290)]
B=[(326,548),(368,500),(432,500),(456,536),(512,538),(494,500),(492,446),(536,400),(640,440),(640,640),(320,640)]
m=np.zeros((N,N),'f4');k=N/640
for p in(L,[(640-x,y) for x,y in L],B):cv2.fillPoly(m,[np.int32(np.array(p)*k)],1.)
m=cv2.GaussianBlur(m,(0,0),9)[...,None]
def tint(a,g=1.25):l=a.mean(2,keepdims=True);return np.clip((l/165)**g*np.array([38,54,92]),0,255)
h=h*(1-m)+tint(h)*m
# yeux noisette, joues moins rouges
e=((X-172/640)**2+(Y-598/640)**2)**.5;ir=np.clip((.021-e)*160,0,1)*np.clip((e-.0085)*300,0,1);h=h*(1-ir[...,None])+np.clip(h.mean(2,keepdims=True)*np.array([.42,.72,1.12]),0,255)*ir[...,None]
for cx in(262,384):
  w=(np.exp(-(((X-cx/640)/.065)**2+((Y-238/640)/.05)**2))*.55)[...,None];h=h*(1-w)+(h*np.array([1.12,1.08,.97]))*w
cv2.imwrite(A+'head_c.jpg',h.clip(0,255).astype('u1'),[1,90])
b=rs(rd(S+'body_color.tga')[...,:3],N);hs=cv2.cvtColor(b,cv2.COLOR_BGR2HSV).astype(int)
mk=((hs[...,0]>52)&(hs[...,0]<88)&(hs[...,1]>55)&(X>.27)&(X<.73)).astype('u1');mk=cv2.morphologyEx(mk,cv2.MORPH_CLOSE,np.ones((7,7)))
b=tone(b,(44,34,206),mk>0)
cv2.imwrite(A+'body_c.jpg',b,[1,88])
cv2.imwrite(A+'body_n.jpg',rs(rd(S+'body_normal.tga')[...,:3],N),[1,82]);cv2.imwrite(A+'head_n.jpg',cv2.GaussianBlur(rs(rd(S+'head_normal.tga')[...,:3],512),(0,0),1.6),[1,86])
o=rs(rd(S+'opacity_color.tga'),512);c=o[...,:3].astype('f4');o[...,:3]=tint(c,1.15).astype('u1');cv2.imwrite(A+'op.webp',o,[cv2.IMWRITE_WEBP_QUALITY,86])
