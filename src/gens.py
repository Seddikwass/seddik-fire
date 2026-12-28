import cv2,numpy as np
O='../orig/';A='assets/'
def var(src,out,rgb,k=1.0,lo=290,hi=350):
  I=cv2.imread(A+src).astype('f4');h=cv2.cvtColor(I.astype('u1'),cv2.COLOR_BGR2HSV).astype('f4');H=h[...,0]*2;m=((H>lo)&(H<hi)&(h[...,1]>60)).astype('u1');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7),'u1'));w=cv2.GaussianBlur(m.astype('f4'),(0,0),1.2)[...,None]
  L=I@np.array([.11,.59,.3]);L=L/np.median(L[m>0]);o=np.array(rgb[::-1])[None,None]*L[...,None]**k;I=I*(1-w)+o*w;cv2.imwrite(A+out,cv2.resize(np.clip(I,0,255).astype('u1'),(512,512),interpolation=cv2.INTER_AREA),[1,86])
var('zohra_body_c.jpg','zohra1_body_c.jpg',(28,74,120));var('zohra_body_c.jpg','zohra2_body_c.jpg',(214,200,172),.7);var('zohra_body_c.jpg','zohra3_body_c.jpg',(30,98,78))
# chemise de n1 en jebba ecrue / bleu nuit
I=cv2.imread(O+'n1_body_c.jpg').astype('f4');h=cv2.cvtColor(I.astype('u1'),cv2.COLOR_BGR2HSV).astype('f4');Y,X=np.mgrid[0:I.shape[0],0:I.shape[1]]/I.shape[0]
m=((h[...,0]>85)&(h[...,0]<115)&(h[...,1]<95)&(h[...,2]>70)&~((Y<.45)&((X<.33)|(X>.72)))).astype('f4');w=cv2.GaussianBlur(m,(0,0),1.5)[...,None];L=(I@np.array([.11,.59,.3])/165)[...,None]
for n,c in((1,(226,208,172)),(2,(120,44,40))):cv2.imwrite(A+f'n1{n}_body_c.jpg',cv2.resize(np.clip(I*(1-w)+np.array(c[::-1])*L*w,0,255).astype('u1'),(512,512),interpolation=cv2.INTER_AREA),[1,86])
# chechia rouge
I=cv2.imread(O+'n1_head_c.jpg').astype('f4');m=(((Y<.29)&((X<.335)|(X>.665)))|((Y>.70)&(X>.17)&(Y>.72)))&(I.max(2)>45);m=m.astype('u1');w=cv2.GaussianBlur(m.astype('f4'),(0,0),1.5)[...,None];L=(I@np.array([.11,.59,.3])/170)[...,None];cv2.imwrite(A+'n1_head_c.jpg',np.clip(I*(1-w)+np.array([38,22,176])*L**.6*w,0,255).astype('u1'),[1,90])
