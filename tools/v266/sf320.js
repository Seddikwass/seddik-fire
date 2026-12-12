/* ===== v3.20 — Vagues qui montent et descendent sur le sable, sable mouillé, reflets du soleil sur la mer ===== */
{
const SH={map:'',ch:new Map()},CK=400,ST=26,R=30;
const hh=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
function edge(ax,ay,bx,by){let wa=isWater(ax,ay);for(let i=0;i<6;i++){const mx=(ax+bx)/2,my=(ay+by)/2;if(isWater(mx,my)===wa){ax=mx;ay=my}else{bx=mx;by=my}}return[(ax+bx)/2,(ay+by)/2]}
function chunk(cx,cy){const k=cx+','+cy;let c=SH.ch.get(k);if(c)return c;c=[];const x0=cx*CK,y0=cy*CK;
  for(let y=y0;y<y0+CK;y+=ST)for(let x=x0;x<x0+CK;x+=ST){const w=isWater(x,y);for(const[dx,dy]of[[ST,0],[0,ST]]){if(isWater(x+dx,y+dy)===w)continue;const[px,py]=edge(x,y,x+dx,y+dy);
      if(typeof PIER!=='undefined'&&px>PIER.x-40&&px<PIER.x+PIER.w+40&&py>PIER.y-40&&py<PIER.y+PIER.h+40)continue;
      let nx=0,ny=0;for(let i=0;i<12;i++){const a=i*TAU/12,s=isWater(px+Math.cos(a)*44,py+Math.sin(a)*44)?1:-1;nx+=Math.cos(a)*s;ny+=Math.sin(a)*s}const l=Math.hypot(nx,ny);if(l<1.5)continue;nx/=l;ny/=l;
      if(bldAt&&bldAt(px-nx*20,py-ny*20))continue;
      c.push({x:px,y:py,nx,ny,sand:sandy(px-nx*30,py-ny*30),ph:px*.0042+py*.0049+hh(px|0,py|0)*.35})}}
  SH.ch.set(k,c);return c}
function shore(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;const mk=(MAP&&MAP.id)+':'+WS;if(SH.map!==mk){SH.map=mk;SH.ch.clear()}
  const pts=[];for(let cy=Math.floor((V.y0-60)/CK);cy<=Math.floor((V.y1+60)/CK);cy++)for(let cx=Math.floor((V.x0-60)/CK);cx<=Math.floor((V.x1+60)/CK);cx++)for(const p of chunk(cx,cy))if(vis(p.x,p.y,50))pts.push(p);
  if(!pts.length)return;const night=stats.tod==='night',rain=document.body.classList.contains('sfRain'),amp=rain?1.35:1,hl=ST*.72;
  ctx.save();ctx.lineCap='round';
  /* sable mouillé, plus sombre là où l'eau vient de passer */
  ctx.fillStyle=night?'rgba(10,14,24,.22)':'rgba(84,58,28,.2)';ctx.beginPath();
  for(const p of pts){if(!p.sand)continue;const tx=-p.ny,ty=p.nx,d=R*amp+8,ox=p.x-p.nx*d,oy=p.y-p.ny*d;ctx.moveTo(p.x+tx*hl,p.y+ty*hl);ctx.lineTo(ox+tx*hl,oy+ty*hl);ctx.lineTo(ox-tx*hl,oy-ty*hl);ctx.lineTo(p.x-tx*hl,p.y-ty*hl);ctx.closePath()}ctx.fill();
  /* nappe d'eau qui monte sur le sable */
  ctx.fillStyle=night?'rgba(90,120,150,.22)':'rgba(176,226,232,.42)';ctx.beginPath();const F=[];
  for(const p of pts){const s=.5+.5*Math.sin(TIME*.55+p.ph*6),rise=Math.cos(TIME*.55+p.ph*6)>0,d=(p.sand?R:R*.35)*amp*s,tx=-p.ny,ty=p.nx,fx=p.x-p.nx*d,fy=p.y-p.ny*d;
    ctx.moveTo(p.x+p.nx*3+tx*hl,p.y+p.ny*3+ty*hl);ctx.lineTo(fx+tx*hl,fy+ty*hl);ctx.lineTo(fx-tx*hl,fy-ty*hl);ctx.lineTo(p.x+p.nx*3-tx*hl,p.y+p.ny*3-ty*hl);ctx.closePath();F.push([fx,fy,tx,ty,rise,s,p])}ctx.fill();
  /* liseré d'écume au bout de la vague (plus net quand elle monte) */
  const fa=night?.35:.85;
  ctx.strokeStyle='rgba(255,255,255,'+fa+')';ctx.lineWidth=2.6;ctx.beginPath();for(const[fx,fy,tx,ty,rise]of F)if(rise){ctx.moveTo(fx+tx*hl,fy+ty*hl);ctx.lineTo(fx-tx*hl,fy-ty*hl)}ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,'+(fa*.45)+')';ctx.lineWidth=1.6;ctx.beginPath();for(const[fx,fy,tx,ty,rise]of F)if(!rise){ctx.moveTo(fx+tx*hl,fy+ty*hl);ctx.lineTo(fx-tx*hl,fy-ty*hl)}ctx.stroke();
  /* bulles d'écume qui restent sur le sable quand l'eau redescend */
  ctx.fillStyle='rgba(255,255,255,'+(fa*.55)+')';ctx.beginPath();for(const[fx,fy,tx,ty,rise,s,p]of F){if(rise||!p.sand)continue;for(let i=0;i<3;i++){const u=hh((p.x|0)+i,(p.y|0))-.5,v=hh((p.y|0)+i,(p.x|0));const bx=fx+tx*u*ST-p.nx*v*8,by=fy+ty*u*ST-p.ny*v*8;ctx.moveTo(bx+1.3,by);ctx.arc(bx,by,1.3,0,TAU)}}ctx.fill();
  /* rouleau suivant, au large */
  ctx.strokeStyle='rgba(255,255,255,'+(fa*.4)+')';ctx.lineWidth=2;ctx.beginPath();
  for(const p of pts){const s=.5+.5*Math.sin(TIME*.55+p.ph*6+2.2),d=12+(1-s)*26,tx=-p.ny,ty=p.nx,x=p.x+p.nx*d,y=p.y+p.ny*d;ctx.moveTo(x+tx*hl*.9,y+ty*hl*.9);ctx.lineTo(x-tx*hl*.9,y-ty*hl*.9)}ctx.stroke();
  ctx.restore()}
/* reflets du soleil qui scintillent sur la mer */
function glints(){if(LOWD||stats.tod==='night'||document.body.classList.contains('sfRain')||(game.mode!=='play'&&game.mode!=='paused'))return;
  const s=SUNK||0,g=38,warm=s>.45,col=warm?'255,214,150':'255,252,235',k=.55+.45*s;ctx.save();ctx.globalCompositeOperation='lighter';
  for(let y=Math.floor(V.y0/g)*g;y<V.y1;y+=g)for(let x=Math.floor(V.x0/g)*g;x<V.x1;x+=g){const h=hh(x/g|0,y/g|0),f=Math.sin(TIME*(1.7+h*1.6)+h*40);if(f<.78)continue;
    const px=x+hh(y/g|0,x/g|0)*g+Math.sin(TIME*.4+h*9)*6,py=y+h*g;if(!isWater(px,py)||!isWater(px,py+30))continue;const a=(f-.78)/.22*k,L=4+h*7+s*6;
    ctx.fillStyle='rgba('+col+','+(a*.9).toFixed(3)+')';ctx.beginPath();ctx.ellipse(px,py,L,1.1,0,0,TAU);ctx.fill();
    ctx.fillStyle='rgba('+col+','+(a*.5).toFixed(3)+')';ctx.beginPath();ctx.ellipse(px,py,1,L*.45,0,0,TAU);ctx.fill()}
  ctx.restore()}
self.SFSHORE={near(x,y,m){const cx=Math.floor(x/CK),cy=Math.floor(y/CK);let best=null,bd=m*m;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)for(const p of chunk(cx+i,cy+j)){const d=(p.x-x)**2+(p.y-y)**2;if(d<bd){bd=d;best=p}}return best},
  reach(p){const amp=document.body.classList.contains('sfRain')?1.35:1;return (p.sand?R:R*.35)*amp*(.5+.5*Math.sin(TIME*.55+p.ph*6))},rise(p){return Math.cos(TIME*.55+p.ph*6)>0}};
{const _d=drawScorches;drawScorches=function(){try{shore();glints()}catch(e){}return _d.apply(this,arguments)}}
}
