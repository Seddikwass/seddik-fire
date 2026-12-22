import sys,os
cid=sys.argv[1];os.chdir('/home/claude/chars/'+cid);sys.path.insert(0,'/home/claude/chars');sys.path.insert(0,'/home/claude/fbx') if 0 else None
from anims import *
shR=lambda P:P.childpos(IDX['Spine2'],IDX['RightArm']);shL=lambda P:P.childpos(IDX['Spine2'],IDX['LeftArm'])
k=H/180. if H>100 else H/1.8/100
nv=lambda a:np.asarray(a,float)/np.linalg.norm(a)
def mk(mode):
    sp={};sp['root']=np.array([0,-1.2*k,0.]);legs(sp,np.array([14*k,FOOT_Y,7*k]),np.array([-13*k,FOOT_Y,-3*k]));st={}
    if mode=='garde':
        d=nv((.66,-.50,.40));RH=lambda P:shR(P)+np.array([5,-39,21])*k;LHs=lambda P:RH(P)+d*30*k+np.array([0,-1.0,1])*k
        ik(sp,'RightArm','RightForeArm','RightHand',RH,(-1,-.35,-.55),LEN['RA'],LEN['RF']);ik(sp,'LeftArm','LeftForeArm','LeftHand',LHs,(1,-.5,-.2),LEN['LA'],LEN['LF']);lean(sp,1,twist=6)
    else:
        d=nv((.42,.88,.12));RH=lambda P:shR(P)+np.array([-13,43,13])*k
        ik(sp,'RightArm','RightForeArm','RightHand',RH,(-1,-.1,-.1),LEN['RA'],LEN['RF']);ik(sp,'LeftArm','LeftForeArm','LeftHand',lambda P:shL(P)+np.array([17,34,12])*k,(1,-.3,-.1),LEN['LA'],LEN['LF']);lean(sp,-6,twist=4)
    for S in('Right','Left'):
        for fi in('Thumb','Index','Middle','Ring','Pinky'):
            for j in(1,2,3):
                n='%sHand%s%d'%(S,fi,j);ch='%sHand%s%d'%(S,fi,j+1)
                if n not in IDX or ch not in IDX:continue
                def f(P,i,S=S,ch=ch,fi=fi,j=j):
                    p=jpos(P.cur[i]);v=P.childpos(i,IDX[ch])-p
                    if np.linalg.norm(v)<1e-6:return
                    hnd=jpos(P.cur[IDX[S+'Hand']]);fa=hnd-jpos(P.cur[IDX[S+'ForeArm']]);tgt=(-nv(fa)*.8+(np.array([.6,0,.8]) if S=='Right' and mode=='garde' else np.array([-.5,0,-.6]) if mode=='garde' else np.array([.8 if S=='Right' else -.8,0,.5])))
                    ax=np.cross(v,tgt)
                    if np.linalg.norm(ax)<1e-6:return
                    P.apply(i,axang(ax,.45 if fi=='Thumb' else .85))
                sp[n]=f
    P=build(sp);vs,nm=skin(P);r=jpos(P.cur[IDX['RightHand']]);fa=nv(r-jpos(P.cur[IDX['RightForeArm']]));return vs,r+fa*7*k,d
A=mk('garde');B=mk('win');cpi=tri_cp.reshape(-1,3);T=np.asarray(TEX)
np.savez('/tmp/chr_%s.npz'%cid,g=A[0],gr=A[1],gd=A[2],w=B[0],wr=B[1],wd=B[2],tri=cpi,uv=np.asarray(UV)[np.asarray(UVI).reshape(-1)],m=np.asarray(tri_m).reshape(-1),tex=T,k=k)
print(cid,A[0].min(0),A[0].max(0),k,T.shape,len(cpi))
