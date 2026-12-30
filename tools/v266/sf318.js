/* ===== v3.18 — Feux tricolores aux carrefours de la ville, charrettes de marchands ambulants ===== */
{
/* ---------- 1. FEUX TRICOLORES (la circulation s'y arrête au rouge, voir v3.16) ---------- */
const TL=self.SFTL={key:'',list:[]};
function inter(a,b,c,d){const r=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(Math.abs(r)<1e-6)return null;const t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/r,u=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/r;if(t<=0||t>=1||u<=0||u>=1)return null;return[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]}
function scan(){const key=(MAP&&MAP.id)+':'+WS+':'+roads.length;if(TL.key===key)return;TL.key=key;TL.list=[];let city=false;try{city=MAP.st==='ville'||mapTheme()==='city'}catch(e){}if(!city)return;
  const seg=[];for(const rd of roads)for(let i=0;i<rd.length-1;i++)seg.push([rd[i],rd[i+1]]);
  for(let i=0;i<seg.length;i++)for(let j=i+1;j<seg.length;j++){const p=inter(seg[i][0],seg[i][1],seg[j][0],seg[j][1]);if(!p)continue;if(TL.list.some(q=>(q.x-p[0])**2+(q.y-p[1])**2<140*140))continue;
    const h=((Math.round(p[0])*73856093)^(Math.round(p[1])*19349663))>>>0;if(h%3===0)continue;TL.list.push({x:p[0],y:p[1],off:(h%160)/10})}}
/* état du feu pour un axe : 'g' vert, 'y' orange, 'r' rouge ; cycle de 16 s */
TL.state=(q,ew)=>{const t=(TIME+q.off)%16;if(ew)return t<6?'g':t<7.5?'y':'r';return t>=8&&t<14?'g':t>=14&&t<15.5?'y':'r'};
function head(x,y,a,st){if(self.SFRU&&SFRU.head(x,y,a,st))return;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-3,-8,9,18);ctx.fillStyle='#1c1e21';rrect(ctx,-4.5,-9.5,9,19,2);ctx.fill();ctx.strokeStyle='#4a4e54';ctx.lineWidth=.8;ctx.stroke();
  const L=[['r','#ff3b30'],['y','#ffb300'],['g','#2ee06b']];L.forEach(([k,c],i)=>{const on=k===st;ctx.fillStyle=on?c:'#2e3236';ctx.beginPath();ctx.arc(0,-5.5+i*5.5,2.2,0,TAU);ctx.fill();if(on){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=hexA(c,.45);ctx.beginPath();ctx.arc(0,-5.5+i*5.5,9,0,TAU);ctx.fill();ctx.restore()}});ctx.restore()}
function hexA(h,a){const n=parseInt(h.slice(1),16);return'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')'}
function lights(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;try{scan()}catch(e){return}if(!TL.list.length)return;const R=60;
  for(const q of TL.list){if(!vis(q.x,q.y,R+40))continue;const ew=TL.state(q,true),ns=TL.state(q,false);
    for(const [dx,dy,axisEW,a] of[[-1,-1,true,0],[1,1,true,Math.PI],[1,-1,false,Math.PI/2],[-1,1,false,-Math.PI/2]]){const x=q.x+dx*R,y=q.y+dy*R;if(bldAt(x,y))continue;
      ctx.strokeStyle='#3a3d42';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(axisEW?0:dx*-14),y+(axisEW?dy*-14:0));ctx.stroke();ctx.fillStyle='#55595f';ctx.beginPath();ctx.arc(x,y,2.6,0,TAU);ctx.fill();
      head(x+(axisEW?0:dx*-14),y+(axisEW?dy*-14:0),a,axisEW?ew:ns)}
    /* lignes d'arrêt blanches */ctx.strokeStyle='rgba(240,240,235,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(q.x-R+6,q.y-R+2);ctx.lineTo(q.x-6,q.y-R+2);ctx.moveTo(q.x+6,q.y+R-2);ctx.lineTo(q.x+R-6,q.y+R-2);ctx.moveTo(q.x+R-2,q.y-R+6);ctx.lineTo(q.x+R-2,q.y-6);ctx.moveTo(q.x-R+2,q.y+6);ctx.lineTo(q.x-R+2,q.y+R-6);ctx.stroke()}}
/* ---------- 2. CHARRETTES DE MARCHANDS AMBULANTS ---------- */
const VD={key:'',list:[]};
function vScan(){const key=(MAP&&MAP.id)+':'+WS+':'+roads.length+':'+blds.length;if(VD.key===key)return;VD.key=key;VD.list=[];let city=false;try{city=MAP.st==='ville'||mapTheme()==='city'}catch(e){}const RW=city?46:20;
  for(const rd of roads)for(let i=0;i<rd.length-1;i++){const [x0,y0]=rd[i],[x1,y1]=rd[i+1],L=Math.hypot(x1-x0,y1-y0);for(let d=120;d<L-80;d+=260){const h=((Math.round(x0+d)*73856093)^(Math.round(y0)*19349663))>>>0;if(h%9!==0)continue;
      const ux=(x1-x0)/L,uy=(y1-y0)/L,s=h&1?1:-1,x=x0+ux*d-uy*s*(RW+22),y=y0+uy*d+ux*s*(RW+22);if(isWater(x,y)||bldAt(x,y))continue;let near=false;for(const b of blds){if(x>b.x-120&&x<b.x+b.w+120&&y>b.y-120&&y<b.y+b.h+120){near=true;break}}if(!near)continue;
      VD.list.push({x,y,a:Math.atan2(uy,ux),k:['fruit','melon','bamba','mais'][(h>>>3)%4],run:0,ra:0,rt:0,vx:x-uy*s*18,vy:y+ux*s*18})}}}
function cart(v){if(self.SFRU&&SFRU.cart(v))return;ctx.save();ctx.translate(v.x,v.y);ctx.rotate(v.a);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-20,-11,44,26);
  ctx.strokeStyle='#5a3d22';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(20,-6);ctx.lineTo(32,-6);ctx.moveTo(20,6);ctx.lineTo(32,6);ctx.stroke();ctx.fillStyle='#222';ctx.fillRect(-4,-14,10,4);ctx.fillRect(-4,10,10,4);
  ctx.fillStyle='#8a5a2b';ctx.fillRect(-22,-12,42,24);ctx.strokeStyle='#5a3d22';ctx.lineWidth=1.5;ctx.strokeRect(-22,-12,42,24);
  if(v.k==='fruit'){for(let i=0;i<14;i++){ctx.fillStyle=i%3?'#f39c12':'#e67e22';ctx.beginPath();ctx.arc(-18+(i%7)*5.6,-5+Math.floor(i/7)*9,2.8,0,TAU);ctx.fill()}ctx.fillStyle='#27ae60';ctx.fillRect(-20,6,8,4)}
  else if(v.k==='melon'){for(let i=0;i<3;i++){ctx.fillStyle='#1e8449';ctx.beginPath();ctx.ellipse(-14+i*12,-3,5.5,4.5,0,0,TAU);ctx.fill();ctx.strokeStyle='#145a32';ctx.lineWidth=.8;ctx.stroke()}for(let i=0;i<3;i++){ctx.fillStyle='#e74c3c';ctx.beginPath();ctx.moveTo(-16+i*12,8);ctx.arc(-14+i*12,8,4,Math.PI,0);ctx.fill();ctx.fillStyle='#145a32';ctx.fillRect(-18+i*12,8,8,1.2)}}
  else if(v.k==='bamba'){for(let i=0;i<8;i++){ctx.strokeStyle='#d4a04a';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(-16+(i%4)*10,-4+Math.floor(i/4)*9,3,0,TAU);ctx.stroke()}ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(-20,8,10,2)}
  else{ctx.fillStyle='#3a3d42';ctx.fillRect(-18,-8,30,16);ctx.fillStyle='rgba(255,120,40,.6)';ctx.fillRect(-16,-6,26,12);for(let i=0;i<5;i++){ctx.fillStyle='#f4d03f';ctx.beginPath();ctx.ellipse(-12+i*5.5,0,2,5,0,0,TAU);ctx.fill()}}
  ctx.restore();if(!stats.tod||stats.tod!=='night'){ctx.save();ctx.translate(v.x-4,v.y-2);ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.arc(6,8,20,0,TAU);ctx.fill();for(let k=0;k<6;k++){ctx.fillStyle=k%2?'#c0392b':'#f4f6f7';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,18,k*TAU/6,(k+1)*TAU/6);ctx.closePath();ctx.fill()}ctx.restore()}}
function vendorMan(x,y,a,run,ph){const sw=run?Math.sin(ph)*5:0;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(2,3,8,6,0,0,TAU);ctx.fill();ctx.fillStyle='#3e2f22';ctx.beginPath();ctx.ellipse(sw,-3,3.5,2,0,0,TAU);ctx.ellipse(-sw,3,3.5,2,0,0,TAU);ctx.fill();ctx.fillStyle='#e8e3d3';ctx.beginPath();ctx.ellipse(0,0,5,7.4,0,0,TAU);ctx.fill();ctx.fillStyle='#c0392b';ctx.beginPath();ctx.arc(1,0,3.8,0,TAU);ctx.fill();ctx.fillStyle='#8e1b12';ctx.fillRect(2,-.6,2.6,1.2);ctx.restore()}
function vendors(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;try{vScan()}catch(e){return}if(!VD.list.length)return;const dt=clamp(TIME-(VD.lt||TIME),0,.1);VD.lt=TIME;
  let th=null;for(const e of ents){if(e.alive&&e.firedT>1.15){th=e;break}}if(!th)th=fxBooms.find(b=>matchT-b.t<1)||null;
  for(const v of VD.list){if(!vis(v.x,v.y,300))continue;if(game.mode==='play'&&th&&!v.run&&(th.x-v.x)**2+(th.y-v.y)**2<650*650){v.run=matchT+60;v.ra=Math.atan2(v.y-th.y,v.x-th.x);v.rt=0;v.mx=v.vx;v.my=v.vy}
    if(v.run&&matchT>v.run)v.run=0;if(vis(v.x,v.y,40))cart(v);
    if(!v.run){if(vis(v.vx,v.vy,20))vendorMan(v.vx,v.vy,v.a+Math.PI/2+Math.sin(TIME*.5+v.x)*.4,false,0)}
    else if(v.rt<3){if(game.mode==='play'){v.rt+=dt;v.mx+=Math.cos(v.ra)*120*dt;v.my+=Math.sin(v.ra)*120*dt}if(!bldAt(v.mx,v.my)&&vis(v.mx,v.my,20))vendorMan(v.mx,v.my,v.ra,true,TIME*18);else v.rt=3}}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{vendors()}catch(e){}try{lights()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){TL.key='';VD.key='';return _s.apply(this,arguments)}}
}
