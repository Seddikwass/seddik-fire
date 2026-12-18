/* ===== v3.58 — Classement de fin de partie façon battle royale : tableau de tous les combattants (place, éliminations, dégâts, survie, éliminé par) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
let ROWS=[];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tm=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function grab(){const win=player&&player.alive,end=matchT;ROWS=ents.map(e=>({n:e.name,me:e===player,bot:e.bot,alive:e.alive,rank:e.alive?(win&&e===player?1:0):e.rank,k:e.kills|0,d:Math.round(e.dmg||0),t:e.alive?end:e.deathT,by:e.alive?'':(e.killerName||SL('La zone','The zone','المنطقة'))}));
  ROWS.sort((a,b)=>(a.alive!==b.alive?(a.alive?-1:1):0)||((a.rank||0)-(b.rank||0))||(b.k-a.k))}
function open(){let m=document.getElementById('sfBoard');if(!m){m=document.createElement('div');m.id='sfBoard';m.onclick=e=>{if(e.target===m)m.remove()};document.body.appendChild(m)}
  const best=ROWS.reduce((a,r)=>r.k>a?r.k:a,0),bd=ROWS.reduce((a,r)=>r.d>a?r.d:a,0);
  let h='<div class="sfBb"><h3>📋 '+SL('Classement de la partie','Match leaderboard','ترتيب المباراة')+'</h3><div class="sfBt"><table><thead><tr><th>#</th><th>'+SL('Combattant','Fighter','المقاتل')+'</th><th>'+SL('Élim.','Kills','قتل')+'</th><th>'+SL('Dégâts','Damage','ضرر')+'</th><th>'+SL('Survie','Survival','بقاء')+'</th><th>'+SL('Éliminé par','Killed by','قتلو')+'</th></tr></thead><tbody>';
  for(const r of ROWS){const pl=r.alive?(r.rank===1?'🏆 1':SL('en vie','alive','حيّ')):r.rank;
    h+='<tr class="'+(r.me?'me':'')+(r.rank===1?' w':'')+'"><td>'+pl+'</td><td>'+esc(r.n)+(r.me?' ('+SL('toi','you','انت')+')':'')+'</td><td class="'+(r.k&&r.k===best?'hi':'')+'">'+r.k+'</td><td class="'+(r.d&&r.d===bd?'hi':'')+'">'+r.d+'</td><td>'+tm(r.t)+'</td><td>'+esc(r.by)+'</td></tr>'}
  h+='</tbody></table></div><button type="button" class="cta" id="sfBX">'+SL('Fermer','Close','سكّر')+'</button></div>';m.innerHTML=h;m.querySelector('#sfBX').onclick=()=>m.remove();
  const me=m.querySelector('tr.me');if(me)me.scrollIntoView({block:'center'})}
try{const _f=finish;finish=function(){try{grab()}catch(e){}const r=_f.apply(this,arguments);try{const row=document.querySelector('#end .row');if(row){let b=document.getElementById('sfBoardB');if(!b){b=document.createElement('button');b.type='button';b.id='sfBoardB';b.className='ghost';b.onclick=open;row.insertBefore(b,row.firstChild)}
  const me=ROWS.find(x=>x.me);b.textContent='📋 '+SL('Classement','Leaderboard','الترتيب')+(me?' · '+SL('tes dégâts ','your damage ','ضررك ')+me.d:'')}}catch(e){}return r}}catch(e){}
}
