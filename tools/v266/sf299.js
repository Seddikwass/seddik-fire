/* ===== v2.99 — Souffle des explosions, zone de danger des grenades, traces de sang des blessés ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const ST={t:-99,k:0,ring:null,said:0};
/* ---------- 1. SONNÉ PAR UNE EXPLOSION PROCHE ---------- */
function stun(k){ST.k=Math.max(k,matchT-ST.t<2?ST.k:0);ST.t=matchT;
  try{if(AC&&AU.sfx&&stats.sound){const t=AC.currentTime,g=AU.sfx.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(.9*(1-.72*k),t+.08);g.setValueAtTime(.9*(1-.72*k),t+.6+1.4*k);g.linearRampToValueAtTime(.9,t+2.6+1.4*k);
    const o=AC.createOscillator(),gg=AC.createGain();o.type='sine';o.frequency.value=3500+Math.random()*500;gg.gain.setValueAtTime(0,t);gg.gain.linearRampToValueAtTime(.05*k,t+.05);gg.gain.exponentialRampToValueAtTime(.0008,t+2.6+1.2*k);o.connect(gg);gg.connect(AU.master);o.start(t);o.stop(t+2.8+1.2*k)}}catch(e){}
  try{buzz&&buzz([60,40,30])}catch(e){}}
{const _e=explode;explode=function(x,y,R){const r=_e.apply(this,arguments);try{const p=player;if(p&&p.alive&&!p.inPlane&&!(p.air>0)&&!reduceMotion){const d=Math.hypot(p.x-x,p.y-y),rr=Math.max(60,+R||120);if(d<rr*1.9){const k=clamp(1-d/(rr*1.9),0,1)*.85+.15;stun(k)}}}catch(e){}return r}}
function stunDraw(){const a=matchT-ST.t,D=2.2+1.4*ST.k;if(a<0||a>D||game.mode!=='play')return;const f=(1-a/D)*ST.k,W=VW,H=VH;
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
  /* vision dédoublée qui tremble puis se recale */
  try{const o=(6+10*f)*Math.sin(a*9);ctx.globalAlpha=.28*f;ctx.drawImage(ctx.canvas,0,0,ctx.canvas.width,ctx.canvas.height,o,-o*.4,W,H);ctx.globalAlpha=.18*f;ctx.drawImage(ctx.canvas,0,0,ctx.canvas.width,ctx.canvas.height,-o*.7,o*.3,W,H)}catch(e){}
  ctx.globalAlpha=1;const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'rgba(255,250,240,'+(.10*f).toFixed(3)+')');g.addColorStop(1,'rgba(235,225,210,'+(.55*f).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.restore()}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_a.apply(this,arguments);try{stunDraw()}catch(e){}return r}}
/* ---------- 2. ZONE DE DANGER DES GRENADES ---------- */
const BEEP={last:new WeakMap()};
function danger(){if(game.mode!=='play'&&game.mode!=='paused')return;if(!nades.length)return;const p=player;
  for(const n of nades){if(n.type!=='frag'&&n.type!=='molotov')continue;if(!n.rest&&n.z>4)continue;const R=n.type==='frag'?FRAG_R:110;if(!vis(n.x,n.y,R))continue;
    const fu=NADE[n.type].fuse,left=clamp(n.t/fu,0,1),pu=.5+.5*Math.sin(TIME*(10+18*(1-left)));
    ctx.save();ctx.fillStyle='rgba(255,40,20,'+(.06+.1*(1-left)+.05*pu).toFixed(3)+')';ctx.beginPath();ctx.arc(n.x,n.y,R,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(255,60,40,'+(.45+.35*pu).toFixed(3)+')';ctx.lineWidth=2.5;ctx.setLineDash([10,8]);ctx.lineDashOffset=-TIME*40;ctx.beginPath();ctx.arc(n.x,n.y,R,0,TAU);ctx.stroke();ctx.setLineDash([]);
    ctx.strokeStyle='rgba(255,230,200,.9)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(n.x,n.y,22,-Math.PI/2,-Math.PI/2+TAU*left);ctx.stroke();ctx.restore();
    if(p&&p.alive&&n.type==='frag'){const d=Math.hypot(p.x-n.x,p.y-n.y);if(d<R*1.3){const iv=.12+.35*left,l=BEEP.last.get(n)||0;if(TIME-l>iv){BEEP.last.set(n,TIME);try{if(AC&&stats.sound&&vOK(.2)){const o=sOut(.3,0);tone(o,AC.currentTime,.05,'square',1900,1900,.25)}}catch(e){}}
        if(!ST.said&&d<R){ST.said=1;try{sysFeed(SL('💣 Zone rouge au sol = rayon de la grenade : sors du cercle !','💣 Red circle = grenade blast radius: get out!','💣 الدائرة الحمراء = مدى القنبلة: اخرج منها!'),3,'alert')}catch(e){}}}}}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{danger()}catch(e){}return r}}
/* ---------- 3. LES BLESSÉS LAISSENT UNE TRACE DE SANG ---------- */
function trails(){if(game.mode!=='play'||stats.noBlood)return;for(const e of ents){if(!e.alive||e.inPlane||e.air>0||e.veh)continue;if(e.hp>=40)continue;if((e.moveMag||0)<.25)continue;
    if(TIME-(e._bdT||0)<(e.hp<20?.35:.6))continue;e._bdT=TIME;try{addBlood(e.x,e.y,Math.random()*TAU,-2.2)}catch(_){}}}
setInterval(trails,150);
{const _s=startMatch;startMatch=function(){ST.t=-99;ST.k=0;ST.said=0;return _s.apply(this,arguments)}}
}
