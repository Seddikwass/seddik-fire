# pochoir 4 tons de Seddik pour la fresque murale (a partir du detourage de l'affiche 1)
import cv2,numpy as np
c=cv2.imread('/tmp/hc1.png',-1);y,x=np.where(c[...,3]>100);c=c[y.min()-6:y.max()+6,x.min()-6:x.max()+6];h,w=c.shape[:2];s=430/max(h,w);c=cv2.resize(c,(int(w*s),int(h*s)),interpolation=cv2.INTER_AREA)
f=cv2.bilateralFilter(c[...,:3].copy(),7,60,5).astype('f4');L=f@np.array([.11,.59,.3]);R=f[...,2]-f[...,1];o=np.zeros_like(c)
P=lambda r,g,b:(b,g,r,255)
o[:]=P(21,34,56);o[L>62]=P(140,40,38);o[(R>70)&(f[...,1]<75)]=P(227,23,45);o[L>105]=P(232,140,52);o[L>150]=P(255,236,196)
o[...,3]=np.where(cv2.GaussianBlur(c[...,3],(0,0),1)>128,255,0);cv2.imwrite('assets/fresque.png',cv2.medianBlur(o,3),[9,9]);print(o.shape)
