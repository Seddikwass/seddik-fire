import numpy as np
from PIL import Image
import os
a=np.fromfile('sol.raw',np.uint8).reshape(5,640,640,4)[:,64:576,64:576,:3].astype(np.float32).mean(3)
K=[24,44,34,26,20];out=[]
for k in range(5):
    t=a[k];lo=np.asarray(Image.fromarray(np.tile(t,(3,3)).astype(np.uint8)).resize((96,96),Image.BOX).resize((1536,1536),Image.BICUBIC),np.float32)[512:1024,512:1024]
    t=t-lo*.7;t=(t-t.mean())/t.std()*K[k]+128;out.append(np.clip(t,8,247).astype(np.uint8))
im=Image.fromarray(np.concatenate(out,1)).convert('RGB');im.save('sol.webp',quality=82,method=6);print(im.size,os.path.getsize('sol.webp'))
c=Image.new('RGB',(1800,760))
for k in range(5): c.paste(Image.fromarray(np.tile(out[k],(1,1))),(k*360,0)); c.paste(Image.fromarray(np.tile(out[k],(2,2))).resize((358,358)),(k*360,400))
c.save('sol.png')
