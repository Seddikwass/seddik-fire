# parties complètes avec bagarres jouées, jauge de la cité, villes libérées, échecs
from t import run
def f(g):
  er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
  g.evaluate("window.LUT=1;B13.stop=1;B13.Q(1);B13.pp(1);for(const k of ['jump','vault','slide','climb','wall','roll','roll2','garde','dodge','beam','tramp','swing','zip','fen','couloir','corde','pente','mob'])B13.S.tut[k]=1;B13.S.unl=200;B13.S.seen=new Proxy({},{get:()=>1});window.one=()=>{const G=B13.G,L=G.lu;if(L){if(L.bag){window.bg=Math.max(window.bg,1);if(!L.end&&L.t>.25)B13.act(L.q[L.i])}else if(L.t>.2)B13.act(L.q[L.i])}else if(G.st=='run')B13.bot.think();B13.frame(1/60)}")
  def st(a):
    g.evaluate(f"B13.G.st='x';window.bg=0;void B13.start({a})");g.wait_for_function("B13.G.st=='intro'",timeout=90000);g.evaluate("for(let i=0;i<130;i++)B13.frame(1/60);B13.bot=new B13.Bot(B13.P());B13.G.res=null")
  bad=0
  for a in ['3','4','5','11','14','22','28','34','45','54','61','72','84','104','121','142','164','184','199',"12,0,'defense'","90,0,'defense'","60,0,'baston'"]:
    st(a);r=g.evaluate("()=>{const G=B13.G;let t=0,mn=100,nb=0,l=0;while(t++<14000&&!G.res&&G.st!='over'){const w=!!G.lu?.bag;one();if(!w&&G.lu?.bag)nb++;if(G.cg!=null)mn=Math.min(mn,G.cg)}return[!!G.win,G.fail||'',nb,G.ko_,Math.round(mn),G.lost,(t/60)|0]}");
    if not r[0]:bad+=1
    print(a,r)
  print('perdus',bad,g.evaluate("JSON.stringify([B13.S.cl,B13.S.gp.deal])"))
  # sans frapper : la cité tombe
  st('54');print('sans frapper',g.evaluate("()=>{const G=B13.G;let t=0;while(t++<14000&&!G.res&&G.st!='over'){if(G.st=='run'){B13.P().inv=1;const b=B13.bot;b.think()}B13.G.cg-=.05;B13.frame(1/60)}return[G.fail,document.querySelector('#ov').innerText.slice(0,90)]}"));g.screenshot(path='/tmp/r0.png')
  g.evaluate("B13.S.cl={5:38};0");st('55');g.evaluate("()=>{const G=B13.G;let t=0;while(t++<14000&&!G.res&&G.st!='over')one();}");g.evaluate("for(let i=0;i<260;i++)B13.frame(1/60);B13.draw()");g.wait_for_timeout(500);g.screenshot(path='/tmp/r1.png')
  g.evaluate("B13.doA('map')");g.wait_for_timeout(700);g.evaluate("document.getElementById('mapb').querySelectorAll('.ch')[5].scrollIntoView()");g.wait_for_timeout(500);g.screenshot(path='/tmp/r2.png')
  st('56');g.evaluate("for(let i=0;i<300;i++)one();B13.draw();B13.draw()");g.screenshot(path='/tmp/r3.png')
  g.evaluate("void B13.toMenu()");g.wait_for_function("B13.G.st=='menu'",timeout=60000);g.evaluate("B13.doA('modes')");g.wait_for_timeout(500);g.screenshot(path='/tmp/r4.png')
  print('erreurs',er)
run(f,412,860,True,1.5)
