# feuilles « en véhicule » : python3 ride.py Diver Circus
import sys,json,os
exec(open('packt.py').read().split("for c in 'Seddik")[0])
for c in sys.argv[1:]:
    S=Image.new('RGBA',(1200,400),(0,0,0,0));i=0
    for kd in('moto','quad','car'):
        for n in['R_%s_%02d'%(kd,f) for f in range(3)]+['S_%s_00'%kd]:S.paste(outl(Image.open('/tmp/rd/%s_%s.png'%(c,n))),((i%6)*200,(i//6)*200));i+=1
    S.save('assets/mixamo/%s_r.webp'%c.lower(),quality=82)
