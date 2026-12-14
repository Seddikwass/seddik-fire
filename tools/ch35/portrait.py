from gen import *
sp={};stand(sp,lf=(13,FOOT_Y,6),rf=(-13,FOOT_Y,-2),drop=1)
shR=lambda P:P.childpos(IDX['Spine2'],IDX['RightArm']);shL=lambda P:P.childpos(IDX['Spine2'],IDX['LeftArm'])
ik(sp,'RightArm','RightForeArm','RightHand',lambda P:shR(P)+np.array([-10,-52,6]),(0,0,-1),LEN['RA'],LEN['RF'])
ik(sp,'LeftArm','LeftForeArm','LeftHand',lambda P:shL(P)+np.array([10,-52,6]),(0,0,-1),LEN['LA'],LEN['LF'])
lean(sp,0)
P=build(sp)
for yaw,nm in [(-.45,'portrait'),(0,'portrait_front')]:
    im,_=render(P,'front',520,1.05,ss=2,yaw=yaw,light=(.5,.8,.9));im=post(im);im.save(nm+'.png')
bg=Image.new('RGBA',(1040,520),(60,58,55,255));a=Image.open('portrait.png');b=Image.open('portrait_front.png');bg.alpha_composite(a,(0,0));bg.alpha_composite(b,(520,0));bg.save('portraits.png')
