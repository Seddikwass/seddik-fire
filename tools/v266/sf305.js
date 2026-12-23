/* ===== v3.05 — Caravanes et buissons roulants au Sahara, néons de la ville la nuit, flamme de série au lobby ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const desert=()=>{if(MAP&&MAP.bare)return false;try{return mapTheme()==='desert'}catch(e){return MAP&&MAP.st==='sahara'}};
const free=(x,y)=>x>80&&y>80&&x<WS-80&&y<WS-80&&!isWater(x,y)&&!bldAt(x,y);
/* ---------- 1. CARAVANES DE DROMADAIRES ---------- */
const CV={list:[],wind:0,tw:[],lt:0};
function spawnCaravans(){CV.list=[];CV.tw=[];CV.wind=Math.random()*TAU;if(!desert())return;
  for(let k=0;k<3;k++){for(let t=0;t<60;t++){const x=200+Math.random()*(WS-400),y=200+Math.random()*(WS-400);if(!free(x,y))continue;const a=Math.random()*TAU,n=3+Math.floor(Math.random()*3),cm=[];
      for(let i=0;i<n;i++)cm.push({x:x-Math.cos(a)*i*54,y:y-Math.sin(a)*i*54,a,ph:Math.random()*6,col:['#c9a26b','#b88e58','#d6b27c','#a87d4a'][i%4]});CV.list.push({a,sp:16,cm,run:0,turn:0});break}}}
function camel(c,t,lead){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.scale(1.6,1.6);const step=Math.sin(t*5+c.ph);
  ctx.fillStyle='rgba(60,40,15,.22)';ctx.beginPath();ctx.ellipse(3,4,17,7.5,0,0,TAU);ctx.fill();
  ctx.strokeStyle='#7a5530';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.beginPath();for(const [lx,ly,s] of[[8,5,1],[8,-5,-1],[-9,5,-1],[-9,-5,1]]){ctx.moveTo(lx,ly);ctx.lineTo(lx+step*3*s,ly*1.5)}ctx.stroke();
  ctx.fillStyle=c.col;ctx.beginPath();ctx.ellipse(0,0,15,6.8,0,0,TAU);ctx.fill();
  const g=ctx.createRadialGradient(-2,-2,1,-1,0,8);g.addColorStop(0,'rgba(255,240,210,.55)');g.addColorStop(1,'rgba(255,240,210,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(-1,0,8,5.6,0,0,TAU);ctx.fill();
  ctx.strokeStyle=c.col;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(12,0);ctx.quadraticCurveTo(20,step*1.5,24,step*1.2);ctx.stroke();ctx.fillStyle=shade(c.col,.9);ctx.beginPath();ctx.ellipse(26,step*1.2,4.2,2.6,0,0,TAU);ctx.fill();ctx.fillStyle='#3a2a1a';ctx.fillRect(25,step*1.2-2.4,1,1);ctx.fillRect(25,step*1.2+1.4,1,1);
  ctx.strokeStyle='#5a3d22';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-15,0);ctx.quadraticCurveTo(-19,step*2,-20,step*3);ctx.stroke();
  if(lead){ctx.fillStyle='#b03a2e';ctx.fillRect(-6,-7,12,14);ctx.fillStyle='#f1c40f';ctx.fillRect(-6,-7,12,2);ctx.fillRect(-6,5,12,2);ctx.fillStyle='#1f6e8c';ctx.fillRect(-2,-7,4,14)}
  else{ctx.fillStyle='#8a5a2b';ctx.fillRect(-7,-8,6,16);ctx.fillStyle='#d9c08a';ctx.beginPath();ctx.ellipse(3,-7.5,4,2.2,0,0,TAU);ctx.ellipse(3,7.5,4,2.2,0,0,TAU);ctx.fill()}
  ctx.restore()}
function caravans(dt){for(const k of CV.list){const L=k.cm[0];
    if(fxBooms.some(b=>matchT-b.t<1&&(b.x-L.x)**2+(b.y-L.y)**2<500*500)||ents.some(e=>e.alive&&e.firedT>1.2&&(e.x-L.x)**2+(e.y-L.y)**2<300*300))k.run=4;
    k.run-=dt;const sp=k.run>0?70:k.sp;const nx=L.x+Math.cos(k.a)*sp*dt,ny=L.y+Math.sin(k.a)*sp*dt;
    if(!free(nx+Math.cos(k.a)*40,ny+Math.sin(k.a)*40)){k.a+=Math.PI*(.5+Math.random()*.5)}else{L.x=nx;L.y=ny}k.turn-=dt;if(k.turn<0){k.turn=6+Math.random()*8;k.a+=(Math.random()-.5)*.8}L.a+=Math.atan2(Math.sin(k.a-L.a),Math.cos(k.a-L.a))*Math.min(1,dt*2);
    for(let i=1;i<k.cm.length;i++){const p=k.cm[i-1],c=k.cm[i],d=Math.hypot(p.x-c.x,p.y-c.y),ta=Math.atan2(p.y-c.y,p.x-c.x);if(d>54){c.x+=Math.cos(ta)*(d-54);c.y+=Math.sin(ta)*(d-54)}c.a=ta}
    const t=TIME*(k.run>0?2.2:1);if(!vis(L.x,L.y,240))continue;ctx.save();ctx.strokeStyle='rgba(90,60,30,.7)';ctx.lineWidth=.9;ctx.beginPath();for(let i=1;i<k.cm.length;i++){const p=k.cm[i-1],c=k.cm[i];ctx.moveTo(p.x-Math.cos(p.a)*24,p.y-Math.sin(p.a)*24);ctx.lineTo(c.x+Math.cos(c.a)*40,c.y+Math.sin(c.a)*40)}ctx.stroke();ctx.restore();
    for(let i=k.cm.length-1;i>=0;i--)if(vis(k.cm[i].x,k.cm[i].y,60))camel(k.cm[i],t,i===0)}}
/* ---------- 2. BUISSONS QUI ROULENT AVEC LE VENT ---------- */
function tumble(dt){if(LOWD)return;if(CV.tw.length<5&&Math.random()<.03){const a=CV.wind+Math.PI,x=player.x+Math.cos(a)*700+(Math.random()-.5)*500,y=player.y+Math.sin(a)*500+(Math.random()-.5)*400;if(free(x,y))CV.tw.push({x,y,r:6+Math.random()*5,rot:0,b:0,v:45+Math.random()*35})}
  for(let i=CV.tw.length-1;i>=0;i--){const w=CV.tw[i];const wv=w.v*(1+.4*Math.sin(TIME*1.7+i));w.x+=Math.cos(CV.wind)*wv*dt;w.y+=Math.sin(CV.wind)*wv*dt;w.rot+=wv*dt/w.r;w.b=Math.abs(Math.sin(TIME*4+i))*4;
    if(isWater(w.x,w.y)||bldAt(w.x,w.y)||!vis(w.x,w.y,900)){CV.tw.splice(i,1);continue}if(!vis(w.x,w.y,30))continue;
    ctx.save();ctx.fillStyle='rgba(70,50,20,.2)';ctx.beginPath();ctx.ellipse(w.x+3,w.y+4,w.r*.9,w.r*.5,0,0,TAU);ctx.fill();ctx.translate(w.x,w.y-w.b);ctx.rotate(w.rot);ctx.strokeStyle='#8d6e3f';ctx.lineWidth=1;ctx.beginPath();
    for(let k=0;k<9;k++){const a=k*.7,r=w.r*(.55+.45*((k*37)%10)/10);ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);ctx.quadraticCurveTo(Math.cos(a+2)*r*.2,Math.sin(a+2)*r*.2,Math.cos(a+3.1)*r,Math.sin(a+3.1)*r)}ctx.stroke();ctx.strokeStyle='#b8955c';ctx.beginPath();ctx.arc(0,0,w.r*.8,0,TAU);ctx.stroke();ctx.restore()}}
function desertLife(){if(game.mode!=='play'&&game.mode!=='paused'||!desert()||!player)return;const dt=clamp(TIME-(CV.lt||TIME),0,.1);CV.lt=TIME;try{caravans(game.mode==='play'?dt:0)}catch(e){}if(game.mode==='play')try{tumble(dt)}catch(e){}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{desertLife()}catch(e){}return r}}
/* ---------- 3. NÉONS DE LA VILLE LA NUIT ---------- */
const NEO=['#ff3ea5','#29e6ff','#3dff7a','#ffb12e','#b46bff'];
function neons(){if(stats.tod!=='night'||(game.mode!=='play'&&game.mode!=='paused'))return;for(const b of blds){if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;let K='';try{K=furnKind(b.st)}catch(e){}const cafe=b.tun==='cafe',hotel=b.tun==='hotel';if(K!=='shop'&&K!=='office'&&!cafe&&!hotel&&b.label!=='MALL'&&b.label!=='POLICE')continue;if(!b.doors||!b.doors.length)continue;
    const h=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;const d=b.doors[0];const top=Math.abs(d.y-b.y)<20,bot=Math.abs(d.y-(b.y+b.h))<20;const horiz=top||bot;
    const kind=b.label==='POLICE'?'pol':b.label==='MALL'?'mall':hotel?'hot':cafe?'cafe':K==='office'?'off':['pharm','cafe','snack','shop'][h%4];const col=kind==='pharm'?'#3dff7a':kind==='pol'?'#3d8bff':NEO[h%NEO.length];
    const fl=(h%7===0&&Math.sin(TIME*23+h)>.85)?.25:1;const ox=horiz?d.x+(d.x>b.x+b.w/2?-46:22):d.x,oy=horiz?d.y:d.y+(d.y>b.y+b.h/2?-40:20);
    ctx.save();ctx.globalCompositeOperation='lighter';const L=horiz?b.w*.8:b.h*.8;const g=ctx.createRadialGradient(ox,oy,0,ox,oy,46);g.addColorStop(0,hexA(col,.32*fl));g.addColorStop(1,hexA(col,0));ctx.fillStyle=g;ctx.fillRect(ox-46,oy-46,92,92);
    ctx.save();const _h=b.fh||FH,_sc=1+PK*_h;ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc);ctx.strokeStyle=hexA(col,.85*fl);ctx.lineWidth=2;ctx.shadowColor=col;ctx.shadowBlur=10;ctx.beginPath();if(horiz){ctx.moveTo(b.x+b.w*.1,top?b.y+2:b.y+b.h-2);ctx.lineTo(b.x+b.w*.1+L,top?b.y+2:b.y+b.h-2)}else{const xx=Math.abs(d.x-b.x)<20?b.x+2:b.x+b.w-2;ctx.moveTo(xx,b.y+b.h*.1);ctx.lineTo(xx,b.y+b.h*.1+L)}ctx.stroke();ctx.restore();
    ctx.translate(ox,oy);if(CAMROT)ctx.rotate(-CAMROT);if(kind==='pharm'){ctx.fillStyle=hexA(col,.95*fl);ctx.fillRect(-3,-9,6,18);ctx.fillRect(-9,-3,18,6)}else{const t={cafe:'CAFÉ',snack:'SNACK',shop:'OPEN',off:'BUREAUX',hot:'HÔTEL',mall:'MALL',pol:'POLICE'}[kind];ctx.font='900 11px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=hexA(col,.95*fl);ctx.fillText(t,0,0)}
    ctx.restore()}}
function hexA(h,a){const n=parseInt(h.slice(1),16);return'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a.toFixed(3)+')'}
/* dessinés après l'obscurité pour qu'ils brillent vraiment dans la nuit */
{const _n=drawNight;drawNight=function(toS,z){const r=_n.apply(this,arguments);try{ctx.save();if(CAMROT){ctx.setTransform(DPR,0,0,DPR,DPR*VW/2,DPR*VH/2);ctx.rotate(CAMROT);ctx.scale(z,z);ctx.translate(-cam.x,-cam.y)}else ctx.setTransform(DPR*z,0,0,DPR*z,DPR*(VW/2-cam.x*z),DPR*(VH/2-cam.y*z));neons();ctx.restore()}catch(e){try{ctx.restore()}catch(_){}}return r}}
/* ---------- 4. FLAMME DE SÉRIE DE VICTOIRES AU LOBBY ---------- */
function flame(){try{const go=document.querySelector('#lobby .go');if(!go)return;let el=document.getElementById('sfFlame');const n=stats.winRun|0;stats.bestRun=Math.max(stats.bestRun|0,n);
  if(!el){el=document.createElement('div');el.id='sfFlame';go.insertBefore(el,go.firstChild)}
  const lvl=n>=5?4:n>=3?3:n>=2?2:n>=1?1:0;el.className='l'+lvl;
  el.innerHTML=n>0?'<span class="fl">🔥</span><b>'+SL('Série de Top 1 : ','Top 1 streak: ','سلسلة المركز الأول: ')+n+'</b><small>'+(n>=(stats.bestRun|0)?SL('Record personnel !','Personal best!','رقم قياسي!'):SL('Record : ','Best: ','الرقم القياسي: ')+(stats.bestRun|0))+'</small>':'<span class="fl">🔥</span><b>'+SL('Gagne pour allumer ta série','Win to light your streak','افز لتشعل سلسلتك')+'</b>'+((stats.bestRun|0)>0?'<small>'+SL('Record : ','Best: ','الرقم القياسي: ')+(stats.bestRun|0)+'</small>':'')}catch(e){}}
setInterval(()=>{if(game.mode==='lobby')flame()},1000);
{const _s=startMatch;startMatch=function(){const r=_s.apply(this,arguments);try{spawnCaravans()}catch(e){}return r}}
}
