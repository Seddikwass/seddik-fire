/* ===== v3.36 — Faune : fennecs et scorpions dans le sable, lézards au soleil sur les rochers et les murs, vautours qui tournent au-dessus des combats ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const CR=[];let spT=0,vSaid=0;
const desert=()=>MAP&&(MAP.st==='sahara'||MAP.gen==='desert');
function spot(k){for(let t=0;t<12;t++){const a=Math.random()*TAU,r=300+Math.random()*350,x=cam.x+Math.cos(a)*r*1.6,y=cam.y+Math.sin(a)*r;if(vis(x,y,-20))continue;if(x<50||y<50||x>WS-50||y>WS-50||isWater(x,y)||bldAt(x,y))continue;
    if(k==='liz'){let best=null;for(const s of solids)if(s.k==='rock'&&Math.hypot(s.x-x,s.y-y)<160){best=[s.x+(s.w||20)*(Math.random()-.5)*.6,s.y+(s.h||20)*(Math.random()-.5)*.6];break}
      if(!best){const b=bldAt(x+30,y)||bldAt(x-30,y)||bldAt(x,y+30);if(b)best=[clamp(x,b.x-4,b.x+b.w+4),clamp(y,b.y-4,b.y+b.h+4)]}if(!best)continue;if(isWater(best[0],best[1])||bldAt(best[0],best[1]))continue;return best}
    if(!(desert()||sandy(x,y)))continue;return[x,y]}return null}
function spawn(){if(MAP&&MAP.bare)return;if(game.mode!=='play'||TIME<spT)return;spT=TIME+6;const cnt={fen:0,sco:0,liz:0};for(const c of CR)cnt[c.k]++;const night=stats.tod==='night';
  const want={fen:desert()?1:0,sco:desert()?1:0,liz:night?0:1};
  for(const k of['fen','sco','liz'])if(cnt[k]<want[k]){const p=spot(k);if(p)CR.push({k,x:p[0],y:p[1],a:Math.random()*TAU,st:0,t:TIME+1+Math.random()*3,sp:0,ph:Math.random()*6,run:0})}}
function upd(dt){if(game.mode!=='play')return;let shot=null;for(const e of ents)if(e.alive&&e.firedT>1.12){shot=e;break}
  for(let i=CR.length-1;i>=0;i--){const c=CR[i];if(!vis(c.x,c.y,900)){CR.splice(i,1);continue}
    let thr=null;const R=c.k==='fen'?130:c.k==='liz'?70:45;for(const e of ents){if(!e.alive||e.inPlane||e.air>0)continue;const d=Math.hypot(e.x-c.x,e.y-c.y);if(d<(e.veh?R*1.8:R)){thr=e;break}}
    if(!thr&&shot&&c.k!=='sco'&&Math.hypot(shot.x-c.x,shot.y-c.y)<500)thr=shot;
    if(thr){c.run=1.6;c.st=1;c.a=Math.atan2(c.y-thr.y,c.x-thr.x)+(Math.random()-.5)*.6;c.sp=c.k==='fen'?230:c.k==='liz'?170:60;c.t=TIME+.5+Math.random()}
    if(TIME>c.t){if(c.st===0){c.st=1;c.a+=(Math.random()-.5)*2;c.sp=c.k==='fen'?55:c.k==='liz'?120:22;c.t=TIME+(c.k==='liz'?.25:.6+Math.random()*1.5)}else{c.st=0;c.sp=0;c.t=TIME+1+Math.random()*(c.k==='liz'?5:3)}}
    if(c.sp>0){const nx=c.x+Math.cos(c.a)*c.sp*dt,ny=c.y+Math.sin(c.a)*c.sp*dt;if(isWater(nx,ny)||(c.k!=='liz'&&bldAt(nx,ny))){c.a+=2;c.st=0;c.sp=0}else{c.x=nx;c.y=ny}}
    if(c.run>0){c.run-=dt;if(c.run<=0&&!vis(c.x,c.y,0))CR.splice(i,1)}}}
function fen(c,night){const m=c.sp>0,ph=TIME*(c.sp>100?18:9)+c.ph,s=1.25;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(1.5,2,9,4.5,0,0,TAU);ctx.fill();
  ctx.strokeStyle='#d9b27a';ctx.lineWidth=3.2;ctx.lineCap='round';const tw=m?Math.sin(ph)*2:Math.sin(TIME*1.5+c.ph)*1.5;ctx.beginPath();ctx.moveTo(-6,0);ctx.quadraticCurveTo(-10,tw,-13,tw*1.5);ctx.stroke();ctx.fillStyle='#2b2016';ctx.beginPath();ctx.arc(-13.5,tw*1.5,1.6,0,TAU);ctx.fill();
  if(m){ctx.fillStyle='#c79a62';for(const[lx,ly,k]of[[4,-2.4,1],[4,2.4,-1],[-4,-2.4,-1],[-4,2.4,1]]){ctx.beginPath();ctx.ellipse(lx+Math.sin(ph)*k*2,ly*1.25,1.3,.8,0,0,TAU);ctx.fill()}}
  const g=ctx.createLinearGradient(0,-3,0,3);g.addColorStop(0,'#e7c48c');g.addColorStop(1,'#c99a5e');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,6.5,2.9,0,0,TAU);ctx.fill();
  ctx.fillStyle='#e9cc98';ctx.beginPath();ctx.arc(6.5,0,2.4,0,TAU);ctx.fill();ctx.fillStyle='#f2dcae';ctx.beginPath();ctx.ellipse(9,0,1.7,.9,0,0,TAU);ctx.fill();ctx.fillStyle='#1d1612';ctx.beginPath();ctx.arc(10.4,0,.55,0,TAU);ctx.fill();
  const ew=m?0:Math.sin(TIME*3+c.ph)*.25;ctx.fillStyle='#d8ae74';for(const k of[-1,1]){ctx.save();ctx.translate(5.6,k*1.6);ctx.rotate(k*(.9+ew));ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-1.2,k*5.6);ctx.lineTo(1.8,k*4.6);ctx.closePath();ctx.fill();ctx.fillStyle='#f0c7b0';ctx.beginPath();ctx.moveTo(.2,k*.6);ctx.lineTo(-.4,k*4.2);ctx.lineTo(1,k*3.6);ctx.closePath();ctx.fill();ctx.fillStyle='#d8ae74';ctx.restore()}
  if(night){ctx.fillStyle='rgba(200,255,150,.9)';ctx.beginPath();ctx.arc(7.6,-1,.6,0,TAU);ctx.arc(7.6,1,.6,0,TAU);ctx.fill()}ctx.restore()}
function sco(c){const ph=TIME*16+c.ph,m=c.sp>0;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.scale(1.3,1.3);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(.8,1,5,2.5,0,0,TAU);ctx.fill();
  ctx.strokeStyle='#6b4718';ctx.lineWidth=.7;for(let i=0;i<4;i++)for(const k of[-1,1]){const w=m?Math.sin(ph+i*1.3)*.8:0;ctx.beginPath();ctx.moveTo(1-i*1.4,k*1.2);ctx.lineTo(1.6-i*1.6+w,k*3.6);ctx.stroke()}
  ctx.fillStyle='#8a5a1e';for(const k of[-1,1]){ctx.beginPath();ctx.moveTo(2.5,k*1);ctx.quadraticCurveTo(5,k*3.5,6.6,k*2.2);ctx.lineWidth=1;ctx.stroke();ctx.beginPath();ctx.ellipse(7,k*2,1.3,.8,k*.5,0,TAU);ctx.fill()}
  ctx.fillStyle='#7a4c16';ctx.beginPath();ctx.ellipse(0,0,3.2,1.7,0,0,TAU);ctx.fill();ctx.fillStyle='#9b6a2a';const cu=.5+.2*Math.sin(TIME*2+c.ph);let x=-3,y=0;for(let i=0;i<5;i++){x-=1.3*Math.cos(i*cu);y-=1.3*Math.sin(i*cu)*.2;ctx.beginPath();ctx.arc(x,y,1-i*.08,0,TAU);ctx.fill()}
  ctx.fillStyle='#3d240a';ctx.beginPath();ctx.arc(x-.4,y,.8,0,TAU);ctx.fill();ctx.restore()}
function liz(c){const m=c.sp>0,pu=m?0:Math.max(0,Math.sin(TIME*4+c.ph))*.25;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.scale(1.3+pu*.2,1.3);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(1,1.2,6,1.8,0,0,TAU);ctx.fill();
  const w=m?Math.sin(TIME*30+c.ph):0;ctx.strokeStyle='#7b8452';ctx.lineWidth=1.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-3,0);ctx.quadraticCurveTo(-7,2*w,-11,-1.5+w);ctx.stroke();
  ctx.lineWidth=.9;for(const[lx,k]of[[2,1],[2,-1],[-2.2,1],[-2.2,-1]]){ctx.beginPath();ctx.moveTo(lx,0);ctx.lineTo(lx+k*w*1.2+(lx>0?1.2:-1),k*2.8);ctx.stroke()}
  const g=ctx.createLinearGradient(0,-2,0,2);g.addColorStop(0,'#a9b06c');g.addColorStop(1,'#6f7a45');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,4,1.5,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(4.6,0,1.8,1.1,0,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(60,50,30,.5)';for(let i=-2;i<3;i++){ctx.beginPath();ctx.arc(i*1.3,0,.45,0,TAU);ctx.fill()}ctx.restore()}
function crit(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night';for(const c of CR){if(!vis(c.x,c.y,20))continue;if(c.k==='fen')fen(c,night);else if(c.k==='sco')sco(c);else liz(c)}}
/* ---------- vautours ---------- */
function vult(){if(MAP&&MAP.bare)return;if(LOWD||stats.tod==='night'||(game.mode!=='play'&&game.mode!=='paused'))return;const sites=[];for(const k of corpses){const age=matchT-k.t;if(age<14)continue;if(sites.some(s=>Math.hypot(s.x-k.x,s.y-k.y)<220))continue;if(!vis(k.x,k.y,400))continue;sites.push(k);if(sites.length>=3)break}
  for(const s of sites){const age=matchT-s.t,n=Math.min(3,1+(age/25|0));for(let i=0;i<n;i++){const r=70+i*24,sp=.35+i*.07,a=TIME*sp*(i%2?-1:1)+i*2.1+s.x*.01,z=130+i*25,wx=s.x+Math.cos(a)*r,wy=s.y+Math.sin(a)*r*.8;
      if(vis(wx+40,wy+50,40)){ctx.save();ctx.translate(wx+z*.3,wy+z*.38);ctx.rotate(a+(i%2?-1:1)*Math.PI/2);ctx.fillStyle='rgba(0,0,0,.14)';bird(1.05,0);ctx.restore()}
      const sc=1+PK*z,x=cam.x+(wx-cam.x)*sc,y=cam.y+(wy-cam.y)*sc+PTY*z;if(!vis(x,y,40))continue;ctx.save();ctx.translate(x,y);ctx.rotate(a+(i%2?-1:1)*Math.PI/2);ctx.scale(sc,sc);bird(1,Math.sin(TIME*2+i)*.06,true);ctx.restore()}}
  if(sites.length&&!vSaid&&player&&player.alive){vSaid=1;sysFeed('🦅 '+SL('Des vautours tournent au loin… un combat a eu lieu là-bas','Vultures circle in the distance… a fight happened there','نسور تدور بعيد… صارت معركة غادي'),3.5,'tip')}}
function bird(s,fl,col){const W=22*s,f=1+fl;if(col){ctx.fillStyle='#2b2520';ctx.beginPath();ctx.moveTo(6,0);ctx.quadraticCurveTo(2,-W*.35*f,-3,-W*f);ctx.lineTo(-6,-W*.9*f);ctx.quadraticCurveTo(-5,-4,-8,0);ctx.quadraticCurveTo(-5,4,-6,W*.9*f);ctx.lineTo(-3,W*f);ctx.quadraticCurveTo(2,W*.35*f,6,0);ctx.fill();
    ctx.strokeStyle='#1a1512';ctx.lineWidth=.8;for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(-4-k*.6,-W*.95*f+k*1.2);ctx.lineTo(-7-k*.8,-W*.98*f+k*1.6);ctx.moveTo(-4-k*.6,W*.95*f-k*1.2);ctx.lineTo(-7-k*.8,W*.98*f-k*1.6);ctx.stroke()}
    ctx.fillStyle='#5a4a3c';ctx.beginPath();ctx.ellipse(1,0,6,2.6,0,0,TAU);ctx.fill();ctx.fillStyle='#e8d9c0';ctx.beginPath();ctx.ellipse(5.5,0,2.2,1.6,0,0,TAU);ctx.fill();ctx.fillStyle='#c9a46a';ctx.beginPath();ctx.ellipse(8,0,1.4,.9,0,0,TAU);ctx.fill();ctx.fillStyle='#2b2520';ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(-10,-2.5);ctx.lineTo(-10,2.5);ctx.closePath();ctx.fill()}
  else{ctx.beginPath();ctx.moveTo(6,0);ctx.quadraticCurveTo(2,-W*.35,-3,-W);ctx.lineTo(-6,-W*.9);ctx.quadraticCurveTo(-5,-4,-10,0);ctx.quadraticCurveTo(-5,4,-6,W*.9);ctx.lineTo(-3,W);ctx.quadraticCurveTo(2,W*.35,6,0);ctx.fill()}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{spawn();upd(dt)}catch(e){}return r}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{crit()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{vult()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){CR.length=0;vSaid=0;return _s.apply(this,arguments)}}
}
