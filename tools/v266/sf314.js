/* ===== v3.14 — Voitures garées le long des rues habitées, routes usées (rustines de goudron, taches d'huile, nids-de-poule) ===== */
{
const hs=(x,y,k)=>{let n=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(k|0,1442695041))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295};
const PC={key:'',cars:[],wear:[]};
const COL=['#c0392b','#ecf0f1','#2c3e50','#7f8c8d','#2e86c1','#f4f6f7','#1e8449','#b9770e','#5b2c6f','#d5d8dc','#17202a','#a93226'];
function scan(){const key=(MAP&&MAP.id)+':'+WS+':'+roads.length+':'+blds.length;if(PC.key===key)return;PC.key=key;PC.cars=[];PC.wear=[];if(MAP.bare||MAP.id==='corsaires')return;let city=false;try{city=MAP.st==='ville'||mapTheme()==='city'}catch(e){}const RW=city?46:20;
  const near=(x,y)=>{for(const b of blds){if(x>b.x-70&&x<b.x+b.w+70&&y>b.y-70&&y<b.y+b.h+70)return true}return false};
  for(const rd of roads)for(let i=0;i<rd.length-1;i++){const [x0,y0]=rd[i],[x1,y1]=rd[i+1],L=Math.hypot(x1-x0,y1-y0);if(L<80)continue;const ux=(x1-x0)/L,uy=(y1-y0)/L,nx=-uy,ny=ux,a=Math.atan2(uy,ux);
    for(let d=50;d<L-50;d+=44){const side=hs(x0+d,y0,1)<.5?1:-1,r=hs(x0+d,y0+d,2);
      if(r<.16){const x=x0+ux*d+nx*side*(RW+11),y=y0+uy*d+ny*side*(RW+11);if(isWater(x,y)||bldAt(x,y)||!near(x,y))continue;try{if(nearRoad(x+nx*side*16,y+ny*side*16,6))continue}catch(e){}
        if(PC.cars.some(c=>(c.x-x)**2+(c.y-y)**2<46*46))continue;PC.cars.push({x,y,a:a+(side>0?0:Math.PI)+(hs(x,y,3)-.5)*.08,c:COL[Math.floor(hs(x,y,4)*COL.length)],k:hs(x,y,5)<.2?'van':hs(x,y,5)<.3?'taxi':'car',L:hs(x,y,5)<.2?44:36,W:17})}
      if(r>.9){const x=x0+ux*d+nx*(hs(x0,d,6)-.5)*RW*1.4,y=y0+uy*d+ny*(hs(x0,d,6)-.5)*RW*1.4;PC.wear.push({x,y,a,k:hs(x,y,7)<.45?'patch':hs(x,y,7)<.8?'oil':'hole',s:.7+hs(x,y,8)*.8})}}}}
function car(c,night){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);const L=c.L,W=c.W;
  ctx.fillStyle='rgba(0,0,0,.28)';rrect(ctx,-L/2+2,-W/2+3,L,W,5);ctx.fill();ctx.fillStyle='#151515';for(const [x,y] of[[-L*.3,-W/2-1],[L*.3,-W/2-1],[-L*.3,W/2-2],[L*.3,W/2-2]])ctx.fillRect(x-4,y,8,3);
  const col=c.k==='taxi'?'#f4d03f':c.c;ctx.fillStyle=col;rrect(ctx,-L/2,-W/2,L,W,c.k==='van'?3:6);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=.8;ctx.stroke();
  const g=ctx.createLinearGradient(0,-W/2,0,W/2);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.2)');ctx.fillStyle=g;rrect(ctx,-L/2,-W/2,L,W,6);ctx.fill();
  if(c.k==='van'){ctx.fillStyle='rgba(20,30,40,.85)';rrect(ctx,L*.24,-W/2+2,L*.14,W-4,2);ctx.fill();ctx.fillStyle=shade(col,.92);ctx.fillRect(-L/2+3,-W/2+3,L*.68,W-6);ctx.strokeStyle='rgba(0,0,0,.15)';ctx.beginPath();for(let x=-L/2+8;x<L*.15;x+=7){ctx.moveTo(x,-W/2+3);ctx.lineTo(x,W/2-3)}ctx.stroke()}
  else{ctx.fillStyle='rgba(20,30,40,.85)';rrect(ctx,L*.12,-W/2+2,L*.16,W-4,3);ctx.fill();rrect(ctx,-L*.33,-W/2+2.5,L*.11,W-5,2);ctx.fill();ctx.fillStyle=shade(col,.88);rrect(ctx,-L*.22,-W/2+2.5,L*.34,W-5,3);ctx.fill();
    ctx.fillStyle='rgba(170,200,225,.35)';ctx.beginPath();ctx.moveTo(L*.14,-W/2+3);ctx.lineTo(L*.2,-W/2+3);ctx.lineTo(L*.16,W/2-3);ctx.closePath();ctx.fill()}
  if(c.k==='taxi'){ctx.fillStyle='#fff';ctx.fillRect(-3,-2.5,6,5);ctx.fillStyle='#111';ctx.fillRect(-2,-1,4,2)}
  ctx.fillStyle=shade(col,.7);ctx.fillRect(L*.1,-W/2-2,3,2);ctx.fillRect(L*.1,W/2,3,2);
  ctx.fillStyle=night?'rgba(255,240,200,.9)':'rgba(255,250,230,.85)';ctx.fillRect(L/2-2,-W/2+2,2,3.5);ctx.fillRect(L/2-2,W/2-5.5,2,3.5);ctx.fillStyle='rgba(200,30,30,.85)';ctx.fillRect(-L/2,-W/2+2,2,3.5);ctx.fillRect(-L/2,W/2-5.5,2,3.5);
  ctx.restore()}
function wear(w){if(MAP.snow)return;ctx.save();ctx.translate(w.x,w.y);ctx.rotate(w.a);const s=w.s;
  if(w.k==='patch'){ctx.fillStyle='rgba(22,22,24,.55)';ctx.beginPath();ctx.moveTo(-16*s,-7*s);ctx.lineTo(14*s,-9*s);ctx.lineTo(17*s,6*s);ctx.lineTo(-12*s,9*s);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(60,60,60,.45)';ctx.lineWidth=1;ctx.stroke()}
  else if(w.k==='oil'){const g=ctx.createRadialGradient(0,0,1,0,0,11*s);g.addColorStop(0,'rgba(10,10,14,.5)');g.addColorStop(.6,'rgba(60,40,90,.18)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,12*s,8*s,.4,0,TAU);ctx.fill()}
  else{ctx.fillStyle='rgba(30,26,22,.65)';ctx.beginPath();ctx.ellipse(0,0,7*s,5*s,.3,0,TAU);ctx.fill();ctx.fillStyle='rgba(120,110,95,.5)';ctx.beginPath();ctx.ellipse(-1.5*s,-1.2*s,4*s,2.6*s,.3,0,TAU);ctx.fill();ctx.strokeStyle='rgba(90,85,80,.5)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(0,0,8*s,.2,1.4);ctx.arc(0,0,8.5*s,3.4,4.4);ctx.stroke()}
  ctx.restore()}
function draw(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;try{scan()}catch(e){return}const night=stats.tod==='night';
  for(const w of PC.wear)if(vis(w.x,w.y,30))wear(w);for(const c of PC.cars)if(vis(c.x,c.y,40))car(c,night)}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{draw()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){PC.key='';return _s.apply(this,arguments)}}
}
