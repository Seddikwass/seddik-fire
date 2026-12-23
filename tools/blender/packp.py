import json,os,math
from PIL import Image,ImageEnhance
P={'jura':['do0','do1','foug','trice','dipl','nid','ambre','portj','rex0','rex1','rex2','rex3','rex4','rex5'],'djinn':['dj0','dj1','lampe','djin','crist2','tresor','lant'],'volcan':['volc','drag','ba0','ba1','obs','braz2','pont'],'ciel':['cs0','cs1','mongo','porte','peg','nuage','fleur'],'base':['md0','md1','md2','md3','mq0','ks0','fo0','hg0','hg1','ml0','ml1','fm0','ht0','ch0','ch1','co0','co1','tu0','crate3'],'atlantide':['at0','at1','cor0','cor1','cor2','perle','trident','meduse','coffre','col','colb','epave'],'luna':['chap','carr','roue','stand0','stand1','ballon','mont'],'x':['x_dino','x_ranger','x_sabre','x_lampe','x_fbike','x_lava','x_tapis','x_ange','x_scoot','x_sub','x_bump0','x_bump1','x_kart','x_snow','x_hbike','x_mbike','x_hcar','x_htaxi','x_hpol','x_rover'],'corsaires':['galion','epave','canon','coffre','tour','baril','tr0','tr1'],'mars':['ha0','ha1','fusee','solaire','parab','crist'],'carthage':['arena','temple','col','colb','eleph','braz','ship'],'neotunis':['nr0','nr1','nr2','hv0','hv1','drone','core'],'neige':['cr0','cr1','fir','sman','iglo','sled']}
px=dict(**{k:60 for k in('do0','do1','portj','rex0','rex1','rex2','rex3','rex4','rex5','ch0','ch1','co0','co1','tu0','dj0','dj1')},foug=56,trice=58,dipl=46,nid=70,ambre=70,lampe=64,djin=70,crist2=70,tresor=70,lant=76,crate3=96,x_dino=130,x_ranger=130,x_sabre=130,x_lampe=130,volc=34,drag=46,ba0=60,ba1=60,obs=70,braz2=70,pont=70,cs0=60,cs1=60,mongo=54,porte=60,peg=70,nuage=60,fleur=70,x_fbike=130,x_lava=130,x_tapis=130,x_ange=130,**{k:60 for k in('md0','md1','md2','md3','mq0','ks0','fo0','hg0','hg1','ml0','ml1','fm0','ht0','at0','at1','stand0','stand1','carr','meduse')},cor0=70,cor1=70,cor2=70,perle=80,trident=72,chap=52,roue=54,ballon=70,mont=50,**{k:130 for k in('x_scoot','x_sub','x_bump0','x_bump1','x_kart')},**{k:130 for k in('x_snow','x_hbike','x_mbike','x_hcar','x_htaxi','x_hpol','x_rover')},galion=30,epave=42,canon=80,coffre=90,tour=56,baril=80,tr0=60,tr1=60,ha0=60,ha1=60,fusee=46,solaire=60,parab=70,crist=70,col=70,colb=70,temple=62,arena=52,eleph=80,braz=70,ship=34,nr0=60,nr1=60,nr2=60,hv0=76,hv1=76,drone=60,core=70,cr0=60,cr1=60,sman=80,iglo=64,sled=90,fir=62)
an=dict(foug=(.2,.5),trice=(.45,1.2),dipl=(.3,1.8),nid=(.45,.4),ambre=(.6,1.3),portj=(.95,2.6),lampe=(.6,1.5),djin=(.95,3.1),crist2=(.55,.9),tresor=(.5,.7),lant=(.7,1.4),crate3=(.3,.5),volc=(.32,2),drag=(.2,.6),obs=(.5,.9),braz2=(.5,.9),pont=(.5,.9),mongo=(.62,4.2),porte=(.95,3),peg=(.55,1.8),nuage=(.35,.4),fleur=(.5,.6),cor0=(.5,.7),cor1=(.5,.7),cor2=(.5,.7),perle=(.5,.5),trident=(.6,2),chap=(.35,2),carr=(.45,1.4),roue=(.95,6),ballon=(.6,1.5),mont=(.3,1.5),canon=(.45,.5),coffre=(.6,.5),tour=(.35,2),baril=(.55,.5),fusee=(.75,4),solaire=(.25,.3),parab=(.4,1.2),crist=(.5,.8),col=(.62,1.9),colb=(.62,.6),eleph=(.55,2),braz=(.5,.8),core=(.55,1),sman=(.6,1.1),iglo=(.35,0),sled=(.15,0))
M={}
for m,L in P.items():
    I=[]
    for n in L:
        a=Image.open('/tmp/pr/%s.png'%n).convert('RGBA');SC=.8 if m=='base' else 1;a=a.resize((int(a.size[0]*SC),int(a.size[1]*SC)),Image.LANCZOS) if SC!=1 else a;w,h=a.size;t,cz=an.get(n,(0,0));ox=w/2;oy=h/2+cz*math.sin(t)*px[n]*SC
        b=a.getchannel('A').point(lambda v:255*(v>4)).getbbox();a=a.crop(b)
        if m=='volcan' or n in('x_fbike','x_lava','ambre','portj'):
            import numpy as np
            q=np.asarray(a).astype(np.float32).copy();h=np.clip((q[...,0]-q[...,2]*1.35-20)/50,0,1)*(q[...,0]>120)*(n!='drag');q[...,2]*=1-.8*h;q[...,1]*=1-.12*h;q[...,0]=np.minimum(255,q[...,0]*(1+.12*h));a=Image.fromarray(q.astype(np.uint8),'RGBA')
        r,g,bb,al=a.split();im=Image.merge('RGB',(r,g,bb));im=ImageEnhance.Color(im).enhance(1.0 if n=='tresor' else 1.9 if m=='neotunis' else 1.5 if m in('luna','atlantide','ciel','djinn') else 1.45 if m=='x' else 1.2);im=ImageEnhance.Contrast(im).enhance(1.08);im.putalpha(al);I.append((n,im,ox-b[0],oy-b[1]))
    I.sort(key=lambda t:-t[1].size[1]);W=2040;x=y=rh=0;S=Image.new('RGBA',(W,4200),(0,0,0,0));M[m]={}
    for n,a,ox,oy in I:
        if x+a.size[0]>W:x=0;y+=rh+2;rh=0
        S.paste(a,(x,y));M[m][n]=[x,y,a.size[0],a.size[1],round(ox,1),round(oy,1),px[n]*SC];x+=a.size[0]+2;rh=max(rh,a.size[1])
    S=S.crop((0,0,W,y+rh));o='assets/props/veh_x.webp' if m=='x' else 'assets/props/pr_%s.webp'%m;S.save(o,quality=86,method=6);print(o,S.size,os.path.getsize(o))
open('/tmp/prm.json','w').write(json.dumps(M,separators=(',',':')))

d=json.load(open('/tmp/prm.json'));X=d.pop('x')
t=open('/tmp/sf387.tpl.js',encoding='utf-8').read().replace('__META__',json.dumps(d,separators=(',',':')));open('/tmp/v266/sf387.js','w',encoding='utf-8').write(t)
import re
t=open('/tmp/v266/sf388.js',encoding='utf-8').read();t=re.sub(r'const XM=.*;','const XM='+json.dumps(X,separators=(',',':'))+';',t,count=1);open('/tmp/v266/sf388.js','w',encoding='utf-8').write(t)
