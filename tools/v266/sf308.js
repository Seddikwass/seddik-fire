/* ===== v3.08 — Nuages qui passent devant le soleil, reflets sur les toits en tôle, brume du matin sur la mer ===== */
{
let LZ=1;{const _d=drawDetailCached;drawDetailCached=function(x0,y0,x1,y1,z){LZ=z||LZ;return _d.apply(this,arguments)}}
const wet=()=>document.body.classList.contains('sfRain');
const toScr=(x,y)=>{const dx=(x-cam.x)*LZ,dy=(y-cam.y)*LZ;if(!CAMROT)return[VW/2+dx,VH/2+dy];const c=Math.cos(CAMROT),s=Math.sin(CAMROT);return[VW/2+dx*c-dy*s,VH/2+dx*s+dy*c]};
/* ---------- 1. GRANDS NUAGES QUI PASSENT DEVANT LE SOLEIL : leur ombre balaie l'île ---------- */
const CL={list:[],next:0,a:.5};
function clouds(){if(LOWD||stats.tod==='night'||wet()||game.mode==='lobby'||!player||player.inPlane)return;
  if(game.mode==='play'){if(!CL.next)CL.next=matchT+25;if(matchT>=CL.next&&CL.list.length<2){CL.next=matchT+35+Math.random()*40;const a=CL.a+(Math.random()-.5)*.4,R=1500;CL.list.push({x:player.x-Math.cos(a)*R+(Math.random()-.5)*600,y:player.y-Math.sin(a)*R+(Math.random()-.5)*600,a,sp:55+Math.random()*30,rx:700+Math.random()*400,ry:420+Math.random()*250,t:matchT})}}
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
  for(let i=CL.list.length-1;i>=0;i--){const c=CL.list[i],age=matchT-c.t;c.x=c.x;const px=c.x+Math.cos(c.a)*c.sp*age,py=c.y+Math.sin(c.a)*c.sp*age;if(age>3400/c.sp){CL.list.splice(i,1);continue}
    const q=toScr(px,py),rx=c.rx*LZ,ry=c.ry*LZ;if(q[0]<-rx||q[1]<-rx||q[0]>VW+rx||q[1]>VH+rx)continue;ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(c.a+(CAMROT||0));ctx.scale(1,ry/rx);
    const g=ctx.createRadialGradient(0,0,rx*.15,0,0,rx);g.addColorStop(0,'rgba(22,30,48,.24)');g.addColorStop(.55,'rgba(22,30,48,.15)');g.addColorStop(1,'rgba(22,30,48,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,TAU);ctx.fill();ctx.restore()}
  ctx.restore()}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){try{clouds()}catch(e){}return _a.apply(this,arguments)}}
/* ---------- 2. REFLETS DU SOLEIL SUR LES TOITS EN TÔLE (hangars, entrepôts, fermes, cabanes) ---------- */
const METAL=new Set(['port','mil','farm']);
function glints(){if(LOWD||stats.tod==='night'||wet()||(game.mode!=='play'&&game.mode!=='paused'))return;ctx.save();ctx.globalCompositeOperation='lighter';
  for(const b of blds){if(b.pr)continue;let K='';try{K=furnKind(b.st)}catch(e){}if(!METAL.has(K)&&b.st!=='hut'&&b.st!=='cabin'&&!(b.label&&/^H-\d/.test(b.label)))continue;if(b.al!=null&&b.al<.6)continue;if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;
    const h=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0,per=7+(h%5),ph=((TIME+(h%97)/10)%per)/per;if(ph>.28)continue;const u=ph/.28,al=Math.sin(u*Math.PI);
    ctx.save();const _h=b.fh||FH,_sc=1+PK*_h;ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc);ctx.beginPath();ctx.rect(b.x,b.y,b.w,b.h);ctx.clip();const x=b.x-b.w*.3+u*b.w*1.6,g=ctx.createLinearGradient(x-26,b.y,x+26,b.y+b.h*.4);g.addColorStop(0,'rgba(255,250,230,0)');g.addColorStop(.5,'rgba(255,250,230,'+(.32*al).toFixed(3)+')');g.addColorStop(1,'rgba(255,250,230,0)');ctx.fillStyle=g;ctx.fillRect(b.x,b.y,b.w,b.h);
    const sx=b.x+b.w*(.2+.6*((h>>>4)%100)/100),sy=b.y+b.h*(.2+.6*((h>>>9)%100)/100);if(u>.35&&u<.65){const r=6+10*Math.sin((u-.35)/.3*Math.PI);ctx.fillStyle='rgba(255,255,240,.9)';ctx.beginPath();ctx.moveTo(sx-r,sy);ctx.lineTo(sx,sy-1.4);ctx.lineTo(sx+r,sy);ctx.lineTo(sx,sy+1.4);ctx.closePath();ctx.moveTo(sx,sy-r);ctx.lineTo(sx+1.4,sy);ctx.lineTo(sx,sy+r);ctx.lineTo(sx-1.4,sy);ctx.closePath();ctx.fill()}
    ctx.restore()}
  ctx.restore()}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{glints()}catch(e){}return r}}
/* ---------- 3. BRUME DU MATIN QUI FLOTTE AU RAS DE LA MER ---------- */
const MI={list:[]};
function seaMist(){if(LOWD||stats.tod==='night'||game.mode==='lobby'||matchT>110||(game.mode!=='play'&&game.mode!=='paused'))return;const k=matchT<70?1:1-(matchT-70)/40;
  if(game.mode==='play'&&MI.list.length<9&&Math.random()<.15){const x=V.x0+Math.random()*(V.x1-V.x0),y=V.y0+Math.random()*(V.y1-V.y0);if(isWater(x,y)&&isWater(x+120,y)&&isWater(x-120,y))MI.list.push({x,y,r:90+Math.random()*90,t:TIME,s:8+Math.random()*10})}
  ctx.save();for(let i=MI.list.length-1;i>=0;i--){const m=MI.list[i],age=TIME-m.t;if(age>26||!vis(m.x,m.y,900)){MI.list.splice(i,1);continue}const f=Math.min(1,age/4,(26-age)/5)*k;const x=m.x+age*m.s;if(!vis(x,m.y,m.r*2))continue;
    ctx.save();ctx.translate(x,m.y);ctx.scale(2.2,.55);const g=ctx.createRadialGradient(0,0,0,0,0,m.r);g.addColorStop(0,'rgba(240,246,250,'+(.22*f).toFixed(3)+')');g.addColorStop(1,'rgba(240,246,250,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,m.r,0,TAU);ctx.fill();ctx.restore()}ctx.restore()}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{seaMist()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){CL.list=[];CL.next=0;CL.a=Math.random()*TAU;MI.list=[];return _s.apply(this,arguments)}}
}
