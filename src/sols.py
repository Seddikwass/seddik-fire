import numpy as np,cv2
N=1024;rng=np.random.default_rng(4)
def noise(s,n=N):
    a=rng.random((s,s)).astype('f4');a=np.pad(a,((0,1),(0,1)),mode='wrap');x=np.linspace(0,s,n,endpoint=False);i=x.astype(int);f=x-i;f=f*f*(3-2*f)
    r=a[i][:,i]*(1-f)[None]*(1-f)[:,None]+a[i][:,i+1]*f[None]*(1-f)[:,None]+a[i+1][:,i]*(1-f)[None]*f[:,None]+a[i+1][:,i+1]*f[None]*f[:,None];return r
def fbm(s,o=5):return sum(noise(s*2**k)*.5**k for k in range(o))/sum(.5**k for k in range(o))
def make(name,nx,ny,shift,base,mort,var,gap,rough):
    Y,X=np.mgrid[0:N,0:N].astype('f4');h=N/ny;w=N/nx;r=(Y/h).astype(int);xs=(X+(r%2)*shift*w)%N;c=(xs/w).astype(int)
    fx=np.minimum(xs%w,w-xs%w);fy=np.minimum(Y%h,h-Y%h);wob=(fbm(24,3)-.5)*5;d=np.minimum(fx,fy)+wob
    t=np.clip((d-gap)/4,0,1);id=r*nx+c;R=rng.random((nx*ny,4));tone=R[id]
    col=np.array(base,'f4')[None,None]*(1+var*(tone[...,:1]-.5)*2)*np.stack([1+.10*(tone[...,1]-.5),np.ones((N,N)),1-.08*(tone[...,1]-.5)],-1)
    g=fbm(40,5);b=fbm(5,5);col*=(1+.32*(g-.5))[...,None]*(1+.34*(b-.5))[...,None]
    edge=np.clip((d-gap)/16,0,1);col*=(.80+.20*edge)[...,None]
    sp=rng.random((N,N));sp=cv2.GaussianBlur((sp>.9965).astype('f4'),(0,0),1.1)*6;col*=(1-.35*np.clip(sp,0,1))[...,None]
    # lichen et usure claire
    li=np.clip((fbm(9,5)-.60)*7,0,1)[...,None];col=col*(1-li*.35)+np.array([196,190,176.])*li*.35
    m=np.array(mort,'f4')[None,None]*(.78+.5*fbm(60,3))[...,None];out=m*(1-t[...,None])+col*t[...,None]
    H=t*(1+.25*(tone[...,2]-.5))*5+(g-.5)*rough+(tone[...,3]-.5)*0.6
    tilt=(xs%w/w-.5)*(tone[...,2]-.5)*1.6+(Y%h/h-.5)*(tone[...,3]-.5)*1.6;H+=tilt*t
    gx=(np.roll(H,-1,1)-np.roll(H,1,1))*.5;gy=(np.roll(H,-1,0)-np.roll(H,1,0))*.5
    n=np.stack([-gx,gy,np.ones_like(H)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)
    cv2.imwrite(f'assets/{name}_c.jpg',out[...,::-1].clip(0,255).astype('u1'),[1,86]);cv2.imwrite(f'assets/{name}_n.jpg',((n*.5+.5)*255)[...,::-1].astype('u1'),[1,84])
make('tom',8,8,.0,(196,108,74),(176,158,134),.13,3.2,1.6)   # tomettes 25 cm
make('dalle',4,4,.5,(202,190,168),(142,132,116),.07,2.6,2.2) # dalles 50 cm
