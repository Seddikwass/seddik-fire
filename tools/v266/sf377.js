/* ===== v3.77 — Suspense : mur de feu en relief autour de la zone, sirène quand la tempête avance, balles qui te frôlent, largage avec sirène et fumée rouge ===== */
{
let TG=null,PT=null;
/* langues de feu : 4 dessins qui alternent */
function tongues(){if(TG)return;TG=[];for(let v=0;v<4;v++){const c=document.createElement('canvas');c.width=72;c.height=128;const g=c.getContext('2d');let s=33+v*71;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};g.globalCompositeOperation='lighter';
    for(let i=0;i<64;i++){const u=Math.pow(R(),1.25),y=118-u*104,w=(1-u)*24+3,x=36+Math.sin(u*5+v*1.7)*9*u+(R()-.5)*w*1.3,r=(1-u)*15+4,q=g.createRadialGradient(x,y,0,x,y,r),C=u<.28?'255,226,140':u<.6?'255,138,34':'214,48,14';q.addColorStop(0,'rgba('+C+','+(.34*(1-u*.45)).toFixed(3)+')');q.addColorStop(1,'rgba('+C+',0)');g.fillStyle=q;g.fillRect(x-r,y-r*1.6,r*2,r*3.2)}TG.push(c)}}
function smokeTile(){if(PT)return PT;if(!SFSPR)return null;const c=document.createElement('canvas');c.width=c.height=384;const g=c.getContext('2d');let s=7;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<26;i++){const x=R()*384,y=R()*384,r=60+R()*70,m=SFSPR.dark[i%3];g.globalAlpha=.3;for(const a of [-384,0,384])for(const b of [-384,0,384])g.drawImage(m,x+a-r,y+b-r,r*2,r*2)}PT=ctx.createPattern(c,'repeat');return PT}
const _s=drawStorm;
drawStorm=function(x0,y0,vw,vh,z){if(LOWD)return _s.apply(this,arguments);tongues();const cx=zone.cx,cy=zone.cy,r=Math.max(zone.r,.5),half=Math.hypot(vw,vh)/2+90,dc=Math.hypot(cam.x-cx,cam.y-cy);if(r-dc>half+90)return;
  ctx.save();ctx.beginPath();ctx.rect(x0-20,y0-20,vw+40,vh+40);ctx.arc(cx,cy,r,0,TAU,true);ctx.fillStyle='rgba(96,20,6,.34)';ctx.fill('evenodd');const p=smokeTile();
  if(p&&Q.hi){ctx.save();ctx.clip('evenodd');const o=(TIME*26)%384,o2=(TIME*11)%384;ctx.translate(o,o2);ctx.globalAlpha=.42;ctx.fillStyle=p;ctx.fillRect(x0-20-o,y0-20-o2,vw+40,vh+40);ctx.restore()}
  if(dc-r>half+90||r<2){ctx.restore();return}
  /* rideau en relief : cercles de plus en plus hauts */
  const H=105,N=Q.hi?9:5;ctx.globalCompositeOperation='lighter';for(let i=0;i<N;i++){const h=i/N*H,sc=1+PK*h,X=cam.x+(cx-cam.x)*sc,Y=cam.y+(cy-cam.y)*sc+PTY*h,R=r*sc+i*2.2,k=1-i/N;ctx.beginPath();ctx.arc(X,Y,R,0,TAU);ctx.lineWidth=15;ctx.strokeStyle='rgba('+(i<2?'255,150,50':i<5?'240,80,20':'170,34,10')+','+(k*k*.13).toFixed(3)+')';ctx.stroke()}
  /* langues de feu et braises */
  let a0=0,a1=TAU;const st=26,da=st/Math.max(r,20);if(r>half){const ac=Math.atan2(cam.y-cy,cam.x-cx),sp=Math.min(Math.PI,(half+60)/r*1.2);a0=ac-sp;a1=ac+sp}
  const i0=Math.floor(a0/da),i1=Math.ceil(a1/da);for(let i=i0;i<=i1;i++){const a=i*da,ca=Math.cos(a),sa=Math.sin(a),px=cx+ca*r,py=cy+sa*r;if(px<x0-90||px>x0+vw+90||py<y0-90||py>y0+vh+90)continue;const q=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,h=H*(.62+.3*Math.sin(TIME*5+i*1.7)+.2*Math.sin(TIME*8.3+q*9));
    let vx=(px-cam.x)*PK*h+ca*h*.42,vy=(py-cam.y)*PK*h+PTY*h+sa*h*.42;const L=Math.max(24,Math.hypot(vx,vy)*1.35),an=Math.atan2(vy,vx)+Math.PI/2+Math.sin(TIME*3+i)*.12,m=TG[(i+(TIME*7+q*4|0))&3];ctx.save();ctx.translate(px,py);ctx.rotate(an);ctx.globalAlpha=.62;ctx.drawImage(m,-21,-L,42,L*1.1);ctx.restore();
    if(Q.hi){const u=(TIME*(.5+q*.5)+q*7)%1,z2=u*170,s2=1+PK*z2,ex=px+ca*18*u+Math.sin(TIME*4+i)*9,ey=py+sa*18*u;ctx.globalAlpha=(1-u)*.95;ctx.fillStyle=u<.5?'#ffd98a':'#ff7a2a';ctx.beginPath();ctx.arc(cam.x+(ex-cam.x)*s2,cam.y+(ey-cam.y)*s2+PTY*z2,1.9*(1-u*.5),0,TAU);ctx.fill()}}
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;for(const [w,c] of [[12,'rgba(255,96,20,.28)'],[4,'rgba(255,150,50,.8)'],[1.5,'rgba(255,232,170,.95)']]){ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}ctx.restore()};
/* sirène (deux tons qui montent et descendent) */
function siren(vol,pan,n){if(!AC||!stats.sound)return;try{const t=AC.currentTime,o=sOut(vol,pan||0);for(let i=0;i<n;i++){tone(o,t+i*1.5,.78,'sawtooth',300,620,.16);tone(o,t+i*1.5+.74,.78,'sawtooth',620,300,.16);tone(o,t+i*1.5,.78,'sine',302,626,.3);tone(o,t+i*1.5+.74,.78,'sine',626,302,.3)}}catch(e){}}
let zs='',dp=null,SUP=0,lt=0;
function watch(dt){if(game.mode!=='play'||!player){zs='';dp=null;SUP=0;return}if(zone.st!==zs){if(zs==='wait'&&zone.st==='shrink')siren(.3,0,2);zs=zone.st}
  if(dplane!==dp){if(dplane&&!dp)siren(.2,sndPan(dplane.x),2);dp=dplane}
  /* une balle qui passe tout près assombrit les bords un court instant */
  for(const b of bullets)if(b.wz===1&&!b._sp){b._sp=1;SUP=Math.min(1,SUP+.3);if(!reduceMotion)cam.shake=Math.min(.35,cam.shake+.05)}SUP=Math.max(0,SUP-dt*.75)}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{watch(dt)}catch(e){}return r}}
let VG=null,vk='';
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_a.apply(this,arguments);try{if(SUP>.02&&!LOWD&&game.mode==='play'){const k=VW+'x'+VH;if(vk!==k){vk=k;VG=document.createElement('canvas');VG.width=160;VG.height=90;const g=VG.getContext('2d'),q=g.createRadialGradient(80,45,28,80,45,92);q.addColorStop(0,'rgba(8,6,10,0)');q.addColorStop(1,'rgba(8,6,10,.95)');g.fillStyle=q;g.fillRect(0,0,160,90)}ctx.save();ctx.globalAlpha=Math.min(.8,SUP);ctx.drawImage(VG,0,0,VW,VH);ctx.restore()}}catch(e){}return r}}
/* largage : colonne de fumée rouge au-dessus de la caisse, feux clignotants sous l'avion */
function flare(){if(!SFSPR||LOWD)return;for(const d of drops){if(!d.landed||!(d.smoke>0)||!vis(d.x,d.y,320))continue;const N=MOBF?9:13,al=Math.min(1,d.smoke/8);ctx.save();for(let i=0;i<N;i++){const u=(TIME*.17+i/N)%1,z=u*230,sc=1+PK*z,x=d.x+u*u*80+Math.sin(TIME+i*2)*10*u,y=d.y+u*u*24;ctx.globalAlpha=al*(u<.1?u*10:1)*Math.pow(1-u,1.1)*.6;ctx.save();ctx.translate(cam.x+(x-cam.x)*sc,cam.y+(y-cam.y)*sc+PTY*z);ctx.rotate(i+TIME*.25);const s=13+u*48;ctx.drawImage(SFSPR.red[i&1],-s,-s,s*2,s*2);ctx.restore()}ctx.restore()}
  if(dplane&&vis(dplane.x,dplane.y,300)&&TIME%1<.22){const c=Math.cos(dplane.ang),s=Math.sin(dplane.ang);ctx.save();ctx.globalCompositeOperation='lighter';for(const k of [-1,1]){const x=dplane.x-s*k*95,y=dplane.y+c*k*95;ctx.globalAlpha=.9;ctx.drawImage(SFSPR.glow,x-30,y-30,60,60)}ctx.restore()}}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{flare()}catch(e){}return r}}
}
