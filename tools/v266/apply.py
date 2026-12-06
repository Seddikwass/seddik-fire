# Applique Seddik Fire v2.66 (parcours illustré, étoiles, motivation) puis s'efface.
import io, os
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: io.open(p, encoding='utf-8').read()
def wr(p, s):
    with io.open(p, 'w', encoding='utf-8', newline='') as f: f.write(s)
import hashlib
for n, hx in (('sf266.js', '09b4219846e255f3de7142bb18366c72a6daf103a4f8448958eaafd17279993c'), ('sf266.css', 'dca311cfd2c2c3396387d1f02a75be320c7265ef21469755b32db3efc30db5ac')):
    assert hashlib.sha256(open(os.path.join(D, n), 'rb').read()).hexdigest() == hx, 'fichier abîmé : ' + n
s = rd('index.html')
if 'v2.66 — Parcours illustré' not in s:
    k = 'setLang(detectLang(),false);\n'
    assert s.count(k) == 1, 'ancre JS introuvable'
    s = s.replace(k, rd(os.path.join(D, 'sf266.js')) + k)
    i = s.rindex('</style>\n</body>')
    s = s[:i] + rd(os.path.join(D, 'sf266.css')) + s[i:]
    s = s.replace('SEDDIK FIRE · 2.65', 'SEDDIK FIRE · 2.66')
    wr('index.html', s)
w = rd('sw.js').replace("'seddik-fire-v266'", "'seddik-fire-v267'"); wr('sw.js', w)
p = rd('package.json').replace('"version": "2.65.0"', '"version": "2.66.0"'); wr('package.json', p)
r = rd('README.md')
if 'Nouveautés 2.66' not in r:
    assert r.startswith('# Seddik Fire\n')
    wr('README.md', rd(os.path.join(D, 'readme.md')) + r[len('# Seddik Fire\n'):])
print('v2.66 appliquée')
