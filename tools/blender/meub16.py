# v4.07 — mobilier tunisien des vraies pieces, rendu dans 4 orientations. python3 prest15.py all|noms spp
import sys,random,math
_t=open('prest14.py').read();exec(_t[:_t.index("def etal(k):")].replace("for k in range(8):\n    if want('vi%d'%k):maison(k)","").replace("NM='vil'","NM='mob'"))
from mathutils import Matrix as _Mx
PXM=112;TILT=.34;sc.view_settings.exposure=.92;sun.angle=.07;sun.energy=3.9;B_.inputs[1].default_value=.9;B_.inputs[0].default_value=(.72,.78,.86,1);sc.cycles.max_bounces=5;sc.render.use_persistent_data=True
bois=mat('bs15',0x7a4a26,.42,bump=.3,bs=7,var=.5,vs=2.2,c2=0x4a2a14,coat=.35);boc=mat('bc15',0xb98a56,.5,bump=.25,bs=7,var=.4,vs=2.4,c2=0x8c6236,coat=.2);bop=mat('bp15',0x1f5f96,.5,bump=.3,bs=12,var=.35,vs=4,c2=0x163f66,coat=.2);blk=mat('bk15',0xf2f0ea,.28,var=.06,vs=3,coat=.5);inox=mat('ix15',0xb8bec2,.28,.9,bump=.05,bs=60);nr=mat('nr15',0x141416,.25,coat=.6);cer=mat('ce15',0xf8f8f6,.12,coat=.9);mir=mat('mi15',0xdfe9ee,.04,1);ecr=mat('ec15',0x0a1828,.08,emit=0x2a78c8,es=1.1,coat=1);drap=mat('dr15',0xf6f2e8,.95,bump=.5,bs=6,var=.12,vs=3);vitr=mat('vi15',0xa8cdd8,.06,.15,coat=1);lum=mat('lu15',0xffe2ac,.5,emit=0xffc87a,es=3.2);pls=mat('pl15',0x2f7d3c,.5,bump=.3,bs=20,var=.4,vs=6,c2=0x1d4f26);ver=mat('ve15',0x35543a,.12,.1,coat=1);gaz=mat('gz15',0x2a6fb8,.35,.4,coat=.5);kra=mat('kr15',0xb08a5c,.95,bump=.4,bs=30,var=.3,vs=5);mil=mat('ml15',0x55603c,.8,bump=.3,bs=30,var=.3,vs=6);
TX=[mat('tx15%d'%i,c,.95,bump=.9,bs=70,var=.22,vs=8) for i,c in enumerate((0xa82a24,0x1f5088,0xd39a34,0x2f7450,0xefe6d2,0x7a3560,0xcf6a3a,0x4f9aa8))]
def coussin(x,y,z,w,d,h,m,rx=0,rz=0,g=None):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=9,use_grid_fill=True)
    for v in bm.verts:
        a,b=abs(v.co.x)*2,abs(v.co.y)*2;k=(1-a**5)*(1-b**5);v.co=Vector((v.co.x*w*(1-.05*b**3),v.co.y*d*(1-.05*a**3),v.co.z*h*(.42+.58*k**.45)))
    me=bpy.data.meshes.new('c');bm.to_mesh(me);bm.free();o=obj('cous',me,m,None,True);o.location=(x,y,z);o.rotation_euler=(rx,0,rz);return o
def raies(x,y,z,w,d,h,ms,n,ax=0):# matelas ou couverture a rayures tissees
    for i in range(n):
        if ax==0:box((x-w/2+(i+.5)*w/n,y,z),(w/n*1.002,d,h),ms[i%len(ms)],bv=.018 if i in(0,n-1) else .004,seg=2)
        else:box((x,y-d/2+(i+.5)*d/n,z),(w,d/n*1.002,h),ms[i%len(ms)],bv=.018 if i in(0,n-1) else .004,seg=2)
def pied(xs,ys,h,m,r=.035):[cyl((x,y,0),(x,y,h),r*.7,r,m,n=10) for x in xs for y in ys]
def poig(x,y,z,m=lai):sph((x,y,z),(.022,.022,.022),m,n=10)
def bouteille(x,y,z,m,h=.28,r=.042):cyl((x,y,z),(x,y,z+h*.62),r,r,m,n=14);cyl((x,y,z+h*.62),(x,y,z+h*.8),r,r*.35,m,n=14);cyl((x,y,z+h*.8),(x,y,z+h),r*.35,r*.38,m,n=10)
def assiette(x,y,z,r,m=cer,c=None):cyl((x,y,z),(x,y,z+.02),r*.7,r,m,n=26);torus((x,y,z+.02),r*.93,.008,c or zb,a=28,b=6)
def lampe(x,y,z):cyl((x,y,z),(x,y,z+.03),.07,.07,lai,n=16);cyl((x,y,z+.03),(x,y,z+.17),.045,.018,zb,n=16);cyl((x,y,z+.17),(x,y,z+.36),.13,.085,lum,n=22)
def livres(x0,x1,y,z,h=.22,d=.15):
    x=x0
    while x<x1-.03:w=U_(.022,.05);q=h*U_(.75,1);box((x+w/2,y,z+q/2),(w*.94,d,q),TX[rr.randrange(8)],bv=.003,seg=1);x+=w
def fleurs(x,y,z,m=None):cyl((x,y,z),(x,y,z+.18),.05,.075,m or zb,n=16);[sph((x+U_(-.11,.11),y+U_(-.11,.11),z+.26+U_(-.05,.07)),(.038,.038,.034),(TX[0],TX[4],TX[2],TX[5])[i%4],n=8) for i in range(14)];[sph((x+U_(-.12,.12),y+U_(-.12,.12),z+.22+U_(-.04,.05)),(.05,.05,.02),pls,n=7) for _ in range(10)]
def f_banq(w=2.2):# sedari : coffre en bois sculpte peint, matelas raye, coussins de laine
    box((0,0,.16),(w,.72,.30),bop,bv=.02)
    for i in range(int(w/.36)):x=-w/2+.2+i*(w-.4)/(int(w/.36)-1);box((x,-.365,.16),(.27,.02,.2),mbr,bv=.008);cyl((x,-.37,.16),(x,-.385,.16),.07,.07,zj,n=8)
    raies(0,-.01,.39,w,.74,.17,[TX[0],TX[0],TX[4],TX[1],TX[4],TX[2]],int(w/.11));n=round(w/.55)
    for i in range(n):coussin(-w/2+(i+.5)*w/n,.27,.62,w/n*.95,.19,.42,(TX[1],TX[0],TX[2],TX[3])[i%4],rx=-.28)
    for i,(x,c) in enumerate(((-w/2+.24,2),(w/2-.26,1))):coussin(x,-.02,.55,.36,.36,.14,TX[c],rz=.4+i*2)
def f_lit(s=0):
    a,b=((TX[0],TX[4]),(TX[1],TX[4]),(TX[3],TX[2]))[s];box((0,0,.2),(1.62,2.02,.2),bois,bv=.03);box((0,.0,.4),(1.56,1.96,.24),drap,bv=.06,seg=4);box((0,1.02,.62),(1.7,.09,.96),bois,bv=.04)
    for x in(-.52,0,.52):box((x,.965,.76),(.44,.03,.5),boc,bv=.012);cyl((x,.955,.76),(x,.94,.76),.12,.12,lai,n=8)
    box((0,-1.02,.36),(1.7,.07,.44),bois,bv=.03)
    raies(0,-.32,.545,1.64,1.34,.06,[a,a,a,b,a,TX[2],a,b],24,1)
    for sx in(-1,1):raies(sx*.81,-.32,.40,.035,1.34,.3,[a,a,a,b,a,TX[2],a,b],24,1)
    box((0,.40,.575),(1.62,.24,.05),drap,bv=.02)
    for sx in(-1,1):coussin(sx*.38,.70,.60,.68,.42,.2,drap,rx=.14);coussin(sx*.30,.50,.66,.4,.34,.16,(a,TX[2])[sx>0],rx=.4,rz=sx*.12)
def f_lit1():# lit d'enfant, couverture ballon
    box((0,0,.2),(.94,1.92,.18),bop,bv=.03);box((0,0,.36),(.88,1.86,.2),drap,bv=.05);box((0,.96,.45),(.98,.07,.62),bop,bv=.04);box((0,-.96,.32),(.98,.06,.4),bop,bv=.03);raies(0,-.28,.47,.94,1.26,.05,[TX[1],TX[4]],9,1);sph((.0,-.3,.5),(.2,.2,.03),cer,n=26);[cyl((.12*math.cos(i*1.256),-.3+.12*math.sin(i*1.256),.52),(.12*math.cos(i*1.256),-.3+.12*math.sin(i*1.256),.533),.035,.035,nr,n=5) for i in range(5)];coussin(0,.62,.52,.62,.4,.18,TX[4],rx=.12);sph((-.24,.3,.56),(.1,.1,.09),kra,n=14);sph((-.24,.41,.6),(.075,.075,.075),kra,n=14)
def f_armo():
    box((0,0,1.02),(1.3,.56,2.0),bois,bv=.025);box((0,0,2.06),(1.42,.64,.09),bois,bv=.03)
    for sx in(-1,1):box((sx*.32,-.285,1.06),(.58,.025,1.76),boc,bv=.012);box((sx*.32,-.30,1.18),(.42,.012,1.3),mir if sx<0 else bois,bv=.008);poig(sx*.05,-.32,1.0)
    box((-.3,.02,2.2),(.6,.4,.2),TX[1],bv=.05);box((.32,.0,2.17),(.44,.36,.13),kra,bv=.02)
def f_comm():
    box((0,0,.43),(1.1,.46,.78),bois,bv=.02);box((0,0,.84),(1.18,.52,.04),boc,bv=.012)
    for j in range(3):
        for sx in(-1,1):box((sx*.27,-.235,.2+j*.24),(.5,.02,.2),boc,bv=.01);poig(sx*.27,-.255,.2+j*.24)
    box((0,.2,1.28),(.7,.04,.78),bois,bv=.03);box((0,.175,1.28),(.58,.012,.66),mir,bv=.01);fleurs(-.42,-.02,.86);lampe(.42,0,.86);bouteille(.12,-.08,.86,vitr,.16,.03);bouteille(.2,-.02,.86,TX[5],.12,.03);box((-.08,-.1,.885),(.2,.14,.05),lai,bv=.012)
def f_chev():box((0,0,.27),(.44,.4,.5),bois,bv=.02);box((0,-.205,.34),(.36,.02,.2),boc,bv=.01);poig(0,-.225,.34);lampe(-.06,.03,.52);box((.12,-.09,.535),(.12,.16,.03),TX[0],bv=.004)
def f_cuis():# plan de travail : evier, gaz a trois feux, couscoussier, faience
    W=2.2;box((0,.02,.43),(W,.58,.82),blk,bv=.015);box((0,0,.88),(W+.04,.64,.06),mbr,bv=.012)
    for i in range(4):x=-W/2+.275+i*.55;box((x,-.28,.42),(.5,.02,.68),bop,bv=.012);box((x+(.18 if i%2 else -.18),-.30,.6),(.02,.02,.16),inox,bv=.006)
    box((-.62,-.02,.905),(.66,.46,.03),inox,bv=.012);box((-.72,-.02,.885),(.36,.36,.075),nr,bv=.05);cyl((-.72,.2,.92),(-.72,.2,1.16),.018,.016,inox,n=12);cyl((-.72,.2,1.16),(-.72,.03,1.12),.016,.014,inox,n=12)
    for i in range(5):cyl((-.44+i*.03,-.12,.93),(-.44+i*.03,.1,.93+.11),.09,.09,cer,n=20)
    box((.42,-.02,.925),(.76,.5,.03),inox,bv=.01)
    for x,y,r in((.22,.08,.1),(.62,.08,.1),(.42,-.14,.07)):torus((x,y,.95),r,.012,nr,a=24,b=8);torus((x,y,.95),r*.5,.012,nr,a=20,b=8)
    cyl((.62,.08,.96),(.62,.08,1.16),.15,.165,inox,n=28);cyl((.62,.08,1.16),(.62,.08,1.30),.15,.17,inox,n=28);cyl((.62,.08,1.30),(.62,.08,1.325),.155,.155,ep[5],n=26);[torus((.62+sx*.17,.08,1.1),.035,.01,inox,rot=(math.pi/2,0,0),a=12,b=6) for sx in(-1,1)]
    cyl((.22,.08,.96),(.22,.08,1.05),.14,.15,TX[0],n=26);cyl((.22,.08,1.05),(.22,.08,1.055),.135,.135,ep[0],n=24);cyl((.33,-.02,1.03),(.47,-.17,1.05),.015,.015,nr,n=8)
    box((-.08,-.1,.925),(.3,.22,.03),boc,bv=.01);[sph((-.14+i*.07,-.1+U_(-.04,.04),.965),(.035,.035,.033),fr[(0,0,2)[i]],n=10) for i in range(3)];[bouteille(.95+(i%2)*.08,.18-(i//2)*.1,.91,(ver,ep[0],zj,vitr)[i],.24+.03*(i%3)) for i in range(4)];[cyl((-1.0+i*.11,.2,.91),(-1.0+i*.11,.2,1.03),.045,.045,(zb,zj,zv)[i],n=16) for i in range(2)]
def f_frig():
    box((0,0,.9),(.68,.64,1.76),blk,bv=.04);box((0,-.325,1.36),(.64,.03,.78),blk,bv=.015);box((0,-.325,.5),(.64,.03,.86),blk,bv=.015);[box((-.26,-.36,z),(.025,.03,.3),inox,bv=.008) for z in(1.16,.74)];[box((x,-.345,z),(.07,.01,.05),TX[c],bv=.003) for x,z,c in((.1,1.5,0),(.18,1.36,2),(-.02,1.3,1))];box((.06,.02,1.83),(.4,.34,.12),kra,bv=.02);fleurs(-.2,.1,1.78,zj)
def f_tabl(c=0):# table ronde nappee, quatre chaises, couscous
    cyl((0,0,0),(0,0,.72),.06,.06,bois,n=14);cyl((0,0,.72),(0,0,.76),.62,.62,bois,n=48);cyl((0,0,.755),(0,0,.775),.56,.56,TX[4],n=48);torus((0,0,.775),.5,.014,TX[1],a=44,b=6);cyl((0,0,.78),(0,0,.86),.12,.24,zb,n=32);sph((0,0,.86),(.21,.21,.09),ep[5],n=26)
    for i in range(7):a=i*.9;sph((.12*math.cos(a),.12*math.sin(a),.935),(.035,.05,.03),(fr[1],fr[2],ep[2])[i%3],n=9)
    for i in range(4):
        a=i*math.pi/2+.0;q,s=math.cos(a),math.sin(a);assiette(.4*q,.4*s,.78,.11,cer,zb);cyl((.4*math.cos(a+.45),.4*math.sin(a+.45),.78),(.4*math.cos(a+.45),.4*math.sin(a+.45),.88),.03,.035,vitr,n=12)
        x,y=.86*q,.86*s;cyl((x,y,.42),(x,y,.47),.2,.21,bop,n=24);cyl((x,y,.47),(x,y,.50),.18,.18,TX[0],n=24);[cyl((x+dx,y+dy,0),(x+dx*.8,y+dy*.8,.42),.018,.02,bop,n=8) for dx in(-.14,.14) for dy in(-.14,.14)]
        for k in(-1,0,1):cyl((x+.18*math.cos(a+k*.55),y+.18*math.sin(a+k*.55),.45),(x+.23*math.cos(a+k*.55),y+.23*math.sin(a+k*.55),.88),.015,.015,bop,n=8)
        box((x+.225*q,y+.225*s,.88),(.03,.34,.08),bop,rot=(0,0,a),bv=.012)
def f_meid():# table basse en cuivre, theiere, verres a the
    cyl((0,0,0),(0,0,.26),.16,.26,bois,n=8);cyl((0,0,.26),(0,0,.30),.46,.46,bois,n=8);cyl((0,0,.30),(0,0,.32),.42,.42,cuv,n=48);torus((0,0,.325),.41,.016,lai,a=44,b=8);torus((0,0,.323),.24,.006,lai,a=40,b=6)
    sph((0,.06,.42),(.1,.1,.095),inox,n=22);cyl((0,.06,.5),(0,.06,.56),.05,.01,inox,n=14);cyl((.08,.06,.42),(.2,.06,.52),.02,.01,inox,n=10);torus((-.11,.06,.44),.055,.011,inox,rot=(math.pi/2,0,0),a=16,b=6)
    for i in range(5):a=2.6+i*.75;x,y=.28*math.cos(a),.28*math.sin(a);cyl((x,y,.325),(x,y,.41),.026,.034,vitr,n=12);cyl((x,y,.33),(x,y,.395),.024,.03,ep[3],n=12)
    assiette(.17,-.14,.325,.1,zj,zb);[box((.17+U_(-.05,.05),-.14+U_(-.05,.05),.36),(.045,.03,.03),ep[3],rot=(0,0,U_(0,3)),bv=.006) for _ in range(8)]
def f_pouf(m=0):cyl((0,0,0),(0,0,.12),.24,.29,TX[m],n=26);cyl((0,0,.12),(0,0,.27),.29,.22,TX[m],n=26);cyl((0,0,.27),(0,0,.29),.22,.1,TX[4],n=26);[cyl((.225*math.cos(i*.785),.225*math.sin(i*.785),.275),(.05*math.cos(i*.785),.05*math.sin(i*.785),.295),.008,.008,TX[2],n=6) for i in range(8)]
def f_tv():
    box((0,0,.24),(1.6,.42,.42),bois,bv=.02);[box((x,-.215,.24),(.48,.02,.32),boc,bv=.012) for x in(-.52,0,.52)];box((0,.05,.49),(.4,.2,.03),nr,bv=.008);box((0,.06,.87),(1.24,.05,.72),nr,bv=.012);box((0,.032,.87),(1.18,.012,.66),ecr,bv=.004);box((.6,-.05,.485),(.26,.2,.06),nr,bv=.01);fleurs(-.68,0,.46,zv)
def f_buff():# vaisselier : assiettes de Nabeul
    box((0,0,.44),(1.5,.46,.86),bois,bv=.02);[box((x,-.235,.44),(.44,.02,.7),boc,bv=.012) for x in(-.49,0,.49)];[poig(x+.17,-.255,.5) for x in(-.49,0,.49)];box((0,.2,1.42),(1.5,.05,1.1),bois,bv=.01)
    for z in(.9,1.24,1.58,1.94):box((0,.09,z),(1.5,.26,.035),boc,bv=.008)
    for j,z in enumerate((.93,1.27,1.61)):
        for i in range(5):x=-.6+i*.3;cyl((x,.1,z+.14),(x,.125,z+.142),.125,.125,cer,n=26);torus((x,.097,z+.14),.1,.014,(zb,zj,zv)[(i+j)%3],rot=(math.pi/2,0,0),a=26,b=6);cyl((x,.097,z+.14),(x,.092,z+.14),.05,.05,(zj,zv,zb)[(i+j)%3],n=8)
    for i in range(4):cyl((-.55+i*.2,-.08,.89),(-.55+i*.2,-.08,1.0),.05,.07,(zb,zj,zv,tc)[i],n=18)
    fleurs(.5,-.06,.89,tc)
def f_wc():box((0,.22,.62),(.4,.19,.42),cer,bv=.04);box((0,.22,.845),(.43,.21,.035),cer,bv=.012);cyl((0,.22,.86),(0,.22,.875),.03,.03,inox,n=16);cyl((0,-.06,0),(0,-.06,.36),.13,.19,cer,n=28);o=sph((0,-.1,.4),(.2,.27,.05),cer,n=32);o=sph((0,-.1,.425),(.175,.24,.035),blk,n=32);cyl((.32,.18,.0),(.32,.18,.26),.05,.05,blk,n=16);cyl((.32,.18,.26),(.32,.18,.4),.012,.012,inox,n=8);cyl((-.31,.2,.55),(-.24,.2,.55),.055,.055,drap,n=18)
def f_lava():
    box((0,.05,.36),(.7,.4,.7),bop,bv=.02);[box((sx*.17,-.16,.36),(.31,.02,.6),mbr,bv=.01) for sx in(-1,1)];box((0,.03,.75),(.76,.48,.09),cer,bv=.035);sph((0,-.02,.80),(.25,.16,.035),inox,n=28);cyl((0,.18,.79),(0,.18,.96),.017,.017,inox,n=12);cyl((0,.18,.95),(0,.06,.92),.014,.012,inox,n=12);box((0,.24,1.5),(.62,.04,.8),lai,bv=.03);box((0,.215,1.5),(.54,.012,.72),mir,bv=.02);cyl((-.27,.1,.8),(-.27,.1,.9),.035,.035,zb,n=14);[cyl((-.27+i*.02,.1,.86),(-.29+i*.04,.12,.98),.006,.006,TX[i],n=6) for i in range(3)];box((.26,.08,.82),(.09,.06,.03),TX[7],bv=.012)
def f_douc():
    box((0,0,.05),(.96,.96,.1),cer,bv=.03);box((0,0,.095),(.82,.82,.02),blk,bv=.01);cyl((.0,.0,.105),(0,0,.112),.05,.05,inox,n=18)
    for i in range(6):
        for j in range(4):box((-.4+i*.16,.47,.3+j*.4),(.155,.02,.39),(zb,cer,TX[7],cer)[(i+j*3)%4],bv=.003,seg=1)
    cyl((.0,.44,.3),(.0,.44,1.85),.014,.014,inox,n=10);cyl((0,.44,1.85),(0,.16,1.9),.013,.013,inox,n=10);cyl((0,.16,1.9),(0,.16,1.86),.03,.12,inox,n=22);box((0,.43,.98),(.2,.05,.05),inox,bv=.012);box((-.475,0,.95),(.015,.94,1.7),vitr,bv=0);box((-.475,0,1.81),(.03,.96,.03),inox,bv=.006);box((.36,.38,.16),(.12,.12,.1),TX[2],bv=.02)
def f_mach():box((0,0,.44),(.62,.6,.86),blk,bv=.03);torus((0,-.305,.42),.19,.028,inox,rot=(math.pi/2,0,0),a=30,b=8);cyl((0,-.30,.42),(0,-.32,.42),.17,.17,vitr,n=28);box((0,-.305,.77),(.54,.012,.1),inox,bv=.006);box((-.04,.02,.92),(.42,.32,.12),TX[4],bv=.04);box((-.02,.02,1.0),(.38,.28,.07),TX[7],bv=.03);bouteille(.24,.18,.87,TX[1],.24,.05)
def f_meti():# metier a tisser, mergoum en cours
    for sx in(-1,1):box((sx*.86,.12,.95),(.11,.13,1.9),boi_,bv=.02);box((sx*.86,-.1,.05),(.12,.7,.1),boi_,bv=.02)
    for z in(.28,1.82):cyl((-.95,.1,z),(.95,.1,z),.06,.06,boi_,n=14)
    for i in range(46):x=-.72+i*.032;cyl((x,.1,.8),(x,.1,1.8),.004,.004,TX[4],n=5)
    for j in range(13):
        for i in range(12):box((-.67+i*.122,.09,.34+j*.045),(.121,.02,.044),TX[(0,1,4,2)[(abs(i-5.5).__int__()+j)%4]],bv=0)
    box((0,-.36,.38),(1.3,.26,.05),boi_,bv=.012);[box((sx*.55,-.36,.18),(.06,.22,.36),boi_,bv=.01) for sx in(-1,1)];[sph((-.4+i*.2,-.36,.46),(.075,.075,.07),TX[(0,1,2,3,5)[i]],n=14) for i in range(5)]
def f_jarr():
    jar(-.22,.1,0,1.25);jar(.26,.16,0,1.0);jar(.02,-.24,0,.7)
def f_plan():cyl((0,0,0),(0,0,.36),.17,.23,zb,n=26);torus((0,0,.36),.225,.022,zj,a=30,b=8);cyl((0,0,.34),(0,0,.36),.2,.2,cha,n=22);[[(lambda a,l,h:mesh([(0,0,.4),(l*.5*math.cos(a)-.06*math.sin(a),l*.5*math.sin(a)+.06*math.cos(a),.4+h),(l*math.cos(a),l*math.sin(a),.4+h*.55),(l*.5*math.cos(a)+.06*math.sin(a),l*.5*math.sin(a)-.06*math.cos(a),.4+h)],[(0,1,2,3)],pls))(i*2.4+U_(-.2,.2),U_(.28,.52),U_(.18,.62))] for i in range(34)]
def f_bibl():
    box((0,.12,.98),(1.3,.03,1.94),bois,bv=.005);[box((sx*.65,0,.98),(.05,.32,1.96),bois,bv=.01) for sx in(-1,1)]
    for j in range(6):box((0,0,.04+j*.38),(1.28,.32,.035),bois,bv=.006)
    for j in range(5):livres(-.6,.1+(j%2)*.3,-.02,.06+j*.38,.27,.2)
    fleurs(.42,0,.82,tc);sph((.42,0,1.32),(.11,.11,.11),TX[7],n=20);livres(-.5,.3,0,1.96,.2,.2)
def f_bure():
    box((0,.0,.72),(1.4,.66,.05),boc,bv=.012);[box((sx*.6,.02,.36),(.16,.56,.7),bois,bv=.015) for sx in(-1,1)];box((-.02,.02,.755),(.36,.25,.02),nr,bv=.008);box((-.02,.15,.88),(.36,.03,.24),nr,rot=(-.25,0,0),bv=.008);box((-.02,.132,.88),(.33,.008,.21),ecr,rot=(-.25,0,0),bv=.003);lampe(.5,.16,.75);box((-.46,-.05,.76),(.24,.32,.02),drap,rot=(0,0,.2),bv=0);livres(-.62,-.3,.2,.75,.2,.15);cyl((.3,-.12,.75),(.3,-.12,.84),.035,.035,TX[0],n=14)
    cyl((0,-.6,.0),(0,-.6,.42),.04,.04,inox,n=12);[cyl((0,-.6,.06),(.26*math.cos(i*1.256),-.6+.26*math.sin(i*1.256),.04),.02,.02,nr,n=8) for i in range(5)];coussin(0,-.6,.47,.48,.46,.12,nr);coussin(0,-.84,.78,.44,.1,.5,nr)
def f_coff():box((0,0,.26),(1.05,.5,.46),bois,bv=.02);o=cyl((-.525,0,.46),(.525,0,.46),.245,.245,bois,n=30);[box((x,-.255,.26),(.05,.02,.44),lai,bv=.006) for x in(-.42,0,.42)];[cyl((x,-.26,.27),(x,-.275,.27),.1,.1,(zb,zj)[i],n=8) for i,x in enumerate((-.21,.21))];box((0,-.262,.42),(.12,.03,.1),lai,bv=.01)
def f_epic(s=0):# rayon d'epicerie
    box((0,.17,.95),(2.0,.03,1.88),blk,bv=.004);[box((sx*1.0,0,.95),(.04,.38,1.9),inox,bv=.006) for sx in(-1,1)]
    for j in range(5):
        z=.1+j*.42;box((0,0,z),(1.98,.38,.03),inox,bv=.004);x=-.95
        while x<.88:
            t=rr.randrange(4);m=(TX+ep+fr)[rr.randrange(22)];w=(.09,.13,.16,.08)[t]
            for _ in range(rr.randrange(2,5)):
                if x>.9:break
                if t==0:cyl((x+w/2,-.08,z+.02),(x+w/2,-.08,z+.15),.042,.042,m,n=14);cyl((x+w/2,-.08,z+.05),(x+w/2,-.08,z+.12),.0435,.0435,drap,n=14)
                elif t==1:box((x+w/2,-.06,z+.12),(w*.93,.2,.2),m,bv=.006,seg=1)
                elif t==2:box((x+w/2,-.05,z+.09),(w*.93,.2,.14),m,bv=.03,seg=2)
                else:bouteille(x+w/2,-.07,z+.02,m,.25,.037)
                x+=w
def f_cais():
    box((0,0,.45),(1.7,.6,.88),bop,bv=.02);box((0,-.31,.45),(1.6,.02,.7),mbr,bv=.01);[cyl((-.6+i*.4,-.32,.45),(-.6+i*.4,-.33,.45),.12,.12,(zb,zj)[i%2],n=8) for i in range(4)];box((0,0,.91),(1.78,.68,.05),mbr,bv=.012);box((.45,.02,1.0),(.34,.34,.13),nr,bv=.02);box((.45,.12,1.16),(.3,.05,.2),ecr,rot=(-.3,0,0),bv=.01);cyl((-.55,0,.94),(-.55,0,1.14),.11,.11,vitr,n=22);[sph((-.55+U_(-.06,.06),U_(-.06,.06),.97+i*.012),(.028,.028,.028),TX[i%7],n=8) for i in range(14)];box((-.12,-.02,.98),(.34,.26,.08),kra,bv=.01);[sph((-.24+i*.08,-.02+U_(-.06,.06),1.04),(.045,.08,.035),ep[3],n=10) for i in range(4)]
def f_frib():# frigo a boissons
    box((0,.02,.95),(.8,.6,1.88),TX[0],bv=.03);box((0,-.28,.94),(.7,.03,1.4),nr,bv=.01);[[cyl((-.27+i*.09,-.3,.34+j*.33),(-.27+i*.09,-.3,.56+j*.33),.035,.035,(TX[0],ver,fr[1],TX[1],zj)[(i+j)%5],n=12) for i in range(7)] for j in range(4)];[box((0,-.3,.31+j*.33),(.68,.05,.02),inox,bv=0) for j in range(4)];box((0,-.31,1.77),(.7,.02,.16),lum,bv=.01);box((.32,-.33,1.0),(.025,.03,.4),inox,bv=.008)
def f_cage():
    for i in range(3):cagette(-.42+(i%2)*.7*(i<2)+(.0 if i<2 else .77),(.0,.0,.0)[i],0 if i<2 else 0,fr[(0,1,2)[i]],24,.075,.62,.5)
    cagette(-.1,.02,.2,fr[3],22,.07,.62,.46)
def f_sacs():
    for x,y,c in((-.36,.05,5),(.1,.1,1),(.45,-.08,0),(-.1,-.24,4)):cyl((x,y,0),(x,y,.4),.2,.23,kra,n=22);torus((x,y,.42),.2,.045,kra,a=24,b=8);sph((x,y,.41),(.18,.18,.09),ep[c],n=20)
def f_supr():# lits superposes
    for z in(.42,1.32):box((0,0,z),(.96,1.98,.07),mil,bv=.01);box((0,0,z+.12),(.88,1.9,.16),drap,bv=.04);box((0,-.25,z+.2),(.92,1.36,.05),mil,bv=.02);coussin(0,.72,z+.25,.6,.34,.14,drap)
    [box((sx*.47,sy*.97,.85),(.05,.05,1.7),inox,bv=.008) for sx in(-1,1) for sy in(-1,1)];[box((.0+.0,-1.0,.35+i*.24),(.34,.03,.03),inox,bv=.004) for i in range(6)]
def f_casi():
    for i in range(3):box((-.44+i*.44,0,.92),(.43,.46,1.8),mil,bv=.012);box((-.44+i*.44,-.235,.92),(.38,.012,1.68),TX[3] if i==1 else mil,bv=.006);[box((-.44+i*.44,-.245,1.5-k*.05),(.2,.008,.014),nr,bv=0) for k in range(4)];box((-.44+i*.44+.14,-.25,.95),(.03,.02,.09),inox,bv=.004)
    box((-.4,.0,1.92),(.34,.3,.2),kra,bv=.02);sph((.3,.0,1.9),(.14,.16,.11),mil,n=18)
def f_cart():# table d'etat-major
    box((0,0,.74),(1.9,1.1,.06),bois,bv=.015);pied((-.85,.85),(-.45,.45),.72,bois,.05);box((0,0,.775),(1.6,.86,.008),TX[7],bv=0);[sph((U_(-.5,.5),U_(-.24,.24),.78),(U_(.12,.26),U_(.08,.16),.006),(ep[5],TX[3])[i%2],n=18) for i in range(7)];[(cyl((x,y,.78),(x,y,.88),.005,.005,nr,n=6),sph((x,y,.89),(.02,.02,.02),TX[0],n=8)) for x,y in((-.4,.1),(.2,-.12),(.5,.2),(-.1,.24))];box((-.72,-.36,.86),(.2,.14,.18),mil,bv=.02);cyl((-.66,-.36,.95),(-.66,-.36,1.4),.006,.004,nr,n=6);lampe(.8,.4,.77);box((.56,-.36,.785),(.22,.3,.012),drap,rot=(0,0,.3),bv=0)
def f_pres():# pressoir a huile et jarres
    cyl((0,0,0),(0,0,.32),.62,.62,pvt,n=36);cyl((0,0,.32),(0,0,.4),.62,.56,pvt,n=36);cyl((0,0,.36),(0,0,.41),.5,.5,ep[4],n=32);cyl((-.12,.0,.62),(.12,0,.62),.32,.32,pvt,n=30);cyl((-.5,0,.62),(.95,0,.62),.045,.045,boi_,n=12);cyl((0,0,.3),(0,0,1.0),.06,.06,boi_,n=12)
def f_outi():
    box((0,.1,.42),(1.6,.55,.06),boi_,bv=.01);pied((-.7,.7),(-.1,.3),.4,boi_,.05);box((0,.36,1.15),(1.6,.04,1.2),boi_,bv=.01);[(cyl((-.6+i*.3,.32,.8),(-.6+i*.3,.32,1.5),.018,.018,boc,n=8),box((-.6+i*.3,.3,1.55),((.2,.1,.16,.12,.22)[i],.03,.12),inox,bv=.01)) for i in range(5)];box((-.4,.05,.52),(.4,.26,.14),TX[0],bv=.02);cyl((.3,.05,.45),(.3,.05,.62),.1,.1,inox,n=18);bouteille(.55,.1,.45,ver,.3,.05)
def f_foin():[box((x,y,z),(.95,.5,.42),zj,bv=.06,rot=(0,0,r)) for x,y,z,r in((-.3,.1,.21,0),(.55,-.1,.21,.2),(.0,.1,.63,.1))];[cyl((U_(-.8,1),U_(-.4,.4),U_(.1,.85)),(U_(-.8,1),U_(-.4,.4),U_(.1,.9)),.004,.004,zj,n=4) for _ in range(0)]
LISTE=dict(banq=(f_banq,2.6,1.7,4),ban2=(lambda:f_banq(1.5),1.9,1.7,4),lita=(lambda:f_lit(0),2.0,2.9,4),litb=(lambda:f_lit(1),2.0,2.9,4),litc=(lambda:f_lit(2),2.0,2.9,4),lite=(f_lit1,1.3,2.6,4),armo=(f_armo,1.7,2.4,4),comm=(f_comm,1.5,1.9,4),chev=(f_chev,.9,1.2,4),cuis=(f_cuis,2.6,1.9,4),frig=(f_frig,1.0,2.0,4),tabl=(f_tabl,2.6,2.8,1),meid=(f_meid,1.2,1.4,1),pou0=(lambda:f_pouf(0),.8,.9,1),pou1=(lambda:f_pouf(1),.8,.9,1),tele=(f_tv,1.9,1.7,4),buff=(f_buff,1.8,2.3,4),wece=(f_wc,1.0,1.4,4),lava=(f_lava,1.1,2.0,4),douc=(f_douc,1.3,2.4,4),mach=(f_mach,.9,1.6,4),meti=(f_meti,2.3,2.4,4),jarr=(f_jarr,1.3,1.6,1),plan=(f_plan,1.3,1.7,1),bibl=(f_bibl,1.6,2.3,4),bure=(f_bure,1.7,2.4,4),coff=(f_coff,1.4,1.2,4),epic=(f_epic,2.3,2.0,4),cais=(f_cais,2.1,1.7,4),frib=(f_frib,1.1,2.1,4),cage=(f_cage,1.9,1.3,1),sacs=(f_sacs,1.5,1.3,1),supr=(f_supr,1.3,3.2,4),casi=(f_casi,1.6,2.0,4),cart=(f_cart,2.3,1.9,2),pres=(f_pres,2.1,2.0,1),outi=(f_outi,1.9,2.0,4),foin=(f_foin,2.3,1.6,1))
# ---------- v4.08 : cafes, hotels, entrepots, commerces, salle de priere, vie des maisons ----------
osi=mat('os16',0xb8844a,.6,bump=.5,bs=60,var=.4,vs=30,c2=0x7a5228);alu=mat('al16',0xc9cdd0,.28,metal=.9,var=.1) if 'metal' in mat.__code__.co_varnames else inox;car=mat('ca16',0xb98d5c,.85,bump=.2,bs=20,var=.25,vs=3,c2=0x9a7044);ca2=mat('cb16',0xa87c4c,.85,bump=.2,bs=20,var=.25,vs=3,c2=0x8a6238);sco=mat('sc16',0xd9c9a2,.5);ora=mat('or16',0xe0701a,.4,coat=.4);rac=mat('ra16',0x1f4f9a,.4,coat=.3);crm=mat('cm16',0xe8dcc0,.6,bump=.3,bs=40);cui=mat('cu16',0x6a3a20,.42,bump=.35,bs=26,var=.25,vs=6,c2=0x4a2612,coat=.25);caf=mat('kf16',0x2a1408,.25,coat=.8);pn=mat('pn16',0xc98a42,.7,bump=.4,bs=30,var=.5,vs=9,c2=0x9a5c22);vd=mat('vd16',0x17803f,.5);via=mat('vi16',0xa83232,.5,bump=.4,bs=22,var=.5,vs=10,c2=0xe0b0a0,coat=.4);fil=mat('fi16',0x2f7f74,.95,bump=1.2,bs=90,var=.5,vs=30,c2=0x174a44);poi=mat('po16',0xc87828,.95,bump=.8,bs=80,var=.6,vs=9,c2=0xe8b878);cha_=mat('cn16',0x2a2420,.9,bump=.5,bs=30)
def chaise(x,y,rz,m=None):# chaise de cafe cannee
    c_,s_=math.cos(rz),math.sin(rz);P=lambda a,b,z:(x+a*c_-b*s_,y+a*s_+b*c_,z);m=m or bois;cyl(P(0,0,.44),P(0,0,.47),.2,.21,m,n=24);cyl(P(0,0,.47),P(0,0,.478),.165,.165,osi,n=22);[cyl(P(a*.8,b*.8,.44),P(a,b,0),.018,.015,m,n=8) for a in(-.17,.17) for b in(-.16,.16)]
    pr=None
    for i in range(9):
        t=-1.2+i*.3;q=P(.2*math.sin(t),.12+.10*math.cos(t),.86-.12*abs(t/1.2)**3)
        if pr:cyl(pr,q,.016,.016,m,n=8)
        pr=q
    [cyl(P(a,.15,.46),P(a*1.05,.2,.78),.014,.014,m,n=8) for a in(-.18,.18)];[cyl(P(a,.17,.47),P(a,.215,.84),.009,.009,m,n=6) for a in(-.08,0,.08)]
def tasse(x,y,z):cyl((x,y,z),(x,y,z+.012),.05,.062,cer,n=18);cyl((x,y,z+.012),(x,y,z+.06),.024,.034,cer,n=16);cyl((x,y,z+.052),(x,y,z+.056),.030,.031,caf,n=16);torus((x+.04,y,z+.036),.014,.004,cer,rot=(math.pi/2,0,0),a=10,b=5)
def verre(x,y,z):cyl((x,y,z),(x,y,z+.09),.022,.03,vitr,n=14);cyl((x,y,z+.005),(x,y,z+.07),.02,.026,ep[3],n=14)
def carton(x,y,z,w,d,h,r=0,m=None):box((x,y,z+h/2),(w,d,h),m or (car,ca2)[rr.randrange(2)],bv=.008,rot=(0,0,r));box((x,y,z+h+.002),(w*.99 if w>=d else .05,.05 if w>=d else d*.99,.004),sco,bv=0,rot=(0,0,r));box((x+math.sin(r)*d*.501,y-math.cos(r)*d*.501,z+h*.4),(w*.3,.004,h*.24),drap,bv=0,rot=(0,0,r))
def palette(x,y,w=1.2,d=1.0):[box((x,y-d/2+.06+i*(d-.12)/5,.125),(w,.11,.022),boi_,bv=.003,seg=1) for i in range(6)];[box((x-w/2+.06+i*(w-.12)/2,y,.06),(.09,d,.1),boi_,bv=.004,seg=1) for i in range(3)]
def f_cfco():# comptoir de cafe : machine a expresso, tasses, vitrine a gateaux
    box((0,0,.5),(2.5,.62,1.0),bois,bv=.02);[box((-1.0+i*.5,-.32,.5),(.42,.02,.74),boc,bv=.012) for i in range(5)];box((0,0,1.03),(2.6,.72,.06),mbr,bv=.014);box((0,-.35,.1),(2.5,.03,.05),lai,bv=.01)
    box((-.62,.06,1.27),(.78,.46,.4),inox,bv=.04);box((-.62,-.18,1.36),(.7,.03,.1),TX[0],bv=.01);box((-.62,-.12,1.09),(.72,.3,.03),nr,bv=.008);[(cyl((-.86+i*.24,-.2,1.24),(-.86+i*.24,-.2,1.3),.04,.045,inox,n=16),cyl((-.86+i*.24,-.2,1.25),(-.86+i*.24,-.4,1.23),.014,.018,nr,n=8)) for i in range(3)];box((-.62,.06,1.475),(.74,.42,.012),alu,bv=0)
    [tasse(-.9+i*.11,-.06+j*.12,1.48) for i in range(6) for j in range(3)]
    box((.42,.02,1.1),(.86,.52,.05),inox,bv=.008);[cyl((sx,sy,1.1),(sx,sy,1.42),.01,.01,lai,n=6) for sx in(.01,.83) for sy in(-.22,.26)];[box((.42,.02+sy*.26,1.43),(.88,.02,.02),lai,bv=.004) for sy in(-1,1)];[box((.42+sx*.43,.02,1.43),(.02,.52,.02),lai,bv=.004) for sx in(-1,1)]
    [box((.1+i*.1,-.13+j*.14,1.15),(.075,.09,.05),(pn,TX[2],crm)[(i+j)%3],bv=.012) for i in range(7) for j in range(3)];tasse(1.05,-.18,1.06);tasse(1.14,.1,1.06);cyl((-.1,.12,1.06),(-.1,.12,1.32),.06,.05,vitr,n=18);cyl((-.1,.12,1.06),(-.1,.12,1.2),.054,.052,ep[3],n=18)
def f_cft(s=0):# table de cafe en marbre, quatre chaises
    cyl((0,0,0),(0,0,.03),.24,.2,nr,n=26);cyl((0,0,.03),(0,0,.7),.03,.03,nr,n=12);cyl((0,0,.7),(0,0,.73),.37,.37,mbr,n=40);torus((0,0,.715),.37,.012,lai,a=40,b=8)
    for i in range(4 if s==0 else 3):a=i*(math.pi/2 if s==0 else math.tau/3)+.5;chaise(.62*math.sin(a),.62*math.cos(a),-a,bois if s==0 else TX[1] if 0 else boc)
    tasse(.16,.1,.73);tasse(-.14,.16,.73)
    if s==0:
        [box((-.06+i*.05,-.1+(i%2)*.03,.735),(.04,.02,.008),drap,bv=0,rot=(0,0,i*.7)) for i in range(7)];verre(.2,-.12,.73)
    else:verre(-.1,-.16,.73);verre(.08,-.2,.73);box((.16,-.02,.735),(.12,.17,.006),drap,bv=0,rot=(0,0,.5));cyl((.0,.02,.73),(.0,.02,.75),.05,.05,inox,n=16)
def f_chic():# chicha
    cyl((0,0,0),(0,0,.03),.13,.12,lai,n=22);sph((0,0,.14),(.12,.12,.13),mat('vh16',0x1f5fa8,.08,coat=1),n=20);cyl((0,0,.25),(0,0,.34),.045,.03,lai,n=16);cyl((0,0,.34),(0,0,.72),.018,.018,lai,n=12);[sph((0,0,.42+i*.1),(.034,.034,.03),lai,n=12) for i in range(3)];cyl((0,0,.72),(0,0,.735),.09,.1,lai,n=22);cyl((0,0,.735),(0,0,.80),.03,.055,TX[0],n=16);[sph((U_(-.03,.03),U_(-.03,.03),.81),(.016,.016,.014),mat('br16%d'%i,0xff5a18,.6,emit=3) if 'emit' in mat.__code__.co_varnames else ora,n=8) for i in range(4)]
    p=None
    for i in range(26):
        t=i/25;q=(.05+.24*math.sin(t*5.2)*(.4+.6*t),-.05-.2*math.cos(t*5.2)*(.3+.7*t),.36*(1-t)**1.4+.03)
        if p:cyl(p,q,.013,.013,(TX[0],TX[2])[i%2],n=7)
        p=q
    cyl(p,(p[0]+.1,p[1]+.04,.05),.012,.007,bois,n=8)
def f_rece():# reception d'hotel
    box((0,0,.52),(2.4,.6,1.04),bois,bv=.03);box((0,-.31,.52),(2.2,.02,.8),mbr,bv=.012);[cyl((-.9+i*.45,-.32,.54),(-.9+i*.45,-.335,.54),.16,.16,(zb,zj)[i%2],n=8) for i in range(5)];[cyl((-.9+i*.45,-.335,.54),(-.9+i*.45,-.342,.54),.075,.075,(zj,zb)[i%2],n=8) for i in range(5)];box((0,0,1.07),(2.52,.7,.06),mbr,bv=.016)
    box((.3,.06,1.12),(.3,.2,.03),nr,bv=.008);box((.3,.1,1.3),(.46,.03,.28),nr,bv=.012);box((.3,.118,1.3),(.42,.004,.24),ecr,bv=0);cyl((-.3,-.18,1.1),(-.3,-.18,1.115),.055,.055,bois,n=18);sph((-.3,-.18,1.115),(.046,.046,.04),lai,n=16);fleurs(-.92,.04,1.1);box((-.6,-.1,1.115),(.28,.2,.03),TX[0],bv=.006);[cyl((.8+i*.08,-.12,1.1),(.8+i*.08,-.12,1.11),.026,.026,lai,n=12) for i in range(4)];lampe(1.08,.1,1.1)
def f_lito():# grand lit d'hotel, chemin de lit bleu, serviettes roulees
    box((0,0,.17),(1.86,2.06,.3),crm,bv=.03);box((0,0,.42),(1.84,2.04,.24),drap,bv=.08,seg=5);box((0,1.06,.7),(2.2,.09,1.2),cui,bv=.04);[cyl((-.8+i*.4,1.01,.6+j*.36),(-.8+i*.4,1.0,.6+j*.36),.018,.018,lai,n=8) for i in range(5) for j in range(3)]
    raies(0,-.62,.555,1.9,.52,.03,[TX[1],TX[1],TX[4],TX[1],TX[2],TX[1],TX[4],TX[1]],13,1);[raies(sx*.94,-.62,.42,.02,.52,.28,[TX[1],TX[1],TX[4],TX[1],TX[2]],13,1) for sx in(-1,1)];box((0,.36,.55),(1.86,.3,.04),drap,bv=.018)
    for sx in(-1,1):coussin(sx*.45,.74,.64,.78,.46,.24,drap,rx=.2);coussin(sx*.42,.53,.68,.46,.36,.18,TX[1],rx=.5,rz=sx*.06)
    coussin(0,.42,.68,.4,.3,.16,TX[2],rx=.5);[cyl((-.2+i*.22,-.62,.63),(-.02+i*.22,-.62,.63),.055,.055,cer if i else TX[4],n=18) for i in range(2)]
def f_vali():# chariot a bagages
    box((0,0,.16),(1.1,.6,.05),TX[0],bv=.02);torus((0,0,.13),.01,.005,lai);[sph((sx*.44,sy*.22,.05),(.05,.03,.05),nr,n=12) for sx in(-1,1) for sy in(-1,1)]
    for sx in(-1,1):[cyl((sx*.52,sy*.26,.18),(sx*.52,sy*.2,1.3),.018,.018,lai,n=10) for sy in(-1,1)];cyl((sx*.52,-.2,1.3),(sx*.52,.2,1.3),.018,.018,lai,n=10)
    cyl((-.52,0,1.3),(.52,0,1.3),.018,.018,lai,n=10);box((-.24,.0,.42),(.5,.3,.46),TX[1],bv=.05);box((.24,.06,.38),(.4,.28,.4),cui,bv=.04);[box((.24+q*.1,.06,.38),(.03,.29,.41),bois,bv=.004) for q in(-1,1)];box((.22,.04,.68),(.42,.26,.18),TX[5],bv=.05);torus((.22,.04,.79),.05,.009,nr,rot=(math.pi/2,0,0),a=14,b=6);torus((-.24,0,.67),.06,.01,nr,rot=(math.pi/2,0,0),a=14,b=6)
def f_faut(m=None):# fauteuil club en cuir
    m=m or cui;box((0,.02,.2),(.78,.74,.26),m,bv=.05);coussin(0,-.06,.42,.54,.6,.2,m);box((0,.33,.56),(.78,.2,.62),m,bv=.09,seg=4);[box((sx*.35,-.02,.42),(.17,.76,.36),m,bv=.075,seg=4) for sx in(-1,1)];coussin(.04,.17,.62,.36,.34,.14,TX[2],rx=.9);[cyl((sx*.32,sy*.3,0),(sx*.32,sy*.3,.08),.025,.03,bois,n=8) for sx in(-1,1) for sy in(-1,1)]
def f_rack():# rayonnage d'entrepot charge
    for sx in(-1.4,0,1.4):[box((sx,sy,1.05),(.07,.06,2.1),rac,bv=.006) for sy in(-.42,.42)];[cyl((sx,-.4,.2+j*.5),(sx,.4,.55+j*.5),.014,.014,rac,n=6) for j in range(3)]
    for z in(.32,1.12,1.95):[box((0,sy,z),(2.8,.05,.1),ora,bv=.006) for sy in(-.42,.42)];box((0,0,z+.055),(2.76,.86,.02),boi_,bv=.002)
    for z in(.39,1.19,2.02):
        x=-1.3
        while x<1.05:
            w=U_(.34,.6)
            if x+w>1.34:break
            t=rr.randrange(5)
            if t<3:carton(x+w/2,-.05+U_(-.04,.04),z,w*.94,U_(.6,.76),U_(.26,.52) if z<1.9 else U_(.2,.36),U_(-.03,.03))
            elif t==3:[cyl((x+w/2,sy,z),(x+w/2,sy,z+.42),.15,.15,(rac,TX[3],TX[0])[rr.randrange(3)],n=20) for sy in(-.2,.18)]
            else:cagette(x+w/2,0,z,fr[rr.randrange(4)],16,.06,w*.9,.6)
            x+=w
def f_pal(s=0):
    palette(0,0)
    if s==0:[carton(-.39+i*.39,-.32+j*.33,.136+k*.3,.385,.32,.295,0,(car,ca2)[(i+j+k)%2]) for k in range(3) for i in range(3) for j in range(3) if not(k==2 and i==2 and j==0)]
    elif s==1:[(cyl((x,y,.136),(x,y,.98),.27,.27,m,n=30),torus((x,y,.42),.27,.012,m,a=30,b=6),torus((x,y,.7),.27,.012,m,a=30,b=6),cyl((x+.12,y,.98),(x+.12,y,1.0),.03,.03,inox,n=10),torus((x,y,.98),.262,.012,inox,a=30,b=6)) for x,y,m in((-.29,-.22,TX[1]),(.29,-.22,TX[1]),(-.29,.26,TX[3]),(.29,.26,TX[2]))]
    else:[box((-.28+i*.56+(k%2)*.02,-.24+j*.48,.2+k*.15),(.54,.46,.16),(kra,crm)[(i+j+k)%5==0],bv=.065,seg=4,rot=(0,0,U_(-.05,.05))) for k in range(5) for i in range(2) for j in range(2)]
def f_tran():# transpalette
    [box((-.2,sy*.18,.09),(1.1,.15,.05),ora,bv=.02) for sy in(-1,1)];box((.44,0,.22),(.2,.5,.3),ora,bv=.04);cyl((.46,-.12,.06),(.46,.12,.06),.08,.08,nr,n=20);cyl((.5,0,.34),(.68,0,1.08),.024,.022,nr,n=12);torus((.7,0,1.16),.09,.016,nr,rot=(0,math.pi/2-.24,0),a=22,b=8)
def f_chel():# chariot elevateur
    box((.25,0,.46),(1.3,.98,.5),zj,bv=.1,seg=4);box((.78,0,.62),(.34,1.0,.66),nr,bv=.1,seg=4);[cyl((x,sy*.38,r),(x,sy*.56,r),r,r,nr,n=26) for x,r in((-.28,.27),(.74,.23)) for sy in(-1,1)];[cyl((x,sy*.565,r),(x,sy*.57,r),r*.5,r*.5,drap,n=20) for x,r in((-.28,.27),(.74,.23)) for sy in(-1,1)]
    box((.3,0,.78),(.46,.5,.14),nr,bv=.05);box((.52,0,1.02),(.12,.48,.46),nr,bv=.05);cyl((-.2,0,.7),(-.06,0,1.06),.02,.02,nr,n=10);torus((-.05,0,1.08),.15,.018,nr,rot=(0,.45,0),a=24,b=8);[cyl((x,sy*.42,.7),(x+(.05 if x<0 else -.03),sy*.4,1.95),.03,.03,nr,n=10) for x in(-.3,.72) for sy in(-1,1)];[box((-.2+i*.18,0,1.97),(.05,.86,.04),nr,bv=.01) for i in range(6)];[box((.2,sy*.41,1.97),(1.0,.05,.05),nr,bv=.01) for sy in(-1,1)]
    [box((-.56,sy*.26,1.0),(.09,.1,1.96),nr,bv=.01) for sy in(-1,1)];box((-.63,0,.36),(.05,.8,.36),nr,bv=.01);[box((-1.12,sy*.24,.12),(1.0,.12,.045),inox,bv=.012) for sy in(-1,1)];cyl((.3,.3,2.0),(.3,.3,2.1),.05,.045,ora,n=14)
def f_file():# filets de peche, bouees et caisses
    for i in range(9):a=i*.7;torus((.16*math.sin(a*1.7)-.18,.12*math.cos(a*2.1),.06+i*.045),.42-.022*i,.075,fil,rot=(U_(-.12,.12),U_(-.12,.12),0),a=34,b=10)
    [sph((-.18+.46*math.sin(q*.9),.44*math.cos(q*.9),.12+.05*(q%3)),(.055,.055,.04),(ora,osi)[q%2],n=12) for q in range(7)];cagette(.55,-.12,0,TX[7],16,.06,.5,.42);cagette(.55,.3,0,inox,14,.05,.5,.4);sph((.02,-.05,.55),(.15,.15,.15),ora,n=20);torus((.02,-.05,.55),.15,.02,drap,a=26,b=8)
def f_four():# four a pain de boulanger
    box((0,.05,.95),(1.9,.86,1.9),blk,bv=.03);[box((x,-.39,.95),(.16,.012,1.84),zb if i%2 else drap,bv=0) for i,x in enumerate((-.87,.87))];box((0,-.39,1.08),(1.2,.04,.62),brq if 'brq' in globals() else TX[6],bv=.03);box((0,-.41,1.04),(.9,.03,.38),nr,bv=.02);box((0,-.4,1.0),(.8,.02,.24),mat('fe16',0xff7a20,.8,emit=0xff7a20,es=5),bv=.02);box((0,-.52,.8),(1.3,.24,.05),mbr,bv=.01);[sph((-.42+i*.21,-.52,.86),(.095,.1,.04),pn,n=14) for i in range(5)];cyl((.6,.2,1.9),(.6,.2,2.3),.12,.12,nr,n=18);cyl((.8,-.45,.1),(.86,-.41,1.9),.016,.016,boc,n=8)
def f_etpa():# presentoir a pains : baguettes, tabouna, kaak
    box((0,.2,.9),(1.7,.04,1.7),boc,bv=.01);[box((sx*.85,0,.9),(.04,.46,1.76),bois,bv=.01) for sx in(-1,1)]
    for j in range(4):
        z=.14+j*.44;box((0,0,z),(1.68,.46,.035),bois,bv=.006,rot=(.12,0,0))
        if j==3:[cyl((-.72+i*.13,-.12,z+.04),(-.66+i*.13,.12,z+.36),.034,.03,pn,n=10) for i in range(11)]
        elif j%2:[sph((-.68+i*.2,U_(-.05,.0),z+.075),(.1,.13,.045),pn,n=16) for i in range(8)]
        else:[torus((-.7+i*.13,-.04,z+.06),.05,.018,pn,a=18,b=8) for i in range(11)];[torus((-.64+i*.13,.05,z+.10),.05,.018,(pn,TX[2])[i%2],a=18,b=8) for i in range(10)]
def f_vitr():# vitrine refrigeree du boucher
    box((0,.05,.42),(2.1,.72,.82),blk,bv=.03);box((0,-.32,.4),(2.0,.02,.5),TX[0],bv=.01);box((0,0,.86),(2.06,.7,.04),inox,bv=.008);[(box((-.84+i*.24,-.08+U_(-.03,.03),.92),(.19,.32,.07),via,bv=.03),box((-.84+i*.24,.2,.9),(.18,.12,.03),vd,bv=.012)) for i in range(8)];box((0,-.34,1.2),(2.06,.02,.03),inox,bv=.004);box((0,.24,1.25),(2.06,.05,.03),inox,bv=.004);[cyl((sx,.24,.86),(sx,.24,1.25),.014,.014,inox,n=8) for sx in(-1.0,1.0)];box((.7,.16,1.32),(.3,.24,.14),drap,bv=.02);cyl((.7,.16,1.39),(.7,.16,1.41),.13,.14,inox,n=22)
def f_epph():# rayon de pharmacie
    box((0,.17,.95),(2.0,.04,1.88),blk,bv=.004);[box((sx*1.0,0,.95),(.04,.4,1.9),blk,bv=.006) for sx in(-1,1)]
    for j in range(6):
        z=.08+j*.34;box((0,0,z),(1.98,.38,.025),vitr if 0 else blk,bv=.004);x=-.94
        while x<.9:w=U_(.05,.12);h=U_(.09,.22);box((x+w/2,-.07,z+.012+h/2),(w*.92,.16,h),(drap,vd,TX[7],TX[1],crm,TX[0],drap)[rr.randrange(7)],bv=.003,seg=1);box((x+w/2,-.152,z+.012+h*.6),(w*.7,.003,h*.22),(vd,TX[1],TX[0],TX[2])[rr.randrange(4)],bv=0);x+=w
    box((0,-.02,2.04),(.12,.06,.36),vd,bv=.01);box((0,-.02,2.04),(.36,.06,.12),vd,bv=.01)
def f_cabi():# cabines de taxiphone
    for i in(-1,1):
        x=i*.5;box((x,.38,1.02),(.94,.04,2.0),TX[1],bv=.01);[box((x+s*.47,0,1.02),(.04,.8,2.0),rac,bv=.01) for s in(-1,1)];box((x,.34,2.03),(.98,.14,.05),rac,bv=.012);box((x,.33,1.28),(.3,.09,.44),nr,bv=.02);cyl((x-.09,.26,1.18),(x-.09,.26,1.42),.026,.026,TX[2],n=12);[box((x+.04+a*.045,.28,1.2+b*.045),(.03,.012,.03),drap,bv=0) for a in range(3) for b in range(4)];box((x,.22,.92),(.7,.26,.035),boc,bv=.008);cyl((x,-.02,0),(x,-.02,.46),.02,.02,inox,n=10);cyl((x,-.02,.46),(x,-.02,.5),.16,.16,TX[0],n=22)
def f_minb():# minbar en bois sculpte
    for i in range(6):box((0,-.85+i*.28,.1+i*.14),(.8,.3,.2+i*.28),bois,bv=.01);box((0,-.85+i*.28,.21+i*.28),(.6,.29,.02),TX[3],bv=.004)
    [box((sx*.43,-.1+0*sx,1.0),(.05,1.95,.06),bois,bv=.012,rot=(.785,0,0)) for sx in(-1,1)];[cyl((sx*.42,-.98+j*.28,.2+j*.28),(sx*.42,-.98+j*.28,.72+j*.28),.02,.02,boc,n=8) for sx in(-1,1) for j in range(7)];box((0,.9,1.02),(.9,.5,2.0),bois,bv=.02);[cyl((sx*.36,.9+sy*.18,2.0),(sx*.36,.9+sy*.18,2.6),.03,.03,boc,n=10) for sx in(-1,1) for sy in(-1,1)];box((0,.9,2.62),(.92,.54,.06),bois,bv=.02);cyl((0,.9,2.65),(0,.9,3.0),.34,.02,vd,n=8);sph((0,.9,3.04),(.05,.05,.05),lai,n=12)
def f_miha():# mihrab de faience
    box((0,.1,1.1),(1.8,.16,2.2),mbr,bv=.03);[box((-.75+i*.15,.01,.16+j*.15),(.14,.02,.14),(zb,zj,cer,zb)[(i*2+j*3)%4],bv=.004) for i in range(11) for j in range(14) if abs(i-5)>2 or j>11];cyl((0,.02,1.5),(0,-.0,1.5),.42,.42,vd,n=30);box((0,.01,.78),(.84,.02,1.44),vd,bv=.01);cyl((0,-.005,1.48),(0,-.02,1.48),.33,.33,nr if 0 else TX[1],n=30);box((0,-.012,.76),(.66,.02,1.44),TX[1],bv=.01);[cyl((sx*.42,-.05,0),(sx*.42,-.05,1.46),.045,.045,mbr,n=14) for sx in(-1,1)]
def f_kors():# pupitre a livre
    [box((0,sy*.1,.28),(.44,.03,.62),bois,bv=.01,rot=(sy*.42,0,0)) for sy in(-1,1)];[box((0,sy*.12,.6),(.36,.24,.02),drap,bv=.004,rot=(sy*.35,0,0)) for sy in(-1,1)]
def f_chat():# chat roux endormi en boule
    torus((0,0,.1),.13,.095,poi,a=36,b=16);sph((0,0,.09),(.15,.15,.09),poi,n=20);sph((.15,-.1,.13),(.075,.07,.06),poi,n=18);[cyl((.15+sx*.035-.01,-.09,.175),(.15+sx*.045-.01,-.085,.225),.022,.003,poi,n=8) for sx in(-1,1)];sph((.185,-.15,.12),(.03,.022,.02),drap,n=10);sph((.19,-.168,.125),(.008,.006,.006),TX[5],n=8);p=None
    for i in range(14):
        a=2.4+i*.17;q=(.235*math.sin(a),.235*math.cos(a),.05)
        if p:cyl(p,q,.03-.0009*i,.03-.0009*i,poi if i<11 else drap,n=10);sph(q,(.03,.03,.03),poi if i<11 else drap,n=10)
        p=q
def f_kano():# kanoun de braises et theiere
    cyl((0,0,0),(0,0,.1),.12,.13,TX[6],n=24);cyl((0,0,.1),(0,0,.2),.13,.2,TX[6],n=26);torus((0,0,.2),.19,.02,TX[6],a=28,b=8);cyl((0,0,.17),(0,0,.185),.17,.17,cha_,n=22);[sph((U_(-.12,.12),U_(-.12,.12),.19),(.035,.03,.025),(cha_,mat('bk16%d'%i,0xff4a10,.7,emit=4) if 'emit' in mat.__code__.co_varnames else ora)[i%2],n=8) for i in range(18)]
    sph((0,.0,.31),(.095,.095,.085),zb,n=20);cyl((0,0,.38),(0,0,.405),.05,.04,zb,n=16);sph((0,0,.42),(.014,.014,.014),lai,n=8);cyl((.07,0,.3),(.19,0,.38),.02,.011,zb,n=10);torus((-.1,0,.32),.05,.01,zb,rot=(math.pi/2,0,0),a=16,b=6);cyl((.3,-.12,0),(.3,-.12,.02),.17,.18,lai,n=26);[verre(.24+i*.09,-.12+(i%2)*.06,.02) for i in range(3)]
def f_tapp():# coin des enfants : jouets et ballon
    sph((-.16,.05,.11),(.11,.11,.11),drap,n=20);[sph((-.16+.1*math.sin(a),.05+.1*math.cos(a)*.6,.11+.075*math.cos(a*2)),(.03,.03,.03),nr,n=8) for a in(0,1.3,2.6,3.9,5.2)];box((.14,.0,.06),(.26,.13,.07),TX[0],bv=.025);box((.12,.0,.115),(.14,.12,.05),vitr,bv=.02);[cyl((.14+sx*.08,sy*.07,.035),(.14+sx*.08,sy*.055,.035),.034,.034,nr,n=14) for sx in(-1,1) for sy in(-1,1)];[box((.02+i*.08,-.2,.035+(i==1)*.07),(.07,.07,.07),(TX[1],TX[2],TX[3])[i],bv=.006,rot=(0,0,i*.4)) for i in range(3)]
LISTE.update(cfco=(f_cfco,3.0,2.0,4),cfta=(lambda:f_cft(0),2.0,2.3,1),cftb=(lambda:f_cft(1),2.0,2.3,1),chic=(f_chic,.9,1.4,1),rece=(f_rece,2.8,2.1,4),lito=(f_lito,2.5,3.0,4),vali=(f_vali,1.4,1.9,4),faut=(f_faut,1.1,1.6,4),rack=(f_rack,3.2,2.9,4),pala=(lambda:f_pal(0),1.5,2.0,1),palb=(lambda:f_pal(1),1.5,2.0,1),palc=(lambda:f_pal(2),1.5,2.0,1),tran=(f_tran,1.7,1.7,4),chel=(f_chel,3.4,2.8,4),file=(f_file,1.9,1.8,1),four=(f_four,2.2,2.6,4),etpa=(f_etpa,2.0,2.2,4),vitr=(f_vitr,2.4,1.9,4),epph=(f_epph,2.3,2.4,4),cabi=(f_cabi,2.3,2.7,4),minb=(f_minb,1.3,4.4,4),miha=(f_miha,2.1,2.4,4),kors=(f_kors,.8,1.2,1),chat=(f_chat,.7,.8,1),kano=(f_kano,1.0,1.1,1),tapp=(f_tapp,.8,.9,1))
if __name__=='__main__' :
    co_=co;so_=so
    for n,(f,W,H,k) in LISTE.items():
        if not want(n):continue
        rr.seed(sum(map(ord,n)));f();flush();root=empty('root')
        for o in list(bpy.data.objects):
            if o not in(co,so,root) and o.parent is None:o.parent=root
        for q in range(k):
            root.rotation_euler=(0,0,q*math.pi/2);bpy.context.view_layer.update();a,b=(W,H) if q%2==0 else (max(H-.0,1.2),max(W+.45,H*.6));sz=.5 if q==0 else .5
            top=1.0;d=100;co.location=(0,-math.sin(TILT)*d,math.cos(TILT)*d);co.rotation_euler=(TILT,0,0);w,h=a+.3,b+.9;sc.render.resolution_x=int(w*PXM);sc.render.resolution_y=int(h*PXM);c.ortho_scale=max(w,h);sc.render.filepath='/tmp/pr/mh_%s%d.png'%(n,q);bpy.ops.render.render(write_still=True)
        for o in list(bpy.data.objects):
            if o not in(co,so):bpy.data.objects.remove(o,do_unlink=True)
    print('OKMOB')
