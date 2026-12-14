/* ===== v3.25 — Reliques de Carthage cachées sur l'île (collection) + éclats de mur qui restent au sol ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
{const _s=startMatch;startMatch=function(){DB.length=0;RL.list=[];RL.got=0;RL.hint=0;setTimeout(()=>{try{place()}catch(e){}},600);return _s.apply(this,arguments)}}
/* ---------- 1. RELIQUES DE CARTHAGE ---------- */
const RL={list:[],got:0,hint:0};
const bp=(L)=>{try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.3,0),t=AC.currentTime;for(const[d,du,ty,f0,f1,v]of L)tone(o,t+d,du,ty,f0,f1,v)}}catch(e){}};
const KN=[[SL('Amphore punique','Punic amphora','جرّة بونيقية'),'amph'],[SL('Pièces de Carthage','Coins of Carthage','قطع نقدية قرطاجية'),'coin'],[SL('Fragment de mosaïque','Mosaic fragment','قطعة فسيفساء'),'mosa']];
function place(){if(!WS||MDcur&&MDcur.nostat)return;RL.list=[];let tries=0;while(RL.list.length<3&&tries++<400){const x=WS*(.08+Math.random()*.84),y=WS*(.08+Math.random()*.84);
    if(isWater(x,y)||bldAt(x,y)||bldAt(x+20,y)||bldAt(x-20,y)||(typeof nearRoad==='function'&&nearRoad(x,y,40)))continue;if(RL.list.some(r=>Math.hypot(r.x-x,r.y-y)<WS*.2))continue;
    let bad=false;for(const t of trees||[]){if(Math.abs(t.x-x)<(t.r||20)+10&&Math.abs(t.y-y)<(t.r||20)+10){bad=true;break}}if(bad)continue;
    const k=RL.list.length;RL.list.push({x,y,k:KN[k][1],n:KN[k][0],r:Math.random()*TAU,on:1})}}
function art(k){
    if(k==='amph'){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(3,3,13,6.5,0,0,TAU);ctx.fill();const g=ctx.createLinearGradient(0,-7,0,7);g.addColorStop(0,'#d98a58');g.addColorStop(.5,'#b9653a');g.addColorStop(1,'#7c3f22');ctx.fillStyle=g;
      ctx.beginPath();ctx.moveTo(-13,0);ctx.quadraticCurveTo(-11,-7,0,-6.5);ctx.quadraticCurveTo(9,-6,11,-2.6);ctx.lineTo(16,-2);ctx.lineTo(16,2);ctx.lineTo(11,2.6);ctx.quadraticCurveTo(9,6,0,6.5);ctx.quadraticCurveTo(-11,7,-13,0);ctx.fill();
      ctx.strokeStyle='#7c3f22';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(11,-4.5,2.6,Math.PI,TAU*.95);ctx.moveTo(13.6,4.5);ctx.arc(11,4.5,2.6,0,Math.PI*.95);ctx.stroke();
      ctx.fillStyle='#3d1e10';ctx.beginPath();ctx.ellipse(16.4,0,1,2,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(60,30,15,.6)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-6,-5);ctx.lineTo(-3,-1);ctx.lineTo(-5,3);ctx.stroke();
      ctx.fillStyle='rgba(225,200,150,.9)';ctx.beginPath();ctx.ellipse(-10,2,6,4.5,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,230,190,.35)';ctx.fillRect(-6,-5,10,1.8)}
    else if(k==='coin'){for(let i=0;i<9;i++){const a=i*2.4,r=i?3+i*.9:0,x=Math.cos(a)*r,y=Math.sin(a)*r*.8;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x+1.4,y+1.4,3.4,3,0,0,TAU);ctx.fill();
        const g=ctx.createRadialGradient(x-1,y-1,0,x,y,3.6);g.addColorStop(0,'#fff1a8');g.addColorStop(.6,'#d9a520');g.addColorStop(1,'#8a6208');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,3.4,3,a,0,TAU);ctx.fill();ctx.strokeStyle='rgba(110,75,5,.7)';ctx.lineWidth=.5;ctx.beginPath();ctx.arc(x,y,1.6,0,TAU);ctx.stroke()}}
    else{ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(-9,-7,20,16);ctx.fillStyle='#e6dcc6';ctx.beginPath();ctx.moveTo(-11,-9);ctx.lineTo(9,-8);ctx.lineTo(10,7);ctx.lineTo(-3,10);ctx.lineTo(-11,4);ctx.closePath();ctx.fill();
      const C=['#2f5e8c','#b23a2a','#d9a520','#f2ece0','#3d7a4a','#1d1d1d'];for(let y=-8;y<9;y+=2.6)for(let x=-10;x<9;x+=2.6){if(x>9-(y>4?(y-4)*1.6:0)||(y>4&&x<-11+(y-4)*1.4))continue;const r=Math.hypot(x,y),c=r<4?C[1]:r<6.5?C[2]:((x*7+y*3)|0)%5===0?C[0]:C[3];ctx.fillStyle=c;ctx.fillRect(x,y,2.2,2.2)}
      ctx.strokeStyle='rgba(80,60,40,.5)';ctx.lineWidth=.6;ctx.stroke()}}
self.SFREL={art,RL};
function relics(){if(!RL.list.length||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night';
  for(const R of RL.list){if(!R.on||!vis(R.x,R.y,60))continue;const d=player?Math.hypot(player.x-R.x,player.y-R.y):999;ctx.save();ctx.translate(R.x,R.y);ctx.scale(1.6,1.6);
    /* petit monticule de sable creusé */
    ctx.fillStyle='rgba(120,90,55,.28)';ctx.beginPath();ctx.ellipse(0,2,22,15,R.r,0,TAU);ctx.fill();ctx.fillStyle='rgba(225,200,150,.35)';ctx.beginPath();ctx.ellipse(-3,-2,17,11,R.r,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(90,65,40,.35)';ctx.lineWidth=1;for(let i=0;i<5;i++){const a=R.r+i*1.3;ctx.beginPath();ctx.moveTo(Math.cos(a)*14,Math.sin(a)*10);ctx.lineTo(Math.cos(a)*20,Math.sin(a)*14);ctx.stroke()}
    ctx.rotate(R.r);
    art(R.k);
    ctx.restore();
    /* éclat de lumière + anneau doré quand on est proche */
    const gl=Math.max(0,Math.sin(TIME*2.2+R.r*5));if(!night&&gl>.75){const a=(gl-.75)*4;ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,240,180,'+(a*.9)+')';ctx.beginPath();ctx.ellipse(R.x+4,R.y-3,9*a,1.2,0,0,TAU);ctx.ellipse(R.x+4,R.y-3,1.2,9*a,0,0,TAU);ctx.fill();ctx.restore()}
    if(d<200){const p=.5+.5*Math.sin(TIME*4);ctx.strokeStyle='rgba(255,205,60,'+(Math.min(1,(1-d/200)*1.6)*(.55+.45*p))+')';ctx.lineWidth=3;ctx.setLineDash([4,4]);ctx.lineDashOffset=-TIME*12;ctx.beginPath();ctx.arc(R.x,R.y,40+p*5,0,TAU);ctx.stroke();ctx.setLineDash([])}}}
function relTick(){if(game.mode!=='play'||!player||!player.alive||!RL.list.length)return;
  if(!RL.hint&&matchT>12&&!player.inPlane&&!(player.air>0)){RL.hint=1;sysFeed('🏺 '+SL('3 reliques de Carthage sont cachées sur l\'île · trouve-les','3 relics of Carthage are hidden on the island · find them','3 آثار قرطاجية مخبّية في الجزيرة · لقاها'),5,'tip')}
  for(const R of RL.list){if(!R.on)continue;const d=Math.hypot(player.x-R.x,player.y-R.y);
    if(d<140&&!R.near){R.near=1;sysFeed('✨ '+SL('Quelque chose brille dans le sable…','Something glints in the sand…','حاجة تلمع في الرمل…'),2.5,'tip')}
    if(d<34){R.on=0;RL.got++;stats.relics=(stats.relics||0)+1;stats.relicK=stats.relicK||{};stats.relicK[R.k]=(stats.relicK[R.k]||0)+1;try{self.SFREL.onGet&&self.SFREL.onGet(R)}catch(e){}let xp=60;if(RL.got===3)xp+=150;if(!(MDcur&&MDcur.nostat))addXp(xp);else saveStats();
      sysFeed('🏺 '+R.n+' · +60 XP · '+SL('Collection','Collection','المجموعة')+' : '+stats.relics,4,'tip');if(RL.got===3)setTimeout(()=>sysFeed('🏛️ '+SL('ARCHÉOLOGUE ! Les 3 reliques · +150 XP','ARCHAEOLOGIST! All 3 relics · +150 XP','عالم آثار! الـ3 آثار · +150 XP'),4,'tip'),900);
      bp([[0,.09,'triangle',523,523,.35],[.1,.09,'triangle',784,784,.35],[.2,.25,'sine',1047,1047,.3]]);try{buzz(30)}catch(e){}
      for(let i=0;i<22;i++){const a=Math.random()*TAU,s=40+Math.random()*90;parts.push({x:R.x,y:R.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.8,m:.8,s:2.2,c:i%3?'#f5c542':'#fff3b0',g:-20})}}}}
setInterval(()=>{try{relTick()}catch(e){}},120);
/* ---------- 2. ÉCLATS DE MUR / PIERRE / BOIS QUI RESTENT AU SOL ---------- */
const DB=[];
const PAL={wall:['#ece3cf','#d9ccb0','#c9b994','#b5653f'],rock:['#8e8a84','#6f6b66','#a7a39c'],crate:['#9a6a38','#7c522a','#c08a52'],cont:['#b0413e','#3d6f8f','#9aa0a6']};
{const _u=updateBullets;updateBullets=function(){const r=_u.apply(this,arguments);try{if(!LOWD)for(let i=fxImpacts.length-1;i>=0;i--){const q=fxImpacts[i];if(q._db)break;q._db=1;const pal=PAL[q.k];if(!pal||!vis(q.x,q.y,300))continue;
    const n=q.k==='cont'?2:3+(Math.random()*3|0);for(let j=0;j<n;j++){const a=q.a+Math.PI+(Math.random()-.5)*1.9,d=6+Math.random()*22;
      DB.push({x0:q.x,y0:q.y,x:q.x+Math.cos(a)*d,y:q.y+Math.sin(a)*d,t:matchT,r:Math.random()*TAU,s:q.k==='cont'?1.3:1.6+Math.random()*1.8,c:pal[(Math.random()*pal.length)|0],k:q.k})}
    DB.push({x0:q.x,y0:q.y,x:q.x+Math.cos(q.a+Math.PI)*7,y:q.y+Math.sin(q.a+Math.PI)*7,t:matchT,dust:1,k:q.k,r:0,s:5+Math.random()*3});
    while(DB.length>360)DB.shift()}}catch(e){}return r}}
function debris(){if(!DB.length||LOWD)return;ctx.save();
  for(let i=DB.length-1;i>=0;i--){const d=DB[i],age=matchT-d.t;if(age>70){DB.splice(i,1);continue}if(!vis(d.x,d.y,20))continue;const f=Math.min(1,(70-age)/10);
    if(d.dust){if(d.k==='cont')continue;ctx.globalAlpha=.22*f;ctx.fillStyle=d.k==='wall'?'#efe6d2':d.k==='crate'?'#b48a5a':'#a9a49c';ctx.beginPath();ctx.ellipse(d.x,d.y,d.s*1.3,d.s,d.r,0,TAU);ctx.fill();continue}
    const u=Math.min(1,age/.28),x=d.x0+(d.x-d.x0)*u,y=d.y0+(d.y-d.y0)*u-Math.sin(u*Math.PI)*6,rr=d.r+(1-u)*8;
    ctx.globalAlpha=f;ctx.save();ctx.translate(x,y);ctx.rotate(rr);
    ctx.fillStyle='rgba(0,0,0,.28)';if(d.k==='crate'){ctx.fillRect(-d.s*1.8+.8,-.5+.8,d.s*3.6,1.1)}else{ctx.beginPath();ctx.moveTo(-d.s+.8,-d.s*.6+.8);ctx.lineTo(d.s+.8,-d.s*.3+.8);ctx.lineTo(d.s*.6+.8,d.s*.7+.8);ctx.lineTo(-d.s*.7+.8,d.s*.5+.8);ctx.closePath();ctx.fill()}
    ctx.fillStyle=d.c;if(d.k==='crate'){ctx.fillRect(-d.s*1.8,-.6,d.s*3.6,1.2)}else{ctx.beginPath();ctx.moveTo(-d.s,-d.s*.6);ctx.lineTo(d.s,-d.s*.3);ctx.lineTo(d.s*.6,d.s*.7);ctx.lineTo(-d.s*.7,d.s*.5);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(-d.s*.6,-d.s*.5,d.s*.8,d.s*.3)}
    ctx.restore()}
  ctx.restore()}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{debris();relics()}catch(e){}return r}}
}
