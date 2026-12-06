/* ===== v2.66 — Parcours illustré, étoiles et motivation ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const CH=[['Recrue','Recruit','مجنّد'],['Soldat','Soldier','جندي'],['Vétéran','Veteran','محارب'],['Élite','Elite','نخبة'],['Légende','Legend','أسطورة']];
const CHI=['🪖','🎖️','⚔️','💀','👑'];
const QUOTES=[
 ['Chaque légende a commencé à l’étape 1.','Every legend started at stage 1.','كل أسطورة بدأت من المرحلة 1.'],
 ['Le feu ne recule pas. Toi non plus.','Fire never backs down. Neither do you.','النار ما ترجعش لتالي. وانت زادة.'],
 ['Un soldat qui se relève est déjà plus fort.','A soldier who gets back up is already stronger.','الجندي اللي يقوم من جديد أقوى.'],
 ['Le Top 1 se gagne une décision à la fois.','Top 1 is won one decision at a time.','التوب 1 يتربح بقرار بعد قرار.'],
 ['La zone se referme. Ton destin s’ouvre.','The zone closes. Your destiny opens.','المنطقة تتسكّر، ومستقبلك يتحل.'],
 ['L’île de Seddik attend son champion.','Seddik Island awaits its champion.','جزيرة صدّيق تستنّى بطلها.'],
 ['Patience, couverture, précision : la victoire suit.','Patience, cover, precision: victory follows.','صبر، تغطية، دقة: والربح يجي.']];
const q=()=>{const x=QUOTES[Math.floor(Math.random()*QUOTES.length)];return SL(x[0],x[1],x[2])};
const starsOf=i=>(stats.cupStars&&stats.cupStars[i])|0;
const totStars=()=>{let s=0;for(let i=0;i<STAGES.length;i++)s+=starsOf(i);return s};
const starStr=n=>'<i class="st'+(n>=1?' on':'')+'">★</i><i class="st'+(n>=2?' on':'')+'">★</i><i class="st'+(n>=3?' on':'')+'">★</i>';
let CHSEL=-1,SEL=-1;
function fanfare(big){try{initAudio();const N=big?[523,659,784,1047,1319]:[523,659,784];N.forEach((f,i)=>setTimeout(()=>blip(f,.12,.22,'triangle'),i*95))}catch(e){}}
/* ---------- carte du Parcours ---------- */
cupGrid=function(){const box=$('#cupGrid');if(!box)return;const on=stats.mode==='cup';box.hidden=!on;if(!on)return;
  const N=STAGES.length,best=Math.min(stats.cupBest|0,N),cur=Math.min(stats.stage|0,N-1),nch=Math.ceil(N/10);
  if(CHSEL<0||CHSEL>=nch)CHSEL=Math.floor(cur/10);if(SEL<0)SEL=cur;
  const ts=totStars(),pct=Math.round(best/N*100);
  let h='<div class="sfp-head"><div><span class="lbl">'+SL('Parcours de Seddik','Seddik Journey','مسار صدّيق')+'</span><b>'+best+'<small>/'+N+'</small></b></div>'
   +'<div class="sfp-stars"><i>★</i> '+ts+'<small>/'+N*3+'</small></div></div>'
   +'<div class="sfp-bar"><i style="width:'+pct+'%"></i><span>'+pct+'%</span></div>'
   +'<div class="sfp-tabs" role="tablist">';
  for(let c=0;c<nch;c++){const lk=c*10>best,nm=CH[c]||CH[CH.length-1];
    h+='<button class="sfp-tab'+(c===CHSEL?' on':'')+(lk?' lk':'')+'" data-c="'+c+'" role="tab" aria-selected="'+(c===CHSEL)+'">'+(lk?'🔒':CHI[c]||'⭐')+'<span>'+SL(nm[0],nm[1],nm[2])+'</span></button>'}
  h+='</div>';
  const a=CHSEL*10,b=Math.min(N,a+10),XS=[18,50,82,50,18,50,82,50,18,50],RH=62,H=(b-a)*RH+16;
  let pts=[],nodes='';
  for(let i=a;i<b;i++){const k=i-a,x=XS[k%XS.length],y=k*RH+34;pts.push([x,y]);
    const lk=i>best,done=i<best,boss=(i+1)%10===0,rw=!!CUPRW[i+1],t=STAGES[i];
    nodes+='<button class="sfp-n'+(lk?' lk':'')+(done?' ok':'')+(i===cur?' cur':'')+(boss?' boss':'')+(i===SEL?' sel':'')+'" data-i="'+i+'" style="left:'+x+'%;top:'+y+'px" title="'+escH(t.n)+'"'+(lk?' aria-disabled="true"':'')+'>'
      +'<span class="num">'+(lk&&!boss?'🔒':boss?(i===N-1?'🔥':'👑'):(i+1))+'</span>'
      +(rw?'<span class="gift">🎁</span>':'')
      +(done?'<span class="stars">'+starStr(starsOf(i))+'</span>':'')
      +(i===cur&&!lk?'<span class="you">'+SL('ICI','HERE','هنا')+'</span>':'')+'</button>'}
  let path='';for(let k=1;k<pts.length;k++){const[p0,p1]=[pts[k-1],pts[k]],i=a+k,ok=i<=best;path+='<line x1="'+p0[0]+'%" y1="'+p0[1]+'" x2="'+p1[0]+'%" y2="'+p1[1]+'" class="'+(ok?'ok':'')+'"/>'}
  h+='<div class="sfp-map" style="height:'+H+'px"><svg aria-hidden="true">'+path+'</svg>'+nodes+'</div>';
  const s=STAGES[SEL],lkS=SEL>best,rwS=CUPRW[SEL+1];
  h+='<div class="sfp-det'+(lkS?' lk':'')+'"><div class="r1"><span class="no">'+SL('Étape','Stage','مرحلة')+' '+(SEL+1)+'</span><span class="df d'+Math.floor(SEL/10)+'">'+esc(trS(s.difficulty))+'</span></div>'
   +'<b class="nm">'+esc(s.n)+'</b>'
   +'<div class="meta"><span>🗺️ '+esc((MAPS[s.map]||MAPS.seddik).n)+'</span><span>👥 '+s.np+'</span><span>☠️ '+SL('Menace','Threat','خطر')+' '+s.threat+'</span></div>'
   +'<div class="thr"><i style="width:'+Math.min(100,s.threat)+'%"></i></div>'
   +(rwS?'<p class="rw">🎁 '+SL('Récompense','Reward','جائزة')+' : <b>'+esc(trS(rwS))+'</b></p>':'')
   +(SEL<best?'<p class="got">'+starStr(starsOf(SEL))+' <small>'+SL('3 ★ = victoire avec 6 élim.','3 ★ = win with 6 kills','3 ★ = ربح مع 6 قتلات')+'</small></p>':'')
   +(lkS?'<p class="lkt">🔒 '+SL('Gagnez l’étape '+best+' pour la débloquer.','Win stage '+best+' to unlock it.','اربح المرحلة '+best+' باش تتفتح.')+'</p>'
        :'<button class="sfp-go">'+SL('Jouer cette étape','Play this stage','العب المرحلة هذي')+' ▶</button>')+'</div>';
  // prochaine récompense
  let nx=-1;for(let i=best+1;i<=N;i++)if(CUPRW[i]){nx=i;break}
  if(nx>0)h+='<small class="czn sfp-next">🎯 '+SL('Prochaine récompense dans '+(nx-best)+' étape'+(nx-best>1?'s':'')+' : ','Next reward in '+(nx-best)+' stage'+(nx-best>1?'s':'')+': ','الجائزة الجاية بعد '+(nx-best)+' مراحل: ')+'<b>'+esc(trS(CUPRW[nx]))+'</b></small>';
  box.innerHTML=h;
  box.querySelectorAll('.sfp-tab:not(.lk)').forEach(x=>x.addEventListener('click',()=>{CHSEL=+x.dataset.c;SEL=Math.min(Math.max(CHSEL*10,0),best,N-1);if(SEL<CHSEL*10)SEL=CHSEL*10;cupGrid()}));
  box.querySelectorAll('.sfp-n').forEach(x=>x.addEventListener('click',()=>{SEL=+x.dataset.i;if(SEL<=best){stats.stage=SEL;const sm=STAGES[SEL].map;saveStats();try{blip(660,.05,.15)}catch(e){}setMode('cup');if(MAPS[sm]&&sm!==stats.map)try{setMap(sm)}catch(_){}}else cupGrid()}));
  const go=box.querySelector('.sfp-go');if(go)go.addEventListener('click',()=>{stats.stage=SEL;saveStats();const sm=STAGES[SEL].map;setMode('cup');if(MAPS[sm]&&sm!==stats.map)try{setMap(sm)}catch(_){}const p=$('#play');if(p)setTimeout(()=>p.click(),60)})};
/* ---------- bandeau motivation au lobby ---------- */
function lobbyHype(){const go=document.querySelector('#lobby .side');if(!go)return;let el=$('#sfHypeL');if(!el){el=document.createElement('div');el.id='sfHypeL';go.insertBefore(el,go.firstChild)}
  const N=STAGES.length,best=Math.min(stats.cupBest|0,N),cur=Math.min(stats.stage|0,N-1),w=stats.wins|0;
  let h='<div class="hq">“'+esc(q())+'”</div><div class="hr">';
  h+='<button class="hc cup" data-go="cup"><small>'+SL('Parcours','Journey','المسار')+'</small><b>'+(best>=N?'🏆 '+N+'/'+N:SL('Étape','Stage','مرحلة')+' '+(cur+1))+'</b><i style="width:'+Math.round(best/N*100)+'%"></i></button>';
  h+='<div class="hc"><small>Top 1</small><b>🏆 '+w+'</b></div>';
  h+='<div class="hc"><small>'+SL('Étoiles','Stars','نجوم')+'</small><b>★ '+totStars()+'</b></div></div>';
  el.innerHTML=h;const c=el.querySelector('[data-go]');if(c)c.addEventListener('click',()=>{setMode('cup');const g=$('#cupGrid');if(g)g.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'center'})})}
{const _sm=setMode;setMode=function(id){_sm(id);try{lobbyHype()}catch(e){}}}
{const _sl=setLang;setLang=function(l,sv){_sl(l,sv);try{lobbyHype();cupGrid()}catch(e){}}}
setTimeout(()=>{try{lobbyHype()}catch(e){}},300);
setInterval(()=>{try{if(game.mode==='lobby'){const el=$('#sfHypeL .hq');if(el&&!document.hidden){el.classList.remove('in');void el.offsetWidth;el.textContent='“'+q()+'”';el.classList.add('in')}}}catch(e){}},9000);
/* ---------- annonces en jeu ---------- */
let HY=null,HYT=0,MS={};
function hype(big,small,cls,ms){let el=$('#sfHype');if(!el){el=document.createElement('div');el.id='sfHype';el.setAttribute('aria-live','polite');document.body.appendChild(el)}
  el.className='';void el.offsetWidth;el.innerHTML='<b>'+esc(big)+'</b>'+(small?'<small>'+esc(small)+'</small>':'');el.className='on '+(cls||'');clearTimeout(HYT);HYT=setTimeout(()=>{el.className=''},ms||1900)}
{const _k=kill;kill=function(t,src,wn){const was=t&&t.alive;_k(t,src,wn);try{if(MS.p!==player)MS={p:player};if(!player||game.mode!=='play'||!was)return;
  if(src===player&&t!==player){const n=player.ksN|0;
    if(player.kills===1&&!MS.fb){MS.fb=1;hype(SL('Premier sang','First blood','أول دم'),SL('Le combat commence','The fight is on','المعركة بدات'),'fb')}
    else if(n>=2){const L=n===2?['Double kill','Double kill','قتل مزدوج']:n===3?['Triple kill','Triple kill','قتل ثلاثي']:n===4?['Quadra kill','Quadra kill','رباعي']:['Inarrêtable','Unstoppable','ما يتوقفش'];
      hype(SL(L[0],L[1],L[2]),SL('Série de '+n,'Streak of '+n,'سلسلة '+n),'ks k'+Math.min(n,5));if(n>=3){buzz(60);fanfare(n>=5)}}}
  if(player.alive&&!MDcur.team){const A=alive;for(const m of[10,5,3,2])if(A<=m&&!MS['t'+m]&&A>1){MS['t'+m]=1;for(const z of[10,5,3,2])if(z>m)MS['t'+z]=1;
    const T={10:['Top 10','Tiens bon, le Top 1 approche','Hold on, Top 1 is near','اصبر، التوب 1 قريب'],5:['Top 5','Plus que 4 adversaires !','Only 4 enemies left!','باقي 4 أعداء برك!'],3:['Podium','Top 3 · reste à couvert','Top 3 · stay in cover','توب 3 · ابقى مستخبي'],2:['Duel final','Un seul obstacle avant la gloire','One last rival before glory','خصم واحد قبل المجد']}[m];
    setTimeout(()=>{if(player&&player.alive&&game.mode==='play'){hype(T[0],SL(T[1],T[2],T[3]),'top t'+m,2300);if(m<=3){buzz(40);fanfare(false)}}},700);break}}}catch(e){}}}
/* ---------- fin de partie : étoiles, records, motivation ---------- */
{const _f=finish;finish=function(){const cupI=stats.mode==='cup'?stats.stage|0:-1,win=!!(player&&player.alive),k=player?player.kills|0:0,pb=stats.best|0,pr=stats.bestRank||99,team=!!MDcur.team,ns=!!MDcur.nostat;
  _f();MS={};try{
  let h='',st=0,newSt=false;
  if(win&&cupI>=0){st=1+(k>=3?1:0)+(k>=6?1:0);stats.cupStars=stats.cupStars||{};if(st>(stats.cupStars[cupI]|0)){newSt=true;stats.cupStars[cupI]=st}}
  const rank=win?1:(player.rank|0)||0;if(!ns&&rank>0&&rank<pr)stats.bestRank=rank;saveStats();
  if(st)h+='<div class="es">'+[1,2,3].map(n=>'<i class="'+(n<=st?'on':'')+'" style="animation-delay:'+(.35+n*.28)+'s">★</i>').join('')+'</div>'+(newSt?'<p class="eb gold">'+SL('Nouveau record d’étoiles','New star record','رقم جديد في النجوم')+' · ★ '+totStars()+'</p>':'');
  if(!ns&&!win&&rank>0&&rank<pr&&pr<99)h+='<p class="eb">📈 '+SL('Meilleur classement : #'+rank,'Best placement: #'+rank,'أحسن ترتيب: #'+rank)+'</p>';
  if(!win&&rank>1&&!team){h+='<p class="emot">'+(rank<=3?SL('Si près du but ! Plus que '+(rank-1)+' place'+(rank>2?'s':'')+' pour le Top 1.','So close! Just '+(rank-1)+' more place'+(rank>2?'s':'')+' to Top 1.','قريب برشا! باقي '+(rank-1)+' مراتب للتوب 1.'):SL('Plus que '+(rank-1)+' places pour le Top 1.','Just '+(rank-1)+' places to Top 1.','باقي '+(rank-1)+' مراتب للتوب 1.'))+'</p>'}
  if(!win)h+='<p class="eq">“'+esc(q())+'”</p>';
  else if(cupI>=0&&cupI<STAGES.length-1)h+='<p class="emot">'+SL('Prochaine étape : ','Next stage: ','المرحلة الجاية: ')+'<b>'+esc(STAGES[Math.min(cupI+1,STAGES.length-1)].n)+'</b></p>';
  let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const m=$('#endMsg');m.parentNode.insertBefore(el,m.nextSibling)}el.innerHTML=h;
  if(win)setTimeout(()=>fanfare(true),400);
  }catch(e){console.error(e)}}}
}

