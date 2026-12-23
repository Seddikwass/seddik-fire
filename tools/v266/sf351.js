/* ===== v3.51 — Sièges d'entreprises sur chaque carte : grands bâtiments modernes avec nom et logo sur le toit, parking, antenne, citernes, butin rare à l'intérieur ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* entreprises fictives */
const CO=[
 {n:'SEDDIK TELECOM',k:'tel',st:'glass',c:['#e63946','#ffffff'],ic:'📡'},
 {n:'CARTHAGE ÉNERGIE',k:'sol',st:'shop',c:['#f4a261','#1d3557'],ic:'⚡'},
 {n:'BANQUE DE L\'OLIVIER',k:'bank',st:'glass',c:['#2a9d8f','#f1faee'],ic:'🏦'},
 {n:'DJERBA LOGISTIQUE',k:'log',st:'port',c:['#264653','#e9c46a'],ic:'📦'},
 {n:'SAHARA PÉTROLE',k:'oil',st:'port',c:['#9b2226','#ee9b00'],ic:'🛢️'},
 {n:'MÉDINA TEXTILES',k:'tex',st:'shop',c:['#6a4c93','#ffca3a'],ic:'🧵'},
 {n:'TUNIS MOTORS',k:'car',st:'port',c:['#1d3557','#a8dadc'],ic:'🚗'},
 {n:'CLINIQUE EL AMEN',k:'med',st:'glass',c:['#ffffff','#2a9d8f'],ic:'🏥'},
 {n:'KAIROUAN TAPIS',k:'tex',st:'shop',c:['#bc4749','#f2e8cf'],ic:'🧶'},
 {n:'CAP BON AGRO',k:'agro',st:'port',c:['#386641','#f2e8cf'],ic:'🍊'}];
const L=self.SFCO=[];
function landOK(x,y,w,h){for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){const px=x-50+(w+100)*i/4,py=y-50+(h+100)*j/4;if(px<120||py<120||px>WS-120||py>WS-120||isWater(px,py))return false}return true}
function place(){L.length=0;if(!MAP||MAP.prestige)return;const th=mapTheme();
  let pool=CO.slice();if(th==='desert')pool=pool.filter(c=>c.k!=='agro');else pool=pool.filter(c=>c.k!=='oil'||th==='coast');
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(SR()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  const want=th==='city'?4:5;let tries=0;const _lx=LXF;LXF=null;
  try{for(const co of pool){if(L.length>=want)break;let ok=false;
    for(let t=0;t<90&&!ok;t++){tries++;const w=Math.round(sr(210,290)),h=Math.round(sr(170,230)),x=Math.round(sr(200,WS-200-w)),y=Math.round(sr(200,WS-200-h));
      const PX=x,PY=y+h+18,PW=w,PH=92;/* parking au sud */
      if(!landOK(x,y,w,h+120))continue;if(typeof coastX==='function'&&th==='coast'&&x+w+160>coastX(y+h/2))continue;
      let bad=false;for(const b of blds)if(x<b.x+b.w+90&&x+w+90>b.x&&y<b.y+b.h+90&&y+h+200>b.y){bad=true;break}if(bad)continue;
      for(const p of PAVED)if(x<p.x+p.w+40&&x+w+40>p.x&&y<p.y+p.h+40&&y+h+140>p.y){bad=true;break}if(bad)continue;
      const RM=th==='city'?70:0;if(nearRoad(x+w/2,y+h/2,Math.max(w,h)*.62+40+RM)||nearRoad(PX+PW/2,PY+PH/2,110+RM)||nearRoad(PX,PY+PH/2,60+RM)||nearRoad(PX+PW,PY+PH/2,60+RM))continue;
      if(typeof LAKE!=='undefined'&&dd2(x+w/2,y+h/2,LAKE.x,LAKE.y)<(LAKE.r+300)**2)continue;
      if(typeof LX!=='undefined'&&LX.heli&&dd2(x+w/2,y+h/2,LX.heli[0],LX.heli[1])<320*320)continue;
      if(fields&&fields.some(f=>x<f.x+f.w+20&&x+w+20>f.x&&y<f.y+f.h+20&&y+h+130>f.y))continue;
      /* on dégage le terrain (arbres, rochers, buissons, caisses) */
      const inR=(px,py,m)=>px>x-m&&px<x+w+m&&py>y-m&&py<y+h+130+m;
      for(let k=trees.length-1;k>=0;k--)if(inR(trees[k].x,trees[k].y,30))trees.splice(k,1);
      for(let k=bushes.length-1;k>=0;k--)if(inR(bushes[k].x,bushes[k].y,20))bushes.splice(k,1);
      for(let k=occ.length-1;k>=0;k--)if(inR(occ[k].x,occ[k].y,20))occ.splice(k,1);
      for(let k=solids.length-1;k>=0;k--){const c=solids[k];if(c.t==='c'&&inR(c.x,c.y,c.r+10))solids.splice(k,1);else if(c.t==='r'&&c.k!=='wall'&&inR(c.x+c.w/2,c.y+c.h/2,30))solids.splice(k,1)}
      if(typeof crates!=='undefined')for(let k=crates.length-1;k>=0;k--){const c=crates[k];if(inR(c.x+22,c.y+22,30))crates.splice(k,1)}
      const b=bld(x,y,w,h,co.st,[['s',.5],[SR()<.5?'w':'e',.5]]);b._co=co;b.fh=co.st==='glass'?62:co.st==='shop'?38:36;
      L.push({b,co,px:PX,py:PY,pw:PW,ph:PH,cars:Array.from({length:Math.floor(sr(2,6))},()=>({i:Math.floor(SR()*8),c:['#d62828','#f1faee','#1d3557','#2b2d42','#e9c46a','#8d99ae','#457b9d'][Math.floor(SR()*7)]})),seen:false});ok=true}}}
  catch(e){console.warn('sf351',e)}LXF=_lx}
{const _f=finishWorld;finishWorld=function(){try{place()}catch(e){}return _f.apply(this,arguments)}}
/* butin rare : chaque siège cache 2 objets militaires en plus */
{const _s=spawnLoot;spawnLoot=function(){const r=_s.apply(this,arguments);try{for(const o of L){const b=o.b;for(let i=0;i<2;i++){const x=rand(b.x+T+40,b.x+b.w-T-40),y=rand(b.y+T+40,b.y+b.h-T-40);if(!pointBlocked(x,y,14))spawnCode(rollTable(LOOT_M),x,y)}}}catch(e){}return r}}
/* au sol : parking, voitures garées, totem, citernes */
function ground(){if(game.mode!=='play'&&game.mode!=='paused')return;if(!L.length)return;const nt=stats.tod==='night';ctx.save();
  for(const o of L){if(!vis(o.px+o.pw/2,o.py+o.ph/2,o.pw))continue;const{px,py,pw,ph}=o;
    ctx.fillStyle='#4a4c52';ctx.fillRect(px,py,pw,ph);ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=2;ctx.strokeRect(px,py,pw,ph);
    ctx.fillStyle='#c8c4b8';ctx.fillRect(px,py-4,pw,4);
    ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=2;const n=Math.floor(pw/34);for(let i=0;i<=n;i++){const x=px+8+i*((pw-16)/n);ctx.beginPath();ctx.moveTo(x,py+8);ctx.lineTo(x,py+44);ctx.stroke()}
    ctx.fillStyle='rgba(255,255,255,.55)';ctx.font='bold 13px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText('P',px+pw-14,py+ph-12);
    for(const c of o.cars){if(c.i>=n)continue;const x=px+8+(c.i+.5)*((pw-16)/n),y=py+26;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-8,y-13,18,30);ctx.fillStyle=c.c;ctx.beginPath();ctx.roundRect?ctx.roundRect(x-9,y-15,18,30,4):ctx.rect(x-9,y-15,18,30);ctx.fill();
      ctx.fillStyle='rgba(30,45,60,.85)';ctx.fillRect(x-7,y-9,14,6);ctx.fillRect(x-7,y+6,14,4);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x-7,y-3,14,9)}
    /* totem avec logo à l'entrée */
    const tx=px+18,ty=py+ph-18;ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(tx-10,ty-4,24,10);ctx.fillStyle=o.co.c[0];ctx.fillRect(tx-12,ty-8,24,12);ctx.fillStyle=o.co.c[1];ctx.font='9px system-ui';ctx.textAlign='center';ctx.fillText(o.co.ic,tx,ty+1);
    if(nt){ctx.globalCompositeOperation='screen';for(let i=0;i<2;i++){const lx=px+pw*(i?.75:.25),ly=py+ph*.6,g=ctx.createRadialGradient(lx,ly,0,lx,ly,60);g.addColorStop(0,'rgba(255,220,150,.35)');g.addColorStop(1,'rgba(255,220,150,0)');ctx.fillStyle=g;ctx.fillRect(lx-60,ly-60,120,120)}ctx.globalCompositeOperation='source-over'}
    if(o.co.k==='oil'||o.co.k==='log'){const b=o.b;for(let i=0;i<(o.co.k==='oil'?3:0);i++){const cx=b.x+b.w+40,cy=b.y+30+i*60;if(cx>WS-60||isWater(cx,cy))continue;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(cx+8,cy+8,24,0,TAU);ctx.fill();const g=ctx.createRadialGradient(cx-8,cy-8,2,cx,cy,24);g.addColorStop(0,'#f5f3ee');g.addColorStop(1,'#a9a69e');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,24,0,TAU);ctx.fill();ctx.strokeStyle=o.co.c[0];ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,18,0,TAU);ctx.stroke()}}}
  ctx.restore()}
/* sur le toit : nom et logo, antenne, panneaux solaires, avec la parallaxe */
function roofs(){if(game.mode!=='play'&&game.mode!=='paused')return;if(!L.length)return;
  for(const o of L){const b=o.b;if(b.al!=null&&b.al<.6)continue;if(!vis(b.x+b.w/2,b.y+b.h/2,b.w))continue;const _h=b.fh||FH,_sc=1+PK*_h;
    ctx.save();ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc);if(b.al!=null&&b.al<1)ctx.globalAlpha=b.al;
    const cx=b.x+b.w/2,cy=b.y+b.h/2,co=o.co;
    if(co.k==='sol'||co.k==='agro'){ctx.fillStyle='#1f3a5f';for(let i=0;i<4;i++)for(let j=0;j<2;j++){const x=b.x+24+i*((b.w-48)/4),y=b.y+20+j*28;ctx.fillRect(x,y,(b.w-48)/4-6,22);ctx.strokeStyle='rgba(160,200,255,.4)';ctx.lineWidth=1;ctx.strokeRect(x,y,(b.w-48)/4-6,22)}}
    /* bandeau logo */
    const bw=Math.min(b.w-30,b.w*.86),bh=34,by=cy+(co.k==='sol'||co.k==='agro'?22:0);
    ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(cx-bw/2+3,by-bh/2+3,bw,bh);ctx.fillStyle=co.c[0];ctx.fillRect(cx-bw/2,by-bh/2,bw,bh);ctx.fillStyle=co.c[1];ctx.fillRect(cx-bw/2,by+bh/2-5,bw,5);
    ctx.fillStyle=co.c[1];let fs=15;ctx.font='900 '+fs+'px system-ui,sans-serif';while(ctx.measureText(co.n).width>bw-40&&fs>8){fs--;ctx.font='900 '+fs+'px system-ui,sans-serif'}
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(co.n,cx+10,by-1);ctx.font='16px system-ui';ctx.fillText(co.ic,cx-bw/2+16,by-1);
    if(co.k==='tel'||co.k==='bank'){const mx=b.x+b.w-30,my=b.y+28;ctx.fillStyle='#d9d9d9';ctx.beginPath();ctx.arc(mx,my,10,0,TAU);ctx.fill();ctx.strokeStyle='#888';ctx.lineWidth=2;ctx.stroke();
      if(co.k==='tel'){ctx.strokeStyle='#bbb';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(mx-6,my);ctx.lineTo(mx+6,my);ctx.moveTo(mx,my-6);ctx.lineTo(mx,my+6);ctx.stroke();const on=(TIME*1.4)%1<.5;ctx.fillStyle=on?'#ff3b30':'#6b1a16';ctx.beginPath();ctx.arc(mx,my,3,0,TAU);ctx.fill()}}
    if(co.k==='med'){ctx.fillStyle='#e63946';ctx.fillRect(b.x+22,b.y+22,26,8);ctx.fillRect(b.x+31,b.y+13,8,26)}
    if(co.k==='car'||co.k==='log'||co.k==='oil'){ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=2;for(let x=b.x+20;x<b.x+b.w-14;x+=22){ctx.beginPath();ctx.moveTo(x,b.y+12);ctx.lineTo(x,by-bh/2-6);ctx.stroke()}}
    ctx.restore()}}
{const _d=drawScorches;drawScorches=function(){try{ground()}catch(e){}return _d.apply(this,arguments)}}
{const _b=drawBirds;drawBirds=function(){try{roofs()}catch(e){}return _b.apply(this,arguments)}}
/* annonce quand on entre dans un siège */
setInterval(()=>{try{if(game.mode!=='play'||!player||!player.alive){if(game.mode!=='play')for(const o of L)o.seen=false;return}
  for(const o of L){if(o.seen)continue;const b=o.b;if(player.x>b.x&&player.x<b.x+b.w&&player.y>b.y&&player.y<b.y+b.h){o.seen=true;sysFeed(o.co.ic+' '+SL('Siège de '+o.co.n+' : du matériel rare est caché ici !','Headquarters of '+o.co.n+': rare gear is hidden here!','مقرّ '+o.co.n+': فمّا عتاد نادر مخبّي هوني!'),3.5,'info')}}}catch(e){}},400);
}
