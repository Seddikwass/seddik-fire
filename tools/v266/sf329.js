/* ===== v3.29 — Soldats et armes plus réalistes : fumée du canon après les rafales, reflet du soleil sur les casques, uniformes mouillés sous la pluie, souffle la nuit + bonus Sang-froid ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const WS2=[];const now=()=>TIME;
const Rof=e=>(e.r||12)*1.3*1.12*clamp(+stats.pSize||1.25,.8,1.8);
const hidden=e=>{const b=bldAt(e.x,e.y);if(b&&!(b.al!=null&&b.al<.5))return true;if(e===player)return false;for(const t of trees){const r=(t.r||20)*.9;if(Math.abs(t.x-e.x)<r&&Math.abs(t.y-e.y)<r&&(t.x-e.x)**2+(t.y-e.y)**2<r*r)return true}return false};
/* ---------- 1. FUMÉE DU CANON ---------- */
function emit(){if(LOWD||game.mode!=='play')return;for(const e of ents){if(!e.alive||e.inPlane||e.air>0||e.veh)continue;if(!vis(e.x,e.y,120))continue;
    const f=e.firedT||0;if(f>1.15&&!e._sh){e._sh=1;e._heat=Math.min(12,(e._heat||0)+1);e._lastF=now()}else if(f<=1.1)e._sh=0;
    e._heat=Math.max(0,(e._heat||0)-LDT*.9);const since=now()-(e._lastF||-9);
    if(e._heat>.6&&since>.08&&since<4&&Math.random()<LDT*(2+e._heat*1.4)){const R=Rof(e),a=e.angle,L=R*2.35;WS2.push({x:e.x+Math.cos(a)*L,y:e.y+Math.sin(a)*L,t:now(),s:.6+Math.min(1.4,e._heat*.12),r:Math.random()*TAU,dx:Math.cos(a)*6,dy:Math.sin(a)*6});if(WS2.length>160)WS2.shift()}}}
function smoke(){if(!WS2.length)return;const night=stats.tod==='night',col=night?'150,155,165':'215,212,205';ctx.save();
  for(let i=WS2.length-1;i>=0;i--){const w=WS2[i],u=(now()-w.t)/2.2;if(u>=1){WS2.splice(i,1);continue}if(!vis(w.x,w.y,40))continue;
    const z=u*40,sc=1+PK*z,cx=w.x+w.dx*u+Math.sin(u*6+w.r)*4*u+u*8,cy=w.y+w.dy*u-u*6,x=cam.x+(cx-cam.x)*sc,y=cam.y+(cy-cam.y)*sc+PTY*z,r=(2+u*9)*w.s,a=(u<.1?u/.1:1)*(1-u)*.32*w.s;
    ctx.strokeStyle='rgba('+col+','+a.toFixed(3)+')';ctx.lineWidth=r*.6;ctx.lineCap='round';ctx.beginPath();ctx.arc(x,y,r,w.r+u*3,w.r+u*3+2.2);ctx.stroke();
    ctx.fillStyle='rgba('+col+','+(a*.45).toFixed(3)+')';ctx.beginPath();ctx.arc(x,y,r*.8,0,TAU);ctx.fill()}
  ctx.restore()}
/* ---------- 2. CASQUES, PLUIE, SOUFFLE ---------- */
function gear(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused')||CAMROT)return;const night=stats.tod==='night',rain=document.body.classList.contains('sfRain'),s=SUNK||0;
  ctx.save();for(const e of ents){if(!e.alive||e.inPlane||e.air>0||e.veh||!vis(e.x,e.y,30)||hidden(e))continue;const R=Rof(e),hx=e.x,hy=e.y;
    if(!night&&!rain){/* reflet du soleil (soleil en haut à gauche, plus rasant et doré en fin de partie) */const k=e.helm||e.h||e.hl?1:.6;ctx.globalCompositeOperation='lighter';
      const gx=hx-R*.32,gy=hy-R*.36,g=ctx.createRadialGradient(gx,gy,0,gx,gy,R*.55);g.addColorStop(0,'rgba(255,'+(s>.5?225:248)+','+(s>.5?170:225)+','+(.32*k)+')');g.addColorStop(1,'rgba(255,240,210,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(gx,gy,R*.55,0,TAU);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,'+(.35*k)+')';ctx.beginPath();ctx.ellipse(hx-R*.3,hy-R*.42,R*.16,R*.05,-.6,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over'}
    if(rain){/* tissu mouillé : plus sombre, gouttes qui brillent */ctx.fillStyle='rgba(10,20,30,.16)';ctx.beginPath();ctx.arc(hx,hy,R*.95,0,TAU);ctx.fill();ctx.fillStyle='rgba(220,235,255,.75)';
      for(let i=0;i<4;i++){const a=(i*1.9+((TIME*.7+i*.37)%1)*.3)+(e.x%7),r=R*(.3+.5*((i*.29+TIME*.05)%1));ctx.beginPath();ctx.arc(hx+Math.cos(a)*r,hy+Math.sin(a)*r,.9,0,TAU);ctx.fill()}}
    if(night&&!rain){/* souffle dans l'air frais */const ph=(TIME*.55+(e.x*.013))%1;if(ph<.45){const u=ph/.45,a=e.angle,d=R*(1.05+u*1.4),x=hx+Math.cos(a)*d,y=hy+Math.sin(a)*d;ctx.fillStyle='rgba(200,210,225,'+(.22*(1-u))+')';ctx.beginPath();ctx.arc(x,y,R*(.18+u*.42),0,TAU);ctx.fill()}}}
  ctx.restore()}
/* ---------- 3. BONUS SANG-FROID ---------- */
{const _k=kill;kill=function(t,src,wn){const lowHp=src===player&&player&&player.alive&&player.hp>0&&player.hp<25;const r=_k.apply(this,arguments);
  try{if(lowHp&&t!==player&&game.mode==='play'){if(!(MDcur&&MDcur.nostat))addXp(50);sysFeed('🧊 '+SL('SANG-FROID ! Élimination avec moins de 25 PV · +50 XP','NERVES OF STEEL! Kill under 25 HP · +50 XP','أعصاب حديد! قتل وصحتك أقل من 25 · +50 XP'),3,'tip')}}catch(e){}return r}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{emit()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{gear();smoke()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){WS2.length=0;return _s.apply(this,arguments)}}
}
