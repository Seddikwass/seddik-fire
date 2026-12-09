/* ===== v2.76 — Classement de la semaine (ligues ajoutées en 2.78) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const NAMES=['Zied','Amine_tn','Yassine07','Sarra.K','Hamza','Mehdi_93','Rania','Oussema','Skander','Nour','Aziz_DZ','Khalil','Ines','Bilel','Selim','Wassim','Malek','Fares_gb','Lina','Achraf','Youssef','Mariem','Houssem','Ghassen','Chaima','Seif_ks','Hedi','Sami','Imen'];
const DIV=[['🥉','Bronze','Bronze','برونز'],['🥈','Argent','Silver','فضة'],['🥇','Or','Gold','ذهب'],['💠','Platine','Platinum','بلاتين'],['💎','Diamant','Diamond','ألماس'],['👑','Maître','Master','سيّد']];
const dv=()=>Math.max(0,Math.min(DIV.length-1,stats.div|0)),DN=i=>SL(DIV[i][1],DIV[i][2],DIV[i][3]);
const wk=d=>{const t=new Date(d.getFullYear(),d.getMonth(),d.getDate());const day=(t.getDay()+6)%7;t.setDate(t.getDate()-day);return t};
const wkKey=d=>{const t=wk(d);return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()};
const rnd=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return ((h>>>0)%100000)/100000};
function bots(key,now,d){const st=wk(now),f=Math.min(1,Math.max(0,(now-st)/(7*864e5))),mul=.6+(d==null?dv():d)*.3;
  return NAMES.map((n,i)=>{const r=rnd(key+n),top=Math.round((900+Math.pow(r,1.8)*14000)*mul),p=Math.pow(f,.85+rnd(n+key+'p')*.4);return{n,s:Math.round(top*p+rnd(key+n+Math.floor(f*40))*120*f)}})}
function lb(){const now=new Date(),key=wkKey(now);stats.lb=stats.lb||{w:key,pts:0};
  if(stats.lb.w!==key){/* fin de semaine : on calcule la place finale et on prépare la récompense */
    const old=stats.lb,end=new Date(wk(now).getTime()-1),list=bots(old.w,end,dv()).concat([{n:'__me',s:old.pts|0}]).sort((a,b)=>b.s-a.s),rk=list.findIndex(x=>x.n==='__me')+1;
    if((old.pts|0)>0){const d0=dv(),d1=rk<=5?Math.min(DIV.length-1,d0+1):rk>=21?Math.max(0,d0-1):d0;stats.div=d1;stats.lbRew={rank:rk,ch:rk===1?3:rk<=3?2:rk<=10?1:0,mv:d1-d0}}stats.lb={w:key,pts:0};saveStats()}
  const list=bots(key,now).concat([{n:'__me',s:stats.lb.pts|0}]).sort((a,b)=>b.s-a.s);return{list,rank:list.findIndex(x=>x.n==='__me')+1}}
const left=()=>{const n=new Date(),e=new Date(wk(n).getTime()+7*864e5),s=(e-n)/1000,d=Math.floor(s/86400),h=Math.floor(s%86400/3600);return d>0?d+' j '+h+' h':h+' h '+Math.floor(s%3600/60)+' min'};
function lbBtn(){const side=document.querySelector('#lobby .side');if(!side)return;let b=$('#sfLb');const L=lb();
  if(!b){b=document.createElement('button');b.id='sfLb';b.type='button';const c=$('#sfColl');if(c&&c.parentNode===side)side.insertBefore(b,c);else side.appendChild(b);b.addEventListener('click',openLb)}
  const rw=stats.lbRew;b.classList.toggle('rw',!!rw);
  b.innerHTML='<span>'+DIV[dv()][0]+'</span><b>'+SL('Ligue ','League ','دوري ')+DN(dv())+'</b><em>'+(rw?'🎁':'#'+L.rank)+'</em>'}
function openLb(){let m=$('#sfLbM');if(m)m.remove();const L=lb(),me=stats.name||(player&&player.name)||SL('Toi','You','إنت'),rw=stats.lbRew;
  m=document.createElement('div');m.id='sfLbM';m.setAttribute('role','dialog');
  const row=(x,i)=>'<div class="lr'+(x.n==='__me'?' me':'')+(i<3?' t'+i:'')+'"><span>'+(i<3?['🥇','🥈','🥉'][i]:i+1)+'</span><b>'+esc(x.n==='__me'?me:x.n)+'</b><em>'+x.s.toLocaleString()+'</em></div>';
  let rows='',pv=-1;L.list.forEach((x,i)=>{if(i<10||Math.abs(i-(L.rank-1))<=1){rows+=(pv>=0&&i>pv+1?'<div class="ld">…</div>':'')+row(x,i);pv=i}});
  const ahead=L.rank>1?L.list[L.rank-2]:null,gap=ahead?ahead.s-(stats.lb.pts|0)+1:0;
  m.innerHTML='<div class="lp"><div class="lh"><b>'+DIV[dv()][0]+' '+SL('Ligue ','League ','دوري ')+DN(dv())+'</b><button class="lx" aria-label="OK">✕</button></div>'
   +(rw?'<div class="lrw"><b>'+SL('Semaine terminée : tu as fini','Week over: you finished','الأسبوع وفى: كمّلت')+' #'+rw.rank+'</b>'+(rw.mv>0?'<em class="up">⬆️ '+SL('Promu en ligue ','Promoted to ','طلعت لدوري ')+DN(dv())+'</em>':rw.mv<0?'<em class="dn">⬇️ '+SL('Redescendu en ligue ','Relegated to ','هبطت لدوري ')+DN(dv())+'</em>':'')+(rw.ch?'<button type="button">🎁 '+SL('Récupérer '+rw.ch+' coffre'+(rw.ch>1?'s':''),'Claim '+rw.ch+' chest'+(rw.ch>1?'s':''),'خوذ '+rw.ch+' صناديق')+'</button>':'<button type="button">OK</button>')+'</div>':'')
   +'<div class="li"><span>⏳ '+SL('Fin dans','Ends in','يوفى بعد')+' '+left()+'</span><span>'+SL('Tes points','Your points','نقاطك')+' : <b>'+(stats.lb.pts|0).toLocaleString()+'</b></span></div>'
   +(ahead?'<p class="lg">'+SL('Encore '+gap.toLocaleString()+' pts pour dépasser '+esc(ahead.n),gap.toLocaleString()+' pts to pass '+esc(ahead.n),'باقي '+gap+' نقطة باش تفوت '+esc(ahead.n))+'</p>':'<p class="lg">👑 '+SL('Tu es en tête !','You are on top!','إنت الأول!')+'</p>')
   +'<div class="ll">'+rows+'</div><p class="lf">'+SL('Dimanche soir : Top 5 = montée de ligue · 21e et plus = descente. Coffres : 1er = 3 · Top 3 = 2 · Top 10 = 1. Plus la ligue est haute, plus les rivaux sont forts.','Sunday night: Top 5 = promotion · 21st and below = relegation. Chests: 1st = 3 · Top 3 = 2 · Top 10 = 1. Higher leagues have stronger rivals.','نهار الأحد: توب 5 = طلوع · من 21 لتحت = هبوط. الصناديق: الأول = 3 · توب 3 = 2 · توب 10 = 1.')+'</p></div>';
  document.body.appendChild(m);const close=()=>{m.remove();lbBtn()};m.addEventListener('click',e=>{if(e.target===m)close()});m.querySelector('.lx').addEventListener('click',close);
  const cb=m.querySelector('.lrw button');if(cb)cb.addEventListener('click',()=>{const r=stats.lbRew;if(r&&r.ch)stats.pendCh=(stats.pendCh|0)+r.ch;stats.lbRew=null;saveStats();close();try{setMode(stats.mode)}catch(e){}})}
{const _sm=setMode;setMode=function(id){_sm(id);try{lbBtn()}catch(e){}}}
{const _sl=setLang;setLang=function(l,sv){_sl(l,sv);try{lbBtn()}catch(e){}}}
setTimeout(()=>{try{lbBtn()}catch(e){}},600);
{const _f=finish;finish=function(){_f.apply(this,arguments);try{if(MDcur.nostat)return;const before=lb().rank,g=Math.max(0,+stats.lastXp||0);stats.lb.pts=(stats.lb.pts|0)+g;saveStats();const after=lb().rank;
  const h='<p class="eb lbx">🏆 '+SL('Classement de la semaine','Weekly ranking','ترتيب الأسبوع')+' : '+(after<before?'#'+before+' → <b>#'+after+'</b> (+'+(before-after)+')':'<b>#'+after+'</b>')+' · +'+g.toLocaleString()+' pts</p>';
  let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const m=$('#endMsg');m.parentNode.insertBefore(el,m.nextSibling)}el.insertAdjacentHTML('beforeend',h)}catch(e){console.error(e)}}}
}
