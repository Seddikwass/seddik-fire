/* ===== v2.95 — Contrats éclair en partie (missions chronométrées) + fermes et entrepôts du port aménagés ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* ---------- 1. CONTRATS ÉCLAIR ---------- */
const AL=()=>{let n=0;for(const e of ents)if(e.alive)n++;return n};
const CT={cur:null,n:0,ok:0,xp:0,next:0,el:null};
const DEF=[
 {id:'k',t:()=>SL('Élimine 2 ennemis','Eliminate 2 enemies','قضّي على 2 أعداء'),dur:90,goal:2,rw:150,v:()=>player.kills|0,ic:'🎯'},
 {id:'k1',t:()=>SL('Élimine 1 ennemi','Eliminate 1 enemy','قضّي على عدو'),dur:50,goal:1,rw:90,v:()=>player.kills|0,ic:'🎯'},
 {id:'d',t:()=>SL('Inflige 250 dégâts','Deal 250 damage','دير 250 ضرر'),dur:70,goal:250,rw:120,v:()=>player.dmg|0,ic:'💥'},
 {id:'s',t:()=>SL('Ne prends aucun dégât','Take no damage','ما تاخذش ضرر'),dur:40,goal:40,rw:100,ic:'🛡'}];
function hud(){if(CT.el)return CT.el;const e=document.createElement('div');e.id='sfCtr';e.innerHTML='<div class="ct-h"><span class="ct-i"></span><b class="ct-t"></b><span class="ct-r"></span></div><div class="ct-b"><i></i></div><div class="ct-s"></div>';document.body.appendChild(e);CT.el=e;return e}
function sound(ok){try{if(!AC||!stats.sound||!vOK(.6))return;const t=AC.currentTime,o=sOut(.5,0);if(ok){tone(o,t,.12,'triangle',660,660,.7);tone(o,t+.1,.12,'triangle',880,880,.7);tone(o,t+.2,.22,'triangle',1320,1320,.6)}else tone(o,t,.3,'sawtooth',220,140,.35)}catch(e){}}
function offer(){const p=player;const pool=DEF.filter(d=>!(d.id==='k'&&AL()<6));const d=pool[Math.floor(Math.random()*pool.length)];
  CT.cur={d,t0:matchT,base:d.v?d.v():0,hp:(p.hp|0)+(p.vest|0)};CT.n++;const e=hud();e.className='on';e.querySelector('.ct-i').textContent=d.ic;e.querySelector('.ct-t').textContent=d.t();e.querySelector('.ct-s').textContent=SL('CONTRAT ÉCLAIR','FLASH CONTRACT','عقد سريع')+' · +'+d.rw+' XP';
  sound(true);try{sysFeed(SL('📜 Nouveau contrat : ','📜 New contract: ','📜 عقد جديد: ')+d.t(),3,'alert')}catch(e){}}
function end(ok){const c=CT.cur;if(!c)return;CT.cur=null;const e=hud();if(ok){CT.ok++;CT.xp+=c.d.rw;e.className='on win';e.querySelector('.ct-s').textContent=SL('CONTRAT RÉUSSI','CONTRACT DONE','العقد تمّ')+' · +'+c.d.rw+' XP';try{buzz&&buzz([30,40,30])}catch(_){}}
  else{e.className='on fail';e.querySelector('.ct-s').textContent=SL('CONTRAT ÉCHOUÉ','CONTRACT FAILED','العقد فشل')}sound(ok);CT.next=matchT+(ok?55:65);setTimeout(()=>{if(!CT.cur&&CT.el)CT.el.className=''},2600)}
function tick(){try{const p=player;if(game.mode!=='play'||!p||(MDcur&&MDcur.nostat)){if(CT.el&&game.mode!=='paused')CT.el.className='';return}
  if(!p.alive){if(CT.cur){CT.cur=null}if(CT.el)CT.el.className='';return}if(p.inPlane||p.air>0){CT.next=matchT+22;return}
  if(!CT.cur){if(CT.next&&matchT>=CT.next&&CT.n<5&&AL()>2)offer();return}
  const c=CT.cur,d=c.d,el=hud(),left=d.dur-(matchT-c.t0);let prog;
  if(d.id==='s'){const hp=(p.hp|0)+(p.vest|0);if(hp<c.hp-1){end(false);return}c.hp=Math.max(c.hp,hp);prog=(matchT-c.t0)/d.dur;if(left<=0){end(true);return}}
  else{const v=d.v()-c.base;prog=v/d.goal;if(v>=d.goal){end(true);return}if(left<=0){end(false);return}}
  el.querySelector('.ct-b i').style.width=Math.min(100,prog*100).toFixed(1)+'%';el.querySelector('.ct-r').textContent=Math.max(0,Math.ceil(left))+'s';el.classList.toggle('hurry',left<10)}catch(e){}}
setInterval(tick,200);
{const _s=startMatch;startMatch=function(){CT.cur=null;CT.n=0;CT.ok=0;CT.xp=0;CT.next=0;if(CT.el)CT.el.className='';return _s.apply(this,arguments)}}
{const _f=finish;finish=function(){const r=_f.apply(this,arguments);try{CT.cur=null;if(CT.el)CT.el.className='';if(CT.xp>0&&!(MDcur&&MDcur.nostat)){addXp(CT.xp);saveStats&&saveStats();const el=$('#sfEndPlus');if(el)el.insertAdjacentHTML('afterbegin','<p class="emot sfCtrEnd">📜 '+SL('Contrats réussis','Contracts done','عقود ناجحة')+' : <b>'+CT.ok+'</b> · <b>+'+CT.xp+' XP</b></p>')}}catch(e){}return r}}
/* ---------- 2. FERMES ET ENTREPÔTS DU PORT ---------- */
const RR=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const bx=(c,x,y,w,h,col)=>{c.fillStyle='rgba(15,10,5,.25)';RR(c,x+2.5,y+3,w,h,2);c.fill();c.fillStyle=col;RR(c,x,y,w,h,2);c.fill();c.strokeStyle='rgba(30,20,12,.7)';c.lineWidth=1;c.stroke()};
const circ=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
function hay(c,x,y,R){if(self.sf4&&self.sf4(c,'fn',x,y,27,17))return;bx(c,x,y,26,16,'#d9b85a');c.strokeStyle='rgba(140,100,30,.6)';c.lineWidth=.8;c.beginPath();for(let i=2;i<16;i+=3){c.moveTo(x+1,y+i);c.lineTo(x+25,y+i+(R()-.5))}c.stroke();c.strokeStyle='#8a5a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(x+8,y);c.lineTo(x+8,y+16);c.moveTo(x+18,y);c.lineTo(x+18,y+16);c.stroke()}
function farm(c,b,z,R,door){c.fillStyle='#9a7a4e';c.fillRect(z.x,z.y,z.w,z.h);for(let i=0;i<z.w*z.h/30;i++){c.strokeStyle='rgba('+(200+R()*40|0)+','+(170+R()*40|0)+',90,.5)';c.lineWidth=.8;const x=z.x+R()*z.w,y=z.y+R()*z.h,a=R()*TAU;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*5,y+Math.sin(a)*5);c.stroke()}
  for(let i=0;i<6;i++){const x=z.x+8+(i%3)*28,y=z.y+8+Math.floor(i/3)*18;if(!door(x,y,26,16))hay(c,x,y,R)}
  const tx=z.x+z.w-60,ty=z.y+10;if(!door(tx,ty,50,14)){bx(c,tx,ty,50,14,'#7a5534');c.fillStyle='#6fa0c0';c.fillRect(tx+3,ty+3,44,8)}
  for(let i=0;i<4;i++){const x=z.x+z.w-22,y=z.y+z.h-20-i*14;if(!door(x,y,14,12)){bx(c,x,y,14,12,'#c9b48a');c.fillStyle='rgba(90,60,30,.5)';c.fillRect(x+3,y+4,8,2)}}
  const wx=z.x+10,wy=z.y+z.h-14;if(!door(wx,wy,60,8)){c.strokeStyle='#5a3a20';c.lineWidth=2;c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+28,wy);c.stroke();c.fillStyle='#8a8f94';c.fillRect(wx+28,wy-4,8,8);c.beginPath();c.moveTo(wx+40,wy);c.lineTo(wx+66,wy);c.stroke();for(let k=0;k<4;k++)c.fillRect(wx+66,wy-6+k*4,6,1.5)}
  if(z.w>120&&z.h>100&&!door(z.x+z.w/2-22,z.y+z.h/2-12,44,26)&&!(self.sf4&&self.sf4(c,'tr',z.x+z.w/2-28,z.y+z.h/2-19,56,38))){circ(c,z.x+z.w/2,z.y+z.h/2,14,'rgba(0,0,0,.2)');bx(c,z.x+z.w/2-20,z.y+z.h/2-10,40,22,'#b03a2e');circ(c,z.x+z.w/2-12,z.y+z.h/2+12,5,'#222');circ(c,z.x+z.w/2+12,z.y+z.h/2+12,5,'#222');c.fillStyle='#e8e2d0';c.fillRect(z.x+z.w/2-6,z.y+z.h/2-6,10,8)}}
function port(c,b,z,R,door){c.fillStyle='#8e9296';c.fillRect(z.x,z.y,z.w,z.h);for(let i=0;i<z.w*z.h/120;i++){c.fillStyle='rgba(0,0,0,'+(R()*.08)+')';c.fillRect(z.x+R()*z.w,z.y+R()*z.h,3,3)}
  c.strokeStyle='#e8c23a';c.lineWidth=3;c.setLineDash([10,6]);c.strokeRect(z.x+30,z.y+26,z.w-60,z.h-52);c.setLineDash([]);
  const pallet=(x,y)=>{if(self.sf4&&self.sf4(c,'pa'+self.sf4i('r',x+y*3,3),x-1,y-1,32,26))return;bx(c,x,y,30,24,'#b98a52');c.strokeStyle='rgba(90,60,30,.6)';c.lineWidth=1;c.beginPath();for(let i=6;i<30;i+=8){c.moveTo(x+i,y);c.lineTo(x+i,y+24)}c.stroke();if(R()<.7){bx(c,x+3,y+3,24,18,['#6b7f5a','#7a5a3a','#3f5f7f'][Math.floor(R()*3)]);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(x+8,y+10,14,3)}};
  for(let y=z.y+34;y+24<z.y+z.h-30;y+=34)for(let x=z.x+40;x+30<z.x+z.w-40;x+=42){if(R()<.3||door(x,y,30,24))continue;pallet(x,y)}
  const net=(x,y)=>{c.fillStyle='rgba(40,70,60,.85)';c.beginPath();c.ellipse(x,y,16,11,R(),0,TAU);c.fill();c.strokeStyle='rgba(120,170,150,.6)';c.lineWidth=.6;c.beginPath();for(let i=-14;i<15;i+=4){c.moveTo(x+i,y-10);c.lineTo(x+i+4,y+10)}c.stroke();circ(c,x+10,y-6,2.5,'#e85d2a');circ(c,x-9,y+5,2.5,'#f0c24a')};
  const rope=(x,y)=>{c.strokeStyle='#c9a25a';c.lineWidth=2;for(let r=9;r>2;r-=2.5){c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}};
  const fish=(x,y)=>{bx(c,x,y,22,14,'#3f7fb0');c.fillStyle='#bfe0f0';c.fillRect(x+2,y+2,18,10);for(let i=0;i<4;i++){c.fillStyle='#9aa8b2';c.beginPath();c.ellipse(x+5+i*4,y+7,1.8,4,.4,0,TAU);c.fill()}};
  const sp=[[z.x+16,z.y+16,'n'],[z.x+z.w-18,z.y+18,'r'],[z.x+16,z.y+z.h-18,'f'],[z.x+z.w-30,z.y+z.h-22,'f'],[z.x+z.w/2,z.y+14,'r'],[z.x+z.w/2,z.y+z.h-16,'n']];
  for(const [x,y,k] of sp){if(door(x-16,y-12,32,24))continue;k==='n'?net(x,y):k==='r'?rope(x,y):fish(x-11,y-7)}}
function build(b,K){const PX=self.sfPX||1.5,cv=document.createElement('canvas');cv.width=Math.ceil(b.w*PX);cv.height=Math.ceil(b.h*PX);const c=cv.getContext('2d');c.scale(PX,PX);
  let sd=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;const R=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296};
  const pad=T+3,z={x:pad,y:pad,w:b.w-2*pad,h:b.h-2*pad},dr=b.doors.map(d=>({x:d.x-b.x,y:d.y-b.y}));const door=(x,y,w,h)=>dr.some(d=>d.x>x-28&&d.x<x+w+28&&d.y>y-28&&d.y<y+h+28);
  (K==='farm'?farm:port)(c,b,z,R,door);return{cv,PX}}
{const _f=furnBuild;furnBuild=function(b){try{const K=furnKind(b.st);if((K==='farm'||K==='port')&&b.w>=110&&b.h>=90){let inner=false;for(const w of walls){if(w.x>b.x+T+2&&w.x+w.w<b.x+b.w-T-2&&w.y>b.y+T+2&&w.y+w.h<b.y+b.h-T-2){inner=true;break}}if(!inner)return build(b,K)}}catch(e){}return _f.apply(this,arguments)}}
}
