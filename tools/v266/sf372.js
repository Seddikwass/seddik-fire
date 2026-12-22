/* ===== v3.72 — Action et suspense : laser rouge et reflet de lunette des tireurs d'élite qui te visent (avec alerte au bord de l'écran), rayons de soleil à travers les arbres, finale à 3 survivants (bannière, bords qui battent comme un cœur) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const AIM=new Map();let warnT=0,finalShown=false;
function isSn(e){const w=curW(e);if(!w)return false;const c=(WEAP[w.type]||{}).cls;return c==='sn'||c==='dmr'}
function step(dt){AIM.forEach((v,e)=>{if(!e.alive)AIM.delete(e)});if(!player||!player.alive||player.inPlane||game.mode!=='play')return;
  for(const e of ents){if(e===player||!e.bot||!e.alive||e.inPlane||e.air>0||!e.ai||e.ai.target!==player||!isSn(e)){if(AIM.has(e))AIM.delete(e);continue}
    const d=Math.hypot(player.x-e.x,player.y-e.y);if(d>1100||d<90){AIM.delete(e);continue}
    let a=AIM.get(e);if(!a){a={t:0};AIM.set(e,a);if(TIME-warnT>4){warnT=TIME;try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.22,0),t=AC.currentTime;tone(o,t,.05,'sine',2400,2400,.12);tone(o,t+.09,.05,'sine',2400,2400,.1)}}catch(x){}}}
    a.t+=dt;if(e.firedT>1.1)a.t=0}}
function lasers(){if(!AIM.size||(game.mode!=='play'&&game.mode!=='paused'))return;ctx.save();ctx.lineCap='round';
  AIM.forEach((a,e)=>{const d=Math.hypot(player.x-e.x,player.y-e.y),L=Math.min(d+60,1150),ca=Math.cos(e.angle),sa=Math.sin(e.angle),x0=e.x+ca*20,y0=e.y+sa*20,x1=e.x+ca*L,y1=e.y+sa*L,k=Math.min(1,a.t/1.2),fl=.55+.45*Math.sin(TIME*18);
    const g=ctx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(255,40,40,'+(.75*k)+')');g.addColorStop(1,'rgba(255,40,40,'+(.12*k)+')');
    ctx.globalCompositeOperation='lighter';ctx.strokeStyle=g;ctx.lineWidth=3.5;ctx.globalAlpha=.35;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.lineWidth=1.1;ctx.globalAlpha=.9*fl;ctx.stroke();
    /* point rouge sur la cible */
    if(d<L){ctx.globalAlpha=.8*k;ctx.fillStyle='#ff2a2a';ctx.beginPath();ctx.arc(player.x+(Math.random()-.5)*3,player.y+(Math.random()-.5)*3,2.6,0,TAU);ctx.fill()}
    /* reflet de lunette */
    const s=6+10*k*fl;ctx.globalAlpha=.9;ctx.strokeStyle='rgba(255,255,240,.95)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x0-s,y0);ctx.lineTo(x0+s,y0);ctx.moveTo(x0,y0-s*.7);ctx.lineTo(x0,y0+s*.7);ctx.stroke();
    const gr=ctx.createRadialGradient(x0,y0,0,x0,y0,s*1.4);gr.addColorStop(0,'rgba(255,255,230,.9)');gr.addColorStop(1,'rgba(255,255,230,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x0,y0,s*1.4,0,TAU);ctx.fill()});
  ctx.restore()}
/* alerte au bord de l'écran quand le tireur est hors champ */
function edge(){if(!AIM.size||game.mode!=='play')return;const T=ctx.getTransform();
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);AIM.forEach((a,e)=>{const P=T.transformPoint(new DOMPoint(e.x,e.y)),x=P.x/DPR,y=P.y/DPR;if(x>-10&&y>-10&&x<VW+10&&y<VH+10)return;
    const cx=VW/2,cy=VH/2,an=Math.atan2(y-cy,x-cx),dx=Math.cos(an),dy=Math.sin(an),hx=VW/2-46,hy=VH/2-56,t=Math.min(Math.abs(dx)>1e-3?hx/Math.abs(dx):1e9,Math.abs(dy)>1e-3?hy/Math.abs(dy):1e9),ex=cx+dx*t,ey=cy+dy*t,pu=.6+.4*Math.sin(TIME*10);
    ctx.save();ctx.translate(ex,ey);ctx.rotate(an);ctx.globalAlpha=pu;ctx.fillStyle='#ff3030';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-6,-10);ctx.lineTo(-2,0);ctx.lineTo(-6,10);ctx.closePath();ctx.fill();ctx.restore();
    ctx.globalAlpha=pu;ctx.font='800 11px system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.7)';const lb='🎯 '+SL('SNIPER','SNIPER','قنّاص');ctx.strokeText(lb,ex-Math.cos(an)*24,ey-Math.sin(an)*24+4);ctx.fillStyle='#ffd0d0';ctx.fillText(lb,ex-Math.cos(an)*24,ey-Math.sin(an)*24+4)});ctx.restore()}
/* rayons de soleil (écran), le jour, sur les cartes avec arbres */
function rays(){if(LOWD||!Q.hi||stats.tod==='night'||(game.mode!=='play'&&game.mode!=='paused')||!player||player.inPlane)return;let tr=0;for(const t of trees){if(Math.abs(t.x-cam.x)<700&&Math.abs(t.y-cam.y)<450)tr++;if(tr>8)break}if(tr<5)return;
  const k=Math.min(1,(tr-4)/6),gold=stats.tod==='gold'||(SUNK||0)>.5;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='screen';
  for(let i=0;i<5;i++){const ph=(TIME*.012+i*.21)%1,x=-VW*.3+ph*VW*1.6,w=40+i*17,al=(.05+.03*Math.sin(TIME*.7+i*2))*k;ctx.save();ctx.translate(x,-20);ctx.rotate(.42);
    const g=ctx.createLinearGradient(-w,0,w,0);const c=gold?'255,190,110':'255,246,215';g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(.5,'rgba('+c+','+al.toFixed(3)+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(-w,0,w*2,VH*1.6);ctx.restore()}
  ctx.restore()}
/* finale : 3 survivants ou moins */
function finale(){if(game.mode!=='play'||!player||!player.alive||player.inPlane)return;let n=0;for(const e of ents)if(e.alive)n++;if(n>3){return}
  if(!finalShown){finalShown=true;let el=document.getElementById('sfFin');if(!el){el=document.createElement('div');el.id='sfFin';document.body.appendChild(el)}
    el.innerHTML='<small>'+SL('FINALE','FINAL','النهائي')+'</small><b>'+n+' '+SL('SURVIVANTS','SURVIVORS','باقين')+'</b>';el.classList.remove('on');void el.offsetWidth;el.classList.add('on');
    try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.3,0),t=AC.currentTime;tone(o,t,.6,'sawtooth',110,55,.2);tone(o,t+.05,.8,'triangle',220,110,.12)}}catch(x){}}
  const hb=(TIME*1.25)%1,p=hb<.12?hb/.12:hb<.24?1-(hb-.12)/.12:hb<.34?(hb-.24)/.1*.6:hb<.46?.6-(hb-.34)/.12*.6:0;
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);const g=ctx.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.38,VW/2,VH/2,Math.max(VW,VH)*.72);g.addColorStop(0,'rgba(120,0,0,0)');g.addColorStop(1,'rgba(150,0,10,'+(.16+.2*p).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);ctx.restore()}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{lasers();edge()}catch(e){}return r}}
{const _s=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_s.apply(this,arguments);try{rays();finale()}catch(e){}return r}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{step(dt)}catch(e){}return r}}
try{const _m=startMatch;startMatch=function(){finalShown=false;AIM.clear();return _m.apply(this,arguments)}}catch(e){}
}
