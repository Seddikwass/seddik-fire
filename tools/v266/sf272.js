/* ===== v2.72 — Célébration du niveau supérieur ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
let LVQ=0,LVT=0;
function lvShow(lv,from){let m=$('#sfLvUp');if(m)m.remove();m=document.createElement('div');m.id='sfLvUp';m.setAttribute('role','dialog');
  const pal=lv%5===0,gain=lv-from;
  m.innerHTML='<div class="lv"><div class="lr"></div><small>'+SL('Niveau supérieur','Level up','مستوى جديد')+(gain>1?' · +'+gain:'')+'</small>'
    +'<div class="ln"><span>'+SL('NIV.','LV.','م.')+'</span><b>'+lv+'</b></div>'
    +'<p>'+(pal?SL('Palier '+lv+' atteint ! Tu deviens une référence sur l’île.','Milestone '+lv+' reached! You are becoming a legend of the island.','وصلت للمرحلة '+lv+'! ولّيت مرجع في الجزيرة.')
      :SL('Continue : le niveau '+(lv+1)+' t’attend.','Keep going: level '+(lv+1)+' awaits.','زيد: المستوى '+(lv+1)+' يستنّى فيك.'))+'</p>'
    +'<button type="button">'+SL('Continuer','Continue','كمّل')+'</button></div>';
  document.body.appendChild(m);const close=()=>{m.classList.add('out');setTimeout(()=>m.remove(),300)};
  m.querySelector('button').addEventListener('click',close);m.addEventListener('click',e=>{if(e.target===m)close()});
  try{initAudio();[392,523,659,784,1047].forEach((f,i)=>setTimeout(()=>blip(f,.16,.2,'triangle'),i*110));buzz(50)}catch(e){}}
function lvQueue(from){if(!LVQ||from<LVQ)LVQ=from;clearTimeout(LVT);LVT=setTimeout(()=>{const f=LVQ;LVQ=0;if((stats.level|0)>f&&game.mode!=='play')lvShow(stats.level|0,f)},1400)}
{const _a=addXp;addXp=function(n){const b=stats.level|0;_a.apply(this,arguments);try{if((stats.level|0)>b)lvQueue(b)}catch(e){}}}
{const _f=finish;finish=function(){const b=stats.level|0;_f.apply(this,arguments);try{if((stats.level|0)>b)lvQueue(b)}catch(e){}}}
}
