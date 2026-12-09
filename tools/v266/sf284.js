/* ===== v2.84 — Impacts au sol et dans l'eau, oiseaux posés qui s'envolent, fumée qui dérive au vent ===== */
{
/* 1. balles perdues : gerbe d'eau ou petit nuage de sable là où elles retombent */
{const _u=updateBullets;updateBullets=function(dt){const pre=[];for(const b of bullets)if(b.tr+Math.hypot(b.vx,b.vy)*dt>b.rg)pre.push(b);const r=_u.apply(this,arguments);
  try{for(const b of pre){if(!(b.tr>b.rg)||bullets.includes(b)||!vis(b.x,b.y,30)||parts.length>480)continue;
    if(isWater(b.x,b.y)){parts.push({x:b.x,y:b.y,vx:0,vy:0,l:.7,m:.7,s:8,c:'#fff',g:0,ring:1});puff(b.x,b.y,4,'rgba(235,250,255,.9)',70,.35,2.2)}
    else{puff(b.x,b.y,3,'rgba(196,170,120,.75)',45,.55,4);puff(b.x,b.y,2,'#8a7454',90,.25,1.6)}}}catch(e){}return r}}
/* 2. fumée des grenades qui dérive lentement avec le vent */
{const _s=updateSmokes;updateSmokes=function(dt){try{const d=new Date().getDay(),w=(d===1||d===4)?16:6;for(const s of smokes){s.x+=w*dt*.9;s.y+=w*dt*.35}}catch(e){}return _s.apply(this,arguments)}}
/* 3. petits oiseaux posés au sol qui picorent puis s'envolent au moindre danger */
const GB=[];let gbT=0;
function spawn(){if(GB.length>=24)return;const a=Math.random()*TAU,R=380+Math.random()*420,x=cam.x+Math.cos(a)*R,y=cam.y+Math.sin(a)*R;
  if(x<40||y<40||x>WS-40||y>WS-40||isWater(x,y)||(typeof bldAt==='function'&&bldAt(x,y)))return;const n=3+Math.floor(Math.random()*4);
  for(let i=0;i<n;i++)GB.push({x:x+rand(-26,26),y:y+rand(-26,26),h:Math.random()*TAU,st:0,z:0,ph:Math.random()*TAU,hop:Math.random()*2,vx:0,vy:0,c:Math.random()<.5?'#7a6650':'#5e5246'})}
function scare(b,fx,fy){if(b.st)return;b.st=1;const a=Math.atan2(b.y-fy,b.x-fx)+rand(-.6,.6);b.h=a;const v=rand(170,240);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v}
function upd(dt){gbT-=dt;if(gbT<=0){gbT=1.2;spawn()}
  const thr=[];for(const e of ents)if(e.alive&&!e.inPlane&&!(e.air>0))thr.push(e);
  for(let i=GB.length-1;i>=0;i--){const b=GB[i];
    if(!b.st){b.hop-=dt;if(b.hop<=0){b.hop=rand(.4,2.2);b.h+=rand(-1.2,1.2);b.x+=Math.cos(b.h)*rand(2,6);b.y+=Math.sin(b.h)*rand(2,6)}
      for(const e of thr){const dx=e.x-b.x,dy=e.y-b.y,d2=dx*dx+dy*dy;if(d2<(e.veh?190:95)**2||(e.firedT>1.1&&d2<420*420)){scare(b,e.x,e.y);for(const o of GB)if(o!==b&&Math.abs(o.x-b.x)<70&&Math.abs(o.y-b.y)<70)scare(o,e.x,e.y);break}}}
    else{b.z=Math.min(160,b.z+dt*110);b.x+=b.vx*dt;b.y+=b.vy*dt;b.h+=Math.sin(b.ph*.3)*dt*.6;b.ph+=dt*26;const v=Math.hypot(b.vx,b.vy);b.vx=Math.cos(b.h)*v;b.vy=Math.sin(b.h)*v}
    if(Math.hypot(b.x-cam.x,b.y-cam.y)>1500)GB.splice(i,1)}}
function body(b,s){ctx.save();ctx.translate(b.x,b.y-b.z*.35);ctx.rotate(b.h);ctx.fillStyle=b.c;
  if(b.st){const f=Math.sin(b.ph),W=6*s*(.45+Math.abs(f)*.55);ctx.beginPath();ctx.moveTo(-1.5*s,0);ctx.quadraticCurveTo(-.5*s,-W,1.5*s,-W*.9);ctx.lineTo(.6*s,0);ctx.quadraticCurveTo(-.5*s,W,1.5*s,W*.9);ctx.lineTo(-1.5*s,0);ctx.fill()}
  ctx.beginPath();ctx.ellipse(0,0,3.2*s,1.7*s,0,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(2.8*s,0,1.3*s,0,TAU);ctx.fill();ctx.fillStyle='#d9a441';ctx.fillRect(3.9*s,-.35*s,1.1*s,.7*s);ctx.restore()}
function drawGround(){for(const b of GB){if(b.st||!vis(b.x,b.y,20))continue;ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(b.x+1,b.y+1.5,4.4,2.3,b.h,0,TAU);ctx.fill();
  const peck=Math.sin(TIME*7+b.ph)>.6?.8:0;ctx.save();ctx.translate(Math.cos(b.h)*peck,Math.sin(b.h)*peck);body(b,1.6);ctx.restore()}}
function drawAir(){for(const b of GB){if(!b.st||!vis(b.x,b.y,90))continue;ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.ellipse(b.x+b.z*.3,b.y+b.z*.45,3.4,1.8,b.h,0,TAU);ctx.fill();body(b,1.7)}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{if(!LOWD&&game.mode==='play'){upd(Math.min(.1,Math.max(0,TIME-(GB._t||TIME))));GB._t=TIME;drawGround()}}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{if(!LOWD&&game.mode==='play')drawAir()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){GB.length=0;return _s.apply(this,arguments)}}
}
