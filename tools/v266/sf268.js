/* ===== v2.68 — Coffres de victoire et titres (corrigé en 2.70) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const stars=()=>{let s=0;const c=stats.cupStars||{};for(const k in c)s+=c[k]|0;return s};
/* titres : c = condition (débloqué automatiquement), sinon trouvé dans un coffre */
const TT=[
 {id:'rec',i:'🪖',n:['Recrue de l’île','Island Recruit','مجنّد الجزيرة'],c:()=>true,h:['Offert','Free','مجاني']},
 {id:'t1',i:'🏆',n:['Premier Top 1','First Top 1','أول توب 1'],c:()=>(stats.wins|0)>=1,h:['Gagne 1 Top 1','Win 1 Top 1','اربح توب 1']},
 {id:'lion',i:'🦁',n:['Lion de Carthage','Lion of Carthage','أسد قرطاج'],c:()=>(stats.wins|0)>=10,h:['Gagne 10 Top 1','Win 10 Top 1','اربح 10 توب 1']},
 {id:'fau',i:'💀',n:['Faucheur de l’île','Island Reaper','حاصد الجزيرة'],c:()=>(stats.best|0)>=10,h:['10 élim. en une partie','10 kills in one match','10 قتلات في طرح']},
 {id:'par',i:'🗺️',n:['Maître du Parcours','Journey Master','سيد المسار'],c:()=>(stats.cupBest|0)>=50,h:['Termine les 50 étapes','Clear all 50 stages','كمّل 50 مرحلة']},
 {id:'dia',i:'💎',n:['Diamant de Tunis','Diamond of Tunis','ألماسة تونس'],c:()=>stars()>=100,h:['100 étoiles','100 stars','100 نجمة']},
 {id:'vet',i:'🎖️',n:['Vétéran','Veteran','محارب قديم'],c:()=>(stats.games|0)>=50,h:['Joue 50 parties','Play 50 matches','العب 50 طرح']},
 {id:'fen',i:'🦊',n:['Fennec du désert','Desert Fennec','فنك الصحراء'],h:['Coffre','Chest','صندوق']},
 {id:'fan',i:'🌿',n:['Fantôme des buissons','Bush Ghost','شبح الشجيرات'],h:['Coffre','Chest','صندوق']},
 {id:'fal',i:'🦅',n:['Faucon de Djerba','Falcon of Djerba','صقر جربة'],h:['Coffre','Chest','صندوق']},
 {id:'snp',i:'🎯',n:['Œil de Sidi Bou Saïd','Eye of Sidi Bou Said','عين سيدي بوسعيد'],h:['Coffre','Chest','صندوق']},
 {id:'sto',i:'🌪️',n:['Roi de la tempête','Storm King','ملك العاصفة'],h:['Coffre','Chest','صندوق']},
 {id:'jas',i:'🌸',n:['Jasmin d’acier','Steel Jasmine','ياسمين من حديد'],h:['Coffre','Chest','صندوق']},
 {id:'fir',i:'🔥',n:['Cœur de feu','Heart of Fire','قلب النار'],h:['Coffre légendaire','Legendary chest','صندوق أسطوري'],leg:1}];
const TN=t=>SL(t.n[0],t.n[1],t.n[2]);
const TIDS=TT.map(t=>t.id);
/* 2.70 : le Pass Seddik utilise déjà stats.title(s) pour ses titres de saison. On range nos titres à part, et on répare les données mélangées par la 2.68. */
try{if(Array.isArray(stats.titles)){const mine=stats.titles.filter(x=>TIDS.includes(x));if(mine.length){stats.sfTitles=[...new Set([...(stats.sfTitles||[]),...mine])];stats.titles=stats.titles.filter(x=>!TIDS.includes(x))}}
  if(TIDS.includes(stats.title)){stats.sfTitle=stats.sfTitle||stats.title;const ss=(stats.titles||[]).filter(x=>!TIDS.includes(x));if(ss.length)stats.title=ss[ss.length-1];else delete stats.title}saveStats()}catch(e){}
const owned=()=>{stats.sfTitles=stats.sfTitles||['rec'];return stats.sfTitles};
const has=id=>owned().indexOf(id)>=0;
function checkTitles(){const nw=[];for(const t of TT)if(t.c&&!has(t.id)&&t.c()){owned().push(t.id);nw.push(t)}if(nw.length)saveStats();return nw}
const cur=()=>TT.find(t=>t.id===stats.sfTitle&&has(t.id))||TT[0];
/* ---------- puce titre sous le pseudo + sélecteur ---------- */
function titleChip(){const pm=document.querySelector('#lobby .prof-m');if(!pm)return;let b=$('#sfTitle');
  if(!b){b=document.createElement('button');b.id='sfTitle';b.type='button';pm.appendChild(b);b.addEventListener('click',openPicker)}
  checkTitles();const t=cur();b.innerHTML='<span>'+t.i+'</span>'+esc(TN(t))+' <i>▾</i>';b.setAttribute('aria-label',SL('Changer de titre','Change title','بدّل اللقب'))}
function openPicker(){let m=$('#sfTPick');if(m)m.remove();m=document.createElement('div');m.id='sfTPick';m.setAttribute('role','dialog');
  const o=owned();let h='<div class="sftp"><div class="sfth"><b>'+SL('Mes titres','My titles','ألقابي')+'</b><small>'+o.length+'/'+TT.length+'</small><button class="sftx" aria-label="OK">✕</button></div><div class="sftl">';
  for(const t of TT){const ok=has(t.id),on=ok&&cur().id===t.id;h+='<button class="sfti'+(ok?'':' lk')+(on?' on':'')+(t.leg?' leg':'')+'" data-id="'+t.id+'"'+(ok?'':' disabled')+'><span>'+(ok?t.i:'🔒')+'</span><b>'+esc(TN(t))+'</b><small>'+(on?'✓ '+SL('Équipé','Equipped','مستعمل'):ok?SL('Débloqué','Unlocked','مفتوح'):esc(SL(t.h[0],t.h[1],t.h[2])))+'</small></button>'}
  h+='</div></div>';m.innerHTML=h;document.body.appendChild(m);
  const close=()=>m.remove();m.addEventListener('click',e=>{if(e.target===m)close()});m.querySelector('.sftx').addEventListener('click',close);
  m.querySelectorAll('.sfti:not(.lk)').forEach(x=>x.addEventListener('click',()=>{stats.sfTitle=x.dataset.id;saveStats();try{blip(700,.05,.15)}catch(e){}titleChip();close()}))}
{const _sm=setMode;setMode=function(id){_sm(id);try{titleChip()}catch(e){}}}
{const _sl=setLang;setLang=function(l,sv){_sl(l,sv);try{titleChip()}catch(e){}}}
setTimeout(()=>{try{titleChip()}catch(e){}},450);
/* ---------- coffres ---------- */
const RAR=[{k:'c',p:55,xp:100,n:['Commun','Common','عادي']},{k:'r',p:28,xp:250,n:['Rare','Rare','نادر']},{k:'e',p:13,xp:500,n:['Épique','Epic','ملحمي']},{k:'l',p:4,xp:1000,n:['Légendaire','Legendary','أسطوري']}];
function roll(win){const b=win?12:0;let x=Math.random()*100;// la victoire décale les chances vers le haut
  const ps=[RAR[0].p-b,RAR[1].p+b*.5,RAR[2].p+b*.35,RAR[3].p+b*.15];for(let i=0;i<4;i++){if(x<ps[i])return RAR[i];x-=ps[i]}return RAR[0]}
function chestHTML(win){return '<div class="sfChest" data-w="'+(win?1:0)+'"><button class="sfcb" type="button"><span class="sfcx">🎁</span></button><b>'+SL(win?'Coffre de victoire':'Coffre de combat',win?'Victory chest':'Battle chest',win?'صندوق الانتصار':'صندوق المعركة')+'</b><small>'+SL('Touche pour ouvrir','Tap to open','انقر باش تحل')+'</small></div>'}
function openChest(box){if(box.dataset.open)return;box.dataset.open=1;stats.pendCh=Math.max(0,(stats.pendCh|0)-1);const win=box.dataset.w==='1',r=roll(win);
  let rw,ttl=null;const free=TT.filter(t=>!t.c&&!has(t.id)&&(!t.leg||r.k==='l'));
  if(free.length&&(r.k==='l'||Math.random()<.3)){ttl=(r.k==='l'&&free.find(t=>t.leg))||free[Math.floor(Math.random()*free.length)];owned().push(ttl.id)}
  else{addXp(r.xp);stats.lastXp=(+stats.lastXp||0)+r.xp;try{fillEnd(win)}catch(e){}}
  stats.chests=(stats.chests|0)+1;saveStats();
  box.classList.add('shake');try{buzz(30)}catch(e){}
  setTimeout(()=>{box.classList.remove('shake');box.classList.add('open','r'+r.k);
    rw=ttl?'<span class="sfcri">'+ttl.i+'</span><em>'+SL('Nouveau titre','New title','لقب جديد')+'</em><b>'+esc(TN(ttl))+'</b>':'<span class="sfcri">⭐</span><b>+'+r.xp+' XP</b>';
    box.innerHTML='<div class="sfcray"></div><small class="sfcrk">'+SL(r.n[0],r.n[1],r.n[2])+'</small>'+rw+(ttl?'<button class="sfceq" type="button">'+SL('Équiper','Equip','استعمل')+'</button>':'');
    const e=box.querySelector('.sfceq');if(e)e.addEventListener('click',()=>{stats.sfTitle=ttl.id;saveStats();e.textContent='✓';e.disabled=true;try{titleChip()}catch(_){}});
    try{initAudio();const N=r.k==='l'?[523,659,784,1047,1319,1568]:r.k==='e'?[523,659,784,1047]:[523,784];N.forEach((f,i)=>setTimeout(()=>blip(f,.12,.2,'triangle'),i*90))}catch(e){}},950)}
/* coffres gardés pour plus tard : bouton au lobby */
function chestBtn(){const side=document.querySelector('#lobby .side');if(!side)return;let b=$('#sfChestL');const n=stats.pendCh|0;
  if(!n){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.id='sfChestL';b.type='button';side.insertBefore(b,side.firstChild);b.addEventListener('click',()=>{
    let m=$('#sfTPick');if(m)m.remove();m=document.createElement('div');m.id='sfTPick';m.setAttribute('role','dialog');
    m.innerHTML='<div class="sftp sftcp"><div class="sfth"><b>'+SL('Coffres à ouvrir','Chests to open','صناديق للحلّ')+'</b><button class="sftx" aria-label="OK">✕</button></div>'+chestHTML(false)+'</div>';document.body.appendChild(m);
    const close=()=>{m.remove();chestBtn();titleChip()};m.addEventListener('click',e=>{if(e.target===m)close()});m.querySelector('.sftx').addEventListener('click',close);
    const c=m.querySelector('.sfChest');c.addEventListener('click',()=>openChest(c))})}
  b.innerHTML='<span>🎁</span><b>'+SL(n>1?n+' coffres à ouvrir':'1 coffre à ouvrir',n>1?n+' chests to open':'1 chest to open',n+' صناديق للحلّ')+'</b><i>▶</i>'}
{const _sm2=setMode;setMode=function(id){_sm2(id);try{chestBtn()}catch(e){}}}
setTimeout(()=>{try{chestBtn()}catch(e){}},500);
{const _f=finish;finish=function(){const win=!!(player&&player.alive),ns=!!MDcur.nostat,k=player?player.kills|0:0,rank=win?1:(player&&player.rank|0)||0;
  _f();try{if(ns)return;let h='';
  const nw=checkTitles();for(const t of nw)h+='<p class="eb gold">'+t.i+' '+SL('Titre débloqué','Title unlocked','لقب مفتوح')+' : <b>'+esc(TN(t))+'</b></p>';
  if(win||(rank>0&&rank<=5)||k>=5){h+=chestHTML(win);stats.pendCh=(stats.pendCh|0)+1;saveStats()}
  if(!h)return;let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const m=$('#endMsg');m.parentNode.insertBefore(el,m.nextSibling)}
  el.insertAdjacentHTML('beforeend',h);const c=el.querySelector('.sfChest:not([data-open])');if(c)c.addEventListener('click',()=>openChest(c));
  }catch(e){console.error(e)}}}
}
