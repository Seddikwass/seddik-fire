# affiches et portraits de la saga : le moteur du jeu, caméra fixe, puis étalonnage
from t import run
import sys,cv2,numpy as np
only=sys.argv[1:]
def grade(k,out,sz,sat=1.05,ex=1.0,warm=(1,1,1)):
  a=cv2.imread(k).astype('f4')/255;a=cv2.resize(a,sz,interpolation=cv2.INTER_AREA);H,W=a.shape[:2];y,x=np.mgrid[0:H,0:W];r=((x/W-.5)**2+(y/H-.5)**2)*2
  a=np.clip(a*ex*np.array(warm),0,1)**.92;a*=1.05-.3*r[...,None];bl=cv2.GaussianBlur(a,(0,0),1.3);a=np.clip(a+(a-bl)*.6,0,1);a=a+(a*a*(3-2*a)-a)*.35;L=a.mean(2,keepdims=True);a=L+(a-L)*sat
  hi=cv2.GaussianBlur(np.clip(a-.8,0,1),(0,0),14);a=np.clip(a+hi*.28,0,1);cv2.imwrite(out,(a*255).astype('uint8'),[1,86])
JS="""()=>{B13.stop=1;B13.Q(2);window.adv=(s)=>{for(let i=0;i<s*60;i++){if(B13.G.st=='run'&&B13.bot)B13.bot.think();B13.frame(1/60)}};for(const k of ['jump','vault','slide','climb','wall','roll','roll2','garde','dodge','beam','tramp','swing','zip','fen','couloir','corde','pente','mob'])B13.S.tut[k]=1;B13.S.unl=200;B13.S.seen=new Proxy({},{get:()=>1});for(const i of['hud','ov','cur','note'])document.getElementById(i).style.visibility='hidden';
window.setS=(n,z0)=>new Promise(async r=>{B13.G.st='x';void B13.start(n);const w=setInterval(()=>{if(B13.G.st=='intro'){clearInterval(w);adv(2);B13.bot=new B13.Bot(B13.P());const P=B13.P();let i=0;const free=()=>P.st=='run'&&P.fl?.k=='roof'&&!P.fl.inn&&P.d>z0&&P.d>P.fl.z0+7&&P.fl.z1-P.d>9&&!B13.LV.C.obs.some(o=>o.z>P.d-6&&o.z<P.d+7);while(i++<4000&&!free())adv(1/60);B13.G.lu=null;r([P.d,P.x])}},100)});
window.place=(L,c)=>{const P=B13.P(),H=B13.hero(),y=P.y;for(const J of[...B13.shad,...B13.deal(),...Object.values(B13.ACT),...B13.CREW()])J.root.visible=false;if(B13.RR())1;B13.LV.coins&&(B13.LV.coins.visible=false);H.root.visible=false;(B13.LV.birds||[]).forEach(b=>{const o=b.g||b.m||b.mesh||b;if(o.visible!=null)o.visible=false;else if(o.traverse)o.traverse(q=>q.visible=false)});
 for(const[J,k,t,x,z,r,h=0]of L){J.root.visible=true;J.root.position.set(P.x+x,y+h,-P.d+z);J.root.rotation.set(0,r,0);for(let i=0;i<(k=='idle'?90:3);i++)k=='idle'?J.clipP('idle',t):k=='run'?J.run(t*6.28):k=='ko'?J.setFall(t):J.mv(k,t,.001);J.root.updateMatrixWorld(true);J.R.vie?.(1,.05)}
 const C=B13.cam;C.fov=c[6]||40;C.updateProjectionMatrix();C.up.set(0,1,0);C.position.set(P.x+c[0],y+c[1],-P.d+c[2]);C.lookAt(P.x+c[3],y+c[4],-P.d+c[5]);const R=B13.ren;window.E0??=R.toneMappingExposure;R.toneMappingExposure=(B13.E||R.toneMappingExposure)*(c[7]||1);B13.draw();B13.draw();B13.draw()}}"""
PI=3.14159
# nom : (stage, distance, [acteurs], caméra, étalonnage, avant)
A={
's0':(24,30,"[[H,'boxe',.2,0,0,PI],[D[0],'boxe',.5,-1.7,-.5,1.2],[D[1],'boxe',.1,1.75,-.7,-1.1],[D[2],'direct',.35,.35,-2.4,-.1],[D.cd,'idle',.3,-.9,-4.2,.1]]",[1.5,.75,3.1,-.1,1.15,-1.2,44,.9],dict(sat=1.1)),
's1':(27,30,"[[D.cd,'idle',.2,.15,0,.35],[D[0],'idle',.6,-1.2,-1.5,.3],[D[1],'idle',.1,1.4,-1.7,-.1]]",[-.75,1.5,2.1,.12,1.42,-.4,42,.95],dict(sat=1.0,warm=(1.1,1,.98))),
's2':(28,40,"[[A.mokhtar,'idle',.3,0,0,.2],[D.cd,'idle',.2,-1.05,-1.5,.25],[D[2],'idle',.7,1.25,-1.6,-.1]]",[.55,1.35,2.2,-.02,1.42,-.4,42,.85],dict(sat=.98)),
's3':(54,30,"[[H,'piedsaute',.42,0,0,PI,.12],[D[1],'ko',.3,.15,-1.75,0,.25],[D[0],'boxe',.3,-2.1,-2.6,.6]]",[-4.3,.9,.2,.1,1.25,-1.0,46,.9],dict(sat=1.08)),
's4':(5,30,"[[H,'run',.2,0,0,PI],[D[0],'run',.6,-1.3,2.6,PI],[D[1],'run',.1,.5,3.3,PI],[D[2],'run',.4,1.7,2.3,PI]]",[1.0,.55,-3.0,.05,1.15,.6,48,.72],dict(sat=1.1)),
's6':(28,40,"[[A.dali,'idle',.1,-1.35,0,.3],[A.molka,'idle',.4,-.45,.15,.1],[A.mazen,'idle',.7,.5,.15,-.1],[A.haroun,'idle',.25,1.4,0,-.3]]",[0,1.45,3.5,0,1.35,0,40,.8],dict(sat=.8,warm=(.95,.92,1.15))),
's7':(74,30,"[[A.haroun,'idle',.4,0,0,PI+.7]]",[.9,1.6,2.6,-.4,1.3,-1.2,42,.55],dict(sat=.85,warm=(1.12,1,.9))),
's8':(54,30,"[[H,'run',.2,0,0,0]]",[-.7,.5,3.2,.1,1.2,-.6,48,.8],dict(sat=1.15)),
's9':(4,30,"[[H,'idle',.2,0,.5,0],[A.zohra,'idle',.5,-1.0,-.1,.2],[A.haroun,'idle',.1,1.0,-.1,-.2],[A.skander,'idle',.7,-1.9,-.8,.3],[A.dali,'idle',.3,1.9,-.8,-.3],[A.molka,'idle',.9,.45,-1.1,0],[A.mazen,'idle',.6,-.6,-1.2,0]]",[0,1.25,3.9,0,1.25,0,42,.66],dict(sat=1.1)),
's5':(104,30,"[[H,'run',.35,-.5,0,PI],[D[0],'idle',.3,1.3,-5,-.3],[D[1],'idle',.6,.4,-6,.1]]",[1.5,1.1,2.8,-.1,1.0,-1.6,46,.62],dict(sat=1.05)),
}
FACE={'dhib':(27,'dhib'),'mokhtar':(4,'mokhtar'),'zohra':(54,'zohra')}
def f(g):
  g.on('pageerror',lambda e:print('PE',str(e)[:300]));g.on('console',lambda m:print(m.text[:200]) if m.type=='error' else 0)
  g.evaluate(JS);g.wait_for_timeout(1500)
  g.evaluate("(async()=>{for(const k of['dhib','mokhtar','zohra','dali','molka','mazen','haroun','skander'])await B13.actorOf(k);window.okA=1})()");g.wait_for_function("window.okA",timeout=90000)
  for k,(n,d,ac,cm,gr) in A.items():
    if only and k not in only:continue
    print(k,g.evaluate(f"setS({n},{d})"))
    g.evaluate("([c,k])=>{const H=B13.hero(),D=B13.deal(),A=B13.ACT,PI=Math.PI,L="+ac+";if(k=='s8'){for(const q of[-1,1])B13.boum(B13.P().d+9,8,1);for(let i=0;i<34;i++)B13.frame(1/60);B13.G.st='x'}place(L,c)}",[cm,k])
    g.screenshot(path=f'/tmp/{k}.png');grade(f'/tmp/{k}.png',f'assets/{k}.jpg',(960,640),**gr)
  for k,(n,w) in FACE.items():
    if only and k not in only:continue
    g.evaluate(f"setS({n},30)");g.evaluate("(k)=>{const w=k[0];place([[B13.ACT[w],'idle',.2,0,0,.25]],[-.12,1.66,1.25,0,w=='zohra'?1.52:1.6,0,30,k[1]])}",[w,.62 if w=="mokhtar" else .85]);g.screenshot(path=f'/tmp/p_{k}.png')
    a=cv2.imread(f'/tmp/p_{k}.png');H,W=a.shape[:2];cv2.imwrite(f'/tmp/p_{k}.png',a[:, (W-H)//2:(W+H)//2]);grade(f'/tmp/p_{k}.png',f'assets/p_{k}.jpg',(300,300))
run(f,1200,800,False,2)
