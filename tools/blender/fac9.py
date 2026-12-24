# v3.95 — travees de facade vues de face : python3 fac9.py spp
import sys,random,math
SPP=sys.argv[1];NM='fac';SEED=1
src=open('real9.py').read();i=src.index('_m=lib.mat');j=src.index('CL="""');import bpy,lib;exec(src[i:j]);
sys.argv=['prest3.py','fac',SPP];s=open('prest3.py').read();exec(s[:s.index("if want('md0')")])
only=None;so.rotation_euler=(.95,0,-.62);light(6.0,(1,.95,.87),1.45)
W_,H_=4.6,2.1;rr=random.Random(4)
pl={'a':mat('fa',0xeee8dc,.9,bump=.5,bs=7,var=.3,vs=.9,c2=0xc4b8a2),'b':mat('fb',0xb9b0a2,.92,bump=.5,bs=9,var=.4,vs=.8,c2=0x857c70),'c':mat('fc',0xc08a58,.95,bump=1.0,bs=5,var=.45,vs=.9,c2=0x8a5a36),'m':mat('fm',0x7a7f5c,.85,bump=.4,bs=8,var=.4,vs=.9,c2=0x55593c)}
bw=mat('bw',0x2f66a0,.6,bump=.4,bs=20,var=.4,vs=5,c2=0x24486c);gw=mat('gw',0x4e6a54,.65,bump=.4,bs=20,var=.4,vs=5);ww=mat('ww',0x7a5434,.75,bump=.6,bs=16,var=.4,vs=5);vt=mat('vt',0x1c2a36,.08,.2,coat=1);fr=mat('fr',0xd8d2c4,.6);rl=mat('rl',0x3a3c3e,.5,.6,var=.4,vs=8,c2=0x6a4026);acw=mat('acw',0xd4d2c8,.5,var=.2);nr=mat('nr',0x1a1b1c,.6)
def ring(x,z,w,h,m,d=.16,y=-.05):
    for s in(-1,1):box((x+s*(w/2+.05),y,z),(.1,d,h+.2),m,bv=.01);box((x,y-.004,z+s*(h/2+.05)),(w+.21,d,.1),m,bv=.01)
def win(x,z,w,h,sh,op=1,bars=0):
    box((x,.12,z),(w,.04,h),vt,bv=0);box((x,.08,z),(.05,.06,h),fr,bv=0);box((x,.08,z+.1),(w,.06,.04),fr,bv=0);ring(x,z,w,h,fr);box((x,-.12,z-h/2-.12),(w+.34,.3,.08),fr,bv=.02)
    if sh:
        for s in(-1,1):
            o=empty('v',(x+s*w/2,-.1,z));o.rotation_euler=(0,0,0)
            px_=s*(w/4+.02) if op else -s*w/4;box((px_,-.04,0),(w/2-.02,.05,h),sh,o,bv=.01);[box((px_,-.075,-h/2+.1+k*.11),(w/2-.12,.02,.07),sh,o,(.5,0,0),bv=0) for k in range(int(h/.11)-1)]
    if bars:[cyl((x-w/2+.06+k*w/7,-.16,z-h/2),(x-w/2+.06+k*w/7,-.16,z+h/2),.022,.022,rl,n=6) for k in range(8)];[box((x,-.16,z+q*h*.3),(w,.03,.03),rl,bv=0) for q in(-1,0,1)]
def acu(x,z):box((x,-.32,z),(.85,.42,.55),acw,bv=.03);cyl((x-.12,-.53,z),(x-.12,-.55,z),.2,.2,nr,n=20);[box((x-.12,-.555,z-.16+k*.08),(.36,.01,.02),acw,bv=0) for k in range(5)];cyl((x+.4,-.3,z-.2),(x+.44,-.06,z-1.0),.025,.025,nr,n=6)
def balc(x,z,cl=1):
    box((x,-.45,z-.72),(2.7,.9,.12),pl['b'],bv=.02);[cyl((x-1.3+k*.2,-.86,z-.66),(x-1.3+k*.2,-.86,z-.05),.018,.018,rl,n=6) for k in range(14)];box((x,-.86,z-.03),(2.7,.05,.05),rl,bv=.01);box((x,-.86,z-.6),(2.7,.04,.04),rl,bv=.01)
    if cl:[box((x-1.1+k*.52,-.93,z-.32+rr.uniform(-.05,.05)),(.42,.03,.6),mat('cl%d'%k,rr.choice((0xd8d2c4,0x7a94ac,0xa8584a,0xb89a5a,0xe6e2d8)),.95,bump=.6,bs=6),None,(rr.uniform(-.1,.1),0,0),0) for k in range(4)]
def pipe(x):cyl((x,-.1,-.1),(x,-.1,H_+.1),.05,.05,rl,n=10);[box((x,-.08,z),(.16,.1,.05),rl,bv=0) for z in(.4,1.5)]
def bay(t,k):
    if not want('f_%s%d'%(t,k)):return
    p=pl[t];hole=None
    def wall(x,z,w,h):
        a,b=x-w/2,x+w/2;c1,d=z-h/2,z+h/2;X=2.7;o=[(-X,-.05,-.5),(X,-.05,-.5),(X,-.05,H_+.5),(-X,-.05,H_+.5)];q=[(a,-.05,c1),(b,-.05,c1),(b,-.05,d),(a,-.05,d)];u=[(a,.3,c1),(b,.3,c1),(b,.3,d),(a,.3,d)]
        mesh(o+q+u,[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]+[(4+k_,4+(k_+1)%4,8+(k_+1)%4,8+k_) for k_ in range(4)],p);box((x,.35,z),(w+.4,.05,h+.4),nr,bv=0)
    sh={'a':bw,'b':gw,'c':ww,'m':gw}[t]
    if k==0:wall(0,1.1,1.1,1.25);win(0,1.1,1.1,1.25,sh,1)
    elif k==1:wall(-.5,1.1,1.0,1.15);win(-.5,1.1,1.0,1.15,sh if t!='m' else None,0 if t in 'ac' else 1,1 if t in 'bm' else 0);acu(1.25,1.25);pipe(2.1)
    elif k==2:
        if t in 'ab':wall(0,1.0,1.3,1.7);win(0,1.0,1.3,1.7,sh,1);balc(0,.95)
        else:wall(0,1.2,.7,.8);win(0,1.2,.7,.8,None,1,1);[box((x,-.02,1.95),(.16,.5,.16),ww,bv=.02) for x in(-1.8,-.9,0,.9,1.8)]
    else:
        mesh([(-2.7,-.05,-.5),(2.7,-.05,-.5),(2.7,-.05,H_+.5),(-2.7,-.05,H_+.5)],[(0,1,2,3)],p);pipe(-1.7)
        if t in 'ab':
            for q in range(5):x,z=rr.uniform(-1.2,1.8),rr.uniform(.2,1.8);box((x,-.052-q*.006,z),(rr.uniform(.3,.8),.02,rr.uniform(.2,.5)),mat('br9',0xa4694a,.95,var=.5,vs=6,bump=1,bs=9),None,(0,rr.uniform(-.2,.2),0),0)
        [box((.4+k_*.6,-.08,1.55),(.34,.1,.12),nr,bv=.01) for k_ in range(3)]
    rend('f_%s%d'%(t,k),W_,H_,58,math.pi/2,H_/2)
for t in 'abcm':
    for k in range(4):bay(t,k)
print('OKF')
