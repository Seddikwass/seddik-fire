import pickle,numpy as np,ctypes,math
from PIL import Image
R=pickle.load(open('rig.pkl','rb'));globals().update(R)
TEX=np.ascontiguousarray(np.load('tex.npy'))
import os;lib=ctypes.CDLL(os.path.join(os.path.dirname(os.path.abspath(__file__)),'rast.so'))
fp=ctypes.POINTER(ctypes.c_float)
BIND=[bind[b] for b in order];PAR=[order.index(parent[b]) if b in parent else -1 for b in order]
NM=[name[b] for b in order];IDX={n:i for i,n in enumerate(NM)}
INVB=[np.linalg.inv(m) for m in BIND]
KIDS={i:[j for j,p in enumerate(PAR) if p==i] for i in range(len(order))}
def jpos(M):return M[:3,3]
def rot_to(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);c=np.dot(a,b)
    if c<-.9999:
        ax=np.cross(a,[1,0,0]);ax=ax if np.linalg.norm(ax)>1e-3 else np.cross(a,[0,1,0]);return axang(ax,math.pi)
    vx=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+vx+vx@vx/(1+c)
def axang(ax,t):
    ax=np.asarray(ax,float);ax/=np.linalg.norm(ax);x,y,z=ax;c,s=math.cos(t),math.sin(t);C=1-c
    return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
class Pose:
    def __init__(s,root=np.zeros(3)):
        s.cur=[None]*len(order);s.root=root
    def rest(s,i):
        p=PAR[i]
        if p<0:M=BIND[i].copy();M[:3,3]+=s.root;return M
        return s.cur[p]@INVB[p]@BIND[i]
    def apply(s,i,Rm):
        M=s.cur[i];j=jpos(M).copy();A=np.eye(4);A[:3,:3]=Rm;T1=np.eye(4);T1[:3,3]=j;T2=np.eye(4);T2[:3,3]=-j;s.cur[i]=T1@A@T2@M
    def childpos(s,i,ci):return jpos(s.cur[i]@INVB[i]@BIND[ci])
def build(spec):
    """spec(P,i,name) called for each bone in order after its rest transform is set"""
    P=Pose(spec.get('root',np.zeros(3)) if isinstance(spec,dict) else np.zeros(3))
    for i in range(len(order)):
        P.cur[i]=P.rest(i)
        f=spec.get(NM[i]) if isinstance(spec,dict) else None
        if f:f(P,i)
    return P
def aim(target_dir,child):
    def f(P,i):
        c=IDX[child];d=P.childpos(i,c)-jpos(P.cur[i]);P.apply(i,rot_to(d,np.asarray(target_dir,float)))
    return f
def aimpt(getpt,child):
    def f(P,i):
        c=IDX[child];j=jpos(P.cur[i]);d=P.childpos(i,c)-j;P.apply(i,rot_to(d,getpt(P)-j))
    return f
def worldrot(Rm):
    def f(P,i):P.apply(i,Rm)
    return f
def skin(P):
    S=np.stack([P.cur[i]@INVB[i] for i in range(len(order))])
    Vh=np.c_[V,np.ones(len(V))]
    out=np.zeros((len(V),3));nm=np.zeros((len(V),3,3))
    for j in range(4):
        Mj=S[I[:,j]];w=W[:,j][:,None]
        out+=w*np.einsum('nij,nj->ni',Mj,Vh)[:,:3];nm+=w[:,:,None]*Mj[:,:3,:3]
    return out,nm
def render(P,view='top',size=160,span=.76,ss=3,center=(0,0),light=(.35,1,-.25),yaw=0):
    vs,nm=skin(P);Mm=H/1.8
    cpi=tri_cp.reshape(-1)
    pv=vs[cpi];nn=np.einsum('nij,nj->ni',nm[cpi],NRM[NI.reshape(-1)]);uv=UV[UVI.reshape(-1)]
    S=size*ss;sc=S/2/(span*Mm)
    if view=='top':
        sx=S/2+(pv[:,2]-center[1])*sc;sy=S/2-(pv[:,0]-center[0])*sc;z=pv[:,1];hg=np.clip(pv[:,1]/H,0,1)
    else:
        c,s=math.cos(yaw),math.sin(yaw);x=pv[:,0]*c+pv[:,2]*s;zz=-pv[:,0]*s+pv[:,2]*c
        sx=S/2+x*sc;sy=S*0.53-(pv[:,1]-H*.5)*sc;z=zz;hg=np.clip(pv[:,1]/H,0,1)
        nn=np.c_[nn[:,0]*c+nn[:,2]*s,nn[:,1],-nn[:,0]*s+nn[:,2]*c]
    C=np.c_[sx,sy,z,uv,nn,hg].astype(np.float32);C=np.ascontiguousarray(C)
    zb=np.zeros(S*S,np.float32);out=np.zeros(S*S*4,np.float32)
    L=np.array(light,float);L/=np.linalg.norm(L)
    lib.render(len(tri_m),C.ctypes.data_as(fp),np.ascontiguousarray(tri_m).ctypes.data_as(ctypes.POINTER(ctypes.c_int)),TEX.ctypes.data_as(ctypes.POINTER(ctypes.c_ubyte)),1024,TEX.shape[0],S,S,zb.ctypes.data_as(fp),out.ctypes.data_as(fp),ctypes.c_float(L[0]),ctypes.c_float(L[1]),ctypes.c_float(L[2]))
    o=out.reshape(S,S,4);o=o.reshape(size,ss,size,ss,4).mean((1,3))
    a=o[...,3:4];rgb=np.where(a>0,o[...,:3]/np.maximum(a,1e-6),0)
    img=np.concatenate([np.clip(rgb,0,1),a],-1)
    return Image.fromarray((img*255).astype(np.uint8),'RGBA'),P
def hands(P):
    Mm=H/1.8;r=jpos(P.cur[IDX['RightHand']]);l=jpos(P.cur[IDX['LeftHand']])
    f=lambda p:[round(p[2]/Mm*48,1),round(-p[0]/Mm*48,1)]
    return f(r)+f(l)
if __name__=='__main__':
    P=build({});im,_=render(P,'top',320,1.0);im.save('t_top.png')
    im,_=render(P,'front',320,1.05);im.save('t_front.png')
    for n in ['Hips','LeftArm','LeftForeArm','LeftHand','RightArm','Head','LeftUpLeg','LeftFoot']:print(n,np.round(jpos(P.cur[IDX[n]]),1))
