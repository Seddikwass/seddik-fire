import numpy as np,sys
sys.path.insert(0,'/home/claude/anims')
import animload as AL
from pose import *
def orth(R):
    U,_,Vt=np.linalg.svd(R);return U@Vt
F=np.diag([-1.,1,1])
def mirname(n):return n.replace('Left','#').replace('Right','Left').replace('#','Right')
class Clip:
    def __init__(s,path,mirror=False,t0=0,t1=None,inplace=True):
        s.A=AL.load(path);s.mirror=mirror;s.t0=t0;s.t1=t1 if t1 is not None else s.A['tmax']
        cn=s.A['cn'];s.A['cn']={};B=AL.globals_at(s.A,0);s.A['cn']=cn;s.B={n:orth(m[:3,:3]) for n,m in B.items()}
        hb=B['Hips'][:3,3];s.hipsY=hb[1]
        g0=AL.globals_at(s.A,s.t0);g1=AL.globals_at(s.A,s.t1);s.h0=g0['Hips'][:3,3];s.h1=g1['Hips'][:3,3];s.inplace=inplace
    def pose(s,u):
        """u dans [0,1] -> Pose du personnage courant"""
        t=s.t0+(s.t1-s.t0)*u;G=AL.globals_at(s.A,t)
        D={}
        for n,m in G.items():
            if n not in s.B:continue
            D[n]=orth(m[:3,:3])@s.B[n].T
        if s.mirror:D={mirname(n):F@d@F for n,d in D.items()}
        hp=G['Hips'][:3,3].copy()
        if s.inplace:hp[[0,2]]-=s.h0[[0,2]]+(s.h1[[0,2]]-s.h0[[0,2]])*u
        if s.mirror:hp[0]=-hp[0]
        sc=jpos(BIND[IDX['Hips']])[1]/s.hipsY;hp=hp*sc
        P=Pose()
        for i in range(len(order)):
            n=NM[i];Bc=BIND[i];d=D.get(n)
            p=PAR[i]
            if p<0 or n=='Hips':
                Rm=(d if d is not None else np.eye(3))@Bc[:3,:3];pos=hp if n=='Hips' else Bc[:3,3]
            else:
                Mp=P.cur[p];dp=Mp[:3,:3]@np.linalg.inv(BIND[p][:3,:3])
                pos=Mp[:3,3]+dp@(Bc[:3,3]-BIND[p][:3,3])
                Rm=(d@Bc[:3,:3]) if d is not None else dp@Bc[:3,:3]
            M=np.eye(4);M[:3,:3]=Rm;M[:3,3]=pos;P.cur[i]=M
        return P
