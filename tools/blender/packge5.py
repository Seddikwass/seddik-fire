import json,os,sys
from PIL import Image
sys.argv=['x'];_s=open('packt.py').read();exec(_s[:_s.index("for c in 'Seddik")])
A='assets/mixamo/';C=168;K=12;per=132
def app(c,src,J,base):
    L=c.lower();o=base or dict(cell=C,k=K,per=per,sheets=0,anims={});s0=o['sheets'];i=s0*per;N=sum(a['n'] for a in J.values());ns=(N+per-1)//per
    S=[Image.new('RGBA',(K*C,(min(per,N-s*per)+K-1)//K*C),(0,0,0,0)) for s in range(ns)]
    for n,a in J.items():
        a['i']=i;a['half']=round(a['half'],1);o['anims'][n]={k:v for k,v in a.items() if v is not None}
        for f in range(a['n']):s,q=divmod(i-s0*per,per);S[s].paste(outl(Image.open('%s/%s_%s_%02d.png'%(src,c,n,f))).resize((C,C),Image.LANCZOS),((q%K)*C,(q//K)*C));i+=1
    for s,im in enumerate(S):im.save(A+'%s_g%d.webp'%(L,s0+s+1),quality=80,method=5)
    o['sheets']=s0+ns;json.dump(o,open(A+L+'_g.json','w'),separators=(',',':'));print(c,N,o['sheets'],[os.path.getsize(A+'%s_g%d.webp'%(L,s0+s+1)) for s in range(ns)],flush=True)
for c in open('/tmp/liste').read().split():
    p=A+c.lower()+'_g.json'
    if not os.path.exists(p):continue
    o=json.load(open(p))
    if 'U_pist' not in o['anims'] and os.path.exists('/tmp/ge2/%s.ok'%c):app(c,'/tmp/ge2',json.load(open('/tmp/ge2/%s.json'%c)),o)
for c in 'Jebba Kachab Kerkni Douz Houli Punic Gladia Beylik Corsair Marin Nomade Matmat Forest Neon Snow Astro Diver Circus Magma Celeste Raptor Djinn Chef Rodeur Cheminot'.split():
    if os.path.exists('/tmp/ge/%s.ok'%c) and not os.path.exists(A+c.lower()+'_g.json'):app(c,'/tmp/ge',json.load(open('/tmp/ge/%s.json'%c)),None)
