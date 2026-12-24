# v3.95 — toits vieillis (crasse, coulures, bric-a-brac) : python3 real9.py prest3.py noms spp [suffixe graine]
import sys,re,random,math
import bpy,lib
SRC,NM,SPP=sys.argv[1:4];SEED=int(sys.argv[4]) if len(sys.argv)>4 else 1;REN=dict(a.split('=') for a in sys.argv[5:])
_m=lib.mat;DONE=set()
def soft(c,k=.55):
    r,g,b=c>>16&255,c>>8&255,c&255;l=.3*r+.59*g+.11*b;f=lambda v:max(0,min(255,int(l+(v-l)*k)));return f(r)<<16|f(g)<<8|f(b)
def nmat(n,c,rough=.6,metal=0,emit=None,es=0,bump=0,bs=20,var=0,vs=4,c2=None,trans=0,coat=0):
    if isinstance(c,int):
        if 'ht0' in NM and (c>>8&255)>(c>>16&255):c=0x9c8a50
        c=soft(c)
    if isinstance(c2,int):c2=soft(c2)
    m=_m(n,c,min(1,rough+.12),metal,emit,es,max(bump,.18),bs,max(var,.12),vs,c2,trans,coat*.5)
    if n in DONE:return m
    DONE.add(n)
    if emit is not None or trans or metal>.85:return m
    nt=m.node_tree;L=nt.links;b=nt.nodes['Principled BSDF'];i=b.inputs['Base Color'];src=i.links[0].from_socket if i.links else None
    ao=nt.nodes.new('ShaderNodeAmbientOcclusion');ao.samples=10;ao.inputs['Distance'].default_value=1.2
    r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.28;r.color_ramp.elements[1].position=.86;r.color_ramp.elements[0].color=(.16,.12,.085,1);r.color_ramp.elements[1].color=(1,1,1,1);L.new(ao.outputs['AO'],r.inputs['Fac'])
    ge=nt.nodes.new('ShaderNodeNewGeometry');no=nt.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=.55;no.inputs['Detail'].default_value=12;no.inputs['Roughness'].default_value=.72;L.new(ge.outputs['Position'],no.inputs['Vector'])
    r2=nt.nodes.new('ShaderNodeValToRGB');r2.color_ramp.elements[0].position=.40;r2.color_ramp.elements[1].position=.60;r2.color_ramp.elements[0].color=(.40,.33,.26,1);r2.color_ramp.elements[1].color=(1,1,1,1);L.new(no.outputs['Fac'],r2.inputs['Fac'])
    def mul(a,b_,f):
        x=nt.nodes.new('ShaderNodeMixRGB');x.blend_type='MULTIPLY';x.inputs[0].default_value=f
        if hasattr(a,'node'):L.new(a,x.inputs[1])
        else:x.inputs[1].default_value=a
        L.new(b_,x.inputs[2]);return x.outputs[0]
    o=mul(src if src else tuple(i.default_value),r.outputs[0],.85);o=mul(o,r2.outputs[0],.8);L.new(o,i);return m
lib.mat=nmat
CL="""
def clut(nm):
    rq=random.Random(SEED*97+hash9(nm));box_=box;ru_=mat('ru_9',0x7a4526,.9,.3,var=.5,vs=8);cc_=mat('cc_9',0x9c968a,.95,var=.4,vs=3,c2=0x6c665c);wh_=mat('wh_9',0xd8d6cc,.5);dk_9=mat('dk_9',0x26282a,.6);br_=mat('br_9',0xa4593a,.95,var=.4,vs=7);bl9=mat('bl_9',0x3f6f94,.5);gz_=mat('gz_9',0x5a7fa0,.4,.4)
    H=5.1 if nm[:2]=='ks' else 4.55;V=4.2 if nm[:2]=='ks' else 3.45
    def spot():
        return (rq.uniform(-H+.5,H-.5),rq.choice((-V,V))+rq.uniform(-.1,.1)) if rq.random()<.62 else (rq.choice((-H,H))+rq.uniform(-.1,.1),rq.uniform(-V+.4,V-.4))
    for sx in(-1,1):
        for sy in(-1,1):
            if rq.random()<.5 and nm[:2] in('md','co'):
                x,y=sx*(H+.2),sy*(V+.3);box((x,y,.75),(.42,.42,.7),cc_,bv=.02);[cyl((x+a*.12,y+b*.12,1.1),(x+a*.12+rq.uniform(-.06,.06),y+b*.12+rq.uniform(-.06,.06),1.75),.022,.022,ru_,n=6) for a in(-1,1) for b in(-1,1)]
    for q in range(3):
        x,y=spot();a=rq.uniform(-.6,.6);k=rq.random()
        if k<.5:
            cyl((x,y,0),(x,y,.55),.04,.04,ru_,n=8);vs=[(0,0,0)];fs=[]
            for q1 in range(1,7):
                for q2 in range(28):u=q1/6*.66;vs.append((u*math.cos(q2/28*math.tau),u*math.sin(q2/28*math.tau),u*u*.42))
            for q2 in range(28):fs.append((0,1+q2,1+(q2+1)%28));fs+=[(1+q1*28+q2,1+(q1+1)*28+q2,1+(q1+1)*28+(q2+1)%28,1+q1*28+(q2+1)%28) for q1 in range(5)]
            o=mesh(vs,fs,wh_,None,True);o.location=(x,y,.8);o.rotation_euler=(.6,0,a+2.4);cyl((x,y,.9),(x+math.sin(a+2.4)*-.45,y+math.cos(a+2.4)*.45,1.35),.02,.02,dk_9,n=6)
        elif k<.8:
            cyl((x,y,0),(x,y,2.0),.025,.02,ru_,n=6);[cyl((x-.5+.07*i,y,1.9-i*.0),(x+.5-.07*i,y,1.9),.012,.012,wh_,n=5) for i in range(1)];[cyl((x-.45+i*.18,y-.28+.02*i,1.9),(x-.45+i*.18,y+.28-.02*i,1.9),.012,.012,wh_,n=5) for i in range(6)]
        else:
            g=empty('ac',(x,y,.0),a);box((0,0,.32),(.95,.45,.6),wh_,g,bv=.04);cyl((0,-.23,.32),(0,-.24,.32),.22,.22,dk_9,g,n=20)
    for q in range(5):
        x,y=spot();x*=rq.uniform(.8,.97);k=rq.randrange(6);a=rq.random()*6
        if k==0:[box((x+rq.uniform(-.35,.35),y+rq.uniform(-.25,.25),.08+.15*(i//4)),(.32,.16,.14),br_,None,(0,0,rq.uniform(-.5,.5)),.01) for i in range(9)]
        elif k==1:cyl((x,y,0),(x,y,.5),.2,.2,gz_,n=20);sph((x,y,.5),(.2,.2,.12),gz_,n=16);cyl((x,y,.58),(x,y,.7),.07,.07,ru_,n=10)
        elif k==2:torus((x,y,.12),.3,.12,dk_9,a=26,b=8)
        elif k==3:cyl((x,y,0),(x,y,.22),.34,.4,rq.choice((bl9,br_)),n=24);cyl((x,y,.2),(x,y,.21),.36,.36,dk_9,n=24)
        elif k==4:g=empty('ch',(x,y,0),a);box((0,0,.3),(.4,.4,.05),wh_,g,bv=.02);box((0,.2,.55),(.4,.04,.5),wh_,g,bv=.02);[cyl((s*.17,t*.17,0),(s*.17,t*.17,.3),.02,.02,wh_,g,n=6) for s in(-1,1) for t in(-1,1)]
        else:[cyl((x+i*.13,y,.05),(x+i*.13+math.cos(a)*1.3,y+math.sin(a)*1.3,.06),.045,.045,rq.choice((ru_,cc_)),n=8) for i in range(4)]
    if nm[:2]=='md':
        y=rq.choice((-1,1))*rq.uniform(2.2,2.9);x0,x1=-H+.3,-H+3.6;[cyl((x,y,0),(x,y,1.5),.035,.035,ru_,n=6) for x in(x0,x1)];cyl((x0,y,1.45),(x1,y,1.45),.01,.01,dk_9,n=4)
        for i in range(5):box((x0+.45+i*.6,y-.05,1.08),(.46,.03+.24*rq.random(),.72),mat('lg%d'%(i+SEED*7),rq.choice((0xd8d2c4,0x5a7898,0x9a4438,0xb89a5a,0x6a7a5a,0xe4e0d6,0x3a4450)),.95,bump=.4,bs=9),None,(.5+rq.random()*.3,0,rq.uniform(-.08,.08)),.0)
    cyl((-H,V-.1,.1),(H,V-.1,.1),.05,.05,cc_,n=8)
"""
s=open(SRC).read()
for n in NM.split(','):
    s=s.replace("rend('%s'"%n,"clut('%s');rend('%s'"%(n,REN.get(n,n)));s=s.replace("rend('%s%%d'%%k"%n[:-1],"clut('%s'%%k);rend('%s'%%k"%(n[:-1]+'%d',n[:-1]+'%d')) if ("rend('%s%%d'%%k"%n[:-1]) in s and "clut('%s"%n[:-1] not in s else s
hash9=lambda t:sum(ord(c)*(i+3) for i,c in enumerate(t))
sys.argv=[SRC,NM,SPP];G=dict(globals());
# les fonctions du decor (box, cyl...) sont definies par le script source : clut est donc evalue dans le meme espace
exec(CL,G)
exec(compile(s,SRC,'exec'),G)
