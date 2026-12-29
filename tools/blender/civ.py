# v4.12 — habitants : vrais personnages articules, sans arme. python3 civ.py Classe
import sys
_s=open('/home/claude/bl/mo.py').read();exec(_s[:_s.index("if __name__=='__main__':")])
A={};HF=.62;sd_=sum(map(ord,cid))%7/7
def bras(sp,sw=0,dr=0,h=None,yaw=0,pit=4,head=0,tt=0):# bras le long du corps, balance opposee aux jambes
    for b,k in(('Spine',.3),('Spine1',.36),('Spine2',.34)):addf(sp,b,worldrot(axang(Y,math.radians(yaw*k))@axang(X,math.radians(pit*k))))
    addf(sp,'Neck',worldrot(axang(Y,math.radians(head*.4))));addf(sp,'Head',worldrot(axang(Y,math.radians(head*.6))@axang(X,math.radians(tt))))
    for S,sd in(('Right',-1),('Left',1)):
        z=sw*sd;t=(np.array([sd*25,88+abs(z)*.22,3+z]) if h is None else np.array(h[S],float))+sp.get('root',np.zeros(3))
        ik(sp,S+'Arm',S+'ForeArm',S+'Hand',t,(sd*.35,-.2,-1) if h is None else (sd*1,-.7,-.3),LEN[S[0]+'A'],LEN[S[0]+'F'])
    fingers(sp);sp['_g']=None;return sp
def marche(t):s=math.sin(2*math.pi*t+math.pi/2);sp=legcyc(t,1.16,.6,8);return bras(sp,-21*s,yaw=5*s,head=-5*s)
A['walk']=('F',8,1,1,HF,marche)
def pose(t):sp=legstand();return bras(sp,h=dict(Right=(-9,104,25),Left=(7,103,27)) if sd_>.4 else dict(Right=(-24,90,6),Left=(8,112,26)),head=9*(sd_-.5),tt=5)
A['stand']=('F',1,0,1,HF,pose)
def assis(t):
    sp={'root':np.array([0,-46.,-16])};legs(sp,np.array([14,FOOT_Y,26.]),np.array([-14,FOOT_Y,22.]),pole=(0,1,.5));H_=dict(Right=(-13,112,30),Left=(15,108,26)) if t<.5 else dict(Right=(-10,146,24),Left=(16,106,24));return bras(sp,h=H_,pit=8,head=10 if t<.5 else -14,tt=6)
A['sit']=('F',2,0,1,HF,assis)
Mm=H/1.8;out=[];meta={}
for n,(la,nf,lo,du,h,f) in A.items():
    for k in range(nf):
        r=f(k/nf if lo else k/max(1,nf-1));P=build({a:b for a,b in r.items() if a[0]!='_'});vs,_=skin(P);out.append(np.asarray(vs).astype(np.float32))
    meta[n]=dict(la=la,n=nf,half=h*48)
np.savez('/tmp/civ_%s.npz'%cid,v=np.stack(out),tri=np.asarray(tri_cp).reshape(-1,3),low=lower_tris(),uv=np.asarray(UV)[np.asarray(UVI).reshape(-1)],m=np.asarray(tri_m).reshape(-1),tex=np.asarray(TEX),k=Mm/100);json.dump(meta,open('/tmp/civ_%s.json'%cid,'w'));print(cid,len(out))
