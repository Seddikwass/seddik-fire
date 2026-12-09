/* ===== v2.81 — Lumières dynamiques : tirs, explosions, feux et traçantes éclairent la scène ===== */
{
let SPR=null;const EXL=[];
function spr(){if(SPR)return SPR;SPR=document.createElement('canvas');SPR.width=SPR.height=128;const g=SPR.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);
  r.addColorStop(0,'rgba(255,214,150,1)');r.addColorStop(.25,'rgba(255,168,84,.62)');r.addColorStop(.6,'rgba(255,120,40,.2)');r.addColorStop(1,'rgba(255,100,30,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return SPR}
{const _e=explode;explode=function(x,y,R){try{EXL.push({x:x,y:y,R:Math.max(60,+R||120),t:performance.now()});if(EXL.length>12)EXL.shift()}catch(e){}return _e.apply(this,arguments)}}
function lights(){if(game.mode!=='play'&&game.mode!=='paused')return;if(!player||player.inPlane||reduceMotion&&false)return;
  const CINE=!stats.camClassic&&!reduceMotion,z=cam.z*(CINE?1+(cam.zp||0):1),RC=Math.cos(CAMROT),RS=Math.sin(CAMROT);
  const toS=(x,y)=>{const dx=(x-cam.x)*z,dy=(y-cam.y)*z;return[dx*RC-dy*RS+VW/2,dx*RS+dy*RC+VH/2]};
  const night=stats.tod==='night',S=spr(),now=performance.now();
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';
  const glow=(x,y,R,a)=>{if(a<=.01)return;const q=toS(x,y),r=R*z;if(q[0]<-r||q[1]<-r||q[0]>VW+r||q[1]>VH+r)return;ctx.globalAlpha=Math.min(1,a);ctx.drawImage(S,q[0]-r,q[1]-r,r*2,r*2)};
  /* éclair des tirs : le sol et les murs autour du canon s'illuminent un instant */
  for(const e of ents){if(!e.alive||e.inPlane||e.air>0||!(e.firedT>1.04))continue;const k=(e.firedT-1.04)/.16,f=.75+Math.random()*.25,R=e.r||15;
    glow(e.x+Math.cos(e.angle)*R*1.9,e.y+Math.sin(e.angle)*R*1.9,(night?150:95)*f,(night?.62:.3)*k)}
  /* explosions : grande lueur orangée qui s'éteint, avec un flash blanc au début */
  for(let i=EXL.length-1;i>=0;i--){const b=EXL[i],t=(now-b.t)/1000;if(t>.9){EXL.splice(i,1);continue}const k=1-t/.9;
    glow(b.x,b.y,b.R*(2.2+t*1.4),(night?1:.6)*k*k);if(t<.12){ctx.globalAlpha=(1-t/.12)*(night?.22:.12);ctx.fillStyle='#fff2dc';ctx.fillRect(0,0,VW,VH)}}
  /* feux : lueur qui vacille */
  if(typeof fires!=='undefined')for(const f of fires){const fl=.8+.2*Math.sin(TIME*13+(f.seed||0))+Math.random()*.08;glow(f.x,f.y,(f.r||40)*(night?3.2:2.2)*fl,(night?.5:.2)*Math.min(1,(f.t||1)/1.2))}
  /* traçantes : lumineuses dans la nuit */
  if(night&&!LOWD){ctx.lineCap='round';for(const b of bullets){const q=toS(b.x,b.y),p=toS(b.x-b.vx*.03,b.y-b.vy*.03);if(q[0]<-40||q[1]<-40||q[0]>VW+40||q[1]>VH+40)continue;
    ctx.globalAlpha=.5;ctx.strokeStyle='rgba(255,180,90,.8)';ctx.lineWidth=7*Math.max(.6,z);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();
    ctx.globalAlpha=1;ctx.strokeStyle='rgba(255,240,200,.95)';ctx.lineWidth=2;ctx.stroke()}}
  ctx.restore()}
{const _d=drawSFAtmosphere;drawSFAtmosphere=function(){try{lights()}catch(e){}return _d.apply(this,arguments)}}
}
