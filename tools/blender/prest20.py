# v4.13 — toits des maisons de chaque region et etals des souks, refaits : chaux, zellige, mergoum tisse, toiles, objets de terrasse. python3 prest20.py all|noms spp
import sys,random,math,numpy as np
from PIL import Image
T20=open('prest14.py').read();A20=T20.index("for k in range(8):\n    if want('vi%d'%k):maison(k)");B20=T20.index("for k in range(9):\n    if want('et%d'%k):etal(k)")
_c=T20[:A20]+T20[A20:B20].split('\n',2)[2]
_c=_c.replace("exec(_h)","exec(_h.replace('.replace(\"(.16,.12,.085,1)\",\"(.20,.17,.15,1)\")','.replace(\"(.16,.12,.085,1)\",\"(.44,.40,.37,1)\").replace(\"(.40,.33,.26,1)\",\"(.80,.76,.71,1)\")'))",1)
_c=_c.replace('(.42,h-.2,.10)','(.42,h+.03,.096)')
exec(_c)
_TU=tuf
def tuf(x,y,z,r,m,n=60,s=.07):_TU(x,y,z,r,m,int(n*2.3),s*.62)
G=np.random.default_rng(5)
def nz(w,h,s):# bruit doux
    a=(G.random((max(2,h//s),max(2,w//s)))*255).astype('uint8');return np.asarray(Image.fromarray(a).resize((w,h),Image.BICUBIC)).astype('float32')/255
def rgb(c):return np.array([c>>16&255,c>>8&255,c&255],'float32')
def tex_zel(p,cs,n=8):# zellige : etoile a huit branches, joints, carreaux inegaux
    T=128;S=T*n;y,x=np.mgrid[0:S,0:S];u=(x%T)/T*2-1;v=(y%T)/T*2-1;im=np.zeros((S,S,3),'float32')+rgb(cs[0]);a,b=np.abs(u),np.abs(v)
    st=np.maximum(np.minimum(np.maximum(a,b)/.62,(a+b)/.88),0);im[st<1]=rgb(cs[1]);im[(st>.93)&(st<1.03)]=rgb(cs[2]);im[st<.52]=rgb(cs[3]);im[np.hypot(u,v)<.17]=rgb(cs[2]);c=np.hypot(1-a,1-b);im[c<.36]=rgb(cs[3]);im[c<.18]=rgb(cs[1])
    j=(x//T*7+y//T*13)%17/17;im*=(.9+.14*j)[...,None];im*=(.86+.22*nz(S,S,14))[...,None];g=(np.maximum(a,b)>.965);im[g]=im[g]*.25+np.array([120,112,100])*.75
    Image.fromarray(np.clip(im,0,255).astype('uint8')).save(p)
def tex_tap(p,cs,W=720,H=1100,s=0):# mergoum : bandes de losanges, crochets, trame de laine
    y,x=np.mgrid[0:H,0:W].astype('float32');B=rgb(cs[0]);im=np.zeros((H,W,3),'float32')+B;q=8;X=(x//q)*q;Y=(y//q)*q
    hb=[90,40,170,40,120,40][s%3:]+[90,40,170,40,120,40][:s%3];y0=60;i=0
    while y0<H-60:
        h=hb[i%6];m=(Y>=y0)&(Y<y0+h);c=(cs[1+i%4] if h>50 else cs[(i//2)%2*3+1]);im[m]=rgb(c)
        if h>50:
            P=h*1.0;u=np.abs((X%P)/P*2-1);v=np.abs((Y-y0)/h*2-1);d=u+v
            im[m&(d<.94)]=rgb(cs[(i+2)%5]);im[m&(d<.70)]=rgb(cs[(i+3)%5]);im[m&(d<.44)]=rgb(cs[(i+1)%5]);im[m&(d<.18)]=rgb(cs[4])
        else:
            k=((X//(q*2)+(Y-y0)//q)%4);im[m&(k==0)]=rgb(cs[4]);im[m&(np.abs(Y-y0-h/2)>h/2-q)]=rgb(cs[3])
        y0+=h;i+=1
    e=(x<26)|(x>W-26);im[e]=rgb(cs[2]);e2=((x<26)|(x>W-26))&(((Y//(q*2))%2)==0);im[e2]=rgb(cs[4])
    im*=(.80+.12*((x%4)<2)+.12*((y%5)<3))[...,None];im*=(.80+.34*nz(W,H,60))[...,None];im*=(.9+.2*G.random((H,W)))[...,None];Image.fromarray(np.clip(im,0,255).astype('uint8')).save(p)
tex_zel('/tmp/zb.png',(0xf1ece0,0x1f5fae,0xe8e2d2,0xd9a032));tex_zel('/tmp/zv.png',(0xefe8d6,0x1f7a56,0xece4d0,0xc98f2c));tex_zel('/tmp/zm.png',(0xece2cc,0x2c6f9e,0xf2ece0,0x1f7a56))
for i,c in enumerate(((0x8e1c22,0x1d2b52,0xc98a28,0xe6d8b8,0xefe4cc),(0x233a66,0x9c2a24,0xd39a3a,0x2c6a50,0xefe4cc),(0x6e2030,0xc8602e,0x24406a,0xd9a640,0xf0e6d0))):tex_tap('/tmp/tp%d.png'%i,c,s=i)
def imat(n,p,rough=.4,coat=0,bump=.25,sc_=(1,1)):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;L=nt.links;b=nt.nodes['Principled BSDF'];t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(p);uv=nt.nodes.new('ShaderNodeUVMap');L.new(uv.outputs[0],t.inputs[0]);ao=nt.nodes.new('ShaderNodeAmbientOcclusion');ao.samples=8;ao.inputs['Distance'].default_value=.8;L.new(t.outputs[0],ao.inputs['Color']);x=nt.nodes.new('ShaderNodeMixRGB');x.inputs[0].default_value=.5;L.new(t.outputs[0],x.inputs[1]);L.new(ao.outputs[0],x.inputs[2]);L.new(x.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=rough;b.inputs['Coat Weight'].default_value=coat
    bw=nt.nodes.new('ShaderNodeRGBToBW');L.new(t.outputs[0],bw.inputs[0]);bp=nt.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.01;L.new(bw.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal']);return m
ZEL={zb:imat('zelb','/tmp/zb.png',.22,.5),zv:imat('zelv','/tmp/zv.png',.22,.5),zj:imat('zelm','/tmp/zm.png',.22,.5)};TPS=[imat('tap%d'%i,'/tmp/tp%d.png'%i,.95,0,.9) for i in range(3)]
def nappe(x,y,z,w,h,a,m,ru=1,rv=1,f=lambda u,v:0,nu=24,nv=24):# plan ondule avec UV
    c,s=math.cos(a),math.sin(a);V=[];F=[]
    for j in range(nv+1):
        for i in range(nu+1):p,q=(i/nu-.5)*w,(j/nv-.5)*h;V.append((x+p*c-q*s,y+p*s+q*c,z+f(p,q)))
    for j in range(nv):
        for i in range(nu):k=j*(nu+1)+i;F.append((k,k+1,k+nu+2,k+nu+1))
    o=mesh(V,F,m,None,True);uv=o.data.uv_layers.new(name='UVMap')
    for p in o.data.polygons:
        for li in p.loop_indices:vi=o.data.loops[li].vertex_index;uv.data[li].uv=((vi%(nu+1))/nu*ru,(vi//(nu+1))/nv*rv)
    return o
def zellige(x0,y0,x1,y1,z,m,st=.42):nappe((x0+x1)/2,(y0+y1)/2,z,x1-x0,y1-y0,0,ZEL[m],(x1-x0)/st/8,(y1-y0)/st/8,nu=1,nv=1)
def tapis(x,y,z,w,h,a=0,s=0):
    ph=U_(0,6);rot=w>h;W_,H_=(h,w) if rot else (w,h);aa=a+(math.pi/2 if rot else 0);f=lambda p,q:.018+.012*math.sin(p*3.1+ph)*math.sin(q*2.3+ph)+(.03*max(0,abs(p)/(W_/2)-.86)*7 if ph>3 else 0)
    nappe(x,y,z+.01,W_,H_,aa,TPS[s%3],1,1,f,40,60);c,q=math.cos(aa),math.sin(aa);V=[];F=[]
    for s_ in(-1,1):
        for i in range(int(W_/.045)):
            p=-W_/2+(i+.5)*.045;d=U_(.10,.17);t=U_(-.03,.03);k=len(V)
            for pp,qq in((p-.013,H_/2),(p+.013,H_/2),(p+.008+t,H_/2+d),(p-.008+t,H_/2+d)):qq*=s_;V.append((x+pp*c-qq*q,y+pp*q+qq*c,z+.02))
            F.append((k,k+1,k+2,k+3))
    mesh(V,F,rgm[1])
_COUR=cour
def cour(x0,y0,x1,y1,z,ms,mur,st=.36,f=None,g=None):
    k=next((m for m in ms if m in ZEL),None)
    if k is None:return _COUR(x0,y0,x1,y1,z,ms,mur,st,f or (lambda i,j:(i+j)%2),g)
    _COUR(x0,y0,x1,y1,z,[mbr],mur,9,lambda i,j:0,g);zellige(x0+.02,y0+.02,x1-.02,y1-.02,.13,k)
_SOL=sol
def sol(x0,y0,x1,y1,z,st,ms,f=None):
    k=next((m for m in ms if m in ZEL),None)
    if k is None:return _SOL(x0,y0,x1,y1,z,st,ms,f or (lambda i,j:(i+j)%2))
    zellige(x0,y0,x1,y1,z+.015,k,.5);para_=[((x0+x1)/2,y0,x1-x0,.08),((x0+x1)/2,y1,x1-x0,.08)];[box((a,b,z+.01),(c,d,.05),mbr,bv=.01) for a,b,c,d in para_]
# --- matieres
def chaux(m,c,c2,fis=.55,rel=.35):# enduit a la chaux : passes de taloche, fines fissures, coulures legeres
    nt=m.node_tree;L=nt.links;nt.nodes.clear();out=nt.nodes.new('ShaderNodeOutputMaterial');b=nt.nodes.new('ShaderNodeBsdfPrincipled');L.new(b.outputs[0],out.inputs[0]);b.inputs['Roughness'].default_value=.92;ge=nt.nodes.new('ShaderNodeNewGeometry')
    def N(sc,det=8,ro=.6,vec=None):n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=det;n.inputs['Roughness'].default_value=ro;L.new(vec or ge.outputs['Position'],n.inputs['Vector']);return n
    def R(s,p0,p1,c0,c1):r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=p0;e[1].position=p1;e[0].color=c0;e[1].color=c1;L.new(s,r.inputs[0]);return r.outputs[0]
    def X(t,f,a,q):x=nt.nodes.new('ShaderNodeMixRGB');x.blend_type=t;x.inputs[0].default_value=f;L.new(a,x.inputs[1]);L.new(q,x.inputs[2]);return x.outputs[0]
    w=(1,1,1,1);col=R(N(.9,10,.62).outputs[0],.34,.66,hexc(c2),hexc(c));col=X('MULTIPLY',.75,col,R(N(9,8,.7).outputs[0],.30,.62,(.80,.77,.72,1),w))
    mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(5,.7,.7);L.new(ge.outputs['Position'],mp.inputs[0]);col=X('MULTIPLY',.5,col,R(N(1,8,.6,mp.outputs[0]).outputs[0],.36,.52,(.76,.71,.63,1),w))
    ds=N(1.6,5,.6);ad=nt.nodes.new('ShaderNodeVectorMath');ad.operation='ADD';L.new(ge.outputs['Position'],ad.inputs[0]);L.new(ds.outputs['Color'],ad.inputs[1]);vo=nt.nodes.new('ShaderNodeTexVoronoi');vo.feature='DISTANCE_TO_EDGE';vo.inputs['Scale'].default_value=.62;L.new(ad.outputs[0],vo.inputs['Vector']);cr=R(vo.outputs['Distance'],.004,.011,(.45,.40,.34,1),w);mk=R(N(.7,3).outputs[0],.50,.56,(0,0,0,1),w);x=nt.nodes.new('ShaderNodeMixRGB');L.new(mk,x.inputs[0]);x.inputs[1].default_value=w;L.new(cr,x.inputs[2]);col=X('MULTIPLY',fis,col,x.outputs[0])
    ao=nt.nodes.new('ShaderNodeAmbientOcclusion');ao.samples=10;ao.inputs['Distance'].default_value=.9;col=X('MULTIPLY',.8,col,R(ao.outputs['AO'],.30,.92,(.50,.45,.40,1),w));L.new(col,b.inputs['Base Color'])
    n1,n2=N(2.6,6,.5),N(34,6,.6);h=nt.nodes.new('ShaderNodeMath');h.operation='MULTIPLY_ADD';L.new(n2.outputs[0],h.inputs[0]);h.inputs[1].default_value=.16;L.new(n1.outputs[0],h.inputs[2]);bp=nt.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=rel;bp.inputs['Distance'].default_value=.10;L.new(h.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
for m,c,c2 in((blc,0xece8de,0xd6cfc0),(ivo,0xe6d8b6,0xcbb88e),(bc,0xe6ddca,0xc8bca2),(bc2,0xd6cbb4,0xb4a688),(och,0xcfa066,0xa87c48),(oc2,0xb98c54,0x916a3c)):chaux(m,c,c2)
chaux(blv,0x2a66ac,0x1c4c88,.3,.25);chaux(vrt,0x2c7c58,0x1d5a40,.3,.25)
def toile(m,c):# toile tissee, un peu passee
    nt=m.node_tree;L=nt.links;nt.nodes.clear();out=nt.nodes.new('ShaderNodeOutputMaterial');b=nt.nodes.new('ShaderNodeBsdfPrincipled');b.inputs['Roughness'].default_value=.88;tr=nt.nodes.new('ShaderNodeBsdfTranslucent');mx=nt.nodes.new('ShaderNodeMixShader');mx.inputs[0].default_value=.22;L.new(b.outputs[0],mx.inputs[1]);L.new(tr.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],out.inputs[0]);tr.inputs[0].default_value=hexc(c)
    ge=nt.nodes.new('ShaderNodeNewGeometry');n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;n.inputs['Detail'].default_value=8;L.new(ge.outputs['Position'],n.inputs['Vector']);r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.3;e[1].position=.68;h=hexc(c);e[0].color=(h[0]*.72,h[1]*.72,h[2]*.72,1);e[1].color=h;L.new(n.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Base Color'])
    wv=nt.nodes.new('ShaderNodeTexNoise');wv.inputs['Scale'].default_value=85;L.new(ge.outputs['Position'],wv.inputs['Vector']);bp=nt.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.35;bp.inputs['Distance'].default_value=.01;L.new(wv.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal'])
for m,c in zip(toi,(0xb3242a,0xece4d2,0x2a62a4,0xd4952e,0x2a7550)):toile(m,c)
tl=[bpy.data.materials.new('tl%d'%i) for i in range(6)]
for m,c in zip(tl,(0xf0ebdf,0xa83038,0x2f64a0,0xd8a840,0x5e8c68,0x7c8fa8)):m.use_nodes=True;toile(m,c)
def fruit(m,c,dv=.06,coat=.3):# chaque fruit a sa teinte
    nt=m.node_tree;L=nt.links;nt.nodes.clear();out=nt.nodes.new('ShaderNodeOutputMaterial');b=nt.nodes.new('ShaderNodeBsdfPrincipled');L.new(b.outputs[0],out.inputs[0]);b.inputs['Roughness'].default_value=.38;b.inputs['Coat Weight'].default_value=coat;oi=nt.nodes.new('ShaderNodeObjectInfo');hs=nt.nodes.new('ShaderNodeHueSaturation');hs.inputs['Color'].default_value=hexc(c)
    a=nt.nodes.new('ShaderNodeMapRange');a.inputs[3].default_value=.5-dv;a.inputs[4].default_value=.5+dv;L.new(oi.outputs['Random'],a.inputs[0]);L.new(a.outputs[0],hs.inputs['Hue']);a=nt.nodes.new('ShaderNodeMapRange');a.inputs[3].default_value=.7;a.inputs[4].default_value=1.25;L.new(oi.outputs['Random'],a.inputs[0]);L.new(a.outputs[0],hs.inputs['Value']);L.new(hs.outputs[0],b.inputs['Base Color'])
for m,c in zip(fr,(0xb8261c,0xdf7d1c,0x6a8e34,0xd8b83a,0x55264a,0x35672e,0xc85460)):fruit(m,c,.03)
fruit(ora,0xe07a18,.02)
mel=bpy.data.materials.new('mel');mel.use_nodes=True
def _mel():
    nt=mel.node_tree;L=nt.links;b=nt.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=.35;b.inputs['Coat Weight'].default_value=.3;tc_=nt.nodes.new('ShaderNodeTexCoord');se=nt.nodes.new('ShaderNodeSeparateXYZ');L.new(tc_.outputs['Object'],se.inputs[0]);at=nt.nodes.new('ShaderNodeMath');at.operation='ARCTAN2';L.new(se.outputs['Y'],at.inputs[0]);L.new(se.outputs['Z'],at.inputs[1]);n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=4;n.inputs['Detail'].default_value=4;L.new(tc_.outputs['Object'],n.inputs['Vector']);ma=nt.nodes.new('ShaderNodeMath');ma.operation='MULTIPLY_ADD';L.new(n.outputs[0],ma.inputs[0]);ma.inputs[1].default_value=.9;L.new(at.outputs[0],ma.inputs[2]);si_=nt.nodes.new('ShaderNodeMath');si_.operation='MULTIPLY';L.new(ma.outputs[0],si_.inputs[0]);si_.inputs[1].default_value=11;s2=nt.nodes.new('ShaderNodeMath');s2.operation='SINE';L.new(si_.outputs[0],s2.inputs[0]);r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.30;e[1].position=.62;e[0].color=hexc(0x7ba04a);e[1].color=hexc(0x24481f);L.new(s2.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Base Color'])
_mel()
pvc=mat('pvc20',0xe9e7e0,.45,var=.12,vs=4,c2=0xc9c4b6);acr=mat('acr20',0x9aa0a4,.35,.8,bump=.1,bs=30);vsol=mat('vsol20',0x0c1c34,.08,.2,coat=1);beto=mat('beto20',0xa29a8c,.95,bump=.6,bs=16,var=.3,vs=3,c2=0x7c7466);cab=mat('cab20',0x1a1a1c,.7);rgaz=mat('rgaz20',0x3a78b4,.4,.3,coat=.3)
# --- objets de terrasse
def parab(x,y,z,a=0,r=.52):
    cyl((x,y,z),(x,y,z+.5),.03,.03,acr,n=10);box((x,y,z+.02),(.4,.4,.05),beto,bv=.01);V=[(0,0,0)];F=[];K,N=8,40
    for i in range(1,K+1):
        for j in range(N):u=i/K*r;V.append((u*math.cos(j/N*math.tau),u*math.sin(j/N*math.tau),u*u*.55))
    F=[(0,1+j,1+(j+1)%N) for j in range(N)]+[(1+i*N+j,1+(i+1)*N+j,1+(i+1)*N+(j+1)%N,1+i*N+(j+1)%N) for i in range(K-1) for j in range(N)]
    o=mesh(V,F,pvc,None,True);o.location=(x,y,z+.62);o.rotation_euler=(.75,0,a);d=Vector((0,0,.62));d.rotate(Euler((.75,0,a)));p=Vector((x,y,z+.62));e=Vector((0,-r,.14));e.rotate(Euler((.75,0,a)));cyl(p+e,p+d,.012,.012,acr,n=8);sph(p+d,(.05,.05,.07),cab,n=12)
def citer(x,y,z,m=None):
    [box((x+s*.42,y,z+.16),(.16,1.0,.32),beto,bv=.02) for s in(-1,1)];m=m or pvc;cyl((x-.75,y,z+.78),(x+.75,y,z+.78),.46,.46,m,n=40);[torus((x-.6+i*.24,y,z+.78),.462,.022,m,rot=(0,math.pi/2,0),a=40,b=8) for i in range(6)];[sph((x+s*.75,y,z+.78),(.12,.46,.46),m,n=28) for s in(-1,1)];cyl((x,y,z+1.2),(x,y,z+1.30),.17,.17,blv,n=24);cyl((x+.55,y-.46,z+.5),(x+.55,y-.75,z+.06),.022,.022,acr,n=8)
def chauf(x,y,z,a=0):
    g=empty('chf',(x,y,z),a);[box((s*.34,-.12,.42),(.62,1.25,.06),acr,g,(.42,0,0),.01) for s in(-1,1)];[box((s*.34,-.135,.452),(.56,1.18,.02),vsol,g,(.42,0,0),.004) for s in(-1,1)];cyl((-.68,.56,.86),(.68,.56,.86),.21,.21,acr,g,n=32);[cyl((s*.68,.56,.86),(s*.72,.56,.86),.21,.17,pvc,g,n=28) for s in(-1,1)];[cyl((s*.6,.5,0),(s*.6,.52,.7),.02,.02,acr,g,n=8) for s in(-1,1)]
def clim(x,y,z,a=0):
    g=empty('cl',(x,y,z),a);box((0,0,.34),(.92,.40,.62),pvc,g,bv=.03);box((0,0,.03),(.8,.34,.05),beto,g,bv=.01);cyl((-.13,-.2,.34),(-.13,-.212,.34),.24,.24,cab,g,n=30);[torus((-.13,-.215,.34),.05+i*.045,.006,pvc,g,(math.pi/2,0,0),24,5) for i in range(5)]
def chaise(x,y,z,a,m):
    g=empty('chs',(x,y,z),a);box((0,0,.42),(.44,.42,.035),m,g,bv=.012);box((0,.21,.66),(.42,.03,.42),m,g,(.12,0,0),.012);[box((s*.23,.0,.60),(.035,.38,.03),m,g,bv=.01) for s in(-1,1)];[cyl((s*.19,t*.18,.42),(s*.23,t*.22,0),.02,.018,m,g,n=8) for s in(-1,1) for t in(-1,1)]
def gazb(x,y,z):cyl((x,y,z),(x,y,z+.42),.15,.15,rgaz,n=26);sph((x,y,z+.42),(.15,.15,.09),rgaz,n=26);torus((x,y,z+.53),.08,.012,rgaz,a=20,b=6);cyl((x,y,z+.48),(x,y,z+.55),.03,.02,lai,n=10)
def cable(P,z):[cyl((a[0],a[1],z),(b[0],b[1],z),.014,.014,cab,n=6) for a,b in zip(P,P[1:])]
def bric(x,y,z):[box((x+(i%4)*.22-.33+U_(-.02,.02),y+(i//4%3)*.13,z+.06+.11*(i//12)),(.20,.11,.10),bq,None,(0,0,U_(-.06,.06)),.008) for i in range(20)]
def linge(x0,x1,y,z):
    for x in(x0,x1):cyl((x,y,z),(x,y,z+1.35),.028,.025,boi_,n=8);cyl((x,y-.0,z+1.3),(x,y+.0,z+1.36),.05,.05,boi_,n=8)
    N=22;P=[(x0+(x1-x0)*i/N,y,z+1.32-.12*math.sin(math.pi*i/N)) for i in range(N+1)];[cyl(a,b,.009,.009,cab,n=5) for a,b in zip(P,P[1:])]
    x=x0+.18;k=rr.randrange(6)
    while x<x1-.45:
        w=U_(.38,.72);h=U_(.55,.95);V=[];F=[];nu,nv=16,12;ph=U_(0,6);lean=U_(.6,.95)
        for j in range(nv+1):
            for i in range(nu+1):
                u,v=i/nu,j/nv;xx=x+u*w*(1-.05*v);zl=z+1.32-.12*math.sin(math.pi*(xx-x0)/(x1-x0));fo=.045*v*math.sin(u*9+ph)+.02*math.sin(u*17+ph*2)*v;V.append((xx+.02*math.sin(v*5+ph),y-lean*h*v*.75+fo,zl-h*v*.72+fo*.6))
        for j in range(nv):
            for i in range(nu):q=j*(nu+1)+i;F.append((q,q+1,q+nu+2,q+nu+1))
        o=mesh(V,F,tl[k%6],None,True)
        if k%3!=1:
            o.data.materials.append(tl[(k+3)%6 if k%6 else 1])
            for p in o.data.polygons:
                if (p.index//nu) in((1,2,9,10) if k%2 else (10,)):p.material_index=1
        k+=1+rr.randrange(3);x+=w+.10
def paras(x,y,z,r=1.15,a=2,b=1):
    N=64;K=6;V=[(x,y,z+1.72)];F=[]
    for i in range(1,K+1):
        t=i/K
        for j in range(N):q=j/N*math.tau;s=abs(math.sin(q*4));V.append((x+r*t*math.cos(q)*(1-.05*s*t),y+r*t*math.sin(q)*(1-.05*s*t),z+1.72-.46*t**1.25-.05*s*t))
    F=[(0,1+j,1+(j+1)%N) for j in range(N)]+[(1+i*N+j,1+(i+1)*N+j,1+(i+1)*N+(j+1)%N,1+i*N+(j+1)%N) for i in range(K-1) for j in range(N)];o=mesh(V,F,toi[a],None,True);o.data.materials.append(toi[b])
    for i,p in enumerate(o.data.polygons):
        if ((i%N)//8)%2:p.material_index=1
    cyl((x,y,z),(x,y,z+1.8),.03,.025,boi_,n=10);sph((x,y,z+1.8),(.05,.05,.07),boi_,n=12)
_TR=toitr
def toitr(cx,cy,w,h,z,H,*a,**k):
    f=min(w,h)/2;q=((cx-w/2+f,cy),(cx+w/2-f,cy)) if w>=h else ((cx,cy-h/2+f),(cx,cy+h/2-f));V=[(cx-w/2,cy-h/2,z),(cx+w/2,cy-h/2,z),(cx+w/2,cy+h/2,z),(cx-w/2,cy+h/2,z),(*q[0],z+H),(*q[1],z+H)]
    mesh(V,[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)] if w>=h else [(0,1,4),(1,2,5,4),(2,3,5),(3,0,4,5)],tui);_TR(cx,cy,w,h,z,H,*a,**k)
for n_,c,c2 in(('trg',0xb4583a,0x84392a),('tui',0xc07048,0x92492e)):
    m=mat(n_,c);
    for nd in m.node_tree.nodes:
        if nd.type=='VALTORGB' and abs(nd.color_ramp.elements[0].position-.36)<.01:nd.color_ramp.elements[0].color=hexc(c2);nd.color_ramp.elements[1].color=hexc(c)
# --- maisons : meme plan, objets en plus
M20_=T20[T20.index("def maison(k):"):A20]
M20_=M20_[:M20_.index("        for i in range(16):# parasol raye")]+"        paras(-1.6,-.6,.93)\n"+M20_[M20_.index("        cyl((-1.6,-.6,.9),(-1.6,-.6,2.65)"):].replace("cyl((-1.6,-.6,.9),(-1.6,-.6,2.65),.03,.03,boi_,n=8);","",1)
i=M20_.index("        cyl((-.4,0,.1),(-.4,0,2.1),.16,.13,boi_,n=10)");j=M20_.index("        [jar(-1.6+i*.5,1.1,.1,.75)",i);M20_=M20_[:i]+"        g=palm((-.4,0,.1),1.9,seed=4,nf=30,L=1.75);flush()\n"+M20_[j:]
M20_=M20_.replace("cour(*T,.7,[mbr],blc,.5)","cour(*T,.7,[mbr],blc,.5,None,blc)")
M20_=M20_.replace("cour(*T,.8,[sab],brk[1],.6)","cour(*T,.8,[sab],brk[1],.6,None,brk[2])").replace("cour(*T,.8,[sto4,bc2],sto4,.5,lambda i,j:(i*3+j)%2)","cour(*T,.8,[sto4,bc2],sto4,.5,lambda i,j:(i*3+j)%2,sto4)")
M20_=M20_.replace("    flush();rend('vi%d'%k,10.4,8.4,60)","    divers(k);flush();rend('vi%d'%k,10.4,8.4,104)")
def divers(k):
    if k==0:citer(.2,-2.95,.9);chauf(2.0,-2.75,.9);parab(-1.45,-3.1,.9,.6);clim(4.25,1.4,.9,1.57);cable([(-1.45,-3.1),(-1.45,-2.3),(-4.5,-3.5)],.93);gazb(-4.35,-3.4,.9)
    elif k==1:chauf(-1.5,.75,.9);parab(-2.35,.6,.9,-.4);bric(1.3,.35,.9);gazb(4.25,.55,.9);clim(3.2,.45,.9);cable([(-2.35,.6),(-4.4,.6)],.93)
    elif k==2:parab(2.75,-.7,.8,.5,.44);[chaise(x,y,.83,a,pvc) for x,y,a in((-.9,-3.0,1.2),(1.7,-3.0,-1.4))];cable([(2.75,-.7),(2.3,-3.4)],.83)
    elif k==3:chauf(-.75,2.0,.9);parab(-1.35,3.0,.9,.7,.44);clim(4.3,-3.1,.9,1.57);cable([(-1.35,3.0),(-1.35,.6),(.7,.6)],.93)
    elif k==4:parab(1.9,3.1,.9,.4,.44);[jar(2.6+i*.55,3.2,.9,.8) for i in range(3)]
    elif k==5:pass
    elif k==6:citer(3.9,1.75,.9) if 0 else None;chauf(-4.0,-3.3,.9) if 0 else None;parab(-4.1,-.35,.9,.5,.46);gazb(-1.0,-3.4,.9);chaise(-.6,-.5,.9,2.4,tl[2]);cable([(-4.1,-.35),(-4.5,-3.4)],.93)
exec(M20_)
# --- etals : toile tendue entre les chevrons, produits varies
def auvent(w,a,b,y0=.1,y1=1.25,z0=1.75,z1=2.15):
    n=int(w/.26);n+=1-n%2;nu=n*4;nv=18;V=[];F=[];ph=U_(0,6)
    def pt(u,v):
        x=(u-.5)*w;y=y0+(y1-y0)*v;s=abs(math.sin(u*math.pi*3));z=z0+(z1-z0)*v-.09*math.sin(v*math.pi)*(.35+.65*s)-.03*s+.012*math.sin(u*31+v*7+ph)+.008*math.sin(u*63-v*11);return(x,y,z)
    for j in range(nv+1):
        for i in range(nu+1):V.append(pt(i/nu,j/nv))
    F=[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)];B=len(V)
    for j in range(5):
        for i in range(nu+1):
            u=i/nu;p=pt(u,0);q=j/4;sc_=.20+.07*abs(math.sin(u*math.pi*n));V.append((p[0],p[1]-.015-.05*q-.03*q*math.sin(u*23+ph),p[2]-sc_*q))
    F2=[(B+j*(nu+1)+i,B+j*(nu+1)+i+1,B+(j+1)*(nu+1)+i+1,B+(j+1)*(nu+1)+i) for j in range(4) for i in range(nu)];o=mesh(V,F+F2,toi[a],None,True);o.data.materials.append(toi[b])
    for i,p in enumerate(o.data.polygons):
        if ((i%nu)//4)%2:p.material_index=1
    P=[pt(i/nu,0) for i in range(0,nu+1,2)];[cyl((p[0],p[1]-.02,p[2]-.012),(q[0],q[1]-.02,q[2]-.012),.012,.012,toi[b],n=6) for p,q in zip(P,P[1:])]
    for k in range(4):x=-w/2+.03+k*(w-.06)/3;cyl((x,y0,z0-.02),(x,y1,z1-.02),.026,.026,boi_,n=8)
    for sx in(-1,1):
        for y,z in((y0+.05,z0),(y1-.05,z1)):cyl((sx*(w/2-.05),y,0),(sx*(w/2-.05),y,z),.038,.034,boi_,n=10)
def compt(w,m=None,h=.55,d=1.0):
    n=6
    for i in range(n):box((0,-.55-d/2+(i+.5)*d/n,h-.02),(w,d/n*.95,.05),m or boi_,None,(0,0,U_(-.004,.004)),.008)
    box((0,-.55,h/2-.03),(w-.06,d-.06,h-.06),m or boi_,bv=.02);nn=int(w/.2);[box((-w/2+(i+.5)*w/nn,-1.05-(d-1)/2,h/2-.03),(w/nn*.92,.035,h-.05),m or (boi_ if i%5 else brk[1]),bv=.006) for i in range(nn)]
def cagette(x,y,z,m,n=22,r=.075,w=.62,d=.44):
    [box((x,y-d/2+(i+.5)*d/5,z+.02),(w,d/5*.86,.02),pai,bv=.003,seg=1) for i in range(5)]
    for h_ in(.06,.135):
        for a,b in((-1,0),(1,0),(0,-1),(0,1)):box((x+a*w/2,y+b*d/2,z+h_),(.016 if a else w,.016 if b else d,.055),pai,bv=.003,seg=1)
    [box((x+a*(w/2-.02),y+b*(d/2-.02),z+.09),(.03,.03,.18),boi_,bv=.003,seg=1) for a in(-1,1) for b in(-1,1)]
    nx_,ny_=max(2,int((w-.05)/(2*r))),max(2,int((d-.05)/(2*r)))
    for l in range(2):
        for i in range(nx_-l):
            for j in range(ny_-l):sph((x+(i-(nx_-1-l)/2)*2*r*.98+U_(-.008,.008),y+(j-(ny_-1-l)/2)*2*r*.98+U_(-.008,.008),z+.03+r+l*r*1.35),(r*U_(.92,1.02),r*U_(.92,1.02),r*U_(.85,.95)),m,n=14,rot=(U_(0,3),U_(0,3),0))
    if m in(fr[1],fr[0],fr[2]):[mesh([(x+u-.03,y+v,z+.24),(x+u,y+v-.018,z+.255),(x+u+.04,y+v,z+.24),(x+u,y+v+.018,z+.25)],[(0,1,2,3)],alg) for u,v in [(U_(-.22,.22),U_(-.14,.14)) for _ in range(4)]]
def _e(k):pass
Q20_=T20[T20.index("def etal(k):"):B20]
Q20_=Q20_.replace("for i in range(9):x,y=-1.2+U_(0,2.4),-1.5+U_(-.25,.2);sph((x,y,.17),(.21,.18,.17),fr[5],n=18)","for i in range(9):x,y=-1.35+(i%5)*.52+(i//5)*.24+U_(-.05,.05),-1.36-.28*(i//5)+U_(-.04,.04);sph((x,y,.17),(.23,.18,.175),mel,n=30,rot=(U_(-.4,.4),U_(-.3,.3),U_(0,3)))")
i=Q20_.index("        mesh([(1.5+.2*math.cos(a/16*math.tau)");j=Q20_.index("\n",i);Q20_=Q20_[:i]+"        cyl((1.35,-1.62,.10),(1.35,-1.62,.24),.17,.215,mel,n=36);cyl((1.35,-1.62,.24),(1.35,-1.62,.245),.212,.212,mbr,n=36);cyl((1.35,-1.62,.245),(1.35,-1.62,.25),.19,.19,fr[0],n=36);[sph((1.35+math.cos(a*.7)*r,-1.62+math.sin(a*.7)*r,.252),(.013,.009,.004),noi,n=8) for a in range(9) for r in(.07,.13)]"+Q20_[j:]
Q20_=Q20_.replace("rend('et%d'%k,4.6,4.0,64,.45,.9)","rend('et%d'%k,4.6,4.0,96,.45,.9)")
exec(Q20_)

if __name__=='__main__':
    c=co.data;w=sc.world;sc.view_settings.exposure=.72;sc.view_settings.look='AgX - Punchy';sun.angle=.06;sc.render.use_persistent_data=False
    print('expo',sc.view_settings.exposure,sc.view_settings.view_transform)
    for k in range(8):
        if want('vi%d'%k):maison(k)
    for k in range(9):
        if want('et%d'%k):etal(k)
    print('OK20')
