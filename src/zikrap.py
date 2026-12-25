exec(open('zik.py').read().split("course();menu()")[0])
def k808(n0,d,to=None):
  n=int(d*SR);t=np.arange(n)/SR;p=np.full(n,float(n0))
  if to is not None:g=np.clip((t-d*.55)/(d*.18),0,1);p=n0+(to-n0)*g*g*(3-2*g)
  f=440*2**((p-69)/12)*(1+1.6*np.exp(-t/.012));x=np.sin(TAU*np.cumsum(f)/SR);x=np.tanh(2.6*x)*.75+.25*np.tanh(6*x)*np.exp(-t/.25);return x*env(n,.002,d*.9,.25,.03)
def snr():
  n=int(.34*SR);t=np.arange(n)/SR;return np.tanh(1.6*(np.sin(TAU*np.cumsum(185+120*np.exp(-t/.012))/SR)*np.exp(-t/.06)*.8+flt(R.normal(0,1,n),'band',[1500,11000])*np.exp(-t/.095)*.75))
def rim():
  n=int(.06*SR);t=np.arange(n)/SR;return (np.sin(TAU*1750*t)+.6*np.sin(TAU*2630*t))*np.exp(-t/.009)
def hey(q=0,nv=9,d=.26):
  """cri de foule : voix de synthese a formants, plusieurs personnes"""
  n=int((d+.1)*SR);t=np.arange(n)/SR;o=np.zeros(n)
  for v in range(nv):
    f=R.uniform(118,205)*2**(q/12)*(1+.10*np.exp(-t/.05)-.16*np.clip(t/d,0,1.3))*(1+.01*np.sin(TAU*R.uniform(4,7)*t+v));s=saw(f,n,R.random())+R.normal(0,.16,n)
    a=np.clip(t/(d*.8),0,1);k=R.uniform(.93,1.08);y=0
    for (f1,f2,g,bw) in((640,430,1.,110),(1850,2150,.55,170),(2550,2750,.35,240),(3500,3500,.16,350)):
      A,B=(flt(s,'band',[max(80,c*k-bw/1.4),c*k+bw/1.4],1) for c in(f1,f2));y=y+g*(A*(1-a)+B*a)
    i=int(R.uniform(0,.022)*SR);o[i:]+=(y*np.minimum(t/.018,1)*np.exp(-np.maximum(t-d*.62,0)/.05))[:n-i]
  h=flt(R.normal(0,1,n),'band',[900,3800])*np.exp(-t/.022)*.25*nv;return np.tanh((o+h)/nv*1.9)*.8
def cloche(q,d=1.1):
  n=int(d*SR);t=np.arange(n)/SR;f=f0(q);return (np.sin(TAU*f*t+1.6*np.sin(TAU*f*3.01*t)*np.exp(-t/.12))*np.exp(-t/.42)+.3*np.sin(TAU*f*2*t)*np.exp(-t/.2))*.5
RAP=[[(0,2,69),(3,1,70),(4,2,69),(7,1,67),(8,2,65),(11,1,64),(12,4,62)],[(0,2,62),(3,1,65),(4,2,69),(7,1,70),(8,4,69),(14,2,67)],[(0,2,70),(3,1,72),(4,2,70),(7,1,69),(8,2,67),(11,1,65),(12,4,67)],[(0,2,69),(3,1,70),(4,2,73),(7,1,74),(8,3,73),(12,2,70),(14,2,69)]]
CR=[(38,(62,65,69)),(34,(62,65,70)),(31,(62,67,70)),(33,(61,64,69))]
def rap():
  s=Song(148,32);st=s.st;K,SN,C,H,O,RM,TB=kick(),snr(),clap(),hat(),hat(1),rim(),tarbig();DB={k:darb(k) for k in'DTkS'}
  B8=[[(0,5,0,None),(6,2,0,None),(10,5,0,12)],[(0,3,0,None),(3,4,0,None),(8,2,12,0),(11,4,0,None)],[(0,5,0,None),(7,2,0,None),(10,3,0,None),(13,3,0,-5)],[(0,3,0,None),(4,3,0,None),(8,4,0,12),(13,3,0,1)]]
  for b in range(32):
    sec=b//8;c=b%8;root,tri=CR[(b//2)%4 if sec in(0,2) else b%4];ver=sec==2;full=sec==3;hook=sec in(1,3);last=c==7
    for q,d,o,to in B8[b%4]:
      if last and q>=8 and sec!=3:continue
      t=s.at(b,q);s.put('bass',t,k808(root-0+o,d*st*1.02,None if to is None else root+to),.95);s.put('drum',t,K,.8);s.kicks.append(t)
    s.put('drum',s.at(b,8),SN,.85,0,.16);s.put('drum',s.at(b,8),C,.5,0,.2)
    if b%4==3:s.put('drum',s.at(b,14),SN,.35,0,.2)
    if hook and b%2:s.put('drum',s.at(b,3),RM,.3,.3,.2)
    # charleston : doubles, triolets et roulements
    if not(last and sec==2):
      for q in range(0,16,1 if hook else 2):s.put('drum',s.at(b,q),H,.26 if q%4==0 else .17,-.15)
      for q,k,m in({0:[(6,3,2)],1:[(12,8,4)],2:[(4,3,2),(14,4,2)],3:[(10,6,2),(12,12,4)]}[b%4]):
        for i in range(k):s.put('drum',s.at(b,q)+i*m*st/k,H,.10+.14*i/k,.25-.5*i/k)
      s.put('drum',s.at(b,6 if b%2 else 10),O,.2,.2)
    p='D..T..k.D.T..T.k' if b%2 else 'D..T..T...k.T.kk'
    for q in range(16):
      if p[q]!='.' and (ver or b%4==3 or full):s.put('drum',s.at(b,q)+R.normal(0,.002),DB[p[q]],{'D':.4,'T':.36,'k':.22}[p[q]]*(1.25 if ver else .8),.3,.18)
    pr=None
    for q,d,n in RAP[b%4]:
      t=s.at(b,q)
      if not ver:s.put('lead',t,oud(n,min(1.,d*st+.45)),.72,-.2,.3)
      if ver and q%4==0:s.put('mus',t,cloche(n+12),.34,.35,.5)
      if hook:s.put('lead',t,mezoued(n,d*st*.95,pr),.46,.15,.28)
      if full:s.put('lead',t,mezoued(n,d*st*.95,pr,12),.2,-.35,.35)
      pr=n
    l,r=pad([x-12 for x in tri]+list(tri),16*st,900 if ver else 1500 if not full else 2400);s.put('mus',s.at(b,0),l,.5,-.8,.35);s.put('mus',s.at(b,0),r,.5,.8,.35)
    if hook:
      for q in((4,12) if b%2 else (12,)):s.put('lead',s.at(b,q),hey(),1.25,.0,.3)
      if full:
        for q,d in((0,2.2),(3,1.2),(6,2.)):s.put('lead',s.at(b,q),brass([x-12 for x in tri]+list(tri),d*st),.44,0,.25)
    if ver and c<7 and b%2:s.put('lead',s.at(b,14),hey(-3,3,.16),.7,.45,.4)
    if last:
      for i in range(16):s.put('drum',s.at(b,8)+i*st/2,SN,.08+.3*i/16,(-1)**i*.3,.15)
      s.put('drum',s.at(b,12),TB,.6,-.3,.3);s.put('drum',s.at(b,14),TB,.7,.3,.3);s.put('lead',s.at(b,14),hey(2,12,.2),1.3,0,.35)
  for sc in range(4):s.put('mus',s.at(sc*8,0),impact(),.8,0,.4);x=riser(4*s.b*1.0);s.put('mus',s.at(sc*8,0)-len(x)/SR+s.n/SR,x,.34,0,.25)
  mix(s,'zik_course',.5,dict(drum=.95,bass=.44,mus=.60,lead=.98,rev=.5));return s
def boombap():
  s=Song(90,16);st=s.st;K,SN,H=kick(),snr(),hat();DB={k:darb(k) for k in'DTkS'};sw=lambda q:(.16*st if q%2 else 0)
  for b in range(16):
    root,tri=CR[b%4]
    for q in((0,7,10) if b%2 else (0,2,10)):t=s.at(b,q)+sw(q);s.put('drum',t,K,.95);s.kicks.append(t);s.put('bass',t,k808(root,(3 if q else 5)*st),.55)
    for q in(4,12):s.put('drum',s.at(b,q)+.006,SN,.72,0,.2)
    for q in range(0,16,2):s.put('drum',s.at(b,q)+R.normal(0,.003),H,.22 if q%4 else .13,-.2)
    if b%2:s.put('drum',s.at(b,15)+sw(1),SN,.16,0,.2)
    if b>=8:
      for q,p in enumerate('D..T..T.D...T.k.'):
        if p!='.':s.put('drum',s.at(b,q)+sw(q),DB[p],.26,.35,.25)
    pr=None
    for q,d,n in RAP[b%4]:
      s.put('lead',s.at(b,q)+sw(q),oud(n,min(1.3,d*st+.6)),.8,-.1,.35)
      if b>=8:s.put('lead',s.at(b,q)+sw(q),mezoued(n,d*st*.95,pr),.15,.35,.5)
      pr=n
    l,r=pad([x-12 for x in tri]+list(tri),16*st,1200);s.put('mus',s.at(b,0),l,.6,-.8,.35);s.put('mus',s.at(b,0),r,.6,.8,.35)
    if b%4==3:s.put('lead',s.at(b,12),hey(-2,5,.2),.55,.3,.5)
  vn=flt(R.normal(0,1,s.n),'band',[1500,7000])*.006;cr=np.zeros(s.n);cr[R.integers(0,s.n,260)]=R.uniform(-.25,.25,260);s.bus['drum']+=vn+cr
  mix(s,'zik_menu',.4,dict(drum=.92,bass=.46,mus=.62,lead=.95,rev=.5));return s
rap();boombap()
