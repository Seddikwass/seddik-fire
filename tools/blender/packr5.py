import os,sys
sys.argv=['x'];_s=open('packt.py').read();exec(_s[:_s.index("for c in 'Seddik")])
for c in 'Jebba Kachab Kerkni Douz Houli Punic Gladia Beylik Corsair Marin Nomade Matmat Forest Neon Snow Astro Diver Circus Magma Celeste Raptor Djinn Chef Rodeur Cheminot'.split():
    if os.path.exists('assets/mixamo/%s_r.webp'%c.lower()) or not os.path.exists('/tmp/rd/%s_S_car_00.png'%c):continue
    S=Image.new('RGBA',(6*200,400),(0,0,0,0));i=0
    for kd in('moto','quad','car'):
        for n in['R_%s_%02d'%(kd,f) for f in range(3)]+['S_%s_00'%kd]:S.paste(outl(Image.open('/tmp/rd/%s_%s.png'%(c,n))),((i%6)*200,(i//6)*200));i+=1
    S.save('assets/mixamo/%s_r.webp'%c.lower(),quality=82);print(c,'r')
