# Flotte vue du ciel : chaque piece mobile (roue, guidon, tourelle) est rendue a part. Avant = -Y, unites = metres
import sys,json;sys.path.insert(0,'.')
import bpy;bpy.ops.wm.read_factory_settings(use_empty=True)
import lib,jeep as J
from lib import *
PPM=130;SPP=int(sys.argv[2]) if len(sys.argv)>2 else 40;only=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else None
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=SPP;sc.cycles.use_denoising=True;sc.render.film_transparent=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.62
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;c.type='ORTHO';co.location=(0,0,12);co.rotation_euler=(0,0,-math.pi/2)
def area(p,e,col,s,sy=None):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.color=col;l.size=s
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('a',l);o.location=p;o.rotation_euler=(Vector((0,0,.8))-Vector(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
area((4,3.4,8),1500,(1,.93,.82),1.4);area((-6,-4,6),260,(.7,.84,1),5);area((-1.6,0,9),420,(1,1,1),5,8)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.56,.64,1);w.node_tree.nodes['Background'].inputs[1].default_value=.6
META={}
def rend(g,n,L,W,cy=0):
    """L,W : cadre en metres, centre en (0,cy)"""
    co.location=(0,cy,12);bpy.context.view_layer.update();rx,ry=int(L*PPM),int(W*PPM);sc.render.resolution_x=rx;sc.render.resolution_y=ry;c.ortho_scale=max(L,W);sc.render.filepath='/tmp/vh2/%s.png'%n;bpy.ops.render.render(write_still=True);META[n]=[rx,ry]
def clear(g):
    for o in list(g.children_recursive)+[g]:bpy.data.objects.remove(o,do_unlink=True)
want=lambda n:only is None or n in only
k=mat('blk',0x17181a,.6,.1);ty=mat('tyre',0x17181b,.85,bump=.3,bs=40);chm=mat('chr',0xc4c8cc,.18,1);dm=mat('dm',0x33373c,.4,.8);gl=mat('vit',0x0f1a20,.05,.35,coat=1);hl=mat('hl',0xfff2cf,.2,emit=0xffe6b8,es=3.2);rl=mat('rl',0xc01810,.25,emit=0xff2010,es=1.4);orr=mat('or',0xff8a1a,.3,emit=0xff7a10,es=.7);seat=mat('seat',0x24211f,.7,bump=.4,bs=40)
def paint(h,n=None,dirt=.16):return mat(n or 'p%06x'%h,h,.22,.15,coat=1,var=dirt,vs=1.3)
def loft(S,m,par,n=36,e=.62,cap=True):
    """S : (y, demi-largeur, z bas, z haut) ; sections super-elliptiques"""
    vs=[];fs=[];sg=lambda a:math.copysign(abs(a)**e,a)
    for y,hw,z0,z1 in S:
        for i in range(n):a=i/n*math.tau;vs.append((hw*sg(math.cos(a)),y,(z0+z1)/2+(z1-z0)/2*sg(math.sin(a))))
    for j in range(len(S)-1):
        for i in range(n):fs.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    if cap:fs+=[tuple(range(n)),tuple((len(S)-1)*n+i for i in range(n))]
    o=mesh(vs,fs,m,par,True);bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free();md=o.modifiers.new('s','SUBSURF');md.levels=md.render_levels=2;return o
def wheel(p,par,r=.34,wd=.20,knob=.05,rim=chm):
    g=empty('w',p,0,par);cyl((-wd/2,0,0),(wd/2,0,0),r,r,ty,g,40);torus((0,0,0),r-.02,.03,ty,g,(0,math.pi/2,0))
    n=26
    for i in range(n):
        a=i/n*math.tau
        for s in(-1,0,1):
            b=a+(.12 if s else 0);box((s*wd*.36,math.cos(b)*(r+.008),math.sin(b)*(r+.008)),(wd*.3,knob,.05),ty,g,(b+math.pi/2,0,.2*s),.006,1)
    cyl((-wd/2-.012,0,0),(wd/2+.012,0,0),r*.55,r*.55,rim,g,28);cyl((-wd/2-.03,0,0),(wd/2+.03,0,0),r*.16,r*.16,dm,g,16);return g
def recolor(a,b,a2):
    for n in('jp','jpd'):
        if n in MT:del MT[n]
    mat('jp',a,.42,.1,bump=.05,bs=90,var=.35,vs=2.2,c2=b,coat=.25);mat('jpd',a2,.5,.1)
def rm(g,f):
    bpy.context.view_layer.update()
    for o in list(g.children_recursive):
        if o.type=='MESH' and f(o.matrix_world.translation,o):bpy.data.objects.remove(o,do_unlink=True)
def mg(g,z,barrel=1.15,dbl=0):
    m=mat('mitr',0x1f2327,.32,.85);gn=MT.get('jpd')
    for x in((-.09,.09) if dbl else (0,)):
        box((x,.02,z),(.13,.62,.14),m,g,bv=.02);cyl((x,-.25,z+.01),(x,-barrel,z+.01),.030,.026,m,g);cyl((x,-.35,z+.01),(x,-.72,z+.01),.048,.048,m,g,20);cyl((x,-barrel,z+.01),(x,-barrel-.13,z+.01),.045,.045,m,g,18)
        for i in range(5):torus((x,-.38-i*.075,z+.01),.048,.007,m,g,(math.pi/2,0,0),20,8)
    box((.20,.02,z-.03),(.17,.28,.18),mat('cm',0x55603a,.6),g,bv=.015);cyl((-.09,.36,z),(.09,.36,z),.02,.02,m,g,12);box((0,-.16,z-.02),(.66,.035,.40),gn,g,(.25,0,0),.02);box((0,-.16,z+.1),(.14,.05,.16),k,g,bv=.01)
# ---------- deux roues ----------
def bars(g,y,z,h,col=k):
    cyl((-.30,y-.02,z),(.30,y-.02,z),.014,.014,chm,g,12)
    for s in(-1,1):cyl((s*.30,y-.02,z),(s*.41,y+.05,z),.021,.021,k,g,14);cyl((s*.29,y-.07,z+.005),(s*.40,y-.02,z+.005),.007,.006,chm,g,8)
def moto():
    red=paint(0xc8261c);wht=paint(0xe9e6df);g=empty('mt')
    if want('moto_g'):
        f=empty('f',(0,0,0),0,g);wheel((0,-.78,.33),f,.33,.11,.055)
        for s in(-1,1):cyl((s*.085,-.76,.33),(s*.085,-.46,1.0),.026,.028,chm,f,16)
        loft([(-1.12,.03,.60,.64),(-1.0,.07,.64,.72),(-.8,.085,.70,.78),(-.55,.08,.70,.77),(-.42,.05,.68,.72)],red,f);box((0,-.45,1.0),(.24,.10,.05),dm,f);bars(f,-.44,1.06,1.05)
        loft([(-.68,.07,.78,.96),(-.62,.12,.76,1.02),(-.54,.11,.78,1.0)],wht,f);cyl((0,-.70,.89),(0,-.66,.89),.065,.075,hl,f,24)
        for s in(-1,1):cyl((s*.22,-.44,1.06),(s*.32,-.52,1.24),.006,.006,k,f,8);sph((s*.33,-.53,1.27),(.06,.018,.04),k,f,14)
        rend(g,'moto_g',2.6,1.3);clear(f)
    if want('moto'):
        wheel((0,.70,.33),g,.33,.13,.055);loft([(.98,.02,.72,.76),(.86,.09,.74,.84),(.6,.10,.76,.86),(.45,.09,.74,.84)],red,g)
        loft([(-.40,.07,.72,.90),(-.30,.15,.66,1.0),(-.12,.17,.66,1.02),(.06,.12,.68,.96),(.14,.08,.7,.9)],red,g);box((0,-.18,1.018),(.07,.34,.012),wht,g,bv=.004);cyl((0,-.2,1.0),(0,-.2,1.045),.04,.036,chm,g,20)
        loft([(.02,.08,.80,.90),(.16,.125,.78,.93),(.45,.14,.80,.94),(.72,.12,.82,.96),(.86,.06,.84,.93)],seat,g)
        for s in(-1,1):loft([(-.36,.03,.6,.86),(-.2,.05,.56,.92),(.0,.03,.62,.86)],red,empty('q',(s*.17,0,0),0,g));cyl((s*.12,.05,.42),(s*.29,.05,.40),.02,.02,dm,g,12);cyl((s*.10,.15,.5),(s*.09,.70,.33),.02,.02,dm,g,12)
        box((0,-.1,.5),(.24,.42,.3),dm,g,bv=.05)
        for i in range(5):box((0,-.12,.42+i*.05),(.32,.3,.02),chm,g,bv=.005)
        cyl((-.16,-.16,.42),(-.18,.3,.5),.03,.03,chm,g,16);cyl((-.18,.3,.5),(-.20,.86,.66),.045,.055,chm,g,24);box((0,.95,.80),(.13,.05,.05),rl,g,bv=.01)
        for s in(-1,1):box((s*.11,.9,.78),(.07,.04,.03),orr,g,bv=.008)
        rend(g,'moto',2.6,1.3)
    clear(g)
def vespa():
    cl=paint(0x5fb7ae);cr=paint(0xefe6d2);g=empty('vs')
    if want('vespa_g'):
        f=empty('f',(0,0,0),0,g);wheel((0,-.66,.24),f,.23,.11,.03);loft([(-.92,.03,.34,.42),(-.8,.09,.40,.50),(-.62,.10,.42,.54),(-.46,.08,.42,.5)],cl,f);bars(f,-.40,1.02,1);loft([(-.56,.06,.94,1.06),(-.46,.12,.92,1.10),(-.34,.09,.94,1.06)],cl,f);cyl((0,-.585,1.0),(0,-.54,1.0),.062,.07,hl,f,24)
        for s in(-1,1):cyl((s*.2,-.4,1.02),(s*.34,-.44,1.22),.006,.006,chm,f,8);cyl((s*.35,-.46,1.24),(s*.35,-.44,1.24),.05,.05,chm,f,20)
        rend(g,'vespa_g',2.2,1.2);clear(f)
    if want('vespa'):
        wheel((0,.58,.24),g,.23,.12,.03);loft([(-.52,.12,.3,.98),(-.46,.24,.26,1.0),(-.40,.22,.26,.96)],cl,g);box((0,-.16,.27),(.40,.56,.05),cr,g,bv=.02)
        for i in range(4):box(((i-1.5)*.08,-.16,.30),(.02,.5,.012),k,g,bv=.004)
        loft([(.02,.13,.3,.72),(.14,.2,.28,.76),(.45,.21,.3,.78),(.75,.15,.34,.72),(.92,.06,.4,.6)],cl,g)
        for s in(-1,1):loft([(.18,.03,.34,.56),(.35,.085,.28,.64),(.62,.085,.3,.64),(.82,.03,.36,.54)],cl,empty('q',(s*.19,0,0),0,g))
        loft([(.0,.08,.76,.84),(.12,.14,.75,.87),(.4,.155,.76,.88),(.62,.12,.77,.89),(.7,.05,.79,.86)],mat('sm',0x6b3a22,.5,bump=.3,bs=50),g);box((0,.90,.60),(.12,.05,.07),rl,g,bv=.015)
        for x in(-.1,0,.1):cyl((x,.72,.82),(x,.95,.82),.01,.01,chm,g,8)
        cyl((-.12,.95,.82),(.12,.95,.82),.01,.01,chm,g,8);rend(g,'vespa',2.2,1.2)
    clear(g)
# ---------- quad et buggy ----------
def quad():
    y=paint(0xe08a1e);g=empty('qd')
    if want('quad_w'):
        a=wheel((0,0,.3),g,.29,.27,.06);rend(g,'quad_w',.9,.6);clear(a)
    if want('quad_g'):
        f=empty('f',(0,0,0),0,g);bars(f,-.30,.98,1);box((0,-.32,.98),(.2,.12,.08),k,f,bv=.02);rend(g,'quad_g',2.4,1.5);clear(f)
    if want('quad'):
        for s in(-1,1):wheel((s*.50,.62,.3),g,.31,.30,.06);cyl((s*.12,.62,.32),(s*.4,.62,.3),.03,.03,dm,g);cyl((s*.12,-.5,.36),(s*.4,-.62,.3),.02,.02,dm,g);cyl((s*.12,-.7,.36),(s*.4,-.62,.3),.02,.02,dm,g);cyl((s*.13,-.55,.6),(s*.36,-.60,.36),.035,.035,mat('ress',0xc02818,.4),g,14)
        for s in(-1,1):loft([(-.92,.10,.60,.68),(-.80,.17,.62,.72),(-.58,.19,.64,.74),(-.40,.12,.60,.70)],y,empty('q',(s*.42,0,0),0,g));loft([(.34,.12,.62,.70),(.5,.2,.64,.75),(.75,.2,.64,.75),(.92,.12,.6,.70)],y,empty('q',(s*.42,0,0),0,g));box((s*.30,-.02,.36),(.26,.5,.04),dm,g,bv=.01)
        loft([(-1.0,.13,.5,.68),(-.85,.22,.48,.78),(-.55,.24,.48,.86),(-.25,.17,.5,.92),(.0,.13,.5,.86)],y,g);loft([(-.1,.10,.78,.88),(.05,.15,.76,.92),(.4,.17,.78,.94),(.62,.14,.8,.96),(.72,.06,.82,.92)],seat,g)
        for s in(-1,1):sph((s*.15,-.95,.66),(.075,.05,.055),hl,g,20)
        for yy,n,z in((.82,5,.80),(-.72,4,.86)):
            for i in range(n):box(((i-(n-1)/2)*.12,yy,z),(.018,.34,.018),k,g,bv=.004)
            for q in(-.16,.16):box((0,yy+q,z),(n*.12+.06,.02,.02),k,g,bv=.004)
        box((0,.84,.90),(.36,.24,.16),mat('bag',0x6d6242,.95,bump=.7,bs=22),g,bv=.05)
        for s in(-1,1):box((s*.22,1.0,.62),(.1,.03,.05),rl,g,bv=.008)
        box((0,-1.08,.52),(.5,.05,.05),k,g,bv=.02);rend(g,'quad',2.4,1.5)
    clear(g)
def buggy():
    o_=paint(0x2f7fb8);wh=paint(0xf0ece2);g=empty('bg')
    if want('buggy_w'):
        a=wheel((0,0,.4),g,.37,.27,.06,mat('jante',0xd9b23a,.3,.9));rend(g,'buggy_w',1.05,.6);clear(a)
    if want('buggy'):
        for s in(-1,1):
            wheel((s*.78,1.12,.42),g,.42,.36,.07,mat('jante',0xd9b23a,.3,.9))
            for q in(-.18,.18):cyl((s*.28,1.12+q,.44),(s*.62,1.12,.42),.022,.022,dm,g);cyl((s*.26,-1.2+q,.44),(s*.62,-1.2,.42),.02,.02,dm,g)
            cyl((s*.26,1.0,.95),(s*.58,1.12,.5),.045,.045,mat('ress2',0xe8c020,.4),g,16);cyl((s*.24,-1.1,.86),(s*.56,-1.2,.5),.04,.04,mat('ress2',0xe8c020,.4),g,16)
        loft([(-1.78,.14,.38,.56),(-1.6,.26,.34,.68),(-1.2,.33,.32,.80),(-.75,.44,.32,.94),(-.5,.48,.32,.98)],o_,g);box((0,-1.12,.80),(.16,1.0,.02),wh,g,(.19,0,0),.004);box((0,.1,.36),(.96,1.3,.1),k,g)
        for s in(-1,1):loft([(-.55,.05,.36,.84),(-.1,.09,.34,.78),(.4,.09,.34,.80),(.75,.05,.4,.8)],o_,empty('q',(s*.52,0,0),0,g));box((s*.24,.30,.62),(.38,.42,.12),seat,g,bv=.05);box((s*.24,.56,.92),(.36,.13,.6),mat('sb',0x8e2018,.6,bump=.3,bs=40),g,(-.2,0,0),.05)
        torus((.24,-.18,.98),.15,.016,k,g,(1.1,0,0),30,8);T=lambda a,b,r=.026:cyl(a,b,r,r,dm,g,14)
        for s in(-1,1):T((s*.50,-.55,.92),(s*.42,-.12,1.55));T((s*.42,-.12,1.55),(s*.42,.62,1.58));T((s*.42,.62,1.58),(s*.36,1.35,.86));T((s*.50,.60,.7),(s*.42,.62,1.58))
        T((-.42,-.12,1.55),(.42,-.12,1.55));T((-.42,.62,1.58),(.42,.62,1.58));T((-.42,-.12,1.55),(.42,.62,1.58),.018);T((-.36,1.35,.86),(.36,1.35,.86))
        for x in(-.27,-.09,.09,.27):cyl((x,-.20,1.62),(x,-.13,1.62),.07,.055,k,g,20);cyl((x,-.205,1.62),(x,-.19,1.62),.056,.056,hl,g,20)
        box((0,1.0,.66),(.46,.5,.34),dm,g,bv=.04)
        for i in range(5):box((0,.84+i*.08,.85),(.36,.045,.05),chm,g,bv=.01)
        for s in(-1,1):cyl((s*.14,1.2,.74),(s*.20,1.72,.92),.05,.06,chm,g,20)
        wheel((0,1.42,.98),g,.30,.16,.05) if 0 else None
        for s in(-1,1):sph((s*.17,-1.66,.60),(.07,.06,.07),hl,g,18);box((s*.30,1.42,.86),(.1,.04,.05),rl,g,bv=.01)
        box((0,-1.86,.42),(.7,.06,.06),k,g,bv=.02);cyl((-.4,.66,1.5),(-.42,.8,2.6),.008,.004,k,g,8);cyl((-.42,.8,2.55),(-.42,1.08,2.5),.004,.004,k,g,6);mesh([(-.42,.8,2.58),(-.42,1.12,2.52),(-.42,.8,2.4)],[(0,1,2)],mat('dr',0xe01020,.7),g)
        rend(g,'buggy',4.2,2.3)
    clear(g)
# ---------- voitures civiles ----------
def car(n,col,kind='berline',roof=None):
    if not want(n):return
    p=paint(col,dirt=.07);g=empty('car');van=kind in('louage','fourgon');L=5.0 if van else 4.35;h=L/2
    for s in(-1,1):
        for y in(-h*.62,h*.60):cyl((s*.70,y,.32),(s*.875,y,.32),.32,.32,ty,g,30)
    if van:
        loft([(-h,.62,.3,.66),(-h+.08,.80,.26,.86),(-h+.45,.88,.25,1.02),(-h+.9,.90,.25,1.12),(h-.5,.90,.25,1.12),(h-.06,.88,.27,1.08),(h,.80,.3,1.0)],p,g,e=.42);loft([(-h+.78,.74,1.0,1.12),(-h+1.35,.80,1.0,1.85),(-h+1.7,.82,1.0,1.95),(h-.4,.82,1.0,1.95),(h-.08,.78,1.0,1.8)],gl,g,e=.42);loft([(-h+1.35,.70,1.80,1.90),(-h+1.6,.785,1.84,1.985),(h-.35,.785,1.84,1.985),(h-.12,.72,1.8,1.93)],roof or p,g,e=.36)
        for s in(-1,1):box((s*.80,.9 if kind=='fourgon' else 1.95,1.5),(.06,2.6 if kind=='fourgon' else .5,.7),p,g,bv=.02);box((s*.80,-.75,1.5),(.06,.09,.7),p,g,bv=.02)
    else:
        S=[(-h,.58,.32,.54),(-h+.07,.74,.27,.64),(-h+.4,.83,.24,.74),(-h+1.1,.87,.23,.88),(-.5,.88,.23,.93),(.9,.88,.23,.94),(h-.7,.86,.24,.93),(h-.12,.78,.27,.86),(h,.62,.34,.74)];loft(S,p,g,e=.48)
        a,b=(-.78,1.62) if kind!='compacte' else(-.72,1.86)
        loft([(a,.70,.84,.94),(a+.32,.68,.84,1.20),(a+.68,.65,.84,1.39),(.35,.645,.84,1.43),(b-.62,.64,.84,1.39),(b-.28,.655,.84,1.17),(b,.67,.84,.95)],gl,g,e=.46);loft([(a+.60,.55,1.30,1.37),(a+.78,.60,1.34,1.435),(.35,.61,1.36,1.465),(b-.78,.60,1.34,1.43),(b-.58,.55,1.3,1.375)],roof or p,g,e=.36)
        for s in(-1,1):
            for u,v in(((s*.70,a+.08,.92),(s*.60,a+.70,1.38)),((s*.61,b-.66,1.38),(s*.68,b-.08,.92)),((s*.70,.30,.93),(s*.625,.32,1.40))):cyl(u,v,.036,.03,p,g,12)
        for s in(-1,1):box((s*.42,-h+.80,.835),(.012,1.05,.01),k,g,(.13,0,s*.05),.002)
        box((0,h-.66,.945),(1.2,.012,.008),k,g,bv=.002)
        for s in(-1,1):
            for y in(-.55,.32,1.12):box((s*.872,y,.72),(.02,.012,.36),k,g,bv=.002)
    for s in(-1,1):
        y0=-h+(.55 if not van else .9)
        sph((s*.60,-h+.13,.60 if not van else .74),(.17,.12,.075),hl,g,24);box((s*.62,h-.05,.74 if not van else .9),(.26,.09,.12),rl,g,bv=.03);loft([(-.05,.05,-.05,.05),(0,.09,-.06,.07),(.07,.07,-.05,.06)],p,empty('r',(s*.98,-.62 if not van else -1.35,1.0 if not van else 1.2),0,g));cyl((s*.12,-.86 if not van else -h+.92,.93 if not van else 1.13),(s*.5,-.62 if not van else -h+1.2,1.09 if not van else 1.5),.009,.007,k,g,8)
    box((0,-h+.0,.40),(1.3,.05,.12),k,g,bv=.02)
    if kind=='taxi':
        box((0,.35,1.50),(.62,.24,.14),mat('tx',0xfff6dc,.3,emit=0xffe9a0,es=.9),g,bv=.03);box((0,.35,1.573),(.40,.09,.006),k,g,bv=.002)
        for s in(-1,1):
            for i in range(9):box((s*.885,-.75+i*.2,.62),(.012,.1,.08),k if i%2 else mat('tw',0xf4f0e6,.5),g,bv=.002)
    if kind=='louage':
        rd=mat('lr',0xc81e1e,.35,coat=.6)
        for s in(-1,1):box((s*.52,.55,1.975),(.12,3.3,.02),rd,g,bv=.006);cyl((s*.62,-.8,2.06),(s*.62,2.1,2.06),.018,.018,dm,g,10)
        for i in range(6):cyl((-.62,-.7+i*.55,2.05),(.62,-.7+i*.55,2.05),.014,.014,dm,g,10)
        for x,y,sx,sy,sz,cc in((-.25,.0,.5,.7,.26,0x7a2f24),(.28,.1,.42,.55,.22,0x2f5f8a),(.05,.95,.8,.6,.3,0x8a7a44),(-.2,1.7,.55,.5,.24,0x3c6b46),(.36,1.65,.36,.5,.3,0xb06a28)):box((x,y,2.08+sz/2),(sx,sy,sz),mat('bg%x'%cc,cc,.8,bump=.4,bs=25,var=.25),g,(0,0,r_.uniform(-.1,.1)),.05)
        for y in(.0,.95,1.65):cyl((-.6,y,2.36),(.6,y,2.36),.008,.008,k,g,6)
    if kind=='fourgon':
        for i in range(6):box((0,-.55+i*.5,1.99),(1.3,.03,.015),p,g,bv=.004)
        box((.2,.4,2.0),(.42,.42,.05),dm,g,bv=.01)
    if kind=='police':
        box((0,.2,1.50),(.95,.14,.09),k,g,bv=.02);box((-.28,.2,1.52),(.36,.13,.09),mat('pb',0x1040ff,.2,emit=0x2050ff,es=5),g,bv=.03);box((.28,.2,1.52),(.36,.13,.09),mat('pr2',0xff1010,.2,emit=0xff1818,es=4),g,bv=.03)
    rend(g,n,5.4,2.4);clear(g)
r_=random.Random(3)
moto();vespa();quad();buggy()
if want('tout'):recolor(0x66724a,0x8a7f58,0x4a5230);g=J.jeep((0,0,0),0);box((.02,.62,1.0),(1.1,.1,.05),k,g);rend(g,'tout',4.6,2.4);clear(g)
if want('jeep_w'):
    g=empty('x');wheel((0,0,.4),g,.40,.24,.06);rend(g,'jeep_w',1.05,.6);clear(g)
if want('pickup') or want('pickup_t'):
    recolor(0xa88a58,0x7d6236,0x7a6238);g=J.jeep((0,0,0),0);rm(g,lambda p,o:p.y>.28 and p.z>1.0 or(p.y>.4 and .7<p.z<1.0 and abs(p.x)<.5) or 1.7<p.z);p=MT['jp']
    box((0,.10,1.60),(1.22,.92,.10),p,g,bv=.05);box((0,.55,1.3),(1.18,.06,.56),p,g);box((0,.10,1.655),(.9,.6,.02),MT['jpd'],g,bv=.006)
    for s in(-1,1):box((s*.60,.10,1.32),(.05,.8,.5),gl,g,bv=.01);box((s*.63,1.28,1.02),(.08,1.36,.44),p,g,bv=.03)
    box((0,1.28,.82),(1.2,1.3,.05),mat('benne',0x4a3f2c,.8,bump=.4,bs=20),g);box((0,1.95,1.02),(1.26,.07,.44),p,g,bv=.03)
    for i in range(7):box((0,.72+i*.19,.855),(1.12,.05,.02),MT['jpd'],g,bv=.005)
    cyl((0,1.2,.85),(0,1.2,1.5),.10,.07,k,g);box((-.38,1.70,1.0),(.34,.34,.3),mat('cb',0x8a6236,.75,bump=.4,bs=22,var=.35),g);box((.42,1.72,1.0),(.28,.3,.3),mat('cm',0x55603a,.6),g);rend(g,'pickup',4.6,2.4);clear(g)
    g=empty('t');cyl((0,0,1.4),(0,0,1.56),.1,.1,k,g);mg(g,1.64);rend(g,'pickup_t',3.2,1.0);clear(g)
if want('jeep') or want('jeep_t'):
    recolor(0x6d7a80,0x525c60,0x4b5458);g=J.jeep((0,0,0),0);rm(g,lambda p,o:p.y>-.36 and p.z>1.0);p=MT['jp'];d=MT['jpd']
    box((0,.72,1.36),(1.36,2.36,.72),p,g,bv=.09,taper=(.80,.90,0));box((0,.74,1.735),(.86,1.8,.04),d,g,bv=.015);box((0,-.42,1.42),(.98,.05,.30),gl,g,(-.42,0,0),.02)
    for s in(-1,1):
        for y in(.1,.85,1.5):box((s*.655,y,1.45),(.04,.42,.2),gl,g,(0,-s*.19,0),.015)
        for y in(-.2,.3,.8,1.3,1.8):cyl((s*.52,y,1.72),(s*.52,y,1.745),.022,.022,chm,g,10)
    torus((0,.75,1.76),.40,.04,d,g);box((-.42,1.62,1.80),(.3,.4,.18),mat('bag',0x6d6242,.95,bump=.7,bs=22),g,bv=.05);cyl((.42,1.62,1.75),(.44,1.7,2.9),.012,.006,k,g,8);rend(g,'jeep',4.6,2.4);clear(g)
    g=empty('t');cyl((0,0,1.76),(0,0,1.9),.37,.34,p,g,40);torus((0,0,1.9),.33,.03,d,g);box((0,.2,1.95),(.4,.3,.12),p,g,bv=.03);mg(g,2.02,1.5,1);rend(g,'jeep_t',3.6,1.0);clear(g)
for i,(cc,kd) in enumerate(((0xb8261c,'berline'),(0x2f66a8,'compacte'),(0xe9e7e0,'berline'),(0x22262b,'berline'),(0x9aa3a8,'compacte'),(0xd9a820,'compacte'),(0x2d7048,'berline'),(0x7a2230,'berline'),(0x5d7388,'fourgon'),(0xf2c21a,'taxi'),(0xf0eee8,'louage'))):car('car%d'%i,cc,kd)
car('police',0xf0f0ee,'police');car('sedan',0x3a6ea5,'berline')
print('META',json.dumps(META))
