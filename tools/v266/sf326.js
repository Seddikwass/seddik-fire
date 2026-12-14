/* ===== v3.26 — Relique LÉGENDAIRE (buste de marbre, colonne de lumière, peut être volée par un bot) + Musée de Carthage au lobby ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const bp=(L)=>{try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.3,0),t=AC.currentTime;for(const[d,du,ty,f0,f1,v]of L)tone(o,t+d,du,ty,f0,f1,v)}}catch(e){}};
const TIERS=[[10,SL('Archéologue','Archaeologist','عالم آثار'),300],[25,SL('Conservateur','Curator','أمين متحف'),600],[50,SL('Gardien de Carthage','Guardian of Carthage','حارس قرطاج'),1000]];
const LG={on:0,done:0,at:0,x:0,y:0,car:null,an:0};self.SFLG=LG;
/* ---------- buste de marbre ---------- */
function bust(){ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(5,6,17,14,0,0,TAU);ctx.fill();
  const g0=ctx.createLinearGradient(-15,-15,15,15);g0.addColorStop(0,'#cfc6b4');g0.addColorStop(1,'#8f8676');ctx.fillStyle=g0;ctx.fillRect(-15,-15,30,30);ctx.strokeStyle='rgba(60,50,40,.5)';ctx.lineWidth=1;ctx.strokeRect(-15,-15,30,30);ctx.strokeRect(-12,-12,24,24);
  const g=ctx.createRadialGradient(-4,-4,1,0,0,14);g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#ebe7df');g.addColorStop(1,'#b9b2a6');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,3,12,6.5,0,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba(140,130,120,.5)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-9,4);ctx.quadraticCurveTo(-2,7,8,2);ctx.moveTo(-6,7);ctx.quadraticCurveTo(0,9,7,6);ctx.stroke();
  const gh=ctx.createRadialGradient(-2,-5,.5,0,-3,7);gh.addColorStop(0,'#ffffff');gh.addColorStop(1,'#c9c2b6');ctx.fillStyle=gh;ctx.beginPath();ctx.arc(0,-3,6.4,0,TAU);ctx.fill();
  ctx.fillStyle='#d9d3c8';for(let i=0;i<10;i++){const a=i*TAU/10;ctx.beginPath();ctx.arc(Math.cos(a)*4.6,-3+Math.sin(a)*4.6,1.5,0,TAU);ctx.fill()}
  ctx.strokeStyle='#c9a227';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(0,-3,5.6,0,TAU);ctx.stroke();ctx.fillStyle='#6f8f3a';for(let i=0;i<12;i++){const a=i*TAU/12;ctx.beginPath();ctx.ellipse(Math.cos(a)*5.8,-3+Math.sin(a)*5.8,1.7,.8,a+1.2,0,TAU);ctx.fill()}
  ctx.fillStyle='rgba(120,110,100,.35)';ctx.beginPath();ctx.ellipse(0,-.6,1.2,.8,0,0,TAU);ctx.fill()}
function place(){const cx=zone.nx||zone.cx,cy=zone.ny||zone.cy,r=(zone.nr||zone.r||800)*.6;for(let t=0;t<120;t++){const a=Math.random()*TAU,d=Math.sqrt(Math.random())*r,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;
    if(x<60||y<60||x>WS-60||y>WS-60||isWater(x,y)||bldAt(x,y)||bldAt(x+24,y)||bldAt(x-24,y)||bldAt(x,y+24)||bldAt(x,y-24))continue;return[x,y]}return null}
function tick(){if(game.mode!=='play'||!player)return;if(MDcur&&MDcur.nostat)return;
  if(!LG.on&&!LG.done&&LG.at&&matchT>LG.at){const p=place();LG.at=0;if(p){LG.on=1;LG.x=p[0];LG.y=p[1];LG.car=null;
      if(player.alive)sysFeed('🗿 '+SL('RELIQUE LÉGENDAIRE : le buste d\'Hannibal est apparu ! Suis la lumière dorée · +400 XP','LEGENDARY RELIC: Hannibal\'s bust has appeared! Follow the golden light · +400 XP','أثر أسطوري: تمثال حنبعل ظهر! اتبع الضوء الذهبي · +400 XP'),6,'alert');
      bp([[0,.25,'sine',392,392,.3],[.22,.25,'sine',523,523,.3],[.44,.5,'sine',659,784,.3]])}}
  if(!LG.on)return;
  if(LG.car){if(!LG.car.alive){LG.x=LG.car.x;LG.y=LG.car.y;LG.car=null;if(player.alive)sysFeed('🗿 '+SL('Le voleur est tombé : la relique légendaire est au sol !','The thief is down: the legendary relic is on the ground!','السارق طاح: الأثر الأسطوري في الأرض!'),4,'alert')}else{LG.x=LG.car.x;LG.y=LG.car.y;return}}
  for(const e of ents){if(!e.alive||!e.bot||e.inPlane||e.air>0)continue;if((e.x-LG.x)**2+(e.y-LG.y)**2<30*30){LG.car=e;if(player.alive)sysFeed('⚠️ '+esc(e.name)+' '+SL('a volé la relique légendaire ! Élimine-le pour la récupérer.','stole the legendary relic! Take him down to get it back.','سرق الأثر الأسطوري! اقضِ عليه باش ترجّعو.'),5,'alert');bp([[0,.18,'sawtooth',300,180,.2]]);return}}
  if(player.alive&&!player.inPlane&&!(player.air>0)&&(player.x-LG.x)**2+(player.y-LG.y)**2<36*36){LG.on=0;LG.done=1;stats.relics=(stats.relics||0)+1;stats.relicK=stats.relicK||{};stats.relicK.stat=(stats.relicK.stat||0)+1;
    addXp(400);sysFeed('🏆 '+SL('BUSTE D\'HANNIBAL récupéré ! +400 XP','HANNIBAL\'S BUST secured! +400 XP','تمثال حنبعل عندك! +400 XP'),5,'tip');try{buzz([40,30,80])}catch(e){}
    bp([[0,.1,'triangle',523,523,.35],[.1,.1,'triangle',659,659,.35],[.2,.1,'triangle',784,784,.35],[.3,.4,'triangle',1047,1047,.35]]);
    for(let i=0;i<40;i++){const a=Math.random()*TAU,s=50+Math.random()*160;parts.push({x:LG.x,y:LG.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1.1,m:1.1,s:2.8,c:i%3?'#f5c542':'#ffffff',g:-30})}tier()}}
/* ---------- au sol : buste + colonne de lumière (perspective) ---------- */
function ground(){if(!LG.on||LG.car||!vis(LG.x,LG.y,60))return;ctx.save();ctx.translate(LG.x,LG.y);ctx.scale(2.3,2.3);bust();ctx.restore();
  const p=.5+.5*Math.sin(TIME*3);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(LG.x,LG.y,0,LG.x,LG.y,60);g.addColorStop(0,'rgba(255,215,110,'+(.12+.08*p)+')');g.addColorStop(1,'rgba(255,215,110,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(LG.x,LG.y,60,0,TAU);ctx.fill();ctx.restore()}
function sky(){if(!LG.on||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night';
  if(LG.car){const e=LG.car;{const z=Math.hypot(ctx.getTransform().a,ctx.getTransform().b)/DPR||1;if(Math.abs(e.x-cam.x)>VW/2/z-10||Math.abs(e.y-cam.y)>VH/2/z-10)return edge(e.x,e.y,1)}const p=.5+.5*Math.sin(TIME*6);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(e.x,e.y,0,e.x,e.y,34);g.addColorStop(0,'rgba(255,210,90,'+(.35+.25*p)+')');g.addColorStop(1,'rgba(255,210,90,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(e.x,e.y,34,0,TAU);ctx.fill();ctx.restore();
    ctx.save();ctx.translate(e.x,e.y-34);ctx.scale(.55,.55);bust();ctx.restore();return}
  if(vis(LG.x,LG.y,300)){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=3;i<16;i++){const z=i*16,sc=1+PK*z,x=cam.x+(LG.x-cam.x)*sc,y=cam.y+(LG.y-cam.y)*sc+PTY*z,r=24+i*1.6,a=(night?.4:.32)*(1-i/16)*(.8+.2*Math.sin(TIME*4-i*.6));
      const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,236,170,'+(a*.15)+')');g.addColorStop(.6,'rgba(255,230,150,'+a+')');g.addColorStop(1,'rgba(255,210,100,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
    for(let i=0;i<6;i++){const u=((TIME*.35+i/6)%1),z=u*200,sc=1+PK*z,a2=i*1.7+TIME*.4,ox=LG.x+Math.cos(a2)*10,oy=LG.y+Math.sin(a2)*10,x=cam.x+(ox-cam.x)*sc,y=cam.y+(oy-cam.y)*sc+PTY*z;ctx.fillStyle='rgba(255,240,190,'+(.7*(1-u))+')';ctx.beginPath();ctx.arc(x,y,1.6,0,TAU);ctx.fill()}ctx.restore()}
  {const z=Math.hypot(ctx.getTransform().a,ctx.getTransform().b)/DPR||1;if(Math.abs(LG.x-cam.x)>VW/2/z-10||Math.abs(LG.y-cam.y)>VH/2/z-10)edge(LG.x,LG.y,0)}}
function edge(tx,ty,stolen){if(!player)return;const z=Math.hypot(ctx.getTransform().a,ctx.getTransform().b)/DPR||1,hw=VW/2/z,hh=VH/2/z,x=clamp(tx,cam.x-hw+195/z,cam.x+hw-130/z),y=clamp(ty,cam.y-hh+70/z,cam.y+hh-80/z),a=Math.atan2(ty-y,tx-x),d=Math.hypot(tx-player.x,ty-player.y)/10|0,p=.5+.5*Math.sin(TIME*5);
  ctx.save();ctx.translate(x,y);ctx.scale(1.7/z,1.7/z);ctx.globalAlpha=.7+.3*p;ctx.fillStyle=stolen?'rgba(130,20,10,.7)':'rgba(90,60,0,.65)';ctx.beginPath();ctx.arc(0,0,16,0,TAU);ctx.fill();ctx.strokeStyle='#f5c542';ctx.lineWidth=1.5;ctx.stroke();
  ctx.rotate(a);ctx.fillStyle='#f5c542';ctx.beginPath();ctx.moveTo(23,0);ctx.lineTo(15,-6);ctx.lineTo(15,6);ctx.closePath();ctx.fill();ctx.rotate(-a);ctx.font='13px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🗿',0,-1);
  ctx.font='bold 8px system-ui,sans-serif';ctx.fillStyle='#fff';ctx.fillText(d+' m',0,22);ctx.restore()}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{ground()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{sky()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){LG.on=0;LG.done=0;LG.car=null;LG.at=Math.random()<.65?80+Math.random()*70:0;return _s.apply(this,arguments)}}
setInterval(()=>{try{tick()}catch(e){}},120);
/* ---------- paliers de collection ---------- */
function tier(){const n=stats.relics|0;let t=stats.relicTier|0,up=0;while(t<TIERS.length&&n>=TIERS[t][0]){const[,name,xp]=TIERS[t];t++;up=1;addXp(xp);setTimeout(()=>sysFeed('🏛️ '+SL('Nouveau rang au Musée : ','New Museum rank: ','رتبة جديدة في المتحف: ')+name+' · +'+xp+' XP',5,'tip'),1500)}if(up){stats.relicTier=t;saveStats()}}
if(self.SFREL)self.SFREL.onGet=()=>setTimeout(tier,50);
/* ---------- Musée de Carthage au lobby ---------- */
function rank(){const n=stats.relics|0;let cur=SL('Apprenti fouilleur','Apprentice digger','حفّار مبتدئ'),nx=TIERS[0];for(const t of TIERS){if(n>=t[0]){cur=t[1];nx=null}else{nx=t;break}}return{n,cur,nx}}
function chip(){try{const go=document.querySelector('#lobby .go');if(!go)return;let el=document.getElementById('sfMus');if(!el){el=document.createElement('button');el.id='sfMus';el.type='button';el.onclick=open;const f=document.getElementById('sfFlame');go.insertBefore(el,f?f.nextSibling:go.firstChild)}
  const r=rank(),pc=r.nx?Math.min(100,r.n/r.nx[0]*100):100;el.innerHTML='<span>🏛️</span><b>'+SL('Musée de Carthage','Museum of Carthage','متحف قرطاج')+'</b><small>'+esc(r.cur)+' · '+r.n+(r.nx?' / '+r.nx[0]:'')+'</small><i style="--p:'+pc.toFixed(0)+'%"></i>'}catch(e){}}
setInterval(()=>{if(game.mode==='lobby')chip()},1000);
function icon(k){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const old=ctx;try{ctx=g;g.translate(64,64);g.scale(2.6,2.6);if(k==='stat'){g.scale(.9,.9);bust()}else{g.rotate(-.35);self.SFREL&&self.SFREL.art(k)}}catch(e){}finally{ctx=old}return c}
function open(){const K=stats.relicK||{},r=rank();let d=document.getElementById('sfMusD');if(d)d.remove();d=document.createElement('div');d.id='sfMusD';
  const items=[['amph',SL('Amphore punique','Punic amphora','جرّة بونيقية')],['coin',SL('Pièces de Carthage','Coins of Carthage','قطع قرطاجية')],['mosa',SL('Mosaïque','Mosaic','فسيفساء')],['stat',SL('Buste d\'Hannibal','Hannibal\'s bust','تمثال حنبعل')]];
  d.innerHTML='<div class="box"><button class="x" aria-label="close">✕</button><h3>🏛️ '+SL('Musée de Carthage','Museum of Carthage','متحف قرطاج')+'</h3><p class="rk">'+esc(r.cur)+' · <b>'+r.n+'</b> '+SL('reliques','relics','آثار')+'</p><div class="vit"></div><div class="tiers">'+
    TIERS.map(t=>'<div class="'+(r.n>=t[0]?'ok':'')+'"><b>'+t[0]+'</b> '+esc(t[1])+' <small>+'+t[2]+' XP</small></div>').join('')+'</div><p class="tip">'+SL('3 reliques cachées par partie · parfois un buste légendaire apparaît dans la zone','3 hidden relics per match · sometimes a legendary bust appears in the zone','3 آثار مخبّية في كل طرح · وساعات يظهر تمثال أسطوري في المنطقة')+'</p></div>';
  const v=d.querySelector('.vit');for(const[k,n]of items){const it=document.createElement('div');it.className='it'+((K[k]|0)?'':' lock')+(k==='stat'?' leg':'');it.appendChild(icon(k));const l=document.createElement('div');l.innerHTML='<b>'+esc(n)+'</b><span>× '+(K[k]|0)+'</span>';it.appendChild(l);v.appendChild(it)}
  d.onclick=e=>{if(e.target===d||e.target.classList.contains('x'))d.remove()};document.body.appendChild(d)}
}
