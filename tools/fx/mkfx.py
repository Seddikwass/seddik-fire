import numpy as np,math,os
from PIL import Image,ImageFilter,ImageDraw
A='/home/claude/bl/assets/fx/';os.makedirs(A,exist_ok=True)
def sheet(f,N,F,K):
    d=open(f,'rb').read();S=Image.new('RGBA',(N*K,N*((F+K-1)//K)))
    for k in range(F):S.paste(Image.frombytes('RGBA',(N,N),d[k*N*N*4:(k+1)*N*N*4]),(k%K*N,k//K*N))
    return S
for v in(0,1):sheet('b%d.raw'%v,256,30,6).save(A+'boom%d.webp'%v,quality=80,method=6)
sheet('s.raw',160,8,8).save(A+'puff.webp',quality=86,method=6)
def noise(n,s,seed):
    r=np.random.default_rng(seed);o=np.zeros((n,n));a=1
    while s<n:
        g=r.random((s+1,s+1)).astype('f4');o+=a*np.asarray(Image.fromarray(g).resize((n,n),Image.BICUBIC));a*=.55;s*=2
    return (o-o.min())/(o.max()-o.min())
N=320;y,x=np.mgrid[0:N,0:N]/(N-1)*2-1;r=np.hypot(x,y);an=np.arctan2(y,x)
D=[]
for v in range(3):
    n=noise(N,5,v+3);m=noise(N,24,v+30);rg=np.random.default_rng(v);st=np.interp(an,np.linspace(-math.pi,math.pi,97),np.r_[(q:=rg.random(96)),q[0]])
    soot=np.clip(1.12-r*(1.05+.55*(1-st))-(n-.5)*.9,0,1);a=np.clip(soot*1.7,0,1)**.8*(.62+.38*m);cr=np.clip(1-r/.34-(n-.5)*.7,0,1)
    h=np.where(r<.5,-np.cos(np.clip(r/.40,0,1)*math.pi)*.5,0)*1.0+(m-.5)*.25;gx=np.gradient(h,axis=1)*N;gy=np.gradient(h,axis=0)*N;L=np.clip(.5+(gx+gy)*.045,0,1)
    col=np.stack([26+74*L*np.clip(cr*2,0,1)+22*m,20+58*L*np.clip(cr*2,0,1)+17*m,16+42*L*np.clip(cr*2,0,1)+13*m,np.clip(a,0,1)*235],-1);D.append(Image.fromarray(np.clip(col,0,255).astype('u1'),'RGBA'))
S=Image.new('RGBA',(N*3,N));[S.paste(d,(i*N,0)) for i,d in enumerate(D)];S.save(A+'crat.webp',quality=86)
# impacts : pierre, bois, metal, terre (x4)
Z=96;K=4;S=Image.new('RGBA',(Z*4,Z*4));import random
for kind in range(4):
    for v in range(4):
        R=random.Random(kind*9+v);im=Image.new('RGBA',(Z*K,Z*K));d=ImageDraw.Draw(im);c=Z*K/2
        def poly(rad,jit,col,n=22,sx=1,sy=1,dx=0,dy=0):d.polygon([(c+dx*K+math.cos(i/n*6.283)*rad*K*sx*(1+R.uniform(-jit,jit)),c+dy*K+math.sin(i/n*6.283)*rad*K*sy*(1+R.uniform(-jit,jit))) for i in range(n)],fill=col)
        if kind==0:
            poly(24,.3,(236,226,206,210));poly(19,.32,(150,132,108,235));poly(14,.3,(96,80,62,255));poly(6.5,.18,(16,12,10,255),dx=1,dy=1)
            for i in range(7):
                a=R.random()*6.28;p=[(c+math.cos(a)*14*K,c+math.sin(a)*14*K)]
                for q in range(4):a+=R.uniform(-.5,.5);p.append((p[-1][0]+math.cos(a)*6*K,p[-1][1]+math.sin(a)*6*K))
                d.line(p,fill=(52,42,32,200),width=int(1.4*K))
        elif kind==1:
            for i in range(26):
                yy=R.uniform(-12,12);L=R.uniform(10,34)*(1-abs(yy)/16);x0=R.uniform(-6,6);d.polygon([(c+(x0-L)*K,c+yy*K),(c+x0*K,c+(yy-1.6)*K),(c+(x0+L)*K,c+(yy+R.uniform(-1,1))*K),(c+x0*K,c+(yy+1.6)*K)],fill=R.choice(((214,172,112,255),(170,120,66,255),(108,70,36,255),(236,204,150,255))))
            poly(8,.3,(18,11,6,255),sx=1.3)
        elif kind==2:
            poly(17,.10,(196,202,208,230));poly(14,.10,(104,110,118,255));poly(12.5,.12,(168,174,182,255),dx=1.2,dy=1.4);poly(7.5,.16,(8,8,10,255));d.arc([c-15*K,c-15*K,c+15*K,c+15*K],190,290,fill=(250,252,255,220),width=int(1.6*K))
        else:
            for i in range(40):a=R.random()*6.28;q=R.random()**.6*30;s=R.uniform(1.2,4)*(1-q/44);d.ellipse([c+(math.cos(a)*q-s)*K,c+(math.sin(a)*q-s)*K,c+(math.cos(a)*q+s)*K,c+(math.sin(a)*q+s)*K],fill=R.choice(((92,70,46,220),(140,112,76,210),(58,42,28,230))))
            poly(9,.3,(38,27,18,240));poly(5,.3,(18,12,8,255),dx=.6,dy=.8)
        im=im.resize((Z,Z),Image.LANCZOS);o=Image.new('RGBA',(Z,Z));sh=Image.new('RGBA',(Z,Z),(0,0,0,0));sh.putalpha(im.getchannel('A').filter(ImageFilter.GaussianBlur(3)).point(lambda q:int(q*.45)));o.alpha_composite(sh);o.alpha_composite(im);S.paste(o,(v*Z,kind*Z))
S.save(A+'imp.webp',quality=90);print({f:os.path.getsize(A+f) for f in os.listdir(A)})
b=Image.new('RGB',(1980,900),(165,140,105));a=Image.open(A+'boom0.webp').crop((0,0,1536,768)).resize((1200,600));b.paste(a,(0,0),a);a=Image.open(A+'crat.webp').resize((750,250));b.paste(a,(1210,0),a);b.paste(S,(1210,260),S);a=Image.open(A+'puff.webp');b.paste(a,(0,650),a);b.save('/tmp/f1.jpg')
