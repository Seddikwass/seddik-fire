/* ===== v2.87 — Arbres et palmiers qui se balancent au vent, cheminées qui fument, braseros la nuit ===== */
{
const hs=(a,b)=>{const h=Math.sin(a*12.9898+b*78.233)*43758.5453;return h-Math.floor(h)};
const storm=()=>{const d=new Date().getDay();return d===1||d===4};
/* 1. balancement : la couronne des arbres bouge avec le vent, beaucoup plus pendant la tempête de sable */
{const _t=treeOff;treeOff=function(t){const o=_t.apply(this,arguments);try{if(!Q.hi||reduceMotion||game.mode==='lobby')return o;const st=storm(),amp=(t.k==='palm'?5.5:t.k==='pine'?2.5:3.2)*(st?2.6:1);
  const s=Math.sin(TIME*(st?2.2:1.2)+t.x*.013)+.45*Math.sin(TIME*(st?4.7:2.7)+t.y*.021),c=.93,sn=.37;return[o[0]+(s+(st?1.3:0))*amp*c,o[1]+(s+(st?1.3:0))*amp*sn]}catch(e){return o}}}
/* 2. toits : cheminées qui fument le jour, braseros allumés la nuit */
const EM=[];
function roofs(){EM.length=0;if(game.mode!=='play'&&game.mode!=='paused')return;if(LOWD||typeof blds==='undefined')return;const night=stats.tod==='night';
  for(const b of blds){if(b.pr)continue;if(b.w<70||b.h<70||!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;const al=b.al==null?1:b.al;if(al<.3)continue;const r=hs(b.y,b.x);if(r>.3)continue;
    const h=b.fh||FH,sc=1+PK*h,ty=PTY*h,x=b.x+18+hs(b.x,7)*(b.w-36),y=b.y+b.h-18-hs(b.y,3)*(b.h*.4);
    ctx.save();ctx.globalAlpha=al;ctx.translate(cam.x*(1-sc),cam.y*(1-sc)+ty);ctx.scale(sc,sc);
    if(night){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x+2,y+3,8,6,0,0,TAU);ctx.fill();ctx.fillStyle='#3a332d';ctx.beginPath();ctx.arc(x,y,7,0,TAU);ctx.fill();ctx.fillStyle='#1d1915';ctx.beginPath();ctx.arc(x,y,5,0,TAU);ctx.fill();
      for(let i=0;i<4;i++){const f=Math.sin(TIME*14+i*2.1+b.x)*.5+.5;ctx.fillStyle=i%2?'rgba(255,200,80,.9)':'rgba(255,120,40,.85)';ctx.beginPath();ctx.arc(x+Math.sin(i*1.7+TIME*6)*2,y+Math.cos(i*2.3+TIME*5)*2,2+f*2.2,0,TAU);ctx.fill()}}
    else{ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-3,y-2,11,9);ctx.fillStyle='#b9ab95';ctx.fillRect(x-5,y-5,10,10);ctx.fillStyle='#4a4038';ctx.fillRect(x-3,y-3,6,6)}
    ctx.restore();EM.push({x:cam.x+(x-cam.x)*sc,y:cam.y+(y-cam.y)*sc+ty,n:night,k:b.x})}}
let emT=0;
function emit(){if(game.mode!=='play'||!EM.length)return;emT-=1/60;if(emT>0)return;emT=.22;const st=storm();
  for(const e of EM){if(parts.length>460)break;if(e.n){if(Math.random()<.6)parts.push({x:e.x+rand(-3,3),y:e.y+rand(-3,3),vx:rand(-8,8)+12,vy:rand(-8,8)+5,l:.9,m:.9,s:rand(1.2,2.2),c:'#ffb24a',g:-14,em:1})}
    else parts.push({x:e.x+rand(-2,2),y:e.y+rand(-2,2),vx:(st?60:16)+rand(-6,6),vy:(st?24:6)+rand(-6,6),l:2.6,m:2.6,s:rand(6,10),c:'rgba(225,225,225,.35)',g:0,sm:1})}}
function glow(){if(!EM.length||stats.tod!=='night')return;const CINE=!stats.camClassic&&!reduceMotion,z=cam.z*(CINE?1+(cam.zp||0):1),RC=Math.cos(CAMROT),RS=Math.sin(CAMROT);
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';
  ctx.globalAlpha=1-.8*(self.sfBK||0);for(const e of EM){if(!e.n)continue;const dx=(e.x-cam.x)*z,dy=(e.y-cam.y)*z,qx=dx*RC-dy*RS+VW/2,qy=dx*RS+dy*RC+VH/2,R=(60+Math.sin(TIME*11+e.k)*6)*z;
    const g=ctx.createRadialGradient(qx,qy,0,qx,qy,R);g.addColorStop(0,'rgba(255,170,70,.55)');g.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=g;ctx.fillRect(qx-R,qy-R,R*2,R*2)}
  ctx.restore()}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{roofs();emit()}catch(e){}return r}}
{const _d=drawSFAtmosphere;drawSFAtmosphere=function(){try{glow()}catch(e){}return _d.apply(this,arguments)}}
}
