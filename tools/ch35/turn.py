from gen import *
import math
def relaxed(arm_up=False):
    sp={};stand(sp,lf=(13,FOOT_Y,6),rf=(-13,FOOT_Y,-2),drop=1)
    shR=lambda P:P.childpos(IDX['Spine2'],IDX['RightArm']);shL=lambda P:P.childpos(IDX['Spine2'],IDX['LeftArm'])
    if arm_up:
        ik(sp,'RightArm','RightForeArm','RightHand',lambda P:shR(P)+np.array([-14,46,4]),(-1,0,-.4),LEN['RA'],LEN['RF'])
        ik(sp,'LeftArm','LeftForeArm','LeftHand',lambda P:shL(P)+np.array([14,46,4]),(1,0,-.4),LEN['LA'],LEN['LF'])
    else:
        ik(sp,'RightArm','RightForeArm','RightHand',lambda P:shR(P)+np.array([-10,-52,6]),(0,0,-1),LEN['RA'],LEN['RF'])
        ik(sp,'LeftArm','LeftForeArm','LeftHand',lambda P:shL(P)+np.array([10,-52,6]),(0,0,-1),LEN['LA'],LEN['LF'])
    lean(sp,-4 if arm_up else 0);return sp
P=build(relaxed());N=24;Wc=200;Hc=300
sheet=Image.new('RGBA',(N*Wc,Hc),(0,0,0,0))
for k in range(N):
    yaw=-k/N*2*math.pi
    ang=yaw;L=(math.sin(-ang)*.5+.3,.8,math.cos(ang)*.9+.2)
    im,_=render(P,'front',300,1.05,ss=2,yaw=yaw,light=(.5,.8,.9));im=post(im)
    sheet.alpha_composite(im.crop((50,0,250,300)),(k*Wc,0))
sheet.save('ch35_turn.webp','WEBP',quality=86,method=6)
P2=build(relaxed(True));im,_=render(P2,'front',520,1.08,ss=2,yaw=-.35,light=(.5,.8,.9));im=post(im);bb=im.getbbox();im=im.crop(bb);im.thumbnail((360,420));im.save('ch35_win.webp','WEBP',quality=88)
im,_=render(P,'front',520,1.05,ss=2,yaw=-.35,light=(.5,.8,.9));im=post(im);bb=im.getbbox();im=im.crop(bb);im.thumbnail((360,420));im.save('ch35_end.webp','WEBP',quality=88)
prev=Image.new('RGBA',(8*Wc,Hc),(70,66,60,255))
for i,k in enumerate(range(0,24,3)):prev.alpha_composite(sheet.crop((k*Wc,0,(k+1)*Wc,Hc)),(i*Wc,0))
prev.save('turn_prev.png')
w=Image.open('ch35_win.webp');print(w.size)
