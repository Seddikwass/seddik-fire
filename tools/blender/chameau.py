# Dromadaire vu du ciel : 2 tenues (tapis du sud, charge), 8 images de marche
import sys;sys.path.insert(0,'.')
import bpy;bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *
import lib
sc=bpy.context.scene;sc.render.engine='CYCLES';C=sc.cycles;C.samples=22;C.use_denoising=True;C.max_bounces=3;sc.render.film_transparent=True;sc.render.resolution_x=sc.render.resolution_y=220;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.75
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;c.type='ORTHO';c.ortho_scale=4.2;co.location=(.35,0,8)
def area(p,e,col,s_):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=s_;q=bpy.data.objects.new('a',l);q.location=p;q.rotation_euler=(Vector((0,0,1.4))-Vector(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(q)
area((-2.2,2.4,6),520,(1,.94,.84),1.1);area((3,-2,4),90,(.72,.84,1),3)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.52,.56,.62,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
fur=mat('poil',0xb98a56,.95,bump=1.0,bs=34,var=.35,vs=5,c2=0x8a6038);fd=mat('poil2',0x7a5430,.95,bump=1,bs=40,var=.3)
def chain(P,rs,m,n=18):
    for (a,b),(r0,r1) in zip(zip(P,P[1:]),zip(rs,rs[1:])):cyl(a,b,r0,r1,m,None,n,False);sph(b,(r1,)*3,m,None,n)
K=[mat('k%d'%i,c_,.9,bump=.7,bs=70) for i,c_ in enumerate((0xa81e28,0xe6d6b4,0x1b2430,0xd9962a,0x1f6b4a))]
for v in(0,1):
    for f in range(8):
        for o in list(bpy.data.objects):
            if o.type=='MESH':bpy.data.objects.remove(o)
        a=f/8*math.tau;s=math.sin(a);sw=.05*s
        sph((0,0,1.45),(.98,.40,.42),fur,None,40);sph((.55,0,1.42),(.46,.34,.44),fur,None,32);sph((-.62,0,1.45),(.44,.33,.38),fur,None,32);sph((-.02,0,1.86),(.38,.24,.36),fur,None,36);sph((-.02,0,2.10),(.18,.14,.13),fd,None,20)
        chain([(.85,0,1.45),(1.12,.02+sw*.4,1.32),(1.38,.03+sw*.8,1.50),(1.55,.03+sw,1.86),(1.66,.03+sw,2.05)],[.23,.17,.13,.11,.12],fur)
        hx,hy=1.70,.03+sw;sph((hx+.05,hy,2.10),(.20,.115,.12),fur,None,26);sph((hx+.24,hy,2.03),(.14,.085,.085),fur,None,24);sph((hx+.36,hy,2.02),(.05,.07,.06),fd,None,14)
        for k in(-1,1):sph((hx-.10,hy+k*.12,2.17),(.05,.035,.06),fd,None,12);sph((hx+.10,hy+k*.105,2.14),(.022,.018,.02),mat('oeil',0x0a0806,.1),None,10)
        cyl((hx+.17,hy-.1,2.06),(hx+.17,hy+.1,2.06),.012,.012,K[0],None,8)
        for x,y,p in((.62,.24,0),(.62,-.24,math.pi),(-.68,.22,math.pi*.9),(-.68,-.22,math.pi*1.9)):
            q=a+p;dx=.30*math.sin(q);lz=max(0,math.cos(q))*.12;chain([(x,y,1.2),(x+dx*.45+.05,y*1.18,.68+lz),(x+dx,y*1.2,.10+lz)],[.13,.075,.055],fd,12);sph((x+dx+.05,y*1.2,.06+lz),(.12,.09,.05),fd,None,14)
        chain([(-1.0,0,1.5),(-1.18,.05*s,1.25),(-1.24,.10*s,1.0)],[.05,.03,.045],fd,8)
        if v==0:# selle et tapis raye du Sud
            for i in range(17):
                x=-.52+i*.065;H=lambda y:1.92+.30*math.exp(-((x)/.34)**2)-1.05*abs(y)**2.1;vs=[];n=14
                for j in range(n+1):y=-.50+j/n;y=max(-.5,min(.5,y));vs+=[(x-.034,y,H(y)),(x+.034,y,H(y))]
                mesh(vs,[(2*j,2*j+1,2*j+3,2*j+2) for j in range(n)],K[(0,0,1,2,1,0,3,0,4,0,3,0,1,2,1,0,0)[i]],None,True)
            for k in(-1,1):
                for i in range(12):sph((-.50+i*.092,k*.535,1.60),(.028,.028,.05),K[(0,3,4)[i%3]],None,8)
            torus((-.02,0,2.28),.19,.045,mat('cuir',0x5a3520,.6),a=26,b=8)
        else:# sacs et couverture
            for k in(-1,1):sph((-.05,k*.50,1.55),(.46,.20,.30),mat('jute',0xc2a878,.95,bump=1,bs=60),None,30);sph((.32,k*.46,1.62),(.16,.15,.20),mat('jarr',0xb5683c,.8),None,20);[cyl((-.05+q,k*.30,1.92),(-.05+q,k*.66,1.38),.014,.014,K[2],None,6) for q in(-.22,.2)]
            box((-.05,0,2.18),(.60,.52,.16),K[0],None,(0,0,.04),.05);box((-.05,0,2.27),(.62,.10,.02),K[1],None,(0,0,.04),.005)
        sc.render.filepath='/tmp/ch_%d_%d.png'%(v,f);bpy.ops.render.render(write_still=True)
from PIL import Image
S=Image.new('RGBA',(8*220,440),(0,0,0,0))
for v in(0,1):
    for f in range(8):S.paste(Image.open('/tmp/ch_%d_%d.png'%(v,f)),(f*220,v*220))
S.save('assets/fx/camel.webp',quality=86,method=5)
