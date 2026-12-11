/* ===== v3.07 — Ombres qui s'allongent avec l'heure, rayons du soleil couchant, éclaboussures de boue sous la pluie ===== */
{
/* ---------- 1. OMBRES PORTÉES QUI S'ALLONGENT AU FIL DE LA PARTIE (le soleil descend vers le couchant) ---------- */
function longShadows(){if(LOWD||stats.tod==='night'||document.body.classList.contains('sfRain')||(game.mode!=='play'&&game.mode!=='paused'))return;const s=SUNK||0;const al=.06+.24*s;if(al<.06)return;
  const ang=.78-.28*s,dx=Math.cos(ang),dy=Math.sin(ang),kL=.25+1.55*s;ctx.save();ctx.fillStyle='rgba(18,22,40,'+al.toFixed(3)+')';ctx.beginPath();
  for(const b of blds){const L=(b.fh||36)*kL;if(!vis(b.x+b.w/2+dx*L/2,b.y+b.h/2+dy*L/2,Math.max(b.w,b.h)/2+L))continue;const ox=dx*L,oy=dy*L,x0=b.x,y0=b.y,x1=b.x+b.w,y1=b.y+b.h;
    ctx.moveTo(x0,y0);ctx.lineTo(x1,y0);ctx.lineTo(x1+ox,y0+oy);ctx.lineTo(x1+ox,y1+oy);ctx.lineTo(x0+ox,y1+oy);ctx.lineTo(x0,y1);ctx.closePath()}
  ctx.fill();ctx.beginPath();
  for(const t of trees){const L=t.r*1.5*kL;const cx=t.x+dx*(L*.55),cy=t.y+dy*(L*.55);if(!vis(cx,cy,t.r+L))continue;ctx.moveTo(cx+L*.62,cy);ctx.ellipse(cx,cy,t.r*.62+L*.45,t.r*.62,ang,0,TAU)}
  ctx.fill();ctx.restore()}
{const _d=drawScorches;drawScorches=function(){try{longShadows()}catch(e){}return _d.apply(this,arguments)}}
/* ---------- 2. RAYONS DU SOLEIL COUCHANT ---------- */
function shafts(){if(LOWD||stats.tod==='night'||game.mode==='lobby'||!player||player.inPlane)return;const s=SUNK||0;if(s<.3||document.body.classList.contains('sfRain'))return;const k=Math.min(1,(s-.3)/.4),W=VW,H=VH;
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='screen';const D=Math.hypot(W,H);
  for(let i=0;i<4;i++){const off=((i*.27+TIME*.006)%1)*W*1.2-W*.1,w=40+i*26;ctx.save();ctx.translate(off,-20);ctx.rotate(.62);const g=ctx.createLinearGradient(0,0,0,D);g.addColorStop(0,'rgba(255,200,120,'+(.09*k).toFixed(3)+')');g.addColorStop(.6,'rgba(255,170,90,'+(.04*k).toFixed(3)+')');g.addColorStop(1,'rgba(255,160,80,0)');ctx.fillStyle=g;ctx.fillRect(-w/2,0,w,D);ctx.restore()}
  ctx.restore()}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_a.apply(this,arguments);try{shafts()}catch(e){}return r}}
/* ---------- 3. BOUE PROJETÉE PAR LES ROUES SOUS LA PLUIE ---------- */
setInterval(()=>{try{if(game.mode!=='play'||LOWD||!document.body.classList.contains('sfRain'))return;for(const v of vehs){if(!v.alive||Math.abs(v.sp||0)<70||!vis(v.x,v.y,120))continue;if(isWater(v.x,v.y))continue;
    const b=v.a+Math.PI;for(const s of[-1,1]){const wx=v.x+Math.cos(b)*v.L*.42*VDS+Math.cos(v.a+Math.PI/2)*s*v.W*.4*VDS,wy=v.y+Math.sin(b)*v.L*.42*VDS+Math.sin(v.a+Math.PI/2)*s*v.W*.4*VDS;puff(wx,wy,2,'rgba(78,58,36,.55)',40,.55,3.5,0)}}}catch(e){}},110);
}
