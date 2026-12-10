/* ===== v2.90 — Finitions graphiques : vagues et écume sur la plage, grain du sol, ombres de contact des bâtiments ===== */
{
let GRN=null,GP=null;
function grain(){if(GRN)return GRN;GRN=document.createElement('canvas');GRN.width=GRN.height=192;const g=GRN.getContext('2d'),im=g.createImageData(192,192),d=im.data;
  for(let i=0;i<d.length;i+=4){const v=128+(Math.random()-.5)*70+(Math.random()<.015?(Math.random()<.5?-70:60):0);d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}g.putImageData(im,0,0);return GRN}
/* 1. ombre de contact au pied des murs : le sol s'assombrit doucement contre les bâtiments */
function ao(){if(typeof blds==='undefined')return;const W=16;ctx.save();
  for(const b of blds){if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)/2+W))continue;
    let g=ctx.createLinearGradient(b.x,0,b.x-W,0);g.addColorStop(0,'rgba(0,0,0,.26)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(b.x-W,b.y,W,b.h);
    g=ctx.createLinearGradient(b.x+b.w,0,b.x+b.w+W,0);g.addColorStop(0,'rgba(0,0,0,.26)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(b.x+b.w,b.y,W,b.h);
    g=ctx.createLinearGradient(0,b.y,0,b.y-W);g.addColorStop(0,'rgba(0,0,0,.26)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(b.x,b.y-W,b.w,W);
    g=ctx.createLinearGradient(0,b.y+b.h,0,b.y+b.h+W);g.addColorStop(0,'rgba(0,0,0,.26)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(b.x,b.y+b.h,b.w,W);
    for(const [cx,cy] of [[b.x,b.y],[b.x+b.w,b.y],[b.x,b.y+b.h],[b.x+b.w,b.y+b.h]]){const r=ctx.createRadialGradient(cx,cy,0,cx,cy,W);r.addColorStop(0,'rgba(0,0,0,.22)');r.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=r;ctx.fillRect(cx-W,cy-W,W*2,W*2)}}
  ctx.restore()}
/* 2. vagues qui déferlent sur la plage, écume et sable mouillé */
function surf(){if(typeof coastX!=='function'||!V)return;const y0=Math.floor(V.y0/12)*12-12,y1=V.y1+12;let near=false;
  for(let y=y0;y<=y1;y+=60){const c=coastX(y);if(c>V.x0-120&&c<V.x1+120){near=true;break}}if(!near)return;
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  /* sable mouillé qui brille quand la vague se retire */
  const wet=.5+.5*Math.sin(TIME*.9);ctx.beginPath();for(let y=y0;y<=y1;y+=12){const c=coastX(y);ctx.lineTo(c-6,y)}ctx.strokeStyle='rgba(70,55,35,'+(.10+.06*wet)+')';ctx.lineWidth=16;ctx.stroke();
  ctx.strokeStyle='rgba(255,250,235,'+(.06+.08*wet)+')';ctx.lineWidth=3;ctx.stroke();
  for(let k=0;k<3;k++){const p=((TIME*.21+k/3)%1),off=6+(1-p)*(1-p)*90,a=Math.sin(p*Math.PI);if(a<.05)continue;
    ctx.beginPath();for(let y=y0;y<=y1;y+=12){const c=coastX(y);ctx.lineTo(c+off+Math.sin(y*.045+TIME*1.1+k)*4+Math.sin(y*.13+k*3)*2,y)}
    ctx.strokeStyle='rgba(30,90,110,'+(a*.18)+')';ctx.lineWidth=9;ctx.stroke();ctx.strokeStyle='rgba(250,253,255,'+(a*(p>.7?.75:.45))+')';ctx.lineWidth=p>.7?3.2:2;ctx.stroke()}
  /* écume pétillante au bord */
  if(Q.hi){ctx.fillStyle='rgba(255,255,255,.7)';for(let y=y0;y<=y1;y+=7){const h=Math.sin(y*12.9898)*43758.5453%1,c=coastX(y);if(Math.sin(TIME*3+h*40)<.2)continue;ctx.fillRect(c+3+Math.abs(h)*9,y,1.6,1.6)}}
  ctx.restore()}
/* 3. grain photographique très léger sur le terrain (accroché au sol, il défile avec la carte) */
function tex(){if(!V)return;if(!GP)GP=ctx.createPattern(grain(),'repeat');if(!GP)return;ctx.save();ctx.globalCompositeOperation='soft-light';ctx.globalAlpha=.55;ctx.fillStyle=GP;ctx.fillRect(V.x0-20,V.y0-20,V.x1-V.x0+40,V.y1-V.y0+40);ctx.restore()}
{const _d=drawScorches;drawScorches=function(){let r;try{if(Q.hi&&!LOWD&&game.mode!=='lobby')tex()}catch(e){}r=_d.apply(this,arguments);try{if(!LOWD&&game.mode!=='lobby'){surf();ao()}}catch(e){}return r}}
}
