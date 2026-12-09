/* ===== v2.85 — Nuit habitée : fenêtres et portes éclairées, lucioles près de la végétation ===== */
{
let SPR=null;
function spr(){if(SPR)return SPR;SPR=document.createElement('canvas');SPR.width=SPR.height=96;const g=SPR.getContext('2d'),r=g.createRadialGradient(48,48,0,48,48,48);
  r.addColorStop(0,'rgba(255,220,150,1)');r.addColorStop(.35,'rgba(255,190,100,.45)');r.addColorStop(1,'rgba(255,160,70,0)');g.fillStyle=r;g.fillRect(0,0,96,96);return SPR}
const hs=(a,b)=>{const h=Math.sin(a*12.9898+b*78.233)*43758.5453;return h-Math.floor(h)};
function lit(){if(game.mode!=='play'&&game.mode!=='paused')return;if(!player||player.inPlane)return;
  const night=stats.tod==='night',k=night?1:clamp((SUNK-.55)*2.2,0,1);if(k<=.02)return;
  const CINE=!stats.camClassic&&!reduceMotion,z=cam.z*(CINE?1+(cam.zp||0):1),RC=Math.cos(CAMROT),RS=Math.sin(CAMROT);
  const toS=(x,y)=>{const dx=(x-cam.x)*z,dy=(y-cam.y)*z;return[dx*RC-dy*RS+VW/2,dx*RS+dy*RC+VH/2]};
  const S=spr();ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';
  const glow=(x,y,R,a)=>{const q=toS(x,y),r=R*z;if(q[0]<-r||q[1]<-r||q[0]>VW+r||q[1]>VH+r)return;ctx.globalAlpha=Math.min(1,a);ctx.drawImage(S,q[0]-r,q[1]-r,r*2,r*2)};
  /* fenêtres et portes : la lumière intérieure déborde sur le sol */
  if(typeof blds!=='undefined')for(const b of blds){if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)+80))continue;const on=hs(b.x,b.y);if(on<.25)continue;
    const fl=.9+.1*Math.sin(TIME*(2+on*3)+b.x);
    if(b.doors)for(const d of b.doors)glow(d.x+(d.nx||0)*14,d.y+(d.ny||0)*14,70,.5*k*fl);
    const n=Math.max(1,Math.round((b.w+b.h)/160));for(let i=0;i<n;i++){const u=hs(b.x+i*7,b.y-i*3),side=Math.floor(hs(b.y+i,b.x)*4);
      const x=side<2?b.x+u*b.w:(side===2?b.x-6:b.x+b.w+6),y=side>=2?b.y+u*b.h:(side===0?b.y-6:b.y+b.h+6);if(hs(x,y)<.35)continue;glow(x,y,46,.3*k*fl)}}
  /* lucioles autour des buissons et des arbres, seulement la nuit */
  if(night&&typeof bushes!=='undefined'&&!LOWD){ctx.globalAlpha=1;let n=0;for(const b of bushes){if(n>40)break;if(!vis(b.x,b.y,60))continue;if(hs(b.x,b.y)<.55)continue;
    for(let j=0;j<2;j++){n++;const ph=hs(b.x+j,b.y)*TAU,x=b.x+Math.sin(TIME*.6+ph)*b.r*1.3+Math.cos(TIME*.23+ph*2)*14,y=b.y+Math.cos(TIME*.5+ph*1.7)*b.r*1.1;
      const bl=Math.max(0,Math.sin(TIME*(1.6+j*.7)+ph*3));if(bl<.2)continue;const q=toS(x,y);
      ctx.globalAlpha=bl*.85;ctx.fillStyle='rgba(200,255,120,.35)';ctx.beginPath();ctx.arc(q[0],q[1],5.5,0,TAU);ctx.fill();ctx.fillStyle='rgba(235,255,180,1)';ctx.beginPath();ctx.arc(q[0],q[1],1.6,0,TAU);ctx.fill()}}}
  ctx.restore()}
{const _d=drawSFAtmosphere;drawSFAtmosphere=function(){try{lit()}catch(e){}return _d.apply(this,arguments)}}
}
