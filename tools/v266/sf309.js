/* ===== v3.09 — Vagues qui se brisent sur les rochers, gouttes de pluie sur l'écran, ronds de pluie sur l'eau ===== */
{
const wet=()=>document.body.classList.contains('sfRain');
/* ---------- 1. VAGUES QUI SE BRISENT SUR LES ROCHERS DU BORD DE MER ---------- */
const RK={key:'',list:[]};
function rockScan(){const key=(MAP&&MAP.id)+':'+WS+':'+solids.length;if(RK.key===key)return;RK.key=key;RK.list=[];
  for(const s of solids){if(s.k!=='rock')continue;const R=(s.r||16)+14;let w=0,dx=0,dy=0;for(let i=0;i<8;i++){const a=i*TAU/8,x=s.x+Math.cos(a)*R,y=s.y+Math.sin(a)*R;if(isWater(x,y)){w++;dx+=Math.cos(a);dy+=Math.sin(a)}}
    if(w>=2)RK.list.push({x:s.x,y:s.y,r:s.r||16,a:Math.atan2(dy,dx),full:w>=7,ph:Math.random()*5,per:4+Math.random()*3})}
  /* rochers de bord de mer ajoutés en décor dans l'eau peu profonde, là où la côte en manque */
  const st=60,hs=(x,y,k)=>{let n=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(k|0,1442695041))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295};
  for(let x=st;x<WS-st;x+=st)for(let y=st;y<WS-st;y+=st){if(hs(x,y,3)>.055)continue;const cx=x+(hs(x,y,4)-.5)*30,cy=y+(hs(x,y,5)-.5)*30;if(!isWater(cx,cy))continue;let ld=null;
    for(let i=0;i<8;i++){const a=i*TAU/8;if(!isWater(cx+Math.cos(a)*40,cy+Math.sin(a)*40)){ld=a;break}}if(ld===null)continue;if(!isWater(cx+Math.cos(ld+Math.PI)*30,cy+Math.sin(ld+Math.PI)*30))continue;
    const r=9+hs(x,y,6)*11,pts=[];for(let i=0;i<9;i++){const a=i/9*TAU;pts.push([Math.cos(a)*r*(.75+hs(x+i,y,7)*.35),Math.sin(a)*r*(.75+hs(x,y+i,8)*.35)])}
    RK.list.push({x:cx,y:cy,r,a:ld+Math.PI,full:false,ph:hs(x,y,9)*5,per:4+hs(x,y,10)*3,deco:pts})}}
function surf(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;try{rockScan()}catch(e){return}if(!RK.list.length)return;ctx.save();ctx.lineCap='round';
  for(const k of RK.list){if(!vis(k.x,k.y,k.r+80))continue;if(k.deco&&!k._p){k._p=1}const t=((TIME+k.ph)%k.per)/k.per;
    for(let j=0;j<2;j++){const u=(t+j*.5)%1,rad=k.r+4+u*30,al=(1-u)*(1-u)*.75;ctx.strokeStyle='rgba(250,253,255,'+al.toFixed(3)+')';ctx.lineWidth=2.6*(1-u)+.6;const span=k.full?Math.PI:1.25;
      ctx.beginPath();for(let q=-span;q<=span;q+=.12){const a=k.a+q,rr=rad+Math.sin(q*7+k.ph*3)*2.2;const x=k.x+Math.cos(a)*rr,y=k.y+Math.sin(a)*rr;q===-span?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}
    const hit=t<.12;if(hit){const g=ctx.createRadialGradient(k.x+Math.cos(k.a)*k.r,k.y+Math.sin(k.a)*k.r,0,k.x+Math.cos(k.a)*k.r,k.y+Math.sin(k.a)*k.r,k.r*1.4);g.addColorStop(0,'rgba(255,255,255,'+(.55*(1-t/.12)).toFixed(3)+')');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(k.x+Math.cos(k.a)*k.r,k.y+Math.sin(k.a)*k.r,k.r*1.4,0,TAU);ctx.fill()}
    if(k.deco){ctx.save();ctx.translate(k.x,k.y);ctx.fillStyle='rgba(10,30,40,.35)';ctx.beginPath();k.deco.forEach((q,i)=>i?ctx.lineTo(q[0]+3,q[1]+3):ctx.moveTo(q[0]+3,q[1]+3));ctx.closePath();ctx.fill();
      const g2=ctx.createLinearGradient(-k.r,-k.r,k.r,k.r);g2.addColorStop(0,'#8d8a80');g2.addColorStop(.55,'#5f5c55');g2.addColorStop(1,'#3e3c38');ctx.fillStyle=g2;ctx.beginPath();k.deco.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.ellipse(-k.r*.3,-k.r*.35,k.r*.35,k.r*.18,-.6,0,TAU);ctx.fill();ctx.strokeStyle='rgba(40,70,60,.5)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,k.r*.85,k.a-1,k.a+1);ctx.stroke();ctx.restore()}
    if(game.mode==='play'&&hit&&!k._s){k._s=1;if(parts.length<500)puff(k.x+Math.cos(k.a)*k.r,k.y+Math.sin(k.a)*k.r,MOBF?3:5,'rgba(245,250,255,.75)',60,.6,4,-5)}if(!hit)k._s=0}
  ctx.restore()}
/* ---------- 2. RONDS DE PLUIE À LA SURFACE DE L'EAU ---------- */
const RR=[];
function rainRings(dt){if(!wet()||LOWD||(game.mode!=='play'&&game.mode!=='paused')){RR.length=0;return}const n=MOBF?5:9;for(let i=0;i<n;i++){const x=V.x0+Math.random()*(V.x1-V.x0),y=V.y0+Math.random()*(V.y1-V.y0);if(isWater(x,y)){RR.push({x,y,t:TIME});if(RR.length>160)RR.shift()}}
  ctx.save();ctx.lineWidth=1;for(let i=RR.length-1;i>=0;i--){const r=RR[i],a=TIME-r.t;if(a>.9){RR.splice(i,1);continue}const u=a/.9;ctx.strokeStyle='rgba(225,238,250,'+(.5*(1-u)).toFixed(3)+')';ctx.beginPath();ctx.ellipse(r.x,r.y,2+u*11,1.4+u*7,0,0,TAU);ctx.stroke()}ctx.restore()}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{surf()}catch(e){}try{rainRings()}catch(e){}return r}}
/* ---------- 3. GOUTTES DE PLUIE QUI COULENT SUR L'ÉCRAN PENDANT L'ORAGE ---------- */
const DR=[];let dT=0;
function lens(){if(!wet()||game.mode==='lobby'||reduceMotion){DR.length=0;return}const p=player;if(!p||p.inPlane)return;const W=VW,H=VH,now=TIME,dt=clamp(now-(dT||now),0,.1);dT=now;
  const inside=(()=>{try{const b=bldAt(p.x,p.y);return !!b}catch(e){return false}})();if(!inside&&DR.length<(MOBF?14:22)&&Math.random()<.3)DR.push({x:Math.random()*W,y:Math.random()*H*.85,r:5+Math.random()*8,t:now,v:0,slide:Math.random()<.45,tr:[]});
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
  for(let i=DR.length-1;i>=0;i--){const d=DR[i],a=now-d.t;if(a>6||d.y>H+20){DR.splice(i,1);continue}if(d.slide&&a>.8){d.v=Math.min(160,d.v+dt*140);d.y+=d.v*dt;d.x+=Math.sin(a*3+i)*.3;if(d.tr.length<40&&Math.random()<.6)d.tr.push({x:d.x,y:d.y-d.r*.6,r:d.r*.35})}
    const f=Math.min(1,(6-a)/1.2);for(const q of d.tr){ctx.fillStyle='rgba(220,232,245,'+(.16*f).toFixed(3)+')';ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,TAU);ctx.fill()}
    const g=ctx.createRadialGradient(d.x-d.r*.35,d.y-d.r*.4,d.r*.1,d.x,d.y,d.r);g.addColorStop(0,'rgba(255,255,255,'+(.4*f).toFixed(3)+')');g.addColorStop(.45,'rgba(200,220,240,'+(.12*f).toFixed(3)+')');g.addColorStop(.85,'rgba(30,45,65,'+(.32*f).toFixed(3)+')');g.addColorStop(1,'rgba(30,45,65,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(d.x,d.y,d.r*.9,d.r,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(235,245,255,'+(.35*f).toFixed(3)+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(d.x,d.y,d.r*.9,d.r,0,Math.PI*.15,Math.PI*.85);ctx.stroke();ctx.fillStyle='rgba(255,255,255,'+(.8*f).toFixed(3)+')';ctx.beginPath();ctx.arc(d.x-d.r*.3,d.y-d.r*.38,d.r*.16,0,TAU);ctx.fill()}
  ctx.restore()}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_a.apply(this,arguments);try{lens()}catch(e){}return r}}
}
