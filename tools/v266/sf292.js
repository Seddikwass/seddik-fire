/* ===== v2.92 — Arbres plus grands, maisons plus hautes, intérieurs décorés (tapis, plantes, lampes, coussins) ===== */
{
const hs=(a,b)=>{const h=Math.sin(a*12.9898+b*78.233)*43758.5453;return h-Math.floor(h)};
/* 1. arbres et palmiers plus grands (seul le feuillage grandit : le tronc et les collisions ne changent pas) */
{const _t=drawTree;drawTree=function(t){const r0=t.r;try{t.r=r0*(t.k==='palm'?1.38:1.3);return _t.apply(this,arguments)}finally{t.r=r0}}}
/* 2. bâtiments plus hauts : un vrai étage de plus, les murs et toits gagnent en relief */
function raise(){try{for(const b of blds){if(b._sfh)continue;b._sfh=1;const f=b.st==='tower'||b.st==='glass'?1.2:b.st==='hut'||b.st==='cabin'?1.25:1.5;b.fh=Math.round((b.fh||FH)*f)}}catch(e){}}
{const _s=startMatch;startMatch=function(){const r=_s.apply(this,arguments);raise();return r}}
/* 3. intérieurs : tapis tunisiens (kilim), plantes en pot, coussins, lampe, petite table basse */
const RUG=[];
function rug(v){if(RUG[v])return RUG[v];const c=document.createElement('canvas');c.width=128;c.height=88;const g=c.getContext('2d');
  const P=[['#9e2b25','#e3c07a','#1f3b5c','#f3ead6'],['#1f4e79','#d9a441','#8e2a22','#efe4cc'],['#6d2b4f','#e0b25a','#2f5d50','#f1e6d0'],['#b4522a','#2a3f5f','#e8c47c','#f4ecdc']][v%4];
  g.fillStyle=P[0];g.fillRect(0,0,128,88);g.strokeStyle=P[3];g.lineWidth=3;g.strokeRect(5,5,118,78);g.strokeStyle=P[1];g.lineWidth=2;g.strokeRect(10,10,108,68);
  for(let i=0;i<5;i++){const x=24+i*20;g.fillStyle=i%2?P[2]:P[1];g.beginPath();g.moveTo(x,24);g.lineTo(x+9,44);g.lineTo(x,64);g.lineTo(x-9,44);g.closePath();g.fill();g.fillStyle=P[3];g.beginPath();g.moveTo(x,36);g.lineTo(x+3.5,44);g.lineTo(x,52);g.lineTo(x-3.5,44);g.closePath();g.fill()}
  g.fillStyle=P[1];for(let x=14;x<116;x+=8){g.fillRect(x,14,4,3);g.fillRect(x,71,4,3)}
  g.strokeStyle=P[3];g.lineWidth=1;for(let y=4;y<86;y+=4){g.beginPath();g.moveTo(0,y);g.lineTo(-4,y+1);g.moveTo(128,y);g.lineTo(132,y+1);g.stroke()}
  const im=g.getImageData(0,0,128,88),d=im.data;for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*26;d[i]+=n;d[i+1]+=n;d[i+2]+=n}g.putImageData(im,0,0);RUG[v]=c;return c}
function plant(x,y,s,leaf){ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+3,y+4,8*s,6*s,0,0,TAU);ctx.fill();ctx.fillStyle='#a65a34';ctx.beginPath();ctx.arc(x,y,6.5*s,0,TAU);ctx.fill();ctx.fillStyle='#7d3f22';ctx.beginPath();ctx.arc(x,y,5*s,0,TAU);ctx.fill();
  for(let i=0;i<7;i++){const a=i*.9+leaf,l=(9+((i*7)%5))*s;ctx.fillStyle=i%2?'#3f7a32':'#5c9a3e';ctx.beginPath();ctx.ellipse(x+Math.cos(a)*l*.55,y+Math.sin(a)*l*.55,l*.55,2.6*s,a,0,TAU);ctx.fill()}}
function cushion(x,y,a,c){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(-7,-6,16,14);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-8,-7);ctx.quadraticCurveTo(0,-9,8,-7);ctx.quadraticCurveTo(10,0,8,7);ctx.quadraticCurveTo(0,9,-8,7);ctx.quadraticCurveTo(-10,0,-8,-7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(-5,-5,6,4);ctx.restore()}
function decor(){if(LOWD||typeof blds==='undefined'||game.mode==='lobby')return;const night=stats.tod==='night';
  for(const b of blds){if(b.al>.97||b.w<90||b.h<80||b.mil||!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)/2))continue;const h=hs(b.x,b.y),T=16;ctx.save();ctx.globalAlpha=Math.min(1,(1-b.al)*1.4);
    /* tapis au centre */const rw=Math.min(b.w-2*T-30,120),rh=Math.min(b.h-2*T-30,80);if(rw>40&&rh>30&&!(b.props&&b.props.length)&&/^(house|house2|house3|med|ksar|farm|hut|cabin)$/.test(b.st)){const cx=b.x+b.w/2,cy=b.y+b.h/2;ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(cx-rw/2+3,cy-rh/2+3,rw,rh);ctx.drawImage(rug(Math.floor(h*4)),cx-rw/2,cy-rh/2,rw,rh);
      /* table basse et théière */if(h>.35){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(cx+3,cy+3,12,0,TAU);ctx.fill();ctx.fillStyle='#7a4a26';ctx.beginPath();ctx.arc(cx,cy,12,0,TAU);ctx.fill();ctx.fillStyle='#c9a24a';ctx.beginPath();ctx.arc(cx,cy,9.5,0,TAU);ctx.fill();ctx.fillStyle='#e8e3d6';ctx.beginPath();ctx.arc(cx-2,cy-1,3.2,0,TAU);ctx.fill();ctx.fillStyle='#b8c7cf';for(const [dx,dy] of [[4,3],[5,-3],[-5,4]]){ctx.beginPath();ctx.arc(cx+dx,cy+dy,1.6,0,TAU);ctx.fill()}}
      /* coussins le long du tapis */const CC=['#c0392b','#d9a441','#2e6f8e','#8e44ad'];for(let i=0;i<3;i++)cushion(cx-rw/2+16+i*((rw-32)/2),cy+rh/2+10,(hs(i,b.x)-.5)*.4,CC[(i+Math.floor(h*7))%4])}
    /* plantes dans deux coins */const L=b.x+T+12,R=b.x+b.w-T-12,U=b.y+T+12,D=b.y+b.h-T-12;plant(h>.5?L:R,U,1,h*6);plant(h>.5?R:L,D,.85,h*9);
    /* lampe : halo chaud la nuit */const lx=h>.5?R:L,ly=U+4;ctx.fillStyle='#3a2f26';ctx.beginPath();ctx.arc(lx+(h>.5?-20:20),ly,4,0,TAU);ctx.fill();ctx.fillStyle=night?'#ffd98a':'#e9dcc0';ctx.beginPath();ctx.arc(lx+(h>.5?-20:20),ly,2.6,0,TAU);ctx.fill();
    ctx.restore()}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{decor()}catch(e){}return r}}
}
