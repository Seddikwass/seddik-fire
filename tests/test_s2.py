import sys
from t import run
R=[]
def ok(n,c,x=''):R.append(bool(c));print('OK ' if c else 'ECHEC',n,x)
def f(g):
  er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
  T="for(const k of ['jump','vault','slide','climb','wall','roll','roll2','tramp','swing','zip','fen','couloir','corde','pente'])B13.S.tut[k]=1;window.adv=(s)=>{for(let i=0;i<s*60;i++){if(B13.G.st=='run'&&B13.bot)B13.bot.think();B13.frame(1/60)}}"
  # joueur qui avait fini les 100 stages en V19
  g.evaluate("localStorage.setItem('seddikb13',JSON.stringify({co:500,unl:101,stars:{100:7},own:['seddik'],lang:0,seen:{pro:1}}))");g.reload();g.wait_for_function("window.B13?.ready",timeout=60000);g.evaluate(T+";B13.Q(0)")
  ok('ancien joueur : stage 101 ouvert',g.inner_text('#pstage')=='Stage 101',g.inner_text('#mst'));g.wait_for_timeout(500);g.screenshot(path='/tmp/l0.png')
  g.click('#bmap');g.wait_for_timeout(1500);ok('carte : 200 stages, 20 villes',g.evaluate("[document.querySelectorAll('#map .nd').length,document.querySelectorAll('#map .ch').length]")==[200,20]);g.screenshot(path='/tmp/l1.png');g.click('#mapx')
  def play(n,stop=1,lg=0):
    g.evaluate(f"B13.stop={stop};B13.G.st='x';B13.start({n},{lg})");g.wait_for_function("B13.G.st=='intro'",timeout=60000);g.evaluate("B13.stop=1")
    return g.evaluate("()=>{document.getElementById('cur').style.display='none';adv(2);B13.bot=new B13.Bot(B13.P());let i=0;while(i++<1900&&!B13.G.shown)adv(.1);return [B13.G.win,B13.G.res?.st,B13.LV.mon,B13.S.unl,document.querySelector('#intro')?.innerText||document.body.innerText.slice(0,900)]}")
  for n in (101,):r=play(n);ok(f'stage {n}',r[0],r)
  g.evaluate("B13.S.unl=100");r=play(100);ok('fin du 100 ouvre la saison 2',r[0] and r[3]==101,r)
  g.evaluate("B13.S.unl=110");r=play(110);ok('duel 110 gagne Aziz',r[0] and g.evaluate("B13.S.own.includes('aziz')"),r)
  g.evaluate("B13.S.unl=200");r=play(200);ok('duel final 200',r[0] and r[3]==201,r[:4]);g.wait_for_timeout(500);g.screenshot(path='/tmp/l3.png')
  r=play(150,1,1);ok('150 en Legende',r[0])
  g.evaluate("B13.toMenu()");g.wait_for_timeout(3000);ok('menu apres 200',g.inner_text('#pstage')=='Stage 200',g.inner_text('#pstage'))
  g.evaluate("()=>{B13.stop=0;B13.doA('hist')}");g.wait_for_timeout(700);ok('histoire : 20 chapitres',g.evaluate("document.querySelectorAll('.hs article').length")==20);g.evaluate("()=>{const c=document.querySelector('#ov .card');c.scrollTop=c.scrollHeight*.52}");g.wait_for_timeout(500);g.screenshot(path='/tmp/l4.png');g.evaluate("B13.doA('hc:19')");g.wait_for_timeout(6000);g.screenshot(path='/tmp/l5.png');ok('scene saison 2',not g.evaluate("document.getElementById('cine').hidden"))
  ok('aucune erreur JS',not er,er[:3])
run(f,412,892);print(sum(R),'/',len(R));sys.exit(0 if all(R) else 1)
