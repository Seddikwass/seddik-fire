import os,re,hashlib,json,shutil,subprocess
A='/home/claude/ejri/';S='/home/claude/ejri-site/'
for d in('assets','src'):
  for f in os.listdir(A+d):shutil.copy(A+d+'/'+f,S+d+'/'+f)
shutil.copy(A+'build.sh',S);shutil.copy(A+'site.py',S)
for n in(512,192,180):subprocess.run(['convert',A+'ic.png','-resize',f'{n}x{n}',S+f'icon-{n}.png'],check=True)
for f in os.listdir(S+'assets'):
  if not os.path.exists(A+'assets/'+f):os.remove(S+'assets/'+f)
H={f:hashlib.md5(open(S+'assets/'+f,'rb').read()).hexdigest()[:8] for f in sorted(os.listdir(S+'assets'))}
a=open(S+'src/a.html').read()
a=a.replace('https://cdn.jsdelivr.net/npm/three@0.170.0/build/','./lib/').replace('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/','./lib/jsm/')
a=a.replace('<link rel="preconnect"','<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><meta name="theme-color" content="#0b1a33"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="description" content="SEDDIK RUN : la course 100 % tunisienne en 3D, 200 étapes de Sidi Bou Saïd à Tozeur."><meta property="og:title" content="SEDDIK RUN"><meta property="og:image" content="https://ejri.onrender.com/icon-512.png">\n<link rel="preconnect"',1)
a=a.replace('<script type="importmap">','<script>window.AH='+json.dumps(H,separators=(',',':'))+'</script>\n<script type="importmap">',1)
open(S+'src/a.html','w').write(a);subprocess.run(['sh','build.sh'],cwd=S,check=True)
json.dump({'name':'SEDDIK RUN','short_name':'Seddik Run','description':'La course 100 % tunisienne','start_url':'./','scope':'./','display':'fullscreen','orientation':'portrait','background_color':'#0b1a33','theme_color':'#0b1a33','lang':'fr','categories':['games'],'icons':[{'src':'icon-192.png','sizes':'192x192','type':'image/png'},{'src':'icon-512.png','sizes':'512x512','type':'image/png'},{'src':'icon-512.png','sizes':'512x512','type':'image/png','purpose':'maskable'}]},open(S+'manifest.webmanifest','w'),ensure_ascii=False,indent=1)
open(S+'sw.js','w').write('''/* SEDDIK RUN : fichiers gardés sur le téléphone, relance rapide et jeu hors ligne */
const C='seddik-run-1',KEEP=new Set('''+json.dumps([f'assets/{f}?{h}' for f,h in H.items()],separators=(',',':'))+''');
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C);for(const r of await c.keys()){const m=r.url.match(/assets\\/.*$/);if(m&&!KEEP.has(m[0]))await c.delete(r)}await self.clients.claim()})()));
const put=async(q,r)=>{if(r.ok||r.type==='opaque')(await caches.open(C)).put(q,r.clone()).catch(()=>0);return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||/\\.apk$|version\\.json$/.test(u.pathname))return;
 const own=u.origin===location.origin,fixed=(own&&(/\\/assets\\/[^?]+\\?/.test(u.href)||/\\/lib\\//.test(u.pathname)))||u.hostname==='fonts.gstatic.com';
 if(fixed)e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>put(q,r))));
 else if(own||u.hostname==='fonts.googleapis.com')e.respondWith(fetch(q).then(r=>put(q,r)).catch(()=>caches.match(q).then(r=>r||Response.error())))});
''')

# Page de téléchargement, application Android et numéro de version
A2='/home/claude/apk/'
if os.path.exists(A2+'out/Seddik-Run.apk'):
  V=int(open(A2+'version').read());shutil.copy(A2+'out/Seddik-Run.apk',S+'Seddik-Run.apk');json.dump({'v':V},open(S+'version.json','w'))
  mo=round(os.path.getsize(S+'Seddik-Run.apk')/1e6);open(S+'telecharger.html','w').write(open(A2+'telecharger.html').read().replace('@MO@',str(mo)).replace('@V@',f'1.{V}'))
  shutil.copy(A2+'confidentialite.html',S+'confidentialite.html');shutil.copy(A2+'app-ads.txt',S+'app-ads.txt')
  os.makedirs(S+'android/src',exist_ok=True)
  for a,b in(('AndroidManifest.xml','AndroidManifest.xml'),('src/tn/seddik/run/Main.java','src/Main.java'),('build.py','build.py')):shutil.copy(A2+a,S+'android/'+b)
# Render publie le dossier public : tout ce qui n'est pas index.html, assets ou lib doit y être déjà rangé
P=S+'public/';os.makedirs(P,exist_ok=True)
for f in('sw.js','manifest.webmanifest','icon-512.png','icon-192.png','icon-180.png','telecharger.html','confidentialite.html','app-ads.txt','version.json','Seddik-Run.apk'):
  if os.path.exists(S+f):shutil.move(S+f,P+f)
