/* ===== v3.04 — Plages vivantes, carrosseries brillantes et prime de survie ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* ---------- 1. PLAGES : serviettes, sandales, châteaux de sable, coquillages, traces de pas et crabes ---------- */
const BE={key:'',pts:[],dec:[],crabs:[],lt:0};
function hsh(x,y,s){let n=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1442695041))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295}
function scan(){const key=(MAP&&MAP.id)+':'+WS+':'+(MAP&&MAP.seed);if(BE.key===key)return;BE.key=key;BE.pts=[];BE.dec=[];BE.crabs=[];
  if(MAP&&(MAP.st==='ville'))return;const st=46,D=[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];
  for(let x=st;x<WS-st;x+=st)for(let y=st;y<WS-st;y+=st){const px=x+(hsh(x,y,1)-.5)*st*.6,py=y+(hsh(x,y,2)-.5)*st*.6;if(isWater(px,py)||bldAt(px,py))continue;try{if(nearRoad(px,py,22))continue}catch(e){}
    let wd=null;for(const [dx,dy] of D){if(isWater(px+dx*64,py+dy*64)){wd=[dx,dy];break}}if(!wd)continue;if(isWater(px+wd[0]*14,py+wd[1]*14))continue;BE.pts.push({x:px,y:py,wx:wd[0],wy:wd[1]})}
  const far=(x,y,d)=>BE.dec.every(q=>(q.x-x)**2+(q.y-y)**2>d*d);
  for(const p of BE.pts){const r=hsh(p.x,p.y,7);if(r<.05&&far(p.x,p.y,46)){const a=Math.atan2(p.wy,p.wx)+(hsh(p.x,p.y,8)-.5)*.6,ox=p.x-p.wx*22,oy=p.y-p.wy*22;if(isWater(ox,oy)||bldAt(ox,oy))continue;
      const t={k:'towel',x:ox,y:oy,a,c:Math.floor(hsh(p.x,p.y,9)*6)};BE.dec.push(t);if(hsh(p.x,p.y,10)<.6)BE.dec.push({k:'sandal',x:ox-Math.sin(a)*14,y:oy+Math.cos(a)*14,a:a+.4});
      if(hsh(p.x,p.y,11)<.45){const st2=[];let sx=ox+Math.cos(a)*14,sy=oy+Math.sin(a)*14;for(let i=0;i<9;i++){if(isWater(sx,sy))break;st2.push({x:sx,y:sy,s:i%2?1:-1});sx+=Math.cos(a)*9;sy+=Math.sin(a)*9}BE.dec.push({k:'steps',x:ox,y:oy,a,st:st2})}}
    else if(r<.065&&far(p.x,p.y,40))BE.dec.push({k:'castle',x:p.x-p.wx*16,y:p.y-p.wy*16,a:hsh(p.x,p.y,12)*TAU});
    else if(r<.22)BE.dec.push({k:'shell',x:p.x+p.wx*6,y:p.y+p.wy*6,a:hsh(p.x,p.y,13)*TAU,c:Math.floor(hsh(p.x,p.y,14)*3)})}}
const TC=[['#e74c3c','#fff'],['#2e86c1','#f4d03f'],['#27ae60','#fff'],['#8e44ad','#f5b7b1'],['#f39c12','#fff'],['#17a589','#fdebd0']];
function drawDec(q){ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a);
  if(q.k==='towel'){const [a,b]=TC[q.c];ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(-15,-8,32,18);ctx.fillStyle=a;ctx.fillRect(-16,-9,32,18);ctx.fillStyle=b;for(let i=-12;i<16;i+=8)ctx.fillRect(i,-9,3,18);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(-16,-9,32,4)}
  else if(q.k==='sandal'){for(const s of[-3,3]){ctx.fillStyle='#5a3a22';ctx.beginPath();ctx.ellipse(0,s,5,2.2,0,0,TAU);ctx.fill();ctx.strokeStyle='#e8c25e';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-1,s-2);ctx.lineTo(1,s+2);ctx.stroke()}}
  else if(q.k==='castle'){ctx.fillStyle='rgba(120,90,40,.25)';ctx.beginPath();ctx.arc(1.5,2,10,0,TAU);ctx.fill();ctx.fillStyle='#e3c98f';ctx.fillRect(-8,-8,16,16);ctx.fillStyle='#d4b676';for(const [x,y] of[[-8,-8],[4,-8],[-8,4],[4,4]])ctx.fillRect(x,y,4,4);ctx.fillStyle='#f0dcaa';ctx.fillRect(-3,-3,6,6);ctx.fillStyle='#e74c3c';ctx.fillRect(-.5,-9,1,6);ctx.beginPath();ctx.moveTo(.5,-9);ctx.lineTo(4,-7.5);ctx.lineTo(.5,-6);ctx.fill();ctx.fillStyle='#2e86c1';ctx.fillRect(11,-3,5,6)}
  else if(q.k==='shell'){ctx.fillStyle=['#fbeee0','#f5cba7','#fdebd0'][q.c];ctx.beginPath();ctx.moveTo(0,-2.6);ctx.lineTo(2.4,1.8);ctx.lineTo(-2.4,1.8);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(150,110,80,.5)';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(0,-2.6);ctx.lineTo(0,1.8);ctx.moveTo(0,-2.6);ctx.lineTo(-1.2,1.8);ctx.moveTo(0,-2.6);ctx.lineTo(1.2,1.8);ctx.stroke()}
  ctx.restore();
  if(q.k==='steps'){ctx.save();ctx.fillStyle='rgba(120,90,50,.22)';for(const s of q.st){ctx.save();ctx.translate(s.x-Math.sin(q.a)*s.s*3,s.y+Math.cos(q.a)*s.s*3);ctx.rotate(q.a);ctx.beginPath();ctx.ellipse(0,0,2.6,1.3,0,0,TAU);ctx.fill();ctx.restore()}ctx.restore()}}
/* crabes : ils trottinent de côté sur le sable et filent vers l'eau quand quelqu'un approche */
function crabs(dt){const p=player;if(!p||LOWD||!BE.pts.length)return;
  if(BE.crabs.length<12&&Math.random()<.08){const cand=BE.pts[Math.floor(Math.random()*BE.pts.length)];if(vis(cand.x,cand.y,300)&&!vis(cand.x,cand.y,-40))BE.crabs.push({x:cand.x,y:cand.y,a:Math.random()*TAU,wx:cand.wx,wy:cand.wy,t:0,run:0,life:30+Math.random()*30})}
  for(let i=BE.crabs.length-1;i>=0;i--){const c=BE.crabs[i];c.t+=dt;c.life-=dt;let near=null;for(const e of ents){if(!e.alive||e.inPlane||e.air>0)continue;if((e.x-c.x)**2+(e.y-c.y)**2<95*95){near=e;break}}
    if(near||fxBooms.some(b=>matchT-b.t<1&&(b.x-c.x)**2+(b.y-c.y)**2<300*300))c.run=1.5;
    let sp=c.run>0?120:(Math.sin(c.t*1.3+c.x)>.3?22:0);c.run-=dt;const dx=c.run>0?c.wx:Math.cos(c.a),dy=c.run>0?c.wy:Math.sin(c.a);const nx=c.x+dx*sp*dt,ny=c.y+dy*sp*dt;
    if(isWater(nx,ny)){if(c.run>0||c.life<0){BE.crabs.splice(i,1);continue}c.a+=Math.PI}else if(bldAt(nx,ny))c.a+=Math.PI*.7;else{c.x=nx;c.y=ny}if(Math.random()<dt*.4)c.a+=(Math.random()-.5)*2;
    if(c.life<-20||!vis(c.x,c.y,700)){BE.crabs.splice(i,1);continue}
    if(!vis(c.x,c.y,20))continue;const mv=sp>0,leg=mv?Math.sin(c.t*30)*1.2:0;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(Math.atan2(dy,dx)+Math.PI/2);
    ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(1,1.5,4.5,3.2,0,0,TAU);ctx.fill();ctx.strokeStyle='#a93226';ctx.lineWidth=.9;ctx.beginPath();for(const s of[-1,1])for(let k=0;k<3;k++){ctx.moveTo(s*3,-1.5+k*1.6);ctx.lineTo(s*6.2,-2.5+k*2.2+(k%2?leg:-leg))}ctx.stroke();
    ctx.fillStyle='#d35400';ctx.beginPath();ctx.ellipse(0,0,4.2,3,0,0,TAU);ctx.fill();ctx.fillStyle='#e67e22';for(const s of[-1,1]){ctx.beginPath();ctx.arc(s*3.4,-3.8,1.7,0,TAU);ctx.fill()}ctx.fillStyle='#111';ctx.fillRect(-1.6,-3.2,.9,.9);ctx.fillRect(.7,-3.2,.9,.9);ctx.restore()}}
function beach(){if(game.mode!=='play'&&game.mode!=='paused')return;try{scan()}catch(e){return}const dt=clamp(TIME-(BE.lt||TIME),0,.1);BE.lt=TIME;
  for(const q of BE.dec)if(vis(q.x,q.y,40))drawDec(q);if(game.mode==='play')crabs(dt)}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{beach()}catch(e){}return r}}
/* ---------- 2. CARROSSERIES BRILLANTES : reflet du soleil qui glisse sur les véhicules ---------- */
{const _v=drawVehicle;drawVehicle=function(v){const r=_v.apply(this,arguments);try{if(!v||!v.alive||LOWD)return r;const L=v.L,W=v.W,moto=v.type==='moto';ctx.save();ctx.translate(v.x,v.y);ctx.scale(VDS,VDS);ctx.rotate(v.a);
    rrect(ctx,-L/2+1,-W/2+1,L-2,W-2,moto?4:6);ctx.clip();const night=stats.tod==='night',k=night?.35:1,ph=((TIME*.08+v.x*.001)%1)*2.4-1.2;
    const g=ctx.createLinearGradient(-L/2+ph*L,-W/2,-L/2+ph*L+L*.5,W/2);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+(.22*k).toFixed(3)+')');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(-L/2,-W/2,L,W);
    const t=ctx.createLinearGradient(0,-W/2,0,W/2);t.addColorStop(0,'rgba(255,255,255,'+(.16*k).toFixed(3)+')');t.addColorStop(.35,'rgba(255,255,255,0)');t.addColorStop(1,'rgba(0,0,0,.12)');ctx.fillStyle=t;ctx.fillRect(-L/2,-W/2,L,W);ctx.restore()}catch(e){}return r}}
/* ---------- 3. PRIME DE SURVIE : chaque minute en vie rapporte de l'XP, de plus en plus ---------- */
const SV={n:0,xp:0,next:0,el:null};
function chip(txt){try{if(!SV.el){SV.el=document.createElement('div');SV.el.id='sfSurv';document.body.appendChild(SV.el)}SV.el.textContent=txt;SV.el.className='';void SV.el.offsetWidth;SV.el.className='on'}catch(e){}}
setInterval(()=>{try{const p=player;if(game.mode!=='play'||!p||!p.alive||p.inPlane||p.air>0||(MDcur&&MDcur.nostat))return;if(!SV.next){SV.next=matchT+60;return}
  if(matchT>=SV.next){SV.n++;const g=Math.min(50,15+SV.n*5);SV.xp+=g;SV.next=matchT+60;chip('⏱ '+SL('Prime de survie','Survival bonus','مكافأة البقاء')+' · '+SV.n+' min · +'+g+' XP');
    try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.3,0),t=AC.currentTime;tone(o,t,.1,'triangle',880,880,.4);tone(o,t+.09,.16,'triangle',1320,1320,.35)}}catch(e){}}}catch(e){}},500);
{const _f=finish;finish=function(){const r=_f.apply(this,arguments);try{if(SV.xp>0&&!(MDcur&&MDcur.nostat)){addXp(SV.xp);saveStats&&saveStats();const el=$('#sfEndPlus');if(el)el.insertAdjacentHTML('afterbegin','<p class="emot sfSurvEnd">⏱ '+SL('Primes de survie','Survival bonuses','مكافآت البقاء')+' : <b>'+SV.n+' min</b> · <b>+'+SV.xp+' XP</b></p>')}}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){SV.n=0;SV.xp=0;SV.next=0;BE.crabs=[];BE.key='';return _s.apply(this,arguments)}}
}
