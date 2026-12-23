/* ===== v2.86 — Drapeaux et linge au vent sur les toits, brume du matin, reflets de lune sur la mer ===== */
{
const hs=(a,b)=>{const h=Math.sin(a*12.9898+b*78.233)*43758.5453;return h-Math.floor(h)};
let FLG=null;
function flag(){if(FLG)return FLG;FLG=document.createElement('canvas');FLG.width=60;FLG.height=40;const g=FLG.getContext('2d');
  g.fillStyle='#e70013';g.fillRect(0,0,60,40);g.fillStyle='#fff';g.beginPath();g.arc(30,20,10,0,TAU);g.fill();
  g.fillStyle='#e70013';g.beginPath();g.arc(30,20,7.5,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(32,20,6,0,TAU);g.fill();
  g.fillStyle='#e70013';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?1.9:4.5;g.lineTo(32.5+Math.cos(a)*r,20+Math.sin(a)*r)}g.closePath();g.fill();return FLG}
const CL=['#f2efe6','#3f6fb5','#d84a3a','#f0c24a','#6aa75a','#e9e2d0','#8e5ea8','#2d2d33'];
function roofs(){if(game.mode!=='play'&&game.mode!=='paused')return;if(LOWD||typeof blds==='undefined')return;const wa=Math.atan2(.4,1),wind=TIME;
  for(const b of blds){if(b.pr)continue;if(b.w<70||b.h<70||!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;const al=b.al==null?1:b.al;if(al<.3)continue;let r=hs(b.x,b.y);if(r>=.14&&(b._co||b._rk==='patio'||b._rk==='coupole'||!/^(med|ksar|res)/.test(b.st||'')||mapTheme()==='wood'))continue;const h=b.fh||FH,sc=1+PK*h,ty=PTY*h;
    if(r>.42)continue;ctx.save();ctx.globalAlpha=al;ctx.translate(cam.x*(1-sc),cam.y*(1-sc)+ty);ctx.scale(sc,sc);
    if(r<.14){/* drapeau tunisien qui flotte en haut d'un mât */
      const px=b.x+b.w-14,py=b.y+14,F=flag(),N=10,W=34,H=22;
      ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(px+3,py+3,4,3,0,0,TAU);ctx.fill();
      ctx.save();ctx.translate(px,py);ctx.rotate(wa);
      for(let i=0;i<N;i++){const t=i/N,w=Math.sin(wind*7-i*.9+b.x)*3.2*t,sh=Math.cos(wind*7-i*.9+b.x)*.18*t;
        ctx.drawImage(F,i*6,0,6,40,t*W,-H/2+w,W/N+.6,H);if(sh)( ctx.fillStyle=sh>0?'rgba(255,255,255,'+sh+')':'rgba(0,0,0,'+(-sh)+')',ctx.fillRect(t*W,-H/2+w,W/N+.6,H))}
      ctx.restore();ctx.fillStyle='#dcdcdc';ctx.beginPath();ctx.arc(px,py,2.6,0,TAU);ctx.fill();ctx.fillStyle='#888';ctx.beginPath();ctx.arc(px,py,1.2,0,TAU);ctx.fill()}
    else{/* corde à linge tendue sur le toit avec du linge qui bat au vent */
      const vert=b.h>b.w,x1=vert?b.x+b.w*.3:b.x+14,y1=vert?b.y+14:b.y+b.h*.35,x2=vert?x1:b.x+b.w-14,y2=vert?b.y+b.h-14:y1,L=Math.hypot(x2-x1,y2-y1),n=Math.max(3,Math.min(7,Math.floor(L/22)));
      ctx.strokeStyle='rgba(60,50,40,.7)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
      for(let i=0;i<n;i++){const t=(i+.6)/(n+.2),x=x1+(x2-x1)*t,y=y1+(y2-y1)*t,c=CL[Math.floor(hs(b.x+i,b.y-i)*CL.length)],w=8+hs(i,b.x)*6,l=10+hs(b.y,i)*7;
        const fl=Math.sin(wind*5.5+i*1.3+b.y)*.32;ctx.save();ctx.translate(x,y);ctx.rotate(wa+fl);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(2,-w/2+2,l,w);ctx.fillStyle=c;ctx.fillRect(0,-w/2,l,w);
        ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(l*.55,-w/2,l*.45,w);ctx.restore()}}
    ctx.restore()}}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{roofs()}catch(e){}return r}}
/* brume du matin au début des parties, reflets de lune la nuit (dessinés par-dessus l'image) */
let MS=null;function mist(){if(MS)return MS;MS=document.createElement('canvas');MS.width=MS.height=128;const g=MS.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(.5,'rgba(255,255,255,.4)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return MS}
function screenFx(){if(game.mode!=='play'&&game.mode!=='paused')return;if(!player||player.inPlane||reduceMotion||LOWD)return;
  const night=stats.tod==='night',CINE=!stats.camClassic,z=cam.z*(CINE?1+(cam.zp||0):1),RC=Math.cos(CAMROT),RS=Math.sin(CAMROT);
  const toS=(x,y)=>{const dx=(x-cam.x)*z,dy=(y-cam.y)*z;return[dx*RC-dy*RS+VW/2,dx*RS+dy*RC+VH/2]};
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
  if(!night&&matchT<75){const k=matchT<45?1:1-(matchT-45)/30,M=mist();ctx.globalAlpha=.12*k;
    for(let i=0;i<7;i++){const ph=hs(i,3.1),x=((ph*1400+TIME*(8+i*2))%(WS))-0,y=hs(i,7.7)*WS,cx=player.x+((x+player.x*0)%1600)-800,cy=player.y+(y%1000)-500,q=toS(cx,cy),R=(260+ph*200)*z;
      ctx.drawImage(M,q[0]-R,q[1]-R*.6,R*2,R*1.2)}}
  if(night&&Q.hi&&V){ctx.globalCompositeOperation='lighter';const G=46,cx0=Math.floor(V.x0/G),cy0=Math.floor(V.y0/G),cx1=Math.ceil(V.x1/G),cy1=Math.ceil(V.y1/G);
    if((cx1-cx0)*(cy1-cy0)<900)for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++){const h=hs(cx,cy);if(h<.45)continue;const x=cx*G+h*G,y=cy*G+hs(cy,cx)*G;if(!isWater(x,y))continue;
      const band=Math.exp(-Math.pow(((x-cam.x)-(y-cam.y)*.35)/260,2)),bl=Math.max(0,Math.sin(TIME*(2+h*3)+h*40));const a=(.08+band*.55)*bl;if(a<.04)continue;
      const q=toS(x,y),w=(4+band*10)*Math.max(.6,z);ctx.globalAlpha=a;ctx.fillStyle='#dfe9ff';ctx.fillRect(q[0]-w/2,q[1]-.8,w,1.6)}}
  ctx.restore()}
{const _d=drawSFAtmosphere;drawSFAtmosphere=function(){try{screenFx()}catch(e){}return _d.apply(this,arguments)}}
}
