/* ===== v2.83 — Traces de pneus, dérapages et nuages de poussière des véhicules ===== */
{
const TRK=[];let lastT=0;
function sample(){if(typeof vehs==='undefined')return;const now=TIME,dt=Math.min(.1,Math.max(0,now-(lastT||now)));lastT=now;if(!dt)return;
  for(const v of vehs){if(!v.alive){v._tk=null;continue}const sp=Math.abs(v.sp||0);
    const acc=v._sp0==null?0:(Math.abs(v._sp0)-sp)/dt;v._sp0=v.sp||0;
    const da=v._a0==null?0:Math.abs(Math.atan2(Math.sin(v.a-v._a0),Math.cos(v.a-v._a0)))/dt;v._a0=v.a;
    if(sp<15||isWater(v.x,v.y)){v._tk=null;continue}
    const c=Math.cos(v.a),s=Math.sin(v.a),L=v.L*VDS,W=v.W*VDS,moto=v.type==='moto',bx=v.x-c*L*.3,by=v.y-s*L*.3;
    const pts=moto?[[bx,by]]:[[bx-s*W*.42,by+c*W*.42],[bx+s*W*.42,by-c*W*.42]];
    const skid=(acc>220&&sp>60)||(da>1.6&&sp>150);
    if(v._tk&&Math.hypot(v.x-v._tk.x,v.y-v._tk.y)>9){const ins=typeof bldAt==='function'&&bldAt(v.x,v.y);
      if(!ins)for(let i=0;i<pts.length;i++){const p=v._tk.p[i];if(p)TRK.push({x1:p[0],y1:p[1],x2:pts[i][0],y2:pts[i][1],t:now,w:moto?3:(v.type==='buggy'?6:5.5),sk:skid})}
      if(TRK.length>1100)TRK.splice(0,TRK.length-1100);v._tk={x:v.x,y:v.y,p:pts}}
    else if(!v._tk)v._tk={x:v.x,y:v.y,p:pts};
    /* poussière soulevée par les roues */
    v._dT=(v._dT||0)-dt;if(v._dT<=0&&vis(v.x,v.y,120)&&parts.length<470){v._dT=skid?.03:sp>200?.06:sp>90?.12:.3;
      for(const p of pts)parts.push({x:p[0]+rand(-3,3),y:p[1]+rand(-3,3),vx:-c*sp*.12+rand(-14,14),vy:-s*sp*.12+rand(-14,14),l:skid?1.1:.9,m:skid?1.1:.9,s:rand(5,9)*(skid?1.4:1),c:'rgba(205,180,132,.5)',g:0,sm:1})}}}
function draw(){if(!TRK.length)return;const now=TIME;ctx.save();ctx.lineCap='round';
  for(let i=TRK.length-1;i>=0;i--){const k=TRK[i],age=now-k.t;if(age>30||age<0){if(age>30)TRK.splice(0,i+1);break}
    if(!vis((k.x1+k.x2)/2,(k.y1+k.y2)/2,20))continue;const f=1-age/30;
    ctx.globalAlpha=f*(k.sk?.42:.2);ctx.strokeStyle=k.sk?'#2a2018':'#4a3a26';ctx.lineWidth=k.w*(k.sk?1.15:1);ctx.beginPath();ctx.moveTo(k.x1,k.y1);ctx.lineTo(k.x2,k.y2);ctx.stroke();
    if(!k.sk&&Q.hi&&age<20){ctx.globalAlpha=f*.12;ctx.strokeStyle='#e8d6a8';ctx.lineWidth=1;ctx.stroke()}}
  ctx.restore()}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{if(game.mode==='play'||game.mode==='paused'){if(game.mode==='play')sample();draw()}}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){TRK.length=0;lastT=0;return _s.apply(this,arguments)}}
}
