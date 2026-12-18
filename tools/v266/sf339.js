/* ===== v3.39 — Brume du matin sur la campagne (visibilité réduite, se lève peu à peu) + bonus « Chasseur dans la brume » ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const FG={on:0,said:0,bonus:0,cache:new Map(),key:''};
const hh=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
const okF=(x,y)=>{const k=(x/220|0)+','+(y/220|0);let v=FG.cache.get(k);if(v===undefined){v=!isWater(x,y)&&!(sandy&&sandy(x,y))&&MAP.st!=='sahara'&&MAP.st!=='city';FG.cache.set(k,v)}return v};
const dens=()=>{if(!FG.on)return 0;const t=matchT;return t<70?1:t<170?1-(t-70)/100:0};
let BL=null;function blob(){if(BL)return BL;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(232,236,240,1)');gr.addColorStop(.55,'rgba(228,232,236,.55)');gr.addColorStop(1,'rgba(225,230,235,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return BL=c}
function fog(){const d=dens();if(d<=.01||LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;if(FG.key!==MAP.id){FG.key=MAP.id;FG.cache.clear()}const B=blob(),G=220,wx=TIME*7,wy=TIME*2.5,night=stats.tod==='night';
  ctx.save();if(night)ctx.globalCompositeOperation='source-over';
  const bx=Math.floor(wx/G),by=Math.floor(wy/G),ox=wx-bx*G,oy=wy-by*G;
  for(let j=Math.floor(V.y0/G)-2;j<=Math.floor(V.y1/G)+1;j++)for(let i=Math.floor(V.x0/G)-2;i<=Math.floor(V.x1/G)+1;i++){const cx=i*G+ox,cy=j*G+oy,ci=i-bx,cj=j-by;if(!okF(cx,cy))continue;
    for(let k=0;k<2;k++){const h=hh(ci*3+k,cj*5+k),x=cx+h*G-G/2+Math.sin(TIME*.07+h*9)*40,y=cy+hh(cj,k+ci*7)*G-G/2,r=150+h*140,a=d*(.22+.2*Math.sin(TIME*.15+h*12)**2)*(night?.6:1);
      if(a<.02)continue;ctx.globalAlpha=a;ctx.drawImage(B,x-r,y-r*.7,r*2,r*1.4)}}
  ctx.restore()}
function veil(){/* voile global à l'écran : le lointain se perd dans la brume */const d=dens();let el=document.getElementById('sfFog');if(!el){el=document.createElement('div');el.id='sfFog';document.body.appendChild(el)}
  const here=player&&okF(player.x,player.y);el.style.opacity=(game.mode==='play'&&here?d*.85:0).toFixed(2)}
function tick(){if(game.mode!=='play'||!player)return;if(FG.on&&!FG.said&&matchT>6&&player.alive&&!player.inPlane&&okF(player.x,player.y)){FG.said=1;sysFeed('🌫️ '+SL('Brume du matin : on y voit mal… écoute les pas et avance prudemment','Morning mist: visibility is poor… listen for footsteps and move carefully','ضباب الصباح: الرؤية ضعيفة… اسمع الخطوات وتقدّم بحذر'),5,'alert')}veil()}
{const _k=kill;kill=function(t,src,wn){const r=_k.apply(this,arguments);try{if(src===player&&t!==player&&!FG.bonus&&dens()>.3&&okF(player.x,player.y)){FG.bonus=1;if(!(MDcur&&MDcur.nostat))addXp(30);sysFeed('🌫️ '+SL('Chasseur dans la brume · +30 XP','Hunter in the mist · +30 XP','صيّاد في الضباب · +30 XP'),3,'tip')}}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{fog()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){FG.on=stats.ffLook!==0?0:Math.random()<.35;FG.said=0;FG.bonus=0;return _s.apply(this,arguments)}}
setInterval(()=>{try{tick()}catch(e){}},250);
}
