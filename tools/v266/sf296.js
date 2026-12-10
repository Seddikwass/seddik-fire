/* ===== v2.96 — Largage doré et dernier cercle ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const AL=()=>{let n=0;for(const e of ents)if(e.alive)n++;return n};
const G={st:0,at:0,tx:0,ty:0,d:null,w:null,ph:-1,bT:0,its:[]};
const FC={on:0,nb:0,beat:0,lb:0,rv:0,revT:0,said:0,fc:0};
const forced=/[?&]or=1/.test(location.search);
function fan(){try{if(!AC||!stats.sound||!vOK(1))return;const t=AC.currentTime,o=sOut(.45,0);[523,659,784,1046].forEach((f,i)=>tone(o,t+i*.11,.35,'triangle',f,f,.55));tone(o,t+.44,.7,'sine',1568,1568,.35)}catch(e){}}
/* ---------- 1. LARGAGE DORÉ ---------- */
function goldLoot(d){puff(d.x,d.y,22,'rgba(255,214,110,.9)',190,1,9);const add=(o,dx,dy)=>{const k=Math.hypot(dx,dy)||1,m=(k+34)/k;const it=addItem(o,d.x+dx*m,d.y+dy*m);it.gold=1;G.its.push(it);return it};
  G.w=add({k:'w',type:'awm',mag:WEAP.awm.mag},-14,-10);add({k:'w',type:'m4',mag:WEAP.m4.mag},14,-16);
  add({k:'a',type:'mag',n:5},-20,6);add({k:'a',type:'mag',n:5},20,4);add({k:'a',type:'556',n:30},2,-26);
  add({k:'v',lvl:3},-10,18);add({k:'h',lvl:3},10,18);add({k:'m',type:'medkit'},0,26);add({k:'m',type:'medkit'},-24,-22);add({k:'g',type:'frag',n:2},24,-24);
  try{if(player&&player.alive)sysFeed(SL('⭐ Le largage doré est au sol ! Suis la fumée dorée','⭐ The golden drop has landed! Follow the golden smoke','⭐ الصندوق الذهبي نزل! اتبع الدخان الذهبي'),3.2,'alert')}catch(e){}}
{const _l=landDrop;landDrop=function(d){if(G.st>=2&&!G.d&&Math.abs(d.x-G.tx)<2&&Math.abs(d.y-G.ty)<2){G.d=d;d.gold=1;G.st=3;try{goldLoot(d)}catch(e){}return}return _l.apply(this,arguments)}}
function launch(){spawnAirdrop();if(!dplane)return;dplane.gold=1;G.tx=dplane.tx;G.ty=dplane.ty;G.st=2;fan();try{buzz&&buzz([40,60,40,60,80])}catch(e){}
  try{sysFeed(SL('⭐ LARGAGE DORÉ en approche : arme légendaire à bord !','⭐ GOLDEN DROP incoming: legendary weapon on board!','⭐ صندوق ذهبي قادم: سلاح أسطوري!'),3.4,'alert')}catch(e){}}
/* des soldats proches partent aussi chercher l'or */
function lure(){let c=[];for(const b of ents){if(!b.bot||!b.alive||b.inPlane||b.air>0||b.veh||!b.ai||b.ai.target||b.ai.mode==='zone')continue;const q=Math.hypot(b.x-G.tx,b.y-G.ty);if(q>500&&q<1900)c.push([q,b])}
  c.sort((a,b)=>a[0]-b[0]);for(const [q,b] of c.slice(0,3)){if(b.ai.mode==='gold'&&b.ai.path.length)continue;b.ai.mode='gold';try{planPath(b,clamp(G.tx+rand(-40,40),60,WS-60),clamp(G.ty+rand(-40,40),60,WS-60))}catch(e){}}}
/* ---------- 2. DERNIER CERCLE ---------- */
function drums(){if(!AC||!stats.sound)return;const n=AL(),iv=n<=2?.42:n<=3?.5:.6,now=AC.currentTime;if(FC.nb<now)FC.nb=now+.05;
  while(FC.nb<now+.45){const t=FC.nb;try{if(vOK(.3)){const o=sOut(.32,0);tone(o,t,.2,'sine',95,42,.9);if(FC.beat%2)tone(o,t+iv/2,.05,'square',2400,2200,.06);if(n<=2&&FC.beat%4===3)tone(o,t+iv*.75,.16,'sine',80,40,.6)}}catch(e){}FC.beat++;FC.nb+=iv}}
function enemyOf(p){let r=null;for(const e of ents)if(e!==p&&e.alive&&!e.inPlane&&(!p.team||e.team!==p.team)){if(r)return null;r=e}return r}
function tick(){try{const p=player;if(game.mode!=='play'||!p){FC.on=0;return}
  if(zone.ph!==G.ph){G.ph=zone.ph;if(zone.ph===2&&!G.st&&(forced||Math.random()<.6)&&!(MDcur&&MDcur.team)){G.st=1;G.at=matchT+14}
    if(zone.ph===4&&p.alive&&AL()>2)try{sysFeed(SL('🔥 DERNIER CERCLE : la tempête de feu se referme','🔥 FINAL CIRCLE: the firestorm is closing in','🔥 الدائرة الأخيرة: عاصفة النار تقترب'),3,'alert')}catch(e){}}
  if(G.st===1&&matchT>=G.at){if(!dplane)launch();else G.at=matchT+3}
  if(G.st>=2&&G.st<4){if(G.d&&G.d.smoke>0&&parts.length<540)for(let i=0;i<3;i++)parts.push({x:G.tx+rand(-8,8),y:G.ty+rand(-8,8),vx:rand(-8,8)+10,vy:rand(-50,-30),l:rand(2.2,3.2),m:3.2,s:rand(7,12),c:Math.random()<.6?'rgba(255,200,60,.5)':'rgba(255,236,150,.45)',g:-3,sm:1});
    if(G.st===3&&matchT-G.bT>3){G.bT=matchT;lure()}
    if(G.st===3&&G.w&&!G.w.alive){G.st=4;const me=Math.hypot(p.x-G.w.x,p.y-G.w.y)<90&&p.alive;
      try{sysFeed(me?SL('⭐ Tu as l\'arme légendaire : Léviathan !','⭐ You got the legendary weapon: Léviathan!','⭐ عندك السلاح الأسطوري!'):SL('⚠ Un ennemi a pris l\'arme légendaire','⚠ An enemy took the legendary weapon','⚠ عدو أخذ السلاح الأسطوري'),3,'alert')}catch(e){}if(me)fan()}}
  const n=AL();FC.on=p.alive&&!p.inPlane&&p.air<=0&&(n<=5||zone.ph>=4)&&n>1?1:0;if(FC.on)drums();
  if(p.alive&&n===2&&!p.team){const e=enemyOf(p);if(e){if(!FC.rv){FC.rv=1;FC.revT=matchT+6;try{sysFeed(SL('⚔ Duel final : les deux soldats sont révélés toutes les 12 s','⚔ Final duel: both soldiers are revealed every 12 s','⚔ المواجهة الأخيرة: الجنديان يظهران كل 12 ثانية'),3.2,'alert')}catch(_){}}
    if(matchT>=FC.revT){FC.revT=matchT+12;FC.rT=matchT;FC.rx=e.x;FC.ry=e.y;try{if(e.ai)e.ai.heard={x:p.x,y:p.y,t:matchT}}catch(_){}try{if(AC&&stats.sound&&vOK(.5)){const t=AC.currentTime,o=sOut(.4,0);tone(o,t,.25,'sine',1320,1320,.5);tone(o,t+.28,.3,'sine',990,990,.35)}}catch(_){}}}}}catch(e){}}
setInterval(tick,200);
/* ---------- dessins ---------- */
function glow(x,y,r,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,214,90,'+a+')');g.addColorStop(1,'rgba(255,190,40,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
{const _c=drawDropCrate;drawDropCrate=function(d){if(!d.gold)return _c.apply(this,arguments);const p=.5+.5*Math.sin(TIME*3);
  ctx.save();glow(d.x,d.y,110+p*20,.32+p*.12);ctx.translate(d.x,d.y);ctx.rotate(TIME*.4);ctx.fillStyle='rgba(255,226,130,.13)';for(let i=0;i<8;i++){ctx.rotate(TAU/8);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(150,-12);ctx.lineTo(150,12);ctx.closePath();ctx.fill()}ctx.restore();
  const r=_c.apply(this,arguments);
  ctx.save();ctx.translate(d.x,d.y);ctx.globalCompositeOperation='color';ctx.fillStyle='#ffc23a';ctx.fillRect(-25,-25,50,50);ctx.globalCompositeOperation='source-over';
  const g=ctx.createLinearGradient(-25,-25,25,25);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.45+.1*Math.sin(TIME*2),'rgba(255,250,220,.55)');g.addColorStop(.6+.1*Math.sin(TIME*2),'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(-25,-25,50,50);
  ctx.strokeStyle='#fff1b8';ctx.lineWidth=1.6;ctx.strokeRect(-25,-25,50,50);ctx.fillStyle='#fff6d2';ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?4:9;ctx.lineTo(Math.cos(a)*q,Math.sin(a)*q-2)}ctx.closePath();ctx.fill();ctx.restore();return r}}
{const _f=drawDropFall;drawDropFall=function(d){if(G.st===2&&!d.landed&&Math.abs(d.x-G.tx)<2&&Math.abs(d.y-G.ty)<2){ctx.save();glow(d.x,d.y,90,.35);ctx.restore()}return _f.apply(this,arguments)}}
function ground(){if(!G.its.length||game.mode!=='play'&&game.mode!=='paused')return;ctx.save();for(const it of G.its){if(!it.alive||!vis(it.x,it.y,40))continue;glow(it.x,it.y,24+3*Math.sin(TIME*4+it.ph),.42)}ctx.restore()}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{ground()}catch(e){}return r}}
/* flèche du duel : position révélée de l'adversaire */
function duel(){const p=player;if(!FC.rT||!p||!p.alive||game.mode!=='play')return;const k=matchT-FC.rT;if(k>2.6)return;const a=Math.atan2(FC.ry-p.y,FC.rx-p.x),al=k<.2?k/.2:k>2?(2.6-k)/.6:1,d=Math.hypot(FC.rx-p.x,FC.ry-p.y);
  const sc=Math.max(1,.85/cam.z);ctx.save();ctx.globalAlpha=al;ctx.translate(p.x,p.y);ctx.scale(sc,sc);ctx.rotate(a);const R=70+8*Math.sin(TIME*10);ctx.shadowColor='rgba(255,40,20,.9)';ctx.shadowBlur=14;ctx.fillStyle='#ff3b2e';ctx.strokeStyle='rgba(255,230,220,.9)';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(R+40,0);ctx.lineTo(R,-22);ctx.lineTo(R+10,0);ctx.lineTo(R,22);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.rotate(-a-CAMROT);ctx.translate(Math.cos(a+CAMROT)*(R+58),Math.sin(a+CAMROT)*(R+58));ctx.font='900 15px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=4;ctx.strokeStyle='rgba(40,0,0,.85)';const tx=Math.round(d/10)+' m';ctx.strokeText(tx,0,0);ctx.fillStyle='#ffd0c8';ctx.fillText(tx,0,0);ctx.restore();
  if(vis(FC.rx,FC.ry,60)){ctx.save();ctx.globalAlpha=al;ctx.strokeStyle='#ff3b2e';ctx.lineWidth=2.5;const q=k*1.6%1;ctx.beginPath();ctx.arc(FC.rx,FC.ry,18+q*50,0,TAU);ctx.globalAlpha=al*(1-q);ctx.stroke();ctx.restore()}}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{duel()}catch(e){}return r}}
/* bandes cinéma et bords qui battent au rythme des tambours */
function cine(){const want=FC.on&&AL()<=3?1:0;FC.lb+=(want-FC.lb)*.06;if(FC.lb<.01)return;const W=VW,H=VH,h=H*.075*FC.lb;
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='rgba(0,0,0,.88)';ctx.fillRect(0,0,W,h);ctx.fillRect(0,H-h,W,h);
  if(AC){const iv=AL()<=2?.42:.5,ph=((AC.currentTime-FC.nb)%iv+iv)%iv/iv,b=Math.exp(-ph*6)*FC.lb;const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.38,W/2,H/2,Math.max(W,H)*.72);g.addColorStop(0,'rgba(255,90,30,0)');g.addColorStop(1,'rgba(255,70,20,'+(.16*b).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  ctx.restore()}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_a.apply(this,arguments);try{cine()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){G.st=0;G.d=null;G.w=null;G.ph=-1;G.its=[];FC.on=0;FC.rv=0;FC.rT=0;FC.lb=0;return _s.apply(this,arguments)}}
{const _f=finish;finish=function(){FC.on=0;FC.rT=0;return _f.apply(this,arguments)}}
}
