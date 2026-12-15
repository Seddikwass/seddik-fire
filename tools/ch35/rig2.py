import pickle,numpy as np,io,sys
from PIL import Image
k=sys.argv[1]
top=pickle.load(open(k+'/tree.pkl','rb'));T={n[0]:n for n in top};objs=T['Objects'][2]
byid={o[1][0]:o for o in objs};conns=[c[1] for c in T['Connections'][2]]
ch=lambda n,name:[c for c in n[2] if c[0]==name]
def P70(n):
    d={}
    for p in (ch(n,'Properties70')[0][2] if ch(n,'Properties70') else []):d[p[1][0]]=p[1][4:]
    return d
models={o[1][0]:o for o in objs if o[0]=='Model' and o[1][2]=='LimbNode'}
name={i:o[1][1].split('\x00')[0].split(':')[-1] for i,o in models.items()}
parent={c[1]:c[2] for c in conns if c[0]=='OO' and c[1] in models and c[2] in models}
posem={}
for po in [o for o in objs if o[0]=='Pose']:
    for pn in ch(po,'PoseNode'):posem[ch(pn,'Node')[0][1][0]]=ch(pn,'Matrix')[0][1][0].reshape(4,4).T
bind={b:posem[b] for b in models if b in posem}
# textures
TEXL=[];texidx={}
def mat_tex(mid):
    for c in conns:
        if c[0]=='OP' and c[2]==mid and c[3]=='DiffuseColor' and byid.get(c[1],('',))[0]=='Texture':
            tx=byid[c[1]]
            for c2 in conns:
                if c2[0]=='OO' and c2[2]==tx[1][0] and byid.get(c2[1],('',))[0]=='Video':
                    v=byid[c2[1]];cont=[x for x in v[2] if x[0]=='Content']
                    if cont and cont[0][1] and len(cont[0][1][0])>100:
                        key=c2[1]
                        if key not in texidx:
                            im=Image.open(io.BytesIO(cont[0][1][0])).convert('RGB').resize((1024,1024),Image.LANCZOS);texidx[key]=len(TEXL);TEXL.append(np.asarray(im))
                        return texidx[key]
    # couleur unie
    col=P70(byid[mid]).get('DiffuseColor') or P70(byid[mid]).get('Diffuse') or [.6,.6,.6]
    key=('c',tuple(round(float(x),3) for x in col[:3]))
    if key not in texidx:texidx[key]=len(TEXL);TEXL.append(np.full((1024,1024,3),[int(255*min(1,float(x))) for x in col[:3]],np.uint8))
    return texidx[key]
Vall=[];UV=[];NRM=[];tri_cp=[];tri_k=[];tri_m=[];W=[];I=[];off_cp=0;off_k=0;off_uv=0
infl_all=[]
for g in [o for o in objs if o[0]=='Geometry' and o[1][2]=='Mesh']:
    gid=g[1][0];mm=[c[2] for c in conns if c[0]=='OO' and c[1]==gid and c[2] in byid and byid[c[2]][0]=='Model'];mm=mm[0]
    M=posem.get(mm)
    if M is None:M=np.eye(4)
    V=ch(g,'Vertices')[0][1][0].reshape(-1,3).astype(np.float64);V=(np.c_[V,np.ones(len(V))]@M.T)[:,:3]
    PVI=ch(g,'PolygonVertexIndex')[0][1][0]
    uvl=ch(g,'LayerElementUV')[0];uv=ch(uvl,'UV')[0][1][0].reshape(-1,2);uvmap=ch(uvl,'MappingInformationType')[0][1][0];uvref=ch(uvl,'ReferenceInformationType')[0][1][0]
    uvi=ch(uvl,'UVIndex')[0][1][0] if ch(uvl,'UVIndex') else None
    nl=ch(g,'LayerElementNormal')[0];nr=ch(nl,'Normals')[0][1][0].reshape(-1,3);nmap=ch(nl,'MappingInformationType')[0][1][0]
    nr=nr@M[:3,:3].T;nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-9
    mats=[c[1] for c in conns if c[0]=='OO' and c[2]==mm and byid.get(c[1],('',))[0]=='Material']
    mt=[mat_tex(m) for m in mats] or [0]
    ml=ch(g,'LayerElementMaterial');MP=ch(ml[0],'Materials')[0][1][0] if ml else np.zeros(1,int)
    # par sommet de polygone
    cps=np.where(PVI<0,~PVI,PVI);nk=len(PVI)
    if uvmap=='ByPolygonVertex':uvk=uvi if (uvref=='IndexToDirect' and uvi is not None) else np.arange(nk)
    else:uvk=uvi[cps] if (uvref=='IndexToDirect' and uvi is not None) else cps
    nk_idx=np.arange(nk) if nmap=='ByPolygonVertex' else cps
    UV.append(uv);NRM.append(nr)
    ks=[];pi=0
    for kk,v in enumerate(PVI):
        ks.append(kk)
        if v<0:
            for j in range(1,len(ks)-1):
                a,b_,c_=ks[0],ks[j],ks[j+1];tri_cp.append([cps[a]+off_cp,cps[b_]+off_cp,cps[c_]+off_cp]);tri_k.append([(uvk[a]+off_uv,nk_idx[a]+off_k),(uvk[b_]+off_uv,nk_idx[b_]+off_k),(uvk[c_]+off_uv,nk_idx[c_]+off_k)])
                tri_m.append(mt[min(len(mt)-1,int(MP[pi] if len(MP)>1 else MP[0]))])
            ks=[];pi+=1
    # skin
    infl=[[] for _ in range(len(V))]
    for c in conns:
        if c[0]=='OO' and c[2]==gid and byid.get(c[1],('',))[0]=='Deformer':
            skin=c[1]
            for c2 in conns:
                if c2[0]=='OO' and c2[2]==skin and byid.get(c2[1],('',))[0]=='Deformer':
                    cl=byid[c2[1]];bone=[c3[1] for c3 in conns if c3[0]=='OO' and c3[2]==c2[1] and c3[1] in models]
                    if not bone or not ch(cl,'Indexes'):continue
                    b=bone[0];bind.setdefault(b,ch(cl,'TransformLink')[0][1][0].reshape(4,4).T)
                    for a,w in zip(ch(cl,'Indexes')[0][1][0],ch(cl,'Weights')[0][1][0]):infl[a].append((w,b))
    infl_all+=infl;Vall.append(V);off_cp+=len(V);off_k+=len(nr);off_uv+=len(uv)
V=np.concatenate(Vall);UV=np.concatenate(UV);NRM=np.concatenate(NRM)
order=[];seen=set()
def visit(b):
    if b in seen:return
    if b in parent:visit(parent[b])
    seen.add(b);order.append(b)
for b in models:visit(b)
order=[b for b in order if b in bind]
BI={b:i for i,b in enumerate(order)}
# os sans bind : ignorer
Wt=np.zeros((len(V),4));It=np.zeros((len(V),4),int);hips=[b for b in order if name[b]=='Hips'][0]
for v,L in enumerate(infl_all):
    L=[x for x in L if x[1] in BI];L.sort(key=lambda t:-t[0]);L=L[:4];s=sum(w for w,_ in L)
    if not L:Wt[v,0]=1;It[v,0]=BI[hips];continue
    for j,(w,b) in enumerate(L):Wt[v,j]=w/s;It[v,j]=BI[b]
# normalisation à 180 de haut, pieds à 0
ymin=V[:,1].min();H=V[:,1].max()-ymin;s=180/H
Sc=np.eye(4);Sc[:3,:3]*=s;Sc[1,3]=-ymin*s
V=(np.c_[V,np.ones(len(V))]@Sc.T)[:,:3]
for b in bind:bind[b]=Sc@bind[b]
hx,hz=bind[hips][0,3],bind[hips][2,3]
for b in bind:bind[b][0,3]-=hx;bind[b][2,3]-=hz
V[:,0]-=hx;V[:,2]-=hz
tri_k=np.array(tri_k)  # (n,3,2)
pickle.dump(dict(V=V,UV=UV,UVI=tri_k[:,:,0],NRM=NRM,NI=tri_k[:,:,1],tri_cp=np.array(tri_cp),tri_m=np.array(tri_m,dtype=np.int32),W=Wt,I=It,order=order,parent=parent,bind=bind,name=name,H=180.0),open(k+'/rig.pkl','wb'))
np.save(k+'/tex.npy',np.stack(TEXL))
print(k,'V',len(V),'tris',len(tri_m),'tex',len(TEXL),'bones',len(order),'scale',round(s,3))
