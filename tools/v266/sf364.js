/* ===== v3.64 — Style d'image « Free Fire » : couleurs vives et franches, plein soleil, ciel bleu, verts et turquoises éclatants, peu de vignette (activé par défaut, bouton dans le lobby) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const on=()=>stats.ffLook!==0;
function apply(){document.body.classList.toggle('sfFF',on())}
function btn(){try{const go=document.querySelector('#lobby .go');if(!go)return;let b=document.getElementById('sfFFB');
  if(!b){b=document.createElement('button');b.type='button';b.id='sfFFB';b.onclick=()=>{stats.ffLook=on()?0:1;try{saveStats()}catch(e){}apply();btn()};go.appendChild(b)}
  const t='🔥 '+SL('Style Free Fire : ','Free Fire look: ','ستايل فري فاير: ')+(on()?SL('activé','on','مفعّل'):SL('désactivé','off','مطفي'));if(b.textContent!==t)b.textContent=t;b.classList.toggle('on',on());apply()}catch(e){}}
setInterval(btn,1000);setTimeout(btn,300);apply();
}
