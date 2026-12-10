/* ===== v3.00 — Pas ennemis entendus et impacts de balles sur les murs ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* ---------- 1. PAS ENNEMIS : direction des soldats cachés qu'on entend marcher ---------- */
const HS={list:[],said:0};
function hidden(e,p,d){if(stats.tod==='night'&&d>210&&!(e.firedT>0))return true;const B=bldAt(e.x,e.y);if(B&&B.al>.5&&bldAt(p.x,p.y)!==B)return true;if(e.bushed)return true;return false}
function listen(){try{const p=player;if(game.mode!=='play'||!p||!p.alive||p.inPlane||p.air>0)return;
  for(const e of ents){if(e===p||!e.alive||e.inPlane||e.air>0||e.veh||(e.moveMag||0)<.3)continue;if(p.team&&e.team===p.team)continue;const d=Math.hypot(e.x-p.x,e.y-p.y);if(d>460||d<40)continue;if(!hidden(e,p,d))continue;
    if(TIME-(e._hsT||0)<.42)continue;e._hsT=TIME;HS.list.push({a:Math.atan2(e.y-p.y,e.x-p.x),t:TIME,k:1-d/460});if(HS.list.length>24)HS.list.shift();
    if(!HS.said){HS.said=1;try{sysFeed(SL('👣 Des pas tout près… les arcs blancs autour de toi montrent d\'où ils viennent','👣 Footsteps nearby… the white arcs around you show where','👣 خطوات قريبة… الأقواس البيضاء تبيّن الاتجاه'),3,'tip')}catch(_){}}}}catch(e){}}
setInterval(listen,140);
function drawHear(){const p=player;if(!p||!p.alive||game.mode!=='play'||!HS.list.length)return;const sc=Math.max(1,.85/cam.z);
  ctx.save();ctx.translate(p.x,p.y);ctx.scale(sc,sc);ctx.lineCap='round';
  for(let i=HS.list.length-1;i>=0;i--){const h=HS.list[i],age=TIME-h.t;if(age>.9){HS.list.splice(i,1);continue}const u=age/.9;
    for(let j=0;j<2;j++){const r=50+j*9+u*16;ctx.strokeStyle='rgba(240,245,255,'+((1-u)*(.35+.55*h.k)*(j?.55:1)).toFixed(3)+')';ctx.lineWidth=j?2:3;ctx.beginPath();ctx.arc(0,0,r,h.a-.3+j*.06,h.a+.3-j*.06);ctx.stroke()}}
  ctx.restore()}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{drawHear()}catch(e){}return r}}
/* ---------- 2. IMPACTS DE BALLES QUI RESTENT SUR LES MURS ---------- */
const HO=[];
{const _u=updateBullets;updateBullets=function(){const r=_u.apply(this,arguments);try{for(let i=fxImpacts.length-1;i>=0;i--){const q=fxImpacts[i];if(q._ho)break;q._ho=1;if(q.k!=='wall'&&q.k!=='cont'&&q.k!=='rock'&&q.k!=='crate')continue;
      HO.push({x:q.x+rand(-1.5,1.5),y:q.y+rand(-1.5,1.5),a:q.a,k:q.k,t:matchT,s:1.6+Math.random()*.8,r:Math.random()*TAU});if(HO.length>180)HO.shift()}}catch(e){}return r}}
function drawHoles(){if(!HO.length||game.mode==='lobby')return;ctx.save();
  for(let i=HO.length-1;i>=0;i--){const h=HO[i],age=matchT-h.t;if(age<0||age>120){if(age>120)HO.splice(i,1);continue}if(!vis(h.x,h.y,12))continue;const al=age>100?(120-age)/20:1;
    ctx.globalAlpha=al;ctx.save();ctx.translate(h.x,h.y);ctx.rotate(h.r);const s=h.s;
    if(h.k==='cont'){ctx.fillStyle='rgba(200,205,210,.8)';ctx.beginPath();ctx.arc(0,0,2.3*s,0,TAU);ctx.fill();ctx.fillStyle='#15171a';ctx.beginPath();ctx.arc(0,0,1.2*s,0,TAU);ctx.fill()}
    else if(h.k==='crate'){ctx.fillStyle='rgba(255,220,160,.55)';ctx.beginPath();ctx.ellipse(0,0,2.6*s,1.3*s,0,0,TAU);ctx.fill();ctx.fillStyle='#2a1a0c';ctx.beginPath();ctx.arc(0,0,1.1*s,0,TAU);ctx.fill()}
    else{ctx.fillStyle='rgba(250,245,232,.55)';ctx.beginPath();ctx.arc(0,0,3*s,0,TAU);ctx.fill();ctx.strokeStyle='rgba(60,50,40,.55)';ctx.lineWidth=.6;ctx.beginPath();for(let k=0;k<4;k++){const a=k*1.7+h.r;ctx.moveTo(Math.cos(a)*1.4*s,Math.sin(a)*1.4*s);ctx.lineTo(Math.cos(a)*4.2*s,Math.sin(a)*4.2*s)}ctx.stroke();ctx.fillStyle='#1f1a15';ctx.beginPath();ctx.arc(0,0,1.25*s,0,TAU);ctx.fill()}
    ctx.restore()}
  ctx.restore();ctx.globalAlpha=1}
{const _b=drawBirds;drawBirds=function(){try{drawHoles()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){HS.list.length=0;HS.said=0;HO.length=0;return _s.apply(this,arguments)}}
}
