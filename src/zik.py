import numpy as np,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=44100;R=np.random.default_rng(7);TAU=2*np.pi
f0=lambda n:440*2**((n-69)/12)
def flt(x,k,f,o=2):return sosfilt(butter(o,np.array(f)/(SR/2),k,output='sos'),x)
def env(n,a,d,s=0.,r=.01):
  t=np.arange(n)/SR;e=np.minimum(t/a,1)*(s+(1-s)*np.exp(-np.maximum(t-a,0)/d));k=int(r*SR);e[-k:]*=np.linspace(1,0,k);return e
def saw(f,n,ph=0.):
  t=np.arange(n)/SR;p=(f*t+ph) if np.isscalar(f) else np.cumsum(f)/SR+ph;p=p%1;dt=(f if np.isscalar(f) else f)/SR;y=2*p-1
  a=np.where(p<dt,p/dt,0);y-=np.where(p<dt,a+a-a*a-1,0);b=np.where(p>1-dt,(p-1)/dt,0);y-=np.where(p>1-dt,b*b+b+b+1,0);return y
class Song:
  def __init__(s,bpm,bars):s.b=60/bpm;s.st=s.b/4;s.n=int(round(bars*4*s.b*SR));s.bars=bars;s.bus={k:np.zeros((2,s.n)) for k in('drum','bass','mus','lead','rev')};s.kicks=[]
  def put(s,bus,t,x,g=1.,pan=0.,rev=0.):
    i=int(round(t*SR))%s.n;ix=(np.arange(len(x))+i)%s.n;l,r=g*np.cos((pan+1)*np.pi/4)*1.2,g*np.sin((pan+1)*np.pi/4)*1.2
    for b,k in((bus,1.),('rev',rev)):
      if k:np.add.at(s.bus[b][0],ix,x*l*k);np.add.at(s.bus[b][1],ix,x*r*k)
  def at(s,bar,step):return (bar*16+step)*s.st
# --- sons
def kick():
  n=int(.34*SR);t=np.arange(n)/SR;f=46+150*np.exp(-t/.022)+40*np.exp(-t/.09);return np.tanh(1.8*np.sin(TAU*np.cumsum(f)/SR)*np.exp(-t/.13))*.95+flt(R.normal(0,1,n),'high',3000)*np.exp(-t/.004)*.25
def clap():
  n=int(.3*SR);t=np.arange(n)/SR;e=sum(np.where(t>=d,np.exp(-(t-d)/.007),0) for d in(0,.011,.021))*.6+np.where(t>.028,np.exp(-(t-.028)/.075),0);return flt(R.normal(0,1,n),'band',[900,5200])*e*.8
def hat(o=0):
  n=int((.22 if o else .05)*SR);t=np.arange(n)/SR;x=sum(np.sign(np.sin(TAU*f*t+i)) for i,f in enumerate((3211,4470,5423,6130,7919,8803)))/6*.5+R.normal(0,.6,n);return flt(x,'high',7500)*np.exp(-t/(.07 if o else .013))
def snare():
  n=int(.24*SR);t=np.arange(n)/SR;return (np.sin(TAU*195*t)*np.exp(-t/.05)*.6+flt(R.normal(0,1,n),'band',[1200,9000])*np.exp(-t/.075)*.8)
def darb(k):
  n=int(.42*SR);t=np.arange(n)/SR
  if k=='D':f=78+40*np.exp(-t/.02);return (np.sin(TAU*np.cumsum(f)/SR)*np.exp(-t/.16)+.35*np.sin(TAU*172*t)*np.exp(-t/.06)+flt(R.normal(0,1,n),'low',900)*np.exp(-t/.006)*.5)
  m={'T':(610,1010,1530,2230),'k':(720,1240,1830,2700),'S':(520,900,1400,1900)}[k];d={'T':.085,'k':.035,'S':.025}[k];x=sum(np.sin(TAU*f*t+i)*np.exp(-t/(d/(1+.5*i)))/(1+.55*i) for i,f in enumerate(m));return x*.55+flt(R.normal(0,1,n),'high',2600)*np.exp(-t/(.012 if k!='S' else .04))*.55
def tarbig():
  n=int(.6*SR);t=np.arange(n)/SR;f=62+55*np.exp(-t/.03);return np.tanh(1.5*np.sin(TAU*np.cumsum(f)/SR)*np.exp(-t/.2))+flt(R.normal(0,1,n),'low',500)*np.exp(-t/.02)*.5
def bass(n0,d):
  n=int(d*SR);f=f0(n0);x=saw(f,n)*.6+saw(f*1.006,n,.3)*.4;x=flt(x,'low',620,4)+np.sin(TAU*f*np.arange(n)/SR)*.7;return np.tanh(1.5*x*env(n,.004,.16,.45,.02))
def pad(ns,d,bright=2600):
  n=int(d*SR);o=np.zeros((2,n))
  for q in ns:
    for i,dt in enumerate((-.13,-.07,-.02,.03,.08,.14)):o[i%2]+=saw(f0(q+dt),n,R.random())
  e=env(n,.05,9,.9,.09);return [flt(c,'low',bright)*e/len(ns)/3 for c in o]
def pluck(q,d=.3,b=1.):
  n=int(d*SR);t=np.arange(n)/SR;f=f0(q);x=saw(f,n)*.5+saw(f*1.004,n,.4)*.5;return (flt(x,'low',900+2600*b)*np.exp(-t/.075)+flt(x,'low',5200)*np.exp(-t/.018)*.6)
def oud(q,d=.9):
  n=int(d*SR);N=int(SR/f0(q));bf=flt(R.uniform(-1,1,N+200),'low',4200)[200:];o=np.empty(n);k=0
  while k<n:m=min(N,n-k);o[k:k+m]=bf[:m];bf=.996*(.5*bf+.5*np.roll(bf,1));k+=N
  return flt(o,'high',90)*env(n,.001,.55,.0,.03)*1.6
def mezoued(q,d,prev=None,oc=0):
  """cornemuse tunisienne : deux tuyaux qui battent, attaque ornee"""
  n=int((d+.03)*SR);t=np.arange(n)/SR;q=q+oc;p=np.full(n,float(q))
  if prev is not None:p+=(prev+oc-q)*np.exp(-t/.013)
  if d>.2:p+=np.where(t<.055,1.0*np.sin(np.pi*np.clip((t-.02)/.035,0,1)),0)
  p+=.16*np.sin(TAU*5.9*t)*np.clip((t-.12)/.15,0,1);f=440*2**((p-69)/12)
  x=0
  for dt in(1.,1.0065):
    s=saw(f*dt,n,R.random());sq=np.sign(np.sin(TAU*np.cumsum(f*dt)/SR));x=x+.6*s+.35*sq
  y=flt(x,'band',[650,1900],1)*1.0+flt(x,'band',[2300,4200],1)*.65+flt(x,'low',700,1)*.28;return np.tanh(y*1.2)*env(n,.012,2.5,.85,.035)*.6
def brass(ns,d):
  n=int(d*SR);t=np.arange(n)/SR;x=sum(saw(f0(q+dt)*(1-.03*np.exp(-t/.02)),n,R.random()) for q in ns for dt in(-.06,.05));lo=flt(x,'low',1100);hi=flt(x,'low',4200);m=np.exp(-t/.12);return (lo*(1-m)+hi*m)*env(n,.012,.35,.35,.05)/len(ns)*.6
def riser(d):
  n=int(d*SR);t=np.linspace(0,1,n);w=R.normal(0,1,n);o=np.zeros(n);K=24
  for k in range(K):
    a,b=k*n//K,(k+1)*n//K;fc=400*(20**(k/K));o[a:b]=flt(w[max(0,a-2000):b],'band',[fc,min(fc*2.2,18000)])[-(b-a):]
  return o*t**2*.9+saw(f0(50)*2**(t*2),n)*t**3*.12
def impact():
  n=int(1.8*SR);t=np.arange(n)/SR;return np.sin(TAU*np.cumsum(38+60*np.exp(-t/.06))/SR)*np.exp(-t/.5)+flt(R.normal(0,1,n),'low',5000)*np.exp(-t/.35)*.35
CH=[(38,(62,65,69)),(38,(62,65,69)),(34,(62,65,70)),(36,(60,64,67)),(31,(62,67,70)),(38,(62,65,69)),(33,(61,64,69)),(33,(61,64,69))]
ML=[[(0,3,69),(3,1,70),(4,2,69),(6,2,67),(8,3,65),(11,1,67),(12,4,69)],[(0,2,70),(2,2,69),(4,2,67),(6,2,65),(8,6,62),(14,2,64)],[(0,3,65),(3,1,67),(4,4,70),(8,2,69),(10,2,67),(12,4,65)],[(0,3,64),(3,1,65),(4,4,67),(8,2,72),(10,2,70),(12,4,67)],[(0,3,70),(3,1,72),(4,4,74),(8,2,72),(10,2,70),(12,4,67)],[(0,3,69),(3,1,70),(4,4,74),(8,2,70),(10,2,69),(12,4,65)],[(0,2,69),(2,2,70),(4,2,73),(6,2,74),(8,2,73),(10,2,70),(12,4,69)],[(0,2,73),(2,2,70),(4,2,69),(6,2,67),(8,2,64),(10,2,67),(12,4,69)]]
FEZ='D.kT..T.D.k.T.kk';FEZ2='D.TkT.TkD.D.TkTT'
def mix(s,f,duck=.62,lvl=dict(drum=1.,bass=.62,mus=.55,lead=.62,rev=.5)):
  g=np.ones(s.n);k=int(.26*SR);cv=1-duck*np.exp(-np.arange(k)/SR/.085)
  for t in s.kicks:ix=(np.arange(k)+int(t*SR))%s.n;g[ix]=np.minimum(g[ix],cv)
  n=int(1.7*SR);t=np.arange(n)/SR;ir=np.stack([flt(R.normal(0,1,n),'band',[250,7500])*np.exp(-t/.42) for _ in range(2)]);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
  rv=np.zeros((2,s.n))
  for c in range(2):y=fftconvolve(s.bus['rev'][c],ir[c]);L=len(y);y=np.pad(y,(0,(-L)%s.n)).reshape(-1,s.n).sum(0);rv[c]=y
  o=s.bus['drum']*lvl['drum']+(s.bus['bass']*lvl['bass']+s.bus['mus']*lvl['mus'])*g+s.bus['lead']*lvl['lead']*(.55+.45*g)+rv*lvl['rev']*(.4+.6*g)
  o3=np.concatenate([o[:,-4096:],o],1);o=np.stack([flt(c,'high',28) for c in o3])[:,4096:]
  o/=np.sqrt((o**2).mean())/.23;o=np.tanh(o*1.05);o*=.80/np.abs(o).max()
  a=int(.25*SR);w=np.concatenate([o[:,-a:],o,o[:,:a]],1);wavfile.write('/tmp/'+f+'.wav',SR,(w.T*32767).astype('int16'));print(f,s.n/SR,'s rms',np.sqrt((o**2).mean()).round(3))
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/'+f+'.wav','-c:a','libmp3lame','-b:a','112k','assets/'+f+'.mp3'],check=True)
def course():
  s=Song(132,32);K,C,H,O,SN,TB=kick(),clap(),hat(),hat(1),snare(),tarbig();DB={k:darb(k) for k in'DTkS'};st=s.st
  for b in range(32):
    sec=b//8;c=b%8;root,tri=CH[c];brk=sec==2;full=sec==3
    for q in range(16):
      t=s.at(b,q);hum=R.normal(0,.0015)
      if q%4==0 and not(brk and c<6) and not(c==7 and q==12 and sec in(1,3)):s.put('drum',t,K,1.0);s.kicks.append(t)
      if q in(4,12) and not(brk and c<4):s.put('drum',t,C,.62,0,.18)
      if brk and c<4 and q in(4,10,12):s.put('drum',t,C,.4,.2,.3)
      if q%4==2 and not brk:s.put('drum',t,O,.30,.15)
      if not(brk and c<4):s.put('drum',t+hum,H,(.20 if q%2 else .12),-.25)
      p=(FEZ2 if (c%4==3 or full) else FEZ)[q]
      if p!='.':s.put('drum',t+hum,DB[p],(.62 if p=='D' else .42 if p=='T' else .24)*(1.25 if brk else .85),.28 if p!='D' else 0,.16)
      if brk and c>=4:
        r=2 if c<6 else 1
        if q%r==0:s.put('drum',t,SN,.12+.4*((c-4)*16+q)/64,0,.1)
      if not(brk and c<4) and q%4:s.put('bass',t,bass(root+(12 if q in(6,14) else 0),st*.95),.62)
      a=(tri+(tri[0]+12,))[[0,2,1,3,2,1,0,2,3,1,2,0,1,3,2,1][q]]+12
      if not(sec==1 and c<4):x=pluck(a,.3,.35+.6*(b%8)/8);s.put('mus',t,x,.34,-.45 if q%2 else .45,.22);s.put('mus',t+3*st,x,.12,.6 if q%2 else -.6,.1)
    if sec or c>=4:
      l,r=pad([x for x in tri]+[tri[0]+12],16*st,1500 if sec==1 else 1100+c*350 if brk else 3400);s.put('mus',s.at(b,0),l,.55,-.8,.25);s.put('mus',s.at(b,0),r,.55,.8,.25)
    if sec in(1,3) or brk:
      pr=None
      for q,d,n in ML[c]:
        if brk:s.put('lead',s.at(b,q),oud(n,min(1.2,d*st+.5)),.75,-.12,.35)
        else:
          s.put('lead',s.at(b,q),mezoued(n,d*st*.96,pr),.62,.05,.28)
          if full:s.put('lead',s.at(b,q),mezoued(n,d*st*.96,pr,12),.26,-.3,.3)
        pr=n
    if full or (sec==0 and c>=4):
      for q,d in((0,2.6),(6,1.6),(10,1.6)):s.put('lead',s.at(b,q),brass([x-12 for x in tri]+list(tri),d*st),.42,0,.3)
    if c==7 and sec in(1,3):
      for i,q in enumerate((8,10,11,12,13,14,15)):s.put('drum',s.at(b,q),TB,.55+.05*i,(-1)**i*.4,.2)
  for sc in(1,2,3,0):s.put('mus',s.at(sc*8,0),impact(),.75,0,.4)
  for sc in(1,3,4):x=riser(8*s.b if sc==3 else 4*s.b);s.put('mus',s.at(sc*8,0)-len(x)/SR+s.n/SR,x,.42,0,.25)
  mix(s,'zik_course')
def menu():
  s=Song(96,16);DB={k:darb(k) for k in'DTkS'};TB=tarbig();H=hat();st=s.st
  for b in range(16):
    c=b%8;root,tri=CH[c];l,r=pad([x-12 for x in tri]+list(tri),16*st,1300 if b<8 else 1900);s.put('mus',s.at(b,0),l,.6,-.8,.4);s.put('mus',s.at(b,0),r,.6,.8,.4)
    for q in range(16):
      t=s.at(b,q)+R.normal(0,.002);p='D..T..T.D...T.k.'[q] if b%4<3 else 'D.kT..T.D.TkT.kk'[q]
      if p!='.':s.put('drum',t,DB[p],{'D':.7,'T':.42,'k':.24}[p],.2,.25)
      if b>=8:s.put('drum',t,H,.12 if q%2 else .07,-.3)
      if q in(0,8):s.put('drum',t,TB,.35,0,.2);s.kicks.append(t)
      if q%4 in(2,) or q==0:s.put('bass',t,bass(root,st*1.8),.45)
      if q%2==0:s.put('mus',t,pluck((tri+(tri[0]+12,))[[0,2,1,3,2,3,1,2][q//2]]+12,.35,.3),.22,-.4 if q%4 else .4,.4)
    pr=None
    for q,d,n in ML[c]:
      s.put('lead',s.at(b,q),oud(n,min(1.5,d*st+.6)),.85,-.1,.35)
      if b>=8:s.put('lead',s.at(b,q),mezoued(n,d*st*.96,pr),.16,.3,.5)
      pr=n
  mix(s,'zik_menu',.35)
course();menu()
