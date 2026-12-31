# Construit Seddik-Run.apk à partir du site. La clé de signature reste hors du dépôt.
import os,re,json,shutil,subprocess,glob,sys
S='/home/claude/ejri-site/';E='/home/claude/ejri/';K='/home/claude/cle/seddik-run.jks';W='/home/claude/apk/';os.chdir(W)
J='/usr/lib/android-sdk/platforms/android-23/android.jar';env={**os.environ};env.pop('_JAVA_OPTIONS',None);env.pop('JAVA_TOOL_OPTIONS',None)
run=lambda *a:subprocess.run(a,check=True,env=env)
PLAY='play' in sys.argv;v=int(open('/home/claude/run-android/version.txt' if PLAY else 'version').read());vn=f'1.{v}'
shutil.rmtree('out',ignore_errors=True);w='out/assets/www/';os.makedirs(w+'assets');os.makedirs(w+'fonts')
AC=json.load(open(E+'astc/ac.json'))
for f in os.listdir(S+'assets'):
  if PLAY or f not in AC:shutil.copy(S+'assets/'+f,w+'assets/')
for f in AC:shutil.copy(E+'astc/'+f+'.astc',w+'assets/')
shutil.copytree(S+'lib',w+'lib')
css=''
for n,ws,f in(('Lalezar',[400],'lalezar'),('Baloo Bhaijaan 2',[500,700,800],'baloo-bhaijaan-2')):
  src=open(E+f'node_modules/@fontsource/{f}/index.css').read()
  R={m[0]:m[1] for m in re.findall(r'/\* '+f+r'-([a-z-]+)-400-normal \*/.*?unicode-range:\s*([^;]+);',src,re.S)}
  assert R,f
  for q in ws:
    for r,u in R.items():
      o=f'{f}-{r}-{q}-normal.woff2';shutil.copy(E+f'node_modules/@fontsource/{f}/files/{o}',w+'fonts/');css+=f"@font-face{{font-family:'{n}';font-weight:{q};font-display:swap;src:url(fonts/{o}) format('woff2');unicode-range:{u}}}\n"
open(w+'fonts.css','w').write(css)
h=open(S+'index.html').read()
def one(p,r):
  global h;h,n=re.subn(p,lambda m:r,h);assert n>=1,p
one(r'<link href="https://fonts\.googleapis[^>]*>','<link href="fonts.css" rel="stylesheet">');one(r'<link rel="preconnect"[^>]*>','');one(r'<link rel="manifest"[^>]*>','');one(r'<link rel="icon"[^>]*><link rel="apple-touch-icon"[^>]*>','')
ADS=''
if PLAY:
  j=json.load(open('/home/claude/run-android/ads.json'));ADS='window.ADS='+json.dumps({'r':'ca-app-pub-3940256099942544/5224354917','i':'ca-app-pub-3940256099942544/1033173712'} if j['test'] else {'r':j['rewarded'],'i':j['interstitial']},separators=(',',':'))+';'
h=h.replace('<script type="importmap">',f'<script>window.APP={v};window.PLAY={int(PLAY)};{ADS}window.AC='+json.dumps(AC,separators=(',',':'))+'</script>\n<script type="importmap">',1)
one(r'maximum-scale=1,user-scalable=no','maximum-scale=1,user-scalable=no,viewport-fit=cover');open(w+'index.html','w').write(h)
os.makedirs('out/res');shutil.copytree('res/values','out/res/values')
for d,n in(('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)):
  os.makedirs(f'out/res/mipmap-{d}');run('convert',E+'ic.png','-resize',f'{n}x{n}',f'out/res/mipmap-{d}/ic.png')
  run('convert',E+'ic.png','-resize',f'{n*3//2}x{n*3//2}','-background','none','-gravity','center','-extent',f'{n*9//4}x{n*9//4}',f'out/res/mipmap-{d}/icf.png')
shutil.copytree('res/mipmap-anydpi-v26','out/res/mipmap-anydpi-v26')
if PLAY:
  D='/home/claude/run-android/app/src/main/assets/';shutil.rmtree(D,ignore_errors=True);shutil.copytree('out/assets',D);print('www prêt pour la version Play Store',v);sys.exit()
m=open('AndroidManifest.xml').read().replace('@VC@',str(v)).replace('@VN@',vn);open('out/AndroidManifest.xml','w').write(m.replace('targetSdkVersion="34"','targetSdkVersion="36"'))
os.makedirs('out/gen');os.makedirs('out/cls');os.makedirs('out/st')
run('javac','-nowarn','--release','8','-cp',J,'-d','out/st','stub/android/webkit/RenderProcessGoneDetail.java','stub/android/window/OnBackInvokedCallback.java')
open('out/gen/Cfg.java','w').write('package tn.seddik.run; class Cfg { static final boolean PLAY = '+str(PLAY).lower()+'; }')
run('javac','-nowarn','--release','8','-Xlint:-options,-deprecation','-cp',J+':out/st','-d','out/cls','src/tn/seddik/run/Main.java','out/gen/Cfg.java')
run('dalvik-exchange','--dex','--min-sdk-version=24','--output=out/classes.dex','out/cls')
if PLAY:sys.exit()
run('aapt','package','-f','-M','out/AndroidManifest.xml','-S','out/res','-A','out/assets','-I',J,'-0','arsc','-F','out/a.apk')
subprocess.run(['aapt','add','a.apk','classes.dex'],check=True,cwd='out',stdout=subprocess.DEVNULL)
run('zipalign','-f','-p','4','out/a.apk','out/b.apk')
pw=open('/home/claude/cle/mot-de-passe.txt').read().strip()
run('apksigner','sign','--ks',K,'--ks-pass','pass:'+pw,'--min-sdk-version','24','--out','out/Seddik-Run.apk','out/b.apk')
print('Seddik-Run.apk',vn,os.path.getsize('out/Seddik-Run.apk')/1e6,'Mo')
