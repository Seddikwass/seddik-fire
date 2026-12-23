/* ===== v3.15 — Passants dans les rues des villes et villages : ils marchent, discutent, et fuient au premier coup de feu ===== */
{
const CV={list:[],scare:0};
const CLOTH=[['#c0392b','#2c3e50'],['#ecf0f1','#5d6d7e'],['#2e86c1','#1b2631'],['#f5cba7','#6e2c00'],['#7d3c98','#212f3d'],['#d4ac0d','#4d5656'],['#1e8449','#17202a'],['#e8e3d3','#8e6e4e'],['#a04000','#ecf0f1'],['#fdfefe','#c0392b']];
const HAIR=['#1b1b1b','#3b2a1a','#5a4632','#d9d4c9','#2a1b10'];
let city=false,RW=20;
function spawnPt(){if(!roads.length)return null;for(let t=0;t<12;t++){const rd=roads[Math.floor(Math.random()*roads.length)];const i=Math.floor(Math.random()*(rd.length-1));const [x0,y0]=rd[i],[x1,y1]=rd[i+1];const L=Math.hypot(x1-x0,y1-y0);if(L<40)continue;const u=Math.random(),ux=(x1-x0)/L,uy=(y1-y0)/L,side=Math.random()<.5?1:-1;
    const x=x0+(x1-x0)*u-uy*side*(RW+16+Math.random()*10),y=y0+(y1-y0)*u+ux*side*(RW+16+Math.random()*10);if(!vis(x,y,320)||vis(x,y,-60))continue;if(isWater(x,y)||bldAt(x,y))continue;
    let near=false;for(const b of blds){if(x>b.x-90&&x<b.x+b.w+90&&y>b.y-90&&y<b.y+b.h+90){near=true;break}}if(!near)continue;const dir=Math.random()<.5?1:-1;return{x,y,a:Math.atan2(uy*dir,ux*dir)}}return null}
function person(p){const sw=Math.sin(p.ph)*(p.run?5:3);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.scale(.95,.95);
  ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(2,3,8,6,0,0,TAU);ctx.fill();
  ctx.fillStyle=p.c[1];ctx.beginPath();ctx.ellipse(sw,-3,3.6,2,0,0,TAU);ctx.ellipse(-sw,3,3.6,2,0,0,TAU);ctx.fill();
  ctx.fillStyle=p.c[0];ctx.beginPath();ctx.ellipse(0,-6.5,2.3,2.3,0,0,TAU);ctx.ellipse(0,6.5,2.3,2.3,0,0,TAU);ctx.fill();ctx.save();ctx.translate(-sw*.4,-7.5);ctx.fillRect(-1,-1,2,2);ctx.restore();
  ctx.beginPath();ctx.ellipse(0,0,5,7.4,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.16)';ctx.beginPath();ctx.ellipse(-1,-2,3,5,0,0,TAU);ctx.fill();
  if(p.bag){ctx.fillStyle='#8e6e4e';ctx.fillRect(-2,-11,6,4)}
  ctx.fillStyle=p.scarf?p.scarf:p.skin;ctx.beginPath();ctx.arc(1,0,3.9,0,TAU);ctx.fill();if(!p.scarf){ctx.fillStyle=p.hair;ctx.beginPath();ctx.arc(.2,0,3.4,Math.PI*.55,Math.PI*1.45);ctx.fill()}
  ctx.restore()}
function civilians(){if(MAP&&MAP.bare)return;if(LOWD||(game.mode!=='play'&&game.mode!=='paused')||!player)return;try{city=MAP.st==='ville'||mapTheme()==='city'}catch(e){city=false}RW=city?46:20;const night=stats.tod==='night',max=night?3:(MOBF?7:10),dt=clamp(TIME-(CV.lt||TIME),0,.1);CV.lt=TIME;
  if(game.mode==='play'&&!player.inPlane&&CV.list.length<max&&Math.random()<.05){const s=spawnPt();if(s){const k=Math.floor(Math.random()*CLOTH.length);CV.list.push({x:s.x,y:s.y,a:s.a,ph:Math.random()*6,c:CLOTH[k],hair:HAIR[k%HAIR.length],skin:['#e0b48f','#c68e64','#a8754f','#f0cba8'][k%4],scarf:Math.random()<.3?['#f8f9f9','#1b2631','#922b21','#d4ac0d'][k%4]:null,bag:Math.random()<.25,run:0,sp:22+Math.random()*10,stop:0,t:0})}}
  let src=null;for(const e of ents){if(e.alive&&e.firedT>1.15){src=e;break}}const boom=fxBooms.find(b=>matchT-b.t<1);
  for(let i=CV.list.length-1;i>=0;i--){const p=CV.list[i];p.t+=dt;if(game.mode==='play'){
      const th=src||boom;if(th&&(th.x-p.x)**2+(th.y-p.y)**2<700*700&&!p.run){p.run=1;p.a=Math.atan2(p.y-th.y,p.x-th.x)+(Math.random()-.5)*.6}
      if(!p.run){if(p.stop>0)p.stop-=dt;else if(Math.random()<.002)p.stop=2+Math.random()*3}
      const sp=p.run?120:(p.stop>0?0:p.sp);if(sp>0)p.ph+=dt*(p.run?18:8);const nx=p.x+Math.cos(p.a)*sp*dt,ny=p.y+Math.sin(p.a)*sp*dt;
      const B=bldAt(nx,ny);if(B){if(p.run){CV.list.splice(i,1);continue}p.a+=Math.PI*(.6+Math.random()*.4)}else if(isWater(nx,ny))p.a+=Math.PI;else{p.x=nx;p.y=ny}
      if(!p.run&&Math.random()<.004)p.a+=(Math.random()-.5)*1.2;if((p.run&&p.t>8)||!vis(p.x,p.y,700)){CV.list.splice(i,1);continue}
      for(const e of ents){if(!e.alive||e.inPlane)continue;const d2=(e.x-p.x)**2+(e.y-p.y)**2;if(d2<22*22){p.a=Math.atan2(p.y-e.y,p.x-e.x);break}}}
    if(vis(p.x,p.y,20))person(p)}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{civilians()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){CV.list=[];return _s.apply(this,arguments)}}
}
