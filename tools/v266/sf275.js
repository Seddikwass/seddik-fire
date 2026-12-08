/* ===== v2.75 — Événements de la semaine ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const EV={
 sable:{i:'🌪️',c:'#e0a040',n:['Tempête de sable','Sandstorm','عاصفة رملية'],d:['La zone avance 25 % plus vite · +25 % d’XP','The zone moves 25% faster · +25% XP','المنطقة أسرع بـ25% · +25% XP'],
   g:['Top 1 = titre « Roi de la tempête »','Top 1 = “Storm King” title','توب 1 = لقب «ملك العاصفة»'],tid:'sto',t:['Roi de la tempête','Storm King','ملك العاصفة'],ok:r=>r.win},
 chasse:{i:'🎯',c:'#ff5a3c',n:['Nuit de chasse','Hunting night','ليلة الصيد'],d:['+50 XP par élimination','+50 XP per kill','+50 XP على كل قتلة'],
   g:['5 élim. = titre « Faucon de Djerba »','5 kills = “Falcon of Djerba” title','5 قتلات = لقب «صقر جربة»'],tid:'fal',t:['Faucon de Djerba','Falcon of Djerba','صقر جربة'],ok:r=>r.k>=5},
 veteran:{i:'🦊',c:'#7cc46a',n:['Jour des survivants','Survivors’ day','نهار الصامدين'],d:['+50 % d’XP pour un Top 10','+50% XP for a Top 10','+50% XP للتوب 10'],
   g:['Top 3 = titre « Fennec du désert »','Top 3 = “Desert Fennec” title','توب 3 = لقب «فنك الصحراء»'],tid:'fen',t:['Fennec du désert','Desert Fennec','فنك الصحراء'],ok:r=>r.rank>0&&r.rank<=3}};
const evToday=()=>{const d=new Date().getDay();return d===1||d===4?'sable':d===2||d===5?'chasse':d===3?'veteran':null};
const EN=e=>SL(e.n[0],e.n[1],e.n[2]);
let CUR=null;
function evCard(){const side=document.querySelector('#lobby .side');if(!side)return;const id=evToday();let el=$('#sfEvt');if(!id){if(el)el.remove();return}const e=EV[id];
  if(!el){el=document.createElement('div');el.id='sfEvt';const h=$('#sfHypeL');if(h&&h.parentNode===side)side.insertBefore(el,h);else side.insertBefore(el,side.firstChild)}
  const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);const s=(m-n)/1000,hh=Math.floor(s/3600),mm=Math.floor(s%3600/60),got=(stats.sfTitles||[]).includes(e.tid);
  el.style.setProperty('--ec',e.c);
  el.innerHTML='<span class="ei">'+e.i+'</span><div><small>'+SL('Événement du jour','Today’s event','حدث اليوم')+' · ⏳ '+hh+' h '+String(mm).padStart(2,'0')+'</small><b>'+esc(EN(e))+'</b><i>'+esc(SL(e.d[0],e.d[1],e.d[2]))+'</i><em>'+(got?'✓ ':'🏅 ')+esc(SL(e.g[0],e.g[1],e.g[2]))+'</em></div>'}
{const _sm=setMode;setMode=function(id){_sm(id);try{evCard()}catch(e){}}}
{const _sl=setLang;setLang=function(l,sv){_sl(l,sv);try{evCard()}catch(e){}}}
setTimeout(()=>{try{evCard()}catch(e){}},420);
setInterval(()=>{try{if(game.mode==='lobby'&&!document.hidden)evCard()}catch(e){}},30000);
{const _st=startMatch;startMatch=function(){CUR=null;_st.apply(this,arguments);try{if(MDcur.nostat)return;const id=evToday();if(!id)return;CUR=id;
  if(id==='sable'){ZTm*=.75;if(zone&&zone.st==='wait')zone.t*=.75}
  const e=EV[id];setTimeout(()=>{if(game.mode!=='play')return;let h=$('#sfHype');if(!h){h=document.createElement('div');h.id='sfHype';document.body.appendChild(h)}h.className='';void h.offsetWidth;
    h.innerHTML='<b>'+e.i+' '+esc(EN(e))+'</b><small>'+esc(SL(e.d[0],e.d[1],e.d[2]))+'</small>';h.className='on evt';clearTimeout(h._t9);h._t9=setTimeout(()=>{h.className=''},3200)},9800)}catch(e){}}}
{const _f=finish;finish=function(){const win=!!(player&&player.alive),r={win,k:player?player.kills|0:0,rank:win?1:(player&&player.rank|0)||0},id=CUR;CUR=null;
  _f();try{if(!id||MDcur.nostat)return;const e=EV[id],base=+stats.lastXp||0;let bonus=0;
    if(id==='sable')bonus=Math.round(base*.25);else if(id==='chasse')bonus=r.k*50;else if(id==='veteran'&&r.rank>0&&r.rank<=10)bonus=Math.round(base*.5);
    let h='';if(bonus>0){addXp(bonus);stats.lastXp=base+bonus;try{fillEnd(win)}catch(_){}h+='<p class="eb evt" style="--ec:'+e.c+'">'+e.i+' '+esc(EN(e))+' · +'+bonus+' XP</p>'}
    stats.sfTitles=stats.sfTitles||['rec'];if(e.ok(r)&&!stats.sfTitles.includes(e.tid)){stats.sfTitles.push(e.tid);h+='<p class="eb gold">🏅 '+SL('Titre d’événement débloqué','Event title unlocked','لقب الحدث مفتوح')+' : <b>'+esc(SL(e.t[0],e.t[1],e.t[2]))+'</b></p>'}
    saveStats();if(!h)return;let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const m=$('#endMsg');m.parentNode.insertBefore(el,m.nextSibling)}
    el.insertAdjacentHTML('afterbegin',h)}catch(e){console.error(e)}}}
}
