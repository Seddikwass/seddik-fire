import sys,json;sys.path.insert(0,'.')
import bpy,numpy as np;bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *
cid,CELL,SPP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);OUT=sys.argv[4];PF=sys.argv[6] if len(sys.argv)>6 else 'top';D=np.load('/tmp/%s_%s.npz'%(PF,cid));J=json.load(open('/tmp/%s_%s.json'%(PF,cid)));k=float(D['k'])*100;tri=D['tri'];low=D['low'];uvs=D['uv'].reshape(-1,3,2);MI=D['m'];VV=D['v']

import os
def glow(nt,b,t,ti):
    p='/home/claude/chars/%s/glow.npz'%cid
    if not os.path.exists(p):return
    Z=np.load(p);t=int(t)
    if 'met' in Z and t in Z['met'].tolist():b.inputs['Metallic'].default_value=.8;b.inputs['Roughness'].default_value=.32;return
    if t in Z['l'].tolist():nt.links.new(ti.outputs['Color'],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=2.6
    elif t==0 and Z['g'].max()>0:
        q=bpy.data.images.new('gl',1024,1024);x=np.zeros((1024,1024,4),np.float32);g=Z['g'][::-1];x[...,0]=g*(1 if cid=="Magma" else .5 if cid in("Rodeur","Cheminot") else .1 if cid=="Djinn" else .06);x[...,1]=g*(.22 if cid=="Magma" else .85);x[...,2]=g*(.01 if cid=="Magma" else .5 if cid=="Djinn" else 1);x[...,3]=1;q.pixels.foreach_set(x.reshape(-1));q.pack();n=nt.nodes.new('ShaderNodeTexImage');n.image=q;nt.links.new(n.outputs['Color'],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=2.4
used=np.unique(MI);mats=[];mp={}
for i,t in enumerate(used):
    im=bpy.data.images.new('t%d'%t,1024,1024);px=np.ones((1024,1024,4),np.float32);px[...,:3]=D['tex'][t][::-1]/255.;q_=px[...,:3]
    if cid=='Erika' and q_.std()<.12 and q_.mean()>.7:px[...,:3]=q_*np.array([.80,.56,.42],np.float32)
    if cid=='Survivor' and q_.std()<.05 and q_.mean()>.9:px[...,:3]=q_*np.array([.74,.66,.52],np.float32)
    px[...,:3]=np.clip(px[...,:3]*1.12+.02,0,1)
    im.pixels.foreach_set(px.reshape(-1));im.pack();m=bpy.data.materials.new('m%d'%t);m.use_nodes=True;nt=m.node_tree;ti=nt.nodes.new('ShaderNodeTexImage');ti.image=im;b=nt.nodes['Principled BSDF'];nt.links.new(ti.outputs['Color'],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.6;glow(nt,b,t,ti);mats.append(m);mp[t]=i
def part(mask):
    T=tri[mask];u,inv=np.unique(T,return_inverse=True);inv=inv.reshape(-1,3);me=bpy.data.meshes.new('p');me.from_pydata(np.zeros((len(u),3)).tolist(),[],inv.tolist());o=obj('p',me,None,None,True);l=me.uv_layers.new();l.data.foreach_set('uv',uvs[mask].astype(np.float32).reshape(-1))
    for m in mats:me.materials.append(m)
    me.polygons.foreach_set('material_index',np.array([mp[t] for t in MI[mask]],np.int32));return o,u
PL=part(low);PU=part(~low)
sc=bpy.context.scene;sc.render.engine='CYCLES';C=sc.cycles;C.samples=SPP;C.use_denoising=True;C.max_bounces=2;C.use_adaptive_sampling=False;sc.render.film_transparent=True;sc.render.use_persistent_data=True;sc.render.resolution_x=sc.render.resolution_y=CELL;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=1.05
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;c.type='ORTHO';co.location=(0,0,6);co.rotation_euler=(0,0,-math.pi/2)
def area(p,e,col,s_):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=s_;q=bpy.data.objects.new('a',l);q.location=p;q.rotation_euler=(Vector((0,0,1))-Vector(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(q)
area((1.7,1.3,4.4),190,(1,.94,.84),.9);area((-2.6,-1.6,3),34,(.72,.84,1),2)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.52,.56,.62,1);w.node_tree.nodes['Background'].inputs[1].default_value=.62
sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.image_settings.compression=10
ST=int(sys.argv[5]) if len(sys.argv)>5 else 1
f=0
for n,A in J.items():
    for i in range(A['n']):
        v=VV[f];f+=1
        if i%ST:continue
        v=np.stack([v[:,0],-v[:,2],v[:,1]],-1)/k
        for (o,u),on in((PL,A['la'] in'LF'),(PU,A['la'] in'UF')):
            o.hide_render=not on
            if on:o.data.vertices.foreach_set('co',v[u].reshape(-1).astype(np.float32));o.data.update()
        c.ortho_scale=A['half']/48*2;sc.render.filepath='%s/%s_%s_%02d.png'%(OUT,cid,n,i);bpy.ops.render.render(write_still=True)
