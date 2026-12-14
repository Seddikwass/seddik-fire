/* ===== v3.33 — Les bots viennent contester les objectifs + atterrissage en parachute (poussière, secousse) + rides de sable qui bougent au vent ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* ---------- 1. BOTS ATTIRÉS PAR LES OBJECTIFS ---------- */
let lastLure=0,warned=0;
function lure(){if(game.mode!=='play'||matchT-lastLure<6)return;lastLure=matchT;const H=self.SFHD,L=self.SFLG;let tgt=null,R=0;
  if(H&&H.on){tgt=H;R=950}else if(L&&L.on&&!L.car){tgt=L;R=800}if(!tgt){warned=0;return}let sent=0;
  for(const b of ents){if(!b.alive||!b.bot||!b.ai||b.inPlane||b.air>0||(player&&player.team&&b.team===player.team))continue;if(b.ai.target)continue;const d=Math.hypot(b.x-tgt.x,b.y-tgt.y);if(d>R||d<60)continue;if(Math.random()<.45){b.ai.heard={x:tgt.x+rand(-40,40),y:tgt.y+rand(-40,40),t:matchT};sent++}}
  if(sent&&!warned&&player&&player.alive&&H&&H.on){warned=1;sysFeed('👂 '+SL('Des ennemis ont repéré le drapeau… ils arrivent','Enemies spotted the flag… they are coming','الأعداء شافو الراية… جايين'),3,'alert')}}
/* ---------- 2. ATTERRISSAGE ---------- */
function lands(){if(game.mode!=='play')return;for(const e of ents){if(!e.alive){e._wa=0;continue}const inAir=e.inPlane||e.air>0;if(e._wa&&!inAir){
      if(vis(e.x,e.y,80)&&!isWater(e.x,e.y)){const col=sandy(e.x,e.y)||MAP.st==='sahara'?'rgba(225,200,150,.85)':'rgba(170,155,125,.75)';for(let i=0;i<14;i++){const a=i/14*TAU;puff(e.x+Math.cos(a)*8,e.y+Math.sin(a)*8,1,col,110,.9,7,0)}e._land=TIME}
      if(e===player){cam.shake=Math.min(.5,(cam.shake||0)+.22);try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.35,0),t=AC.currentTime;tone(o,t,.25,'sine',70,38,.5)}}catch(_){}try{buzz(35)}catch(_){}}}
    e._wa=inAir?1:0}}
function landRing(){for(const e of ents){if(!e._land)continue;const u=(TIME-e._land)/.7;if(u>1||!vis(e.x,e.y,60)){if(u>1)e._land=0;continue}ctx.save();ctx.strokeStyle='rgba(235,220,190,'+(.55*(1-u))+')';ctx.lineWidth=3*(1-u)+1;ctx.beginPath();ctx.ellipse(e.x,e.y,14+u*46,10+u*34,0,0,TAU);ctx.stroke();ctx.fillStyle='rgba(60,45,25,'+(.2*(1-u))+')';ctx.beginPath();ctx.ellipse(e.x,e.y,12,9,0,0,TAU);ctx.fill();ctx.restore()}}
/* ---------- 3. RIDES DE SABLE ---------- */
const hh=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
const SC=new Map();
function sandOK(x,y){const k=(x/60|0)+','+(y/60|0);let v=SC.get(k);if(v===undefined){v=!!(sandy(x,y)&&!isWater(x,y)&&!bldAt(x,y)&&!(typeof nearRoad==='function'&&nearRoad(x,y,26)));if(MAP.st!=='sahara'){let w=0;for(const[dx,dy]of[[90,0],[-90,0],[0,90],[0,-90]])if(isWater(x+dx,y+dy))w=1;if(w)v=false}SC.set(k,v);if(SC.size>6000)SC.clear()}return v}
function ripples(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;if(SC._m!==MAP.id){SC.clear();SC._m=MAP.id}const night=stats.tod==='night',s=SUNK||0,G=80,wind=TIME*3,ang=-.35;
  ctx.save();ctx.lineCap='round';const ca=Math.cos(ang),sa=Math.sin(ang);
  for(let gy=Math.floor(V.y0/G)*G;gy<V.y1;gy+=G)for(let gx=Math.floor(V.x0/G)*G;gx<V.x1;gx+=G){const cx=gx+G/2,cy=gy+G/2;if(!sandOK(cx,cy))continue;const h=hh(gx/G|0,gy/G|0);
    for(let k=0;k<4;k++){const off=((k*20+wind+h*20)%G)-G/2,px=cx-sa*off,py=cy+ca*off,L=26+h*18;const x0=px-ca*L,y0=py-sa*L,x1=px+ca*L,y1=py+sa*L,bend=5+h*5;
      const fade=1-Math.abs(off)/(G/2);ctx.strokeStyle='rgba(120,85,45,'+((night?.06:.17+s*.08)*fade).toFixed(3)+')';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(px+sa*bend,py-ca*bend,x1,y1);ctx.stroke();
      ctx.strokeStyle='rgba(255,240,205,'+((night?.04:.2)*fade).toFixed(3)+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x0-sa*1.6,y0+ca*1.6);ctx.quadraticCurveTo(px+sa*(bend-1.6),py-ca*(bend-1.6),x1-sa*1.6,y1+ca*1.6);ctx.stroke()}}
  ctx.restore()}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{lure();lands()}catch(e){}return r}}
{const _d=drawScorches;drawScorches=function(){try{ripples()}catch(e){}const r=_d.apply(this,arguments);try{landRing()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){lastLure=0;warned=0;return _s.apply(this,arguments)}}
}
