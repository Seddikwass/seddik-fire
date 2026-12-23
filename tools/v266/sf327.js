/* ===== v3.27 — Ralenti cinématique sur l'élimination décisive + flaques d'eau après la pluie ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const bp=(L)=>{try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.35,0),t=AC.currentTime;for(const[d,du,ty,f0,f1,v]of L)tone(o,t+d,du,ty,f0,f1,v)}}catch(e){}};
/* ---------- 1. RALENTI ---------- */
const SM={k:1,until:0,dur:0,win:0,pend:0,z:0,lastKill:-9};
const now=()=>performance.now()/1000;
{const _u=update;update=function(dt){const t=now();if(t<SM.until){const u=1-(SM.until-t)/SM.dur;SM.k=SM.win?(u<.75?.22:.22+(u-.75)*3.1):(u<.6?.35:.35+(u-.6)*1.6)}else SM.k=1;return _u.call(this,dt*Math.min(1,SM.k))}}
{const _z=baseZoom;baseZoom=function(){const r=_z.apply(this,arguments);const t=now();let f=0;if(t<SM.until){const u=1-(SM.until-t)/SM.dur;f=Math.sin(Math.min(1,u*1.4)*Math.PI/2)*(u>.85?(1-u)/.15:1)}SM.z+=(f-SM.z)*.2;return r*(1+(SM.win?.32:.16)*SM.z)}}
function bars(on,txt){let el=document.getElementById('sfSlo');if(!el){el=document.createElement('div');el.id='sfSlo';el.innerHTML='<i></i><i></i><b></b>';document.body.appendChild(el)}el.querySelector('b').textContent=txt||'';el.className=on?'on'+(txt?' t':''):''}
function slow(win){if(reduceMotion)return;const t=now();SM.win=win;SM.dur=win?1.9:.9;SM.until=t+SM.dur;bars(true,win?SL('DERNIER SURVIVANT','LAST ONE STANDING','آخر واحد واقف'):'');
  bp(win?[[0,1.2,'sine',70,40,.55],[0,.5,'triangle',220,110,.2],[.35,.9,'sine',523,523,.12],[.5,1.1,'sine',659,659,.1]]:[[0,.5,'sine',90,50,.45]]);
  setTimeout(()=>bars(false),SM.dur*1000+120)}
{const _k=kill;kill=function(t,src,wn){const r=_k.apply(this,arguments);try{if(src===player&&t!==player&&player.alive&&game.mode==='play'){SM.lastKill=now();
    let left=0;for(const e of ents)if(e.alive&&e!==player&&(!player.team||e.team!==player.team))left++;
    if(left===0)slow(true);else if(left<=2&&now()>SM.until+1)slow(false)}}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){SM.until=0;SM.pend=0;SM.z=0;bars(false);PD.key='';PD.W=Math.random()<.25?.95:0;PD.night=PD.W>0;return _s.apply(this,arguments)}}
/* ---------- 2. FLAQUES ---------- */
const PD={key:'',list:[],W:0,night:0,lt:0,sp:0};
const hh=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
function build(){const k=(MAP&&MAP.id)+':'+(roads?roads.length:0);if(PD.key===k)return;PD.key=k;PD.list=[];if(MAP&&MAP.prestige&&MAP.id!=='neotunis')return;if(!roads)return;const city=MAP&&(MAP.st==='city'||MAP.id==='city');
  for(const r of roads){for(let i=1;i<r.length;i++){const[ax,ay]=r[i-1],[bx,by]=r[i],L=Math.hypot(bx-ax,by-ay);if(L<40)continue;const nx=-(by-ay)/L,ny=(bx-ax)/L,hw=city?40:16;
      for(let d=50;d<L-30;d+=110){const q=hh(ax+d|0,ay|0);if(q>.6)continue;const u=d/L,o=(hh(ay|0,ax+d|0)-.5)*2*hw*.8,x=ax+(bx-ax)*u+nx*o,y=ay+(by-ay)*u+ny*o;if(isWater(x,y)||bldAt(x,y))continue;
        const s=10+q*48,parts=[];const n=2+(q*7|0)%3;for(let j=0;j<n;j++){const a=hh(j,x|0)*TAU,rr=s*(.3+.4*hh(y|0,j));parts.push([Math.cos(a)*rr,Math.sin(a)*rr*.7,s*(.55+.5*hh(j+3,x|0)),s*(.35+.3*hh(j+5,y|0)),hh(j+9,x|0)*3])}
        PD.list.push({x,y,s,p:parts,th:q})}}}}
function puddles(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;build();const t=TIME,dt=clamp(t-(PD.lt||t),0,.1);PD.lt=t;const rain=document.body.classList.contains('sfRain');
  PD.W=rain?Math.min(1,PD.W+dt/18):Math.max(0,PD.W-dt/(PD.night?260:110));if(PD.W<.02)return;const W=PD.W,night=stats.tod==='night',dusk=(SUNK||0)>.5;
  for(const P of PD.list){const vis2=Math.min(1,W*1.4-P.th*.9);if(vis2<=0||!vis(P.x,P.y,P.s*1.6))continue;ctx.save();ctx.translate(P.x,P.y);
    /* bord mouillé plus sombre */
    ctx.globalAlpha=vis2*.45;ctx.fillStyle=night?'#0d0f14':'#2b2620';ctx.beginPath();for(const[x,y,a,b,r]of P.p){ctx.moveTo(x+a*1.18,y);ctx.ellipse(x,y,a*1.18,b*1.25,r,0,TAU)}ctx.fill();
    /* eau qui reflète le ciel */
    ctx.globalAlpha=vis2*.62;const g=ctx.createLinearGradient(-P.s,-P.s,P.s,P.s);if(night){g.addColorStop(0,'#2a3448');g.addColorStop(1,'#10141d')}else if(dusk){g.addColorStop(0,'#f2b27a');g.addColorStop(.5,'#9b8fa6');g.addColorStop(1,'#4d5870')}else{g.addColorStop(0,rain?'#8e98a1':'#a7b3bd');g.addColorStop(.5,rain?'#5f6870':'#6b7782');g.addColorStop(1,rain?'#3c434a':'#40484f')}
    ctx.fillStyle=g;ctx.beginPath();for(const[x,y,a,b,r]of P.p){ctx.moveTo(x+a,y);ctx.ellipse(x,y,a,b,r,0,TAU)}ctx.fill();
    /* nuage et reflet de lumière qui glissent */
    ctx.save();ctx.clip();ctx.globalAlpha=vis2*(night?.2:.22);ctx.fillStyle='#ffffff';const cx=((t*6+P.x)%(P.s*3))-P.s*1.5;ctx.beginPath();ctx.ellipse(cx,-P.s*.2,P.s*.7,P.s*.25,0,0,TAU);ctx.fill();
    ctx.globalAlpha=vis2*.6;ctx.fillStyle=night?'rgba(255,220,150,.6)':'#ffffff';ctx.beginPath();ctx.ellipse(-P.s*.3,-P.s*.25,P.s*.22,P.s*.05,-.5,0,TAU);ctx.fill();
    if(rain){ctx.strokeStyle='rgba(235,245,255,.7)';ctx.lineWidth=.8;for(let i=0;i<3;i++){const u=(t*1.3+i/3+P.th*7)%1,a=hh(i+(t*1.3+i/3+P.th*7|0),P.x|0)*TAU,rr=hh(P.y|0,i)*P.s*.5;ctx.globalAlpha=vis2*(1-u)*.8;ctx.beginPath();ctx.arc(Math.cos(a)*rr,Math.sin(a)*rr*.6,1+u*7,0,TAU);ctx.stroke()}}
    ctx.restore();ctx.restore()}
  /* éclaboussures quand on marche ou roule dedans */
  if(game.mode==='play'&&t>PD.sp){PD.sp=t+.12;for(const e of ents){if(!e.alive||e.inPlane||e.air>0)continue;const sp=e._pdx===undefined?0:Math.hypot(e.x-e._pdx,e.y-e._pdy)/.12;e._pdx=e.x;e._pdy=e.y;if(sp<30&&!e.veh)continue;if(!vis(e.x,e.y,40))continue;
      for(const P of PD.list){if(Math.abs(P.x-e.x)>P.s||Math.abs(P.y-e.y)>P.s)continue;if(Math.min(1,W*1.4-P.th*.9)<.3)continue;puff(e.x,e.y,e.veh?10:4,'rgba(200,220,235,.85)',e.veh?160:70,.35,e.veh?3:2,40);break}}}}
{const _d=drawScorches;drawScorches=function(){try{puddles()}catch(e){}return _d.apply(this,arguments)}}
{let shown=0;setInterval(()=>{try{if(game.mode==='play'&&PD.night&&!(MAP&&MAP.prestige)&&!shown&&matchT>8&&matchT<20&&player&&player.alive&&!player.inPlane){shown=1;sysFeed('🌧️ '+SL('Il a plu cette nuit : les routes sont pleines de flaques','It rained last night: the roads are full of puddles','طاحت النوّ البارح: الطرقات مليانة برك'),4,'tip')}if(game.mode!=='play')shown=0}catch(e){}},1000)}
}
