/* ===== v2.67 — Défi du jour, insignes d'étoiles, prime de courage, conseils ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const DCH=[
 {id:'k5',ok:r=>r.k>=5,t:['Fais 5 éliminations en une partie','Get 5 kills in one match','دير 5 قتلات في طرح واحد']},
 {id:'t5',ok:r=>r.rank>0&&r.rank<=5,t:['Termine dans le Top 5','Finish in the Top 5','كمّل في التوب 5']},
 {id:'w1',ok:r=>r.win,t:['Remporte un Top 1','Win a Top 1','اربح توب 1']},
 {id:'s5',ok:r=>r.surv>=300,t:['Survis 5 minutes','Survive 5 minutes','اصمد 5 دقايق']},
 {id:'d8',ok:r=>r.dmg>=800,t:['Inflige 800 dégâts','Deal 800 damage','دير 800 ضرر']},
 {id:'k3',ok:r=>r.k>=3,t:['Fais 3 éliminations en une partie','Get 3 kills in one match','دير 3 قتلات في طرح واحد']},
 {id:'cw',ok:r=>r.win&&r.cup,t:['Réussis une étape du Parcours','Clear a Journey stage','اربح مرحلة من المسار']}];
const DCH_XP=400;
const today=()=>{const k=dayKey();let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;return DCH[h%DCH.length]};
const dchDone=()=>!!(stats.dch&&stats.dch.d===dayKey()&&stats.dch.done);
const left=()=>{const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);const s=(m-n)/1000,h=Math.floor(s/3600),mi=Math.floor(s%3600/60);return h+' h '+String(mi).padStart(2,'0')};
const GR=[[0,'🪖',['Recrue de l’île','Island Recruit','مجنّد الجزيرة']],[10,'🥉',['Bronze','Bronze','برونز']],[30,'🥈',['Argent','Silver','فضة']],[60,'🥇',['Or','Gold','ذهب']],[100,'💎',['Diamant','Diamond','ألماس']],[150,'👑',['Légende de Seddik','Seddik Legend','أسطورة صدّيق']]];
const stars=()=>{let s=0;const c=stats.cupStars||{};for(const k in c)s+=c[k]|0;return s};
const grade=s=>{let i=0;for(let j=0;j<GR.length;j++)if(s>=GR[j][0])i=j;return i};
const TIPS=[
 ['Avance de buisson en buisson : couché dedans, tu es presque invisible.','Move bush to bush: lying inside one makes you almost invisible.','تحرّك من شجيرة لشجيرة: كي ترقد فيها ما يشوفوكش.'],
 ['Soigne-toi derrière un mur, jamais à découvert.','Heal behind a wall, never in the open.','داوي روحك ورا حيط، موش في البلاصة المكشوفة.'],
 ['Une grenade fait sortir un ennemi caché.','A grenade flushes out a hidden enemy.','القنبلة تخرّج العدو المستخبي.'],
 ['Recharge après chaque combat, pas pendant.','Reload after each fight, not during it.','عبّي بعد كل معركة، موش في وسطها.'],
 ['Un gilet et un casque doublent tes chances de survie.','A vest and a helmet double your chances of survival.','الجيلي والكاسك يضاعفو حظوظك.'],
 ['Les largages aériens cachent les meilleures armes.','Airdrops hide the best weapons.','الصناديق من الطيارة فيهم أحسن سلاح.']];
const ZTIP=['La tempête t’a eu : bouge dès que le chrono de la zone passe sous 0:30.','The storm got you: move as soon as the zone timer drops below 0:30.','العاصفة شدّتك: تحرّك كي يهبط وقت المنطقة تحت 0:30.'];
/* ---------- carte « Défi du jour » + grade au lobby ---------- */
function dayCard(){const side=document.querySelector('#lobby .side');if(!side)return;let el=$('#sfDay');
  if(!el){el=document.createElement('div');el.id='sfDay';const h=$('#sfHypeL');if(h&&h.parentNode===side)side.insertBefore(el,h.nextSibling);else side.insertBefore(el,side.firstChild)}
  const c=today(),done=dchDone(),s=stars(),g=grade(s),nx=GR[g+1];
  el.innerHTML='<div class="dc'+(done?' ok':'')+'"><div class="dh"><span>🎯 '+SL('Défi du jour','Daily challenge','تحدّي اليوم')+'</span><em>'+(done?'✓ '+SL('Réussi','Done','تمّ'):'⏳ '+left())+'</em></div>'
   +'<b>'+esc(SL(c.t[0],c.t[1],c.t[2]))+'</b><small>'+(done?SL('Nouveau défi à minuit','New challenge at midnight','تحدّي جديد مع نص الليل'):SL('Récompense','Reward','جائزة')+' : <i>+'+DCH_XP+' XP</i>')+'</small></div>'
   +'<div class="gr"><span class="gi">'+GR[g][1]+'</span><div><small>'+SL('Insigne','Badge','الشارة')+'</small><b>'+esc(SL(GR[g][2][0],GR[g][2][1],GR[g][2][2]))+'</b>'
   +(nx?'<div class="gb"><i style="width:'+Math.round((s-GR[g][0])/(nx[0]-GR[g][0])*100)+'%"></i></div><small>'+(nx[0]-s)+' ★ '+SL('avant','to','قبل')+' '+nx[1]+' '+esc(SL(nx[2][0],nx[2][1],nx[2][2]))+'</small>':'<small>'+SL('Insigne maximum atteint !','Top badge reached!','وصلت لأعلى شارة!')+'</small>')+'</div></div>'}
{const _sm=setMode;setMode=function(id){_sm(id);try{dayCard()}catch(e){}}}
{const _sl=setLang;setLang=function(l,sv){_sl(l,sv);try{dayCard()}catch(e){}}}
setTimeout(()=>{try{dayCard()}catch(e){}},400);
setInterval(()=>{try{if(game.mode==='lobby'&&!document.hidden)dayCard()}catch(e){}},30000);
/* ---------- en jeu : record personnel ---------- */
{const _k=kill;kill=function(t,src,wn){const was=t&&t.alive;_k(t,src,wn);try{if(!player||game.mode!=='play'||!was||src!==player||t===player||MDcur.nostat)return;
  const b=stats.best|0;if(b>0&&player.kills===b+1){setTimeout(()=>{if(game.mode!=='play')return;const h=$('#sfHype');if(!h)return;h.className='';void h.offsetWidth;h.innerHTML='<b>'+esc(SL('Nouveau record','New record','رقم جديد'))+'</b><small>'+esc(SL(player.kills+' élim. · continue !',player.kills+' kills · keep going!',player.kills+' قتلات · زيد!'))+'</small>';h.className='on rec'},1300)}
  const hk=$('#hKills');if(hk){hk.classList.remove('sfPop');void hk.offsetWidth;hk.classList.add('sfPop')}}catch(e){}}}
/* ---------- fin de partie : défi, prime de courage, séries, conseil ---------- */
{const _f=finish;finish=function(){const win=!!(player&&player.alive),ns=!!MDcur.nostat,cup=stats.mode==='cup',team=!!MDcur.team,
  r={win,cup,k:player?player.kills|0:0,dmg:player?player.dmg||0:0,surv:win?matchT:(player?player.deathT||0:0),rank:win?1:(player&&player.rank|0)||0},
  zoneDeath=!win&&player&&!player.killer&&player.killerName!=='Zone rouge';
  _f();try{if(ns)return;let h='',bonus=0;
  // défi du jour
  const c=today();if(!dchDone()&&c.ok(r)){stats.dch={d:dayKey(),done:true};bonus+=DCH_XP;h+='<p class="eb gold dch">🎯 '+SL('Défi du jour réussi','Daily challenge complete','تحدّي اليوم تمّ')+' · +'+DCH_XP+' XP</p>'}
  // séries
  if(win){stats.lossRun=0;stats.winRun=(stats.winRun|0)+1;if(stats.winRun>=2)h+='<p class="eb">🔥 '+SL(stats.winRun+' victoires d’affilée !',stats.winRun+' wins in a row!',stats.winRun+' انتصارات متتالية!')+'</p>'}
  else{stats.winRun=0;stats.lossRun=(stats.lossRun|0)+1;if(stats.lossRun>=3){stats.lossRun=0;bonus+=250;h+='<p class="eb blue">🛡️ '+SL('Prime de courage · +250 XP · ne lâche rien','Courage bonus · +250 XP · never give up','جائزة الشجاعة · +250 XP · ما تسلّمش')+'</p>'}}
  // grade d'étoiles franchi
  const s=stars(),g=grade(s);if(g>(stats.grade|0)){stats.grade=g;h+='<p class="eb gold">'+GR[g][1]+' '+SL('Nouvel insigne','New badge','شارة جديدة')+' : <b>'+esc(SL(GR[g][2][0],GR[g][2][1],GR[g][2][2]))+'</b></p>'}
  // conseil du sergent
  if(!win&&!team){const t=zoneDeath?ZTIP:TIPS[Math.floor(Math.random()*TIPS.length)];h+='<p class="tip">💡 <b>'+SL('Conseil du sergent','Sergeant’s tip','نصيحة السرجان')+'</b> · '+esc(SL(t[0],t[1],t[2]))+'</p>'}
  if(bonus){addXp(bonus);stats.lastXp=(+stats.lastXp||0)+bonus;try{fillEnd(win)}catch(e){}}
  saveStats();
  let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const m=$('#endMsg');m.parentNode.insertBefore(el,m.nextSibling)}
  if(h)el.insertAdjacentHTML('beforeend',h);
  }catch(e){console.error(e)}}}
}
