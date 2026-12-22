/* ===== v3.19 — Barques de pêche qui naviguent, avec leur sillage d'écume et les mouettes qui les suivent ===== */
{
const BT={list:[]};
const HULL=[['#2f6fb5','#f2f2ee'],['#f2f2ee','#2f6fb5'],['#e8b53a','#2f6fb5'],['#c0392b','#f2f2ee']];
const deep=(x,y)=>{if(!isWater(x,y))return false;for(let i=0;i<6;i++){const a=i*TAU/6;if(!isWater(x+Math.cos(a)*55,y+Math.sin(a)*55))return false}return true};
function spawn(){for(let t=0;t<14;t++){const x=V.x0-300+Math.random()*(V.x1-V.x0+600),y=V.y0-300+Math.random()*(V.y1-V.y0+600);if(vis(x,y,-30))continue;if(!deep(x,y))continue;
    return{x,y,a:Math.random()*TAU,sp:28+Math.random()*16,c:HULL[Math.floor(Math.random()*HULL.length)],L:62+Math.random()*14,wake:[],t:0,ph:Math.random()*6,turn:0,gl:[0,1,2].map(i=>({ph:Math.random()*6,r:28+i*10,h:i*2.1}))}}return null}
function boat(b,night){if(self.sfBoat4&&self.sfBoat4(b))return;const bob=Math.sin(TIME*1.6+b.ph)*.06,L=b.L,W=L*.36;ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a+bob);
  ctx.fillStyle='rgba(0,40,60,.28)';ctx.beginPath();ctx.ellipse(4,6,L*.52,W*.6,0,0,TAU);ctx.fill();
  ctx.fillStyle=b.c[0];ctx.beginPath();ctx.moveTo(L*.55,0);ctx.quadraticCurveTo(L*.25,-W*.62,-L*.45,-W*.5);ctx.lineTo(-L*.5,W*.5);ctx.quadraticCurveTo(L*.25,W*.62,L*.55,0);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.stroke();
  ctx.strokeStyle=b.c[1];ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(L*.5,0);ctx.quadraticCurveTo(L*.22,-W*.5,-L*.42,-W*.4);ctx.moveTo(L*.5,0);ctx.quadraticCurveTo(L*.22,W*.5,-L*.42,W*.4);ctx.stroke();
  ctx.fillStyle='#8a6a48';ctx.beginPath();ctx.moveTo(L*.36,0);ctx.quadraticCurveTo(L*.16,-W*.26,-L*.36,-W*.22);ctx.lineTo(-L*.38,W*.22);ctx.quadraticCurveTo(L*.16,W*.26,L*.36,0);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#5a4028';ctx.lineWidth=1.4;for(const x of[L*.15,-L*.12]){ctx.beginPath();ctx.moveTo(x,-W*.34);ctx.lineTo(x,W*.34);ctx.stroke()}
  ctx.fillStyle='rgba(60,90,70,.85)';ctx.beginPath();ctx.ellipse(-L*.26,W*.08,L*.12,W*.2,.3,0,TAU);ctx.fill();ctx.strokeStyle='rgba(200,220,200,.4)';ctx.lineWidth=.5;ctx.beginPath();for(let k=-3;k<=3;k++){ctx.moveTo(-L*.26+k*2,-W*.12);ctx.lineTo(-L*.26+k*2+3,W*.28)}ctx.stroke();ctx.fillStyle='#e74c3c';ctx.beginPath();ctx.arc(-L*.18,-W*.1,1.6,0,TAU);ctx.fill();
  ctx.fillStyle='#3a3f47';ctx.fillRect(-L*.52,-2,5,4);
  ctx.fillStyle='#e8e3d3';ctx.beginPath();ctx.ellipse(-L*.36,0,4.2,5.4,0,0,TAU);ctx.fill();ctx.fillStyle='#d9c08a';ctx.beginPath();ctx.arc(-L*.35,0,3.2,0,TAU);ctx.fill();ctx.fillStyle='#b8955c';ctx.beginPath();ctx.arc(-L*.35,0,4.2,0,TAU);ctx.globalAlpha=.6;ctx.fill();ctx.globalAlpha=1;
  if(night){ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.arc(L*.3,0,2,0,TAU);ctx.fill();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(L*.3,0,0,L*.3,0,30);g.addColorStop(0,'rgba(255,220,150,.45)');g.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(L*.3,0,30,0,TAU);ctx.fill()}
  ctx.restore()}
function wake(b){if(b.wake.length<2)return;ctx.save();ctx.lineCap='round';const n=b.wake.length;
  for(let i=1;i<n;i++){const p=b.wake[i],q=b.wake[i-1],age=TIME-p.t;if(age>6)continue;const u=age/6,spread=6+age*9,nx=-Math.sin(p.a),ny=Math.cos(p.a),al=(1-u)*.55;
    ctx.strokeStyle='rgba(245,252,255,'+al.toFixed(3)+')';ctx.lineWidth=2.2*(1-u)+.6;ctx.beginPath();ctx.moveTo(q.x+nx*(spread-.9),q.y+ny*(spread-.9));ctx.lineTo(p.x+nx*spread,p.y+ny*spread);ctx.moveTo(q.x-nx*(spread-.9),q.y-ny*(spread-.9));ctx.lineTo(p.x-nx*spread,p.y-ny*spread);ctx.stroke();
    if(age<2.5){ctx.strokeStyle='rgba(255,255,255,'+(.3*(1-age/2.5)).toFixed(3)+')';ctx.lineWidth=5*(1-age/2.5)+1;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(p.x,p.y);ctx.stroke()}}
  ctx.restore()}
function gull(x,y,a,f){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1.45,1.45);const w=Math.sin(f)*3;ctx.fillStyle='#f4f6f7';ctx.beginPath();ctx.ellipse(0,0,4,1.8,0,0,TAU);ctx.fill();ctx.strokeStyle='#f4f6f7';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-1,0);ctx.quadraticCurveTo(-3,-5-w,-1,-9-w);ctx.moveTo(-1,0);ctx.quadraticCurveTo(-3,5+w,-1,9+w);ctx.stroke();ctx.fillStyle='#7f8c8d';ctx.fillRect(-1.5,-9.5-w,1.5,1.5);ctx.fillRect(-1.5,8+w,1.5,1.5);ctx.fillStyle='#f39c12';ctx.fillRect(3.8,-.4,1.6,.8);ctx.restore()}
function boats(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused')||!player)return;const dt=clamp(TIME-(BT.lt||TIME),0,.1);BT.lt=TIME;const night=stats.tod==='night',max=MOBF?2:3;
  if(game.mode==='play'&&BT.list.length<max&&Math.random()<.02){const b=spawn();if(b)BT.list.push(b)}
  for(let i=BT.list.length-1;i>=0;i--){const b=BT.list[i];b.t+=dt;if(game.mode==='play'){const ax=b.x+Math.cos(b.a)*90,ay=b.y+Math.sin(b.a)*90;if(!deep(ax,ay)){b.a+=(b.turn||(b.turn=Math.random()<.5?1:-1))*dt*1.2}else{b.turn=0;b.a+=Math.sin(TIME*.2+b.ph)*dt*.05}
      b.x+=Math.cos(b.a)*b.sp*dt;b.y+=Math.sin(b.a)*b.sp*dt;const l=b.wake[b.wake.length-1];if(!l||(l.x-b.x)**2+(l.y-b.y)**2>14*14){b.wake.push({x:b.x-Math.cos(b.a)*b.L*.5,y:b.y-Math.sin(b.a)*b.L*.5,a:b.a,t:TIME});if(b.wake.length>40)b.wake.shift()}
      if(!vis(b.x,b.y,1100)||b.t>240){BT.list.splice(i,1);continue}}
    if(!vis(b.x,b.y,220))continue;wake(b);boat(b,night)}}
function gulls(){if(LOWD||stats.tod==='night'||(game.mode!=='play'&&game.mode!=='paused'))return;for(const b of BT.list){if(!vis(b.x,b.y,200))continue;for(const g of b.gl){const a=TIME*.9+g.ph,cx=b.x-Math.cos(b.a)*40,cy=b.y-Math.sin(b.a)*40,x=cx+Math.cos(a)*g.r,y=cy+Math.sin(a)*g.r*.7;
      ctx.fillStyle='rgba(0,30,50,.15)';ctx.beginPath();ctx.ellipse(x+16,y+22,4,2,0,0,TAU);ctx.fill();gull(x,y,a+Math.PI/2,TIME*9+g.h)}}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{boats()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{gulls()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){BT.list=[];return _s.apply(this,arguments)}}
}
