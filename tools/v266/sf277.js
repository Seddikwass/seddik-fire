/* ===== v2.77 — QG moderne au lobby, objectifs « encore une partie » ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const SLIDES=['sfChestL','sfDefi','sfEvt','sfDay'],TILES=['sfLb','sfColl'];
let busy=false;
function hub(){const side=document.querySelector('#lobby .side');if(!side||busy)return;busy=true;try{
  let h=$('#sfHub');if(!h){h=document.createElement('section');h.id='sfHub';
    h.innerHTML='<div class="hh"><b>'+SL('Mon QG','My HQ','المقرّ متاعي')+'</b><span class="hd"></span></div><div class="hc" id="sfCar"></div><div class="ht" id="sfTiles"></div>';
    side.insertBefore(h,side.firstChild);
    const car=h.querySelector('#sfCar');car.addEventListener('scroll',()=>dots(),{passive:true})}
  h.querySelector('.hh b').textContent=SL('Mon QG','My HQ','المقرّ متاعي');
  const car=$('#sfCar'),tl=$('#sfTiles'),hp=$('#sfHypeL');
  const want=SLIDES.map(id=>$('#'+id)).filter(Boolean);if(want.some((e,i)=>car.children[i]!==e)||car.children.length!==want.length){for(const e of want)car.appendChild(e);car.scrollLeft=0}
  for(const id of TILES){const e=$('#'+id);if(e&&e.parentNode!==tl)tl.appendChild(e)}
  if(!$('#sfTileT')){const b=document.createElement('button');b.id='sfTileT';b.type='button';b.className='sft';b.addEventListener('click',()=>{const t=$('#sfTitle');if(t)t.click()});tl.appendChild(b)}
  if(!$('#sfTileP')){const b=document.createElement('button');b.id='sfTileP';b.type='button';b.className='sft';b.addEventListener('click',()=>{const c=document.querySelector('#sfHypeL .hc.cup');if(c)c.click()});tl.appendChild(b)}
  const tt=(($('#sfTitle')||{}).textContent||'').replace('▾','').trim();
  $('#sfTileT').innerHTML='<span>🎖️</span><b>'+SL('Mes titres','My titles','ألقابي')+'</b><em>'+esc(tt||'—')+'</em>';
  const N=STAGES.length,best=Math.min(stats.cupBest|0,N);
  $('#sfTileP').innerHTML='<span>🗺️</span><b>'+SL('Parcours','Journey','المسار')+'</b><em>'+best+'/'+N+'</em>';
  if(hp&&hp.parentNode===side&&hp.previousSibling!==h)side.insertBefore(hp,h.nextSibling);
  dots()}finally{busy=false}}
function dots(){const car=$('#sfCar'),d=document.querySelector('#sfHub .hd');if(!car||!d)return;const n=car.children.length;if(n<2){d.innerHTML='';return}
  const w=car.firstElementChild?car.firstElementChild.getBoundingClientRect().width+10:1,i=Math.min(n-1,Math.round(car.scrollLeft/w));
  d.innerHTML=[...Array(n)].map((_,k)=>'<i'+(k===i?' class="on"':'')+'></i>').join('')}
function watch(){const side=document.querySelector('#lobby .side');if(!side)return;new MutationObserver(()=>{if(!busy)setTimeout(hub,0)}).observe(side,{childList:true});hub()}
setTimeout(()=>{try{watch()}catch(e){}},900);
{const _sm=setMode;setMode=function(id){_sm(id);try{setTimeout(hub,0)}catch(e){}}}
{const _sl=setLang;setLang=function(l,sv){_sl(l,sv);try{setTimeout(hub,0)}catch(e){}}}
/* ---------- fin de partie : prochains objectifs + REJOUER mis en avant ---------- */
const GR=[[10,'🥉',['Bronze','Bronze','برونز']],[30,'🥈',['Argent','Silver','فضة']],[60,'🥇',['Or','Gold','ذهب']],[100,'💎',['Diamant','Diamond','ألماس']],[150,'👑',['Légende','Legend','أسطورة']]];
function goals(){const g=[],st=(()=>{let s=0;const c=stats.cupStars||{};for(const k in c)s+=c[k]|0;return s})();
  if(stats.lvlTo&&stats.xp!=null){const need=Math.max(0,(stats.lvlTo|0)-(stats.xp|0)),span=Math.max(1,(stats.lvlTo|0)-(stats.lvlFrom|0));
    g.push({i:'⬆️',t:SL('Niveau '+((stats.level|0)+1)+' : encore '+need+' XP','Level '+((stats.level|0)+1)+': '+need+' XP to go','المستوى '+((stats.level|0)+1)+': باقي '+need+' XP'),p:1-need/span})}
  const d=document.querySelector('#sfDay .dc');if(d&&!d.classList.contains('ok')){const b=d.querySelector('b');if(b)g.push({i:'🎯',t:SL('Défi du jour : ','Daily: ','تحدّي اليوم: ')+b.textContent+' (+400 XP)',p:.5})}
  const nx=GR.find(x=>st<x[0]);if(nx&&st>0)g.push({i:nx[1],t:SL('Encore '+(nx[0]-st)+' ★ pour l’insigne '+nx[2][0],(nx[0]-st)+' ★ to the '+nx[2][1]+' badge','باقي '+(nx[0]-st)+' ★ لشارة '+nx[2][2]),p:st/nx[0]});
  const w=stats.wins|0;if(w<10)g.push({i:'🦁',t:SL('Encore '+(10-w)+' Top 1 pour « Lion de Carthage »',(10-w)+' Top 1 to “Lion of Carthage”','باقي '+(10-w)+' توب 1 لـ«أسد قرطاج»'),p:w/10});
  return g.sort((a,b)=>b.p-a.p).slice(0,2)}
{const _f=finish;finish=function(){_f.apply(this,arguments);try{if(MDcur.nostat)return;
  setTimeout(()=>{try{const g=goals();if(!g.length)return;let el=$('#sfEndPlus');if(!el)return;const old=el.querySelector('.sfGoal');if(old)old.remove();
    el.insertAdjacentHTML('afterbegin','<div class="sfGoal"><small>'+SL('Prochains objectifs','Next goals','الأهداف الجاية')+'</small>'+g.map(x=>'<div class="gl"><span>'+x.i+'</span><b>'+esc(x.t)+'</b><i style="width:'+Math.round(Math.max(.04,Math.min(1,x.p))*100)+'%"></i></div>').join('')+'</div>');
    const a=$('#again');if(a){a.classList.add('sfAgain');a.dataset.sfl=SL('Encore une partie !','One more match!','طرح آخر!')}}catch(e){}},1600)}catch(e){}}}
}
