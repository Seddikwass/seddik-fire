/* ===== v3.56 — Quai de départ (façon PUBG) : 20 secondes à terre avec les autres combattants avant le décollage ; l'avion et le chrono attendent ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const W={on:false,t:0,x:0,y:0,g:[]};self.SFWAIT=W;
const DUR=20;
function spot(){const P=plane;for(let s=P.sIn+60;s<P.sOut;s+=20){const x=P.sx+P.dx*s,y=P.sy+P.dy*s;if(x<120||y<120||x>WS-120||y>WS-120)continue;
    if(isWater(x,y)||bldAt(x,y)||pointBlocked(x,y,22))continue;let ok=true;for(let i=0;i<8;i++){const a=i*TAU/8;if(isWater(x+Math.cos(a)*90,y+Math.sin(a)*90)){ok=false;break}}if(ok)return[x,y]}
  return null}
function begin(){if(stats.noWait===1||!plane||!player||!player.inPlane)return;const p=spot();if(!p)return;
  W.on=true;W.t=DUR;W.x=p[0];W.y=p[1];W.g=[];W.tv=plane.trav;W.zt=zone&&zone.t;
  player.inPlane=false;player.air=0;player.x=p[0];player.y=p[1];
  const bots=ents.filter(e=>e.bot);let n=0;
  for(const e of bots){if(n>=14)break;for(let t=0;t<12;t++){const a=Math.random()*TAU,r=50+Math.random()*150,x=p[0]+Math.cos(a)*r,y=p[1]+Math.sin(a)*r;if(isWater(x,y)||bldAt(x,y)||pointBlocked(x,y,14))continue;
      W.g.push({e,x,y,a:Math.random()*TAU,tx:x,ty:y,ph:Math.random()*6,nt:Math.random()*3,ws:0,emo:0});n++;break}}
  cam.x=p[0];cam.y=p[1];cam.z=baseZoom();ui(true);
  try{sysFeed('🏝️ '+SL('Quai de départ : l\'avion décolle dans 20 secondes. Échauffe-toi !','Departure dock: the plane takes off in 20 seconds. Warm up!','رصيف الانطلاق: الطيارة تقلع بعد 20 ثانية'),4,'info')}catch(e){}}
function end(){if(!W.on)return;W.on=false;ui(false);if(!player||!player.alive)return;player.inPlane=true;player.air=0;player.x=plane.x;player.y=plane.y;player.vx=0;player.vy=0;
  try{cam.x=plane.x;cam.y=plane.y;cam.z=baseZoom()*.36}catch(e){}
  try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.3,0),t=AC.currentTime;tone(o,t,.5,'sawtooth',90,180,.18);tone(o,t+.1,.7,'triangle',180,360,.12)}}catch(e){}
  try{toast(SL('Décollage ! Saute où tu veux','Take-off! Jump wherever you want','إقلاع! انقز وين تحب'),2.6)}catch(e){}}
function ui(on){let el=document.getElementById('sfDock');if(!on){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.id='sfDock';el.innerHTML='<b></b><small></small><button type="button">'+SL('Embarquer maintenant ✈️','Board now ✈️','اركب توّا ✈️')+'</button>';el.querySelector('button').onclick=()=>{W.t=0};document.body.appendChild(el)}}
function tick(){const el=document.getElementById('sfDock');if(!el)return;const s=Math.ceil(W.t);el.querySelector('b').textContent='🏝️ '+SL('QUAI DE DÉPART','DEPARTURE DOCK','رصيف الانطلاق');
  const tx=SL('Décollage dans ','Take-off in ','إقلاع بعد ')+s+' s · '+(W.g.length+1)+' '+SL('combattants prêts','fighters ready','مقاتلين حاضرين');el.querySelector('small').textContent=tx;el.classList.toggle('hot',s<=5)}
try{const _s=startMatch;startMatch=function(){W.on=false;ui(false);const r=_s.apply(this,arguments);try{begin()}catch(e){console.warn('sf356',e)}return r}}catch(e){}
try{const _u=update;update=function(dt){if(!W.on||game.mode!=='play')return _u.apply(this,arguments);
  const tv=plane.trav,mt=matchT,zt=zone?zone.t:0,zs=zone?zone.st:'';const r=_u.apply(this,arguments);
  try{plane.trav=tv;matchT=mt;if(zone&&zone.st===zs)zone.t=zt;
    W.t-=dt;
    for(const g of W.g){g.ph+=dt*(g.ws?9:0);if(TIME>g.nt){g.nt=TIME+1.5+Math.random()*3;if(Math.random()<.55){const a=Math.random()*TAU,r=30+Math.random()*60,x=g.x+Math.cos(a)*r,y=g.y+Math.sin(a)*r;if(!isWater(x,y)&&!bldAt(x,y)&&Math.hypot(x-W.x,y-W.y)<220){g.tx=x;g.ty=y}}else if(Math.random()<.4)g.emo=1.2}
      const dx=g.tx-g.x,dy=g.ty-g.y,d=Math.hypot(dx,dy);if(d>3){const sp=Math.min(d,dt*70);g.x+=dx/d*sp;g.y+=dy/d*sp;g.a=Math.atan2(dy,dx);g.ws=Math.min(1,g.ws+dt*4)}else g.ws=Math.max(0,g.ws-dt*4);if(g.emo>0){g.emo-=dt;g.a+=dt*7}}
    tick();if(W.t<=0||!player.alive)end()}catch(e){W.on=false;ui(false)}return r}}catch(e){}
/* dessin des autres combattants sur le quai */
function draw(){if(!W.on||(game.mode!=='play'&&game.mode!=='paused'))return;for(const g of W.g){if(!vis(g.x,g.y,40))continue;const e=g.e,sx=e.x,sy=e.y,sa=e.angle,wp=e.walkPh,ws=e._ws;
  try{e.x=g.x;e.y=g.y;e.angle=g.a;e.walkPh=g.ph;e._ws=g.ws;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(g.x+4,g.y+5,11,8,0,0,TAU);ctx.fill();
    ctx.save();ctx.translate(g.x,g.y);ctx.rotate(g.a);drawBody(ctx,e);ctx.restore();
    ctx.font='bold 9px system-ui,sans-serif';ctx.textAlign='center';ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillText(e.name||'',g.x+1,g.y-23);ctx.fillStyle='#f3e9d4';ctx.fillText(e.name||'',g.x,g.y-24)}catch(x){}
  e.x=sx;e.y=sy;e.angle=sa;e.walkPh=wp;e._ws=ws}}
{const _b=drawBirds;drawBirds=function(){try{draw()}catch(e){}return _b.apply(this,arguments)}}
try{const _f=finish;finish=function(){W.on=false;ui(false);return _f.apply(this,arguments)}}catch(e){}
setInterval(()=>{try{if(W.on&&game.mode!=='play'&&game.mode!=='paused'){W.on=false;ui(false)}}catch(e){}},500);
}
