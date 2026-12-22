/* ===== v3.74 — Image nette : le jeu garde une résolution plus haute (effet « bloom » allégé), couleurs franches sans voile jaune, carte « nouvelle arme » au ramassage ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
try{QLV.mid.dpr=1.8;applyQuality();if(VW)resize()}catch(e){}
/* sable plus propre : les hachures de rides sont quatre fois plus rares */
try{for(const k in BIO)if(BIO[k].ripple)BIO[k].ripple*=.25}catch(e){}
const TN={fr:['COMMUNE','COMMUNE','RARE','ÉPIQUE','LÉGENDAIRE'],en:['COMMON','COMMON','RARE','EPIC','LEGENDARY'],ar:['عادي','عادي','نادر','ملحمي','أسطوري']};
let seen=null;
function card(k){const W=WEAP[k];if(!W)return;let el=document.getElementById('sfNew');if(!el){el=document.createElement('div');el.id='sfNew';document.body.appendChild(el)}
  const t=W.tier|0,n=(TN[LANG]||TN.en)[t]||'';el.style.setProperty('--c',['#e8e8e8','#e8e8e8','#3fa9ff','#b45cff','#ffa31a'][t]||'#e8e8e8');
  el.innerHTML='<img alt="" src="'+(PURL[k]||'')+'"><span><small>'+n+'</small><b>'+W.n+'</b></span>';el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
setInterval(()=>{try{if(game.mode!=='play'||!player||!player.alive||player.inPlane||player.air>0){if(game.mode!=='play'&&game.mode!=='paused')seen=null;return}
  const now=player.slots.map(s=>s?s.type:'');if(!seen){seen=new Set(now);return}for(const k of now)if(k&&!seen.has(k)){seen.add(k);card(k)}}catch(e){}},160);
}
