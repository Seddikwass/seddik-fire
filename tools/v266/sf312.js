/* ===== v3.12 — Immeubles de verre qui reflètent le ciel, routes mouillées qui brillent sous l'orage ===== */
{
const wet=()=>document.body.classList.contains('sfRain');
/* ---------- 1. TOITS ET VERRIÈRES DES IMMEUBLES DE VERRE : le ciel et les nuages s'y reflètent ---------- */
function glass(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night';ctx.save();
  for(const b of blds){if(b.pr)continue;if(b.st!=='glass'&&b.st!=='tower')continue;if(b.al!=null&&b.al<.6)continue;if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;const gl=b.st==='glass';
    ctx.save();const _h=b.fh||FH,_sc=1+PK*_h;ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc);ctx.beginPath();ctx.rect(b.x+3,b.y+3,b.w-6,b.h-6);ctx.clip();
    if(gl){const sky=ctx.createLinearGradient(b.x,b.y,b.x+b.w,b.y+b.h);if(night){sky.addColorStop(0,'rgba(40,60,110,.22)');sky.addColorStop(1,'rgba(10,20,50,.18)')}else{sky.addColorStop(0,'rgba(150,205,245,.55)');sky.addColorStop(.5,'rgba(95,150,210,.42)');sky.addColorStop(1,'rgba(55,100,160,.5)')}ctx.fillStyle=sky;ctx.fillRect(b.x,b.y,b.w,b.h)}
    if(!night){/* nuages qui glissent dans le reflet */ctx.globalCompositeOperation='screen';for(let k=0;k<3;k++){const cx=b.x+((TIME*7+k*137+b.x*.3)%(b.w+160))-80,cy=b.y+b.h*(.25+k*.25);const g=ctx.createRadialGradient(cx,cy,2,cx,cy,46);g.addColorStop(0,'rgba(255,255,255,'+(gl?.42:.14)+')');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,cy,60,26,0,0,TAU);ctx.fill()}
      /* éclat diagonal du soleil */const ph=((TIME*.05+b.y*.0007)%1)*1.8-.4,x=b.x+ph*b.w;const s=ctx.createLinearGradient(x-30,b.y,x+30,b.y+b.h*.3);s.addColorStop(0,'rgba(255,255,255,0)');s.addColorStop(.5,'rgba(255,255,255,'+(gl?.4:.16)+')');s.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=s;ctx.fillRect(b.x,b.y,b.w,b.h);ctx.globalCompositeOperation='source-over'}
    else{/* la nuit, quelques bureaux encore allumés se reflètent */const h=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;for(let k=0;k<6;k++){const u=((h>>>(k*4))%97)/97,v=((h>>>(k*3+2))%89)/89;ctx.fillStyle='rgba(255,220,150,'+(.25+.15*Math.sin(TIME*.5+k)).toFixed(3)+')';ctx.fillRect(b.x+8+u*(b.w-30),b.y+8+v*(b.h-24),14,6)}}
    if(gl){ctx.strokeStyle=night?'rgba(120,150,200,.25)':'rgba(30,50,70,.35)';ctx.lineWidth=1.2;ctx.beginPath();for(let x=b.x+24;x<b.x+b.w;x+=24){ctx.moveTo(x,b.y);ctx.lineTo(x,b.y+b.h)}for(let y=b.y+24;y<b.y+b.h;y+=24){ctx.moveTo(b.x,y);ctx.lineTo(b.x+b.w,y)}ctx.stroke()}
    ctx.restore()}
  ctx.restore()}
{const _b=drawBirds;drawBirds=function(){try{glass()}catch(e){}return _b.apply(this,arguments)}}
/* ---------- 2. ROUTES MOUILLÉES SOUS L'ORAGE : l'asphalte brille et reflète la lumière ---------- */
function wetRoads(){if(!wet()||LOWD||(game.mode!=='play'&&game.mode!=='paused')||!roads.length)return;let city=false;try{city=MAP.st==='ville'||mapTheme()==='city'}catch(e){}const W=city?92:40,night=stats.tod==='night';
  ctx.save();ctx.lineCap='butt';ctx.lineJoin='round';const path=()=>{ctx.beginPath();for(const rd of roads){ctx.moveTo(rd[0][0],rd[0][1]);for(let i=1;i<rd.length;i++)ctx.lineTo(rd[i][0],rd[i][1])}};
  path();ctx.strokeStyle='rgba(20,28,40,.18)';ctx.lineWidth=W;ctx.stroke();
  /* reflets de ciel en longues taches brillantes le long de la route */
  ctx.globalCompositeOperation='screen';for(const rd of roads)for(let i=0;i<rd.length-1;i++){const [x0,y0]=rd[i],[x1,y1]=rd[i+1],L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L;for(let d=40;d<L;d+=110){const x=x0+ux*d,y=y0+uy*d;if(!vis(x,y,80))continue;const h=Math.sin(d*.013+x*.001)*.5+.5,o=(h-.5)*W*.5;const px=x-uy*o,py=y+ux*o;
      ctx.save();ctx.translate(px,py);ctx.rotate(Math.atan2(uy,ux));const g=ctx.createRadialGradient(0,0,1,0,0,38);g.addColorStop(0,night?'rgba(255,200,120,.28)':'rgba(200,220,240,.22)');g.addColorStop(1,'rgba(200,220,240,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,38,8+h*6,0,0,TAU);ctx.fill();ctx.restore()}}
  ctx.restore()}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{wetRoads()}catch(e){}return r}}
}
