/* ===== v4.15 — Play Store : confidentialité accessible dans le jeu, choix publicitaires modifiables, consentement demandé avant toute annonce ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en,URLP='https://seddik-fire.onrender.com/privacy.html';let need=false;
const box=document.createElement('div');box.className='set';box.id='sfPriv';box.innerHTML='<h3></h3><p></p><div class="row"><a class="ghost sfPl" target="_blank" rel="noopener"></a><button class="ghost" id="sfAdC" hidden></button></div>';
function txt(){box.querySelector('h3').textContent=SL('Confidentialité','Privacy','الخصوصية');box.querySelector('p').textContent=SL('Le jeu se joue sans compte. Ta progression reste sur cet appareil.','No account needed. Your progress stays on this device.','تلعب بلاش حساب، والتقدّم متاعك يبقى في التليفون.');const a=box.querySelector('a');a.href=URLP;a.textContent=SL('Politique de confidentialité','Privacy policy','سياسة الخصوصية');const b=box.querySelector('button');b.textContent=SL('Mes choix publicitaires','My ad choices','اختيارات الإشهار');b.hidden=!need}
const v=document.getElementById('sfVer');if(v)v.before(box);txt();
try{const _s=setLang;setLang=function(){const r=_s.apply(this,arguments);try{txt()}catch(e){}return r}}catch(e){}
box.querySelector('button').addEventListener('click',async()=>{try{await ADS.plug.showPrivacyOptionsForm()}catch(e){}});
/* consentement (RGPD) d'abord ; sans accord ni réponse possible, aucune annonce n'est demandée */
adsInit=async function(){if(!adsNative()||ADS.ok)return;try{const C=window.Capacitor;ADS.plug=(C.Plugins&&C.Plugins.AdMob)||(C.registerPlugin&&C.registerPlugin('AdMob'));if(!ADS.plug)return;
  const cfg=window.SF_ADS||{};if(cfg.rewarded){ADS.rew=cfg.rewarded;ADS.test=!!cfg.test}
  let ci=null;try{ci=await ADS.plug.requestConsentInfo();if(ci&&ci.isConsentFormAvailable&&ci.status==='REQUIRED')ci=await ADS.plug.showConsentForm()||ci}catch(e){}
  need=!!(ci&&ci.privacyOptionsRequirementStatus==='REQUIRED');txt();if(ci&&ci.canRequestAds===false)return
  await ADS.plug.initialize({initializeForTesting:ADS.test});ADS.ok=true;adsLoad()}catch(e){console.warn('ads init',e)}};
self.SF415={txt,need:x=>{need=x;txt()}};
}
