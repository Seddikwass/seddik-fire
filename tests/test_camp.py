"""Campagne dans le vrai jeu : ecrans, victoires, echecs, etoiles, scenes, sauvegarde."""
import sys
from t import run
R=[]
def ok(n,c,x=''):R.append(bool(c));print('OK ' if c else 'ECHEC',n,str(x)[:260],flush=True)
def f(g):
  er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
  T="for(const k of ['jump','vault','slide','climb','wall','roll','roll2','tramp','swing','zip','fen','couloir','corde','pente','dodge','beam','mob','garde'])B13.S.tut[k]=1;window.adv=(s)=>{for(let i=0;i<s*60;i++){if(B13.G.st=='run'&&B13.bot)B13.bot.think();B13.frame(1/60)}}"
  g.evaluate("localStorage.setItem('seddikb13',JSON.stringify({co:500,unl:37,stars:{36:7},own:['seddik','skander'],lang:0,seen:{pro:1}}))");g.reload();g.wait_for_function("window.B13?.ready",timeout=60000);g.evaluate(T+";B13.Q(0)")
  ok('ancienne sauvegarde gardee',g.inner_text('#pstage')=='Stage 37' and g.inner_text('#cstage')=='Mission 1');g.wait_for_timeout(500);g.screenshot(path='/tmp/c0.png')
  g.click('#bcamp');g.wait_for_timeout(500);ok('liste : 10 missions, 9 fermees',g.evaluate("[document.querySelectorAll('.cml button').length,document.querySelectorAll('.cml button:disabled').length]")==[10,9]);g.screenshot(path='/tmp/c1.png')
  g.click('.cml .cur');g.wait_for_timeout(500);g.screenshot(path='/tmp/c2.png')
  g.evaluate("B13.stop=1");g.click('[data-a="cgo:1"]');g.wait_for_timeout(1500);g.screenshot(path='/tmp/c3.png')
  def play(i,bot=1,pre='',click=1):
    if i!=1 or not click:g.evaluate(f"B13.S.cu=Math.max(B13.S.cu,{i});B13.G.st='x';B13.stop=1;void B13.startCamp({i})")
    g.wait_for_function("B13.G.st=='intro'&&B13.G.stg.ci==%d"%i,timeout=90000)
    return g.evaluate("([b,pre])=>{document.getElementById('cur').style.display='none';adv(2);B13.bot=b?new B13.Bot(B13.P()):null;eval(pre);let i=0;while(i++<2600&&!B13.G.shown)adv(.05);return {win:B13.G.win,st:B13.G.res?.st,fail:B13.G.fail,cu:B13.S.cu,cn:B13.G.cn_,h:document.querySelector('#ov').innerText.slice(0,110)}}",[bot,pre])
  L=[int(a) for a in sys.argv[1].split(',')] if len(sys.argv)>1 else range(1,51)
  for i in L:
    r=play(i);ok(f'mission {i}',r['win'] and r['st']>=1 and r['cu']==max(i+1,r['cu']),r)
    if i in(1,10):g.wait_for_timeout(400);g.screenshot(path=f'/tmp/c4_{i}.png')
  # echecs
  for i,pre,k in((1,"B13.G.cn_.n=-9",''),(2,"B13.G.tl_=3",'c'),(5,"B13.G.cn_.al=3;B13.onEv('stumble')",'di'),(3,"B13.RR().d+=60",'su'),(17,"B13.CAMP[16].q=999",'')):
    r=play(i,1,pre,0);ok(f'echec {i}',r['win']==False and r['fail']==k,r)
    if i==1:g.wait_for_timeout(300);g.screenshot(path='/tmp/c5.png')
  g.evaluate("B13.stop=0");g.evaluate("void B13.toMenu()");g.wait_for_function("B13.G.st=='menu'",timeout=60000);b=g.evaluate("JSON.stringify([B13.S.cm,B13.S.cu,B13.S.unl])");g.reload();g.wait_for_function("window.B13?.ready",timeout=60000);ok('sauvegarde campagne',g.evaluate("JSON.stringify([B13.S.cm,B13.S.cu,B13.S.unl])")==b,b[-60:])
  g.evaluate(T);g.evaluate("B13.doA('ct:3')");g.wait_for_timeout(500);g.screenshot(path='/tmp/c6.png');g.evaluate("B13.S.seen.K20=1;B13.doA('csc:20')");g.wait_for_timeout(5000);ok('scene K20',not g.evaluate("document.getElementById('cine').hidden"));g.screenshot(path='/tmp/c7.png')
  ok('aucune erreur JS',not er,er[:3])
run(f,390,800);print(sum(R),'/',len(R));sys.exit(0 if all(R) else 1)
