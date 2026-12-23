/* ===== v3.45 — Parties plus longues (zones ~50 % plus lentes) et soleil qui se couche au même rythme ===== */
{
const K_W=1.5,K_S=1.4;for(const p of PH){if(p._sf)continue;p._sf=1;p.w=Math.round(p.w*K_W);p.s=Math.round(p.s*K_S)}
const sunk=()=>{if(game.mode!=='play')return;if(typeof SFN!=='undefined'&&SFN){SUNK=1;return}SUNK=clamp((matchT-60)/(330*1.55),0,1)};
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{sunk()}catch(e){}return r}}
{const _d=drawScorches;drawScorches=function(){try{sunk()}catch(e){}return _d.apply(this,arguments)}}
}
/* ===== v3.45 (suite) — Images plus nettes (résolution relevée en qualité Haute/Ultra) + détails des routes : fissures, rapiéçages, taches d'huile, traces de freinage ===== */
{
try{QLV.high.dpr=2;QLV.ultra.dpr=3;if(Q&&Q.lv==='high'){Q.dpr=2;resize()}else if(Q&&Q.lv==='ultra'){Q.dpr=3;resize()}}catch(e){}
const hh=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
const RD={key:'',list:[]};
function build(){const k=(MAP&&MAP.id)+':'+(roads?roads.length:0);if(RD.key===k)return;RD.key=k;RD.list=[];if(MAP.snow||MAP.bare)return;if(!roads)return;const city=MAP.gen==='city'||MAP.id==='ville';const hw=city?40:15;
  for(const r of roads)for(let i=1;i<r.length;i++){const[ax,ay]=r[i-1],[bx,by]=r[i],L=Math.hypot(bx-ax,by-ay);if(L<30)continue;const ux=(bx-ax)/L,uy=(by-ay)/L;
    for(let d=25;d<L-20;d+=55){const q=hh(ax+d|0,ay+d|0);if(q>.55)continue;const o=(hh(ay|0,(ax+d)|0)-.5)*2*hw*.75,x=ax+ux*d-uy*o,y=ay+uy*d+ux*o;if(isWater(x,y)||bldAt(x,y))continue;
      const t=q<.18?'crack':q<.3?'patch':q<.42?'oil':'skid';RD.list.push({x,y,a:Math.atan2(uy,ux),t,q,s:.7+hh(i,d|0)*.8})}}}
function roadsD(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;build();const night=stats.tod==='night';ctx.save();
  for(const f of RD.list){if(!vis(f.x,f.y,40))continue;ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.a+(f.t==='crack'?f.q*9:0));ctx.scale(f.s,f.s);
    if(f.t==='crack'){ctx.strokeStyle='rgba(20,18,16,.55)';ctx.lineWidth=1.1;ctx.beginPath();let x=-14,y=0;ctx.moveTo(x,y);for(let k=0;k<7;k++){x+=4;y+=(hh(k,f.x|0)-.5)*6;ctx.lineTo(x,y)}ctx.stroke();ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-2,1);ctx.lineTo(3,7);ctx.lineTo(6,9);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.08)';ctx.beginPath();ctx.moveTo(-14,1);ctx.lineTo(14,1);ctx.stroke()}
    else if(f.t==='patch'){ctx.fillStyle='rgba(25,25,28,.35)';ctx.fillRect(-12,-8,24,16);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.strokeRect(-12,-8,24,16);ctx.fillStyle='rgba(255,255,255,.05)';ctx.fillRect(-12,-8,24,3)}
    else if(f.t==='oil'){const g=ctx.createRadialGradient(0,0,1,0,0,10);g.addColorStop(0,'rgba(10,10,12,.55)');g.addColorStop(1,'rgba(10,10,12,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,11,7,0,0,TAU);ctx.fill();
      if(!night){ctx.globalCompositeOperation='overlay';const r=ctx.createLinearGradient(-8,-5,8,5);r.addColorStop(0,'rgba(120,60,200,.35)');r.addColorStop(.5,'rgba(40,200,180,.3)');r.addColorStop(1,'rgba(220,180,40,.3)');ctx.fillStyle=r;ctx.beginPath();ctx.ellipse(1,-1,6,3.5,.4,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over'}}
    else{ctx.strokeStyle='rgba(15,15,15,.35)';ctx.lineWidth=3;ctx.lineCap='round';const c=(f.q-.42)*40;for(const k of[-5,5]){ctx.beginPath();ctx.moveTo(-26,k);ctx.quadraticCurveTo(0,k+c,26,k+c*1.6);ctx.stroke()}}
    ctx.restore()}ctx.restore()}
{const _d=drawScorches;drawScorches=function(){try{roadsD()}catch(e){}return _d.apply(this,arguments)}}
}
