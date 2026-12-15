import pickle,numpy as np,math
TS=46186158000
def load(path):
    top=pickle.load(open(path,'rb'));T={n[0]:n for n in top};objs=T['Objects'][2]
    byid={o[1][0]:o for o in objs};conns=[c[1] for c in T['Connections'][2]]
    ch=lambda n,nm:[c for c in n[2] if c[0]==nm]
    def P70(n):
        d={}
        for p in (ch(n,'Properties70')[0][2] if ch(n,'Properties70') else []):d[p[1][0]]=p[1][4:]
        return d
    models={o[1][0]:o for o in objs if o[0]=='Model'}
    name={i:o[1][1].split('\x00')[0].split(':')[-1] for i,o in models.items()}
    parent={c[1]:c[2] for c in conns if c[0]=='OO' and c[1] in models and c[2] in models}
    props={i:P70(o) for i,o in models.items()}
    # curve nodes
    cn={}  # bone -> {'T':{x:(t,v)},...}
    for c in conns:
        if c[0]=='OP' and c[2] in models and byid.get(c[1],('',))[0]=='AnimationCurveNode':
            key={'Lcl Translation':'T','Lcl Rotation':'R','Lcl Scaling':'S'}.get(c[3])
            if not key:continue
            node=c[1];d={}
            for c2 in conns:
                if c2[0]=='OP' and c2[2]==node and byid.get(c2[1],('',))[0]=='AnimationCurve':
                    cv=byid[c2[1]];t=ch(cv,'KeyTime')[0][1][0]/TS;v=ch(cv,'KeyValueFloat')[0][1][0]
                    d[c2[3][-1]]=(t,v)
            cn.setdefault(c[2],{})[key]=d
    posem={}
    for po in [o for o in objs if o[0]=='Pose']:
        for pn in ch(po,'PoseNode'):posem[ch(pn,'Node')[0][1][0]]=ch(pn,'Matrix')[0][1][0].reshape(4,4).T
    bindn={name[b]:posem[b] for b in models if b in posem}
    tmax=max(max(a[0][-1] for a in d.values()) for b in cn.values() for d in b.values())
    return dict(name=name,parent=parent,props=props,cn=cn,tmax=tmax,models=list(models),bind=bindn)
def eul(r,order=0):
    x,y,z=[math.radians(a) for a in r]
    cx,sx,cy,sy,cz,sz=math.cos(x),math.sin(x),math.cos(y),math.sin(y),math.cos(z),math.sin(z)
    Rx=np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]]);Ry=np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]]);Rz=np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
    return Rz@Ry@Rx
def local(A,b,t):
    p=A['props'][b];c=A['cn'].get(b,{})
    def val(k,pk,dflt):
        base=list(p.get(pk,dflt))[:3];base=[float(x) for x in base]
        if k in c:
            for i,ax in enumerate('XYZ'):
                if ax in c[k]:
                    ts,vs=c[k][ax];base[i]=float(np.interp(t,ts,vs))
        return base
    Tr=val('T','Lcl Translation',[0,0,0]);Ro=val('R','Lcl Rotation',[0,0,0]);Sc=val('S','Lcl Scaling',[1,1,1])
    pre=[float(x) for x in list(p.get('PreRotation',[0,0,0]))[:3]];post=[float(x) for x in list(p.get('PostRotation',[0,0,0]))[:3]]
    R=eul(pre)@eul(Ro)@np.linalg.inv(eul(post))
    M=np.eye(4);M[:3,:3]=R*np.array(Sc)[None,:];M[:3,3]=Tr;return M
def globals_at(A,t):
    G={};done=set()
    def g(b):
        if b in G:return G[b]
        L=local(A,b,t);G[b]=g(A['parent'][b])@L if b in A['parent'] else L;return G[b]
    for b in A['models']:g(b)
    return {A['name'][b]:m for b,m in G.items()}
if __name__=='__main__':
    import sys
    for f in sys.argv[1:]:
        A=load(f);g0=globals_at(A,0);g1=globals_at(A,A['tmax'])
        print(f,'dur %.2f'%A['tmax'],'hips0',np.round(g0['Hips'][:3,3],1),'hips1',np.round(g1['Hips'][:3,3],1),'head0',np.round(g0['Head'][:3,3],1))
