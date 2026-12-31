#!/usr/bin/env python3
"""Icône et écran de démarrage de l'appli Android (remplace ceux de Capacitor par ceux du jeu)."""
import glob, os
from PIL import Image, ImageDraw
R = 'android/app/src/main/res'
BG = (28, 23, 18)
any_ = Image.open('icons/icon-512-v2.png').convert('RGB')
mask = Image.open('icons/maskable-512-v2.png').convert('RGB')
def rond(im, n):
    k = im.resize((n * 4, n * 4), Image.LANCZOS)
    m = Image.new('L', k.size, 0); ImageDraw.Draw(m).ellipse((0, 0, n * 4 - 1, n * 4 - 1), fill=255)
    k.putalpha(m); return k.resize((n, n), Image.LANCZOS)
for d, u in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    p = f'{R}/mipmap-{d}'; os.makedirs(p, exist_ok=True)
    any_.resize((int(48 * u),) * 2, Image.LANCZOS).save(f'{p}/ic_launcher.png')
    rond(mask, int(48 * u)).save(f'{p}/ic_launcher_round.png')
    mask.resize((int(108 * u),) * 2, Image.LANCZOS).save(f'{p}/ic_launcher_foreground.png')
os.makedirs(f'{R}/mipmap-anydpi-v26', exist_ok=True)
x = ('<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
     '    <background android:drawable="@color/ic_launcher_background"/>\n    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n</adaptive-icon>\n')
for n in ('ic_launcher', 'ic_launcher_round'):
    open(f'{R}/mipmap-anydpi-v26/{n}.xml', 'w').write(x)
open(f'{R}/values/ic_launcher_background.xml', 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#1C1712</color>\n</resources>\n')
k = 0
for f in glob.glob(f'{R}/drawable*/splash.png'):
    w, h = Image.open(f).size; n = int(min(w, h) * .42)
    s = Image.new('RGB', (w, h), BG); i = rond(mask, n); s.paste(i, ((w - n) // 2, (h - n) // 2), i); s.save(f); k += 1
print('Icônes du jeu en place ·', k, 'écrans de démarrage')
