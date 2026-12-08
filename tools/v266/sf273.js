/* ===== v2.73 — Chapitres illustrés du Parcours, présentation d'avant-partie ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const CHP=[
 {n:['Recrue','Recruit','مجنّد'],s:['L’oasis des débuts','The oasis of beginnings','واحة البدايات'],sky:['#1f4d3a','#0f2a22'],sun:'#ffd36b',land:'#2f6b4a',d:'palm'},
 {n:['Soldat','Soldier','جندي'],s:['Les dunes du Sud','The southern dunes','كثبان الجنوب'],sky:['#7a4a1c','#2d1a0a'],sun:'#ffb347',land:'#b8732e',d:'dune'},
 {n:['Vétéran','Veteran','محارب'],s:['Les montagnes de Matmata','The Matmata mountains','جبال مطماطة'],sky:['#5c2a18','#1f0d08'],sun:'#ff7a2a',land:'#7a3a1e',d:'mount'},
 {n:['Élite','Elite','نخبة'],s:['La médina de nuit','The medina at night','المدينة في الليل'],sky:['#1b2550','#080b1e'],sun:'#cfe3ff',land:'#2a356e',d:'city'},
 {n:['Légende','Legend','أسطورة'],s:['La forteresse de feu','The fortress of fire','قلعة النار'],sky:['#5a0a12','#1a0306'],sun:'#ffd36b',land:'#7a1420',d:'fort'}];
function deco(t,c){const L=c.land;switch(t){
 case 'palm':return '<path d="M0 70 Q80 55 160 66 T320 62 V90 H0Z" fill="'+L+'"/><g fill="'+L+'"><rect x="58" y="34" width="4" height="34"/><path d="M60 34 q-18 -6 -26 4 q14 -2 26 -2 q-6 -14 -20 -14 q14 4 20 12 q6 -10 22 -10 q-14 4 -20 10 q14 -2 24 6 q-12 -8 -26 -6z"/><rect x="250" y="40" width="4" height="28"/><path d="M252 40 q-16 -5 -22 4 q12 -2 22 -2 q-4 -12 -16 -12 q12 4 16 10 q5 -9 18 -9 q-12 4 -16 9 q12 -2 20 5 q-10 -7 -22 -5z"/></g>';
 case 'dune':return '<path d="M0 72 Q60 40 120 64 Q180 30 250 60 Q290 48 320 56 V90 H0Z" fill="'+L+'"/><path d="M0 80 Q90 60 170 78 T320 74 V90 H0Z" fill="rgba(0,0,0,.25)"/>';
 case 'mount':return '<path d="M0 78 L40 44 L70 62 L110 26 L150 60 L190 38 L230 64 L270 34 L320 70 V90 H0Z" fill="'+L+'"/><path d="M110 26 L122 40 L100 40Z M270 34 L282 46 L260 46Z" fill="rgba(255,230,200,.35)"/>';
 case 'city':return '<g fill="'+L+'"><rect x="0" y="62" width="320" height="28"/><rect x="20" y="48" width="30" height="20"/><rect x="60" y="40" width="24" height="28"/><path d="M110 64 V44 a14 14 0 0 1 28 0 V64z"/><rect x="122" y="24" width="4" height="12"/><rect x="160" y="50" width="34" height="16"/><rect x="206" y="30" width="10" height="36"/><path d="M204 30 h14 l-7 -8z"/><rect x="236" y="46" width="40" height="20"/><rect x="284" y="54" width="30" height="12"/></g><g fill="#ffd36b" opacity=".8"><rect x="28" y="54" width="3" height="4"/><rect x="68" y="48" width="3" height="4"/><rect x="170" y="56" width="3" height="4"/><rect x="246" y="52" width="3" height="4"/><rect x="258" y="52" width="3" height="4"/></g>';
 default:return '<g fill="'+L+'"><path d="M0 70 Q160 58 320 70 V90 H0Z"/><rect x="100" y="30" width="120" height="40"/><rect x="92" y="18" width="24" height="52"/><rect x="204" y="18" width="24" height="52"/><rect x="148" y="10" width="24" height="60"/><path d="M92 18 h6 v-6 h6 v6 h6 v-6 h6 v6 M204 18 h6 v-6 h6 v6 h6 v-6 h6 v6 M148 10 h6 v-6 h6 v6 h6 v-6 h6 v6" /></g><path d="M150 70 v-16 a10 10 0 0 1 20 0 v16z" fill="#ffb347" opacity=".85"/>'}}
function chapBanner(ci){const c=CHP[ci]||CHP[4],N=STAGES.length,a=ci*10,b=Math.min(N,a+10),best=Math.min(stats.cupBest|0,N),cs=stats.cupStars||{};
  let st=0,dn=0;for(let i=a;i<b;i++){st+=cs[i]|0;if(i<best)dn++}const pct=Math.round(dn/(b-a)*100),bossOk=stats.bossM&&stats.bossM[b-1];
  return '<div class="sfp-chap c'+ci+'" style="--s1:'+c.sky[0]+';--s2:'+c.sky[1]+';--sun:'+c.sun+'">'
   +'<svg viewBox="0 0 320 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="262" cy="30" r="16" fill="'+c.sun+'" opacity=".9"/>'+deco(c.d,c)+'</svg>'
   +'<div class="ct"><small>'+SL('Chapitre','Chapter','الفصل')+' '+(ci+1)+'</small><b>'+esc(SL(c.n[0],c.n[1],c.n[2]))+'</b><i>'+esc(SL(c.s[0],c.s[1],c.s[2]))+'</i></div>'
   +'<div class="cs"><span>'+dn+'/'+(b-a)+'</span><span>★ '+st+'/'+(b-a)*3+'</span>'+(bossOk?'<span>👑</span>':'')+'</div>'
   +'<div class="cb"><i style="width:'+pct+'%"></i></div></div>'}
{const _cg=cupGrid;cupGrid=function(){_cg.apply(this,arguments);try{const box=$('#cupGrid');if(!box||box.hidden)return;const map=box.querySelector('.sfp-map');if(!map)return;
  const on=box.querySelector('.sfp-tab.on');const ci=on?+on.dataset.c:0;map.classList.add('th'+ci);
  const ls=[...map.querySelectorAll('line')];const k=ls.findIndex(l=>!l.classList.contains('ok'));if(k>=0)ls[k].classList.add('nx');
  map.insertAdjacentHTML('beforebegin',chapBanner(ci))}catch(e){}}}
/* ---------- présentation d'avant-partie ---------- */
{const _sm=startMatch;startMatch=function(){_sm.apply(this,arguments);try{if(MDcur.nostat&&stats.mode!=='cup')return;
  let el=$('#sfIntro');if(el)el.remove();el=document.createElement('div');el.id='sfIntro';el.setAttribute('aria-hidden','true');
  const cup=stats.mode==='cup',s=cup?STAGES[stats.stage|0]:null,nem=stats.nem&&stats.nem.n&&!MDcur.team?stats.nem.n:'',tt=(($('#sfTitle')||{}).textContent||'').replace('▾','').trim();
  const right=nem?'<small>☠ '+SL('Némésis','Nemesis','عدوّ لدود')+'</small><b>'+esc(nem)+'</b>':'<small>'+SL('Adversaires','Opponents','الخصوم')+'</small><b>'+Math.max(0,ents.length-1)+'</b>';
  el.innerHTML='<div class="it">'+(cup?SL('Étape','Stage','مرحلة')+' '+((stats.stage|0)+1)+' · '+esc(s.n):esc((MAPS[stats.map]||MAPS.seddik).n))+'</div>'
   +'<div class="iv"><div class="il"><small>'+esc(tt||SL('Soldat','Soldier','جندي'))+'</small><b>'+esc(player.name)+'</b></div><div class="ix">VS</div><div class="ir'+(nem?' nem':'')+'">'+right+'</div></div>'
   +'<div class="ig">'+SL('Atterris, équipe-toi, survis.','Land, gear up, survive.','انزل، تسلّح، اصمد.')+'</div>';
  document.body.appendChild(el);setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),500)},2600)}catch(e){}}}
}
