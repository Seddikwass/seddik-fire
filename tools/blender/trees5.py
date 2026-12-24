# Arbres vus du ciel : feuilles une a une, branches, lumiere entre les touffes
import sys;_s=open('prest.py').read();sys.argv=[sys.argv[0],'x','40'];exec(_s[:_s.index("mar=mat(")])
import numpy as np
sc.render.resolution_x=sc.render.resolution_y=288;c.ortho_scale=2.0*1.34;so.rotation_euler=(-.62,-.62,0);sun.energy=4.6;sun.angle=.02;B_.inputs[1].default_value=.55
def lm(n,cl,ro=.5,tr=.25):
    if n in MT:return MT[n]
    m=mat(n,cl,ro);b=m.node_tree.nodes['Principled BSDF'];nt=m.node_tree;o=nt.nodes['Material Output'];t=nt.nodes.new('ShaderNodeBsdfTranslucent');h=hexc(cl);t.inputs[0].default_value=(min(1,h[0]*1.5),min(1,h[1]*1.5),h[2],1);a=nt.nodes.new('ShaderNodeMixShader');a.inputs[0].default_value=tr;nt.links.new(b.outputs[0],a.inputs[1]);nt.links.new(t.outputs[0],a.inputs[2]);nt.links.new(a.outputs[0],o.inputs[0]);return m
def foliage(rs,clumps,n,L,W_,cols,name,fold=.25,droop=.2):
    N=len(clumps);w=np.array([q[3]**2 for q in clumps]);w/=w.sum();ix=rs.choice(N,n,p=w);C=np.array([q[:3] for q in clumps])[ix];R=np.array([q[3] for q in clumps])[ix]
    d=rs.normal(size=(n,3));d/=np.linalg.norm(d,axis=1)[:,None];d[:,2]=np.abs(d[:,2])*.9-.12;r=R*(rs.rand(n)**.33)*rs.uniform(.82,1.1,n);P=C+d*r[:,None]*np.array([1,1,.72])
    u=rs.normal(size=(n,3))*.75+d*1.0;u[:,2]-=droop;u/=np.linalg.norm(u,axis=1)[:,None];s=np.cross(u,d+rs.normal(size=(n,3))*.35);s/=np.linalg.norm(s,axis=1)[:,None]+1e-9;up=np.cross(s,u);l=(L*rs.uniform(.7,1.35,n))[:,None];ww=l*W_
    a=P;b=P+u*l*.45+s*ww+up*l*fold*.25;e=P+u*l;f=P+u*l*.45-s*ww+up*l*fold*.25;m=P+u*l*.5;V=np.stack([a,b,e,f,m],1);k=rs.randint(0,len(cols),n)
    for q,cc in enumerate(cols):
        v=V[k==q];nn=len(v);vs=v.reshape(-1,3);i=np.arange(nn)*5;F=np.concatenate([np.stack([i,i+1,i+4],1),np.stack([i+1,i+2,i+4],1),np.stack([i+2,i+3,i+4],1),np.stack([i+3,i,i+4],1)]);mesh(vs,F.tolist(),lm(name+str(q),cc))
def tree(kind,v):
    rs=np.random.RandomState(hash((kind,v))%1 if 0 else sum(map(ord,kind))*31+v*7);bk=mat('ecor',0x5e4a34,.95,bump=.8,bs=16,var=.5,vs=5);nb={'olive':8,'orange':9,'pine':10,'oak':10,'bush':6,'jaca':10,'boug':8}[kind];R0={'bush':.62}.get(kind,.8);cl=[];pr=Vector((0,0,.1))
    for i in range(nb):
        a=i*2.4+rs.rand()*.8;q=R0*math.sqrt((i+.4)/nb)*rs.uniform(.82,1.12);z=1.0-.55*q+rs.rand()*.12;rr_={'olive':.24,'orange':.30,'pine':.26,'oak':.31,'bush':.25,'jaca':.27,'boug':.29}[kind]*rs.uniform(.8,1.25);p=Vector((math.cos(a)*q,math.sin(a)*q,z));cyl((0,0,.05),p*.55+Vector((0,0,-.12)),.06,.035,bk,n=8);cyl(p*.55+Vector((0,0,-.12)),p-Vector((0,0,rr_*.3)),.035,.015,bk,n=7);cl.append((p.x,p.y,p.z,rr_))
        for j in range(3):b=rs.rand()*6.28;t=rr_*rs.uniform(.8,1.15);cl.append((p.x+math.cos(b)*t,p.y+math.sin(b)*t,p.z-rs.rand()*.14,rr_*rs.uniform(.45,.75)))
    S=dict(olive=(5200,.085,.16,[0x7d8a5c,0x93a070,0x66744a,0xb0b88c,0x586640]),orange=(4200,.105,.26,[0x2f7a24,0x3f9030,0x246419,0x56a63c]),pine=(9000,.10,.05,[0x35603a,0x447546,0x27492c,0x5a8a4c]),oak=(4600,.10,.28,[0x5a8a2c,0x6fa038,0x447020,0x86b448]),bush=(3400,.09,.28,[0x5d9430,0x76ac40,0x467624,0x8cbe50]),jaca=(4200,.09,.25,[0x7a4fc0,0x9468d4,0x6038a4,0xb08ae4]),boug=(4400,.085,.32,[0xd02c84,0xe44c9c,0xb01c68,0x3f8a30]))[kind]
    foliage(rs,cl,*S,kind)
    if kind=='jaca':foliage(rs,cl,900,.09,.2,[0x4c8a34,0x64a044],'jv')
    dk=mat('dk_'+kind,{'olive':0x3a4228,'pine':0x182c1a,'jaca':0x34205c,'boug':0x4a1030}.get(kind,0x1c3a12),.95)
    for q in cl:sph(q[:3],(q[3]*.62,q[3]*.62,q[3]*.42),dk,n=12)
    if kind=='orange':
        for i in range(34):q=cl[rs.randint(len(cl))];a=rs.rand()*6.28;t=q[3]*rs.uniform(.3,.95);sph((q[0]+math.cos(a)*t,q[1]+math.sin(a)*t,q[2]+q[3]*.72*math.sqrt(max(0,1-(t/q[3])**2))+.02),(.045,.045,.045),mat('org',0xf0801a,.4,bump=.2,bs=60),n=12)
    if kind=='bush' and v in(1,4):
        for i in range(60):q=cl[rs.randint(len(cl))];a=rs.rand()*6.28;t=q[3]*rs.rand();[sph((q[0]+math.cos(a)*t+math.cos(j*1.26)*.022,q[1]+math.sin(a)*t+math.sin(j*1.26)*.022,q[2]+q[3]*.74*math.sqrt(max(0,1-(t/q[3])**2))+.03),(.022,.022,.012),mat('fl%d'%v,0xf06aa0 if v==1 else 0xfffaf0,.5),n=6) for j in range(5)]
    n='tr_%s_%d'%(kind,v);co.location=(0,0,60);co.rotation_euler=(0,0,0);sc.render.filepath='/tmp/pr/%s.png'%n;bpy.ops.render.render(write_still=True)
    for o in list(bpy.data.objects):
        if o not in(co,so):me=o.data;bpy.data.objects.remove(o,do_unlink=True)
for v in range(6):
    for k in('olive','orange','pine','oak','bush'):tree({('orange',4):'boug',('orange',5):'jaca'}.get((k,v),k),v)
print('OKT')
