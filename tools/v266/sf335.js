/* ===== v3.35 — SWAT en 3D qui tourne au lobby, portrait de fin (victoire bras levés) + récap « Éliminé par… » ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const on=()=>self.SFCH&&self.SFCH.ok&&stats.ch35!==0;
/* ---------- 1. PLATEAU TOURNANT AU LOBBY ---------- */
const TT={img:null,ok:0,f:0,drag:null,last:0,auto:1,id:''};
function ttLoad(){const id=self.SFCH&&self.SFCH.id;if(!id||TT.id===id)return;TT.id=id;TT.ok=0;const im=new Image();im.onload=()=>{if(TT.id===id){TT.img=im;TT.ok=1}};im.src='assets/mixamo/'+id+'_turn.webp'}
function turn(){ttLoad();const st=document.querySelector('#lobby .stage');if(!st)return;let w=document.getElementById('sfTurn');const cv=document.getElementById('skinCv');
  if(!on()||!TT.ok||game.mode!=='lobby'){if(w)w.hidden=true;if(cv)cv.style.visibility='';return}
  if(!w){w=document.createElement('div');w.id='sfTurn';w.innerHTML='<canvas width="200" height="300"></canvas><span>'+SL('Glisse pour tourner','Swipe to turn','اسحب باش تدوّر')+'</span>';st.appendChild(w);
    const c=w.querySelector('canvas');const pt=e=>(e.touches?e.touches[0]:e).clientX;
    c.addEventListener('pointerdown',e=>{TT.drag=pt(e);TT.auto=0;c.setPointerCapture&&c.setPointerCapture(e.pointerId)});
    c.addEventListener('pointermove',e=>{if(TT.drag==null)return;const x=pt(e),d=x-TT.drag;if(Math.abs(d)>8){TT.f=(TT.f+(d>0?-1:1)+24)%24;TT.drag=x;draw()}});
    const up=()=>{TT.drag=null;setTimeout(()=>TT.auto=1,2500)};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
  w.hidden=false;if(cv)cv.style.visibility='hidden';const now=performance.now();if(TT.auto&&now-TT.last>110){TT.last=now;TT.f=(TT.f+1)%24}draw()}
function draw(){const w=document.getElementById('sfTurn');if(!w||!TT.ok)return;const c=w.querySelector('canvas'),g=c.getContext('2d');g.clearRect(0,0,200,300);
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(100,290,52,9,0,0,Math.PI*2);g.fill();g.drawImage(TT.img,TT.f*200,0,200,300,0,0,200,300)}
setInterval(()=>{try{turn()}catch(e){}},55);
/* ---------- 2. PORTRAIT DE FIN ---------- */
const EI={win:new Image(),end:new Image()};EI.win.src='assets/mixamo/ch35_win.webp';EI.end.src='assets/mixamo/ch35_end.webp';
function endp(){const end=document.getElementById('end'),cv=document.getElementById('endCv');if(!end||!cv)return;let im=document.getElementById('sfEndP');
  if(end.hidden||!on()){if(im)im.hidden=true;if(cv)cv.style.visibility='';return}
  const r=(document.getElementById('endRank')||{}).textContent||'',win=/^#1$/.test(r.trim());
  if(!im){im=document.createElement('img');im.id='sfEndP';im.alt='';cv.parentNode.insertBefore(im,cv)}
  const id=self.SFCH.id||'ch35',src='assets/mixamo/'+id+(win?'_win':'_end')+'.webp';if(im.getAttribute('src')!==src)im.setAttribute('src',src);im.className=win?'win':'';im.hidden=false;cv.style.visibility='hidden'}
setInterval(()=>{try{endp()}catch(e){}},300);
/* ---------- 3. RÉCAP « ÉLIMINÉ PAR » ---------- */
function recap(src,wn){let el=document.getElementById('sfKC');if(!el){el=document.createElement('div');el.id='sfKC';document.body.appendChild(el)}
  const d=src?Math.round(Math.hypot(src.x-player.x,src.y-player.y)/10):0,hp=src&&src.alive?Math.max(1,Math.round(src.hp)):0,w=wn&&typeof WEAP!=='undefined'&&WEAP[wn]?WEAP[wn].n:(wn||'');
  const who=src?esc(src.name):SL('la tempête de feu','the firestorm','عاصفة النار');
  const close=src&&src.alive&&hp<=35;
  el.innerHTML='<b>'+SL('ÉLIMINÉ PAR','ELIMINATED BY','قتلك')+'</b><h4>'+who+'</h4>'+(src?'<p>'+(w?esc(w)+' · ':'')+d+' m'+(src.kills?' · '+src.kills+' '+SL('élim.','kills','قتلى'):'')+'</p>':'')+
    (src&&src.alive?'<div class="hp"><i style="width:'+Math.min(100,hp)+'%"></i><span>'+hp+' PV</span></div>':'')+(close?'<em>'+SL('Il ne lui restait que '+hp+' PV… tu y étais presque !','He had only '+hp+' HP left… so close!','بقاتلو '+hp+' نقطة برك… كنت قريب!')+'</em>':'');
  el.className='on';clearTimeout(recap.t);recap.t=setTimeout(()=>{el.className=''},4200)}
{const _k=kill;kill=function(t,src,wn){const me=t===player&&game.mode==='play';const r=_k.apply(this,arguments);try{if(me)recap(src&&src!==player?src:null,wn)}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){const el=document.getElementById('sfKC');if(el)el.className='';return _s.apply(this,arguments)}}
}
