/* ===== v3.63 — Personnages mieux éclairés : ombre de contact douce, liseré de lumière côté soleil (lune la nuit), contour rouge discret sur les ennemis ===== */
{
let SH=null;function sh(){if(SH)return SH;SH=document.createElement('canvas');SH.width=SH.height=64;const g=SH.getContext('2d'),r=g.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,'rgba(0,0,0,.55)');r.addColorStop(.6,'rgba(0,0,0,.25)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return SH}
const okE=e=>e&&e.alive&&!e.inPlane&&!(e.air>0)&&!e.veh;
{const _d=drawEnt;drawEnt=function(e){try{if(!LOWD&&okE(e)&&!(e._swim)){ctx.save();ctx.globalAlpha=stats.tod==='night'?.5:.42;ctx.drawImage(sh(),e.x-17,e.y-12,34,26);ctx.restore()}}catch(x){}
  const r=_d.apply(this,arguments);
  try{if(!LOWD&&!self.SFNS&&okE(e)&&vis(e.x,e.y,30)){const nt=stats.tod==='night',k=SUNK||0,a0=nt?-2.2:-2.5+k*.6;ctx.save();ctx.globalCompositeOperation='lighter';
    const R=15.5*(+stats.pSize||1.25)/1.25;ctx.lineCap='round';
    ctx.strokeStyle=nt?'rgba(140,180,255,.5)':'rgba(255,'+Math.round(236-60*k)+','+Math.round(190-90*k)+',.5)';ctx.lineWidth=3.8;ctx.beginPath();ctx.arc(e.x,e.y,R,a0,a0+1.9);ctx.stroke();
    ctx.globalAlpha=.6;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(e.x,e.y,R-.5,a0+.25,a0+1.65);ctx.stroke();ctx.restore();
    if(e!==player&&player&&player.alive&&!(e.team&&e.team===player.team)&&e.hurtT>0){ctx.save();ctx.globalAlpha=Math.min(.7,e.hurtT*2);ctx.strokeStyle='#ff3b3b';ctx.lineWidth=2;ctx.shadowColor='#ff2020';ctx.shadowBlur=8;ctx.beginPath();ctx.arc(e.x,e.y,R+2,0,TAU);ctx.stroke();ctx.restore()}}}catch(x){}
  return r}}
}
