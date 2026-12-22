from PIL import Image
for n,w,h,q in [('trees',1728,2016,86),('veh',2936,436,90),('props',3072,1168,88)]:
    im=Image.frombytes('RGBA',(w,h),open(n+'.raw','rb').read());im.save(n+'.webp',quality=q,method=6)
a=Image.open('trees.webp');p=Image.open('props.webp');v=Image.open('veh.webp')
c=Image.new('RGBA',(1728,2016),(170,150,112,255));c.paste(a,(0,0),a);c.convert('RGB').resize((1296,1512)).save('a.jpg',quality=88)
c=Image.new('RGBA',(1536,1700),(150,140,115,255));q=p.resize((1536,584),Image.LANCZOS);c.paste(q,(0,0),q)
c.paste(v.crop((0,0,1540,436)),(0,600),v.crop((0,0,1540,436)));c.paste(v.crop((1530,0,2936,436)),(0,1050),v.crop((1530,0,2936,436)));c.convert('RGB').save('b.jpg',quality=88)
