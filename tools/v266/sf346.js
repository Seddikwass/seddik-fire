/* ===== v3.46 — Rendu « cinéma » façon GTA : étalonnage couleurs (ombres bleu-vert, lumières dorées), halo lumineux (bloom) sur les zones claires, reflets du soleil, ciel néon la nuit ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const BL={cv:null,g:null,ok:null,f:0};
function supports(){if(BL.ok!==null)return BL.ok;try{const c=document.createElement('canvas').getContext('2d');c.filter='blur(2px)';BL.ok=c.filter==='blur(2px)'}catch(e){BL.ok=false}return BL.ok}
const on=()=>stats.cine2!==0&&Q&&Q.hi&&!LOWD;
function grade(){let el=document.getElementById('sfGrade');if(!el){el=document.createElement('div');el.id='sfGrade';document.body.appendChild(el);for(const k of['a','b','c']){const i=document.createElement('i');i.className='sfG sfG'+k;document.body.appendChild(i)}}
  const set=c=>{el.className=c;document.body.dataset.sfg=c};
  const play=game.mode==='play'||game.mode==='paused';if(!play||!on()){set('');return}
  const night=stats.tod==='night',s=SUNK||0,rain=document.body.classList.contains('sfRain');set('on '+(night?'night':s>.55?'gold':'day')+(rain?' rain':''))}
function bloom(){if(!on()||!supports()||(game.mode!=='play'&&game.mode!=='paused'))return;const src=ctx.canvas,W=Math.max(64,src.width>>3),H=Math.max(36,src.height>>3);
  if(!BL.cv){BL.cv=document.createElement('canvas');BL.g=BL.cv.getContext('2d')}if(BL.cv.width!==W||BL.cv.height!==H){BL.cv.width=W;BL.cv.height=H}
  const night=stats.tod==='night',s=SUNK||0;BL.f++;if(BL.f%2===0){const g=BL.g;g.globalCompositeOperation='copy';g.filter=night?'brightness(.9) contrast(4.2) saturate(1.5) blur(2px)':'brightness(.85) contrast(4) saturate(1.3) blur(2px)';g.drawImage(src,0,0,W,H);g.filter='none'}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='screen';ctx.globalAlpha=night?.32:(.09+.08*s);ctx.imageSmoothingEnabled=true;ctx.drawImage(BL.cv,0,0,src.width,src.height);ctx.restore()}
function flare(){if(!on()||stats.tod==='night'||document.body.classList.contains('sfRain')||(game.mode!=='play'&&game.mode!=='paused'))return;const s=SUNK||0,src=ctx.canvas,W=src.width,H=src.height,k=.25+.75*s;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='screen';const sx=-W*.05,sy=-H*.12,R=Math.max(W,H)*.75;
  const g=ctx.createRadialGradient(sx,sy,0,sx,sy,R);g.addColorStop(0,'rgba(255,214,150,'+(.3*k)+')');g.addColorStop(.35,'rgba(255,170,90,'+(.14*k)+')');g.addColorStop(1,'rgba(255,150,80,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  /* reflets de lentille le long de l'axe du soleil */const ax=W*.62,ay=H*.62;for(const[t,r,c]of[[.35,.05,'255,220,170'],[.55,.025,'170,220,255'],[.8,.07,'255,190,140'],[1.05,.035,'190,255,220']]){const x=sx+(ax-sx)*t,y=sy+(ay-sy)*t,rr=Math.min(W,H)*r;const h=ctx.createRadialGradient(x,y,0,x,y,rr);h.addColorStop(0,'rgba('+c+','+(.13*k)+')');h.addColorStop(.7,'rgba('+c+','+(.05*k)+')');h.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=h;ctx.beginPath();ctx.arc(x,y,rr,0,TAU);ctx.fill()}
  ctx.restore()}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_a.apply(this,arguments);try{bloom();flare()}catch(e){}return r}}
setInterval(()=>{try{grade()}catch(e){}},400);
/* bouton au lobby */
function btn(){try{const go=document.querySelector('#lobby .go');if(!go)return;let el=document.getElementById('sfCineB');if(!el){el=document.createElement('button');el.type='button';el.id='sfCineB';el.onclick=()=>{stats.cine2=stats.cine2===0?1:0;saveStats();btn()};go.appendChild(el)}
  const a=stats.cine2!==0;el.className=a?'on':'';el.textContent='🎬 '+SL('Rendu cinéma','Cinematic look','عرض سينمائي')+' : '+(a?SL('activé','on','مفعّل'):SL('désactivé','off','مطفي'))+(Q&&!Q.hi?' · '+SL('qualité Moyenne ou plus','Medium quality or more','جودة متوسطة أو أكثر'):'')}catch(e){}}
setInterval(()=>{if(game.mode==='lobby')btn()},1000);
}
