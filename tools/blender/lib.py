import bpy,bmesh,math,random
from mathutils import Vector,Matrix,Euler
R=random.Random(7)
def hexc(h,a=1):
    f=lambda v:(v/255/12.92) if v<=10 else ((v/255+.055)/1.055)**2.4
    return (f(h>>16&255),f(h>>8&255),f(h&255),a)
MT={}
def mat(n,c,rough=.6,metal=0,emit=None,es=0,bump=0,bs=20,var=0,vs=4,c2=None,trans=0,coat=0):
    if n in MT:return MT[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];L=nt.links
    col=hexc(c) if isinstance(c,int) else c
    b.inputs['Base Color'].default_value=col;b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if coat:b.inputs['Coat Weight'].default_value=coat
    if emit is not None:b.inputs['Emission Color'].default_value=hexc(emit);b.inputs['Emission Strength'].default_value=es
    if trans:b.inputs['Transmission Weight'].default_value=trans
    tc=None
    if bump or var:
        tc=nt.nodes.new('ShaderNodeTexCoord')
    if bump:
        nz=nt.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=bs;nz.inputs['Detail'].default_value=8;L.new(tc.outputs['Object'],nz.inputs['Vector'])
        bp=nt.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.02;L.new(nz.outputs['Fac'],bp.inputs['Height']);L.new(bp.outputs['Normal'],b.inputs['Normal'])
    if var:
        n2=nt.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=vs;n2.inputs['Detail'].default_value=9;n2.inputs['Roughness'].default_value=.65;L.new(tc.outputs['Object'],n2.inputs['Vector'])
        rp=nt.nodes.new('ShaderNodeValToRGB');k=1-var;c0=hexc(c2) if c2 is not None else (col[0]*k,col[1]*k,col[2]*k,1);rp.color_ramp.elements[0].position=.36;rp.color_ramp.elements[1].position=.62;rp.color_ramp.elements[0].color=c0;rp.color_ramp.elements[1].color=col;L.new(n2.outputs['Fac'],rp.inputs['Fac']);L.new(rp.outputs['Color'],b.inputs['Base Color'])
    MT[n]=m;return m
def obj(n,me,m=None,par=None,smooth=False):
    o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o)
    if m:me.materials.append(m)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    if par:o.parent=par
    return o
def empty(n,loc=(0,0,0),rot=0,par=None):
    o=bpy.data.objects.new(n,None);bpy.context.scene.collection.objects.link(o);o.location=loc;o.rotation_euler=(0,0,rot);o.parent=par;return o
def box(p,s,m,par=None,rot=(0,0,0),bv=.02,seg=3,taper=None):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:
        v.co=Vector((v.co.x*s[0],v.co.y*s[1],v.co.z*s[2]))
        if taper and v.co.z>0:v.co.x=v.co.x*taper[0]+taper[2];v.co.y*=taper[1]
    if bv:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bv,min(s)*.45),segments=seg,affect='EDGES',profile=.5)
    me=bpy.data.meshes.new('b');bm.to_mesh(me);bm.free();o=obj('box',me,m,par,True);o.location=p;o.rotation_euler=rot;return o
def cyl(a,b,r0,r1,m,par=None,n=24,caps=True):
    a,b=Vector(a),Vector(b);d=b-a;bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=caps,segments=n,radius1=r0,radius2=r1,depth=d.length)
    me=bpy.data.meshes.new('c');bm.to_mesh(me);bm.free();o=obj('cyl',me,m,par)
    for p in me.polygons:p.use_smooth=len(p.vertices)==4
    o.matrix_local=Matrix.Translation((a+b)/2)@d.to_track_quat('Z','Y').to_matrix().to_4x4();return o
def sph(p,s,m,par=None,n=24,rot=(0,0,0)):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=n,v_segments=n//2,radius=1);me=bpy.data.meshes.new('s');bm.to_mesh(me);bm.free();o=obj('sph',me,m,par,True);o.location=p;o.scale=s;o.rotation_euler=rot;return o
def torus(p,R0,r,m,par=None,rot=(0,0,0),a=40,b=14):
    vs=[];fs=[]
    for i in range(a):
        for j in range(b):
            u=i/a*math.tau;w=j/b*math.tau;q=R0+r*math.cos(w);vs.append((q*math.cos(u),q*math.sin(u),r*math.sin(w)));fs.append((i*b+j,((i+1)%a)*b+j,((i+1)%a)*b+(j+1)%b,i*b+(j+1)%b))
    me=bpy.data.meshes.new('t');me.from_pydata(vs,[],fs);o=obj('tor',me,m,par,True);o.location=p;o.rotation_euler=rot;return o
def mesh(vs,fs,m,par=None,smooth=False,n='m'):
    me=bpy.data.meshes.new(n);me.from_pydata([tuple(v) for v in vs],[],fs);return obj(n,me,m,par,smooth)
def palm(p,h,lean=(0,0),seed=1,nf=26,L=3.1):
    r=random.Random(seed);g=empty('palm',p);tr=mat('trunk',0x7a5c3e,.95,bump=.9,bs=14,var=.5,vs=7);lf=[mat('leaf%d'%i,c,.45) for i,c in enumerate((0x4f7a2e,0x3f6a26,0x6b8f38,0x8a8a3c))]
    N=26;pr=None
    for i in range(N+1):
        t=i/N;q=Vector((lean[0]*t*t*h,lean[1]*t*t*h,h*t))
        if pr is not None:cyl(pr,q+(q-pr)*.12,.17-.05*t,.205-.05*t,tr,g,14)
        pr=q
    top=pr
    for i in range(9):sph(top+Vector((r.uniform(-.16,.16),r.uniform(-.16,.16),r.uniform(-.25,.12))),(.11,.11,.16),mat('husk',0x6a4a2a,.95),g,10)
    for i in range(nf):
        t=i/nf;a=i*2.39996+r.uniform(-.2,.2);el=1.25-1.45*t+r.uniform(-.1,.1);ln=L*r.uniform(.85,1.1);vs=[];fs=[];S=26;q=Vector(top);dirs=[];pts=[]
        for s in range(S+1):
            u=s/S;e=el-1.5*u*u-.35*u;d=Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e)));pts.append(Vector(q));dirs.append(d);q=q+d*(ln/S)
        for s in range(1,S+1):
            u=s/S
            for k in (-1,1):
              for hh in (0,.5):
                d=dirs[s];side=d.cross(Vector((0,0,1))).normalized()*k;up=side.cross(d)*k;w=.72*math.sin(math.pi*min(1,u*.85+.13))**.7+.06;b=pts[s]-d*(hh*ln/S)
                tip=b+(side*.8+d*.65-Vector((0,0,1))*(.22+.3*r.random())+up*.12).normalized()*w*r.uniform(.85,1.08);wd=d*.026;n0=len(vs);md=b.lerp(tip,.45)+Vector((0,0,.03));vs+=[b-wd,b+wd,md+wd*1.1,tip,md-wd*1.1];fs.append((n0,n0+1,n0+2,n0+3,n0+4))
        n0=len(vs)
        for s in range(S):
            w=.02*(1-s/S)+.004;sd=dirs[s].cross(Vector((0,0,1))).normalized()*w;n1=len(vs);vs+=[pts[s]-sd,pts[s]+sd,pts[s+1]+sd,pts[s+1]-sd];fs.append((n1,n1+1,n1+2,n1+3))
        mesh(vs,fs,lf[3] if t>.88 else lf[r.choice((0,0,1,2))],g)
    return g
def rifle(par=None,loc=(0,0,0),rot=(0,0,0),s=1):
    g=empty('rifle',loc,0,par);g.rotation_euler=rot;g.scale=(s,)*3;k=mat('gun',0x1b1d1f,.38,.7,bump=.15,bs=60);w=mat('gunw',0x7a4420,.42,var=.4,vs=9)
    # axe X = canon
    box((.02,0,0),(.30,.045,.075),k,g,bv=.008);box((.24,0,.004),(.20,.05,.058),w,g,bv=.014);cyl((.3,0,.012),(.58,0,.012),.0095,.0095,k,g,12);cyl((.2,0,.04),(.40,0,.04),.011,.011,k,g,12);cyl((.55,0,.012),(.62,0,.012),.015,.013,k,g,12);box((.53,0,.045),(.012,.012,.055),k,g,bv=.003)
    box((-.27,0,-.03),(.28,.04,.09),w,g,(0,.1,0),.014);box((-.40,0,-.045),(.014,.042,.12),k,g,(0,.1,0),.004);box((-.08,0,-.085),(.04,.035,.11),w,g,(0,.32,0),.01)
    for i in range(6):box((.055+.0055*i*i*.5+.004*i,0,-.06-.028*i),(.062,.028,.032),k,g,(0,-.09*i,0),.005)
    cyl((-.02,0,.075),(.10,0,.075),.021,.021,k,g,16);cyl((.10,0,.075),(.13,0,.075),.026,.026,k,g,16);box((.04,0,.052),(.05,.02,.02),k,g,bv=.003);return g
