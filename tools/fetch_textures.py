"""V244 — télécharge des textures photo CC0 (Poly Haven) et les prépare en « cartes de détail » 512 px.
Lancé dans GitHub Actions (le seul endroit avec accès Internet). Sortie : img/tex/<nom>.jpg + img/tex/LICENCE.txt"""
import json, io, os, urllib.request
from PIL import Image, ImageStat
API = 'https://api.polyhaven.com'
UA = {'User-Agent': 'super-seddik-joud-build'}
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
assets = json.loads(get(API + '/assets?t=textures'))
WANT = {
  'asphalt': (['asphalt_02', 'asphalt_track', 'asphalt_01', 'asphalt_04', 'road_asphalt'], ['asphalt']),
  'grass':   (['aerial_grass_rock', 'forrest_ground_01', 'grass_path_2', 'leafy_grass', 'grass_medium_01'], ['grass']),
  'sand':    (['aerial_beach_01', 'coast_sand_01', 'sand_01', 'aerial_sand', 'coast_sand_rocks_02'], ['sand']),
  'rock':    (['rock_face', 'rocky_terrain_02', 'rock_wall_08', 'aerial_rocks_02', 'rocks_ground_01'], ['rock']),
  'dirt':    (['dry_ground_01', 'brown_mud_leaves_01', 'dirt', 'dry_ground_rocks', 'aerial_mud_1'], ['ground', 'dirt', 'mud']),
}
os.makedirs('img/tex', exist_ok=True); lic = []
for name, (cands, subs) in WANT.items():
    pick = next((c for c in cands if c in assets), None) or next((k for k in sorted(assets) if any(s in k for s in subs)), None)
    if not pick: print('introuvable', name); continue
    files = json.loads(get(f'{API}/files/{pick}'))
    url = files['Diffuse']['1k']['jpg']['url']
    im = Image.open(io.BytesIO(get(url))).convert('RGB').resize((512, 512), Image.LANCZOS)
    mean = ImageStat.Stat(im).mean   # carte de détail : moyenne ramenée à 128, le jeu garde la teinte du circuit
    px = im.load()
    for y in range(512):
        for x in range(512):
            r, g, b = px[x, y]; px[x, y] = tuple(max(0, min(255, int(v * 128 / max(m, 1)))) for v, m in zip((r, g, b), mean))
    im.save(f'img/tex/{name}.jpg', quality=86)
    if 'nor_gl' in files and '1k' in files['nor_gl']:
        Image.open(io.BytesIO(get(files['nor_gl']['1k']['jpg']['url']))).convert('RGB').resize((512, 512), Image.LANCZOS).save(f'img/tex/{name}_n.jpg', quality=88)
    lic.append(f'{name}: {assets[pick]["name"]} ({pick}) — polyhaven.com, licence CC0')
    print(name, '->', pick)
open('img/tex/LICENCE.txt', 'w').write('Textures CC0 de Poly Haven (https://polyhaven.com/license)\n' + '\n'.join(lic) + '\n')
