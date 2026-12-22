/* ===== v3.60 — Réalisme « Free Fire » : halo et colonne de lumière sous le butin selon la rareté, éclair des tirs qui éclaire le sol, poussière derrière les véhicules et sillage derrière les bateaux ===== */
{
/* couleurs de rareté : commun, rare, épique, légendaire */
const RC=['#e8e8e8','#3fa9ff','#b45cff','#ffa31a','#ff4fd8'];
function rar(it){if(it.k==='w'){const t=(WEAP[it.type]||{}).tier|0;return t<=1?0:t===2?1:t===3?2:3}
  if(it.k==='v'||it.k==='h')return Math.max(0,Math.min(3,(it.lvl|0)));if(it.k==='x')return 3;if(it.k==='k')return 1;if(it.k==='m')return it.type==='medkit'?1:0;if(it.k==='b')return 2;if(it.k==='g')return 1;return -1}
const GL={};function glow(c){if(GL[c])return GL[c];const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,c);r.addColorStop(.35,c+'99');r.addColorStop(1,c+'00');g.fillStyle=r;g.fillRect(0,0,64,64);return GL[c]=cv}
function loot(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;const nt=stats.tod==='night';ctx.save();ctx.globalCompositeOperation=nt?'lighter':'screen';
  for(const it of items){if(!it.alive)continue;const r=rar(it);if(r<1||!vis(it.x,it.y,60))continue;const c=RC[r],pu=.75+.25*Math.sin(TIME*3+(it.ph||0)),R=(26+r*9)*pu;
    ctx.globalAlpha=(nt?.7:.65)*(.6+.15*r);ctx.drawImage(glow(c),it.x-R,it.y-R*.8,R*2,R*1.6);const ph=(TIME*.8+(it.ph||0))%1;ctx.globalAlpha=(1-ph)*(nt?.8:.7);ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(it.x,it.y,12+ph*22,9+ph*16,0,0,TAU);ctx.stroke()}
  ctx.restore()}
function beams(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;const nt=stats.tod==='night';ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(const it of items){if(!it.alive)continue;const r=rar(it);if(r<2||!vis(it.x,it.y,90))continue;const _b=bldAt(it.x,it.y);if(_b&&!(_b.al<.5))continue;const c=RC[r],z=70+r*20,sc=1+PK*z,x2=cam.x+(it.x-cam.x)*sc,y2=cam.y+(it.y-cam.y)*sc+PTY*z,pu=.7+.3*Math.sin(TIME*2.4+(it.ph||0));
    const g=ctx.createLinearGradient(it.x,it.y,x2,y2);g.addColorStop(0,c+'cc');g.addColorStop(1,c+'00');ctx.strokeStyle=g;ctx.globalAlpha=(nt?.8:.7)*pu;
    ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(it.x,it.y);ctx.lineTo(x2,y2);ctx.stroke();ctx.lineWidth=3.2;ctx.globalAlpha=(nt?1:.8)*pu;ctx.strokeStyle=g;ctx.beginPath();ctx.moveTo(it.x,it.y);ctx.lineTo(x2,y2);ctx.stroke();
    if(Math.random()<.04&&parts.length<480)parts.push({x:it.x+rand(-6,6),y:it.y+rand(-4,4),vx:0,vy:-rand(14,26),l:1.1,m:1.1,s:rand(1.2,2),c:c,g:0})}
  ctx.restore()}
/* éclair des tirs : lumière chaude au sol autour du tireur */
let FL=null;function flash(){if(FL)return FL;FL=document.createElement('canvas');FL.width=FL.height=64;const g=FL.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,214,140,1)');r.addColorStop(.4,'rgba(255,170,70,.45)');r.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return FL}
function muzzle(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;const nt=stats.tod==='night';ctx.save();ctx.globalCompositeOperation='lighter';
  for(const e of ents){if(!e.alive||e.inPlane||e.air>0||!(e.firedT>1.13))continue;if(!vis(e.x,e.y,120))continue;const k=(e.firedT-1.13)/.07,R=(nt?95:60)*(.8+Math.random()*.3),mx=e.x+Math.cos(e.angle)*24,my=e.y+Math.sin(e.angle)*24;
    ctx.globalAlpha=Math.min(1,k)*(nt?.75:.32);ctx.drawImage(flash(),mx-R,my-R,R*2,R*2)}
  ctx.restore()}
/* poussière et sillage des véhicules */
let acc=0;function vfx(dt){if(LOWD||game.mode!=='play')return;acc+=dt;if(acc<.045)return;const st=acc;acc=0;
  for(const v of vehs){if(!v.alive)continue;const sp=Math.abs(v.sp||0);if(sp<60||!vis(v.x,v.y,150))continue;const V=VEH[v.type]||{L:50,W:30},ca=Math.cos(v.a),sa=Math.sin(v.a),dir=v.sp>0?-1:1,bx=v.x+ca*V.L*.5*dir,by=v.y+sa*V.L*.5*dir;
    if(isWater(v.x,v.y)){for(const s of[-1,1]){if(parts.length>500)break;const ox=-sa*V.W*.45*s,oy=ca*V.W*.45*s;parts.push({x:bx+ox,y:by+oy,vx:-ca*dir*-20+(-sa*s)*sp*.18,vy:-sa*dir*-20+(ca*s)*sp*.18,l:1.4,m:1.4,s:rand(3,5),c:'rgba(240,252,255,.7)',g:0})}
      if(parts.length<500)parts.push({x:bx,y:by,vx:0,vy:0,l:1.8,m:1.8,s:rand(5,8),c:'rgba(225,248,250,.45)',g:0})}
    else{let road=false;try{road=nearRoad(v.x,v.y,40)}catch(e){}const n=road?(sp>200?1:0):(sp>140?2:1);const th=(typeof mapTheme==='function')?mapTheme():'';const col=th==='desert'?'rgba(214,180,120,.5)':th==='wood'?'rgba(140,120,90,.4)':'rgba(190,165,125,.45)';
      for(let i=0;i<n;i++){if(parts.length>490)break;const s=i%2?1:-1,ox=-sa*V.W*.4*s,oy=ca*V.W*.4*s;parts.push({x:bx+ox+rand(-3,3),y:by+oy+rand(-3,3),vx:ca*dir*rand(10,30)+rand(-12,12),vy:sa*dir*rand(10,30)+rand(-12,12),l:rand(.9,1.5),m:1.5,s:rand(7,12)*(sp>200?1.3:1),c:col,g:-4,sm:1})}}}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{loot();muzzle()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{beams()}catch(e){}return _b.apply(this,arguments)}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{vfx(dt)}catch(e){}return r}}
}
