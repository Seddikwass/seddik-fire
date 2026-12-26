import json,os,sys
from PIL import Image
sys.argv=['x'];_s=open('packt.py').read();exec(_s[:_s.index("for c in 'Seddik")])
A='assets/mixamo/';C=168;K=12;per=132
def one(c):
    L=c.lower();J=json.load(open('/tmp/ges_%s.json'%c));N=sum(a['n'] for a in J.values());ns=(N+per-1)//per;S=[Image.new('RGBA',(K*C,(min(per,N-s*per)+K-1)//K*C),(0,0,0,0)) for s in range(ns)];i=0;M={}
    for n,a in J.items():
        a['i']=i;a['half']=round(a['half'],1);M[n]={k:v for k,v in a.items() if v is not None}
        for f in range(a['n']):s,q=divmod(i,per);S[s].paste(outl(Image.open('/tmp/ge/%s_%s_%02d.png'%(c,n,f))).resize((C,C),Image.LANCZOS),((q%K)*C,(q//K)*C));i+=1
    for s,im in enumerate(S):im.save(A+'%s_g%d.webp'%(L,s+1),quality=80,method=5)
    json.dump(dict(cell=C,k=K,per=per,sheets=ns,anims=M),open(A+L+'_g.json','w'),separators=(',',':'));print(c,N,[os.path.getsize(A+'%s_g%d.webp'%(L,s+1)) for s in range(ns)],os.path.getsize(A+L+'_g.json'),flush=True)
for c in open('/tmp/liste').read().split():
    if os.path.exists('/tmp/ge/%s.ok'%c) and not os.path.exists(A+c.lower()+'_g.json'):one(c)
