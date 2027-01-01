import numpy as np, json
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter, map_coordinates
def caps(P,a,b,ra,rb):
    a,b=np.array(a,float),np.array(b,float);d=b-a;t=np.clip(((P-a)@d)/(d@d),0,1)
    return np.linalg.norm(P-a-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t)
def ell(P,c,r,rx=0,ry=0,rz=0):
    q=P-np.array(c,float)
    for ax,an in((1,-ry),(0,-rx),(2,-rz)):
        if an:
            i,j=[(1,2),(2,0),(0,1)][ax];ca,sa=np.cos(an),np.sin(an);q=q.copy();u,v=q[...,i].copy(),q[...,j].copy();q[...,i]=ca*u-sa*v;q[...,j]=sa*u+ca*v
    r=np.array(r,float);k0=np.linalg.norm(q/r,axis=-1);k1=np.linalg.norm(q/r**2,axis=-1)+1e-9;return k0*(k0-1)/k1
def smin(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def build(name,parts,lo,hi,res,sym,amp,sk,nb,wk=.05):
    ax=[np.arange(l,h,res) for l,h in zip(lo,hi)];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1)
    def field(P):
        D=None;per=np.full(P.shape[:-1]+(nb,),9.)
        for b,k,f in parts:
            for s in((1,-1) if sym.get(b) is not None else (1,)):
                Q=P if s==1 else P*np.array([-1,1,1]);d=f(Q);bb=b if s==1 else sym[b]
                per[...,bb]=np.minimum(per[...,bb],d);D=d if D is None else smin(D,d,k)
        return D,per
    D,_=field(G);rng=np.random.default_rng(3)
    n=sum(gaussian_filter(rng.standard_normal(D.shape),s)*s**1.5*w for s,w in((1.1,.7),(3,.6)));D=D+n/np.std(n)*amp
    v,f,nn,_=marching_cubes(D,0,spacing=(res,)*3);v=v+np.array(lo);f=f[:,::-1]
    g=np.stack(np.gradient(D,res),-1);idx=((v-np.array(lo))/res).T;N=np.stack([map_coordinates(g[...,i],idx,order=1) for i in range(3)],-1);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
    a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]]
    if (np.cross(b-a,c-a)*N[f[:,0]]).sum()<0:f=f[:,::-1]
    _,per=field(v);w=np.exp(-np.maximum(per-per.min(1,keepdims=True),0)/wk);o=np.argsort(-w,1)[:,:4];ww=np.take_along_axis(w,o,1);ww[ww<.03]=0;ww/=ww.sum(1,keepdims=True)
    json.dump(dict(p=v.round(4).ravel().tolist(),n=N.round(3).ravel().tolist(),i=f.ravel().tolist(),j=o.ravel().tolist(),w=ww.round(3).ravel().tolist()),open(name,'w'));print(name,len(v),len(f),v.min(0),v.max(0))
E_=[ # elephant : garrot ~2.05 m, tete vers +z
 (0,.2,lambda P:ell(P,(0,1.42,-.25),(.56,.60,.95))),(0,.2,lambda P:ell(P,(0,1.52,.45),(.47,.52,.55))),(0,.2,lambda P:ell(P,(0,1.5,-.85),(.47,.5,.5))),
 (1,.2,lambda P:ell(P,(0,1.72,1.18),(.33,.40,.36))),(1,.12,lambda P:ell(P,(0,1.98,1.08),(.24,.18,.24))),(1,.1,lambda P:ell(P,(0,1.42,1.28),(.22,.22,.24))),(1,.06,lambda P:ell(P,(0,1.2,1.25),(.10,.10,.17))),
 (1,.06,lambda P:ell(P,(.17,1.50,1.44),(.10,.17,.10))),
 (2,.1,lambda P:caps(P,(0,1.55,1.44),(0,1.24,1.60),.165,.135)),(3,.04,lambda P:caps(P,(0,1.24,1.60),(0,.94,1.66),.135,.112)),(4,.03,lambda P:caps(P,(0,.94,1.66),(0,.66,1.66),.112,.092)),(5,.03,lambda P:caps(P,(0,.66,1.66),(0,.42,1.70),.092,.075)),(6,.03,lambda P:caps(P,(0,.42,1.70),(0,.27,1.82),.075,.062)),
 (7,.05,lambda P:ell(P,(.56,1.66,.98),(.40,.50,.035),0,.55,.12)),(7,.05,lambda P:ell(P,(.52,1.36,1.0),(.24,.36,.032),0,.55,-.2)),
 (9,.14,lambda P:caps(P,(.27,1.35,.52),(.27,.78,.55),.27,.185)),(10,.06,lambda P:caps(P,(.27,.78,.55),(.27,.16,.52),.165,.155)),(10,.05,lambda P:ell(P,(.27,.09,.54),(.19,.11,.20))),
 (13,.16,lambda P:caps(P,(.26,1.3,-.9),(.26,.80,-.82),.33,.20)),(14,.06,lambda P:caps(P,(.26,.80,-.82),(.26,.16,-.98),.175,.15)),(14,.05,lambda P:ell(P,(.26,.09,-.96),(.18,.11,.19))),
 (17,.05,lambda P:caps(P,(0,1.62,-1.30),(0,.95,-1.42),.05,.028)),(17,.03,lambda P:ell(P,(0,.85,-1.42),(.05,.13,.05)))]
build('eleph.json',E_,(-1.15,-.05,-1.6),(1.15,2.3,2.0),.027,{7:8,9:11,10:12,13:15,14:16},.0035,None,18)
H=[(0,.12,lambda P:ell(P,(0,1.18,-.05),(.27,.30,.62))),(0,.12,lambda P:ell(P,(0,1.24,.42),(.24,.32,.32))),(0,.12,lambda P:ell(P,(0,1.26,-.52),(.28,.31,.36))),
 (1,.14,lambda P:caps(P,(0,1.34,.55),(0,1.80,.98),.20,.115)),(1,.1,lambda P:ell(P,(0,1.55,.70),(.11,.32,.19),.75)),
 (2,.06,lambda P:ell(P,(0,1.84,1.08),(.10,.13,.17))),(2,.05,lambda P:caps(P,(0,1.82,1.10),(0,1.56,1.42),.10,.062)),(2,.03,lambda P:ell(P,(0,1.54,1.44),(.06,.065,.075))),(2,.02,lambda P:caps(P,(.055,1.94,1.0),(.07,2.06,1.0),.035,.012)),
 (1,.03,lambda P:ell(P,(0,1.72,.66),(.03,.34,.10),.75)),
 (3,.1,lambda P:caps(P,(.14,1.12,.46),(.14,.80,.50),.13,.085)),(3,.05,lambda P:caps(P,(.14,.80,.50),(.14,.56,.48),.085,.055)),(4,.03,lambda P:caps(P,(.14,.56,.48),(.14,.20,.47),.052,.038)),(5,.03,lambda P:caps(P,(.14,.20,.47),(.14,.05,.53),.045,.065)),
 (9,.12,lambda P:caps(P,(.15,1.16,-.60),(.15,.84,-.52),.20,.115)),(9,.05,lambda P:caps(P,(.15,.84,-.52),(.15,.60,-.72),.11,.055)),(10,.03,lambda P:caps(P,(.15,.60,-.72),(.15,.22,-.74),.055,.04)),(11,.03,lambda P:caps(P,(.15,.22,-.74),(.15,.05,-.68),.045,.065)),
 (15,.05,lambda P:caps(P,(0,1.42,-.84),(0,1.05,-1.06),.055,.085)),(15,.04,lambda P:caps(P,(0,1.05,-1.06),(0,.62,-1.10),.085,.03))]
build('horse.json',H,(-.45,-.05,-1.3),(.45,2.2,1.7),.021,{3:6,4:7,5:8,9:12,10:13,11:14},.0012,None,16,.035)
