/* ===== v3.17 — Terrasses de café avec clients attablés, qui s'enfuient en renversant les chaises quand ça tire ===== */
{
const TE={key:'',list:[],run:[]};
const SH=['#c0392b','#ecf0f1','#2e86c1','#7d3c98','#1e8449','#d4ac0d','#5d6d7e','#e8e3d3'];
function scan(){const key=(MAP&&MAP.id)+':'+WS+':'+blds.length;if(TE.key===key)return;TE.key=key;TE.list=[];
  let city=false;try{city=MAP.st==='ville'||mapTheme()==='city'}catch(e){}
  const rdist=(x,y)=>{let m=1e9;for(const rd of roads)for(let i=0;i<rd.length-1;i++){const v=segDist(x,y,rd[i][0],rd[i][1],rd[i+1][0],rd[i+1][1]);if(v<m)m=v}return m};
  for(const b of blds){let K='';try{K=furnKind(b.st)}catch(e){}const h=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;if(!(b.tun==='cafe'||K==='shop'||(city&&K==='home'&&h%5===0)))continue;if(b.w<60||b.h<50)continue;
    let d,nx=0,ny=0;if(b.doors&&b.doors.length){d=b.doors[0];if(Math.abs(d.y-b.y)<20)ny=-1;else if(Math.abs(d.y-(b.y+b.h))<20)ny=1;else if(Math.abs(d.x-b.x)<20)nx=-1;else nx=1}
    else{const S=[[b.x+b.w/2,b.y,0,-1],[b.x+b.w/2,b.y+b.h,0,1],[b.x,b.y+b.h/2,-1,0],[b.x+b.w,b.y+b.h/2,1,0]];let best=null,bd=1e9;for(const q of S){const v=roads.length?rdist(q[0]+q[2]*40,q[1]+q[3]*40):0;if(v<bd){bd=v;best=q}}d={x:best[0],y:best[1]};nx=best[2];ny=best[3]}
    const tables=[];for(let k=0;k<4;k++){const along=(k-1.5)*36+((h>>>(k*3))%7-3),out=34+((h>>>(k*2+5))%3)*16;const tx=d.x+nx*out+(ny?along:0),ty=d.y+ny*out+(nx?along:0);if(Math.abs(along)<14&&out<45)continue;
      if(isWater(tx,ty)||bldAt(tx,ty))continue;let bad=false;try{if(nearRoad(tx,ty,4))bad=true}catch(e){}if(bad)continue;const n=1+((h>>>(k+9))%3),seats=[];for(let s=0;s<3;s++){const a=s*TAU/3+k;seats.push({a,occ:s<n,c:SH[(h+k*3+s)%SH.length],sk:['#e0b48f','#c68e64','#a8754f'][(k+s)%3],fallen:0})}
      tables.push({x:tx,y:ty,seats,para:((h>>>(k+13))&1)===1,pc:['#c0392b','#f4f6f7','#1f618d','#196f3d'][(h>>>(k+2))%4]})}
    if(tables.length)TE.list.push({b,tables,empty:0})}}
function seat(x,y,a,occ,c,sk,fallen){ctx.save();ctx.translate(x,y);ctx.rotate(a+(fallen?1.2:0));ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(-4,-3.5,9,9);ctx.fillStyle=fallen?'#6e5135':'#8a6a48';ctx.fillRect(-4.5,-4.5,9,9);ctx.fillStyle='#5a4028';ctx.fillRect(3,-4.5,2.2,9);
  if(occ&&!fallen){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,0,5.2,6.8,0,0,TAU);ctx.fill();ctx.fillStyle='rgba(255,255,255,.15)';ctx.beginPath();ctx.ellipse(-1,-1.5,3,4,0,0,TAU);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(-5,-4,2.4,2,0,0,TAU);ctx.ellipse(-5,4,2.4,2,0,0,TAU);ctx.fill();ctx.fillStyle=sk;ctx.beginPath();ctx.arc(.5,0,3.6,0,TAU);ctx.fill();ctx.fillStyle='#2a1b10';ctx.beginPath();ctx.arc(1.2,0,3.1,Math.PI*.6,Math.PI*1.4);ctx.fill()}
  ctx.restore()}
function terraces(){if(MAP&&(MAP.bare||MAP.id==='corsaires'))return;if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;try{scan()}catch(e){return}if(!TE.list.length)return;const dt=clamp(TIME-(TE.lt||TIME),0,.1);TE.lt=TIME;const night=stats.tod==='night';
  let th=null;for(const e of ents){if(e.alive&&e.firedT>1.15){th=e;break}}if(!th)th=fxBooms.find(b=>matchT-b.t<1)||null;
  for(const T of TE.list){const b=T.b;if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)+120))continue;
    if(game.mode==='play'&&th&&!T.empty&&(th.x-b.x-b.w/2)**2+(th.y-b.y-b.h/2)**2<650*650){T.empty=matchT+70;for(const t of T.tables)for(const s of t.seats){if(!s.occ)continue;s.fallen=Math.random()<.6?1:0;const sx=t.x+Math.cos(s.a)*13,sy=t.y+Math.sin(s.a)*13;const a=Math.atan2(sy-th.y,sx-th.x)+(Math.random()-.5)*.8;TE.run.push({x:sx,y:sy,a,c:s.c,sk:s.sk,t:0,ph:Math.random()*6})}}
    if(T.empty&&matchT>T.empty){T.empty=0;for(const t of T.tables)for(const s of t.seats)s.fallen=0}
    for(const t of T.tables){if(!vis(t.x,t.y,40))continue;for(const s of t.seats)seat(t.x+Math.cos(s.a)*13,t.y+Math.sin(s.a)*13,s.a+Math.PI,s.occ&&!T.empty,s.c,s.sk,T.empty&&s.fallen);
      ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.arc(t.x+2,t.y+2.5,8,0,TAU);ctx.fill();ctx.fillStyle='#d9dde0';ctx.beginPath();ctx.arc(t.x,t.y,8,0,TAU);ctx.fill();ctx.strokeStyle='#9aa0a6';ctx.lineWidth=1;ctx.stroke();
      if(!T.empty){ctx.fillStyle='rgba(190,80,40,.85)';ctx.beginPath();ctx.arc(t.x-2.5,t.y-1.5,1.7,0,TAU);ctx.arc(t.x+2.5,t.y+1.5,1.7,0,TAU);ctx.fill();ctx.fillStyle='#e8e2d0';ctx.beginPath();ctx.arc(t.x+2,t.y-3,1.3,0,TAU);ctx.fill()}
      else{ctx.fillStyle='rgba(190,80,40,.5)';ctx.beginPath();ctx.ellipse(t.x+6,t.y+3,4,2,.4,0,TAU);ctx.fill()}
      if(t.para&&!night){ctx.save();ctx.translate(t.x,t.y);ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.arc(6,8,21,0,TAU);ctx.fill();for(let k=0;k<8;k++){ctx.fillStyle=k%2?t.pc:'#fdfefe';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,20,k*TAU/8,(k+1)*TAU/8);ctx.closePath();ctx.fill()}ctx.fillStyle='#555';ctx.beginPath();ctx.arc(0,0,1.6,0,TAU);ctx.fill();ctx.restore()}}}
  /* clients qui s'enfuient en courant */
  for(let i=TE.run.length-1;i>=0;i--){const p=TE.run[i];p.t+=dt;if(game.mode==='play'){p.x+=Math.cos(p.a)*125*dt;p.y+=Math.sin(p.a)*125*dt;p.ph+=dt*18}if(p.t>3.5||bldAt(p.x,p.y)||isWater(p.x,p.y)){TE.run.splice(i,1);continue}if(!vis(p.x,p.y,20))continue;
    const sw=Math.sin(p.ph)*5;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.globalAlpha=Math.min(1,(3.5-p.t)/.5);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(2,3,8,6,0,0,TAU);ctx.fill();ctx.fillStyle='#2c3e50';ctx.beginPath();ctx.ellipse(sw,-3,3.6,2,0,0,TAU);ctx.ellipse(-sw,3,3.6,2,0,0,TAU);ctx.fill();ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,5,7.2,0,0,TAU);ctx.fill();ctx.fillStyle=p.sk;ctx.beginPath();ctx.arc(1,0,3.8,0,TAU);ctx.fill();ctx.restore();ctx.globalAlpha=1}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{terraces()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){TE.key='';TE.run=[];return _s.apply(this,arguments)}}
}
