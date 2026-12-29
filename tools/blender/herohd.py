import sys;sys.path.insert(0,'.')
import bpy,numpy as np;bpy.ops.wm.read_factory_settings(use_empty=True)
import guns3d as GG
from lib import *
cid,mode,N,SPP=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);gk={'Erika':'awm','Ch22':'m4','Ch24':'mp5','Ch32':'m16','Heraklios':'spas','Ch42':'aigle','Ch26':'m4','Swat':'m4','Seddik':'ak','Punic':'spas','Neon':'m4','Snow':'awm','Corsair':'ak','Astro':'m16','Diver':'spas','Circus':'mp5'}.get(cid,'ak')
D=np.load('/tmp/chr_%s.npz'%cid);k=float(D['k'])*100
cv=lambda a:np.stack([a[...,0],-a[...,2],a[...,1]],-1)/k   # personnage face a -Y
V=cv(D['g' if mode=='garde' else 'w']);tri=D['tri'];zmin=V[:,2].min();V=V-np.array([0,0,zmin])
piv=empty('piv');me=bpy.data.meshes.new('h');me.from_pydata(V.tolist(),[],tri.tolist());o=obj('h',me,None,piv,True)
ul=me.uv_layers.new();ul.data.foreach_set('uv',D['uv'].astype(np.float32).reshape(-1))

import os
def glow(nt,b,t,ti):
    p='/home/claude/chars/%s/glow.npz'%cid
    if not os.path.exists(p):return
    Z=np.load(p);t=int(t)
    if 'met' in Z and t in Z['met'].tolist():b.inputs['Metallic'].default_value=.8;b.inputs['Roughness'].default_value=.32;return
    if t in Z['l'].tolist():nt.links.new(ti.outputs['Color'],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=2.6
    elif t==0 and Z['g'].max()>0:
        q=bpy.data.images.new('gl',1024,1024);x=np.zeros((1024,1024,4),np.float32);g=Z['g'][::-1];x[...,0]=g*(1 if cid=="Magma" else .5 if cid in("Rodeur","Cheminot") else .1 if cid=="Djinn" else .06);x[...,1]=g*(.22 if cid=="Magma" else .85);x[...,2]=g*(.01 if cid=="Magma" else .5 if cid=="Djinn" else 1);x[...,3]=1;q.pixels.foreach_set(x.reshape(-1));q.pack();n=nt.nodes.new('ShaderNodeTexImage');n.image=q;nt.links.new(n.outputs['Color'],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=2.4
used=np.unique(D['m']);mp={}
for i,t in enumerate(used):
    im=bpy.data.images.new('t%d'%t,1024,1024);px=np.ones((1024,1024,4),np.float32);px[...,:3]=D['tex'][t][::-1]/255.;q_=px[...,:3]
    if cid=='Erika' and q_.std()<.12 and q_.mean()>.7:px[...,:3]=q_*np.array([.80,.56,.42],np.float32)
    if cid=='Survivor' and q_.std()<.05 and q_.mean()>.9:px[...,:3]=q_*np.array([.74,.66,.52],np.float32)
    im.pixels.foreach_set(px.reshape(-1));im.pack()
    m=bpy.data.materials.new('m%d'%t);m.use_nodes=True;nt=m.node_tree;ti=nt.nodes.new('ShaderNodeTexImage');ti.image=im;b=nt.nodes['Principled BSDF'];nt.links.new(ti.outputs['Color'],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.62;glow(nt,b,t,ti)
    bp=nt.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.35;bp.inputs['Distance'].default_value=.004;nt.links.new(ti.outputs['Color'],bp.inputs['Height']);nz=nt.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=420;nz.inputs['Detail'].default_value=3;tc=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(tc.outputs['Object'],nz.inputs['Vector']);b2=nt.nodes.new('ShaderNodeBump');b2.inputs['Strength'].default_value=.16;b2.inputs['Distance'].default_value=.0012;nt.links.new(nz.outputs['Fac'],b2.inputs['Height']);nt.links.new(bp.outputs['Normal'],b2.inputs['Normal']);nt.links.new(b2.outputs['Normal'],b.inputs['Normal']);b.inputs['Sheen Weight'].default_value=(.10 if cid in('Jebba','Kachab','Kerkni','Douz','Houli','Punic','Gladia','Beylik','Corsair','Marin','Nomade','Matmat','Forest','Neon','Snow','Astro','Diver','Circus','Magma','Celeste','Raptor','Djinn','Chef','Rodeur','Cheminot') else .18);b.inputs['Sheen Roughness'].default_value=.5;me.materials.append(m);mp[t]=i
me.polygons.foreach_set('material_index',np.array([mp[t] for t in D['m']],np.int32))
import bmesh as _b
_m=_b.new();_m.from_mesh(me);_b.ops.remove_doubles(_m,verts=_m.verts[:],dist=.0004);_m.to_mesh(me);_m.free()
for p in me.polygons:p.use_smooth=True
if len(me.polygons)<40000 and cid not in('Raptor',):_s=o.modifiers.new('s','SUBSURF');_s.levels=0;_s.render_levels=1
gr=Vector(cv(D['gr' if mode=='garde' else 'wr']))-Vector((0,0,zmin));d=Vector(cv(D['gd' if mode=='garde' else 'wd'])*k).normalized()
g=GG.gun(gk,piv);s=.00205;up=Vector((0,0,1)) if mode=='garde' else Vector((-.9,0,.4));Y=up.cross(d).normalized();Zv=d.cross(Y);M=Matrix((d,Y,Zv)).transposed()
g.matrix_local=Matrix.Translation(gr-M@Vector((136,0,-56))*s)@M.to_4x4()@Matrix.Scale(s,4)
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=SPP;sc.cycles.use_denoising=True;sc.cycles.max_bounces=3;sc.render.film_transparent=True;sc.render.use_persistent_data=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.95
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;tall=mode!='garde'
co.location=(0,-7.5,1.42);c.lens=100;sc.render.resolution_x,sc.render.resolution_y=(880,1320) if not tall else (520,720)
c.sensor_fit='VERTICAL';c.sensor_height=36;Hh=2.05 if not tall else 2.62;c.lens=36*7.5/Hh;co.rotation_euler=(math.pi/2,0,0);c.shift_y=(Hh/2-.06-1.42)/Hh
def area(p,e,col,s_):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=s_;q=bpy.data.objects.new('a',l);q.location=p;q.rotation_euler=(Vector((0,0,1.1))-Vector(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(q)
area((-2.2,-3.6,3.2),230,(1,.90,.78),1.6);area((3.4,-1.6,1.8),60,(.7,.82,1),2);area((-2.4,3.2,2.9),330,(1,.62,.30),1.2);area((2.8,3,2.6),300,(1,.70,.42),1.2)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.42,.40,.42,1);w.node_tree.nodes['Background'].inputs[1].default_value=.8
sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
for f in range(N):
    piv.rotation_euler=(0,0,(-f/24*math.tau) if N>1 else -.35);sc.render.filepath='/tmp/hd/%s.png'%cid;bpy.ops.render.render(write_still=True)
