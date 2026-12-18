/* ===== v3.54 — Missions d'histoire : 3 missions par chapitre ; les réussir débloque le chapitre suivant ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const th=()=>{try{return mapTheme()}catch(e){return''}};
/* m : bilan de la partie ; a : cumul du chapitre */
const MS=[
 [{t:['Survis 3 minutes','Survive 3 minutes'],ok:m=>m.time>=180},{t:['Élimine 1 ennemi','Eliminate 1 enemy'],ok:m=>m.kills>=1},{t:['Termine dans le top 10','Finish in the top 10'],ok:m=>m.rank<=10}],
 [{t:['Entre dans 3 ksour ou maisons de la médina','Enter 3 ksour or medina houses'],ok:m=>m.ksar>=3},{t:['Élimine 3 ennemis en une partie','Eliminate 3 enemies in one match'],ok:m=>m.kills>=3},{t:['Joue une partie à Djerba','Play a match on Djerba'],ok:m=>m.map==='djerba'}],
 [{t:['Termine top 5 au désert','Finish top 5 in the desert'],ok:m=>m.desert&&m.rank<=5},{t:['Roule 1 km en véhicule','Drive 1 km in a vehicle'],ok:(m,a)=>a.km>=1},{t:['Survis 6 minutes','Survive 6 minutes'],ok:m=>m.time>=360}],
 [{t:['Trouve une relique de Carthage','Find a Carthage relic'],ok:m=>m.relic>=1},{t:['Entre dans un siège d\'entreprise','Enter a company headquarters'],ok:m=>m.co>=1},{t:['Élimine 10 ennemis (cumul)','Eliminate 10 enemies (total)'],ok:(m,a)=>a.k>=10}],
 [{t:['Gagne une partie','Win a match'],ok:m=>m.win},{t:['Élimine 5 ennemis en une partie','Eliminate 5 enemies in one match'],ok:m=>m.kills>=5},{t:['Atteins le rang Couronne d\'Hannibal','Reach Hannibal\'s Crown rank'],ok:m=>(stats.rp|0)>=2600}]];
const L2=a=>LANG==='fr'?a[0]:a[1];
function st(){let s=stats.smis;if(!s||typeof s!=='object'){s=stats.smis={done:{},acc:{}}}s.done=s.done||{};s.acc=s.acc||{};return s}
function isDone(c,i){return !!st().done[c+'_'+i]}
function allDone(c){return MS[c].every((_,i)=>isDone(c,i))}
function html(c){if(!MS[c])return'';let h='<ul class="sfMs">';MS[c].forEach((m,i)=>{h+='<li class="'+(isDone(c,i)?'ok':'')+'">'+(isDone(c,i)?'✅ ':'⬜ ')+L2(m.t)+'</li>'});return h+'</ul>'}
function line(c){if(!MS[c])return'';return '<em class="sfMl">'+MS[c].map((m,i)=>(isDone(c,i)?'✅ ':'⬜ ')+L2(m.t)).join(' · ')+'</em>'}
self.SFMIS={html,line,MS,isDone};
/* suivi pendant la partie */
const T={on:false};
function reset(){T.on=true;T.ksar=new Set();T.co=new Set();T.km=0;T.lx=null;T.ly=null;T.relic0=stats.relics|0;T.said={}}
try{const _s=startMatch;startMatch=function(){const r=_s.apply(this,arguments);try{reset()}catch(e){}return r}}catch(e){}
function curCh(){try{return self.SFCHAP.chap()}catch(e){return 0}}
function live(){const c=curCh(),m=snap(false),a=st().acc[c]||{k:0,km:0},aa={k:a.k+m.kills,km:a.km+m.km};
  MS[c].forEach((ms,i)=>{if(isDone(c,i)||T.said[i])return;let ok=false;try{ok=ms.ok(m,aa)}catch(e){}if(ok&&ms.liveOk!==false&&!/top|Termine|Gagne|Win|Finish/.test(ms.t[0])){T.said[i]=1;sysFeed('🎯 '+SL('Mission en bonne voie : ','Mission on track: ','مهمّة: ')+L2(ms.t),3,'tip')}})}
function snap(end){const p=player,win=end&&p&&p.alive;return{win:!!win,rank:win?1:(p&&p.rank)||99,kills:(p&&p.kills)|0,time:p?(p.alive?matchT:(p.deathT||matchT)):0,map:MAP&&MAP.id,desert:th()==='desert',ksar:T.ksar?T.ksar.size:0,co:T.co?T.co.size:0,km:(T.km||0)/1000,relic:(stats.relics|0)-(T.relic0|0)}}
let acc=0;
try{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{if(T.on&&game.mode==='play'&&player&&player.alive&&!player.inPlane){
  const b=bldAt(player.x,player.y);if(b&&/^(ksar|med)/.test(b.st||''))T.ksar.add(b);if(b&&b._co)T.co.add(b);
  if(player.veh){if(T.lx!=null){const d=Math.hypot(player.x-T.lx,player.y-T.ly);if(d<200)T.km+=d/10}T.lx=player.x;T.ly=player.y}else T.lx=null;
  acc+=dt;if(acc>2){acc=0;live()}}}catch(e){}return r}}catch(e){}
/* bilan à la fin */
try{const _f=finish;finish=function(){const r=_f.apply(this,arguments);try{if(!T.on)return r;T.on=false;const c=curCh(),s=st(),m=snap(true);const a=s.acc[c]=s.acc[c]||{k:0,km:0};a.k+=m.kills;a.km+=m.km;
  const got=[];MS[c].forEach((ms,i)=>{if(isDone(c,i))return;let ok=false;try{ok=ms.ok(m,a)}catch(e){}if(ok){s.done[c+'_'+i]=1;got.push(L2(ms.t))}});
  let unl='';if(allDone(c)&&c<4&&(stats.chUnl|0)<c+1){stats.chUnl=c+1;unl=SL('📜 Chapitre '+(c+2)+' débloqué : '+L2(self.SFCHAP.CH[c+1].t)+' !','📜 Chapter '+(c+2)+' unlocked: '+L2(self.SFCHAP.CH[c+1].t)+'!')}
  try{saveStats()}catch(e){}
  if(got.length||unl){const box=document.querySelector('#end .endbox');if(box){let el=document.getElementById('sfMisEnd');if(!el){el=document.createElement('div');el.id='sfMisEnd';const ref=document.getElementById('endMiss');ref?ref.parentNode.insertBefore(el,ref):box.appendChild(el)}
    el.innerHTML=got.map(t=>'<span>✅ '+SL('Mission d\'histoire : ','Story mission: ')+t+'</span>').join('')+(unl?'<b>'+unl+'</b>':'')}}
  else{const el=document.getElementById('sfMisEnd');if(el)el.innerHTML=''}}catch(e){}return r}}catch(e){}
}
