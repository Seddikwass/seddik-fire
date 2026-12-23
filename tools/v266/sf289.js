/* ===== v2.89 — Chats et chiens errants qui fuient les coups de feu, mouettes autour des bateaux ===== */
{
const AN=[];let anT=0;
const CC=['#d98b3a','#3a3532','#e9e4da','#8c8278','#b8763c'],DC=['#a77b4f','#d8c6a6','#4d3f34','#c49a63'];
function spawn(){if(MAP&&MAP.bare)return;if(AN.length>=7||typeof blds==='undefined'||!blds.length)return;
  for(let k=0;k<6;k++){const b=blds[Math.floor(Math.random()*blds.length)],cx=b.x+b.w/2,cy=b.y+b.h/2,d=Math.hypot(cx-cam.x,cy-cam.y);if(d<350||d>1100)continue;
    const side=Math.floor(Math.random()*4),x=side===0?b.x-16:side===1?b.x+b.w+16:b.x+Math.random()*b.w,y=side<2?b.y+Math.random()*b.h:side===2?b.y-16:b.y+b.h+16;
    if(isWater(x,y)||bldAt(x,y))continue;const dog=Math.random()<.35;
    AN.push({x,y,h:Math.random()*TAU,dog,c:dog?DC[Math.floor(Math.random()*DC.length)]:CC[Math.floor(Math.random()*CC.length)],st:0,t:Math.random()*3,ph:Math.random()*TAU,sp:0,sit:Math.random()<.5});return}}
function flee(a,fx,fy){if(a.st===2)return;a.st=2;a.h=Math.atan2(a.y-fy,a.x-fx)+rand(-.5,.5);a.sp=a.dog?260:330;a.sit=false}
function upd(dt){anT-=dt;if(anT<=0){anT=2.5;spawn()}
  for(let i=AN.length-1;i>=0;i--){const a=AN[i];a.ph+=dt*(a.sp>0?a.sp*.08:2);
    if(a.st<2){a.t-=dt;if(a.t<=0){if(a.st===0){a.st=1;a.h+=rand(-1.4,1.4);a.sp=a.dog?45:35;a.t=rand(1,3);a.sit=false}else{a.st=0;a.sp=0;a.t=rand(2,6);a.sit=Math.random()<.6}}
      for(const e of ents){if(!e.alive||e.inPlane||e.air>0)continue;const dx=e.x-a.x,dy=e.y-a.y,d2=dx*dx+dy*dy;if(d2<(e.veh?200:(a.dog?70:110))**2||(e.firedT>1.1&&d2<450*450)){flee(a,e.x,e.y);break}}}
    if(a.sp>0){const nx=a.x+Math.cos(a.h)*a.sp*dt,ny=a.y+Math.sin(a.h)*a.sp*dt;if(isWater(nx,ny)||bldAt(nx,ny)){a.h+=rand(1.2,2.2)}else{a.x=nx;a.y=ny}
      if(a.st===2){a.sp=Math.max(a.dog?120:150,a.sp-dt*40);a.h+=Math.sin(a.ph*.2)*dt*.8}}
    if(Math.hypot(a.x-cam.x,a.y-cam.y)>1500)AN.splice(i,1)}}
function draw(a){const run=a.sp>100,step=Math.sin(a.ph)*(a.sp>0?1:0),s=a.dog?1.7:1.3;ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.h);
  ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(1.5,2,10*s,4.5*s,0,0,TAU);ctx.fill();
  /* pattes */ctx.fillStyle=a.c;if(a.sp>0)for(const [lx,ly,p] of [[5,3.2,1],[5,-3.2,-1],[-5,3.2,-1],[-5,-3.2,1]]){ctx.beginPath();ctx.ellipse((lx+step*p*(run?3:1.6))*s,ly*s,2.2*s,1.2*s,0,0,TAU);ctx.fill()}
  /* queue */ctx.strokeStyle=a.c;ctx.lineWidth=(a.dog?2.4:1.8)*s;ctx.lineCap='round';const tw=Math.sin(TIME*(a.dog?9:3)+a.ph)*(a.dog?3:4);ctx.beginPath();ctx.moveTo(-7*s,0);ctx.quadraticCurveTo(-11*s,tw*s,-(a.dog?12:15)*s,(tw*1.6+(a.sit?4:0))*s);ctx.stroke();
  /* corps */ctx.fillStyle=a.c;ctx.beginPath();ctx.ellipse(0,0,(a.sit?6:8)*s,(a.sit?4.6:3.8)*s,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.ellipse(-1*s,1.4*s,6*s,1.6*s,0,0,TAU);ctx.fill();
  /* tête */const hx=(a.sit?5:8.5)*s;ctx.fillStyle=a.c;ctx.beginPath();ctx.arc(hx,0,(a.dog?3.6:3.2)*s,0,TAU);ctx.fill();
  if(a.dog){ctx.beginPath();ctx.ellipse(hx+3.4*s,0,2.4*s,1.6*s,0,0,TAU);ctx.fill();ctx.fillStyle='#1d1a18';ctx.beginPath();ctx.arc(hx+5.6*s,0,.8*s,0,TAU);ctx.fill();ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(hx-.6*s,2.8*s,1.6*s,1*s,.5,0,TAU);ctx.ellipse(hx-.6*s,-2.8*s,1.6*s,1*s,-.5,0,TAU);ctx.fill()}
  else{ctx.beginPath();ctx.moveTo(hx-1*s,1.6*s);ctx.lineTo(hx+.4*s,4.4*s);ctx.lineTo(hx+1.6*s,1.4*s);ctx.moveTo(hx-1*s,-1.6*s);ctx.lineTo(hx+.4*s,-4.4*s);ctx.lineTo(hx+1.6*s,-1.4*s);ctx.fill()}
  ctx.restore()}
function ground(){if(LOWD||game.mode!=='play'&&game.mode!=='paused')return;if(game.mode==='play')upd(Math.min(.1,Math.max(0,TIME-(AN._t||TIME))));AN._t=TIME;for(const a of AN)if(vis(a.x,a.y,30))draw(a)}
/* mouettes qui tournent au-dessus des bateaux de pêche */
function gulls(){if(MAP&&MAP.bare)return;if(!Q.hi||LOWD||game.mode==='lobby'||typeof coastX!=='function')return;
  for(let i=0;i<4;i++){const yy=430+i*820+Math.sin(TIME*.16+i*1.7)*18,xx=coastX(yy)+125+(i%2)*105+Math.sin(TIME*.11+i)*13;if(!vis(xx,yy,160))continue;
    for(let j=0;j<3;j++){const R=55+j*22,a=TIME*(.5+j*.12)*(j%2?-1:1)+j*2.1+i,x=xx+Math.cos(a)*R,y=yy-20+Math.sin(a)*R*.7,z=60+j*15,h=a+(j%2?-1:1)*Math.PI/2,fl=Math.sin(TIME*7+j*3+i);
      ctx.fillStyle='rgba(0,30,40,.14)';ctx.beginPath();ctx.ellipse(x+z*.3,y+z*.45,6,2.4,h,0,TAU);ctx.fill();
      ctx.save();ctx.translate(x,y);ctx.rotate(h);const W=12*(fl>.3?.55+fl*.45:1);ctx.fillStyle='#c9ced4';ctx.beginPath();ctx.moveTo(-1.5,0);ctx.quadraticCurveTo(-1,-W*.6,2.2,-W);ctx.lineTo(1.2,0);ctx.quadraticCurveTo(-1,W*.6,2.2,W);ctx.closePath();ctx.fill();
      ctx.fillStyle='#3b3f45';ctx.beginPath();ctx.arc(2.2,-W,.9,0,TAU);ctx.arc(2.2,W,.9,0,TAU);ctx.fill();ctx.fillStyle='#f6f6f2';ctx.beginPath();ctx.ellipse(0,0,4.4,1.8,0,0,TAU);ctx.fill();ctx.fillStyle='#e8b23a';ctx.fillRect(4,-.4,1.6,.8);ctx.restore()}}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{ground()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{gulls()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){AN.length=0;return _s.apply(this,arguments)}}
}
