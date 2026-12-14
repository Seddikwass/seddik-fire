/* ===== v3.32 — Mouvements des soldats plus vivants (respiration, balancement de course, inclinaison dans les virages, recul au tir, sursaut à l'impact) + défi « Tiens la position » ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const bp=(L)=>{try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.3,0),t=AC.currentTime;for(const[d,du,ty,f0,f1,v]of L)tone(o,t+d,du,ty,f0,f1,v)}}catch(e){}};
/* ---------- 1. ANIMATION PROCÉDURALE ---------- */
{const _d=drawEnt;drawEnt=function(e){if(CAMROT||reduceMotion||!e||!e.alive||e.inPlane||e.air>0||e.veh||LOWD)return _d.apply(this,arguments);
  let ok=false;try{const t=TIME,ws=e._ws||0,ph=e.walkPh||0,a=e.angle||0,ca=Math.cos(a),sa=Math.sin(a);
    if(e._php!=null&&e.hp<e._php-.5){e._fl=t;e._fa=Math.random()*TAU}e._php=e.hp;
    const f=e.firedT||0;if(f>1.15&&!e._rk){e._rk=1;e._rt=t}else if(f<=1.1)e._rk=0;
    const rk=e._rt?Math.max(0,1-(t-e._rt)/.12):0,fl=e._fl?Math.max(0,1-(t-e._fl)/.22):0;
    const bob=Math.abs(Math.sin(ph))*.035*ws,br=Math.sin(t*2.2+(e.x%5))*.012*(1-ws),sc=1+bob+br-fl*.05,
      side=clamp(e._turn||0,-1,1)*2.2*ws,sway=Math.sin(ph)*1.1*ws,
      ox=-ca*rk*2.6-sa*(side+sway)+Math.cos(e._fa||0)*fl*3,oy=-sa*rk*2.6+ca*(side+sway)+Math.sin(e._fa||0)*fl*3,rot=clamp(e._turn||0,-1,1)*.06*ws+Math.sin(t*40)*fl*.06;
    ctx.save();ok=true;ctx.translate(e.x+ox,e.y+oy);ctx.rotate(rot);ctx.scale(sc,sc);ctx.translate(-e.x,-e.y)}catch(err){if(ok){ctx.restore();ok=false}}
  try{return _d.apply(this,arguments)}finally{if(ok)ctx.restore()}}}
/* ---------- 2. DÉFI : TIENS LA POSITION ---------- */
const HD={on:0,at:0,x:0,y:0,n:'',r:150,got:0,end:0,done:0,cont:0};self.SFHD=HD;
function hStart(){const nz=zoneTarget();let best=null,bd=1e9;for(const p of POIS||[]){if(!p.n)continue;const d=Math.hypot(p.x-nz.x,p.y-nz.y);if(d<nz.r*.85&&d<bd){bd=d;best=p}}
  if(!best){best={n:SL('Point d\'ancrage','Holdout point','نقطة الصمود'),x:nz.x,y:nz.y}}let x=best.x,y=best.y;if(isWater(x,y)){x=nz.x;y=nz.y}
  Object.assign(HD,{on:1,x,y,n:best.n,got:0,end:matchT+100,done:0,cont:0});if(player&&player.alive)sysFeed('🚩 '+SL('DÉFI : tiens la position « '+best.n+' » pendant 25 s · caisse + 150 XP','CHALLENGE: hold « '+best.n+' » for 25 s · crate + 150 XP','تحدّي: اصمد في « '+best.n+' » 25 ثانية · صندوق + 150 XP'),6,'alert');bp([[0,.15,'square',440,440,.2],[.16,.3,'square',660,660,.2]])}
function bar(){let el=document.getElementById('sfHold');if(!HD.on||game.mode!=='play'){if(el)el.className='';return}if(!el){el=document.createElement('div');el.id='sfHold';el.innerHTML='<b></b><i><s></s></i><small></small>';document.body.appendChild(el)}
  const pin=player&&player.alive&&Math.hypot(player.x-HD.x,player.y-HD.y)<HD.r;el.className='on'+(HD.cont?' ct':pin?' in':'');el.querySelector('b').textContent='🚩 '+HD.n;el.querySelector('s').style.width=(HD.got/25*100).toFixed(1)+'%';
  el.querySelector('small').textContent=HD.cont?SL('CONTESTÉ !','CONTESTED!','متنازع عليها!'):pin?SL('Tiens bon… ','Hold on… ','اصمد… ')+Math.ceil(25-HD.got)+' s':SL('Rejoins le cercle · ','Reach the circle · ','ادخل الدائرة · ')+Math.max(0,Math.ceil(HD.end-matchT))+' s'}
function tick(dt){if(game.mode!=='play'||!player)return;if(!HD.on&&!HD.done&&HD.at&&matchT>HD.at){HD.at=0;hStart()}if(!HD.on)return;
  if(!player.alive||matchT>HD.end){HD.on=0;HD.done=1;if(player.alive)sysFeed('🚩 '+SL('Défi raté : la position est perdue','Challenge failed: position lost','التحدي فشل'),3,'alert');return}
  const pin=Math.hypot(player.x-HD.x,player.y-HD.y)<HD.r;let en=0;for(const e of ents)if(e.alive&&e!==player&&!(player.team&&e.team===player.team)&&Math.hypot(e.x-HD.x,e.y-HD.y)<HD.r)en++;HD.cont=pin&&en>0;
  if(pin&&!en){const b=HD.got;HD.got=Math.min(25,HD.got+dt);if((b|0)!==(HD.got|0)&&HD.got>=20)bp([[0,.05,'sine',880,880,.15]])}
  if(HD.got>=25){HD.on=0;HD.done=1;try{landDrop({x:HD.x,y:HD.y})}catch(e){}if(!(MDcur&&MDcur.nostat))addXp(150);sysFeed('🏁 '+SL('POSITION TENUE ! Caisse déposée · +150 XP','POSITION HELD! Crate delivered · +150 XP','صمدت! الصندوق حطّ · +150 XP'),4,'tip');bp([[0,.1,'triangle',523,523,.35],[.1,.1,'triangle',659,659,.35],[.2,.35,'triangle',784,784,.35]]);try{buzz([40,30,60])}catch(e){}}}
function ring(){if(!HD.on||!vis(HD.x,HD.y,HD.r+20))return;const p=.5+.5*Math.sin(TIME*3),c=HD.cont?'230,60,50':'245,197,66';ctx.save();ctx.translate(HD.x,HD.y);
  const g=ctx.createRadialGradient(0,0,HD.r*.6,0,0,HD.r);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(1,'rgba('+c+','+(.14+.06*p)+')');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,HD.r,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba('+c+',.85)';ctx.lineWidth=3;ctx.setLineDash([14,10]);ctx.lineDashOffset=-TIME*25;ctx.beginPath();ctx.arc(0,0,HD.r,0,TAU);ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle='rgba('+c+',.9)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,HD.r-8,-Math.PI/2,-Math.PI/2+TAU*HD.got/25);ctx.stroke();
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(4,4,5,3,0,0,TAU);ctx.fill();ctx.strokeStyle='#5a4a3a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-30);ctx.stroke();
  const w=Math.sin(TIME*5)*2;ctx.fillStyle=HD.cont?'#d33':'#e8b53a';ctx.beginPath();ctx.moveTo(0,-30);ctx.quadraticCurveTo(10,-30+w,20,-27);ctx.lineTo(20,-17);ctx.quadraticCurveTo(10,-20-w,0,-19);ctx.closePath();ctx.fill();ctx.restore()}
function edge(){if(!HD.on||!player)return;const z=Math.hypot(ctx.getTransform().a,ctx.getTransform().b)/DPR||1,hw=VW/2/z,hh=VH/2/z;if(Math.abs(HD.x-cam.x)<hw&&Math.abs(HD.y-cam.y)<hh)return;
  const x=clamp(HD.x,cam.x-hw+195/z,cam.x+hw-130/z),y=clamp(HD.y,cam.y-hh+70/z,cam.y+hh-80/z),a=Math.atan2(HD.y-y,HD.x-x),d=Math.hypot(HD.x-player.x,HD.y-player.y)/10|0;
  ctx.save();ctx.translate(x,y);ctx.scale(1.7/z,1.7/z);ctx.fillStyle='rgba(80,55,0,.7)';ctx.beginPath();ctx.arc(0,0,16,0,TAU);ctx.fill();ctx.strokeStyle='#f5c542';ctx.lineWidth=1.5;ctx.stroke();ctx.rotate(a);ctx.fillStyle='#f5c542';ctx.beginPath();ctx.moveTo(23,0);ctx.lineTo(15,-6);ctx.lineTo(15,6);ctx.closePath();ctx.fill();ctx.rotate(-a);
  ctx.font='13px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🚩',0,-1);ctx.font='bold 8px system-ui,sans-serif';ctx.fillStyle='#fff';ctx.fillText(d+' m',0,22);ctx.restore()}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{tick(dt)}catch(e){}return r}}
{const _sc=drawScorches;drawScorches=function(){const r=_sc.apply(this,arguments);try{ring()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{edge()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){HD.on=0;HD.done=0;HD.at=Math.random()<.6?170+Math.random()*130:0;return _s.apply(this,arguments)}}
setInterval(()=>{try{bar()}catch(e){}},200);
}
