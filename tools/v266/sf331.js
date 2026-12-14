/* ===== v3.31 — Carcasses de véhicules réalistes (tôle brûlée, pneus fondus, débris, feu puis fumée) + réservoir qui explose une 2e fois + bonus véhicule détruit ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const LIFE=120;
const hh=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
function deb(k){if(k._d)return k._d;const d=[],V=VEH[k.type],n=k.type==='moto'?4:8;for(let i=0;i<n;i++){const a=hh(i,k.x|0)*TAU,r=(V.L*.6+hh(k.y|0,i)*60)*(VDS||1);d.push({x:Math.cos(a)*r,y:Math.sin(a)*r,r:hh(i+7,k.x|0)*TAU,t:i%4,s:.7+hh(i+3,k.y|0)*.7})}return k._d=d}
drawWreck=function(k){const age=matchT-k.t;if(age>LIFE)return;const V=VEH[k.type];if(!V)return;const f=Math.min(1,(LIFE-age)/10),moto=k.type==='moto',L=V.L,W=V.W;
  ctx.save();ctx.globalAlpha=f;
  /* sol brûlé + débris */
  ctx.save();ctx.translate(k.x,k.y);const g0=ctx.createRadialGradient(0,0,4,0,0,L*1.15*(VDS||1));g0.addColorStop(0,'rgba(15,12,10,.55)');g0.addColorStop(.6,'rgba(25,20,16,.3)');g0.addColorStop(1,'rgba(25,20,16,0)');ctx.fillStyle=g0;ctx.beginPath();ctx.arc(0,0,L*1.15*(VDS||1),0,TAU);ctx.fill();
  for(const p of deb(k)){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.scale(p.s,p.s);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(-5,-2,11,6);
    if(p.t===0){ctx.fillStyle='#1b1b1b';ctx.beginPath();ctx.arc(0,0,5,0,TAU);ctx.fill();ctx.fillStyle='#3a3a3a';ctx.beginPath();ctx.arc(0,0,2.3,0,TAU);ctx.fill()}
    else if(p.t===1){ctx.fillStyle=shade(V.col,.45);ctx.beginPath();ctx.moveTo(-6,-3);ctx.lineTo(6,-4);ctx.lineTo(5,3);ctx.lineTo(-5,4);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(140,70,30,.6)';ctx.fillRect(-2,-1,4,3)}
    else if(p.t===2){ctx.fillStyle='rgba(200,230,240,.75)';for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(i*3-3,-1);ctx.lineTo(i*3-1,-2.5);ctx.lineTo(i*3,.5);ctx.closePath();ctx.fill()}}
    else{ctx.fillStyle='#5a5550';ctx.fillRect(-4,-1,8,2)}ctx.restore()}
  ctx.restore();
  /* carcasse */
  ctx.save();ctx.translate(k.x,k.y);ctx.rotate(k.a);ctx.scale(VDS||1,VDS||1);
  ctx.fillStyle='#0d0c0b';const tw=moto?[[-L/2+2,0],[L/2-6,0]]:[[-L*.32,-W/2],[-L*.32,W/2-5],[L*.3,-W/2],[L*.3,W/2-5]];for(const[x,y]of tw){ctx.beginPath();ctx.ellipse(x+3,y+(moto?0:2.5),moto?5:7,moto?3:4.5,0,0,TAU);ctx.fill()}
  const g=ctx.createLinearGradient(-L/2,-W/2,L/2,W/2);g.addColorStop(0,'#3a332d');g.addColorStop(.35,'#1f1b18');g.addColorStop(.6,'#4b3b2c');g.addColorStop(1,'#191614');ctx.fillStyle=g;rrect(ctx,-L/2,-W/2+(moto?3:0),L,moto?W-6:W,moto?4:6);ctx.fill();
  ctx.fillStyle='rgba(150,72,28,.55)';for(let i=0;i<6;i++){const x=(hh(i,k.x|0)-.5)*L*.85,y=(hh(k.y|0,i)-.5)*W*.7;ctx.beginPath();ctx.ellipse(x,y,2+hh(i,3)*5,1.5+hh(3,i)*3,hh(i,9)*3,0,TAU);ctx.fill()}
  if(!moto){ctx.fillStyle='#0a0908';ctx.fillRect(-L*.22,-W*.36,L*.46,W*.72);ctx.strokeStyle='#4a4540';ctx.lineWidth=1.3;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(-L*.22,i*W*.15);ctx.lineTo(L*.24,i*W*.15);ctx.stroke()}
    ctx.strokeStyle='#5c5650';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(L*.24,-W*.4);ctx.lineTo(L*.36,-W*.32);ctx.lineTo(L*.36,W*.32);ctx.lineTo(L*.24,W*.4);ctx.stroke();
    ctx.fillStyle='rgba(210,235,245,.6)';for(let i=0;i<4;i++){ctx.beginPath();const y=(i-1.5)*W*.18;ctx.moveTo(L*.36,y);ctx.lineTo(L*.32,y+2);ctx.lineTo(L*.38,y+3);ctx.closePath();ctx.fill()}}
  ctx.fillStyle='rgba(255,255,255,.07)';ctx.fillRect(-L/2+3,-W/2+(moto?4:2),L-6,2);
  /* braises qui rougeoient */
  if(age<45){const e=(1-age/45),fl=.5+.5*Math.sin(TIME*6+k.x);ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=(hh(i,k.y|0)-.5)*L*.7,y=(hh(k.x|0,i)-.5)*W*.5;ctx.fillStyle='rgba(255,'+(90+60*fl|0)+',30,'+(.5*e*fl)+')';ctx.beginPath();ctx.arc(x,y,1.6+fl,0,TAU);ctx.fill()}ctx.globalCompositeOperation='source-over'}
  ctx.restore();ctx.restore()};
/* feu puis colonne de fumée (au-dessus, en perspective) */
function plumes(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night';for(const k of wrecks){const age=matchT-k.t;if(age>LIFE||!vis(k.x,k.y,200))continue;
    const fire=age<20?1-age/20:0,dens=Math.max(.15,1-age/LIFE),N=MOBF?7:10;
    for(let i=0;i<N;i++){const u=((TIME*.22)+i/N+(k.x%1))%1,z=u*170,sc=1+PK*z,dx=u*u*90+Math.sin(u*4+i)*8,dy=u*u*36,x=cam.x+(k.x+dx-cam.x)*sc,y=cam.y+(k.y+dy-cam.y)*sc+PTY*z,r=8+u*42,a=(u<.12?u/.12:1)*(1-u)*.5*dens;
      const c=night?'40,40,44':'34,31,29';const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+c+','+a.toFixed(3)+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
    if(fire>0){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const f=.6+.4*Math.sin(TIME*15+i*1.9),x=k.x+Math.sin(TIME*5+i*2.3)*10*fire,y=k.y+Math.cos(TIME*4+i)*7*fire,r=(10+i*2.5)*f*fire;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,235,150,.85)');g.addColorStop(.4,'rgba(255,130,30,.6)');g.addColorStop(1,'rgba(200,40,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
      const gl=ctx.createRadialGradient(k.x,k.y,0,k.x,k.y,140);gl.addColorStop(0,'rgba(255,150,60,'+(.25*fire*(night?1.6:1))+')');gl.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(k.x,k.y,140,0,TAU);ctx.fill();ctx.restore();
      if(Math.random()<LDT*8*fire)puff(k.x+rand(-12,12),k.y+rand(-8,8),1,'rgba(255,200,100,.9)',70,.6,1.5,-60)}}}
/* réservoir : 2e explosion avec avertissement */
function tanks(){if(game.mode!=='play')return;for(const k of wrecks){if(k._tk||k.type==='moto')continue;const age=matchT-k.t;if(age<.5)continue;if(k._tw===undefined){k._tw=Math.random()<.55?3+Math.random()*4:-1}
    if(k._tw<0){k._tk=1;continue}if(!k._warn&&age>k._tw-2.2){k._warn=1;if(player&&player.alive&&Math.hypot(player.x-k.x,player.y-k.y)<420)sysFeed('⚠️ '+SL('Le réservoir prend feu… éloigne-toi !','The fuel tank is catching fire… get away!','الخزان شعل… ابعد!'),2.2,'alert')}
    if(age>k._tw){k._tk=1;try{explode(k.x,k.y,95,32,null,SL('Réservoir','Fuel tank','خزان'))}catch(e){}k.t=matchT}}}
{const _vb=vehBoom;vehBoom=function(v){const by=v.lastHit;const r=_vb.apply(this,arguments);try{if(by===player&&game.mode==='play'){if(!(MDcur&&MDcur.nostat))addXp(40);sysFeed('💥 '+SL('Véhicule détruit · +40 XP','Vehicle destroyed · +40 XP','عربة مدمّرة · +40 XP'),2.5,'tip')}}catch(e){}return r}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{tanks()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{plumes()}catch(e){}return _b.apply(this,arguments)}}
}
