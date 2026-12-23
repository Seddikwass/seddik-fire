import sys;sys.path.insert(0,'.')
import bpy;bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=48;sc.cycles.use_denoising=True;sc.render.film_transparent=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.75
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;c.type='ORTHO';co.location=(0,0,12)
def area(p,e,col,s):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=s;o=bpy.data.objects.new('a',l);o.location=p;o.rotation_euler=(Vector((0,0,.5))-Vector(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
area((-4,3.4,7),1200,(1,.93,.82),1.2);area((5,-4,6),200,(.7,.84,1),5)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.56,.64,1);w.node_tree.nodes['Background'].inputs[1].default_value=.6
def rend(g,n,W,H,s):
    bpy.context.view_layer.update();sc.render.resolution_x=W*3;sc.render.resolution_y=H*3;c.ortho_scale=s*max(W,H)/88;sc.render.filepath='/tmp/vh/rf_%s.png'%n;bpy.ops.render.render(write_still=True)
    for o in list(g.children_recursive)+[g]:bpy.data.objects.remove(o,do_unlink=True)
st=mat('st',0xa8acb0,.35,.8);k=mat('k',0x202226,.6)
for n,cc in(('tankW',0xe8e2d2),('tankB',0x26282b)):
    g=empty('t');m=mat(n,cc,.45,bump=.1,bs=6,var=.12);cyl((0,0,0),(0,0,.95),.62,.60,m,g,64)
    for z in(.2,.5,.8):torus((0,0,z),.615,.03,m,g,a=64)
    sph((0,0,.95),(.60,.60,.17),m,g,48);cyl((0,0,1.08),(0,0,1.17),.20,.19,m,g,32);torus((0,0,1.17),.19,.02,m,g)
    for i in range(12):a=i/12*math.tau;box((math.cos(a)*.40,math.sin(a)*.40,1.07),(.30,.035,.03),m,g,(0,.28,a),.01)
    cyl((.55,-.25,.2),(.98,-.25,.2),.035,.035,st,g);cyl((.86,-.25,.2),(.86,-.25,.32),.05,.05,mat('vn',0xb02a1a,.4),g)
    for i in range(4):a=i*math.pi/2+.78;box((math.cos(a)*.62,math.sin(a)*.62,-.05),(.16,.16,.3),mat('bt',0xb8a88c,.9),g)
    rend(g,n,88,88,2.1)
g=empty('d');vs=[];fs=[];n=48
for j in range(13):
    r=j/12*.72
    for i in range(n):a=i/n*math.tau;vs.append((r*math.cos(a),r*math.sin(a),r*r*.45))
for j in range(12):
    for i in range(n):fs.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
h=empty('h',(0,0,.7),0,g);h.rotation_euler=(.62,-.35,0);o=mesh(vs,fs,mat('ds',0xe6e2d8,.4,var=.15),h,True);torus((0,0,.235),.72,.016,st,h,a=60)
for a in(-1.9,-.2,1.6):cyl((.66*math.cos(a),.66*math.sin(a),.2),(0,0,.80),.012,.012,st,h,8)
cyl((0,0,.72),(0,0,.90),.05,.065,k,h,20);cyl((0,0,0),(0,0,.7),.05,.05,st,g);box((0,0,.02),(.5,.5,.05),st,g);rend(g,'dish',88,88,2.1)
g=empty('s');p=empty('p',(0,0,.35),0,g);p.rotation_euler=(.42,0,0);box((0,-.22,0),(1.9,1.2,.07),st,p);bl=mat('bl',0x0b1a3a,.08,.3,coat=1);box((0,-.22,.035),(1.8,1.1,.02),bl,p,bv=.004)
for i in range(9):cyl(((i-4)*.2,-.75,.055),((i-4)*.2,.31,.055),.028,.028,mat('tb',0x1c3c78,.12,.5,coat=1),p,12)
cyl((-1.05,.62,.78),(1.05,.62,.78),.27,.27,mat('ct',0xd9dcde,.22,.9),g,48)
for s in(-1,1):sph((s*1.05,.62,.78),(.07,.27,.27),mat('ct',0xd9dcde,.22,.9),g,30);torus((s*.6,.62,.78),.273,.012,k,g,(0,math.pi/2,0))
rend(g,'solar',128,104,2.0)
g=empty('a');b=mat('ac',0xe2dfd4,.45,var=.12);box((0,0,.3),(1.5,1.1,.6),b,g,bv=.05);cyl((-.28,0,.55),(-.28,0,.615),.44,.44,k,g,48);cyl((-.28,0,.60),(-.28,0,.63),.10,.10,b,g,24)
for i in range(5):a=i/5*math.tau;box((-.28+math.cos(a)*.24,math.sin(a)*.24,.61),(.32,.13,.012),mat('fa',0x6a7076,.4,.6),g,(.35,0,a),.004)
for i in range(1,6):torus((-.28,0,.64),i*.082,.007,st,g,a=48,b=6)
for i in range(8):box((.50,(i-3.5)*.11,.605),(.34,.045,.02),k,g,bv=.004)
cyl((.70,.35,.3),(.95,.35,.3),.03,.03,mat('cu',0xb06a3a,.3,1),g);rend(g,'ac',88,72,1.85)
