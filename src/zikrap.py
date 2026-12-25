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
import re as _re
def dire(tx,d,voix='fr+m3',q=50):
  """voix de synthese espeak, calee sur la duree voulue"""
  subprocess.run(['espeak-ng','-v',voix,'-s','190','-p',str(q),'-w','/tmp/v0.wav',tx],check=True)
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v0.wav','-af','silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse','-ar',str(SR),'/tmp/v1.wav'],check=True)
  L=len(wavfile.read('/tmp/v1.wav')[1])/SR;k=min(2.,max(.8,L/d));subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/v1.wav','-af',f'atempo={k:.4f}','/tmp/v2.wav'],check=True);print('  voix',tx,round(L,2),'->',round(L/k,2))
  x=wavfile.read('/tmp/v2.wav')[1].astype(float);x=x if x.ndim==1 else x.mean(1);return x/np.abs(x).max()
def tune(x,ns):
  """vocodeur : la voix chante les notes de l'accord (effet autotune) + voix directe"""
  n=len(x);t=np.arange(n)/SR;car=sum(saw(f0(q)*(1+.004*np.sin(TAU*5*t)),n,R.random())*g for q,g in ns);nz=R.normal(0,.5,n);o=np.zeros(n);x=flt(x,'high',90)
  ed=np.geomspace(110,9000,25)
  for a,b in zip(ed[:-1],ed[1:]):
    e=flt(np.abs(flt(x,'band',[a,b])),'low',38);e=np.maximum(e,0);c=flt(car*(1 if a<3800 else .35)+nz*(.05 if a<3000 else 1.1),'band',[a,b]);c/=np.sqrt((c**2).mean())+1e-9;o+=c*e
  o/=np.abs(o).max();y=.62*o+.55*x+.25*np.tanh(3*x);y=flt(y,'high',150);y+=.45*flt(y,'band',[1800,5200]);return np.tanh(1.5*y/np.abs(y).max())*.8
LY1=[[(0,7.4,'Seddik court'),(8,7.2,'plus vite que le vent')],[(0,7.4,'la rue est à moi'),(8,7.2,"j'avance devant")],[(0,7.4,'de Sidi Bou'),(8,7.2,"jusqu'à Tozeur")],[(0,7.4,'yalla yalla'),(8,6,"j'ai pas peur")]]
LY2=[[(0,7.4,'dix étapes'),(8,7.2,'un seul roi')],[(0,7.4,'le rival est là'),(8,7.2,'il tremble déjà')],[(0,7.4,'un pas, deux pas'),(8,7.2,"tu m'auras pas")],[(0,7.4,'Seddik run'),(8,6,'on lâche pas')]]
LY3=[[(0,7.4,'Yasmine arrive'),(8,7.2,'elle est rapide')],[(0,7.4,"toute l'équipe"),(8,7.2,'jamais timide')],[(0,7.4,'les pieds au sol'),(8,7.2,'la tête au ciel')],[(0,7.4,'cent étapes'),(8,6,'on est éternels')]]
LY4=[[(0,7.4,'baisse les yeux'),(8,7.2,'Tunis est là')],[(0,7.4,'tu peux courir'),(8,7.2,'tu gagneras pas')],[(0,7.4,'le feu aux pieds'),(8,7.2,'le coeur en or')],[(0,7.4,'yalla Seddik'),(8,6,'encore plus fort')]]
_VC={}
def couplet(s,b0,LY,cr,g=1.):
  for i,l in enumerate(LY):
    for q,d,tx in l:
      k=(tx,round(s.st,4),i)
      if k not in _VC:root=cr(b0+i);_VC[k]=tune(dire(tx,d*s.st),[(root+12,1.),(root+24,.55),(root+19,.35)])
      x=_VC[k];t=s.at(b0+i,q);s.put('lead',t,x,1.15*g,0,.16);s.put('lead',t+.017,x,.3*g,-.8,.2);s.put('lead',t+.026,x,.3*g,.8,.2)
def duel():
  s=Song(144,24);st=s.st;K,SN,C,H,O,RM,TB=kick(),snr(),clap(),hat(),hat(1),rim(),tarbig();DB={k:darb(k) for k in'DTkS'}
  CR2=[(38,(62,65,69)),(39,(63,67,70)),(38,(62,66,69)),(36,(60,63,67))] # hijaz : re - mib
  B8=[[(0,3,0,None),(3,4,0,None),(10,5,0,1)],[(0,5,0,None),(6,3,12,None),(11,4,0,-1)],[(0,3,0,None),(3,4,0,12),(10,5,0,None)],[(0,5,0,-2),(7,3,0,None),(11,4,0,2)]]
  ML2=[[(0,1,74),(1,1,75),(2,2,74),(5,1,72),(6,3,70),(10,1,69),(11,4,70)],[(0,3,67),(3,3,70),(6,4,75),(11,1,74),(12,3,72)],[(0,1,74),(1,1,75),(2,2,78),(5,1,75),(6,4,74),(11,4,78)],[(0,3,79),(3,3,78),(6,4,75),(10,2,74),(12,4,72)]]
  for b in range(24):
    sec=b//8;c=b%8;root,tri=CR2[b%4];last=c==7
    for q,d,o,to in B8[b%4]:
      if last and q>=8:continue
      t=s.at(b,q);s.put('bass',t,k808(root+o,d*st*1.02,None if to is None else root+to),.95);s.put('drum',t,K,.85);s.kicks.append(t)
    # caisse claire drill : 3e temps puis contretemps
    s.put('drum',s.at(b,8 if b%2==0 else 10),SN,.9,0,.18);s.put('drum',s.at(b,8 if b%2==0 else 10),C,.5,0,.2)
    if b%2:s.put('drum',s.at(b,4),RM,.35,.3,.2);s.put('drum',s.at(b,15),SN,.22,0,.2)
    for q in(0,3,6,8,11,14):s.put('drum',s.at(b,q),H,.26,-.15)
    for q in(1,4,7,9,12):s.put('drum',s.at(b,q),H,.12,.2)
    q0=(12,4,14,9)[b%4]
    for i in range(6):s.put('drum',s.at(b,q0)+i*st/3,H,.09+.03*i,.3-.1*i)
    s.put('drum',s.at(b,6 if b%2 else 14),O,.18,.2)
    if sec!=0 or c>3:
      for q,p in enumerate('D..T.kT.D.k.T.kk'):
        if p!='.':s.put('drum',s.at(b,q)+R.normal(0,.002),DB[p],{'D':.42,'T':.36,'k':.2}[p],.35,.2)
    pr=None
    for q,d,n in ML2[b%4]:
      t=s.at(b,q)
      if sec!=1:s.put('lead',t,mezoued(n,d*st*.95,pr),.44,.2,.3)
      s.put('lead',t,oud(n-12,min(.8,d*st+.3)),.6 if sec!=1 else .42,-.3,.3)
      if sec==2:s.put('mus',t,cloche(n,.7),.26,.4,.5)
      pr=n
    for q,d in((0,2.4),(6,1.6),(11,2.)):
      if sec!=1 or c%4==3:s.put('lead',s.at(b,q),brass([x-12 for x in tri]+[root+12],d*st),.42,0,.25)
    l,r=pad([x-12 for x in tri],16*st,1300 if sec!=1 else 800);s.put('mus',s.at(b,0),l,.45,-.8,.35);s.put('mus',s.at(b,0),r,.45,.8,.35)
    if sec!=1:s.put('lead',s.at(b,12),hey(),1.2,0,.3)
    if last:
      for i in range(12):s.put('drum',s.at(b,8)+i*st*2/3,SN,.08+.35*i/12,(-1)**i*.3,.15)
      s.put('drum',s.at(b,12),TB,.7,-.3,.3);s.put('drum',s.at(b,14),TB,.8,.3,.3)
  couplet(s,8,LY2,lambda b:CR2[b%4][0]);couplet(s,12,LY4,lambda b:CR2[b%4][0])
  for sc in range(3):s.put('mus',s.at(sc*8,0),impact(),.9,0,.4);x=riser(4*s.b);s.put('mus',s.at(sc*8,0)-len(x)/SR+s.n/SR,x,.34,0,.25)
  mix(s,'zik_duel',.5,dict(drum=.95,bass=.44,mus=.6,lead=.98,rev=.5));print('duel boucle',s.n/SR);return s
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
  couplet(s,16,LY1,lambda b:CR[(b//2)%4][0]);couplet(s,20,LY3,lambda b:CR[(b//2)%4][0])
  for b0 in(9,13,25,29):couplet(s,b0,[[(0,5.5,'Seddik run')]],lambda b:CR[b%4][0],.85)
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
rap();boombap();duel()
