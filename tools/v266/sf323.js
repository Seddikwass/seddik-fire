/* ===== v3.23 — Chats des rues : ils dorment au pied des murs, se lèvent, s'étirent, regardent passer le joueur et filent au premier coup de feu ===== */
{
const COL=[['#e39a4c','#b8652a',1],['#2a2a2e','#111114',0],['#f2efe8','#cfc8bb',0],['#8d8f94','#5e6066',1],['#f2efe8','#e39a4c',2],['#6b5544','#3e2f24',1],['#d8c4a0','#a8906a',1]];
const hb=(x,y)=>{let h=(Math.round(x)*73856093)^(Math.round(y)*19349663);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0};
const CT={key:'',list:[]};
function build(){const k=(MAP&&MAP.id)+':'+blds.length;if(CT.key===k)return;CT.key=k;CT.list=[];
  for(const b of blds){if(b.pr)continue;if(!/^(house|med|ksar|shop|farm)/.test(b.st||'')||b.tun)continue;const h=hb(b.x,b.y);if(h%9>0)continue;let got=0;
    for(let t=0;t<4;t++){const s=(h>>>(4+t*2))%4,u=.15+.7*((h>>>(9+t))%100)/100,o=9;
      const x=s===0?b.x-o:s===1?b.x+b.w+o:b.x+b.w*u,y=s===2?b.y-o:s===3?b.y+b.h+o:b.y+b.h*u;
      if(isWater(x,y)||bldAt(x,y)||bldAt(x+6,y+6)||bldAt(x-6,y-6))continue;
      const a=s===0?Math.PI/2:s===1?-Math.PI/2:s===2?0:Math.PI,r=h>>>3;
      CT.list.push({hx:x,hy:y,x,y,a:a+((r%7)-3)*.25,ha:a,c:COL[r%COL.length],pose:r%3,run:0,gone:0,ph:(r%100)/16,look:0,sz:1.95+(r%5)*.08});if(++got>=1)break}}}
/* poses : 0 dort en boule, 1 assis, 2 couché sur le flanc ; run : court */
function cat(c,night){const s=c.sz;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.scale(s,s);const B=c.c[0],D=c.c[1],pat=c.c[2],tl=Math.sin(TIME*(c.run?9:1.6)+c.ph);
  ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(2,2.5,c.pose===0&&!c.run?7.5:9,5.5,0,0,TAU);ctx.fill();
  if(c.run){const st=Math.sin(TIME*22+c.ph);
    ctx.strokeStyle=D;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-7,0);ctx.quadraticCurveTo(-11,tl*2,-15,tl*3);ctx.stroke();
    ctx.fillStyle=D;for(const[lx,ly,k]of[[5,-3,1],[5,3,-1],[-4,-3,-1],[-4,3,1]]){ctx.beginPath();ctx.ellipse(lx+st*k*2.4,ly*1.15,1.8,1.1,0,0,TAU);ctx.fill()}
    ctx.fillStyle=B;ctx.beginPath();ctx.ellipse(0,0,8.5,3.4,0,0,TAU);ctx.fill();head(9,0,0)}
  else if(c.pose===0){ctx.fillStyle=B;ctx.beginPath();ctx.arc(0,0,6.2,0,TAU);ctx.fill();ctx.strokeStyle='rgba(40,30,20,.45)';ctx.lineWidth=.6;ctx.stroke();
    ctx.strokeStyle=B;ctx.lineWidth=2.4;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,6.6,.4,2.4+tl*.08);ctx.stroke();ctx.strokeStyle=D;ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(0,0,6.6,2.1,2.5+tl*.08);ctx.stroke();
    stripes(0,0,5,pat);const br=1+Math.sin(TIME*1.2+c.ph)*.04;ctx.save();ctx.scale(br,br);ctx.fillStyle=B;ctx.beginPath();ctx.arc(3.4,-2.6,3,0,TAU);ctx.fill();ears(3.4,-2.6,-.7);ctx.restore()}
  else if(c.pose===1){ctx.strokeStyle=D;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-4,0);ctx.quadraticCurveTo(-6,5,-1+tl*1.5,7);ctx.stroke();
    ctx.fillStyle=B;ctx.beginPath();ctx.ellipse(-1,0,5,4.4,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(40,30,20,.45)';ctx.lineWidth=.6;ctx.stroke();stripes(-1,0,4,pat);ctx.beginPath();ctx.fillStyle=B;ctx.ellipse(3,-1.6,1.2,1,0,0,TAU);ctx.ellipse(3,1.6,1.2,1,0,0,TAU);ctx.fill();head(3.6,0,c.look)}
  else{ctx.strokeStyle=D;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-7,0);ctx.quadraticCurveTo(-11,3+tl,-12,6+tl*2);ctx.stroke();
    ctx.fillStyle=B;ctx.beginPath();ctx.ellipse(0,0,8,3.8,0,0,TAU);ctx.fill();ctx.strokeStyle='rgba(40,30,20,.45)';ctx.lineWidth=.6;ctx.stroke();stripes(0,0,6,pat);ctx.fillStyle=D;ctx.beginPath();ctx.ellipse(4,3.6,2.4,1,.3,0,TAU);ctx.ellipse(-4,3.6,2.4,1,-.2,0,TAU);ctx.fill();head(8,0,c.look)}
  if(night&&c.pose!==0&&!c.run){const e=ctx.getTransform();ctx.fillStyle='rgba(190,255,120,.9)';const hx=c.pose===1?6.2:10.6;ctx.beginPath();ctx.arc(hx,-1,.8,0,TAU);ctx.arc(hx,1,.8,0,TAU);ctx.fill()}
  ctx.restore();
  function head(x,y,lk){ctx.save();ctx.translate(x,y);ctx.rotate(lk);ctx.fillStyle=B;ctx.beginPath();ctx.arc(0,0,3.2,0,TAU);ctx.fill();ctx.strokeStyle='rgba(40,30,20,.45)';ctx.lineWidth=.6;ctx.stroke();ears(0,0,0);ctx.fillStyle='#3b3020';ctx.beginPath();ctx.arc(1.4,-1.2,.55,0,TAU);ctx.arc(1.4,1.2,.55,0,TAU);ctx.fill();ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(2.6,0,1,1.4,0,0,TAU);ctx.fill();ctx.fillStyle='#e8a0a0';ctx.beginPath();ctx.arc(3.1,0,.55,0,TAU);ctx.fill();ctx.restore()}
  function ears(x,y,r){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.fillStyle=D;ctx.beginPath();ctx.moveTo(-.5,-2.2);ctx.lineTo(-2.6,-4);ctx.lineTo(1.4,-3);ctx.closePath();ctx.moveTo(-.5,2.2);ctx.lineTo(-2.6,4);ctx.lineTo(1.4,3);ctx.closePath();ctx.fill();ctx.restore()}
  function stripes(x,y,r,p){if(p===1){ctx.strokeStyle=D;ctx.globalAlpha=.55;ctx.lineWidth=1;ctx.beginPath();for(let i=-2;i<=2;i++){ctx.moveTo(x+i*r*.35,y-r*.75);ctx.quadraticCurveTo(x+i*r*.35+1,y,x+i*r*.35,y+r*.75)}ctx.stroke();ctx.globalAlpha=1}
    else if(p===2){ctx.fillStyle=D;ctx.beginPath();ctx.arc(x-r*.3,y-r*.3,r*.45,0,TAU);ctx.fill();ctx.fillStyle='#2a2a2e';ctx.beginPath();ctx.arc(x+r*.35,y+r*.25,r*.35,0,TAU);ctx.fill()}}}
function cats(){if(MAP&&MAP.bare)return;if(LOWD||(game.mode!=='play'&&game.mode!=='paused')||!player)return;build();const dt=clamp(TIME-(CT.lt||TIME),0,.1);CT.lt=TIME;const night=stats.tod==='night';
  let src=null;for(const e of ents){if(e.alive&&e.firedT>1.15){src=e;break}}const boom=fxBooms.find(b=>matchT-b.t<1);const th=src||boom;
  for(const c of CT.list){if(c.gone){if(TIME>c.gone&&!vis(c.hx,c.hy,40)){c.gone=0;c.run=0;c.x=c.hx;c.y=c.hy;c.a=c.ha}else continue}
    const near=vis(c.x,c.y,60);if(!near&&!c.run)continue;
    if(game.mode==='play'){
      if(!c.run){let fx=null;if(th&&(th.x-c.x)**2+(th.y-c.y)**2<600*600)fx=th;else{for(const e of ents){if(!e.alive||e.inPlane)continue;const d2=(e.x-c.x)**2+(e.y-c.y)**2;if(d2<(e.veh?120:70)**2){fx=e;break}}}
        if(fx){c.run=1;c.rt=0;c.a=Math.atan2(c.y-fx.y,c.x-fx.x)+(Math.random()-.5)*.8}
        else{const P=player,d=Math.hypot(P.x-c.x,P.y-c.y);const want=c.pose!==0&&d<220?Math.atan2(P.y-c.y,P.x-c.x)-c.a:0;c.look+=(clamp(Math.atan2(Math.sin(want),Math.cos(want)),-1,1)-c.look)*Math.min(1,dt*4)}}
      if(c.run){c.rt+=dt;const sp=210;let nx=c.x+Math.cos(c.a)*sp*dt,ny=c.y+Math.sin(c.a)*sp*dt;
        if(bldAt(nx,ny)||isWater(nx,ny)){c.a+=(Math.random()<.5?1:-1)*1.3;nx=c.x;ny=c.y}c.x=nx;c.y=ny;
        if(c.rt>.25&&Math.random()<dt*.6)c.a+=(Math.random()-.5)*.9;if(c.rt>2.4||!vis(c.x,c.y,80)){c.gone=TIME+35+Math.random()*25;continue}}}
    if(vis(c.x,c.y,30))cat(c,night)}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{cats()}catch(e){}return r}}
}
