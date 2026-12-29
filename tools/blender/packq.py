# v4.12 — props4 (rochers, caisses, voitures garees, conteneurs) et life4 (bateaux, etals, parasols, transats)
import re,json,os
from PIL import Image,ImageEnhance,ImageFilter
def T(p,br=1.16,co=1.12,ct=1.08):
    a=Image.open(p).convert('RGBA');r,g,b,al=a.split();im=Image.merge('RGB',(r,g,b));im=ImageEnhance.Contrast(ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(co)).enhance(br)).enhance(ct);im.putalpha(al);return im
def fit(a,w,h,box=None):
    a=a.crop(a.getchannel('A').point(lambda v:255*(v>4)).getbbox()) if box is None else a
    k=min(w/a.width,h/a.height);return a.convert('RGBa').resize((max(1,round(a.width*k)),max(1,round(a.height*k))),Image.LANCZOS).convert('RGBA')
def put(S,a,x,y,w,h):S.paste((0,0,0,0),(x,y,x+w,y+h));S.paste(a,(x+(w-a.width)//2,y+(h-a.height)//2))
R=Image.open('/tmp/w304/assets/props/props4.webp').convert('RGBA') if not os.path.exists('/tmp/props4_o.webp') else Image.open('/tmp/props4_o.webp').convert('RGBA')
if not os.path.exists('/tmp/props4_o.webp'):os.system('cp /tmp/w304/assets/props/props4.webp /tmp/props4_o.webp;cp /tmp/w304/assets/props/life4.webp /tmp/life4_o.webp')
for k in range(3):
    for v in range(4):put(R,fit(T('/tmp/pr/q_rk%d_%d.png'%(k,v),1.24),244,244),(k*4+v)*256,0,256,256)
for m in(0,1):
    for i in range(3):put(R,fit(T('/tmp/pr/q_cr%d_%d.png'%(m,i),1.30 if m==0 else 1.22),222,222),(m*3+i)*256,256,256,256)
for i in range(5):put(R,fit(T('/tmp/pr/q_ct%d.png'%i,1.18),500,198),i*512,960,512,208)
V=json.load(open('/tmp/veh6b.json'));VS=Image.open('assets/props/veh6.webp').convert('RGBA')
for i in range(11):
    x,y,w,h,_,_=V['car%d'%i];a=VS.crop((x,y,x+w,y+h)).rotate(90,expand=True);put(R,fit(a,188,440,1),i*192,512,192,448)
R.save('assets/props/props4.webp',quality=88,method=6);print('props4',R.size,os.path.getsize('assets/props/props4.webp'))
M4=json.loads(re.search(r'const M4=(\{.*?\})',open('/tmp/v266/sf379.js').read()).group(1));L=Image.open('/tmp/life4_o.webp').convert('RGBA')
def cell(n,a,mx=1.0):x,y,w,h=M4[n][:4];put(L,fit(a,w*mx,h*mx),x,y,w,h)
for i in range(8):cell('b%d'%i,T('/tmp/pr/q_bo%d.png'%i,1.22 if i<6 else 1.12))
for i in range(6):cell('u%d'%i,T('/tmp/pr/q_pr%d.png'%i,1.22,1.06))
for i in range(3):cell('d%d'%i,T('/tmp/pr/q_tr%d.png'%i,1.2,1.06))
for i,e in enumerate((0,1,4,5,8,3,2,5)):cell('s%d'%i,T('/tmp/pr/et%d.png'%e,1.5,1.14))
L.save('assets/props/life4.webp',quality=88,method=6);print('life4',L.size,os.path.getsize('assets/props/life4.webp'))
b=Image.new('RGB',(1840,1400),(150,138,112));q=R.resize((1536,584));b.paste(q,(0,0),q);q=L.resize((1200,803));b.paste(q,(0,590),q);b.save('/tmp/o.jpg',quality=90)
