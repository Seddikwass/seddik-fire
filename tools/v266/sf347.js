/* ===== v3.47 — Lisibilité moderne : bâtiments ancrés au sol (occlusion douce), arêtes de toit nettes éclairées par le soleil, arbres en volume (lumière/ombre), voile de brume allégé ===== */
{
const hidden=b=>b.al!=null&&b.al<.6;
const on=()=>!LOWD&&stats.crisp!==0;
function sunDir(){const s=SUNK||0,a=.78-.28*s;return[Math.cos(a),Math.sin(a)]}
/* 1. occlusion au pied des bâtiments et des arbres (au sol, avant tout le reste) */
let AO=null;function aoImg(){if(AO)return AO;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,6,32,32,32);r.addColorStop(0,'rgba(0,0,0,1)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return AO=c}
function ground(){if(!on()||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night';ctx.save();
  ctx.fillStyle='rgba(10,12,20,'+(night?.32:.26)+')';
  for(const b of blds){if(b.pr)continue;if(b.tun||!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;const m=7;
    /* bande sombre dégradée le long des murs */
    for(const[x,y,w,h,gx0,gy0,gx1,gy1]of[[b.x-m,b.y-m,b.w+2*m,m,0,b.y,0,b.y-m],[b.x-m,b.y+b.h,b.w+2*m,m,0,b.y+b.h,0,b.y+b.h+m],[b.x-m,b.y,m,b.h,b.x,0,b.x-m,0],[b.x+b.w,b.y,m,b.h,b.x+b.w,0,b.x+b.w+m,0]]){
      const g=ctx.createLinearGradient(gx0||x,gy0||y,gx1||x,gy1||y);g.addColorStop(0,'rgba(10,12,20,'+(night?.34:.28)+')');g.addColorStop(1,'rgba(10,12,20,0)');ctx.fillStyle=g;ctx.fillRect(x,y,w,h)}}
  const A=aoImg();ctx.globalAlpha=night?.32:.26;for(const t of trees){if(t.k==='palm'||!vis(t.x,t.y,(t.r||20)+10))continue;const r=(t.r||20)*1.05;ctx.drawImage(A,t.x-r,t.y-r*.85,r*2,r*1.7)}
  ctx.restore()}
/* 2. arêtes de toit nettes : côté soleil clair, côté ombre foncé, petit reflet de bord */
function edges(){if(!on()||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night',[sx,sy]=sunDir(),L=night?.14:.42,D=night?.3:.34;
  for(const b of blds){if(b.pr)continue;if(b.tun||hidden(b)||b.w<24||b.h<24)continue;if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;const _h=b.fh||FH,_sc=1+PK*_h;
    ctx.save();ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc);if(b.al!=null&&b.al<1)ctx.globalAlpha=b.al;ctx.lineWidth=1.6;ctx.lineCap='square';
    /* le soleil vient du haut-gauche : arêtes haut/gauche éclairées */
    ctx.strokeStyle='rgba(255,250,235,'+L+')';ctx.beginPath();ctx.moveTo(b.x+.8,b.y+b.h-.8);ctx.lineTo(b.x+.8,b.y+.8);ctx.lineTo(b.x+b.w-.8,b.y+.8);ctx.stroke();
    ctx.strokeStyle='rgba(8,10,18,'+D+')';ctx.beginPath();ctx.moveTo(b.x+b.w-.8,b.y+.8);ctx.lineTo(b.x+b.w-.8,b.y+b.h-.8);ctx.lineTo(b.x+.8,b.y+b.h-.8);ctx.stroke();
    ctx.strokeStyle='rgba(0,0,0,'+(night?.45:.38)+')';ctx.lineWidth=1;ctx.strokeRect(b.x-.3,b.y-.3,b.w+.6,b.h+.6);
    if(!night){const g=ctx.createLinearGradient(b.x,b.y,b.x+b.w*.6,b.y+b.h*.6);g.addColorStop(0,'rgba(255,255,255,.07)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(b.x,b.y,b.w,b.h)}
    ctx.restore()}}
/* 3. arbres en volume */
function canopy(){if(!on()||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night';if(night)return;ctx.save();
  for(const t of trees){if(t.k==='palm')continue;const r=(t.r||20);if(!vis(t.x,t.y,r+20))continue;let ox=0,oy=0;try{const o=treeOff(t);ox=o[0];oy=o[1]}catch(e){}const x=t.x+ox,y=t.y+oy;
    ctx.globalCompositeOperation='soft-light';const g=ctx.createRadialGradient(x-r*.38,y-r*.42,r*.05,x,y,r*1.05);g.addColorStop(0,'rgba(255,255,220,.85)');g.addColorStop(.45,'rgba(255,255,255,.15)');g.addColorStop(.8,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*1.02,0,TAU);ctx.fill()}
  ctx.restore()}
{const _d=drawScorches;drawScorches=function(){try{ground()}catch(e){}return _d.apply(this,arguments)}}
{const _b=drawBirds;drawBirds=function(){try{edges();canopy()}catch(e){}return _b.apply(this,arguments)}}
/* 4. moins de voile : la brume et le voile d'ambiance restent mais plus légers */
const st=document.createElement('style');st.textContent='#sfFog{max-opacity:.6}#sfAtmo{filter:opacity(.42)!important}#sfVig,.sfVig{opacity:.6}';document.head.appendChild(st);
setInterval(()=>{try{const f=document.getElementById('sfFog');if(f&&+f.style.opacity>.55)f.style.opacity='.55'}catch(e){}},300);
}
