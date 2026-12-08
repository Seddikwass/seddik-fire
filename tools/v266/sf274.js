/* ===== v2.74 — Collection, défi entre amis ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const stars=()=>{let s=0;const c=stats.cupStars||{};for(const k in c)s+=c[k]|0;return s};
const GR=[[0,'🪖'],[10,'🥉'],[30,'🥈'],[60,'🥇'],[100,'💎'],[150,'👑']];
function coll(){const N=STAGES.length,ti=(stats.sfTitles||['rec']).length,bm=Object.keys(stats.bossM||{}).length,st=stars(),gr=GR.filter(g=>st>=g[0]).length,
  cb=Math.min(stats.cupBest|0,N),wins=stats.wins|0;
  const parts=[[ti,14],[bm,5],[st,N*3],[gr,6],[cb,N],[Math.min(wins,25),25]];let a=0;for(const[p,q]of parts)a+=p/q;
  return{ti,bm,st,gr,cb,N,pct:Math.round(a/parts.length*100)}}
function collBtn(){const side=document.querySelector('#lobby .side');if(!side)return;let b=$('#sfColl');const c=coll();
  if(!b){b=document.createElement('button');b.id='sfColl';b.type='button';const d=$('#sfDay');if(d&&d.parentNode===side)side.insertBefore(b,d.nextSibling);else side.appendChild(b);b.addEventListener('click',openColl)}
  b.innerHTML='<span>🏅</span><b>'+SL('Ma collection','My collection','مجموعتي')+'</b><em>'+c.pct+'%</em><i style="width:'+c.pct+'%"></i>'}
function openColl(){let m=$('#sfCollM');if(m)m.remove();const c=coll();m=document.createElement('div');m.id='sfCollM';m.setAttribute('role','dialog');
  const row=(ic,l,v,q)=>'<div class="cr"><span>'+ic+'</span><b>'+l+'</b><em>'+v+(q?'<small>/'+q+'</small>':'')+'</em>'+(q?'<i style="width:'+Math.min(100,Math.round(v/q*100))+'%"></i>':'')+'</div>';
  const fmtR=r=>r&&r<99?'#'+r:'—';
  let h='<div class="cp"><div class="ch"><b>🏅 '+SL('Ma collection','My collection','مجموعتي')+'</b><button class="cx" aria-label="OK">✕</button></div>'
   +'<div class="cg"><div class="cring" style="--p:'+c.pct+'"><b>'+c.pct+'%</b><small>'+SL('complété','complete','مكتمل')+'</small></div></div>'
   +'<h4>'+SL('Trophées','Trophies','الجوائز')+'</h4>'
   +row('🎖️',SL('Titres','Titles','الألقاب'),c.ti,14)+row('👑',SL('Couronnes de boss','Boss crowns','تيجان الزعماء'),c.bm,5)
   +row('★',SL('Étoiles du Parcours','Journey stars','نجوم المسار'),c.st,c.N*3)+row(GR[c.gr-1][1],SL('Insignes','Badges','الشارات'),c.gr,6)
   +row('🗺️',SL('Étapes réussies','Stages cleared','مراحل مربوحة'),c.cb,c.N)
   +'<h4>'+SL('Records','Records','الأرقام القياسية')+'</h4><div class="rg">'
   +[['🏆',SL('Top 1','Top 1','توب 1'),stats.wins|0],['💀',SL('Meilleur score','Best kills','أحسن قتل'),stats.best|0],['📈',SL('Meilleur rang','Best rank','أحسن ترتيب'),fmtR(stats.bestRank)],
     ['🎮',SL('Parties','Matches','طروح'),stats.games|0],['🎁',SL('Coffres','Chests','صناديق'),stats.chests|0],['⚔️',SL('Vengeances','Revenges','انتقامات'),stats.nemWon|0]]
     .map(r=>'<div><span>'+r[0]+'</span><b>'+r[2]+'</b><small>'+r[1]+'</small></div>').join('')+'</div></div>';
  m.innerHTML=h;document.body.appendChild(m);const close=()=>m.remove();m.addEventListener('click',e=>{if(e.target===m)close()});m.querySelector('.cx').addEventListener('click',close)}
{const _sm=setMode;setMode=function(id){_sm(id);try{collBtn()}catch(e){}}}
{const _sl=setLang;setLang=function(l,sv){_sl(l,sv);try{collBtn()}catch(e){}}}
setTimeout(()=>{try{collBtn()}catch(e){}},550);
/* ---------- défi entre amis : lien ?defi=… ---------- */
const enc=o=>{try{return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/,'').replace(/\+/g,'-').replace(/\//g,'_')}catch(e){return ''}};
const dec=s=>{try{s=s.replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(escape(atob(s))))}catch(e){return null}};
let DEFI=null;try{const q=new URLSearchParams(location.search).get('defi');if(q){const d=dec(q);if(d&&typeof d.n==='string'&&d.n.length<40&&(d.k|0)>=0&&(d.r|0)>0){DEFI={n:d.n.slice(0,24),k:d.k|0,r:d.r|0,s:(d.s|0)>=0&&(d.s|0)<STAGES.length?d.s|0:-1}}}}catch(e){}
function defiBanner(){if(!DEFI)return;const side=document.querySelector('#lobby .side');if(!side||$('#sfDefi'))return;const d=DEFI,el=document.createElement('div');el.id='sfDefi';
  el.innerHTML='<span>⚔️</span><div><small>'+SL('Défi reçu','Challenge received','تحدّي جاك')+'</small><b>'+esc(d.n)+' '+SL('te défie','challenges you','يتحدّاك')+'</b><i>'+(d.r===1?'Top 1':'#'+d.r)+' · '+d.k+' '+SL('élim.','kills','قتلات')+(d.s>=0?' · '+SL('Étape','Stage','مرحلة')+' '+(d.s+1):'')+'</i></div>'
   +'<button type="button">'+SL('Relever','Accept','قبول')+'</button>';
  side.insertBefore(el,side.firstChild);el.querySelector('button').addEventListener('click',()=>{if(d.s>=0&&d.s<=Math.min(stats.cupBest|0,STAGES.length-1)){stats.stage=d.s;saveStats();setMode('cup')}const p=$('#play');if(p)p.click()})}
setTimeout(()=>{try{defiBanner()}catch(e){}},700);
{const _f=finish;finish=function(){const win=!!(player&&player.alive),r={n:(player&&player.name||'').slice(0,24),k:player?player.kills|0:0,r:win?1:(player&&player.rank|0)||0,s:stats.mode==='cup'?stats.stage|0:-1};
  _f();try{if(MDcur.nostat||!r.r)return;let h='';
    if(DEFI){const beat=r.r<DEFI.r||(r.r===DEFI.r&&r.k>DEFI.k);h+='<p class="eb '+(beat?'gold':'')+'">⚔️ '+(beat?SL('Défi relevé ! Tu bats '+DEFI.n,'Challenge beaten! You beat '+DEFI.n,'ربحت التحدّي! غلبت '+DEFI.n):SL('Pas encore : '+DEFI.n+' reste devant','Not yet: '+DEFI.n+' is still ahead',DEFI.n+' مازال قدّامك'))+'</p>';if(beat)DEFI=null}
    h+='<button class="sfDefiB" type="button">⚔️ '+SL('Défier un ami','Challenge a friend','تحدّى صاحبك')+'</button>';
    let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const m=$('#endMsg');m.parentNode.insertBefore(el,m.nextSibling)}
    el.insertAdjacentHTML('beforeend',h);const b=el.querySelector('.sfDefiB:last-of-type');
    b.addEventListener('click',async()=>{const url=location.origin+location.pathname+'?defi='+enc(r);
      const txt=SL('Je te défie sur Seddik Fire : ','I challenge you on Seddik Fire: ','نتحدّاك في صدّيق فاير: ')+(r.r===1?'Top 1':'#'+r.r)+', '+r.k+' '+SL('élim.','kills','قتلات')+'. '+SL('Bats-moi !','Beat me!','اغلبني!');
      try{if(navigator.share){await navigator.share({title:'Seddik Fire',text:txt,url});return}}catch(e){return}
      try{await navigator.clipboard.writeText(txt+' '+url);b.textContent='✓ '+SL('Lien copié','Link copied','الرابط تنسخ')}catch(e){prompt(SL('Copie ce lien','Copy this link','انسخ الرابط'),url)}})}catch(e){console.error(e)}}}
}
