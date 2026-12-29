# v3.96 — vehicules realistes : carrosserie a panneaux, poussiere, rouille, reflets de ciel. python3 veh9.py all|noms spp
import sys,math,random
import bpy,lib
_m=lib.mat;DONE=set()
def soft(c,k):
    r,g,b=c>>16&255,c>>8&255,c&255;l=.3*r+.59*g+.11*b;f=lambda v:max(0,min(255,int(l+(v-l)*k)));return f(r)<<16|f(g)<<8|f(b)
def nmat(n,c,rough=.6,metal=0,emit=None,es=0,bump=0,bs=20,var=0,vs=4,c2=None,trans=0,coat=0):
    if isinstance(c,int) and emit is None:c=soft(c,.86)
    if isinstance(c2,int):c2=soft(c2,.74)
    if emit is not None:es=es*.35
    m=_m(n,c,min(1,rough+(.06 if coat else .1)),metal,emit,es,bump,bs,max(var,.08),vs,c2,trans,coat)
    if n in DONE:return m
    DONE.add(n)
    if emit is not None or trans or n in('vit','chr'):return m
    nt=m.node_tree;L=nt.links;b=nt.nodes['Principled BSDF'];i=b.inputs['Base Color'];src=i.links[0].from_socket if i.links else None
    N=nt.nodes.new
    def ramp(s,p0,p1,a,z):
        r=N('ShaderNodeValToRGB');r.color_ramp.elements[0].position=p0;r.color_ramp.elements[1].position=p1;r.color_ramp.elements[0].color=(*a,1);r.color_ramp.elements[1].color=(*z,1);L.new(s,r.inputs['Fac']);return r.outputs[0]
    def mix(a,c_,f,bt='MIX'):
        x=N('ShaderNodeMixRGB');x.blend_type=bt
        if hasattr(f,'node'):L.new(f,x.inputs[0])
        else:x.inputs[0].default_value=f
        for q,k in((a,1),(c_,2)):
            if hasattr(q,'node'):L.new(q,x.inputs[k])
            else:x.inputs[k].default_value=q
        return x.outputs[0]
    ge=N('ShaderNodeNewGeometry');def_=lambda sc,d=10,ro=.7:None
    def noise(sc,d=10,ro=.68):
        t=N('ShaderNodeTexNoise');t.inputs['Scale'].default_value=sc;t.inputs['Detail'].default_value=d;t.inputs['Roughness'].default_value=ro;L.new(ge.outputs['Position'],t.inputs['Vector']);return t.outputs['Fac']
    ao=N('ShaderNodeAmbientOcclusion');ao.samples=8;ao.inputs['Distance'].default_value=.22
    base=src if src else tuple(i.default_value)
    d1=ramp(noise(2.1),.40,.68,(0,0,0),(.16,.16,.16));d2=ramp(noise(38,4),.35,.7,(.25,.25,.25),(1,1,1));dust=mix(d1,d2,1,'MULTIPLY')
    o=mix(base,(.40,.31,.205,1),dust);o=mix(o,ramp(ao.outputs['AO'],.25,.8,(.13,.10,.075),(1,1,1)),.85,'MULTIPLY');L.new(o,i)
    if coat:
        rr=ramp(dust,0,.6,(.22,.22,.22),(.75,.75,.75));L.new(rr,b.inputs['Coat Roughness']);b.inputs['Coat Weight'].default_value=.8
    return m
lib.mat=nmat
s=open('veh2b.py').read();s=s.replace("moto();vespa();quad();buggy()","SKY_();moto();vespa();quad();buggy()",1)
i=s.index("def car(n,col");j=s.index("r_=random.Random(3)")
CAR=r'''
def SKY_():
    nt=w.node_tree;N=nt.nodes.new;bg=nt.nodes['Background'];tc=N('ShaderNodeTexCoord');no=N('ShaderNodeTexNoise');no.inputs['Scale'].default_value=2.6;no.inputs['Detail'].default_value=9;no.inputs['Roughness'].default_value=.6;r=N('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.42;r.color_ramp.elements[1].position=.66;r.color_ramp.elements[0].color=(.10,.20,.42,1);r.color_ramp.elements[1].color=(1.0,.97,.92,1)
    nt.links.new(tc.outputs['Generated'],no.inputs['Vector']);nt.links.new(no.outputs['Fac'],r.inputs['Fac']);nt.links.new(r.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.50
def car(n,col,kind='berline',roof=None):
    if not want(n):return
    R=random.Random(sum(ord(q)*(k_+7) for k_,q in enumerate(n))*31);g=empty('car');van=kind in('louage','fourgon');L=5.0 if van else 4.35;h=L/2;p=paint(col,dirt=.05);p2=p;pl=mat('plast',0x24262a,.75,.0,bump=.3,bs=60,var=.2);rust=mat('rust',0x7a3d1c,.95,0,bump=1,bs=40,var=.6,vs=16,c2=0x38200f);seal=mat('seal',0x0c0d0e,.7);WY=(-h*.62,h*.60)
    if van:P=[(-h,.70),(-h+.12,.86),(-h+.5,1.00),(-h+.95,1.10),(h,1.10)];wd=.90
    else:P=[(-h,.60),(-h+.10,.74),(-h+.45,.80),(-.75,.92),(1.55 if kind!='compacte' else 1.8,.94),(h-.12,.86),(h,.70)];wd=.87
    def prof(y):
        for (a,za),(b,zb) in zip(P,P[1:]):
            if y<=b:t=(y-a)/(b-a);t=t*t*(3-2*t) if b-a>.2 else t;return za+(zb-za)*t
        return P[-1][1]
    W=lambda y:wd*(1-.27*abs(y/h)**(9 if y<0 else 13))
    def H(x,y):
        sx=min(1,abs(x)/W(y));z=prof(y)-.035*sx*sx
        if sx>.80:z-=.17*((sx-.80)/.20)**2.4
        for q in WY:z+=.022*math.exp(-((y-q)/.36)**2)*math.exp(-((sx-.82)/.13)**2)
        if not van and y<-.78 and .30<abs(x)/W(y)<.36:z+=.010
        return z
    bow=lambda x,y:y+(.13 if y<0 else -.09)*(abs(x)/wd)**2.4*max(0,(abs(y)/h-.72)/.28)**1.5
    ny,nx=92,40;vs=[];fs=[]
    for a in range(ny+1):
        y=-h+L*a/ny
        for b in range(nx+1):
            q=2*b/nx-1;q=math.copysign(1-(1-abs(q))**1.35,q);x=q*W(y);vs.append((x,bow(x,y),H(x,y)))
    for a in range(ny):
        for b in range(nx):k0=a*(nx+1)+b;fs.append((k0,k0+1,k0+nx+2,k0+nx+1))
    mesh(vs,fs,p,g,True)
    # flancs
    ring_=[(W(-h+L*a/ny),-h+L*a/ny) for a in range(ny+1)];lp=[(x,y) for x,y in ring_]+[(-1+0*x,y) for x,y in []]
    for s in(-1,1):
        v=[];f=[]
        for a in range(ny+1):x,y=ring_[a];z=H(x,y);yy=bow(x,y);v+=[(s*x,yy,z),(s*(x+.012),yy,z-.16),(s*(x-.03),yy,.30)]
        for a in range(ny):f+=[(a*3+k_,a*3+k_+1,a*3+k_+4,a*3+k_+3) for k_ in(0,1)]
        mesh(v,f,p,g,True)
    for y in(-h,h):
        v=[];f=[];m_=24
        for b in range(m_+1):x=(2*b/m_-1)*W(y);z=H(x,y);yy=bow(x,y);v+=[(x,yy,z),(x,yy+math.copysign(.03,y),z-.14),(x,yy,.30)]
        for b in range(m_):f+=[(b*3+k_,b*3+k_+1,b*3+k_+4,b*3+k_+3) for k_ in(0,1)]
        mesh(v,f,p,g,True)
    box((0,0,.28),(1.5,L-.3,.1),pl,g)
    def line(pts,r=.0065,m_=seal,dz=.001,n_=14):
        q=[]
        for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
            k_=max(1,int(math.hypot(x1-x0,y1-y0)*n_))
            q+=[(x0+(x1-x0)*t/k_,y0+(y1-y0)*t/k_) for t in range(k_)]
        q.append(pts[-1]);V=[Vector((x,bow(x,y),H(x,y)+dz)) for x,y in q]
        for a,b in zip(V,V[1:]):
            if (b-a).length>1e-4:cyl(a,b+(b-a)*.08,r,r,m_,g,6,False)
    def patch(x0,y0,x1,y1,m_,dz=.004,rnd=.0,n_=12):
        v=[];f=[]
        for a in range(n_+1):
            for b in range(n_+1):
                x=x0+(x1-x0)*b/n_;y=y0+(y1-y0)*a/n_;v.append((x,bow(x,y),H(x,y)+dz))
        for a in range(n_):
            for b in range(n_):
                u,t=(b+.5)/n_*2-1,(a+.5)/n_*2-1
                if rnd and (abs(u)**2+abs(t)**2)>1-rnd*R.random():continue
                k0=a*(n_+1)+b;f.append((k0,k0+1,k0+n_+2,k0+n_+1))
        mesh(v,f,m_,g,True)
    # pneus et passages de roue
    for s in(-1,1):
        for y in WY:
            cyl((s*.70,y,.32),(s*(wd+.018),y,.32),.325,.325,ty,g,34);cyl((s*(wd-.03),y,.32),(s*(wd+.024),y,.32),.2,.2,chm if R.random()<.5 else dm,g,24)
    # vitrage
    if not van:
        a,b=(-.80,1.60) if kind!='compacte' else(-.74,1.92);rf,rb=a+.66,b-(.62 if kind!='compacte' else .34);G=[(a,.70,.90),(a+.33,.665,1.17),(rf,.625,1.375),((rf+rb)/2,.625,1.43),(rb,.615,1.385),(b-.28,.65,1.14),(b,.68,.92)]
        loft([(y,hw,.80,z) for y,hw,z in G],gl,g,e=.34)
        # toit
        v=[];f=[];m_=18;y0,y1=rf-.04,rb+.05
        for q in range(m_+1):
            y=y0+(y1-y0)*q/m_
            for u in range(m_+1):
                t=2*u/m_-1;v.append((t*.60,y+(.05 if q==0 else -.05 if q==m_ else 0)*abs(t)**3,1.452-.045*t*t-.05*abs(2*q/m_-1)**3-.03*max(0,abs(t)-.8)/.2))
        for q in range(m_):
            for u in range(m_):k0=q*(m_+1)+u;f.append((k0,k0+1,k0+m_+2,k0+m_+1))
        o=mesh(v,f,roof or p,g,True);md=o.modifiers.new('so','SOLIDIFY');md.thickness=.05
        for s in(-1,1):
            cyl((s*.575,y0+.05,1.418),(s*.575,y1-.05,1.418),.009,.009,seal,g,8)
            for u_,v_ in(((s*.705,a+.03,.915),(s*.60,rf-.02,1.385)),((s*.60,rb+.02,1.385),(s*.69,b-.03,.93)),((s*.70,(a+b)/2-.08,.95),(s*.622,(a+b)/2-.06,1.41))):cyl(u_,v_,.034,.028,p,g,10)
        line([(-.70,a-.02),(.70,a-.02)],.012);line([(-.68,b+.03),(.68,b+.03)],.010)
        inn=mat('inn',0x1c1b1b,.85);dsh=mat('dsh',0x2c2c2e,.6);sg=mat('sg'+n,R.choice((0x4a443c,0x35383e,0x5a4a3a,0x2e2c2c)),.9,bump=.5,bs=50);box((0,(a+b)/2,.955),(1.30,b-a-.10,.03),inn,g,bv=0)
        box((0,a+.24,1.0),(1.24,.30,.10),dsh,g,bv=.03);torus((.33,a+.50,1.10),.155,.016,inn,g,rot=(.5,0,0),a=30,b=8);[box((q_,a+.80,1.12),(.44,.16,.40),sg,g,(-.22,0,0),.06) for q_ in(-.33,.33)];[box((q_,a+.90,1.34),(.22,.09,.12),sg,g,bv=.03) for q_ in(-.33,.33)]
        box((0,b-.62,1.10),(1.16,.16,.36),sg,g,(-.2,0,0),.06);box((0,b-.30,1.03),(1.18,.42,.03),inn,g,bv=.01);[box((q_,a+.13,1.055),(.30,.10,.012),mat('pap',0xe8e2d2,.8),g,(0,0,.15),0) for q_ in((-.3,) if R.random()<.5 else ())]
        # lignes de capot, coffre, portes
        hy=-h+.36;line([(-.64,a-.10),(-.60,hy+.12),(-.50,hy),(.50,hy),(.60,hy+.12),(.64,a-.10)]);line([(-.64,b+.10),(-.60,h-.16),(.60,h-.16),(.64,b+.10)])
        for s in(-1,1):
            for y in(a+.14,(a+b)/2-.06,b-.36):line([(s*.72,y),(s*.868*.995,y+.01)],.006)
            for y in((a+b)/2-.22,b-.52):box((s*(wd+.012),y,.80),(.02,.15,.03),chm if R.random()<.5 else p,g,bv=.006)
            line([(s*.46,hy+.10),(s*.40,a-.14)],.0045,p,.003)
        for s in(-1,1):cyl((s*.10-.02,a-.05,.945),(s*.10+s*.42,a+.13,1.03),.011,.008,seal,g,8);cyl((s*.10-.02,a-.05,.95),(s*.10-.02,a-.05,.98),.02,.02,seal,g,10)
        cyl((.36,rb-.02,1.42),(.40,rb+.22,1.72),.008,.004,seal,g,6)
        if 0:patch(-.585,hy+.03,.585,a-.13,p2,.0035)
        if kind=='berline' and n!='police' and R.random()<.5:box((0,(rf+rb)/2-.18,1.447),(.62,.44,.02),gl,g,bv=.01)
        if R.random()<.4 and kind not in('taxi','police'):
            for y in(rf+.22,rb-.14):cyl((-.6,y,1.50),(.6,y,1.50),.018,.018,dm,g,10)
            for q in range(3):x,y=R.uniform(-.3,.3),rf+.3+q*.27;box((x,y,1.60),(R.uniform(.3,.6),.24,.2),mat('bx%d'%R.randrange(5),R.choice((0x7a6a44,0x4a5a68,0x8a4a34,0x9a8a68,0x55603a)),.9,bump=.6,bs=22,var=.3),g,(0,0,R.uniform(-.2,.2)),.05)
    else:
        loft([(-h+.80,.76,1.0,1.12),(-h+1.32,.80,1.0,1.83),(-h+1.62,.82,1.0,1.93),(h-.4,.83,1.0,1.95),(h-.05,.79,1.0,1.82)],p if kind=='fourgon' else gl,g,e=.30)
        loft([(-h+.84,.70,1.06,1.16),(-h+1.30,.73,1.2,1.79),(-h+1.42,.70,1.3,1.86)],gl,g,e=.3)
        v=[];f=[];m_=20;y0,y1=-h+1.38,h-.10
        for q in range(m_+1):
            y=y0+(y1-y0)*q/m_
            for u in range(m_+1):t=2*u/m_-1;v.append((t*.79,y,1.985-.05*t*t-.05*abs(2*q/m_-1)**4))
        for q in range(m_):
            for u in range(m_):k0=q*(m_+1)+u;f.append((k0,k0+1,k0+m_+2,k0+m_+1))
        o=mesh(v,f,roof or p,g,True);md=o.modifiers.new('so','SOLIDIFY');md.thickness=.05
        for q in range(9):y=y0+.25+q*(y1-y0-.4)/8;cyl((-.68,y,1.972),(.68,y,1.972),.016,.016,p,g,8)
        line([(-.70,-h+.74),(-.58,-h+.28),(.58,-h+.28),(.70,-h+.74)]);[cyl((s*.12,-h+.80,1.12),(s*.52,-h+1.02,1.40),.012,.009,seal,g,8) for s in(-1,1)]
    # projecteurs, feux, calandre, pare-chocs, plaque noire
    for s in(-1,1):
        yl=-h+.17;zl=H(s*.60,yl);sph((s*.60,bow(.6,yl)+.0,zl-.03),(.165,.115,.055),chm,g,22);sph((s*.60,bow(.6,yl)-.005,zl-.012),(.075,.06,.05),hl,g,18);sph((s*.60,bow(.6,yl)-.005,zl-.028),(.172,.122,.064),mat('len',0xc8d4d8,.04,trans=.9),g,22);torus((s*.60,bow(.6,yl),zl-.03),.17,.012,seal,g)
        box((s*.60,h-.07,H(s*.6,h-.07)-.02),(.30,.10,.07),rl,g,bv=.02);box((s*.42,h-.07,H(s*.42,h-.07)-.02),(.07,.10,.07),orr,g,bv=.015)
        ym,zm=(-.60,1.02) if not van else(-1.36,1.24);loft([(-.06,.07,-.07,.06),(0,.105,-.08,.08),(.07,.08,-.06,.07)],p,empty('r',(s*1.0,ym,zm),0,g));box((s*1.0,ym+.075,zm),(.14,.012,.10),gl,g,bv=.004);cyl((s*.86,ym,zm-.04),(s*.95,ym,zm-.02),.02,.02,pl,g,10)
    bm_=chm if R.random()<.35 and not van else pl;loft([(-.03,.80,.38,.50),(.03,.84,.36,.52),(.09,.80,.38,.50)],bm_,empty('b1',(0,-h-.02,.02),0,g),e=.4);loft([(-.09,.78,.40,.52),(-.03,.82,.38,.54),(.03,.78,.40,.52)],bm_,empty('b2',(0,h+.02,.04),0,g),e=.4)
    for q in range(4):box((0,-h+.012,.52+q*.035),(.72,.05,.014),chm if bm_ is chm else seal,g,bv=.003)
    box((0,h+.06,.60),(.46,.02,.10),mat('plq',0x0c0c0e,.5),g,(-.5,0,0),.005);box((0,h+.055,.61),(.34,.02,.05),mat('plt',0xe8e8e4,.6),g,(-.5,0,0),.0)
    # rouille, enfoncements, eraflures
    for q in range(0):
        s=R.choice((-1,1));x=s*R.uniform(.62,.82);y=R.uniform(-h+.3,h-.3)
        if van or not(a-.1<y<b+.1 and abs(x)<.72):e_=R.uniform(.04,.13);patch(x-e_*.7,y-e_,x+e_*.7,y+e_,rust,.004,.8,14)
    for q in range(1):
        x,y=R.uniform(-.6,.6),R.uniform(-h+.45,-1.0) if not van else R.uniform(-h+.3,-h+.7);an=R.uniform(-1,1);l_=R.uniform(.1,.4);line([(x,y),(x+math.sin(an)*l_*.5,y+math.cos(an)*l_*.5)],.0028,mat('scr',0xc8c4ba,.7),.003)
    if kind=='taxi':
        box((0,.35,1.52),(.62,.24,.14),mat('tx',0xfff0c8,.4,emit=0xffe9a0,es=1.2),g,bv=.04);box((0,.35,1.593),(.40,.09,.006),k,g,bv=.002)
        for s in(-1,1):
            for q in range(10):box((s*(wd+.014),-.75+q*.19,.62),(.012,.095,.09),k if q%2 else mat('tw',0xe4e0d4,.6),g,bv=.002)
    if kind=='louage':
        rd=mat('lr',0xa82420,.5,coat=.4)
        for s in(-1,1):box((s*.55,.50,1.985),(.12,3.2,.02),rd,g,bv=.006);cyl((s*.64,-.8,2.10),(s*.64,2.1,2.10),.02,.02,dm,g,10)
        for q in range(7):cyl((-.64,-.7+q*.46,2.09),(.64,-.7+q*.46,2.09),.014,.014,dm,g,10)
        for x,y,sx,sy,sz,cc in((-.25,.0,.5,.7,.26,0x6a3a2c),(.28,.1,.42,.55,.22,0x44607a),(.05,.95,.8,.6,.3,0x7a6c48),(-.2,1.7,.55,.5,.24,0x4c6048),(.36,1.65,.36,.5,.3,0x94683c)):box((x,y,2.12+sz/2),(sx,sy,sz),mat('bg%x'%cc,cc,.9,bump=.8,bs=18,var=.35,vs=6),g,(0,0,R.uniform(-.12,.12)),.07)
        for y in(-.1,.2,.8,1.1,1.6,1.85):cyl((-.62,y,2.12),(-.2,y+.03,2.42),.008,.008,k,g,6);cyl((-.2,y+.03,2.42),(.4,y,2.42),.008,.008,k,g,6);cyl((.4,y,2.42),(.62,y,2.12),.008,.008,k,g,6)
    if kind=='fourgon':box((.2,.4,2.0),(.46,.46,.07),pl,g,bv=.03);[box((.2,.26+q*.09,2.04),(.38,.03,.02),dm,g,bv=.005) for q in range(4)]
    if kind=='police':
        box((0,.2,1.50),(1.0,.17,.07),k,g,bv=.02);box((-.28,.2,1.55),(.38,.15,.09),mat('pb',0x1a3ab8,.15,emit=0x2050ff,es=5),g,bv=.04);box((.28,.2,1.55),(.38,.15,.09),mat('pr2',0xb01818,.15,emit=0xff1818,es=4),g,bv=.04);bl_=mat('bpol',0x24407a,.35,coat=.5);patch(-.10,-h+.45,.10,-.92,bl_,.005)
        for s in(-1,1):patch(s*.84,-.9,s*.74,1.4,bl_,.005) if 0 else None
    rend(g,n,5.4,2.4);clear(g)
'''
s=s[:i]+CAR+s[j:]
s=s.replace('area((-1.6,0,9),420','area((-1.6,0,9),190').replace('0xf2c21a','0xf4b000');s=s.replace("META={}","META={}\ngl_=1",1)
VIT='''
_n=gl.node_tree;_o=[q for q in _n.nodes if q.type=='OUTPUT_MATERIAL'][0];_g=_n.nodes.new('ShaderNodeBsdfGlossy');_g.inputs['Roughness'].default_value=.02;_t=_n.nodes.new('ShaderNodeBsdfTransparent');_t.inputs[0].default_value=(.72,.80,.82,1);_m=_n.nodes.new('ShaderNodeMixShader');_lw=_n.nodes.new('ShaderNodeLayerWeight');_lw.inputs['Blend'].default_value=.42;_mx=_n.nodes.new('ShaderNodeMath');_mx.operation='MULTIPLY_ADD';_mx.inputs[1].default_value=.9;_mx.inputs[2].default_value=.07;_n.links.new(_lw.outputs['Facing'],_mx.inputs[0]);_n.links.new(_mx.outputs[0],_m.inputs[0]);_n.links.new(_t.outputs[0],_m.inputs[1]);_n.links.new(_g.outputs[0],_m.inputs[2]);_n.links.new(_m.outputs[0],_o.inputs[0])
sc.cycles.transparent_max_bounces=12
'''
i_=s.index("def paint(h");s=s[:i_]+VIT+s[i_:]
s=s.replace("(0xb8261c,'berline'),(0x2f66a8,'compacte'),(0xe9e7e0,'berline'),(0x22262b,'berline'),(0x9aa3a8,'compacte'),(0xd9a820,'compacte'),(0x2d7048,'berline'),(0x7a2230,'berline')","(0x9c2a22,'berline'),(0x34567e,'compacte'),(0xe4e2dc,'berline'),(0x1c1f24,'berline'),(0x8f979c,'compacte'),(0xc2b08a,'compacte'),(0x2f4f42,'berline'),(0x5c2430,'berline')")
exec(compile(s,'veh2x','exec'),dict(globals(),__name__='v'))
