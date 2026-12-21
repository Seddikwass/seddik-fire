/* ===== v3.71 — Publicités interstitielles (appli Android uniquement) : une pub plein écran entre deux parties, au plus 1 partie sur 3 et toutes les 4 minutes, jamais pendant le jeu ni pendant la première partie ===== */
{
const IT={id:'',ready:false,loading:false,ses:0,last:0};
function cfg(){const c=window.SF_ADS||{};IT.id=c.interstitial||'';return !!IT.id}
async function prep(){if(!cfg()||!ADS.ok||IT.ready||IT.loading||!ADS.plug||!ADS.plug.prepareInterstitial)return;IT.loading=true;try{await ADS.plug.prepareInterstitial({adId:IT.id,isTesting:ADS.test});IT.ready=true}catch(e){}IT.loading=false}
async function show(){if(!IT.ready||ADS.busy||game.mode!=='end')return;IT.ready=false;ADS.busy=true;try{AC&&AC.suspend()}catch(e){}
  try{await ADS.plug.showInterstitial();IT.last=Date.now();stats.itLast=IT.last;stats.itN=0;saveStats()}catch(e){}
  try{AC&&AC.resume()}catch(e){}ADS.busy=false;setTimeout(prep,2000);try{adsUI()}catch(e){}}
try{const _f=finish;finish=function(){const r=_f.apply(this,arguments);try{if(adsNative()&&cfg()){IT.ses++;stats.itN=(stats.itN|0)+1;saveStats();
  const gap=Date.now()-(+stats.itLast||0);if(IT.ses>=2&&stats.itN>=3&&gap>4*60*1000){if(IT.ready)setTimeout(show,2600);else prep().then(()=>setTimeout(show,800))}else prep()}}catch(e){}return r}}catch(e){}
setTimeout(()=>{try{if(adsNative())setInterval(()=>{if(game.mode!=='play')prep()},60000)}catch(e){}},15000);
}
