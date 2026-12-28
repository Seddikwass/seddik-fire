import os,glob
from PIL import Image,ImageFilter
A='assets/mixamo/';n=0
for f in sorted(glob.glob('/tmp/hd/*.png')):
    L=os.path.basename(f)[:-4].lower();o=A+L+'_hd.webp'
    if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(f):continue
    a=Image.open(f).convert('RGBA');r,g,b,al=a.split();c=Image.merge('RGB',(r,g,b)).filter(ImageFilter.UnsharpMask(1.2,55,2));a=Image.merge('RGBA',(*c.split(),al));a.save(o,quality=86,method=5)
    q=a.crop(a.getbbox())
    for s,h in(('_por3',460),('_end3',820)):e=q.copy();e.thumbnail((600,h),Image.LANCZOS);e.save(A+L+s+'.webp',quality=86,method=5)
    n+=1
print(n,sum(os.path.getsize(p) for p in glob.glob(A+'*_hd.webp'))//1024,'Ko hd',sum(os.path.getsize(p) for p in glob.glob(A+'*_por3.webp'))//1024,'Ko por')
