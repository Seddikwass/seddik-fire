/* ===== v2.91 — Vol au-dessus des nuages : vraie couche de nuages blancs pendant l'avion et le saut, vent de chute ===== */
{
const SP=[];let CL=null,last=0,lx=null,ly=null;
function sprites(){if(SP.length)return SP;for(let v=0;v<3;v++){const c=document.createElement('canvas');c.width=320;c.height=220;const g=c.getContext('2d');
  const blob=(x,y,r,a,col)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col+a+')');q.addColorStop(.55,col+(a*.75)+')');q.addColorStop(1,col+'0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
  let s=v*97+11;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
  for(let i=0;i<16;i++){const x=70+R()*180,y=70+R()*80,r=34+R()*46;blob(x+6,y+12,r,.16,'rgba(120,135,160,')}
  for(let i=0;i<22;i++){const x=60+R()*200,y=60+R()*90,r=26+R()*44;blob(x,y,r,.5,'rgba(255,255,255,')}
  for(let i=0;i<10;i++){const x=80+R()*160,y=55+R()*50,r=18+R()*26;blob(x-4,y-6,r,.35,'rgba(255,252,244,')}
  SP.push(c)}return SP}
function make(){CL=[];const n=MOBF?18:26;for(let i=0;i<n;i++)CL.push({x:Math.random()*WS,y:Math.random()*WS,s:500+Math.random()*700,v:Math.floor(Math.random()*3),h:.7+Math.random()*.6,dx:12+Math.random()*10})}
function phase(){if(!player)return 0;if(player.inPlane)return 1;if(player.air>0)return Math.min(1,player.air*1.15);return 0}
function clouds(){if(game.mode!=='play'&&game.mode!=='paused'){lx=null;return}if(reduceMotion)return;const k=phase();if(k<=0.01){lx=null;return}if(!CL)make();const S=sprites();
  const now=performance.now()/1000,dt=Math.min(.1,last?now-last:0);last=now;const night=stats.tod==='night';
  const CINE=!stats.camClassic,z=cam.z*(CINE?1+(cam.zp||0):1),RC=Math.cos(CAMROT),RS=Math.sin(CAMROT);
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
  for(const c of CL){c.x+=c.dx*dt;if(c.x>WS+800)c.x=-800;
    /* les nuages sont entre la caméra et le sol : ils défilent plus vite que le terrain (parallaxe) */
    const pz=z*(1+c.h*(.6+k*.9)),dx=(c.x-cam.x)*pz,dy=(c.y-cam.y)*pz,qx=dx*RC-dy*RS+VW/2,qy=dx*RS+dy*RC+VH/2,w=c.s*pz,h=w*.69;
    if(qx+w/2<0||qx-w/2>VW||qy+h/2<0||qy-h/2>VH)continue;
    const dc=Math.hypot(qx-VW/2,qy-VH/2)/Math.max(VW,VH);ctx.globalAlpha=(night?.32:.82)*k*Math.min(1,.35+dc*1.4);
    if(night)ctx.filter='brightness(.45) saturate(.6)';ctx.drawImage(S[c.v],qx-w/2,qy-h/2,w,h);if(night)ctx.filter='none'}
  /* vent de chute pendant le saut */
  if(player.air>0&&!player.inPlane){const n=MOBF?26:40;ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.4;ctx.globalAlpha=.5*Math.min(1,player.air*1.5);ctx.beginPath();
    for(let i=0;i<n;i++){const a=(i*2.399)%TAU,ph=((now*1.6+i*.137)%1),r0=Math.max(VW,VH)*(.15+ph*.6),r1=r0+30+ph*60;ctx.moveTo(VW/2+Math.cos(a)*r0,VH/2+Math.sin(a)*r0);ctx.lineTo(VW/2+Math.cos(a)*r1,VH/2+Math.sin(a)*r1)}ctx.stroke()}
  ctx.restore()}
/* ombres des nuages sur le sol pendant la descente */
function shadows(){if(!CL||game.mode!=='play')return;const k=phase();if(k<=.01)return;ctx.save();ctx.fillStyle='rgba(10,16,24,.16)';ctx.globalAlpha=k;
  for(const c of CL){const x=c.x+90,y=c.y+130;if(!vis(x,y,c.s))continue;ctx.beginPath();ctx.ellipse(x,y,c.s*.42,c.s*.26,0,0,TAU);ctx.fill()}ctx.restore()}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_a.apply(this,arguments);try{clouds()}catch(e){}return r}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{shadows()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){CL=null;last=0;return _s.apply(this,arguments)}}
}
