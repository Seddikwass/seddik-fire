/* ===== v3.38 — Bots plus humains (ils balaient du regard quand ils sont au calme) + troupeau de chèvres avec son berger qui fuit aux coups de feu ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* ---------- 1. LES BOTS REGARDENT AUTOUR D'EUX ---------- */
{const _d=drawEnt;drawEnt=function(e){if(!e||!e.bot||!e.alive||!e.ai||e.ai.target||e.inPlane||e.air>0||e.veh||(e.firedT||0)>.3||e.reloadT>0)return _d.apply(this,arguments);
  const mv=(e._ws||0)>.3,id=(e.x0||e.id||0)*.37+(e.name?e.name.length:3);let off=mv?Math.sin(TIME*.9+id)*.28:Math.sin(TIME*.55+id)*.85+Math.sin(TIME*1.7+id*2)*.15;
  e._lk=(e._lk||0)+(off-(e._lk||0))*.08;const a=e.angle;e.angle=a+e._lk;try{return _d.apply(this,arguments)}finally{e.angle=a}}}
/* ---------- 2. TROUPEAU DE CHÈVRES ---------- */
const HB={on:0,x:0,y:0,a:0,g:[],sh:null,scare:0,t:0,chk:0,said:0};
const GC=[['#f1ece2','#d8cfbd'],['#2a2522','#151210'],['#8a5a35','#5e3a20'],['#f1ece2','#2a2522'],['#b98b5c','#8a6040']];
const okG=(x,y)=>!isWater(x,y)&&!bldAt(x,y)&&!(sandy&&sandy(x,y))&&!(typeof nearRoad==='function'&&nearRoad(x,y,20))&&MAP.st!=='sahara'&&MAP.st!=='city';
function spawnHerd(){if(MAP&&MAP.bare)return;if(HB.on||game.mode!=='play'||TIME<HB.chk||!player)return;HB.chk=TIME+10;if(Math.random()>.07)return;
  for(let t=0;t<16;t++){const a=Math.random()*TAU,r=480+Math.random()*260,x=player.x+Math.cos(a)*r*1.5,y=player.y+Math.sin(a)*r;if(x<100||y<100||x>WS-100||y>WS-100||!okG(x,y)||vis(x,y,-40))continue;
    HB.on=1;HB.x=x;HB.y=y;HB.a=Math.atan2(player.y-y,player.x-x)+(Math.random()-.5)*2.4;HB.scare=0;HB.t=TIME;HB.g=[];const n=3+(Math.random()*3|0);
    for(let i=0;i<n;i++)HB.g.push({x:x+rand(-50,50),y:y+rand(-40,40),a:HB.a,c:GC[(Math.random()*GC.length)|0],sp:0,ph:Math.random()*6,st:0,t:0,kid:Math.random()<.25});
    HB.sh={x:x-Math.cos(HB.a)*70,y:y-Math.sin(HB.a)*70,a:HB.a,ph:0,sp:0};return}}
function updHerd(dt){if(!HB.on||game.mode!=='play')return;let thr=null;for(const e of ents){if(!e.alive||e.inPlane||e.air>0)continue;const d=Math.hypot(e.x-HB.x,e.y-HB.y);if((e.firedT>1.1&&d<600)||d<(e.veh?220:120)){thr=e;break}}
  if(thr&&!HB.scare){HB.scare=1;HB.a=Math.atan2(HB.y-thr.y,HB.x-thr.x);if(!HB.said&&player&&player.alive&&Math.hypot(player.x-HB.x,player.y-HB.y)<700){HB.said=1;bleat(1)}}
  const sp=HB.scare?140:14;let nx=HB.x+Math.cos(HB.a)*sp*dt,ny=HB.y+Math.sin(HB.a)*sp*dt;if(!okG(nx,ny)){HB.a+=Math.PI*(.5+Math.random()*.5);nx=HB.x;ny=HB.y}HB.x=nx;HB.y=ny;if(!HB.scare&&Math.random()<dt*.15)HB.a+=(Math.random()-.5)*.8;
  for(const g of HB.g){const dx=HB.x-g.x,dy=HB.y-g.y,d=Math.hypot(dx,dy);if(HB.scare){g.a=Math.atan2(dy,dx)*.3+HB.a*.7+(Math.random()-.5)*.3;g.sp=150+Math.random()*40}
      else if(TIME>g.t){g.st=Math.random()<.45?1:0;g.t=TIME+1+Math.random()*3;g.a=d>55?Math.atan2(dy,dx)+(Math.random()-.5)*.6:g.a+(Math.random()-.5)*1.6;g.sp=g.st?22+Math.random()*12:0}
      const gx=g.x+Math.cos(g.a)*g.sp*dt,gy=g.y+Math.sin(g.a)*g.sp*dt;if(!isWater(gx,gy)&&!bldAt(gx,gy)){g.x=gx;g.y=gy}g.ph+=dt*g.sp*.25}
  const s=HB.sh;if(s){const tx=HB.x-Math.cos(HB.a)*(HB.scare?20:70),ty=HB.y-Math.sin(HB.a)*(HB.scare?20:70),d=Math.hypot(tx-s.x,ty-s.y);s.sp=d>8?Math.min(HB.scare?170:30,d*2):0;if(s.sp){s.a=Math.atan2(ty-s.y,tx-s.x);s.x+=Math.cos(s.a)*s.sp*dt;s.y+=Math.sin(s.a)*s.sp*dt;s.ph+=dt*s.sp*.2}}
  if(!vis(HB.x,HB.y,1300)||(HB.scare&&!vis(HB.x,HB.y,200)&&TIME-HB.t>20)){HB.on=0;HB.said=0}
  if(!HB.scare&&Math.random()<dt*.12&&player&&Math.hypot(player.x-HB.x,player.y-HB.y)<500)bleat(0)}
function bleat(scared){try{if(!(AC&&stats.sound&&vOK(.4)))return;const o=sOut(.25,0),t=AC.currentTime,f=scared?520:420+Math.random()*80;for(let i=0;i<(scared?3:1);i++){const d=i*.28;tone(o,t+d,.32,'sawtooth',f,f*.82,.08);tone(o,t+d+.02,.3,'sine',f*1.5,f*1.2,.05)}}catch(e){}}
function goat(g){const m=g.sp>0,s=g.kid?1:1.5,B=g.c[0],D=g.c[1];ctx.save();ctx.translate(g.x,g.y);ctx.rotate(g.a);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(2,2.5,11,6,0,0,TAU);ctx.fill();
  ctx.fillStyle=D;for(const[lx,ly,k]of[[6,-3.5,1],[6,3.5,-1],[-6,-3.5,-1],[-6,3.5,1]]){const w=m?Math.sin(g.ph+k)*2.4:0;ctx.beginPath();ctx.ellipse(lx+w,ly*1.15,1.6,1.2,0,0,TAU);ctx.fill()}
  const gr=ctx.createLinearGradient(0,-5,0,5);gr.addColorStop(0,B);gr.addColorStop(1,D);ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(0,0,10,5,0,0,TAU);ctx.fill();
  if(g.c===GC[3]){ctx.fillStyle=D;ctx.beginPath();ctx.ellipse(-3,1,4,3,0,0,TAU);ctx.fill()}
  ctx.fillStyle=D;ctx.beginPath();ctx.ellipse(-10.5,0,2,1.2,(m?Math.sin(g.ph*2):Math.sin(TIME*6+g.ph))*.4,0,TAU);ctx.fill();
  const hb=m?0:Math.sin(TIME*1.3+g.ph)*.35;ctx.save();ctx.translate(9,0);ctx.rotate(hb);ctx.fillStyle=B;ctx.beginPath();ctx.ellipse(3.5,0,4.2,2.6,0,0,TAU);ctx.fill();ctx.fillStyle=D;ctx.beginPath();ctx.ellipse(7,0,1.6,1.4,0,0,TAU);ctx.fill();
  ctx.fillStyle=D;for(const k of[-1,1]){ctx.beginPath();ctx.ellipse(2.5,k*3.4,2.4,1,k*.6,0,TAU);ctx.fill()}
  if(!g.kid){ctx.strokeStyle='#6b5a44';ctx.lineWidth=1.3;ctx.lineCap='round';for(const k of[-1,1]){ctx.beginPath();ctx.moveTo(3,k*1.2);ctx.quadraticCurveTo(-.5,k*2.8,-2.4,k*1.8);ctx.stroke()}}ctx.restore();ctx.restore()}
function shepherd(s){const m=s.sp>0,ph=s.ph;ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.scale(1.3,1.3);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(2,3,10,8,0,0,TAU);ctx.fill();
  if(m){ctx.fillStyle='#3a2a1c';for(const k of[-1,1]){ctx.beginPath();ctx.ellipse(Math.sin(ph)*k*4,k*3.2,2.4,1.6,0,0,TAU);ctx.fill()}}
  const g=ctx.createRadialGradient(-2,-2,1,0,0,10);g.addColorStop(0,'#a8875c');g.addColorStop(1,'#6e5634');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,7.5,9.5,0,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba(60,40,20,.5)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-6,-4);ctx.lineTo(5,-3);ctx.moveTo(-6,4);ctx.lineTo(5,3);ctx.stroke();
  ctx.fillStyle='#e9e2d0';ctx.beginPath();ctx.arc(1,0,4.4,0,TAU);ctx.fill();ctx.fillStyle='#c33';ctx.beginPath();ctx.arc(1,0,2.6,0,TAU);ctx.fill();
  ctx.strokeStyle='#5b3d20';ctx.lineWidth=1.6;ctx.lineCap='round';const st=m?Math.sin(ph)*3:0;ctx.beginPath();ctx.moveTo(3,8);ctx.lineTo(18+st,10);ctx.stroke();ctx.beginPath();ctx.arc(19+st,8.5,1.8,0,Math.PI*1.3);ctx.stroke();ctx.restore()}
function herd(){if(!HB.on||LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;for(const g of HB.g)if(vis(g.x,g.y,20))goat(g);if(HB.sh&&vis(HB.sh.x,HB.sh.y,20))shepherd(HB.sh);
  if(HB.scare&&!LOWD&&Math.random()<.35){const g=HB.g[(Math.random()*HB.g.length)|0];if(g&&vis(g.x,g.y,30))puff(g.x,g.y,1,'rgba(200,180,140,.55)',30,.6,5,0)}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{spawnHerd();updHerd(dt)}catch(e){}return r}}
{const _sc=drawScorches;drawScorches=function(){const r=_sc.apply(this,arguments);try{herd()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){HB.on=0;HB.said=0;HB.chk=0;return _s.apply(this,arguments)}}
}
