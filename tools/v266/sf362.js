/* ===== v3.62 — Impacts de balles selon la surface (éclats de pierre, gerbes d'eau, sable, bois) + choc à l'élimination (flash, crâne rouge, compteur) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
let prev=new Map();
function P(o){if(parts.length<520)parts.push(o)}
function impact(x,y,vx,vy){if(!vis(x,y,30))return;const sp=Math.hypot(vx,vy)||1,ux=vx/sp,uy=vy/sp;
  for(const e of ents)if(e.alive&&!e.inPlane&&Math.abs(e.x-x)<24&&Math.abs(e.y-y)<24)return;
  if(isWater(x,y)){P({x,y,vx:0,vy:0,l:.5,m:.5,s:5,c:'rgba(235,250,255,.8)',g:0});for(let i=0;i<6;i++){const a=Math.random()*TAU,v=rand(30,90);P({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,l:.45,m:.45,s:rand(1.4,2.6),c:'rgba(225,248,255,.9)',g:120})}return}
  const b=bldAt(x+ux*4,y+uy*4)||bldAt(x,y);
  if(b){for(let i=0;i<5;i++){const a=Math.atan2(-uy,-ux)+rand(-1,1),v=rand(60,160);P({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.35,m:.35,s:rand(1,2.2),c:i%2?'#d9d2c4':'#8a8478',g:60})}
    P({x,y,vx:-ux*10,vy:-uy*10,l:.7,m:.7,s:rand(6,9),c:'rgba(200,190,170,.45)',g:-6,sm:1});P({x,y,vx:0,vy:0,l:.07,m:.07,s:6,c:'rgba(255,230,160,.95)',g:0});return}
  let wood=false;for(const t of trees)if(Math.abs(t.x-x)<14&&Math.abs(t.y-y)<14){wood=true;break}
  if(wood){for(let i=0;i<5;i++){const a=Math.atan2(-uy,-ux)+rand(-1.2,1.2),v=rand(40,120);P({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.4,m:.4,s:rand(1.2,2.4),c:i%2?'#8a5a2e':'#c79a62',g:80})}return}
  const th=(typeof mapTheme==='function')?mapTheme():'',col=th==='desert'?'rgba(222,190,130,.6)':th==='wood'?'rgba(120,100,70,.5)':th==='city'?'rgba(170,170,165,.5)':'rgba(205,180,135,.55)';
  P({x,y,vx:rand(-8,8),vy:rand(-14,-4),l:.6,m:.6,s:rand(5,8),c:col,g:-4,sm:1});for(let i=0;i<3;i++){const a=Math.random()*TAU,v=rand(30,70);P({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.3,m:.3,s:rand(1,1.8),c:col,g:50})}}
try{const _u=update;update=function(dt){const before=prev;const r=_u.apply(this,arguments);try{if(!LOWD&&game.mode==='play'){const now=new Map();for(const b of bullets)now.set(b,1);
    for(const [b] of before)if(!now.has(b)){const d=b.tr>0?b.tr:(b._d||0);if(d<(b.rg||800)*.97)impact(b.x,b.y,b.vx,b.vy)}
    for(const b of bullets){b._d=(b._d||0)+Math.hypot(b.vx,b.vy)*dt}prev=now}else prev=new Map()}catch(e){prev=new Map()}return r}}catch(e){}
/* choc à l'élimination */
function ko(n,hs){let el=document.getElementById('sfKO');if(!el){el=document.createElement('div');el.id='sfKO';document.body.appendChild(el)}
  el.innerHTML='<i>💀</i><b>'+(hs?SL('TÊTE !','HEADSHOT!','راس!'):SL('ÉLIMINÉ','ELIMINATED','تقتل'))+'</b><small>'+n+'</small>';el.className=hs?'hs':'';void el.offsetWidth;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),900);
  let f=document.getElementById('sfKOf');if(!f){f=document.createElement('div');f.id='sfKOf';document.body.appendChild(f)}f.classList.remove('on');void f.offsetWidth;f.classList.add('on');
  try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.35,0),t=AC.currentTime;tone(o,t,.09,'square',220,110,.25);tone(o,t+.05,.25,'triangle',880,1320,.14)}}catch(e){}}
let lastHS=-9;try{const _a=addFloat;addFloat=function(x,y,t){try{if(/T[êe]te|Head/i.test(String(t)))lastHS=TIME}catch(e){}return _a.apply(this,arguments)}}catch(e){}
try{const _k=kill;kill=function(t,src,wn){const r=_k.apply(this,arguments);try{if(src===player&&t&&t!==player&&game.mode==='play')ko(player.kills,TIME-lastHS<.25)}catch(e){}return r}}catch(e){}
}
