/* ===== v3.10 — Arbres secoués par l'orage, feuilles arrachées par le vent, pigeons sur les toits ===== */
{
const wet=()=>document.body.classList.contains('sfRain');
let WA=.5;
/* ---------- 1. RAFALES D'ORAGE : les arbres et palmiers plient fort, par à-coups ---------- */
{const _t=treeOff;treeOff=function(t){const o=_t.apply(this,arguments);try{if(!wet()||reduceMotion||game.mode==='lobby')return o;const g=.55+.45*Math.sin(TIME*1.3+t.x*.004)*Math.sin(TIME*.37+t.y*.003),amp=(t.k==='palm'?9:t.k==='pine'?4:6)*Math.max(0,g)+Math.sin(TIME*7+t.x)*1.2;
  return[o[0]+Math.cos(WA)*amp,o[1]+Math.sin(WA)*amp]}catch(e){return o}}}
/* ---------- 2. FEUILLES ARRACHÉES QUI TOURBILLONNENT DANS LE VENT D'ORAGE ---------- */
const LF=[];
function leaves(dt){if(!wet()||LOWD||(game.mode!=='play'&&game.mode!=='paused')){LF.length=0;return}const max=MOBF?40:70;
  if(game.mode==='play'&&LF.length<max)for(let i=0;i<3;i++){const t=trees[Math.floor(Math.random()*trees.length)];if(!t||!vis(t.x,t.y,120))continue;LF.push({x:t.x+(Math.random()-.5)*t.r,y:t.y+(Math.random()-.5)*t.r,vx:0,vy:0,r:Math.random()*TAU,s:2.2+Math.random()*2.2,c:t.k==='palm'?(Math.random()<.5?'#6f8f3a':'#a3a04a'):(Math.random()<.6?'#5c8a33':'#9a7a34'),t:0,life:3+Math.random()*3,fl:Math.random()*TAU})}
  ctx.save();for(let i=LF.length-1;i>=0;i--){const l=LF[i];l.t+=dt;if(l.t>l.life){LF.splice(i,1);continue}const w=160+60*Math.sin(TIME*1.7+i);l.vx+=(Math.cos(WA)*w-l.vx)*dt*1.5+Math.sin(TIME*6+i)*20*dt;l.vy+=(Math.sin(WA)*w-l.vy)*dt*1.5+Math.cos(TIME*5+i)*20*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;l.r+=dt*(6+i%5);
    if(!vis(l.x,l.y,10))continue;const fl=Math.abs(Math.sin(l.r*.7+l.fl));ctx.globalAlpha=Math.min(1,(l.life-l.t)/.6);ctx.save();ctx.translate(l.x,l.y);ctx.rotate(l.r);ctx.scale(1,.3+fl*.7);ctx.fillStyle=l.c;ctx.beginPath();ctx.ellipse(0,0,l.s*1.4,l.s*.7,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(40,50,20,.5)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(-l.s*1.3,0);ctx.lineTo(l.s*1.3,0);ctx.stroke();ctx.restore()}
  ctx.globalAlpha=1;ctx.restore()}
/* ---------- 3. PIGEONS POSÉS SUR LES TOITS : ils s'envolent tous au premier coup de feu ---------- */
const PG={key:'',groups:[],fly:[]};
function pgScan(){const key=(MAP&&MAP.id)+':'+WS+':'+blds.length;if(PG.key===key)return;PG.key=key;PG.groups=[];PG.fly=[];
  for(const b of blds){if(b.w<70||b.h<60)continue;const h=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;if(h%10>3)continue;const n=2+h%4,side=(h>>>5)%4,birds=[];
    for(let i=0;i<n;i++){const u=.2+.6*(((h>>>(8+i*3))%100)/100)+i*.04;let x,y,a;if(side===0){x=b.x+b.w*u;y=b.y+8;a=Math.PI/2}else if(side===1){x=b.x+b.w-8;y=b.y+b.h*u;a=Math.PI}else if(side===2){x=b.x+b.w*u;y=b.y+b.h-8;a=-Math.PI/2}else{x=b.x+8;y=b.y+b.h*u;a=0}
      birds.push({x,y,a:a+(Math.random()-.5)*.8,c:['#8e9aa6','#a0a8b0','#6f7a86','#b8b0a2'][i%4],pk:Math.random()*6})}
    PG.groups.push({b,birds,away:0})}}
function pigeons(dt){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;try{pgScan()}catch(e){return}const night=stats.tod==='night';
  for(const g of PG.groups){const b=g.b;if(g.away>matchT)continue;const cx=b.x+b.w/2,cy=b.y+b.h/2;if(!vis(cx,cy,Math.max(b.w,b.h)))continue;
    let scare=false;for(const e of ents){if(!e.alive||e.inPlane)continue;const d2=(e.x-cx)**2+(e.y-cy)**2;if((e.firedT>1.15&&d2<420*420)||(d2<70*70&&!(e.air>0))){scare=true;break}}if(!scare)scare=fxBooms.some(q=>matchT-q.t<1&&(q.x-cx)**2+(q.y-cy)**2<600*600);
    if(scare&&game.mode==='play'){g.away=matchT+40+Math.random()*30;const _h=b.fh||FH,_sc=1+PK*_h;for(const p of g.birds){const a=Math.random()*TAU;PG.fly.push({x:cam.x+(p.x-cam.x)*_sc,y:cam.y+(p.y-cam.y)*_sc+PTY*_h,vx:Math.cos(a)*150,vy:Math.sin(a)*150,c:p.c,t:0})}continue}
    if(b.al!=null&&b.al<.6)continue;
    ctx.save();const _h=b.fh||FH,_sc=1+PK*_h;ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc);for(const p of g.birds){const bob=Math.sin(TIME*2+p.pk)*.6,peck=Math.sin(TIME*1.1+p.pk)>.85?1.6:0;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a+Math.sin(TIME*.4+p.pk)*.25);ctx.scale(1.6,1.6);
      ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(1.5,2,4,2.6,0,0,TAU);ctx.fill();ctx.fillStyle=night?'#4a5058':p.c;ctx.beginPath();ctx.ellipse(0,bob*.2,4.2,2.7,0,0,TAU);ctx.fill();
      ctx.fillStyle=night?'#3c4148':'#5b6670';ctx.beginPath();ctx.ellipse(-2.6,0,1.8,2.2,0,0,TAU);ctx.fill();ctx.fillStyle=night?'#4a5058':'#7d8a95';ctx.beginPath();ctx.arc(3.4+peck,0,1.8,0,TAU);ctx.fill();ctx.fillStyle='rgba(120,200,160,.55)';ctx.beginPath();ctx.arc(2.4,0,1.1,0,TAU);ctx.fill();ctx.fillStyle='#d9a35a';ctx.fillRect(5+peck,-.4,1.2,.8);ctx.restore()}ctx.restore()}
  for(let i=PG.fly.length-1;i>=0;i--){const f=PG.fly[i];f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1+dt*.4;f.vy*=1+dt*.4;if(f.t>3){PG.fly.splice(i,1);continue}if(!vis(f.x,f.y,20))continue;const w=Math.sin(f.t*28)*4,a=Math.atan2(f.vy,f.vx),sc=1.6+f.t*.4;
    ctx.save();ctx.translate(f.x+f.t*8,f.y+f.t*10);ctx.fillStyle='rgba(0,0,0,'+(.15/(1+f.t)).toFixed(3)+')';ctx.beginPath();ctx.ellipse(0,0,4,2.5,a,0,TAU);ctx.fill();ctx.restore();
    ctx.save();ctx.translate(f.x,f.y);ctx.rotate(a);ctx.scale(sc,sc);ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(0,0,4,2.3,0,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(-1,0);ctx.lineTo(-2,-5-w);ctx.lineTo(2,-1);ctx.moveTo(-1,0);ctx.lineTo(-2,5+w);ctx.lineTo(2,1);ctx.fill();ctx.restore()}}
let LT=0;
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);const dt=clamp(TIME-(LT||TIME),0,.1);LT=TIME;try{pigeons(dt)}catch(e){}try{leaves(dt)}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){WA=Math.random()*TAU;LF.length=0;PG.key='';return _s.apply(this,arguments)}}
}
