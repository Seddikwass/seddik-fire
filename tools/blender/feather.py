# v4.02 — fond les bords du terrain dans le sol de la carte
from PIL import Image,ImageFilter,ImageChops
import shutil,os
for n,k in(('crat',46),('gouf',34)):
    p='/tmp/pr/%s.png'%n;o='/tmp/pr_raw_%s.png'%n
    shutil.copy(p,o);a=Image.open(o).convert('RGBA');al=a.getchannel('A');W,H=al.size;b=Image.new('L',(W+2*k,H+2*k),0);b.paste(al,(k,k));q=b.resize((b.size[0]//4,b.size[1]//4)).filter(ImageFilter.MinFilter(2*(k//8)+1)).filter(ImageFilter.GaussianBlur(k/9)).resize(b.size,Image.BICUBIC).crop((k,k,k+W,k+H));a.putalpha(ImageChops.multiply(al,q));a.save(p)
