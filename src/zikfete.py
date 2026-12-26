exec(open('zikrap.py').read().split("rap();boombap();duel()")[0])
def nappe(ns,d,br=6500,nv=7):
  """supersaw stereo : le gros son du refrain"""
  n=int(d*SR);o=np.zeros((2,n))
  for q in ns:
    for i in range(nv):x=saw(f0(q+(i-(nv-1)/2)*.055),n,R.random());p=i/(nv-1);o[0]+=x*(1-p*.8);o[1]+=x*(.2+p*.8)
  e=env(n,.006,.5,.6,.03);return [flt(flt(c,'low',br),'high',180)*e/len(ns)/nv*2.4 for c in o]
def oh(q,d,nv=12):
  """foule qui chante : oh"""
  n=int((d+.12)*SR);t=np.arange(n)/SR;o=np.zeros(n)
  for v in range(nv):
    f=f0(q+R.normal(0,.13)+(12 if v%4==3 else 0))*(1-.06*np.exp(-t/.05))*(1+.007*np.sin(TAU*R.uniform(4.5,6)*t+v));s=saw(f,n,R.random())+R.normal(0,.12,n);k=R.uniform(.94,1.07);y=0
    for fc,g,bw in((470,1.,120),(860,.8,150),(2550,.22,260),(3300,.12,350)):y=y+g*flt(s,'band',[fc*k-bw/1.4,fc*k+bw/1.4],1)
    i=int(R.uniform(0,.03)*SR);o[i:]+=(y*np.minimum(t/.03,1)*np.clip((d-t)/.07+1,0,1))[:n-i]
  return np.tanh(o/nv*2.6)*.75
def youyou(d=1.5):
  """youyous de fete"""
  n=int(d*SR);t=np.arange(n)/SR;o=np.zeros(n)
  for v in range(4):
    r=R.uniform(10.5,13);ph=R.random();g=(np.sin(TAU*(r*t+ph))>0).astype(float);g=flt(g,'low',60);f=R.uniform(860,1060)*(1+.09*g)*(1+.10*np.clip(t/.3,0,1)-.25*np.clip((t-d+.25)/.25,0,1));p=np.cumsum(f)/SR
    x=np.sin(TAU*p)+.5*np.sin(2*TAU*p)+.32*np.sin(3*TAU*p)+.12*np.sin(4*TAU*p);i=int(R.uniform(0,.18)*SR);y=x*(.35+.65*g)*np.minimum(t/.08,1)*np.clip((d-t)/.2,0,1);o[i:]+=y[:n-i]
  return flt(o/4+flt(R.normal(0,.05,n),'band',[1500,5000])*np.minimum(t/.1,1)*np.clip((d-t)/.2,0,1),'high',500)
def ride():
  n=int(.3*SR);t=np.arange(n)/SR;return flt(sum(np.sin(TAU*f*t+i) for i,f in enumerate((5230,6110,7340,8420,9770)))/5+R.normal(0,.3,n),'high',5000)*np.exp(-t/.09)
F_CH=[(38,(62,65,69)),(34,(62,65,70)),(29,(60,65,69)),(36,(60,64,67))]*2
F_ML=[[(0,2,74),(2,2,74),(4,2,77),(6,3,76),(9,1,74),(10,2,72),(12,4,74)],[(0,3,70),(3,3,72),(6,5,74),(12,2,70),(14,2,72)],[(0,2,72),(2,2,72),(4,2,77),(6,3,76),(9,1,74),(10,2,72),(12,4,69)],[(0,3,67),(3,3,69),(6,5,72),(12,2,74),(14,2,76)],
 [(0,3,77),(3,3,76),(6,5,74),(12,2,77),(14,2,79)],[(0,3,81),(3,3,79),(6,5,77),(12,2,74),(14,2,77)],[(0,3,79),(3,3,77),(6,5,76),(12,2,72),(14,2,76)],[(0,3,76),(3,3,74),(6,2,72),(8,2,76),(10,2,77),(12,2,79),(14,2,76)]]
D_CH=[(38,(62,66,69)),(39,(63,67,70)),(31,(62,67,70)),(36,(60,63,67))]*2
D_ML=[[(0,2,74),(2,1,75),(3,3,78),(6,2,75),(8,2,74),(10,2,75),(12,4,74)],[(0,3,79),(3,3,78),(6,4,75),(10,2,78),(12,4,75)],[(0,2,74),(2,2,70),(4,2,74),(6,4,79),(10,2,78),(12,4,74)],[(0,3,72),(3,3,75),(6,4,72),(10,2,74),(12,2,75),(14,2,72)],
 [(0,3,81),(3,3,79),(6,4,78),(10,2,75),(12,4,74)],[(0,3,82),(3,3,81),(6,4,79),(10,2,78),(12,4,75)],[(0,2,79),(2,2,78),(4,2,79),(6,4,82),(10,2,81),(12,4,79)],[(0,2,78),(2,2,75),(4,2,78),(6,2,79),(8,2,78),(10,2,75),(12,2,74),(14,2,75)]]
def hymne(nom,bpm,plan,CHD,MEL,doux=0):
  s=Song(bpm,8*len(plan));st=s.st;K,C,H,O,SN,TB,RD=kick(),clap(),hat(),hat(1),snr(),tarbig(),ride();DB={k:darb(k) for k in'DTkS'};vo=st*1.0
  for b in range(s.bars):
    sec=plan[b//8];c=b%8;root,tri=CHD[c];dr=sec in'AZ';bd=sec=='B';last=c==7;t0=s.at(b,0)
    for q in range(16):
      t=s.at(b,q);hm=R.normal(0,.0015);cut=last and q>=12 and not doux
      if q%4==0 and not cut and not(bd and c<6):s.put('drum',t,K,1.);s.kicks.append(t)
      if q in(4,12) and not cut and not(bd and c<4):s.put('drum',t,C,.62,0,.2);dr and s.put('drum',t,SN,.36,0,.12)
      if q%4==2 and not bd:s.put('drum',t,O,.30 if dr else .2,.15)
      if dr and q%2==0 and not doux:s.put('drum',t,RD,.10 if q%4 else .15,-.3)
      if not bd or c>=4:s.put('drum',t+hm,H,.17 if q%2 else .10,-.25)
      p=(FEZ2 if c%2 else FEZ)[q]
      if p!='.':s.put('drum',t+hm,DB[p],{'D':.55,'T':.44,'k':.24}[p]*(1.3 if bd or sec=='V' else .9),.3 if p!='D' else 0,.18)
      if bd and c>=4:
        r=4 if c<6 else 2 if c<7 else 1
        if q%r==0:s.put('drum',t,SN,.12+.42*((c-4)*16+q)/64,0,.12)
      # basse : pompe a contretemps, plus une octave qui danse
      if not(bd and c<6) and q%4 and not cut:s.put('bass',t,bass(root+(12 if q%4==3 and dr else 0),st*.92),.62)
      a=(tri+(tri[0]+12,))[[0,2,1,3,2,1,3,2,0,2,3,1,2,3,1,2][q]]+12
      if sec!='A' or c%2:x=pluck(a,.3,.3+.6*(c/8 if bd else .5));s.put('mus',t,x,.30,-.5 if q%2 else .5,.25)
    # accords
    if dr:
      for q,d in((0,3),(3,3),(6,4),(10,2),(12,4)):
        if last and q>=12:continue
        l,r=nappe([x for x in tri]+[tri[0]+12],d*st*.92,5200 if doux else 7000);s.put('mus',s.at(b,q),l,.95,-.85,.2);s.put('mus',s.at(b,q),r,.95,.85,.2)
      s.put('lead',t0,brass([x-12 for x in tri]+[root+12],2.6*st),.30,0,.25)
    else:
      l,r=pad([x for x in tri]+[tri[0]+12],16*st,900+c*500 if bd else 1700);s.put('mus',t0,l,.62,-.8,.3);s.put('mus',t0,r,.62,.8,.3)
    # refrain : zokra + synthe a l'unisson ; oud dans les couplets
    pr=None
    if sec!='V' or c>=4:
      for q,d,n in MEL[c]:
        t=s.at(b,q)
        if dr:
          l,r=nappe([n,n+12] if sec=='Z' else [n],d*st*.95,8000,5);s.put('lead',t,l,.62,-.4,.25);s.put('lead',t,r,.62,.4,.25);s.put('lead',t,mezoued(n,d*st*.96,pr),.42,.05,.28)
        elif bd:s.put('lead',t,oud(n-12,min(1.3,d*st+.5)),.75,-.15,.4);c>=4 and s.put('lead',t,mezoued(n,d*st*.96,pr),.14+.07*(c-4),.2,.4)
        else:s.put('lead',t,mezoued(n-12,d*st*.96,pr),.46,-.1,.3);s.put('lead',t,oud(n-12,.6),.4,.2,.3)
        pr=n
    # foule
    if sec in'ZV' and not doux or bd:
      for q,d in((0,2.6),(3,2.6),(6,6.5)) if c%2==0 else((0,8),(10,4)):s.put('lead',s.at(b,q),oh(tri[2 if c%2==0 else 1]-(12 if tri[2]>68 else 0),d*st),.62 if sec!='V' else .42,(-1)**c*.15,.4)
    if (dr or c>=6) and not doux:s.put('lead',s.at(b,14 if not last else 12),hey(),1.05,0,.3)
    if last and not doux:
      for i,q in enumerate((8,10,11,12,13,14,15)):s.put('drum',s.at(b,q),TB,.5+.06*i,(-1)**i*.4,.2)
  for i,sc in enumerate(plan):
    t=s.at(i*8,0);nx=sc in'AZ'
    s.put('mus',t,impact(),.85 if nx else .45,0,.4);x=riser((8 if nx else 3)*s.b);s.put('mus',(t-len(x)/SR)%(s.n/SR),x,.40 if nx else .2,0,.25)
    if nx and not doux:s.put('lead',t,youyou(1.7),.34,-.5,.45);s.put('lead',s.at(i*8+4,0),youyou(1.5),.26,.5,.45)
  mix(s,nom,.45 if doux else .6,dict(drum=.80,bass=.36,mus=.78,lead=1.02,rev=.5));print(nom,'boucle',s.n/SR)
hymne('zik_course',138,'AVBZ',F_CH,F_ML)
hymne('zik_duel',150,'ABZ',D_CH,D_ML)
hymne('zik_menu',116,'VA',F_CH,F_ML,1)
