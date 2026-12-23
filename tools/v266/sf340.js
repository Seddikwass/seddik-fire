/* ===== v3.40 — Ville plus vivante : toits des immeubles (climatiseurs aux ventilateurs qui tournent, chauffe-eau solaires, antennes, cages d'escalier) + volées de pigeons sur les places ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const hb=b=>((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;
function roofT(b){const _h=b.fh||FH,_sc=1+PK*_h;ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc)}
function ac(x,y,r){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(-9,-6,22,16);const g=ctx.createLinearGradient(-11,-8,11,8);g.addColorStop(0,'#eef0ee');g.addColorStop(1,'#b9bdbc');ctx.fillStyle=g;ctx.fillRect(-11,-8,22,16);
  ctx.strokeStyle='rgba(80,85,85,.6)';ctx.lineWidth=.7;ctx.strokeRect(-11,-8,22,16);ctx.fillStyle='#4a4f50';ctx.beginPath();ctx.arc(-3,0,6,0,TAU);ctx.fill();ctx.save();ctx.translate(-3,0);ctx.rotate(TIME*14+x);ctx.fillStyle='#9aa0a0';for(let i=0;i<3;i++){ctx.rotate(TAU/3);ctx.beginPath();ctx.ellipse(2.6,0,2.8,1.2,0,0,TAU);ctx.fill()}ctx.restore();
  ctx.strokeStyle='rgba(40,45,45,.5)';ctx.beginPath();for(let i=-5;i<=5;i+=2.5){ctx.moveTo(-9,i);ctx.lineTo(3,i)}ctx.stroke();ctx.fillStyle='rgba(60,65,65,.7)';for(let i=0;i<4;i++)ctx.fillRect(5,-6+i*3.6,4,1.4);ctx.restore()}
function solar(x,y,r){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(-12,-10,30,26);const g=ctx.createLinearGradient(-14,-12,14,8);g.addColorStop(0,'#3f6f9e');g.addColorStop(.5,'#1d3b5c');g.addColorStop(1,'#2e5a84');ctx.fillStyle=g;ctx.fillRect(-14,-12,28,18);
  ctx.strokeStyle='rgba(200,220,240,.35)';ctx.lineWidth=.6;ctx.beginPath();for(let i=-10;i<14;i+=4){ctx.moveTo(i,-12);ctx.lineTo(i,6)}ctx.stroke();ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.moveTo(-14,-12);ctx.lineTo(-4,-12);ctx.lineTo(-12,6);ctx.lineTo(-14,6);ctx.closePath();ctx.fill();
  const t=ctx.createLinearGradient(0,7,0,13);t.addColorStop(0,'#f6f6f2');t.addColorStop(1,'#c9c9c2');ctx.fillStyle=t;ctx.beginPath();ctx.roundRect?ctx.roundRect(-15,7,30,7,3.5):ctx.rect(-15,7,30,7);ctx.fill();ctx.strokeStyle='rgba(90,90,85,.5)';ctx.stroke();ctx.restore()}
function aerial(x,y,r){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(4,4);ctx.lineTo(30,14);ctx.stroke();ctx.strokeStyle='#6c7072';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(22,0);for(let i=4;i<=20;i+=4){ctx.moveTo(i,-6+i*.15);ctx.lineTo(i,6-i*.15)}ctx.stroke();ctx.fillStyle='#4b4f51';ctx.beginPath();ctx.arc(0,0,1.8,0,TAU);ctx.fill();ctx.restore()}
function stair(b,h){const w=Math.min(34,b.w*.3),d=Math.min(30,b.h*.3),x=(h>>>4)%2?b.x+8:b.x+b.w-8-w,y=(h>>>5)%2?b.y+8:b.y+b.h-8-d;ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x+4,y+4,w,d);ctx.fillStyle='#d9d2c4';ctx.fillRect(x,y,w,d);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x,y,w,3);ctx.strokeStyle='rgba(90,80,70,.45)';ctx.lineWidth=1;ctx.strokeRect(x,y,w,d);ctx.fillStyle='#6b4b2e';ctx.fillRect(x+w*.35,y+d-3,w*.3,3);return[x,y,w,d]}
function roofs(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;for(const b of blds){if(b.pr)continue;if(!/^(res|tower|shop|market)$/.test(b.st||'')||b.tun)continue;if(b.al!=null&&b.al<.6)continue;if(b.w<60||b.h<50)continue;if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;
    const h=hb(b);ctx.save();roofT(b);ctx.beginPath();ctx.rect(b.x+3,b.y+3,b.w-6,b.h-6);ctx.clip();if(b.al!=null&&b.al<1)ctx.globalAlpha=b.al;
    const S=stair(b,h);const n=1+((h>>>7)%3);for(let i=0;i<n;i++){const u=.15+((h>>>(9+i*3))%70)/100,v=.18+((h>>>(11+i*2))%64)/100,x=b.x+b.w*u,y=b.y+b.h*v;if(x>S[0]-14&&x<S[0]+S[2]+14&&y>S[1]-12&&y<S[1]+S[3]+12)continue;ac(x,y,((h>>>i)%2)*Math.PI/2)}
    if(b.st==='res'||h%3===0){const x=b.x+b.w*(.3+((h>>>14)%40)/100),y=b.y+b.h*(.55+((h>>>16)%25)/100);if(!(x>S[0]-18&&x<S[0]+S[2]+18&&y>S[1]-14&&y<S[1]+S[3]+14))solar(x,y,-.15+((h>>>18)%30)/100)}
    if(h%2===0)aerial(b.x+b.w*(.6+((h>>>20)%25)/100),b.y+b.h*(.2+((h>>>22)%20)/100),((h>>>24)%60)/20);ctx.restore()}}
/* ---------- PIGEONS SUR LES PLACES ---------- */
const FL=[];let chk=0;
function spot(){for(let t=0;t<14;t++){const a=Math.random()*TAU,r=220+Math.random()*380,x=cam.x+Math.cos(a)*r*1.5,y=cam.y+Math.sin(a)*r;if(vis(x,y,-30))continue;if(isWater(x,y)||bldAt(x,y)||bldAt(x+25,y)||bldAt(x-25,y))continue;
    let nb=0;for(const b of blds){if(Math.abs(b.x+b.w/2-x)<b.w/2+140&&Math.abs(b.y+b.h/2-y)<b.h/2+140){nb++;if(nb>1)break}}if(nb<2)continue;return[x,y]}return null}
function spawn(){if(game.mode!=='play'||TIME<chk)return;chk=TIME+12;const city=MAP.gen==='city'||MAP.id==='ville';if(MAP.st==='sahara'||MAP.gen==='desert')return;const want=1;if(FL.filter(f=>!f.gone).length>=want)return;const p=spot();if(!p)return;
  const n=4+(Math.random()*4|0),B=[];for(let i=0;i<n;i++)B.push({x:p[0]+rand(-35,35),y:p[1]+rand(-28,28),a:Math.random()*TAU,ph:Math.random()*6,t:TIME+Math.random()*2,z:0,vx:0,vy:0,c:Math.random()<.15?'#e8e4dc':Math.random()<.3?'#6d655c':'#8a8f98'});FL.push({x:p[0],y:p[1],b:B,fly:0,ft:0,gone:0})}
function upd(dt){if(game.mode!=='play')return;let shot=null;for(const e of ents)if(e.alive&&e.firedT>1.12){shot=e;break}
  for(let i=FL.length-1;i>=0;i--){const f=FL[i];if(!vis(f.x,f.y,1000)){FL.splice(i,1);continue}
    if(!f.fly){let thr=null;for(const e of ents){if(!e.alive||e.inPlane||e.air>0)continue;if(Math.hypot(e.x-f.x,e.y-f.y)<(e.veh?170:95)){thr=e;break}}if(!thr&&shot&&Math.hypot(shot.x-f.x,shot.y-f.y)<550)thr=shot;
      if(thr){f.fly=1;f.ft=TIME;const a=Math.atan2(f.y-thr.y,f.x-thr.x);for(const p of f.b){const aa=a+(Math.random()-.5)*1.4,s=130+Math.random()*80;p.vx=Math.cos(aa)*s;p.vy=Math.sin(aa)*s;p.a=aa;p.lag=Math.random()*.25}
        try{if(AC&&stats.sound&&vOK(.4)&&player&&Math.hypot(player.x-f.x,player.y-f.y)<600){const o=sOut(.2,0),t=AC.currentTime;for(let k=0;k<10;k++)tone(o,t+k*.03,.03,'square',180+Math.random()*120,120,.05)}}catch(e){}}
      else for(const p of f.b){if(TIME>p.t){p.t=TIME+.4+Math.random()*1.6;if(Math.random()<.5){p.a+=(Math.random()-.5)*1.6;p.w=.35}}if(p.w>0){p.w-=dt;const nx=p.x+Math.cos(p.a)*22*dt,ny=p.y+Math.sin(p.a)*22*dt;if(!bldAt(nx,ny)&&Math.hypot(nx-f.x,ny-f.y)<60){p.x=nx;p.y=ny}}}}
    else{const age=TIME-f.ft;for(const p of f.b){if(age<p.lag)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z=Math.min(160,p.z+dt*(110-p.z*.3));p.vx+=Math.sin(TIME*2+p.ph)*20*dt}if(age>5)f.gone=1;if(age>8&&!f.b.some(p=>vis(p.x,p.y,40)))FL.splice(i,1)}}}
function pig(p,fly){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.scale(1.25,1.25);if(fly){const w=Math.sin(TIME*28+p.ph);ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(-1,-7*w);ctx.lineTo(-3,-6*w);ctx.lineTo(-2,0);ctx.lineTo(-3,6*w);ctx.lineTo(-1,7*w);ctx.closePath();ctx.fill()}
  else{const pk=Math.max(0,Math.sin(TIME*5+p.ph))**6;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(1,1.2,4,2.3,0,0,TAU);ctx.fill();ctx.fillStyle='#4f535a';ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(-6,-1.6);ctx.lineTo(-6,1.6);ctx.closePath();ctx.fill()}
  ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,3.8,2.2,0,0,TAU);ctx.fill();ctx.fillStyle='#5d6b6a';ctx.beginPath();ctx.ellipse(2.4,0,1.4,1.5,0,0,TAU);ctx.fill();
  const hx=fly?4.2:4+Math.max(0,Math.sin(TIME*5+p.ph))**6*1.4;ctx.fillStyle='#7a8090';ctx.beginPath();ctx.arc(hx,0,1.4,0,TAU);ctx.fill();ctx.fillStyle='#e0b070';ctx.fillRect(hx+1.1,-.3,1,.6);ctx.restore()}
function pigeons(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;for(const f of FL){for(const p of f.b){if(f.fly&&p.z>2){const z=p.z;if(vis(p.x+z*.3,p.y+z*.38,20)){ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(p.x+z*.3,p.y+z*.38,3.5,2,0,0,TAU);ctx.fill()}
        const sc=1+PK*z,x=cam.x+(p.x-cam.x)*sc,y=cam.y+(p.y-cam.y)*sc+PTY*z;if(!vis(x,y,20))continue;pig({x,y,a:p.a,c:p.c,ph:p.ph},1)}else if(vis(p.x,p.y,10))pig(p,0)}}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{spawn();upd(dt)}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{roofs();pigeons()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){FL.length=0;return _s.apply(this,arguments)}}
}
