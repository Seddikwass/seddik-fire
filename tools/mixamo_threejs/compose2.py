import json,math,os
from PIL import Image, ImageFilter, ImageEnhance
m=json.load(open('meta.json'));S=160
SHEETS=[('swat.webp',['idle','run','fire','reload','toss','dance','death']),('swat2.webp',['runB','runL','runR','walk','sprint','runFL','runFR','runBL','runBR','walkB']),('swat3.webp',['deathBk','deathR','deathHF','deathHB','swim']),('swat4.webp',['kick','land','prone','kneel','dying']),('swat5.webp',['mBay','mOver','mSlash','mKnife'])]
GUN={'mBay','prone','land','idle','run','fire','runB','runL','runR','walk','sprint','runFL','runFR','runBL','runBR','walkB'}
FLIP={'mSlash'}
def med(l):l=sorted(l);return l[len(l)//2]
ga=lambda h:math.atan2(h[3]-h[1],h[2]-h[0])
corr={k:med([ga(h) for h in m[k]['hands']]) for k in GUN};corr['reload']=corr['idle'];corr['sprint']=0.0;corr['kick']=math.pi
out={'cell':S,'order':[],'anims':{}}
for si,(fn,order) in enumerate(SHEETS):
    maxn=max(m[k]['n'] for k in order);sheet=Image.new('RGBA',(maxn*S,len(order)*S),(0,0,0,0))
    for r,k in enumerate(order):
        a=corr.get(k,0.0);n=m[k]['n'];half=m[k]['span']*48;hands=[]
        for i in range(n):
            im=Image.open(f'frames/{k}_{i:02d}.png').convert('RGBA')
            if a: im=im.rotate(math.degrees(a),resample=Image.BICUBIC,center=(S/2,S/2))
            if k in FLIP: im=im.transpose(Image.FLIP_TOP_BOTTOM)
            rgb=im.convert('RGB');al=im.getchannel('A')
            rgb=ImageEnhance.Brightness(rgb).enhance(1.18);rgb=ImageEnhance.Contrast(rgb).enhance(1.12)
            im=Image.merge('RGBA',(*rgb.split(),al))
            ol=al.point(lambda v:255 if v>40 else 0).filter(ImageFilter.MaxFilter(3))
            base=Image.new('RGBA',(S,S),(20,16,12,0));base.putalpha(ol.point(lambda v:int(v*.85)))
            base.alpha_composite(im);sheet.alpha_composite(base,(i*S,r*S))
            h=m[k]['hands'][i];c,s=math.cos(-a),math.sin(-a);rot=lambda x,y:[round(x*c-y*s,1),round(x*s+y*c,1)]
            hh=rot(h[0],h[1])+rot(h[2],h[3])
            if k in FLIP: hh=[hh[2],-hh[3],hh[0],-hh[1]]
            hands.append(hh)
        out['order'].append(k);out['anims'][k]={'sheet':si,'row':r,'n':n,'loop':m[k]['loop'],'dur':m[k]['dur'],'half':round(half,1),'hands':hands}
    sheet.save(fn,'WEBP',quality=88,method=6);print(fn,sheet.size,os.path.getsize(fn))
json.dump(out,open('swat.json','w'),separators=(',',':'))
print({k:round(math.degrees(v)) for k,v in corr.items()})
