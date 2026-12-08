/* ===== v2.71 — Missions de boss du Parcours, sons de victoire ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const BM={
 9:{t:['Gagne sans te soigner','Win without healing','اربح بلا ما تداوي'],ok:r=>!r.heal},
 19:{t:['Gagne avec 5 élim. ou plus','Win with 5+ kills','اربح بـ5 قتلات ولا أكثر'],ok:r=>r.k>=5},
 29:{t:['Gagne en moins de 6 minutes','Win in under 6 minutes','اربح في أقل من 6 دقايق'],ok:r=>r.t<360},
 39:{t:['Gagne avec plus de 50 PV','Win with more than 50 HP','اربح وعندك أكثر من 50 صحة'],ok:r=>r.hp>50},
 49:{t:['Gagne sans soin avec 4 élim.','Win with 4 kills and no healing','اربح بـ4 قتلات بلا دوا'],ok:r=>!r.heal&&r.k>=4}};
const BXP=600;let HEAL=false,BI=-1;
const bt=m=>SL(m.t[0],m.t[1],m.t[2]);
/* ---------- son de victoire : accord puissant + cymbale ---------- */
function sting(big){try{initAudio();if(!AC||!stats.sound||!AU.sfx)return;const t=AC.currentTime,out=AC.createGain();out.gain.value=big?.32:.22;out.connect(AU.sfx);
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(500,t);lp.frequency.exponentialRampToValueAtTime(4200,t+.5);lp.connect(out);
  const root=big?130.8:164.8,seq=big?[[0,0],[.18,0],[.36,0],[.6,1]]:[[0,0],[.22,1]];
  for(const [dt,up] of seq){const r=root*(up?1.335:1);for(const m of [1,1.5,2,2.997]){for(const d of [-6,6]){const o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.value=r*m;o.detune.value=d;
    g.gain.setValueAtTime(0,t+dt);g.gain.linearRampToValueAtTime(.09,t+dt+.02);g.gain.exponentialRampToValueAtTime(.001,t+dt+(up||!big?1.6:.3));o.connect(g);g.connect(lp);o.start(t+dt);o.stop(t+dt+1.7)}}}
  if(NB){const n=AC.createBufferSource(),hp=AC.createBiquadFilter(),g=AC.createGain(),s=big?.6:.22;n.buffer=NB;hp.type='highpass';hp.frequency.value=5000;g.gain.setValueAtTime(.35,t+s);g.gain.exponentialRampToValueAtTime(.001,t+s+1.4);n.connect(hp);hp.connect(g);g.connect(out);n.start(t+s);n.stop(t+s+1.5)}}catch(e){}}
/* ---------- suivi des soins ---------- */
{const _um=useMed;useMed=function(e,type){const r=_um.apply(this,arguments);try{if(r&&e===player)HEAL=true}catch(_){}return r}}
/* ---------- début d'une étape de boss ---------- */
{const _sm=startMatch;startMatch=function(){HEAL=false;BI=-1;_sm.apply(this,arguments);try{
  if(stats.mode!=='cup')return;const i=stats.stage|0,m=BM[i];if(!m)return;BI=i;const done=stats.bossM&&stats.bossM[i];
  setTimeout(()=>{if(game.mode!=='play')return;let h=$('#sfHype');if(!h){h=document.createElement('div');h.id='sfHype';h.setAttribute('aria-live','polite');document.body.appendChild(h)}h.className='';void h.offsetWidth;
    h.innerHTML='<b>👑 '+esc(SL('Mission de boss','Boss mission','مهمة الزعيم'))+'</b><small>'+esc(bt(m))+(done?' · ✓':' · +'+BXP+' XP')+'</small>';h.className='on boss';clearTimeout(h._t9);h._t9=setTimeout(()=>{h.className=''},3400)},6200)}catch(e){}}}
/* ---------- fin de partie ---------- */
{const _f=finish;finish=function(){const win=!!(player&&player.alive),r={heal:HEAL,k:player?player.kills|0:0,t:matchT,hp:player?player.hp|0:0},bi=BI;
  _f();try{if(MDcur.nostat)return;if(win)setTimeout(()=>sting(true),250);else if(player&&(player.rank|0)>0&&(player.rank|0)<=5)setTimeout(()=>sting(false),250);
    if(bi<0)return;const m=BM[bi];stats.bossM=stats.bossM||{};let h='';
    if(win&&!stats.bossM[bi]&&m.ok(r)){stats.bossM[bi]=1;addXp(BXP);stats.lastXp=(+stats.lastXp||0)+BXP;try{fillEnd(win)}catch(e){}h='<p class="eb gold boss">👑 '+SL('Mission de boss réussie','Boss mission complete','مهمة الزعيم تمّت')+' · '+esc(bt(m))+' · +'+BXP+' XP</p>'}
    else if(!stats.bossM[bi])h='<p class="eb">👑 '+SL('Mission de boss à retenter','Boss mission still open','مهمة الزعيم مازالت')+' : '+esc(bt(m))+'</p>';
    saveStats();if(!h)return;let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const mm=$('#endMsg');mm.parentNode.insertBefore(el,mm.nextSibling)}
    el.insertAdjacentHTML('afterbegin',h)}catch(e){console.error(e)}}}
/* ---------- carte du Parcours : couronnes et fiche de mission ---------- */
{const _cg=cupGrid;cupGrid=function(){_cg.apply(this,arguments);try{const box=$('#cupGrid');if(!box||box.hidden)return;const bm=stats.bossM||{};
  box.querySelectorAll('.sfp-n.boss').forEach(n=>{const i=+n.dataset.i;if(bm[i])n.classList.add('bmok')});
  const no=box.querySelector('.sfp-det .no');if(!no)return;const i=(parseInt(no.textContent.replace(/\D+/g,''),10)||0)-1,m=BM[i];if(!m)return;
  const d=box.querySelector('.sfp-det');const p=document.createElement('p');p.className='bmis'+(bm[i]?' ok':'');
  p.innerHTML='<span>👑 '+SL('Mission de boss','Boss mission','مهمة الزعيم')+'</span><b>'+esc(bt(m))+'</b><em>'+(bm[i]?'✓ '+SL('Réussie','Done','تمّت'):'+'+BXP+' XP')+'</em>';
  const g=d.querySelector('.sfp-go,.lkt');d.insertBefore(p,g||null)}catch(e){}}}
}
