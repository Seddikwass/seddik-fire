import os,sys
from PIL import Image
A='assets/mixamo/'
for c in 'Seddik Swat Ch35 Erika Survivor Heraklios Ch22 Ch24 Ch26 Ch32 Ch42 Punic Neon Snow Corsair Astro Diver Circus Magma Celeste Raptor Djinn Chef Rodeur Cheminot Nomade Marin Beylik Gladia Matmat Forest Jebba Kachab Kerkni Douz Houli'.split():
    L=c.lower();f=['/tmp/tn/%s_garde_%02d.png'%(c,i) for i in range(24)]
    if not all(map(os.path.exists,f)) or not os.path.exists('/tmp/tn/%s_win_00.png'%c):print('manque',c);continue
    if os.path.exists(A+L+'_turn3.webp') and os.path.getmtime(A+L+'_turn3.webp')>os.path.getmtime(f[23]):continue
    s=Image.new('RGBA',(2560,1440),(0,0,0,0))
    for i,p in enumerate(f):s.paste(Image.open(p),((i%8)*320,(i//8)*480))
    s.save(A+L+'_turn3.webp',quality=82,method=5)
    w=Image.open('/tmp/tn/%s_win_00.png'%c);w.crop(w.getbbox()).save(A+L+'_win3.webp',quality=88)
    e=Image.open(f[2]);b=e.getbbox();e.crop(b).save(A+L+'_end3.webp',quality=88);p=Image.open(f[1]);p=p.crop(p.getbbox());p.thumbnail((190,300));p.save(A+L+'_por3.webp',quality=86)
    print(c,os.path.getsize(A+L+'_turn3.webp'))
