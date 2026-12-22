import sys,os;sys.path.insert(0,'.')
import bpy;bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *;from jeep import jeep;from soldier import soldier
from mathutils import noise
MODE=sys.argv[1];W,H,SPP=map(int,sys.argv[2].split('x'));OUT=sys.argv[3];NIGHT=MODE!='jour'
sc=bpy.context.scene;sc.render.engine='CYCLES';C=sc.cycles;C.samples=SPP;C.use_denoising=True;C.adaptive_threshold=.03;C.max_bounces=6;C.sample_clamp_indirect=6;sc.render.resolution_x=W;sc.render.resolution_y=H
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.95 if MODE=='jour' else 1.15
# --- terrain : clairiere de sable qui descend vers la mer (Y>17)
def hz(x,y):
    d=math.hypot(x,y);b=.05*noise.noise((x*.9,y*.9,0))+.22*noise.noise((x*.13,y*.13,3));k=min(1,max(0,(d-2.4)/4))
    s=0 if y<9 else -((y-9)/8)**1.4*.42
    dune=max(0,abs(x)-9)*.10*(1+noise.noise((x*.1,y*.1,9)))*(1 if y<16 else max(0,1-(y-16)/9))
    return b*k*.8+s+dune
vs=[];fs=[];nx,ny=300,260
for j in range(ny+1):
    y=-11+42*(j/ny)**1.25
    for i in range(nx+1):x=(i/nx*2-1);x=26*math.copysign(abs(x)**1.35,x);vs.append((x,y,hz(x,y)))
for j in range(ny):
    for i in range(nx):a=j*(nx+1)+i;fs.append((a,a+1,a+nx+2,a+nx+1))
sm=mat('sable',0xc79d63,.95,bump=.55,bs=9,var=.28,vs=.9,c2=0xa87f4c);nt=sm.node_tree
# rides de vent
wv=nt.nodes.new('ShaderNodeTexWave');wv.inputs['Scale'].default_value=2.1;wv.inputs['Distortion'].default_value=7;wv.inputs['Detail'].default_value=3;tc=[n for n in nt.nodes if n.type=='TEX_COORD'][0];nt.links.new(tc.outputs['Object'],wv.inputs['Vector']);b2=nt.nodes.new('ShaderNodeBump');b2.inputs['Strength'].default_value=.35;b2.inputs['Distance'].default_value=.05;nt.links.new(wv.outputs['Fac'],b2.inputs['Height']);b1=[n for n in nt.nodes if n.type=='BUMP' and n!=b2][0];nt.links.new(b2.outputs['Normal'],b1.inputs['Normal'])
mesh(vs,fs,sm,None,True)
# --- mer
sea=mat('mer',0x0e4a5c,.07);nt=sea.node_tree;tc=nt.nodes.new('ShaderNodeTexCoord');b=nt.nodes['Principled BSDF'];pb=None
for sc_,st,ds in((.35,.5,.35),(1.6,.35,.10)):
    n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc_;n.inputs['Detail'].default_value=5;mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.45,1,1);nt.links.new(tc.outputs['Object'],mp.inputs['Vector']);nt.links.new(mp.outputs['Vector'],n.inputs['Vector']);q=nt.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=st;q.inputs['Distance'].default_value=ds;nt.links.new(n.outputs['Fac'],q.inputs['Height'])
    if pb:nt.links.new(pb.outputs['Normal'],q.inputs['Normal'])
    pb=q
nt.links.new(pb.outputs['Normal'],b.inputs['Normal'])
mesh([(-3000,12,-.42),(3000,12,-.42),(3000,6000,-.42),(-3000,6000,-.42)],[(0,1,2,3)],sea)
fo=mat('ecume',0xffffff,.8);  # ecume : rubans irreguliers
for k,(yy,wd) in enumerate(((17.05,.30),(18.6,.16),(20.6,.10))):
    vs=[];fs=[]
    for i in range(400):
        x=-24+48*i/399;y=yy+.55*noise.noise((x*.22,k*7,0))+.12*noise.noise((x*1.3,k,4));w=wd*(.5+.9*abs(noise.noise((x*1.1,k*3,2))));vs+=[(x,y-w,-.405),(x,y+w,-.40)]
        if i:n=len(vs);fs.append((n-4,n-3,n-1,n-2))
    mesh(vs,fs,fo)
# --- caps lointains et village blanc et bleu
rock=mat('cap',0x9a8058,.95,var=.45,vs=.12,c2=0x5c7038)
def hill(cx,cy,rx,ry,h,seed):
    vs=[];fs=[];n=90
    f=lambda u,v:h*max(0,1-u*u-v*v)**.75*(1+.55*noise.fractal((u*2.2+seed,v*2.2,seed),1,2,5))
    for j in range(n+1):
        for i in range(n+1):u=i/n*2-1;v=j/n*2-1;vs.append((cx+u*rx,cy+v*ry,-1.2+f(u,v)))
    for j in range(n):
        for i in range(n):a=j*(n+1)+i;fs.append((a,a+1,a+n+2,a+n+1))
    mesh(vs,fs,rock,None,True);return lambda x,y:-1.2+f((x-cx)/rx,(y-cy)/ry)
hf=hill(62,118,66,40,25,2);hill(-150,330,150,60,44,5);hill(190,420,160,60,60,8)
wh=mat('chaux',0xf3efe6,.8);bl=mat('bleu',0x1c62b4,.45);wn=mat('fen',0x2a2018,.4,emit=0xffb45a,es=9 if NIGHT else 1.2)
r=random.Random(5)
def maison(x,y,s,dome=0):
    z=hf(x,y);w,d,h=r.uniform(3.2,5.6)*s,r.uniform(3,5)*s,r.uniform(2.6,5.4)*s;box((x,y,z+h/2-1),(w,d,h+2),wh,bv=.12)
    for i in range(3):box((x-w/2+w*(i+.5)/3,y-d/2-.03,z+h*r.choice((.42,.68))),(.62*s,.1,.95*s),wn if r.random()<.55 else bl,bv=.03)
    box((x,y-d/2+.1,z+h+.02),(w*1.02,.25,.5),wh,bv=.04)
    if dome:sph((x,y,z+h),(w*.36,w*.36,w*.36),bl if dome==1 else wh,None,30);cyl((x,y,z+h+w*.34),(x,y,z+h+w*.5),.05,.02,mat('or2',0xd8a93a,.3,.9))
pos=[]
for i in range(1500):
    x=r.uniform(14,82);y=r.uniform(86,116);z=hf(x,y)
    if z<2.4 or any(abs(x-a)<5.2 and abs(y-b_)<4.4 for a,b_ in pos):continue
    pos.append((x,y));maison(x,y,1.0,dome=(1 if len(pos)%9==0 else 2 if len(pos)%11==0 else 0))
    if len(pos)>74:break
mx,my=40,104;mz=hf(mx,my);box((mx,my,mz+7),(3,3,16),wh,bv=.1);box((mx,my,mz+15.2),(3.7,3.7,.5),wh,bv=.1);box((mx,my,mz+17),(2,2,3.4),wh,bv=.1);sph((mx,my,mz+18.7),(1,1,1.2),bl);cyl((mx,my,mz+19.6),(mx,my,mz+21),.1,.04,mat('or2',0xd8a93a,.3,.9))
if NIGHT:
    l=bpy.data.lights.new('mn','POINT');l.energy=9000;l.color=(1,.65,.3);l.shadow_soft_size=2;o=bpy.data.objects.new('mn',l);o.location=(mx,my-6,mz+9);sc.collection.objects.link(o)
# --- estrade ronde en zellige
stn=mat('pierre',0xcbb48a,.8,bump=.5,bs=14,var=.25,vs=3);cyl((0,0,-.3),(0,0,.10),1.62,1.60,stn,n=96)
tl=[mat('z%d'%i,c,.38) for i,c in enumerate((0x1f5fae,0xf2ecdc,0x1d8a80,0xd9962a))]
def tile(r0,r1,n,cs,z=.104,off=0,gap=.012):
    for i in range(n):
        a0=(i+off)/n*math.tau+gap/r1;a1=(i+1+off)/n*math.tau-gap/r1;S=max(2,96//n);p=[(r0*math.cos(a0+(a1-a0)*t/S),r0*math.sin(a0+(a1-a0)*t/S)) for t in range(S+1)]+[(r1*math.cos(a1+(a0-a1)*t/S),r1*math.sin(a1+(a0-a1)*t/S)) for t in range(S+1)]
        mesh([(x,y,z) for x,y in p]+[(x,y,z-.02) for x,y in p],[tuple(range(len(p)))]+[(k,(k+1)%len(p),(k+1)%len(p)+len(p),k+len(p)) for k in range(len(p))],tl[cs[i%len(cs)]])
tile(1.38,1.52,64,(0,1));tile(1.22,1.36,48,(2,1,0,1));tile(.02,.34,8,(3,0))
# etoile a huit branches
for q in range(8):
    a=q*math.pi/4;f=lambda r_,b_:(r_*math.cos(a+b_),r_*math.sin(a+b_),.105);mesh([f(.36,-.36),f(.36,.36),f(.72,.30),f(1.18,0),f(.72,-.30)],[(0,1,2,3,4)],tl[0 if q%2 else 2]);mesh([f(1.2,.05),f(.75,.33),f(.75,.45),f(1.2,.735)],[(0,1,2,3)],tl[1])
torus((0,0,.10),1.61,.035,mat('laiton',0xc98f35,.25,1),a=120)
# --- jeep, soldats, palmiers
jeep((4.0,2.5,hz(4,2.5)),-.72)
soldier('Ch35_nonPBR.fbx',(2.35,3.1,hz(2.35,3.1)),-.35,yaw=.2)
soldier('Ch24_nonPBR.fbx',(-2.6,3.0,hz(-2.6,3)),.45,'haut',yaw=-.2)
soldier('Ch26_nonPBR.fbx',(-3.75,2.5,hz(-3.75,2.5)),.65,yaw=-.3)
for i,(x,y,h,l,s) in enumerate(((-7.0,5.2,6.4,.16,1),(-8.9,8.5,7.6,.10,2),(-5.6,10.5,5.2,.22,3),(8.8,8.2,7.2,-.14,4),(7.2,12,5.6,-.24,5),(11.5,10,8,-.05,6),(-12.5,11,8,.06,8))):palm((x,y,hz(x,y)-.1),h,(l*.6,0),s,28,3.2)
# --- camp : sacs de sable, caisses, tente, lanternes
bag=mat('jute',0xb09a6c,.95,bump=.8,bs=26,var=.2)
def sacs(cx,cy,rot,n,l):
    g=empty('s',(cx,cy,hz(cx,cy)),rot)
    for k in range(l):
        for i in range(n-(k%2)):sph(((i-(n-1)/2+(k%2)*.5)*.50,r.uniform(-.03,.03),.11+k*.185),(.285,.17,.115),bag,g,20,(r.uniform(-.06,.06),r.uniform(-.05,.05),r.uniform(-.09,.09)))
sacs(-3.1,4.3,.08,7,4);sacs(-5.25,3.4,1.1,5,4);sacs(6.7,1.2,-1.0,4,3)
cw=mat('caisse',0x5d6a3c,.7,bump=.3,bs=30,var=.3);cd=mat('caisse2',0x8a6236,.75,bump=.4,bs=22,var=.35)
def caisse(x,y,z,s,rot,m):
    g=empty('c',(x,y,z),rot);box((0,0,s[2]/2),s,m,g,bv=.015)
    for q in(-1,1):box((q*s[0]*.36,0,s[2]/2),(.05,s[1]+.03,s[2]+.03),mat('fer',0x2b2d2a,.5,.6),g,bv=.006)
    for q in(-1,1):torus((q*(s[0]/2+.02),0,s[2]*.6),.06,.012,mat('fer',0x2b2d2a,.5,.6),g,(0,math.pi/2,0),20,8)
z0=hz(-5.6,1.9);caisse(-5.6,1.9,z0,(1.1,.6,.45),.25,cw);caisse(-5.5,1.95,z0+.46,(.9,.5,.38),-.05,cw);caisse(-4.75,1.3,hz(-4.75,1.3),(.7,.7,.62),.5,cd);caisse(6.0,3.9,hz(6,3.9),(1,1,.9),.3,cd);caisse(5.0,4.8,hz(5,4.8),(1.2,.7,.55),-.2,cw)
for i,(x,y) in enumerate(((-6.6,2.6),(-6.95,1.9))):
    g=empty('f',(x,y,hz(x,y)));m=mat('fut%d'%i,(0xa8321e,0x2a5a86)[i],.45,.3,var=.4,c2=0x5a3a22);cyl((0,0,0),(0,0,.9),.29,.29,m,g,40)
    for z in(.02,.3,.6,.88):torus((0,0,z),.292,.016,m,g,a=40,b=8)
tm=mat('tente',0x77744c,.95,bump=.5,bs=40,var=.25);g=empty('tente',(-8.2,6.3,hz(-8.2,6.3)),.75);L_=2.3;vs=[];fs=[];nn=24
for s in(-1,1):
    n0=len(vs)
    for j in range(nn+1):
        for i in range(nn+1):
            t=i/nn;u=j/nn;vs.append((s*1.9*t,(u*2-1)*L_,2.35*(1-t)-.28*math.sin(math.pi*t)*(1-.3*math.sin(math.pi*u))-.10*math.sin(math.pi*u)*(1-t)))
    for j in range(nn):
        for i in range(nn):a=n0+j*(nn+1)+i;fs.append((a,a+1,a+nn+2,a+nn+1))
mesh(vs,fs,tm,g,True)
if True:
    l=bpy.data.lights.new('t','POINT');l.energy=160 if NIGHT else 60;l.color=(1,.62,.28);l.shadow_soft_size=.2;o=bpy.data.objects.new('t',l);o.parent=g;o.location=(0,-.6,1.4);sc.collection.objects.link(o)
def lanterne(x,y,z,e):
    k=mat('fer',0x2b2d2a,.5,.6);cyl((x,y,z),(x,y,z+.05),.09,.08,k);cyl((x,y,z+.05),(x,y,z+.22),.055,.055,mat('verre',0xffcf86,.2,emit=0xffa03a,es=26));cyl((x,y,z+.22),(x,y,z+.30),.085,.03,k);torus((x,y,z+.33),.06,.006,k,rot=(math.pi/2,0,0),a=20,b=6)
    l=bpy.data.lights.new('l','POINT');l.energy=e;l.color=(1,.58,.24);l.shadow_soft_size=.08;o=bpy.data.objects.new('l',l);o.location=(x,y-.14,z+.2);sc.collection.objects.link(o)
E_=120 if NIGHT else 34
lanterne(-1.75,.75,hz(-1.75,.75),E_);lanterne(1.80,.65,hz(1.8,.65),E_);lanterne(-4.75,1.25,hz(-4.75,1.3)+.63,E_*.8);lanterne(-3.4,4.2,hz(-3.4,4.2)+.8,E_)
# --- drapeau tunisien
import cairo
S=cairo.ImageSurface(cairo.FORMAT_ARGB32,900,600);c=cairo.Context(S);c.set_source_rgb(.905,0,.075);c.paint();c.set_source_rgb(1,1,1);c.arc(450,300,150,0,7);c.fill();c.set_source_rgb(.905,0,.075);c.arc(450,300,112.5,0,7);c.fill();c.set_source_rgb(1,1,1);c.arc(480,300,90,0,7);c.fill();c.set_source_rgb(.905,0,.075)
for i in range(5):
    a=math.pi+i*4*math.pi/5;(c.move_to if i==0 else c.line_to)(487+67*math.cos(a),300+67*math.sin(a))
c.close_path();c.fill();S.write_to_png('/tmp/tn.png')
px,py=-1.95,5.2;pz=hz(px,py);cyl((px,py,pz),(px,py,pz+5.0),.045,.03,mat('chr',0xb8bcc0,.2,1));sph((px,py,pz+5.03),(.07,)*3,mat('or2',0xd8a93a,.3,.9))
fm=bpy.data.materials.new('drap');fm.use_nodes=True;nt=fm.node_tree;im=nt.nodes.new('ShaderNodeTexImage');im.image=bpy.data.images.load('/tmp/tn.png');b=nt.nodes['Principled BSDF'];nt.links.new(im.outputs['Color'],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.75;nt.links.new(im.outputs['Color'],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.05 if NIGHT else .16
n1,n2=60,30;vs=[];fs=[];uv=[]
for j in range(n2+1):
    for i in range(n1+1):u=i/n1;v=j/n2;vs.append((px+.04+1.86*u,py+.20*math.sin(u*8.5+v*1.1)*u**.6,pz+3.62+1.30*v-.22*u*u+.05*math.sin(u*6+v*2)*u));uv.append((u,v))
for j in range(n2):
    for i in range(n1):a=j*(n1+1)+i;fs.append((a,a+1,a+n1+2,a+n1+1))
o=mesh(vs,fs,fm,None,True);ul=o.data.uv_layers.new()
for lp in o.data.loops:ul.data[lp.index].uv=uv[lp.vertex_index]
# --- touffes d'herbe seche et galets
gr=[mat('h%d'%i,c,.8) for i,c in enumerate((0xb59a55,0x8f8a45,0x6f7a3a))]
for t in range(90):
    x=r.uniform(-13,13);y=r.uniform(-2.5,15)
    if math.hypot(x,y)<2.6 or (abs(x)<2 and y<1):continue
    vs=[];fs=[]
    for k in range(46):
        a=r.uniform(0,7);l=r.uniform(.14,.42);b_=Vector((x+r.gauss(0,.09),y+r.gauss(0,.09),hz(x,y)-.01));d=Vector((math.cos(a),math.sin(a),0));w=d.cross(Vector((0,0,1)))*.006;md=b_+d*l*.25+Vector((0,0,l*.7));tp=b_+d*l*.62+Vector((0,0,l));n=len(vs);vs+=[b_-w,b_+w,md+w,tp,md-w];fs.append((n,n+1,n+2,n+3,n+4))
    mesh(vs,fs,gr[t%3])
for t in range(160):
    x=r.uniform(-12,12);y=r.uniform(-4,14);s=r.uniform(.02,.09)*(1 if t%14 else 3.2)
    if math.hypot(x,y)<1.9:continue
    sph((x,y,hz(x,y)+s*.2),(s*r.uniform(.8,1.3),s,s*.62),mat('galet',0x9a866a,.9,bump=.6,bs=20,var=.3),None,10,(0,0,r.uniform(0,3)))
# --- avion et parachutes au loin
pm=mat('avion',0x5a6266,.5,.4);g=empty('av',(15,95,24),0);g.rotation_euler=(.06,-.05,-1.9);g.scale=(1.0,)*3
sph((0,0,0),(7.5,.95,1.05),pm,g,30);box((-.3,0,.75),(1.9,17,.22),pm,g,bv=.08);box((-6.3,0,.7),(1.1,5.4,.16),pm,g,bv=.06);box((-6.5,0,1.7),(1.5,.18,2.6),pm,g,(0,-.3,0),.06)
for y in(-5.4,-2.9,2.9,5.4):sph((.6,y,.55),(1.35,.36,.4),pm,g,16);cyl((1.95,y,.55),(1.98,y,.55),1.05,1.05,mat('hel',0xb8b8b0,.3,trans=.93),g)
if MODE!='win':
  for i,(x,y,z,s,cc) in enumerate(((-9.5,60,17.5,1.6,0xe8641e),(-3.5,75,19,1.6,0xf0e8d8),(4,66,14.2,1.5,0xc8281e),(9.5,85,20.5,1.6,0x2f8a5a))):
    m=mat('par%d'%i,cc,.7);bm=[];vs=[];fs=[];n=32;k=8
    for a in range(k+1):
        t=a/k*1.35
        for b_ in range(n):p=b_/n*math.tau;rr=s*(1+.05*abs(math.sin(p*5)));vs.append((x+rr*math.sin(t)*math.cos(p),y+rr*math.sin(t)*math.sin(p),z+s*.8*math.cos(t)))
    for a in range(k):
        for b_ in range(n):fs.append((a*n+b_,a*n+(b_+1)%n,(a+1)*n+(b_+1)%n,(a+1)*n+b_))
    mesh(vs,fs,m,None,True)
    for b_ in range(0,n,4):p=b_/n*math.tau;cyl((x+s*.98*math.cos(p),y+s*.98*math.sin(p),z+.2),(x,y,z-2.3),.022,.022,mat('blk',0x17181a,.6,.1),None,5)
    sph((x,y,z-2.9),(.24,.2,.62),mat('blk',0x17181a,.6,.1),None,12)
# --- ciel
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;nt=w.node_tree;L=nt.links;bg=nt.nodes['Background'];tc=nt.nodes.new('ShaderNodeTexCoord');sx=nt.nodes.new('ShaderNodeSeparateXYZ');L.new(tc.outputs['Generated'],sx.inputs['Vector'])
def ramp(stops,inp):
    q=nt.nodes.new('ShaderNodeValToRGB');e=q.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for k,(p,c_) in enumerate(stops):e[k].position=p;e[k].color=c_ if isinstance(c_,tuple) else hexc(c_)
    L.new(inp,q.inputs['Fac']);return q.outputs['Color']
mul=lambda c_,k:tuple(v*k for v in c_[:3])+(1,)
if NIGHT:base=ramp([(0,0x2a3a66),(.05,0x263660),(.22,0x141f48),(.6,0x080e28)],sx.outputs['Z'])
else:base=ramp([(0,0xffb060),(.035,0xffa45c),(.11,0xf28f72),(.24,0xb088a0),(.45,0x6a88b8),(.9,0x3a5f9a)],sx.outputs['Z'])
# nuages etires
mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.5,1.5,7.5);L.new(tc.outputs['Generated'],mp.inputs['Vector']);n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.1;n.inputs['Detail'].default_value=10;n.inputs['Roughness'].default_value=.6;n.inputs['Distortion'].default_value=.35;L.new(mp.outputs['Vector'],n.inputs['Vector'])
cf=ramp([(.50,(0,0,0,1)),(.70,(1,1,1,1))],n.outputs['Fac']);cc=ramp([(0,0xfff0c0),(.12,0xffc48a),(.3,0xf4a0a0),(.7,0xd8c0d0)] if not NIGHT else [(0,0x4a5680),(.3,0x2c3a66),(.7,0x1c2850)],sx.outputs['Z'])
mx_=nt.nodes.new('ShaderNodeMix');mx_.data_type='RGBA';L.new(cf,mx_.inputs[0]);L.new(base,mx_.inputs[6]);L.new(cc,mx_.inputs[7]);res=mx_.outputs[2]
# halo du soleil / lune
sd=Vector((math.sin(.045)*math.cos(.075),math.cos(.045)*math.cos(.075),math.sin(.075))) if not NIGHT else Vector((math.sin(-.20)*math.cos(.27),math.cos(-.20)*math.cos(.27),math.sin(.27)))
dp=nt.nodes.new('ShaderNodeVectorMath');dp.operation='DOT_PRODUCT';L.new(tc.outputs['Generated'],dp.inputs[0]);dp.inputs[1].default_value=sd
def powr(e,k):
    a=nt.nodes.new('ShaderNodeMath');a.operation='POWER';a.use_clamp=True;L.new(dp.outputs['Value'],a.inputs[0]);a.inputs[1].default_value=e;m=nt.nodes.new('ShaderNodeMath');m.operation='MULTIPLY';L.new(a.outputs[0],m.inputs[0]);m.inputs[1].default_value=k;return m.outputs[0]
def addc(res,f,c_):
    m=nt.nodes.new('ShaderNodeVectorMath');m.operation='SCALE';m.inputs[0].default_value=hexc(c_)[:3];L.new(f,m.inputs['Scale']);a=nt.nodes.new('ShaderNodeVectorMath');a.operation='ADD';L.new(res,a.inputs[0]);L.new(m.outputs[0],a.inputs[1]);return a.outputs[0]
if NIGHT:res=addc(addc(res,powr(12000,14),0xf4f2e4),powr(60,.28),0x8fa8e0)
else:res=addc(addc(addc(res,powr(9000,45),0xfff0c8),powr(180,1.6),0xffc070),powr(9,.65),0xff9048)
L.new(res,bg.inputs['Color']);bg.inputs['Strength'].default_value=1.0 if not NIGHT else .9
# --- lumieres
def sun(e,col,rot,ang):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=col;l.angle=ang;o=bpy.data.objects.new('s',l);o.rotation_euler=rot;sc.collection.objects.link(o)
def area(p,t,e,col,s):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=s;o=bpy.data.objects.new('a',l);o.location=p;o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;o.visible_glossy=False;sc.collection.objects.link(o)
el,az=(math.radians(14),-.42) if not NIGHT else (math.radians(38),-.5)
d=Vector((math.sin(az)*math.cos(el),math.cos(az)*math.cos(el),math.sin(el)));sun(9 if not NIGHT else .55,(1,.62,.32) if not NIGHT else (.55,.7,1),d.to_track_quat('Z','Y').to_euler(),.02)
area((-5,-7,5.5),(0,2,.8),420 if not NIGHT else 150,(1,.86,.72) if not NIGHT else (.6,.72,1),5);area((6,-5,4),(2,2,.8),200 if not NIGHT else 70,(.75,.85,1),4)
if MODE=='win':area((0,14,16),(0,0,0),1500,(1,.6,.35),9);area((-9,9,12),(0,1,0),700,(1,.25,.3),5);area((9,9,12),(0,1,0),700,(.3,.9,.6),5)
# --- camera
c_=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c_);sc.collection.objects.link(co);co.location=(.0,-8.1,1.55);co.rotation_euler=(math.radians(90),0,0);c_.lens=26;c_.shift_y=-.022;c_.dof.use_dof=True;c_.dof.focus_distance=9.6;c_.dof.aperture_fstop=2.8;sc.camera=co
sc.render.filepath=OUT;sc.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
