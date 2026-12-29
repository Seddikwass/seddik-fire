import sys
from playwright.sync_api import sync_playwright
from t import run
R=[]
def ok(n,c,x=''):R.append(bool(c));print('OK ' if c else 'ECHEC',n,x)
SPY="()=>{window.A=[];const P=B13.P(),o=P.input.bind(P);P.input=a=>{A.push(a);o(a)}}"
ADV="window.adv=(s)=>{for(let i=0;i<s*60;i++){if(B13.G.st=='run'&&B13.bot)B13.bot.think();B13.frame(1/60)}}"
def go(g,js,stop=1):
  g.evaluate("B13.stop=%d;B13.G.st='x'"%stop);g.evaluate(js);g.wait_for_function("B13.G.st=='intro'||B13.G.st=='run'",timeout=60000);g.evaluate("document.getElementById('cur').style.display='none'")
def f(g):
  er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));g.evaluate(ADV)
  g.evaluate("B13.Q(0);B13.S.unl=60;for(const k of ['jump','vault','slide','climb','wall','roll','roll2','tramp','swing','zip','fen','couloir','corde','pente'])B13.S.tut[k]=1;B13.S.stars={14:1}")
  # commandes
  go(g,"B13.start(14)");g.evaluate("adv(2.2)");g.evaluate(SPY)
  bx=lambda s:(lambda b:(b['x']+b['width']/2,b['y']+b['height']/2))(g.locator(s).bounding_box())
  g.keyboard.press('q');g.keyboard.press('d');g.keyboard.press(' ');g.keyboard.press('s');ok('clavier ZQSD',g.evaluate("A.join('')")=='lrud',g.evaluate("A.join('')"))
  g.evaluate("A.length=0;B13.S.opt.keys.u=['k'];B13.opt()");g.keyboard.press('k');g.keyboard.press('z');ok('touche reconfiguree',g.evaluate("A.join('')")=='u');g.evaluate("B13.S.opt.keys.u=['arrowup','z','w',' ']")
  g.evaluate("A.length=0;B13.S.opt.ctl='btn';B13.opt()")
  for k in 'lrud':g.locator(f'#pad [data-k={k}]').dispatch_event('pointerdown',{'pointerId':5,'bubbles':True})
  ok('boutons ecran',g.evaluate("A.join('')")=='lrud',g.evaluate("A.join('')"));g.screenshot(path='/tmp/i0.png')
  g.evaluate("A.length=0;B13.S.opt.ctl='joy';B13.opt()");x,y=bx('#joy')
  for dx,dy in((-50,0),(50,0),(0,-50),(0,50)):g.mouse.move(x,y);g.mouse.down();g.mouse.move(x+dx,y+dy,steps=4);g.mouse.up()
  ok('joystick',g.evaluate("A.join('')")=='lrud',g.evaluate("A.join('')"));g.screenshot(path='/tmp/i1.png')
  g.evaluate("A.length=0;B13.S.opt.ctl='swipe';B13.opt()")
  for dx,dy in((-70,0),(70,0),(0,-70),(0,70)):g.mouse.move(200,400);g.mouse.down();g.mouse.move(200+dx,400+dy,steps=4);g.mouse.up()
  ok('glisser',g.evaluate("A.join('')")=='lrud',g.evaluate("A.join('')"))
  g.evaluate("""()=>{A.length=0;window.gp={connected:true,axes:[0,0],buttons:[...Array(16)].map(()=>({pressed:false}))};navigator.getGamepads=()=>[gp];for(const b of[14,15,0,1]){gp.buttons[b].pressed=true;B13.manette();gp.buttons[b].pressed=false;B13.manette()}}""");ok('manette',g.evaluate("A.join('')")=='lrud',g.evaluate("A.join('')"))
  g.evaluate("gp.buttons[9].pressed=true;B13.manette();gp.buttons[9].pressed=false;B13.manette()");ok('manette pause',g.evaluate("B13.G.st")=='pause');g.keyboard.press('Escape');ok('reprise Echap',g.evaluate("B13.G.st")=='run');g.evaluate("navigator.getGamepads=()=>[]")
  g.mouse.move(200,300);g.mouse.down(button='right');a=g.evaluate("(B13.frame(.016),B13.cam.position.x)");g.mouse.move(330,300,steps=5);b=g.evaluate("(B13.frame(.016),B13.cam.position.x)");g.mouse.up(button='right');g.evaluate("adv(1.5)");ok('camera souris',abs(b-a)>.4 and abs(g.evaluate("B13.G.oy"))<.02,round(b-a,2))
  # aide au saut : sans aucune touche, franchit le premier vide
  go(g,"B13.S.opt.aid=1;B13.start(1)");r=g.evaluate("()=>{B13.bot=null;adv(2);const L=B13.LV.C,w=L.way.find(w=>w.a=='J'),P=B13.P();let d=0;for(let i=0;i<900&&P.d<w.z+w.o.g+1&&P.st!='dead';i++){L.obs.length=0;adv(.02)}return[P.st,P.d>w.z+w.o.g]}");ok('aide au saut',r[1] and r[0]!='dead',r);g.evaluate("B13.S.opt.aid=0")
  # modes jusqu'a la fin
  def fin(n,js,nx=None):
    go(g,js);r=g.evaluate("()=>{adv(2);B13.bot=new B13.Bot(B13.P());let i=0;while(i++<1600&&!B13.G.shown&&B13.G.st!='load')adv(.1);return{st:B13.G.st,win:B13.G.win,mo:B13.G.stg.mo,ov:!document.getElementById('ov').hidden,t:document.querySelector('#ov h2')?.textContent,hp:B13.G.hp,res:B13.G.res}}");print('   ',n,r);return r
  c0=g.evaluate("B13.S.co");r=fin('libre',"B13.start(22,0,'libre')");ok('mode libre',r['win'] and r['ov']);ok('libre sans gain',g.evaluate("B13.S.co")==c0)
  st=g.evaluate("JSON.stringify(B13.S.stars)");r=fin('chrono',"B13.start(14,0,'chrono')");ok('mode chrono',r['win'] and r['res'].get('med') is not None and g.evaluate("B13.S.bt[14]>0"),g.evaluate("[B13.S.bt[14],B13.medT(14)]"));g.wait_for_timeout(500);g.screenshot(path='/tmp/i2.png')
  g.evaluate("window.o1=0");g.evaluate("B13.stop=1;B13.doA('retry')");g.wait_for_function("B13.G.st=='intro'",timeout=60000);ok('rejouer garde le mode',g.evaluate("B13.G.stg.mo")=='chrono')
  r=fin('fuite',"B13.start(25,0,'fuite')");ok('mode poursuite',r['ov'],r['t']);ok('modes ne touchent pas la campagne',g.evaluate("JSON.stringify(B13.S.stars)")==st and g.evaluate("B13.S.unl")==60)
  g.evaluate("B13.doA('mode:survie')");g.wait_for_function("B13.G.st=='intro'",timeout=60000)
  for i in range(2):
    g.evaluate("()=>{document.getElementById('cur').style.display='none';adv(2);B13.bot=new B13.Bot(B13.P());window.kk=B13.P();let i=0;while(i++<1600&&B13.P()===kk&&B13.G.st!='load'&&!B13.G.shown)adv(.1)}");g.wait_for_function("B13.G.st=='intro'&&B13.P()!==kk",timeout=60000)
  ok('survie enchaine',g.evaluate("B13.G.sv.i")==2,g.evaluate("[B13.G.sv.i,B13.G.stg.n]"))
  g.evaluate("()=>{B13.bot=null;let i=0;while(i++<900&&!B13.G.shown)adv(.1)}");g.wait_for_timeout(400);ok('survie : fin et record',g.evaluate("B13.S.sv>500&&!document.getElementById('ov').hidden"),g.evaluate("[B13.S.sv,document.querySelector('#ov h2').textContent]"));g.screenshot(path='/tmp/i3.png')
  r=fin('extreme',"B13.start(14,1)");ok('defi extreme',r['win'])
  r=fin('normal',"B13.start(12)");ok('stage normal',r['win'] and g.evaluate("B13.S.stars[12]&1"));ok('stats',g.evaluate("B13.S.dst>1000&&B13.S.tps>60&&B13.S.cbm>3"),g.evaluate("[B13.S.dst|0,B13.S.tps|0,B13.S.cbm]"))
  c=g.evaluate("B13.S.co");g.evaluate("B13.toMenu()");g.wait_for_timeout(3000);g.evaluate("B13.profilUI()");g.locator('[data-a^="suc:"]').first.click();ok('succes encaisse',g.evaluate("B13.S.co")>c)
  sv=g.evaluate("localStorage.seddikb13");g.reload();g.wait_for_function("window.B13?.ready",timeout=60000);ok('sauvegarde apres rechargement',g.evaluate("[B13.S.dst>1000,B13.S.sv>500,!!B13.S.sc].every(Boolean)"))
  g.evaluate("localStorage.setItem('seddikb13',JSON.stringify({co:777,unl:23,stars:{1:7},own:['seddik','emna'],lang:0}))");g.reload();g.wait_for_function("window.B13?.ready",timeout=60000);ok('ancienne sauvegarde V18 conservee',g.evaluate("B13.S.co==777&&B13.S.unl==23&&B13.S.own.length==2&&B13.S.opt.ctl=='swipe'"))
  g.evaluate("()=>{B13.stop=0;B13.S.unl=30;B13.toMenu().then(()=>B13.doA('hc:0'))}");g.wait_for_timeout(12000);g.screenshot(path='/tmp/i4.png');ok('sous-titres',g.evaluate("!document.getElementById('csb').hidden&&/[\\u0600-\\u06ff]/.test(document.getElementById('ctx').textContent)&&document.getElementById('csb').textContent.length>5"))
  ok('aucune erreur JS',not er,er[:3])
run(f,412,892);print(sum(R),'/',len(R));sys.exit(0 if all(R) else 1)
