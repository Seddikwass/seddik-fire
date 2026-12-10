# Applique les mises à jour Seddik Fire (2.66 à 2.90) au moment du build Render.
# Commande de build Render : python3 tools/v266/apply.py
import io, os, re, hashlib
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: io.open(p, encoding='utf-8').read()
def wr(p, s):
    with io.open(p, 'w', encoding='utf-8', newline='') as f: f.write(s)
SUMS = {'sf266.js': '09b4219846e255f3de7142bb18366c72a6daf103a4f8448958eaafd17279993c', 'sf266.css': 'dca311cfd2c2c3396387d1f02a75be320c7265ef21469755b32db3efc30db5ac', 'sf267.js': 'aedd71e0e9b078fce0e866283e36d3784671fd484849703cc8b1d58b7c8cf213', 'sf267.css': '5bc241e45810d64d1e5aa2cec84419888cd9155281f4f749d22cfe5fbd78303f', 'sf268.js': '6354d26533c833b7f2a527f483b8c7c37f0a0d9ffa245225a2599b233e894194', 'sf268.css': '2e5a3022bfe781669388783581949c8ff77a3e9c3bf68acd44d7999696293f6f', 'sf269.js': '74ae57266eb26dd5e4e1cc5ea7af6686ee3aa989fc0b0863115a3e54cf31fd72', 'sf269.css': 'da044b554c19227a26ad6bb47430d2345485a5ea431ae96a38c1726f49ea1db4', 'sf270.js': '272eefd3b83d5fcb477fae2f8b3ed015912c0fe0f10bcb50599259b3cf50f3db', 'sf270.css': '48f76c040194d1fd8d0132e6d5e434bae358f7b6be7753ef538af6f2a46cc9bd', 'sf271.js': 'f1aabb5edf417352e48ab798a1901566bd2a66ba016af15461a2de2df7cddc11', 'sf271.css': '4ab088c79246f2405043087ac6542cdd94d67b82c8ab23a2bb1683700fa3b627', 'sf272.js': '08f54c456d934ffa463b2bc5995b2d3aec8cd389733f34a44b307a1f2300f5c1', 'sf272.css': '6cd9ead410d5a7af43f68259fd3c7a16ce6e3df7f06529c79aa69010363c4cbc', 'sf273.js': '1ec4e57c9cef61e45cdea000f1b95770e3a46d7f506af50374756d76812b8398', 'sf273.css': '23184533103a8d336024bebcf9decb0062b87e22d8b3abb03648a97774ec87fe', 'sf274.js': '75d79e04bf6b6845134f475e870587d4db8cb77fc8fc4331a93dc7ff8b7c1d48', 'sf274.css': 'd57d74ac43a4e21b4b8293bd502d6f662f0d1fe366a023933dfbfc33664fbc0d', 'sf275.js': '7986ce4ae9c677575d761b1a49453d8c3bf7ae06bc64c9e74a31f83f8bdfda1e', 'sf275.css': '68e5d22d7a06ecb68b121f6e6e68b61c05e13d96d398593bd64c88e3b0e8e873', 'sf276.js': 'a897be755064bef1a7a25aed44913a0b52aace9d8aab96ba3e1a3b20a1199e80', 'sf276.css': '9ded8ff85da6f6142fe0213d334403d15a516a108e988f9e55f7fca88c6eb8a1', 'sf277.js': '87b1abe093bcfe622fd2f30721f94395d38151f679293c9e73bfa0782dff64c4', 'sf277.css': '4afa06af4188d9b304c74b1a31894606d9a8ce7be0bb52f6422fafad999b271c', 'sf278.js': '1de7f1924562aefa2fe143535751cba7421aeda8e53178adb8c515e0abe611fb', 'sf278.css': '6cd0010db10608a1e2ebdbb816276a01aa18cfd43dcafca06a163bd42789cf0e', 'sf279.js': '30c099122729e507f3790834d97ed112a601a3761dcb5be9081d1ae08ab7b546', 'sf279.css': '6e5f78473266bc5b426144163c2e2a4323032da7623de4e8b304099efcffc2f9', 'sf280.js': '489d9aebfb7574055c92a67a31d5623238f52de3ba061a9fa857202821a964b9', 'sf280.css': '9abb0a8c6220fec47b1426e0d072c6b14f9d1101508270a9222787dd055061ad', 'sf281.js': '8061f327b334345a6b7c6d6a1091c99dc2e6484b563c853d1464027112df1f97', 'sf281.css': 'b911d0498611afcd18a3d324ca2adacba63c4d9721e2aedcd2c54cbfee6d01ea', 'sf282.js': 'f32cbc944e9fa7ada814f1196272e82883349429740565cc8fdd3444578351f4', 'sf282.css': '7604f5cb421ddca3afe74889b20ec20b322b640751b7165c8b257191f71e9de8', 'sf283.js': '396b5f986642c907105fa0e407e9d785688cb7c77e14a02bfc87d4b4eb0180ba', 'sf283.css': '18bd70d2a2d86975fc7cf7f051e7935c495e4feace061cbfd6925114d05515ca', 'sf284.js': '0c7fd260995e80533dafcd13c279eeed6444a0ad65752ac98229f6dcfb78f88c', 'sf284.css': 'fd36962c20adc1421a6379c4bd2771db37611833fe45cd1e642561155ac6c502', 'sf285.js': '0a8c1c60a8844fe6557c730b5d30e70d97778e65253545df806c6c604775e349', 'sf285.css': 'ea781ebc12534d109c353578bce7c062af556738f6ec3c20355a9d3a8ee91269', 'sf286.js': '501ba41bd8a0533ab63efe4d0416ec944853acb0675221655e22c00cb573914a', 'sf286.css': '41deba24aa5bac873a261f99edb666d3a8f7403106e52430bbd1c57b36efd482', 'sf287.js': '8d5ddd77dffd33f133b64ce655774b8d7c3f34533239b52eaf39b32d34010e41', 'sf287.css': 'f9636887b004ac230f5e3111df0a2a3128161567987e1d5326247340782d77f5', 'sf288.js': '9b4d96f7e9bcb019ee1455127e7292646e926355a92f2f6f3196830696e2671b', 'sf288.css': '645f168f82edd58468e9ece2307633b01687e0970e8b5e405bff89fb2ea59164', 'sf289.js': 'e56f3b61a3dcff9f51685a5693b41d859dbae7e8da161ba848d9c0f5d3798910', 'sf289.css': '251854817045d125a056b627fdd05f3303388fb6873fb32d984721ab4c824f91', 'sf290.js': 'f8b08f018952922295b34916b639da22933f90581cef0d04f8f32826d8c7d12e', 'sf290.css': '5ad6cec35c7a7d10fcfa810ca99ef3f31d58c64a21de1b17e4c5181ab5eec71c'}
for n, hx in SUMS.items():
    assert hashlib.sha256(open(os.path.join(D, n), 'rb').read()).hexdigest() == hx, 'fichier abîmé : ' + n
PATCHES = [('v2.66 — Parcours illustré', 'sf266'), ('v2.67 — Défi du jour', 'sf267'), ('v2.68 — Coffres de victoire', 'sf268'), ('v2.69 — Némésis', 'sf269'), ('v2.70 — Carte de résultat', 'sf270'), ('v2.71 — Missions de boss', 'sf271'), ('v2.72 — Célébration du niveau', 'sf272'), ('v2.73 — Chapitres illustrés', 'sf273'), ('v2.74 — Collection', 'sf274'), ('v2.75 — Événements de la semaine', 'sf275'), ('v2.76 — Classement de la semaine', 'sf276'), ('v2.77 — QG moderne', 'sf277'), ('v2.78 — Ambiance du lobby', 'sf278'), ('v2.79 — Médailles de partie', 'sf279'), ('v2.80 — Atmosphère cinématique', 'sf280'), ('v2.81 — Lumières dynamiques', 'sf281'), ('v2.82 — Herbe vivante', 'sf282'), ('v2.83 — Traces de pneus', 'sf283'), ('v2.84 — Impacts au sol', 'sf284'), ('v2.85 — Nuit habitée', 'sf285'), ('v2.86 — Drapeaux et linge', 'sf286'), ('v2.87 — Arbres et palmiers', 'sf287'), ('v2.88 — Orage sur l', 'sf288'), ('v2.89 — Chats et chiens', 'sf289'), ('v2.90 — Finitions graphiques', 'sf290')]
VER = '2.90'
s = rd('index.html')
k = 'setLang(detectLang(),false);\n'
for mark, base in PATCHES:
    if mark in s: continue
    assert s.count(k) == 1, 'ancre JS introuvable'
    s = s.replace(k, rd(os.path.join(D, base + '.js')) + k)
    i = s.rindex('</style>\n</body>')
    s = s[:i] + rd(os.path.join(D, base + '.css')) + s[i:]
# 2.67 : la fin de partie affiche déjà « Plus que N places », on retire le doublon de la 2.66
s = re.sub(r"\n  if\(!win&&rank>1&&!team\)\{h\+='<p class=\"emot\">'[^\n]*", '', s)
s = re.sub(r'SEDDIK FIRE · 2\.\d+', 'SEDDIK FIRE · ' + VER, s)
wr('index.html', s)
wr('sw.js', re.sub(r"const VERSION = 'seddik-fire-v\d+'", "const VERSION = 'seddik-fire-v291'", rd('sw.js')))
wr('package.json', re.sub(r'"version": "[^"]+"', '"version": "' + VER + '.0"', rd('package.json'), count=1))
r = rd('README.md')
if 'Nouveautés ' + VER not in r:
    head = '# Seddik Fire\n'
    assert r.startswith(head)
    add = rd(os.path.join(D, 'readme.md'))
    for old in ('2.89', '2.88', '2.87', '2.86', '2.85', '2.84', '2.83', '2.82', '2.81', '2.80', '2.79', '2.78', '2.77', '2.76', '2.75', '2.74', '2.73', '2.72', '2.71', '2.70', '2.69', '2.68', '2.67', '2.66'):
        if 'Nouveautés ' + old in r: add = add.split('\n## Nouveautés ' + old)[0] + '\n'; break
    wr('README.md', add + r[len(head):])
print('Seddik Fire ' + VER + ' appliquée')
