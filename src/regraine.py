# recalcule les graines des stages et de la campagne après tout changement de parcours
import json,re,subprocess
R=lambda *a:subprocess.run(['node',*a],capture_output=True,text=True).stdout
p='src/6course.js';s=open(p).read();s=re.sub(r"const SALT=globalThis.SALT_\|\|\[[^\]]*\];","const SALT=globalThis.SALT_||[];",s);open(p,'w').write(s)
o=R('test_courbe.mjs','cherche');print([l for l in o.split('\n') if 'aucune' in l])
S=json.load(open('/tmp/salt.json'));s=s.replace("const SALT=globalThis.SALT_||[];","const SALT=globalThis.SALT_||["+','.join(map(str,S))+"];");open(p,'w').write(s)
c=R('test_camp.mjs','cherche').strip().split('\n')[-1];print(c)
p='src/0campagne.js';s=open(p).read();s=re.sub(r'const cSl=\{[^}]*\}','const cSl='+c,s,count=1);open(p,'w').write(s)
