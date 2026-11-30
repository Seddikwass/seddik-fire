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
  'plaster': (['white_plaster_02', 'painted_plaster_wall', 'plastered_wall_04', 'plastered_wall_02', 'beige_wall_001'], ['plaster', 'stucco']),
  'leaves':  (['forest_leaves_02', 'forest_leaves_03', 'forest_leaves_04', 'leaves_forest_ground'], ['leaves', 'foliage']),
}
os.makedirs('img/tex', exist_ok=True); lic = []
for name, (cands, subs) in WANT.items():
    pick = next((c for c in cands if c in assets), None) or next((k for k in sorted(assets) if any(s in k for s in subs)), None)
    if not pick: print('introuvable', name); continue
    files = json.loads(get(f'{API}/files/{pick}'))
    url = files['Diffuse']['1k']['jpg']['url']
    im = Image.open(io.BytesIO(get(url))).convert('RGB').resize((512, 512), Image.LANCZOS)
    m = ImageStat.Stat(im).mean; lum = 0.3 * m[0] + 0.59 * m[1] + 0.11 * m[2]   # carte de détail : luminosité moyenne ramenée à 128, teinte conservée
    k = 128 / max(lum, 1); px = im.load()
    for y in range(512):
        for x in range(512):
            r, g, b = px[x, y]; px[x, y] = (min(255, int(r * k)), min(255, int(g * k)), min(255, int(b * k)))
    im.save(f'img/tex/{name}.jpg', quality=86)
    if 'nor_gl' in files and '1k' in files['nor_gl']:
        Image.open(io.BytesIO(get(files['nor_gl']['1k']['jpg']['url']))).convert('RGB').resize((512, 512), Image.LANCZOS).save(f'img/tex/{name}_n.jpg', quality=88)
    lic.append(f'{name}: {assets[pick]["name"]} ({pick}) — polyhaven.com, licence CC0')
    print(name, '->', pick)
# V245 — quatre cartes de détail en niveaux de gris réunies dans une seule image RGBA (économise des unités de texture)
from PIL import ImageOps
ch = [ImageOps.grayscale(Image.open(f'img/tex/{n}.jpg')) for n in ('sand', 'dirt', 'plaster', 'leaves')]
Image.merge('RGBA', ch).save('img/tex/mix.png', optimize=True)
open('img/tex/LICENCE.txt', 'w').write('Textures CC0 de Poly Haven (https://polyhaven.com/license)\n' + '\n'.join(lic) + '\n')
