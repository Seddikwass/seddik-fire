import json,base64,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
b64=lambda s,t:np.frombuffer(base64.b64decode(s),t).copy();e64=lambda a:base64.b64encode(a.tobytes()).decode()
S=json.load(open('../ejri/assets/seddik.json'));A=json.load(open('assets/y_arafet.json'))
def arr(d):return dict(p=b64(d['p'],'f4').reshape(-1,3),n=b64(d['n'],'i1').reshape(-1,3),u=b64(d['u'],'f4').reshape(-1,2),si=b64(d['si'],'u1').reshape(-1,4),sw=b64(d['sw'],'u1').reshape(-1,4),i=b64(d['i'],'u2'),il=b64(d['il'],'u2'))
s,a=arr(S),arr(A)
def bone(d,name):
    k=[d['b'][j]['n'] for j in d['sk']].index(name);M=np.array(d['inv'][k]).reshape(4,4).T;return np.linalg.inv(M)[:3,3]
bm=np.array(S['bm']).reshape(4,4).T
for n in('Bip01_Neck','Bip01_Head','Bip01_Spine2'):print(n,bone(S,n).round(2),bone(A,n).round(2))
R=np.linalg.inv(bm[:3,:3]);dn=R@(bone(A,'Bip01_Neck')-bone(S,'Bip01_Neck'))
sel=lambda d,i,g,m:np.concatenate([i[q[0]:q[0]+q[1]] for q in g if q[2]==m])
ab,sh=sel(A,a['i'],A['g'],0),sel(S,s['i'],S['g'],1);abl,shl=sel(A,a['il'],A['gl'],0),sel(S,s['il'],S['gl'],1)
# base du cou : reprise du corps sportif, sous le visage de Seddik
ah,ahl=sel(A,a['i'],A['g'],1),sel(A,a['il'],A['gl'],1)
def nk(i):
    t=i.reshape(-1,3);z=a['p'][t][:,:,2].mean(1);r=np.abs(a['p'][t][:,:,0]).max(1);y=a['p'][t][:,:,1].mean(1);return t[z<np.where(y>1.5,158.5,np.where(y>-3,155.5,153))].reshape(-1)
ncL,ncl=nk(ah),nk(ah);print('cou',len(ncL)//3)
vb=np.unique(np.r_[ab,abl,ncL]);vh=np.unique(np.r_[sh,shl])
mb=np.zeros(len(a['p']),int);mb[vb]=np.arange(len(vb));mh=np.zeros(len(s['p']),int);mh[vh]=np.arange(len(vh))+len(vb)
na=[A['b'][j]['n'] for j in A['sk']];ns=[S['b'][j]['n'] for j in S['sk']];mp=np.array([na.index(x) if x in na else na.index('Bip01_Head') for x in ns]);print('manquants',[x for x in ns if x not in na])
# bras et épaules plus musclés
P=a['p'].astype('f8');N=a['n']/127.;w=np.zeros(len(P))
for k,v in{'UpperArm':.86,'Clavicle':.5,'Forearm':.5,'Spine2':.26,'Thigh':.3,'Calf':.42}.items():
    ix=[i for i,x in enumerate(na) if k in x and 'Finger' not in x]
    for c in range(4):w+=np.isin(a['si'][:,c],ix)*a['sw'][:,c]/255*v
P=P+N*w[:,None]*1.15
# silhouette en V : epaules larges, taille fine
def wt(k):
    ix=[i for i,x in enumerate(na) if any(q in x for q in k) and 'Finger' not in x];o=np.zeros(len(P))
    for c in range(4):o+=np.isin(a['si'][:,c],ix)*a['sw'][:,c]/255
    return o
sh0=wt(['Clavicle','UpperArm','Forearm','Hand','Finger']);P[:,0]+=np.sign(P[:,0])*sh0*1.05
z=P[:,2];tw=np.exp(-((z-106)/11)**2)*(wt(['Spine','Pelvis'])>.4);P[:,0]*=1-.055*tw;P[:,1]*=1-.03*tw
q0=np.unique(ncL);zz=a['p'][q0][:,2];P[q0]=a['p'][q0]-N[q0]*(.35*np.clip((zz-151)/4,0,1))[:,None]
ph=s['p'][vh]+dn
print('cou corps',P[vb][:, :].max(0).round(1),'tete',ph.min(0).round(1),ph.max(0).round(1))
O=dict(A);O['p']=e64(np.r_[P[vb],ph].astype('f4'));O['n']=e64(np.r_[a['n'][vb],s['n'][vh]]);O['u']=e64(np.r_[a['u'][vb],s['u'][vh]]);O['si']=e64(np.r_[a['si'][vb],mp[s['si'][vh]]].astype('u1'));O['sw']=e64(np.r_[a['sw'][vb],s['sw'][vh]])
O['i']=e64(np.r_[mb[ab],mh[sh],mb[ncL]].astype('u2'));O['g']=[[0,len(ab),0],[len(ab),len(sh)+len(ncL),1]];O['il']=e64(np.r_[mb[abl],mh[shl],mb[ncl]].astype('u2'));O['gl']=[[0,len(abl),0],[len(abl),len(shl)+len(ncl),1]]
hc=cv2.imread('../ejri/assets/seddik_head_c.jpg').astype('f4');HH=hc.shape[0];kk=HH/620
for x in range(HH):
    c=hc[:,x].mean(1);o=np.where(c[int(200*kk):int(460*kk)]>70)[0]
    if len(o)==0:continue
    e=o.max()+int(200*kk)-int(9*kk)
    if x<110*kk and e>365*kk:e=int(330*kk)
    lim=int((368 if x<95*kk else 500)*kk);src=hc[max(0,e-int(26*kk)):e,x].mean(0);hc[e:lim,x]=src
b=cv2.GaussianBlur(hc,(0,0),9*kk);yy,xx=np.mgrid[0:HH,0:HH]/kk
org=cv2.imread('../ejri/assets/seddik_head_c.jpg').astype('f4');ms=cv2.GaussianBlur((((org.mean(2)<70)|(yy>395))&(yy>250)&(yy<500)&~((xx<95)&(yy>366))).astype('f4'),(0,0),4*kk)[...,None]
rn=np.random.default_rng(1).normal(0,2.2,(HH,HH,1));hc=np.where((yy>250)[...,None],hc*(1-ms)+(b+rn)*ms,hc)
cv2.imwrite('assets/seddik_head_c.jpg',hc.clip(0,255).astype('u1'),[1,92])
json.dump(O,open('assets/seddik.json','w'),separators=(',',':'))
# textures : à partir de la version 1024
T=cv2.imread('assets/y_arafet_body_c.jpg').astype('f4');H=T.shape[0];k=H/620
print(T.shape)
Y,X=np.mgrid[0:H,0:H]/k
L=T.mean(2);hsv=cv2.cvtColor(T.astype('u1'),cv2.COLOR_BGR2HSV)
def soft(m,r=1.2):return cv2.GaussianBlur(m.astype('f4'),(0,0),r)[...,None]
out=T.copy()
# peau : teinte du visage
hd=cv2.imread('../ejri/assets/seddik_head_c.jpg').astype('f4');q=hd.shape[0]/620;ref=hd[int(330*q):int(350*q),int(200*q):int(400*q)].reshape(-1,3).mean(0);print('peau',ref)
arm=((Y>290)&((X<205)|(X>415)))&~((X>150)&(X<470)&(Y>430)) ;arm|=(Y>180)&(Y<385)&(((X>222)&(X<272))|((X>345)&(X<400)))&(hsv[...,1]<150)
sk=L[arm&(L>60)].mean();g=(L/sk)
det=g-cv2.GaussianBlur(g,(0,0),14);skin=(g+det*.55)[...,None]*ref*np.array([1.16,1.10,1.10]);am=soft(arm);out=out*(1-am)+skin*am
# short noir
top=(Y<120)&((X<190)|(X>430));l0=(L/205)
sh_=(l0[...,None]**1.25)*np.array([44,40,40]);m=soft(top);out=out*(1-m)+sh_*m
# collant de compression
leg=(Y>=118)&(Y<300)&((X<190)|(X>430))&~arm;d2=L-cv2.GaussianBlur(L,(0,0),10)
tg=np.clip(26+d2*.35+((X*k).astype(int)%4==0)*2.5,0,70)[...,None]*np.array([1.06,1,1]);m=soft(leg);out=out*(1-m)+tg*m
for cx in(95,531):
    m=soft((abs(X-cx)<5)&(Y<268));out=out*(1-m)+np.array([44,30,226])*(.55+.45*np.clip(l0,0,1.1))[...,None]*m
    m=soft((abs(abs(X-cx)-7.5)<1.3)&(Y<268));out=out*(1-m)+np.array([236,236,238.])*(.6+.4*np.clip(l0,0,1.1))[...,None]*m
# débardeur
tank=(X>200)&(X<420)&(Y<525)&~arm;f=L/L[(X>240)&(X<380)&(Y>60)&(Y<170)].mean();f=cv2.GaussianBlur(L,(0,0),1)/cv2.GaussianBlur(L,(0,0),22);f=np.clip(f,.55,1.3)
rd=f[...,None]*np.array([40,22,206]);inner=(((X-310)/72)**2+((Y-0)/182)**2<1)|(((X-310)/72)**2+((Y-525)/187)**2<1)
rd=np.where(inner[...,None],f[...,None]*np.array([36,30,30]),rd)
edge=cv2.Canny((inner*255).astype('u1'),50,150);edge=cv2.dilate(edge,np.ones((3,3)))>0;rd=np.where(edge[...,None],np.array([235,235,238.])*f[...,None],rd)
# liseré des emmanchures
hole=cv2.dilate(arm.astype('u1'),np.ones((9,9)))>0
rd=np.where((hole&tank)[...,None],np.array([236,236,238.])*f[...,None],rd)
m=soft(tank,.9);out=out*(1-m)+rd*m
img=Image.new('L',(H,H),0);D=ImageDraw.Draw(img)
from fontTools.ttLib import TTFont
def ttf(p,o):
    t=TTFont(p);t.flavor=None;t.save(o);return o
fs=ttf('assets/fonts/spray.woff2','/tmp/spray.ttf');fl=ttf('assets/fonts/lalezar-latin.woff2','/tmp/lal.ttf')
def text(t,cx,cy,sz,f,rot):
    im=Image.new('L',(H,H),0);ImageDraw.Draw(im).text((H/2,H/2),t,font=ImageFont.truetype(f,int(sz*k)),fill=255,anchor='mm');im=im.rotate(rot);img.paste(255,(int((cx-310)*k),int((cy-310)*k)),im)
text('B13',310,92,50,fs,180);text('SEDDIK',310,134,24,fl,180);text('B13',310,430,52,fs,0)
tm=np.array(img).astype('f4')[...,None]/255*.95;out=out*(1-tm)+np.array([240,240,242.])*f[...,None]*tm
# mitaines de parkour et genouilleres
for x0,x1 in((0,205),(415,620)):
    q0=(X>x0)&(X<x1)&~((X>150)&(X<470));m=soft((Y>=520)&(Y<566)&q0,1.0);out=out*(1-m)+(np.array([34,30,30.])*np.clip(l0,.5,1.2)[...,None]+6)*m
    m=soft((Y>=563)&(Y<568)&q0,.8);out=out*(1-m)+np.array([40,22,206.])*m
for cx in(40,150,470,585):
    m=soft((((X-cx)/26)**2+((Y-196)/22)**2<1),1.4);pad=(58+16*np.sin(Y*1.5))[...,None]*np.array([1.05,1,1]);out=out*(1-m)+pad*m
# mitaines / bandages rouges au poignet
for x0,x1 in((0,205),(415,620)):
    m=soft((Y>498)&(Y<520)&(X>x0)&(X<x1)&~((X>150)&(X<470)));out=out*(1-m)+(np.array([40,22,196.])*(.75+.25*np.sin(Y*2.2))[...,None])*m
cv2.imwrite('assets/seddik_body_c.jpg',out.clip(0,255).astype('u1'),[1,92]);import shutil;shutil.copy('assets/y_arafet_body_n.jpg','assets/seddik_body_n.jpg')
cv2.imwrite('/tmp/t.jpg',cv2.resize(out.clip(0,255).astype('u1'),(700,700)))
