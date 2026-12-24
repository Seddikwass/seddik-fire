from PIL import Image,ImageEnhance,ImageFilter
import os
o=Image.open('/tmp/w304/assets/trees/trees4.webp').convert('RGBA');S=o.copy()
for r,k in enumerate(('olive','orange','pine','oak','bush')):
    for v in range(6):
        n={('orange',4):'boug',('orange',5):'jaca'}.get((k,v),k);a=Image.open(f'/tmp/pr/tr_{n}_{v}.png').convert('RGBA')
        g,c={'olive':(1.75,1.35),'orange':(1.45,1.12),'pine':(1.8,1.2),'oak':(1.35,1.05),'bush':(1.4,1.08),'boug':(1.2,1.1),'jaca':(1.3,1.15)}[n]
        R,G,B,A=a.split();im=Image.merge('RGB',(R,G,B)).point([int(255*min(1,(q/255)**(1/g)*1.04)) for q in range(256)]*3);im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(c)).enhance(1.16);im.putalpha(A)
        S.paste((0,0,0,0),(v*288,r*288,v*288+288,r*288+288));S.paste(im,(v*288,r*288))
S.save('/tmp/w304/assets/trees/trees5.webp',quality=86,method=6);S.save('/home/claude/bl/assets/trees5.webp',quality=86,method=6);print(S.size,os.path.getsize('/home/claude/bl/assets/trees5.webp'))
b=Image.new('RGBA',S.size,(150,130,90,255));b.alpha_composite(S);b.convert('RGB').resize((864,1008)).save('/home/claude/shots/tr5.jpg')
