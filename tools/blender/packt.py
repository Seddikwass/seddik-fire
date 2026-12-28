import json,os,sys
from PIL import Image,ImageFilter,ImageEnhance,ImageChops
A='assets/mixamo/';C=200
def grade(a):
    r,g,b,al=a.split();im=Image.merge('RGB',(r,g,b));im=ImageEnhance.Color(im).enhance(1.16);im=im.point([int(255*min(1,max(0,(v/255)**1.2*1.06))) for v in range(256)]*3);im=im.filter(ImageFilter.UnsharpMask(1.6,70,2));im=ImageEnhance.Contrast(im).enhance(1.08)
    # volume : les bords fuient la lumiere (au lieu d'un contour noir)
    m=al.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(3)).point(lambda v:int(150+v*.412));im=ImageChops.multiply(im,Image.merge('RGB',(m,m,m)));im.putalpha(al);return im
def outl(a):
    a=grade(a)
    al=a.getchannel('A');o=Image.new('RGBA',a.size,(14,11,8,0));o.putalpha(al.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.7)).point(lambda v:int(v*.3)));o.alpha_composite(a);return o
for c in 'Seddik Swat Ch35 Erika Survivor Heraklios Ch22 Ch24 Ch26 Ch32 Ch42 Punic Neon Snow Corsair Astro Diver Circus Magma Celeste Raptor Djinn Chef Rodeur Cheminot Nomade Marin Beylik Gladia Matmat Forest Jebba Kachab Kerkni Douz Houli'.split():
    L=c.lower()
    if not os.path.exists('/tmp/tp/%s.ok'%c):continue
    if os.path.exists(A+L+'_a.json') and os.path.getmtime(A+L+'_a.json')>os.path.getmtime('/tmp/tp/%s.ok'%c) and '"U_hit"' in open(A+L+'_a.json').read():continue
    J=json.load(open('/tmp/top_%s.json'%c));[J.update(json.load(open('/tmp/%s_%s.json'%(p_,c)))) for p_,n_ in(('sid','L_side'),('hit','U_hit')) if n_ not in J];N=sum(a['n'] for a in J.values());K=10;per=190;S=[Image.new('RGBA',(K*C,min(per,N-s*per+K-1)//K*C),(0,0,0,0)) for s in range((N+per-1)//per)];i=0;M={}
    for n,a in J.items():
        a['i']=i;a['half']=round(a['half'],1);a['dur']=round(a['dur'],3);M[n]={k:v for k,v in a.items() if v is not None}
        for f in range(a['n']):s,q=divmod(i,per);S[s].paste(outl(Image.open('/tmp/tp/%s_%s_%02d.png'%(c,n,f))),((q%K)*C,(q//K)*C));i+=1
    for s,im in enumerate(S):im.save(A+'%s_a%d.webp'%(L,s+1),quality=80,method=5)
    json.dump(dict(cell=C,k=K,per=per,sheets=len(S),anims=M),open(A+L+'_a.json','w'),separators=(',',':'));print(c,N,[os.path.getsize(A+'%s_a%d.webp'%(L,s+1)) for s in range(len(S))],os.path.getsize(A+L+'_a.json'))
