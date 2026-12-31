# les 30 épisodes joués en entier dans le navigateur, bagarres comprises
from t import run
import sys
L=[int(x) for x in sys.argv[1:]] or range(51,81)
def f(g):
  er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
  g.evaluate("window.LUT=1;B13.stop=1;B13.Q(1);B13.pp(1);for(const k of ['jump','vault','slide','climb','wall','roll','roll2','garde','dodge','beam','tramp','swing','zip','fen','couloir','corde','pente','mob'])B13.S.tut[k]=1;B13.S.unl=200;B13.S.en='haroun';B13.S.seen=new Proxy({},{get:()=>1});window.one=()=>{const G=B13.G,L=G.lu;if(L){if(L.bag){if(!L.end&&L.t>.25)B13.act(L.q[L.i])}else if(L.t>.2)B13.act(L.q[L.i])}else if(G.st=='run')B13.bot.think();B13.frame(1/60)}")
  ko=0
  for i in L:
    g.evaluate(f"B13.G.st='x';B13.S.cq={i};void B13.startCamp({i})");g.wait_for_function("B13.G.st=='intro'",timeout=90000)
    r=g.evaluate("([i])=>{for(let k=0;k<130;k++)B13.frame(1/60);const G=B13.G;B13.bot=new B13.Bot(B13.P());G.res=null;let t=0,nb=0;while(t++<14000&&document.getElementById('ov').hidden){const w=!!G.lu?.bag;if(i==80&&G.lu?.boss&&G.lu.i==3&&!window.shot){window.shot=1;for(let k=0;k<22;k++)B13.frame(1/60);B13.draw();B13.draw();return['boss']}one();if(!w&&G.lu?.bag)nb++}return[!!G.win,G.fail||'',nb,G.ko_,G.cg&&Math.round(G.cg),(t/60)|0,B13.S.cq]}",[i])
    if r[0]=='boss':
      g.screenshot(path='/tmp/e0.png');r=g.evaluate("()=>{const G=B13.G;let t=0;while(t++<14000&&document.getElementById('ov').hidden)one();for(let k=0;k<60;k++)B13.frame(1/60);B13.draw();return[!!G.win,G.fail||'',G.bossok,G.ko_,0,(t/60)|0,B13.S.cq]}")
    if not r[0] or r[6]!=i+1:ko+=1
    print(i-50,r);
    if i in(53,63,80):g.wait_for_timeout(1600);g.screenshot(path=f'/tmp/e{i}.png')
  print('ratés',ko,'erreurs',er)
run(f,412,860,True,1.5)
