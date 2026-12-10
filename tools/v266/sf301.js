/* ===== v3.01 — Carte du parcours en fin de partie ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const TR={pts:[],land:null,kills:[],death:null,lt:0};
function track(){try{const p=player;if(game.mode!=='play'||!p||!p.alive||p.inPlane)return;if(p.air>0)return;
  if(!TR.land)TR.land={x:p.x,y:p.y};const l=TR.pts[TR.pts.length-1];if(!l||Math.hypot(l.x-p.x,l.y-p.y)>28){TR.pts.push({x:p.x,y:p.y});if(TR.pts.length>1500)TR.pts.splice(1,1)}}catch(e){}}
setInterval(track,500);
{const _k=kill;kill=function(t,src){try{if(game.mode==='play'){if(src===player&&t!==player)TR.kills.push({x:t.x,y:t.y});if(t===player){TR.death={x:t.x,y:t.y};if(TR.land)TR.pts.push({x:t.x,y:t.y})}}}catch(e){}return _k.apply(this,arguments)}}
function poiName(x,y){let b=null,bd=1e18;for(const q of (POIS||[])){const d=(q.x-x)**2+(q.y-y)**2;if(d<bd){bd=d;b=q}}return b&&b.n?b.n:''}
function routeCard(win){if(!TR.land||TR.pts.length<1)return;const el=$('#sfEndPlus');if(!el)return;
  const pts=TR.pts.concat(win&&player?[{x:player.x,y:player.y}]:[]);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of pts.concat(TR.kills)){x0=Math.min(x0,q.x);y0=Math.min(y0,q.y);x1=Math.max(x1,q.x);y1=Math.max(y1,q.y)}
  let span=Math.max(900,x1-x0,y1-y0)*1.25;span=Math.min(span,WS);let cx=clamp((x0+x1)/2,span/2,WS-span/2),cy=clamp((y0+y1)/2,span/2,WS-span/2);
  const N=300,cv=document.createElement('canvas');cv.width=N;cv.height=N;const c=cv.getContext('2d'),k=N/span,ox=cx-span/2,oy=cy-span/2,ts=480/WS,M=(x,y)=>[(x-ox)*k,(y-oy)*k];
  c.fillStyle='#245f73';c.fillRect(0,0,N,N);try{c.drawImage(thumb,ox*ts,oy*ts,span*ts,span*ts,0,0,N,N)}catch(e){}
  c.fillStyle='rgba(10,12,18,.18)';c.fillRect(0,0,N,N);
  if(zone){const z=M(zone.cx,zone.cy);c.beginPath();c.arc(z[0],z[1],Math.max(2,zone.r*k),0,TAU);c.strokeStyle='rgba(255,122,44,.9)';c.lineWidth=2;c.setLineDash([6,4]);c.stroke();c.setLineDash([])}
  /* trajet : trait blanc avec ombre, de plus en plus chaud vers la fin */
  c.lineJoin='round';c.lineCap='round';c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=5;c.beginPath();pts.forEach((q,i)=>{const m=M(q.x,q.y);i?c.lineTo(m[0],m[1]):c.moveTo(m[0],m[1])});c.stroke();
  for(let i=1;i<pts.length;i++){const a=M(pts[i-1].x,pts[i-1].y),b=M(pts[i].x,pts[i].y),u=i/pts.length;c.strokeStyle='rgb(255,'+Math.round(250-120*u)+','+Math.round(235-200*u)+')';c.lineWidth=2.6;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
  const mark=(q,txt,bg,sz)=>{const m=M(q.x,q.y);c.fillStyle=bg;c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(m[0],m[1],sz,0,TAU);c.fill();c.stroke();c.font=Math.round(sz*1.25)+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,m[0],m[1]+1)};
  mark(TR.land,'🪂','#2f6fb0',10);for(const q of TR.kills)mark(q,'✖','#c0392b',7);
  if(win&&player)mark({x:player.x,y:player.y},'🏆','#d4a017',12);else if(TR.death)mark(TR.death,'☠','#222',11);
  let dist=0;for(let i=1;i<pts.length;i++)dist+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);
  const box=document.createElement('div');box.className='sfRoute';const pn=poiName(TR.land.x,TR.land.y);
  box.innerHTML='<b>🗺 '+SL('Ton parcours','Your route','مسارك')+'</b><small>'+(pn?SL('Atterrissage : ','Landing: ','النزول: ')+esc(pn)+' · ':'')+SL('Distance : ','Distance: ','المسافة: ')+Math.round(dist/10)+' m · '+TR.kills.length+' ✖</small>';box.appendChild(cv);
  const leg=document.createElement('small');leg.className='leg';leg.textContent='🪂 '+SL('atterrissage','landing','النزول')+'   ✖ '+SL('élimination','kill','قتل')+'   '+(win?'🏆 '+SL('victoire','victory','فوز'):'☠ '+SL('chute','down','سقوط'));box.appendChild(leg);el.appendChild(box)}
{const _f=finish;finish=function(){const win=!!(player&&player.alive);const r=_f.apply(this,arguments);try{routeCard(win)}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){TR.pts=[];TR.land=null;TR.kills=[];TR.death=null;return _s.apply(this,arguments)}}
}
