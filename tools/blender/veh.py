import sys;sys.path.insert(0,'.')
import bpy;bpy.ops.wm.read_factory_settings(use_empty=True)
import lib,jeep as J
from lib import *
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=48;sc.cycles.use_denoising=True;sc.render.film_transparent=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.75
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;c.type='ORTHO';co.location=(0,0,12);co.rotation_euler=(0,0,-math.pi/2)
def area(p,e,col,s):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=s;o=bpy.data.objects.new('a',l);o.location=p;o.rotation_euler=(Vector((0,0,.8))-Vector(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
area((4,3.4,8),1500,(1,.93,.82),1.4);area((-6,-4,6),260,(.7,.84,1),5)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.56,.64,1);w.node_tree.nodes['Background'].inputs[1].default_value=.6
def rend(g,n,W,H):
    bpy.context.view_layer.update();c.ortho_scale=4.75;sc.render.resolution_x=W*2;sc.render.resolution_y=H*2;sc.render.filepath='/tmp/veh_%s.png'%n;bpy.ops.render.render(write_still=True)
    for o in list(g.children_recursive)+[g]:bpy.data.objects.remove(o,do_unlink=True)
def recolor(a,b,a2,b2):
    for n,c1,c2 in(('jp',a,b),('jpd',a2,b2)):
        if n in MT:del MT[n]
    mat('jp',a,.42,.1,bump=.05,bs=90,var=.35,vs=2.2,c2=b,coat=.25);mat('jpd',a2,.5,.1)
only=sys.argv[1].split(',') if len(sys.argv)>1 else ['tout','pickup','jeep']
k=mat('blk',0x17181a,.6,.1)
def rm(g,f):
    bpy.context.view_layer.update()
    for o in list(g.children_recursive):
        if o.type=='MESH' and f(o.matrix_world.translation,o):bpy.data.objects.remove(o,do_unlink=True)
if 'tout' in only:
    recolor(0x66724a,0x8a7f58,0x4a5230,0);g=J.jeep((0,0,0),0);box((.02,.62,1.0),(1.1,.1,.05),k,g);rend(g,'tout',616,370)
if 'pickup' in only:
    recolor(0xa88a58,0x7d6236,0x7a6238,0);g=J.jeep((0,0,0),0);rm(g,lambda p,o:p.y>.28 and p.z>1.0 or(p.y>.4 and .7<p.z<1.0 and abs(p.x)<.5) or 1.7<p.z);p=MT['jp']
    box((0,.10,1.60),(1.22,.92,.10),p,g,bv=.05);box((0,.55,1.3),(1.18,.06,.56),p,g);box((0,.10,1.655),(.9,.6,.02),MT['jpd'],g,bv=.006)
    for s in(-1,1):box((s*.60,.10,1.32),(.05,.8,.5),mat('vit',0x1c2a30,.08,.3),g,bv=.01);box((s*.63,1.28,1.02),(.08,1.36,.44),p,g,bv=.03)
    box((0,1.28,.82),(1.2,1.3,.05),mat('benne',0x4a3f2c,.8,bump=.4,bs=20),g);box((0,1.95,1.02),(1.26,.07,.44),p,g,bv=.03)
    for i in range(7):box((0,.72+i*.19,.855),(1.12,.05,.02),MT['jpd'],g,bv=.005)
    cyl((0,1.15,.85),(0,1.15,1.55),.07,.05,k,g);m=mat('mitr',0x22262a,.35,.8);box((0,1.10,1.62),(.13,.62,.14),m,g,bv=.02);cyl((0,.8,1.64),(0,-.35,1.64),.032,.028,m,g);cyl((0,.55,1.64),(0,.1,1.64),.05,.05,m,g);box((.16,1.12,1.6),(.18,.26,.18),mat('cm',0x55603a,.6),g,bv=.015);box((0,.72,1.62),(.62,.03,.42),MT['jpd'],g,(.2,0,0),.02);cyl((-.09,1.42,1.62),(.09,1.42,1.62),.02,.02,m,g)
    box((-.38,1.68,1.0),(.36,.36,.3),mat('cb',0x8a6236,.75,bump=.4,bs=22,var=.35),g);box((.40,1.70,1.02),(.32,.3,.34),mat('cm',0x55603a,.6),g);rend(g,'pickup',714,414)
if 'jeep' in only:
    recolor(0x6d7a80,0x525c60,0x4b5458,0);g=J.jeep((0,0,0),0);rm(g,lambda p,o:p.y>-.36 and p.z>1.0);p=MT['jp'];d=MT['jpd']
    box((0,.72,1.36),(1.36,2.36,.72),p,g,bv=.09,taper=(.80,.90,0));box((0,.74,1.735),(.86,1.8,.04),d,g,bv=.015);gl=mat('vit',0x101a20,.06,.3)
    box((0,-.42,1.42),(.98,.05,.30),gl,g,(-.42,0,0),.02);
    for s in(-1,1):
        for y in(.1,.85,1.5):box((s*.655,y,1.45),(.04,.42,.2),gl,g,(0,-s*.19,0),.015)
        for y in(-.2,.3,.8,1.3,1.8):cyl((s*.52,y,1.72),(s*.52,y,1.745),.022,.022,mat('chr',0xb8bcc0,.2,1),g,10)
    cyl((0,.75,1.74),(0,.75,1.86),.36,.33,p,g,40);torus((0,.75,1.86),.33,.03,d,g);cyl((0,.80,1.86),(0,.80,1.93),.22,.2,d,g,32);m=mat('mitr',0x22262a,.35,.8);box((0,.55,1.98),(.17,.62,.16),m,g,bv=.02);cyl((0,.28,2.0),(0,-.95,2.0),.036,.03,m,g);cyl((0,-.95,2.0),(0,-1.1,2.0),.05,.05,m,g)
    for s in(-1,1):box((s*.26,.52,2.0),(.05,.5,.3),d,g,bv=.02)
    box((-.42,1.55,1.80),(.3,.4,.18),mat('bag',0x6d6242,.95,bump=.7,bs=22),g,bv=.05);cyl((.42,1.62,1.75),(.44,1.7,2.9),.012,.006,k,g,8);rend(g,'jeep',674,436)
