/* ===== v3.16 (+3.42 louages et klaxons) — Circulation : voitures et scooters qui roulent dans les rues, s'arrêtent devant les soldats et filent quand ça tire ===== */
{
const TF={list:[]};self.SFTF=TF;
const COL=['#c0392b','#ecf0f1','#2c3e50','#7f8c8d','#2e86c1','#1e8449','#b9770e','#5b2c6f','#f4d03f'];
let city=false;
function spawn(){if(!roads.length)return null;for(let t=0;t<14;t++){const ri=Math.floor(Math.random()*roads.length),rd=roads[ri];if(rd.length<2)continue;const dir=Math.random()<.5?1:-1,i=dir>0?Math.floor(Math.random()*(rd.length-1)):1+Math.floor(Math.random()*(rd.length-1));
    const j=i+dir;if(j<0||j>=rd.length)continue;const [x0,y0]=rd[i],[x1,y1]=rd[j],L=Math.hypot(x1-x0,y1-y0);if(L<60)continue;const u=Math.random()*.6;const x=x0+(x1-x0)*u,y=y0+(y1-y0)*u;if(!vis(x,y,380)||vis(x,y,-40))continue;
    let near=false;for(const b of blds){if(x>b.x-260&&x<b.x+b.w+260&&y>b.y-260&&y<b.y+b.h+260){near=true;break}}if(!near)continue;
    const sc=Math.random()<.4;return{ri,i,j,dir,d:u*L,sc,c:COL[Math.floor(Math.random()*COL.length)],taxi:!sc&&Math.random()<.2,lg:!sc&&Math.random()<.16,bt:0,hk:-9,sp:sc?95:120,v:0,x,y,a:Math.atan2(y1-y0,x1-x0),run:0,stop:0,t:0}}return null}
function drawLouage(c){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);const L=56,W=21;ctx.fillStyle='rgba(0,0,0,.3)';rrect(ctx,-L/2+3,-W/2+4,L,W,5);ctx.fill();
  const g0=ctx.createLinearGradient(0,-W/2,0,W/2);g0.addColorStop(0,'#ffffff');g0.addColorStop(1,'#d6d8d6');ctx.fillStyle=g0;rrect(ctx,-L/2,-W/2,L,W,5);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=.8;ctx.stroke();
  ctx.fillStyle=(c.x|0)%2?'#c0392b':'#2e5fa8';ctx.fillRect(-L/2+2,-W/2,L-4,2.2);ctx.fillRect(-L/2+2,W/2-2.2,L-4,2.2);ctx.fillStyle='rgba(20,30,40,.85)';rrect(ctx,L/2-9,-W/2+2.5,6,W-5,2);ctx.fill();
  ctx.strokeStyle='#6b6e70';ctx.lineWidth=1.2;ctx.strokeRect(-L*.38,-W/2+3.5,L*.62,W-7);for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(-L*.38+i*L*.124,-W/2+3.5);ctx.lineTo(-L*.38+i*L*.124,W/2-3.5);ctx.stroke()}
  const LG=['#7a4a2a','#2e5fa8','#c0392b','#3a3f47','#d4a017'];for(let i=0;i<4;i++){const k=((c.x|0)>>i)&3;if(k===0)continue;ctx.fillStyle=LG[(k+i)%5];ctx.fillRect(-L*.36+i*L*.15,-W/2+5,L*.12,W-10);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(-L*.36+i*L*.15,-W/2+5,L*.12,1.6)}
  const night=stats.tod==='night';ctx.fillStyle=night?'#fff6d0':'rgba(255,250,230,.85)';ctx.fillRect(L/2-2,-W/2+2,2,4);ctx.fillRect(L/2-2,W/2-6,2,4);ctx.fillStyle=(c.v<20||night)?'rgba(255,40,30,.95)':'rgba(180,30,30,.8)';ctx.fillRect(-L/2,-W/2+2,2,4);ctx.fillRect(-L/2,W/2-6,2,4);ctx.restore()}
function honk(c){const a=TIME-c.hk;if(a>.9)return;ctx.save();ctx.translate(c.x+Math.cos(c.a)*(c.lg?30:22),c.y+Math.sin(c.a)*(c.lg?30:22));ctx.rotate(c.a);ctx.strokeStyle='rgba(255,230,120,'+(.8*(1-a/.9))+')';ctx.lineWidth=2;for(let i=0;i<2;i++){const r=6+i*7+a*18;ctx.beginPath();ctx.arc(0,0,r,-.6,.6);ctx.stroke()}ctx.restore()}
function drawCar(c){if(self.sfCar3&&self.sfCar3(c))return;if(c.lg)return drawLouage(c);ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);const L=38,W=17,col=c.taxi?'#f4d03f':c.c;
  ctx.fillStyle='rgba(0,0,0,.28)';rrect(ctx,-L/2+2,-W/2+3,L,W,6);ctx.fill();ctx.fillStyle=col;rrect(ctx,-L/2,-W/2,L,W,6);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=.8;ctx.stroke();
  const g=ctx.createLinearGradient(0,-W/2,0,W/2);g.addColorStop(0,'rgba(255,255,255,.3)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.2)');ctx.fillStyle=g;rrect(ctx,-L/2,-W/2,L,W,6);ctx.fill();
  ctx.fillStyle='rgba(20,30,40,.85)';rrect(ctx,L*.12,-W/2+2,L*.16,W-4,3);ctx.fill();rrect(ctx,-L*.33,-W/2+2.5,L*.11,W-5,2);ctx.fill();ctx.fillStyle=shade(col,.88);rrect(ctx,-L*.22,-W/2+2.5,L*.34,W-5,3);ctx.fill();
  if(c.taxi){ctx.fillStyle='#fff';ctx.fillRect(-3,-2.5,6,5)}const night=stats.tod==='night';ctx.fillStyle=night?'#fff6d0':'rgba(255,250,230,.85)';ctx.fillRect(L/2-2,-W/2+2,2,3.5);ctx.fillRect(L/2-2,W/2-5.5,2,3.5);
  ctx.fillStyle=(c.v<20||night)?'rgba(255,40,30,.95)':'rgba(180,30,30,.8)';ctx.fillRect(-L/2,-W/2+2,2,3.5);ctx.fillRect(-L/2,W/2-5.5,2,3.5);
  if(night){ctx.globalCompositeOperation='lighter';const h=ctx.createRadialGradient(L/2+40,0,4,L/2+40,0,60);h.addColorStop(0,'rgba(255,240,190,.22)');h.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=h;ctx.beginPath();ctx.moveTo(L/2,-6);ctx.lineTo(L/2+100,-34);ctx.lineTo(L/2+100,34);ctx.lineTo(L/2,6);ctx.closePath();ctx.fill()}
  ctx.restore()}
function drawScooter(c){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(2,3,13,5,0,0,TAU);ctx.fill();
  if(!(self.sfMoto3&&self.sfMoto3(c))){ctx.fillStyle='#1b1b1b';ctx.fillRect(9,-1.5,5,3);ctx.fillRect(-13,-1.5,5,3);ctx.fillStyle=c.c;rrect(ctx,-11,-4,20,8,3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(-9,-3,15,2);
  ctx.strokeStyle='#555';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(8,-6);ctx.lineTo(8,6);ctx.stroke();}
  ctx.fillStyle='#3a3f47';ctx.beginPath();ctx.ellipse(-2,0,5,6.5,0,0,TAU);ctx.fill();ctx.strokeStyle='#3a3f47';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(7,-5.5);ctx.moveTo(0,5);ctx.lineTo(7,5.5);ctx.stroke();
  ctx.fillStyle=['#e74c3c','#f1c40f','#ecf0f1','#2e86c1'][(c.x|0)%4];ctx.beginPath();ctx.arc(0,0,3.6,0,TAU);ctx.fill();ctx.fillStyle='rgba(30,40,50,.8)';ctx.fillRect(2.2,-2,1.4,4);ctx.restore()}
function traffic(){if(MAP&&(MAP.bare||MAP.id==='corsaires'))return;if(LOWD||(game.mode!=='play'&&game.mode!=='paused')||!player)return;try{city=MAP.st==='ville'||mapTheme()==='city'}catch(e){city=false}const lane=city?24:9,dt=clamp(TIME-(TF.lt||TIME),0,.1);TF.lt=TIME;const max=stats.tod==='night'?3:(MOBF?4:6);
  if(game.mode==='play'&&!player.inPlane&&TF.list.length<max&&Math.random()<.03){const s=spawn();if(s)TF.list.push(s)}
  let th=null;for(const e of ents){if(e.alive&&e.firedT>1.15){th=e;break}}if(!th)th=fxBooms.find(b=>matchT-b.t<1)||null;
  for(let i=TF.list.length-1;i>=0;i--){const c=TF.list[i];c.t+=dt;const rd=roads[c.ri];if(!rd){TF.list.splice(i,1);continue}
    if(game.mode==='play'){if(th&&(th.x-c.x)**2+(th.y-c.y)**2<650*650)c.run=6;c.run-=dt;
      let block=false,byE=null;const fx=c.x+Math.cos(c.a)*(c.lg?44:36),fy=c.y+Math.sin(c.a)*(c.lg?44:36);for(const e of ents){if(!e.alive||e.inPlane||e.air>0)continue;if((e.x-fx)**2+(e.y-fy)**2<30*30){block=true;byE=e;break}}
      if(byE&&c.run<=0){c.bt+=dt;if(c.bt>.9&&TIME-c.hk>2.6){c.hk=TIME;c.bt=0;try{if(AC&&stats.sound&&vOK(.4)&&player&&Math.hypot(player.x-c.x,player.y-c.y)<650){const o=sOut(.3,0),t=AC.currentTime,f=c.lg?330:c.sc?620:420;tone(o,t,.16,'square',f,f,.09);tone(o,t,.16,'square',f*1.26,f*1.26,.06);tone(o,t+.22,.28,'square',f,f,.09);tone(o,t+.22,.28,'square',f*1.26,f*1.26,.06)}}catch(e){}}}else c.bt=0;if(!block)for(const v of vehs){if(v.alive&&v.drv&&(v.x-fx)**2+(v.y-fy)**2<34*34){block=true;break}}
      for(const o of TF.list){if(o!==c&&(o.x-fx)**2+(o.y-fy)**2<26*26){block=true;break}}
      const TLs=self.SFTL;if(!block&&TLs&&TLs.list&&TLs.list.length&&TLs.state){const ca=Math.cos(c.a),sa=Math.sin(c.a);for(const q of TLs.list){const dx=q.x-c.x,dy=q.y-c.y,ah=dx*ca+dy*sa,lat=Math.abs(-dx*sa+dy*ca);if(ah<30||ah>95||lat>75)continue;const st=TLs.state(q,Math.abs(ca)>Math.abs(sa));if(st==='r'||(st==='y'&&ah>50)){block=true;break}}}
      const target=block?0:(c.run>0?c.sp*1.9:c.sp);c.v+=(target-c.v)*Math.min(1,dt*(block?4:1.2));c.d+=c.v*dt;
      let [x0,y0]=rd[c.i],[x1,y1]=rd[c.j],L=Math.hypot(x1-x0,y1-y0);while(c.d>L){c.d-=L;c.i=c.j;c.j=c.i+c.dir;if(c.j<0||c.j>=rd.length){c.dead=1;break}[x0,y0]=rd[c.i];[x1,y1]=rd[c.j];L=Math.hypot(x1-x0,y1-y0)}
      if(c.dead){TF.list.splice(i,1);continue}const ux=(x1-x0)/L,uy=(y1-y0)/L,ta=Math.atan2(uy,ux);c.x=x0+ux*c.d+(-uy)*lane;c.y=y0+uy*c.d+ux*lane;c.a+=Math.atan2(Math.sin(ta-c.a),Math.cos(ta-c.a))*Math.min(1,dt*6);
      if(!vis(c.x,c.y,900)){TF.list.splice(i,1);continue}}
    if(vis(c.x,c.y,50)){(c.sc?drawScooter:drawCar)(c);honk(c)}}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{traffic()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){TF.list=[];return _s.apply(this,arguments)}}
}
