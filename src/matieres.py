# Matieres du jeu : photos Poly Haven (CC0) -> couleur + relief 1024, teinte recalee sur l'ancienne pour garder les couleurs des villes
import cv2,numpy as np
D='/tmp/d2/';O='/home/claude/b13/assets/';N=1024
def rd(n,t):
    i=cv2.imread(f'{D}{n}_{t}.jpg');return None if i is None else cv2.resize(i,(N,N),interpolation=cv2.INTER_AREA).astype(np.float32)/255
def flat(c,k,s=90):
    # retire les grandes taches : la photo se repete sans motif visible
    p=cv2.copyMakeBorder(c,200,200,200,200,cv2.BORDER_WRAP);b=cv2.GaussianBlur(p,(0,0),s)[200:-200,200:-200];return c*(1-k+k*c.mean((0,1))/np.maximum(b,.02))
def sharp(c,k=.6):
    b=cv2.GaussianBlur(cv2.copyMakeBorder(c,8,8,8,8,cv2.BORDER_WRAP),(0,0),1.1)[8:-8,8:-8];return np.clip(c+(c-b)*k,0,1)
PN=dict(plaster=512,sand=512,asphalt=512,bark=512,wood=512,tom=768)
def out(k,c,mean,n,ns=1,ao=None,aok=.7,cont=1,desat=0,qn=80,qc=80):
    if ao is not None:c=c*(1-aok+aok*ao)
    m=c.mean((0,1));c=m+(c-m)*cont;l=c.mean(2,keepdims=True);c=c+(l-c)*desat
    m=c.mean((0,1));c=c*(np.array(mean[::-1],np.float32)/255/m);c=sharp(np.clip(c,0,1))
    cv2.imwrite(f'{O}{k}_c.jpg',(c*255).astype(np.uint8),[1,qc]);q_=PN.get(k,1024);n=cv2.resize(n,(q_,q_),interpolation=cv2.INTER_AREA);v=n[...,::-1]*2-1;v[...,:2]*=ns;v/=np.linalg.norm(v,axis=2,keepdims=True);cv2.imwrite(f'{O}{k}_n.jpg',((v[...,::-1]*.5+.5)*255).astype(np.uint8),[1,qn])
def m0(k):
    import os;f=f'/tmp/mat0/{k}_c.jpg';return cv2.imread(f).astype(np.float32).mean((0,1))[::-1]
R=lambda n:rd(n,'diff')
pl=flat(R('white_plaster_02'),.75);pp=flat(R('painted_plaster_wall'),.6);g=lambda c:c/c.mean((0,1))
c=(g(pl)*.45+g(pp)*.55)*.7;out('plaster',c,m0('plaster')*1.05,rd('white_plaster_02','nor_gl'),1.0,rd('white_plaster_02','ao'),.5,.62,.6)
for k,s,ns,co,ds,fl,mu in(('tom','brown_floor_tiles',1.1,1.1,.0,.5,(1.02,1.16,1.22)),('dalle','floor_tiles_02',1.1,1.1,.1,.45,1.12),('stone','sandstone_blocks_05',1.0,.95,.15,.4,1.22),('pave','pavement_01',1.0,1.1,.1,.4,1.3),('sand','aerial_beach_01',1.0,1.2,.2,.5,1.03),('asphalt','asphalt_04',.8,1.2,.2,.5,1.0),('wood','brown_planks_03',1.0,1.1,.3,.2,1.1),('bark','palm_bark',1.0,1.2,.2,.3,1.0)):
    c=flat(R(s),fl);out(k,c,m0(k)*np.array(mu),rd(s,'nor_gl'),ns,rd(s,'ao'),.75,co,ds)
# Tozeur : on garde le motif tunisien de brique, avec le grain d'une vraie pierre
b=cv2.imread('/tmp/mat0/brick_c.jpg').astype(np.float32)/255;s=R('dense_sand');s=s/cv2.GaussianBlur(s,(0,0),12);b=np.clip(b*(.35+.65*s)*1.03,0,1);cv2.imwrite(O+'brick_c.jpg',(sharp(b)*255).astype(np.uint8),[1,88])
