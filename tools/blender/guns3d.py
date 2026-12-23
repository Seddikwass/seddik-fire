import sys,json;sys.path.insert(0,'.')
import bpy;bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *
G=json.load(open('guns.json'));A_=sys.argv if __name__=='__main__' else ['x'];only=A_[1].split(',') if len(A_)>1 and A_[1]!='all' else list(G);SPP=int(A_[2]) if len(A_)>2 else 48
def hx(c):return int(c[1:],16)
def gm(c,w=0,st=0):
    n='g%s%d%d'%(c,w,st);h=hx(c)
    if w:
        m=mat(n,h,.36,bump=.25,bs=3,coat=.5)
        if 'w' not in m:
            m['w']=1;nt=m.node_tree;b=nt.nodes['Principled BSDF'];tc=nt.nodes.new('ShaderNodeTexCoord');mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.012,.16,.16);nz=nt.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1;nz.inputs['Detail'].default_value=6;nz.inputs['Distortion'].default_value=1.6;L=nt.links;L.new(tc.outputs['Object'],mp.inputs['Vector']);L.new(mp.outputs['Vector'],nz.inputs['Vector']);rp=nt.nodes.new('ShaderNodeValToRGB');e=rp.color_ramp.elements;e[0].position=.38;e[1].position=.62;q=hexc(h);e[0].color=(q[0]*.16,q[1]*.13,q[2]*.12,1);e[1].color=(q[0]*.8,q[1]*.72,q[2]*.6,1);L.new(nz.outputs['Fac'],rp.inputs['Fac']);L.new(rp.outputs['Color'],b.inputs['Base Color'])
        return m
    r,g,b=h>>16&255,h>>8&255,h&255;gray=max(r,g,b)-min(r,g,b)<26
    lum=(r+g+b)/3
    if h==0xc79a3e:return mat(n,h,.25,1)
    if gray:return mat(n,h,.34 if lum<90 else .26,.85 if not st else .1,bump=.5 if st else .06,bs=.9 if st else .25)
    return mat(n,h,.55,0,bump=.22,bs=.5,var=.18,vs=.05)
def rnd(p,r):
    out=[];n=len(p)
    for i in range(n):
        a,b,c=Vector(p[i-1]),Vector(p[i]),Vector(p[(i+1)%n]);u=(a-b);v=(c-b);d=min(r,u.length*.45,v.length*.45)
        if d<.3:out.append(b);continue
        s,e=b+u.normalized()*d,b+v.normalized()*d
        for t in(0,.25,.5,.75,1):out.append(s*(1-t)**2+b*2*t*(1-t)+e*t*t)
    return out
def poly(p,r,dep,m,par,bv=1.5):
    q=[]
    for v in rnd([Vector((x,-y)) for x,y in p],r):
        if not q or (v-q[-1]).length>.12:q.append(v)
    if (q[0]-q[-1]).length<.12:q.pop()
    bm=bmesh.new();vs=[bm.verts.new((v.x,-dep/2,v.y)) for v in q];f=bm.faces.new(vs);ex=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,vec=(0,dep,0),verts=[v for v in ex['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    ed=[e for e in bm.edges if abs(e.verts[0].co.y-e.verts[1].co.y)<1e-4]
    bmesh.ops.bevel(bm,geom=ed,offset=bv,segments=3,affect='EDGES',profile=.6,clamp_overlap=True)
    me=bpy.data.meshes.new('p');bm.to_mesh(me);bm.free();o=obj('p',me,m,par,True)
    md=o.modifiers.new('n','WEIGHTED_NORMAL');md.keep_sharp=True;return o
def lathe(pr,cy,m,par,n=40):
    vs=[];fs=[]
    for x,r in pr:
        for i in range(n):a=i/n*math.tau;vs.append((x,r*math.cos(a),-cy+r*math.sin(a)))
    for k in range(len(pr)-1):
        for i in range(n):fs.append((k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i))
    fs.append(tuple(range(n)));fs.append(tuple((len(pr)-1)*n+i for i in range(n)));o=mesh(vs,fs,m,par,False)
    for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    e=o.modifiers.new('e','EDGE_SPLIT');e.split_angle=.6;return o
def gun(k,par=None):
    g=empty(k,(0,0,0),0,par);dk=mat('dk',0x020203,1);dk.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0;W0=0
    for i,e in enumerate(G[k]):
        t=e['k'];z=i*.12
        if t=='poly':
            h=hx(e['c']);p=e['p'];ys=[q[1] for q in p];H_=max(ys)-min(ys);W_=max(q[0] for q in p)-min(q[0] for q in p)
            dep=25 if e['w'] else {'#3a3f47':22,'#23262b':17,'#2a2d31':23}.get(e['c'],22)
            if e['st']:dep=21
            if H_<9 or W_<11:dep=min(dep,12)
            if W_<9 and H_>34:dep=25.5
            if e.get('rect') and p[0]==[326,46]:
                for q in(-1,1):cyl((286,q*5,-32),(330,q*19,-56),2.4,2,mat('vis',0x9aa3ad,.25,1),g,16);box((332,q*20,-58),(9,7,5),gm('#1b1c1f'),g,bv=1.2)
                cyl((286,-8,-32),(286,8,-32),4,4,gm('#23262b'),g,20);continue
            if e.get('rect') and p[0]==[130,-12]:cyl((131,0,4),(165,0,4),9.5,9.5,gm('#23262b'),g,40);sph((148,-9,4),(2.4,2.4,2.4),mat('pr',0xff3020,.3,emit=0xff2010,es=6),g)
            poly(p,e['r'],dep+z,gm(e['c'],e['w'],e['st']),g,min(2.6,H_*.2,W_*.2) if not e['w'] else min(6,H_*.28,W_*.25))
        elif t=='cyl':cyl((e['x'],0,-(e['y']+e['h']/2)),(e['x']+e['w'],0,-(e['y']+e['h']/2)),e['h']/2,e['h']/2,gm(e['c']),g,36)
        elif t=='rev':
            p=e['p'];ys=[q[1] for q in p];cy=(max(ys)+min(ys))/2;d={}
            for x,y in p:d[round(x,2)]=max(d.get(round(x,2),0),abs(y-cy))
            lathe(sorted(d.items()),cy,gm(e['c']),g)
        elif t=='lens':
            lathe([(e['x']-1,e['r']),(e['x']+.8,e['r']*.92),(e['x']+2,e['r']*.6),(e['x']+2.4,.1)],e['y'],mat('lens',0x1a3f8c,.04,.6,emit=0x3a7ad8,es=.35,coat=1),g)
        elif t=='slots':
            for q in range(int(e['n'])):x=e['x']+q*e['dx'];poly([(x+e['sk'],e['y']),(x+e['w']+e['sk'],e['y']),(x+e['w'],e['y']+e['h']),(x,e['y']+e['h'])],.5,23.4+z if e['h']>3 else 8.5,dk,g,.3)
        elif t=='rail':
            box((e['x']+e['w']/2,0,-(e['y']+3)),(e['w'],13,4),gm(e['c']),g,bv=.6)
            x=e['x']+3
            while x<e['x']+e['w']-3:box((x+1.5,0,-(e['y']+.3)),(3.6,14,3.4),gm(e['c']),g,bv=.6);x+=7
        elif t=='bow':
            x,y=e['x'],e['y'];s_=mat('acier',0x9aa4ae,.22,1)
            for q in(-1,1):
                P_=[Vector((x+10*math.cos(u*1.2)-62*(u**2),q*(8+118*u),-y)) for u in[i/12 for i in range(13)]]
                for u,(a,b) in enumerate(zip(P_,P_[1:])):cyl(a,b,6.4-.32*u,6.2-.32*u,s_ if u%4 else gm('#c79a3e'),g,14);sph(b,(6.1-.32*u,)*3,s_,g,14)
                cyl(P_[-1],P_[-1]+Vector((0,0,.1)),11,11,gm('#23262b'),g,24);cyl(P_[-1],(152,q*3,-6),1.1,1.1,mat('corde',0xe8dcc0,.6),g,8)
            box((x+4,0,-y),(20,22,16),gm('#23262b'),g,bv=2)
        elif t=='screw':cyl((e['x'],-13.2,-e['y']),(e['x'],13.2,-e['y']),e['r'],e['r'],mat('vis',0x9aa3ad,.25,1),g,20)
        elif t=='guard':
            x,y,w,h=e['x'],e['y'],e['w'],e['h'];pt=[(x,y),(x+2,y+h-5),(x+5,y+h-1),(x+10,y+h),(x+w-8,y+h),(x+w-2,y+h-3),(x+w,y+h-9),(x+w,y)]
            for a,b in zip(pt,pt[1:]):poly([(a[0]-1.4,a[1]-1.4),(b[0]-1.4,b[1]-1.4),(b[0]+1.4,b[1]+1.4),(a[0]+1.4,a[1]+1.4)] if abs(b[0]-a[0])<abs(b[1]-a[1]) and 0 else [(a[0],a[1]),(b[0],b[1]),(b[0]+(2.6 if abs(b[1]-a[1])>abs(b[0]-a[0]) else 0),b[1]+(0 if abs(b[1]-a[1])>abs(b[0]-a[0]) else 2.6)),(a[0]+(2.6 if abs(b[1]-a[1])>abs(b[0]-a[0]) else 0),a[1]+(0 if abs(b[1]-a[1])>abs(b[0]-a[0]) else 2.6))],.1,9,gm('#2c3036'),g,.6)
            for a,b in zip([(x+w*.5,y),(x+w*.42,y+h*.4)],[(x+w*.42,y+h*.4),(x+w*.56,y+h*.72)]):cyl((a[0],0,-a[1]),(b[0],0,-b[1]),1.9,1.7,mat('vis',0x9aa3ad,.25,1),g,14)
        elif t=='bolt':
            x,y=e['x'],e['y'];s=mat('acier',0xb4bcc4,.2,1);cyl((x-26,0,-(y+3)),(x+6,0,-(y+3)),4.2,4.2,s,g,24);cyl((x,-9,-(y+4)),(x+7,-19,-(y+20)),2.2,2.2,s,g,16);sph((x+8,-20,-(y+23)),(6,6,6),s,g,24)
        elif t=='port':
            poly([(e['x'],e['y']),(e['x']+e['w'],e['y']),(e['x']+e['w'],e['y']+9),(e['x'],e['y']+9)],1,24.2+z,dk,g,.3);cyl((e['x']+2,-10.6,-(e['y']+4.7)),(e['x']+e['w']-2,-10.6,-(e['y']+4.7)),3.2,3.2,mat('lait',0xd8a640,.2,1),g,20)
        elif t=='brake':
            x,y,w,h=e['x'],e['y'],e['w'],e['h'];lathe([(x,h*.38),(x+1.5,h/2),(x+w-1.5,h/2),(x+w,h*.42)],y+h/2,gm('#2b2f35'),g)
            n=max(1,int((w-6)//8))
            for q in range(n):cyl((x+7+q*8,-h/2-.2,-(y+h/2)),(x+7+q*8,h/2+.2,-(y+h/2)),2,2,dk,g,16)
        elif t=='curved':
            x,y,w,h,b=e['x'],e['y'],e['w'],e['h'],e['b'];p=[];q=[]
            for i in range(9):t_=i/8;p.append((x+b*t_*t_,y+h*t_));q.insert(0,(x+w+b*t_*t_+t_*2,y+h*t_-b*.12*t_))
            poly(p+q,2,15,gm(e['c']),g,1.6)
            for f in(.28,.55,.8):
                pp=[(x+b*(i/8)**2+w*f-1,y+h*i/8) for i in range(9)];poly(pp+[(a+2,b_) for a,b_ in pp[::-1]],.1,16.4,gm(e['c']),g,.7)
    return g
if __name__=='__main__':
    sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=SPP;sc.cycles.use_denoising=True;sc.render.film_transparent=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.5
    c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;c.type='ORTHO';c.clip_end=5000
    def area(p,e,col,sx,sy):
        l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.energy=e;l.color=col;l.size=sx;l.size_y=sy;o=bpy.data.objects.new('a',l);o.location=p;o.rotation_euler=(Vector((220,0,-20))-Vector(p)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
    area((120,-260,420),9e6,(1,.93,.82),520,120);area((560,-420,60),4.5e6,(.7,.83,1),160,300);area((-160,-420,-60),2.4e6,(1,.8,.62),160,300);area((220,300,260),7e6,(.75,.88,1),600,60)
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.32,.36,.42,1)
    for k in only:
        g=gun(k);bpy.context.view_layer.update();mn=Vector((1e9,)*3);mx=-mn
        for o in g.children_recursive:
            for v in o.bound_box:q=o.matrix_world@Vector(v);mn=Vector(map(min,mn,q));mx=Vector(map(max,mx,q))
        T_=math.radians(float(A_[3]) if len(A_)>3 else 14);cx=(mn.x+mx.x)/2;cz=(mn.z+mx.z)/2;w_=mx.x-mn.x+16;h_=(mx.z-mn.z)*math.cos(T_)+30*math.sin(T_)+18+(250*math.sin(T_) if k=='arc' else 0)
        PX_=900 if w_>230 else 560;sc.render.resolution_x=PX_;sc.render.resolution_y=int(PX_*h_/w_);c.ortho_scale=max(w_,h_);co.location=(cx,-900*math.cos(T_),cz+900*math.sin(T_));co.rotation_euler=(math.pi/2-T_,0,0)
        sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';PF=A_[4] if len(A_)>4 else 'gun';sc.render.filepath='/tmp/%s_%s.png'%(PF,k);bpy.ops.render.render(write_still=True);print('GUNM',k,PX_/w_,cx,cz,sc.render.resolution_x,sc.render.resolution_y,mx.x)
        for o in list(g.children_recursive)+[g]:bpy.data.objects.remove(o,do_unlink=True)
