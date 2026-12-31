import os,json,shutil,hashlib
S='/home/claude/b13-site/'
os.makedirs(S,exist_ok=True)
for f in os.listdir(S):
    if f!='.git':
        p=S+f;shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
shutil.copytree('dist',S,dirs_exist_ok=True);shutil.copytree('lib',S+'lib');shutil.copytree('src',S+'src');[shutil.copy('confidentialite.html',S+d) for d in('','assets/')]
for f in('build.sh','dist.py','site.py','used.json','test.mjs','tools/hero.py','icon-180.png','icon-192.png','icon-512.png'):shutil.copy(f,S)
H={}
for r,_,F in os.walk(S+'assets'):
    for f in F:
        p=os.path.join(r,f);H[os.path.relpath(p,S+'assets')]=hashlib.md5(open(p,'rb').read()).hexdigest()[:8]
h=open(S+'index.html').read()
h=h.replace('https://cdn.jsdelivr.net/npm/three@0.170.0/build/','./lib/').replace('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/','./lib/jsm/')
d='Seddik B13 : le parkour 100 % tunisien en 3D, 200 stages sur les toits, de Sidi Bou Saïd à Douz.'
assert '<!--HEAD-->' in h
h=h.replace('<!--HEAD-->',f'<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><meta name="theme-color" content="#150e0d"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="description" content="{d}"><meta property="og:title" content="Seddik B13"><meta property="og:description" content="{d}"><meta property="og:image" content="https://seddik-b13.onrender.com/icon-512.png">')
h=h.replace('<script>window.PK=','<script>window.AH='+json.dumps(H,separators=(',',':'))+';window.PK=',1)
open(S+'index.html','w').write(h)
json.dump({'name':'Seddik B13','short_name':'Seddik B13','description':d,'start_url':'./','scope':'./','display':'fullscreen','background_color':'#150e0d','theme_color':'#150e0d','lang':'fr','categories':['games'],'icons':[{'src':'icon-192.png','sizes':'192x192','type':'image/png'},{'src':'icon-512.png','sizes':'512x512','type':'image/png'}]},open(S+'manifest.webmanifest','w'),ensure_ascii=False,indent=1)
open(S+'sw.js','w').write('''/* Seddik B13 : fichiers gardés sur le téléphone, relance rapide et jeu hors ligne */
const C='seddik-b13-1',KEEP=new Set('''+json.dumps([f'assets/{f}?{v}' for f,v in H.items()],separators=(',',':'))+''');
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C);for(const r of await c.keys()){const m=r.url.match(/assets\\/.*$/);if(m&&m[0].includes('?')&&!KEEP.has(m[0]))await c.delete(r)}await self.clients.claim()})()));
const put=async(q,r)=>{if(r.status===200)(await caches.open(C)).put(q,r.clone()).catch(()=>0);return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(/\\/assets\\/[^?]+\\?/.test(u.href)||/\\/(lib|assets\\/fonts)\\//.test(u.pathname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>put(q,r))));
 else e.respondWith(fetch(q.mode==='navigate'?new Request(q.url,{cache:'no-cache',credentials:'same-origin'}):q).then(r=>put(q,r)).catch(()=>caches.match(q,{ignoreSearch:q.mode==='navigate'}).then(r=>r||Response.error())))});
''')
open(S+'README.md','w').write('# Seddik B13\n\nJeu de parkour 3D (three.js), 100 stages. Site statique : ouvrir `index.html` via un serveur web.\n\nLe code est dans `src/`. Crédits des modèles et textures : `assets/CREDITS.txt`.\n')
