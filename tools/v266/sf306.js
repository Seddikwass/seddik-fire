/* ===== v3.06 — Réalisme : reflets de lumière dans l'eau peu profonde, poussière des pas, lumière du soleil sur téléphone, fumées d'usine ===== */
{
/* ---------- 1. CAUSTIQUES : le soleil dessine des filets de lumière dans l'eau peu profonde ---------- */
const CA={key:'',cells:[],pat:null,cv:null,st:40};
function causticTex(){if(CA.cv)return CA.cv;const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d'),im=c.createImageData(N,N),d=im.data;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*TAU,v=y/N*TAU;let s=0;s+=Math.sin(u*3+Math.sin(v*2)*1.6);s+=Math.sin(v*3+Math.sin(u*2+1.3)*1.7);s+=Math.sin((u+v)*2+Math.sin(u*3-v)*1.2);
    const w=Math.pow(1-Math.min(1,Math.abs(s)/1.15),5);const i=(y*N+x)*4;d[i]=215;d[i+1]=250;d[i+2]=255;d[i+3]=Math.round(255*w)}
  c.putImageData(im,0,0);CA.cv=cv;return cv}
function scan(){const key=(MAP&&MAP.id)+':'+WS+':'+(MAP&&MAP.seed);if(CA.key===key)return;CA.key=key;CA.cells=[];const st=CA.st;
  for(let x=0;x<WS;x+=st)for(let y=0;y<WS;y+=st){const cx=x+st/2,cy=y+st/2;if(!isWater(cx,cy))continue;let near=0;
    for(const r of[45,90])for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){const px=cx+dx*r,py=cy+dy*r;if(px>0&&py>0&&px<WS&&py<WS&&!isWater(px,py)){near=r===45?2:Math.max(near,1)}}
    if(near)CA.cells.push({x,y,k:near})}}
function caustics(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;try{scan()}catch(e){return}if(!CA.cells.length)return;
  if(!CA.pat){CA.pat=ctx.createPattern(causticTex(),'repeat')}const p=CA.pat;if(!p||!p.setTransform)return;const night=stats.tod==='night',a0=night?.05:.2;if(night&&!Q.hi)return;
  const st=CA.st;ctx.save();ctx.globalCompositeOperation='lighter';
  for(const lay of[[1,.35,.0],[-1,.27,.5]]){const t=TIME*lay[1]*22;p.setTransform(new DOMMatrix().translate(t*lay[0]+lay[2]*128,t*.6).scale(.9+lay[2]*.3));ctx.fillStyle=p;
    for(const k of[2,1]){ctx.globalAlpha=a0*(k===2?1:.5);ctx.beginPath();let n=0;for(const q of CA.cells){if(q.k!==k||q.x+st<V.x0||q.y+st<V.y0||q.x>V.x1||q.y>V.y1)continue;ctx.rect(q.x,q.y,st,st);n++}if(n)ctx.fill()}}
  ctx.restore()}
{const _d=drawScorches;drawScorches=function(){try{caustics()}catch(e){}return _d.apply(this,arguments)}}
/* ---------- 2. POUSSIÈRE SOULEVÉE PAR LES PAS DE COURSE SUR LE SABLE ET LA TERRE ---------- */
setInterval(()=>{try{if(game.mode!=='play'||LOWD)return;for(const e of ents){if(!e.alive||e.inPlane||e.air>0||e.veh||(e.moveMag||0)<.7)continue;if(!vis(e.x,e.y,80))continue;if(TIME-(e._dst||0)<.32)continue;e._dst=TIME;
    if(isWater(e.x,e.y))continue;let sd=false;try{sd=sandy(e.x,e.y)}catch(_){}if(!sd&&!(mapTheme()==='desert'))continue;const a=(e.angle||0)+Math.PI;puff(e.x+Math.cos(a)*8,e.y+Math.sin(a)*8,2,mapTheme()==='desert'?'rgba(214,178,120,.38)':'rgba(190,165,120,.32)',18,.7,6,-3)}}catch(e){}},120);
/* ---------- 3. LUMIÈRE DU SOLEIL AUSSI SUR TÉLÉPHONE : chaleur côté soleil, ombre fraîche à l'opposé ---------- */
function sunLight(){if(!MOBF||LOWD||game.mode==='lobby'||stats.tod==='night')return;const W=VW,H=VH;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='soft-light';
  const k=clamp(.4+SUNK*.6,.4,1),g=ctx.createRadialGradient(W*.1,H*.05,0,W*.1,H*.05,Math.max(W,H)*1.05);g.addColorStop(0,'rgba(255,214,150,'+(.34*k).toFixed(3)+')');g.addColorStop(.5,'rgba(255,200,140,'+(.1*k).toFixed(3)+')');g.addColorStop(1,'rgba(40,70,110,'+(.16).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){try{sunLight()}catch(e){}return _a.apply(this,arguments)}}
/* ---------- 4. PANACHES DE FUMÉE DES USINES, DE LA MINE ET DU PORT ---------- */
const PL={key:'',src:[]};
function plumes(){const key=(MAP&&MAP.id)+':'+WS;if(PL.key!==key){PL.key=key;PL.src=[];for(const b of blds){if(b.label==='PHOSPHATE'||b.label==='CPG'||b.label==='SCIERIE'||(b.label&&/^DOCK/.test(b.label)))PL.src.push({x:b.x+b.w*.82,y:b.y+b.h*.2,big:b.label!=='SCIERIE'})}}
  if(game.mode!=='play'||LOWD||!PL.src.length)return;for(const s of PL.src){if(!vis(s.x,s.y,500))continue;if(Math.random()<.55)puff(s.x+rand(-6,6),s.y+rand(-6,6),1,s.big?'rgba(205,205,200,.42)':'rgba(170,170,170,.36)',14,s.big?6:4.5,s.big?22:15,-7)}}
setInterval(()=>{try{plumes()}catch(e){}},160);
{const _s=startMatch;startMatch=function(){PL.key='';return _s.apply(this,arguments)}}
}
