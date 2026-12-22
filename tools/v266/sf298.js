/* ===== v2.98 — Nuits de chasse : lampes torches ennemies et fusées éclairantes ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const FL={list:[],next:0,said:0};
const lampOf=e=>{if(e._lamp===undefined){let h=0;for(const ch of String(e.name||''))h=(h*31+ch.charCodeAt(0))|0;e._lamp=(h>>>0)%5<3}return e._lamp};
const lampOn=e=>e.bot&&e.alive&&!e.inPlane&&!(e.air>0)&&!e.veh&&lampOf(e);
/* la nuit, reprise du dessin d'origine avec en plus les lampes des soldats et les fusées éclairantes */
drawNight=function(toS,z){const S=LOWD?5:3,w=Math.ceil(VW/S),h=Math.ceil(VH/S);
  if(!NCV){NCV=document.createElement('canvas');NCX=NCV.getContext('2d')}
  if(NCV.width!==w||NCV.height!==h){NCV.width=w;NCV.height=h}
  const c=NCX,p=player,fly=!p||p.inPlane||p.air>0;
  c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);c.fillStyle=fly?'rgba(4,8,22,.5)':'rgba(4,8,22,.87)';c.fillRect(0,0,w,h);
  const cone=(e,Lw,a,sp)=>{const q=toS(e.x,e.y),L=Lw*z/S;const x=q[0]/S,y=q[1]/S;if(x<-L||y<-L||x>w+L||y>h+L)return;c.save();c.translate(x,y);c.rotate(e.angle+CAMROT);const g=c.createRadialGradient(0,0,0,0,0,L);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(.7,'rgba(0,0,0,'+(a*.6).toFixed(3)+')');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.arc(0,0,L,-sp,sp);c.closePath();c.fill();c.restore()};
  if(!fly){c.globalCompositeOperation='destination-out';
    const hole=(wx,wy,r,a)=>{const q=toS(wx,wy),x=q[0]/S,y=q[1]/S,R=r*z/S;if(x<-R||y<-R||x>w+R||y>h+R)return;const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(.55,'rgba(0,0,0,'+(a*.62).toFixed(3)+')');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)};
    hole(p.x,p.y,p.alive?240:420,.93);
    if(p.alive&&!p.veh){const q=toS(p.x,p.y),L=600*z/S;c.save();c.translate(q[0]/S,q[1]/S);c.rotate(p.angle+CAMROT);const g=c.createRadialGradient(0,0,0,0,0,L);g.addColorStop(0,'rgba(0,0,0,.96)');g.addColorStop(.72,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.arc(0,0,L,-.44,.44);c.closePath();c.fill();c.restore()}
    for(const e of ents){if(e===p||!e.alive||e.inPlane||e.air>0)continue;if(e.firedT>1.02)hole(e.x,e.y,170,.85);else if(p.team&&e.team===p.team)hole(e.x,e.y,120,.6);if(e!==p&&lampOn(e)){cone(e,400,.72,.3);hole(e.x,e.y,46,.5)}}
    for(const v of vehs)if(v.alive&&v.drv)hole(v.x+Math.cos(v.a)*130,v.y+Math.sin(v.a)*130,280,.85);
    if(!LOWD)for(const l of LAMPS)hole(l.x,l.y,200,.78);
    for(const f of fires)hole(f.x,f.y,f.r*2.4,.85);
    for(const b of fxBooms)if(TIME-b.t<.6||matchT-b.t<.6)hole(b.x,b.y,b.r*3,.9);
    for(const d of drops)hole(d.x,d.y,170,.55);
    for(const f of FL.list){const k=fk(f);if(k>0)hole(f.x,f.y-f.h*.3,620*k,.92*Math.min(1,k*1.4))}}
  ctx.drawImage(NCV,0,0,VW,VH);
  if(!fly){ctx.fillStyle='rgba(40,70,140,.07)';ctx.fillRect(0,0,VW,VH);
    /* faisceaux visibles : léger halo chaud des lampes, lueur rouge des fusées */
    ctx.save();ctx.globalCompositeOperation='lighter';
    for(const e of ents){if(!lampOn(e))continue;const q=toS(e.x,e.y),L=400*z;if(q[0]<-L||q[1]<-L||q[0]>VW+L||q[1]>VH+L)continue;ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(e.angle+CAMROT);const g=ctx.createRadialGradient(0,0,0,0,0,L);g.addColorStop(0,'rgba(255,236,190,.22)');g.addColorStop(1,'rgba(255,236,190,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,L,-.26,.26);ctx.closePath();ctx.fill();ctx.restore()}
    for(const f of FL.list){const k=fk(f);if(k<=0)continue;const q=toS(f.x,f.y-f.h*.3),R=560*z*k,fl=.85+.15*Math.sin(TIME*23+f.x);const g=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],R);g.addColorStop(0,'rgba(255,90,60,'+(.22*fl).toFixed(3)+')');g.addColorStop(1,'rgba(255,60,40,0)');ctx.fillStyle=g;ctx.fillRect(q[0]-R,q[1]-R,2*R,2*R)}
    ctx.restore()}}
const DUR=16;
function fk(f){const t=matchT-f.t;if(t<0||t>DUR)return 0;return t<.8?t/.8:t>DUR-3?(DUR-t)/3:1}
function launch(){const p=player;const a=Math.random()*TAU,d=520+Math.random()*520;let x=clamp(p.x+Math.cos(a)*d,150,WS-150),y=clamp(p.y+Math.sin(a)*d,150,WS-150);
  FL.list.push({x,y,t:matchT+1.6,h:260,sx:x+rand(-60,60),sy:y+rand(-60,60)});if(FL.list.length>3)FL.list.shift();
  try{if(AC&&stats.sound&&vOK(.4)){const t=AC.currentTime,o=sOut(.3,0);tone(o,t,.12,'square',220,120,.4);tone(o,t+.05,1.4,'sawtooth',900,2400,.08);tone(o,t+1.55,.25,'sine',160,60,.6)}}catch(e){}
  if(!FL.said){FL.said=1;try{sysFeed(SL('🎆 Fusée éclairante : une zone de l\'île s\'illumine','🎆 Flare: part of the island lights up','🎆 شعلة ضوئية: جزء من الجزيرة يضيء'),3,'alert')}catch(e){}}}
function tick(){try{if(game.mode!=='play'||stats.tod!=='night'||!player||!player.alive||player.inPlane||player.air>0)return;if(!FL.next)FL.next=matchT+20;if(matchT>=FL.next){FL.next=matchT+34+Math.random()*24;launch()}
  for(const f of FL.list){const t=matchT-f.t;if(t<-1.6||t>DUR)continue;if(t<0){const u=(t+1.6)/1.6;if(parts.length<540)parts.push({x:f.sx+(f.x-f.sx)*u,y:f.sy+(f.y-f.sy)*u-f.h*u,vx:rand(-6,6),vy:rand(-6,6),l:.9,m:.9,s:rand(3,5),c:'rgba(255,170,120,.6)',g:0,sm:1})}
    else if(parts.length<540&&Math.random()<.7)parts.push({x:f.x+rand(-3,3),y:f.y-f.h*(1-t/DUR)*.6,vx:rand(-4,4)+8,vy:rand(-18,-8),l:rand(2,3),m:3,s:rand(5,9),c:'rgba(200,190,190,.35)',g:-2,sm:1})}}catch(e){}}
setInterval(tick,180);
/* la fusée elle-même : point rouge éblouissant sous son petit parachute, qui descend lentement */
function drawFlares(){if(stats.tod!=='night'||game.mode!=='play'&&game.mode!=='paused')return;for(const f of FL.list){const t=matchT-f.t;if(t<0||t>DUR)continue;const y=f.y-f.h*(1-t/DUR)*.6,x=f.x+Math.sin(t*.9)*12;if(!vis(x,y,80))continue;
  ctx.save();const fl=.8+.2*Math.sin(TIME*31+f.x);const g=ctx.createRadialGradient(x,y,0,x,y,40);g.addColorStop(0,'rgba(255,240,230,'+fl+')');g.addColorStop(.25,'rgba(255,90,60,.65)');g.addColorStop(1,'rgba(255,60,40,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,40,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba(230,230,220,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-9,y-18);ctx.moveTo(x,y);ctx.lineTo(x+9,y-18);ctx.stroke();ctx.fillStyle='rgba(235,235,225,.7)';ctx.beginPath();ctx.ellipse(x,y-19,11,4,0,Math.PI,0);ctx.fill();ctx.restore()}}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{drawFlares()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){FL.list=[];FL.next=0;FL.said=0;return _s.apply(this,arguments)}}
self.SFNL={FL,fk,lampOn};
}
