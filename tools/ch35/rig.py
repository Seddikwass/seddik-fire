import pickle,numpy as np,io,ctypes
from PIL import Image
top=pickle.load(open('tree.pkl','rb'));T={n[0]:n for n in top};objs=T['Objects'][2]
byid={o[1][0]:o for o in objs};conns=[k[1] for k in T['Connections'][2]]
ch=lambda n,name:[k for k in n[2] if k[0]==name]
geo=[o for o in objs if o[0]=='Geometry'][0]
V=ch(geo,'Vertices')[0][1][0].reshape(-1,3).astype(np.float64)
PVI=ch(geo,'PolygonVertexIndex')[0][1][0]
uvl=ch(geo,'LayerElementUV')[0];UV=ch(uvl,'UV')[0][1][0].reshape(-1,2);UVI=ch(uvl,'UVIndex')[0][1][0]
NRM=ch(ch(geo,'LayerElementNormal')[0],'Normals')[0][1][0].reshape(-1,3)
MATP=ch(ch(geo,'LayerElementMaterial')[0],'Materials')[0][1][0]
meshm=[o for o in objs if o[0]=='Model' and o[1][2]=='Mesh'][0][1][0]
matorder=[byid[c[1]][1][1].split('\x00')[0] for c in conns if c[0]=='OO' and c[2]==meshm and byid.get(c[1],('',))[0]=='Material']
mat2tex={}
for c in conns:
    if c[0]=='OP' and c[3]=='DiffuseColor':
        fn=[k for k in byid[c[1]][2] if k[0]=='RelativeFilename'][0][1][0].split('/')[-1];mat2tex[byid[c[2]][1][1].split('\x00')[0]]=fn
TEXF=[mat2tex[m] for m in matorder]
# triangles
tri_cp=[];tri_k=[];tri_m=[];poly=[];pi=0;ks=[]
for k,v in enumerate(PVI):
    end=v<0;cp=~v if end else v;ks.append((cp,k))
    if end:
        for j in range(1,len(ks)-1):tri_cp.append([ks[0][0],ks[j][0],ks[j+1][0]]);tri_k.append([ks[0][1],ks[j][1],ks[j+1][1]]);tri_m.append(MATP[pi] if len(MATP)>1 else MATP[0])
        ks=[];pi+=1
tri_cp=np.array(tri_cp);tri_k=np.array(tri_k);tri_m=np.array(tri_m,dtype=np.int32)
# bones
models={o[1][0]:o for o in objs if o[0]=='Model' and o[1][2]=='LimbNode'}
name={i:o[1][1].split('\x00')[0].replace('mixamorig:','') for i,o in models.items()}
parent={}
for c in conns:
    if c[0]=='OO' and c[1] in models and c[2] in models:parent[c[1]]=c[2]
pose=[o for o in objs if o[0]=='Pose'][0]
bind={}
for pn in ch(pose,'PoseNode'):
    nid=ch(pn,'Node')[0][1][0];M=ch(pn,'Matrix')[0][1][0].reshape(4,4).T
    if nid in models:bind[nid]=M
# clusters
W=np.zeros((len(V),4));I=np.zeros((len(V),4),dtype=int);
infl=[[] for _ in range(len(V))]
for c in conns:
    if c[0]=='OO' and c[1] in models and byid.get(c[2],('',))[0]=='Deformer':
        cl=byid[c[2]];idx=ch(cl,'Indexes');
        if not idx:continue
        TL=ch(cl,'TransformLink')[0][1][0].reshape(4,4).T;bind[c[1]]=TL
        for a,w in zip(idx[0][1][0],ch(cl,'Weights')[0][1][0]):infl[a].append((w,c[1]))
order=[];seen=set()
def visit(b):
    if b in seen:return
    if b in parent:visit(parent[b])
    seen.add(b);order.append(b)
for b in models:visit(b)
BI={b:i for i,b in enumerate(order)}
for v,L in enumerate(infl):
    L.sort(reverse=True);L=L[:4];s=sum(w for w,_ in L) or 1
    for j,(w,b) in enumerate(L):W[v,j]=w/s;I[v,j]=BI[b]
byname={name[b]:b for b in order}
kids={b:[c for c in order if parent.get(c)==b] for b in order}
H=V[:,1].max()-V[:,1].min();Mm=H/1.8
print('tris',len(tri_cp),'bones',len(order),'tex',TEXF,'H',H)
pickle.dump(dict(V=V,UV=UV,UVI=UVI,NRM=NRM,tri_cp=tri_cp,tri_k=tri_k,tri_m=tri_m,W=W,I=I,order=order,parent=parent,bind=bind,name=name,TEXF=TEXF,H=H),open('rig.pkl','wb'))
# textures 1024
texs=[]
for f in TEXF:
    o=[o for o in objs if o[0]=='Video' and [k for k in o[2] if k[0]=='Filename'][0][1][0].endswith(f)][0]
    im=Image.open(io.BytesIO([k for k in o[2] if k[0]=='Content'][0][1][0])).convert('RGB').resize((1024,1024),Image.LANCZOS)
    texs.append(np.asarray(im))
np.save('tex.npy',np.stack(texs))
