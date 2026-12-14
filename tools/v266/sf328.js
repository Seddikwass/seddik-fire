/* ===== v3.28 — Hélicoptère de ravitaillement (rotor, souffle, caisse rare) + traces de pneus dans le sable et la terre ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const bp=(L,vol)=>{try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(vol==null?.3:vol,0),t=AC.currentTime;for(const[d,du,ty,f0,f1,v]of L)tone(o,t+d,du,ty,f0,f1,v)}}catch(e){}};
/* ---------- 1. TRACES DE PNEUS ---------- */
const TR=[];const isCity=()=>MAP&&(MAP.st==='city'||MAP.id==='city');
function track(){if(LOWD||game.mode!=='play')return;for(const v of vehs){if(v.alive===false||v.hp<=0)continue;if(v._tx===undefined){v._tx=v.x;v._ty=v.y;continue}const d=Math.hypot(v.x-v._tx,v.y-v._ty);if(d<7)continue;const a=Math.atan2(v.y-v._ty,v.x-v._tx);v._tx=v.x;v._ty=v.y;if(d>60)continue;
    if(isWater(v.x,v.y)||bldAt(v.x,v.y)||nearRoad(v.x,v.y,isCity()?44:18))continue;const moto=v.type==='moto',sd=(MAP.st==='sahara'||sandy(v.x,v.y));
    const back=(v.L||60)*.34,ca=Math.cos(v.a),sa=Math.sin(v.a),rx=v.x-ca*back,ry=v.y-sa*back,w=(v.W||34)*.36;
    TR.push({x:rx,y:ry,a,w:moto?0:w,m:moto,s:sd,t:matchT,wet:(self.__PDW||0)});if(TR.length>900)TR.splice(0,TR.length-900)}}
function tracks(){if(!TR.length||LOWD)return;const night=stats.tod==='night';ctx.save();
  for(let i=TR.length-1;i>=0;i--){const p=TR[i],age=matchT-p.t,life=p.s?70:45;if(age>life){if(i<TR.length-400)break;continue}if(!vis(p.x,p.y,20))continue;const f=Math.min(1,(life-age)/12);
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);const ws=p.m?[0]:[-p.w,p.w],tw=p.m?3.6:6;
    for(const o of ws){ctx.globalAlpha=f*(p.s?.48:.38);ctx.fillStyle=night?'#15130f':p.s?'#7d6040':'#3c3122';ctx.fillRect(-5.5,o-tw/2,11,tw);
      if(p.s){ctx.globalAlpha=f*.28;ctx.fillStyle='#f0dcb0';ctx.fillRect(-5,o-tw/2-1.2,10,1);ctx.fillRect(-5,o+tw/2+.2,10,1)}
      ctx.globalAlpha=f*.22;ctx.fillStyle='#000';for(let k=-4;k<5;k+=2.6)ctx.fillRect(k,o-tw/2+.6,1,tw-1.2)}
    ctx.restore()}
  ctx.restore()}
/* ---------- 2. HÉLICOPTÈRE DE RAVITAILLEMENT ---------- */
const HL={on:0,at:0,ph:0,x:0,y:0,z:0,a:0,tx:0,ty:0,sx:0,sy:0,t:0,rot:0,snd:0,crate:null};
function hStart(){const nz=zoneTarget();let tx=nz.x,ty=nz.y;for(let i=0;i<60;i++){const a=Math.random()*TAU,r=Math.sqrt(Math.random())*nz.r*.7,x=nz.x+Math.cos(a)*r,y=nz.y+Math.sin(a)*r;if(x>150&&y>150&&x<WS-150&&y<WS-150&&!isWater(x,y)&&!bldAt(x,y)&&!bldAt(x+40,y)&&!bldAt(x-40,y)){tx=x;ty=y;break}}
  const a=Math.random()*TAU,L=2400;HL.on=1;HL.ph=0;HL.tx=tx;HL.ty=ty;HL.sx=tx-Math.cos(a)*L;HL.sy=ty-Math.sin(a)*L;HL.x=HL.sx;HL.y=HL.sy;HL.a=a;HL.z=240;HL.t=0;HL.crate=null;
  if(player&&player.alive)sysFeed('🚁 '+SL('Hélicoptère de ravitaillement en approche : il dépose une caisse rare dans la zone','Supply helicopter inbound: it lowers a rare crate into the zone','هليكوبتر تموين جاية: تحط صندوق نادر في المنطقة'),5,'alert')}
function hUpd(dt){if(!HL.on)return;HL.t+=dt;HL.rot+=dt*(HL.ph===3?28:42);
  if(HL.ph===0){const sp=360,dx=HL.tx-HL.x,dy=HL.ty-HL.y,d=Math.hypot(dx,dy);if(d<20){HL.ph=1;HL.t=0}else{const s=Math.min(sp*dt,d)*(d<500?Math.max(.25,d/500):1);HL.x+=dx/d*s;HL.y+=dy/d*s}}
  else if(HL.ph===1){HL.z=Math.max(70,HL.z-dt*70);if(HL.z<=70&&HL.t>2.6){HL.ph=2;HL.t=0}}
  else if(HL.ph===2){if(HL.t>1.4){HL.ph=3;HL.t=0;HL.crate={x:HL.x,y:HL.y,t:matchT};try{landDrop({x:HL.x,y:HL.y})}catch(e){}if(player&&player.alive&&Math.hypot(player.x-HL.x,player.y-HL.y)<1400)sysFeed('📦 '+SL('Caisse déposée ! Fonce avant les autres','Crate down! Get there first','الصندوق حطّ! اسبق الآخرين'),3,'tip')}}
  else if(HL.ph===3){HL.z=Math.min(260,HL.z+dt*60);const s=380*Math.min(1,HL.t/3);HL.x+=Math.cos(HL.a)*s*dt;HL.y+=Math.sin(HL.a)*s*dt;if(HL.t>12)HL.on=0}
  /* souffle du rotor au sol */
  if(HL.z<170&&vis(HL.x,HL.y,200)&&Math.random()<dt*14){const a=Math.random()*TAU,r=40+Math.random()*30,col=sandy(HL.x,HL.y)||MAP.st==='sahara'?'rgba(222,200,150,.8)':'rgba(190,180,150,.6)';puff(HL.x+Math.cos(a)*r,HL.y+Math.sin(a)*r,2,col,90+(170-HL.z),.8,6,0)}
  /* son du rotor */
  if(player&&TIME>HL.snd){HL.snd=TIME+.12;const d=Math.hypot(player.x-HL.x,player.y-HL.y);if(d<1600){const v=(1-d/1600)**1.5*.5;if(v>.02)bp([[0,.06,'sine',62,38,v],[0,.04,'triangle',120,70,v*.35]],.4)}}}
function heli(){if(!HL.on||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night';
  /* ombre au sol */
  const so=HL.z*.45*(.4+(SUNK||0)),sx=HL.x+so*.7,sy=HL.y+so*.55;if(vis(sx,sy,140)){ctx.save();ctx.translate(sx,sy);ctx.scale(1.5,1.5);ctx.rotate(HL.a);ctx.fillStyle='rgba(0,0,0,'+(.38-HL.z/1000)+')';body(true);ctx.beginPath();ctx.arc(8,0,62,0,TAU);ctx.fillStyle='rgba(0,0,0,.08)';ctx.fill();ctx.restore()}
  if(!vis(HL.x,HL.y,260+HL.z))return;const sc=1+PK*HL.z*1.4,x=cam.x+(HL.x-cam.x)*sc,y=cam.y+(HL.y-cam.y)*sc+PTY*HL.z;
  ctx.save();ctx.translate(x,y);ctx.scale(sc*1.5,sc*1.5);ctx.rotate(HL.a);body(false,night);
  /* rotor principal flou */
  ctx.save();ctx.translate(8,0);const g=ctx.createRadialGradient(0,0,6,0,0,64);g.addColorStop(0,'rgba(30,30,30,.28)');g.addColorStop(.85,'rgba(30,30,30,.2)');g.addColorStop(1,'rgba(40,40,40,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,64,0,TAU);ctx.fill();
  for(let k=0;k<3;k++){ctx.globalAlpha=k?.12:.5;ctx.rotate(HL.rot+k*.09);ctx.fillStyle='#1d1f1c';for(let b=0;b<4;b++){ctx.rotate(Math.PI/2);ctx.fillRect(0,-2,62,4)}ctx.rotate(-(HL.rot+k*.09))}
  ctx.globalAlpha=1;ctx.fillStyle='#2b2d29';ctx.beginPath();ctx.arc(0,0,5,0,TAU);ctx.fill();ctx.restore();
  /* rotor de queue */
  ctx.save();ctx.translate(-66,6);ctx.rotate(HL.rot*1.6);ctx.fillStyle='rgba(30,30,30,.45)';ctx.fillRect(-1,-11,2,22);ctx.restore();ctx.fillStyle='rgba(30,30,30,.15)';ctx.beginPath();ctx.ellipse(-66,6,2,11,0,0,TAU);ctx.fill();
  if(night){ctx.fillStyle=(TIME*1.2%1<.15)?'#ff4040':'rgba(255,60,60,.3)';ctx.beginPath();ctx.arc(-70,0,2.2,0,TAU);ctx.fill();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,255,220,.25)';ctx.beginPath();ctx.moveTo(30,0);ctx.lineTo(160,-40);ctx.lineTo(160,40);ctx.closePath();ctx.fill()}
  ctx.restore();
  /* câble + caisse sous l'appareil */
  if(HL.ph===2){const u=Math.min(1,HL.t/1.4),cx=x,cy=y+(1-u)*0+0;ctx.save();ctx.strokeStyle='rgba(30,30,30,.7)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(HL.x+(x-HL.x)*(1-u),HL.y+(y-HL.y)*(1-u));ctx.stroke();ctx.restore()}}
function body(sh,night){if(sh){ctx.beginPath();ctx.ellipse(10,0,30,13,0,0,TAU);ctx.fill();ctx.fillRect(-68,-3,52,6);ctx.fillRect(-72,-10,8,20);return}
  ctx.fillStyle='#3a3d33';ctx.fillRect(-4,-17,30,2.5);ctx.fillRect(-4,14.5,30,2.5);ctx.fillStyle='#2d2f28';for(const s of[-14,14]){ctx.fillRect(2,s-1,2,3);ctx.fillRect(20,s-1,2,3)}
  const g=ctx.createLinearGradient(0,-13,0,13);g.addColorStop(0,'#7a8462');g.addColorStop(.45,'#5b6646');g.addColorStop(1,'#3a4230');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-18,-4);ctx.lineTo(-68,-2.4);ctx.lineTo(-68,2.4);ctx.lineTo(-18,4);ctx.closePath();ctx.fill();ctx.fillStyle='#4d5739';ctx.fillRect(-73,-11,7,22);
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(8,0,30,12.5,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(10,12,8,.85)';ctx.lineWidth=1.2;ctx.stroke();
  ctx.strokeStyle='rgba(20,25,15,.35)';ctx.beginPath();ctx.moveTo(-6,-11);ctx.lineTo(-6,11);ctx.moveTo(12,-12);ctx.lineTo(12,12);ctx.stroke();
  const gg=ctx.createLinearGradient(22,-8,38,8);gg.addColorStop(0,night?'#203040':'#9fd0e8');gg.addColorStop(.5,night?'#0c141c':'#3d6f8c');gg.addColorStop(1,'#152733');ctx.fillStyle=gg;ctx.beginPath();ctx.ellipse(28,0,10,8.5,0,-1.4,1.4);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(30,-3.5,4,1.2,.3,0,TAU);ctx.fill();
  ctx.fillStyle='#2a2e24';ctx.fillRect(-2,-6,10,12);ctx.fillStyle='#c0392b';ctx.beginPath();ctx.arc(-40,0,2.6,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-40,0,1.2,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.ellipse(6,-6,22,3.5,0,0,TAU);ctx.fill()}
function edge(){if(!HL.on||HL.ph===3||!player)return;const tx=HL.ph===0?HL.tx:HL.x,ty=HL.ph===0?HL.ty:HL.y;const z=Math.hypot(ctx.getTransform().a,ctx.getTransform().b)/DPR||1,hw=VW/2/z,hh=VH/2/z;if(Math.abs(tx-cam.x)<hw-10&&Math.abs(ty-cam.y)<hh-10)return;
  const x=clamp(tx,cam.x-hw+195/z,cam.x+hw-130/z),y=clamp(ty,cam.y-hh+70/z,cam.y+hh-80/z),a=Math.atan2(ty-y,tx-x),d=Math.hypot(tx-player.x,ty-player.y)/10|0,p=.5+.5*Math.sin(TIME*5);
  ctx.save();ctx.translate(x,y);ctx.scale(1.7/z,1.7/z);ctx.globalAlpha=.75+.25*p;ctx.fillStyle='rgba(20,40,60,.7)';ctx.beginPath();ctx.arc(0,0,16,0,TAU);ctx.fill();ctx.strokeStyle='#7fd3ff';ctx.lineWidth=1.5;ctx.stroke();ctx.rotate(a);ctx.fillStyle='#7fd3ff';ctx.beginPath();ctx.moveTo(23,0);ctx.lineTo(15,-6);ctx.lineTo(15,6);ctx.closePath();ctx.fill();ctx.rotate(-a);
  ctx.font='13px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('📦',0,-1);ctx.font='bold 8px system-ui,sans-serif';ctx.fillStyle='#fff';ctx.fillText(d+' m',0,22);ctx.restore()}
function crate(){const c=HL.crate;if(!c||matchT-c.t>90||!vis(c.x,c.y,40))return;ctx.save();ctx.translate(c.x,c.y);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(-12,-9,28,24);const g=ctx.createLinearGradient(-14,-12,14,12);g.addColorStop(0,'#a77b46');g.addColorStop(1,'#6e4c26');ctx.fillStyle=g;ctx.fillRect(-14,-12,28,24);
  ctx.strokeStyle='#4b3218';ctx.lineWidth=1;ctx.strokeRect(-14,-12,28,24);ctx.beginPath();ctx.moveTo(-14,-4);ctx.lineTo(14,-4);ctx.moveTo(-14,4);ctx.lineTo(14,4);ctx.stroke();ctx.fillStyle='#2b6cb0';ctx.fillRect(-2,-12,4,24);ctx.fillRect(-14,-2,28,4);
  ctx.fillStyle='#f5f0e0';ctx.font='bold 6px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText('SUPPLY',0,-6);ctx.restore()}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{track();if(game.mode==='play'){if(!HL.on&&HL.at&&matchT>HL.at){HL.at=0;hStart()}hUpd(dt)}}catch(e){}return r}}
{const _d=drawScorches;drawScorches=function(){try{tracks();crate()}catch(e){}return _d.apply(this,arguments)}}
{const _b=drawBirds;drawBirds=function(){try{heli();edge()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){TR.length=0;HL.on=0;HL.crate=null;HL.at=Math.random()<.7?150+Math.random()*120:0;return _s.apply(this,arguments)}}
}
