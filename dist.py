import json,os,shutil,base64,hashlib,subprocess
U=[a[7:] for a in json.load(open('used.json'))]
D='dist/';shutil.rmtree('dist',ignore_errors=True);os.makedirs(D+'assets/fonts')
grp={}
for f in U:
    if f.startswith(('fonts/','zik_','ciel_','p_','fresque','CREDITS')) or f[0] in 'bs' and f[1:2] in '0123456789_': shutil.copy('assets/'+f,D+'assets/'+f);continue
    b=f.split('.')[0].split('_')
    k=b[1] if b[0]=='y' else b[0] if b[0] in('seddik','mazen','nour','n3','n2','n9','n6','n7','salah','zohra','n1','n8','zohra1','zohra2','zohra3','n11','n12','n7a','n7b','n7c','n1d') else 'ville'
    k={'n6':'nour','n7':'mazen','n7a':'mazen','n7b':'mazen','n7c':'mazen','n1d':'gens','n3':'rayhane','n1':'gens','n8':'gens','zohra':'gens','zohra1':'gens','zohra2':'gens','zohra3':'gens','n11':'gens','n12':'gens'}.get(k,k)
    grp.setdefault(k,[]).append(f)
PK={}
for k,L in grp.items():
    o={}
    for f in L:
        PK[f]=k;d=open('assets/'+f,'rb').read();e=f.rsplit('.')[-1]
        o[f]=json.loads(d) if e=='json' else 'data:image/'+{'jpg':'jpeg'}.get(e,e)+';base64,'+base64.b64encode(d).decode()
    open(D+f'assets/pack_{k}.json','w').write(json.dumps(o,separators=(',',':')))
h=open('index.html').read().replace('<script type="importmap">','<script>window.PK='+json.dumps(PK,separators=(',',':'))+'</script>\n<script type="importmap">',1)
open(D+'index.html','w').write(h)
n=0
for r,_,F in os.walk(D):
    for f in F:n+=1
print(n);subprocess.run(['du','-sh','dist']);print(sorted(os.listdir(D+'assets')))
