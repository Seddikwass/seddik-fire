/* ===== v3.41 — Devantures des boutiques : stores rayés, enseignes (pharmacie à croix verte, café, boulangerie, taxiphone, boucherie…) qui s'allument au crépuscule + pharmacie de garde (+20 PV une fois) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const KINDS=[{k:'ph',t:'PHARMACIE',ar:'صيدلية',c:['#1f8a4c','#f4f4ee'],n:'#3dff8a'},{k:'cafe',t:'CAFÉ',ar:'مقهى',c:['#7a3b1c','#e8d2a8'],n:'#ffb35a'},{k:'pain',t:'BOULANGERIE',ar:'مخبزة',c:['#c9a227','#fff4d6'],n:'#ffd36a'},
  {k:'tel',t:'TAXIPHONE',ar:'تاكسيفون',c:['#1f5fa8','#eef4ff'],n:'#6ab8ff'},{k:'bou',t:'BOUCHERIE',ar:'جزّار',c:['#a32020','#f6e6e6'],n:'#ff6a5a'},{k:'epi',t:'ÉPICERIE',ar:'عطّار',c:['#2f7d6d','#eafbf6'],n:'#7affd9'}];
const SH={key:'',list:[]};const hb=b=>((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;
function build(){const k=(MAP&&MAP.id)+':'+blds.length;if(SH.key===k)return;SH.key=k;SH.list=[];let ph=0;
  for(const b of blds){if(b.pr)continue;if(!/^(shop|market)$/.test(b.st||'')&&!(b.st==='res'&&hb(b)%3===0)&&!(b.st==='house'&&MAP.id!=='ville'&&hb(b)%6===0))continue;if(b.w<50||b.h<40||b.tun)continue;const h=hb(b);
    const S=[[b.x+b.w/2,b.y+b.h,0,1,b.w],[b.x+b.w/2,b.y,0,-1,b.w],[b.x+b.w,b.y+b.h/2,1,0,b.h],[b.x,b.y+b.h/2,-1,0,b.h]];let side=null;
    for(const s of S){if(typeof nearRoad==='function'&&nearRoad(s[0]+s[2]*45,s[1]+s[3]*45,60)){side=s;break}}if(!side)side=S[h%4];
    let kd=KINDS[h%KINDS.length];if(!ph&&h%3===0){kd=KINDS[0]}if(kd.k==='ph')ph++;
    SH.list.push({b,x:side[0],y:side[1],nx:side[2],ny:side[3],L:Math.min(side[4]*.7,110),kd,h,flick:h%7===0,used:0})}
  if(!ph&&SH.list.length)SH.list[0].kd=KINDS[0]}
function awning(s,night,dusk){const H=34,sc=1+PK*H,ox=cam.x*(1-sc),oy=cam.y*(1-sc)+PTY*H;ctx.save();ctx.translate(ox,oy);ctx.scale(sc,sc);ctx.translate(s.x,s.y);const rot=Math.atan2(s.ny,s.nx)-Math.PI/2;ctx.rotate(rot);
  if(self.SFRU){const lit=night||dusk>.3,fl=s.flick?(Math.sin(TIME*23)*Math.sin(TIME*7.3)>.2?1:.15):1,on=lit?fl:0,e=SFRU.store(s,rot,s.L,on);if(e){if(on>.5){ctx.globalCompositeOperation='lighter';const r=s.L*.55,gg=ctx.createRadialGradient(0,e-6,0,0,e-6,r);gg.addColorStop(0,s.kd.n+'40');gg.addColorStop(1,s.kd.n+'00');ctx.fillStyle=gg;ctx.fillRect(-r,e-6-r,r*2,r*2)}ctx.restore();return}}
  const L=s.L,D=16,[c1,c2]=s.kd.c;/* ombre du store sur le trottoir */ctx.save();ctx.globalAlpha=.25;ctx.fillStyle='#000';ctx.fillRect(-L/2+6,6,L,D+4);ctx.restore();
  const n=Math.max(4,Math.round(L/10));for(let i=0;i<n;i++){ctx.fillStyle=i%2?c2:c1;ctx.beginPath();ctx.moveTo(-L/2+i*L/n,0);ctx.lineTo(-L/2+(i+1)*L/n,0);ctx.lineTo(-L/2+(i+1)*L/n+1,D);ctx.lineTo(-L/2+i*L/n-1,D);ctx.closePath();ctx.fill()}
  const g=ctx.createLinearGradient(0,0,0,D);g.addColorStop(0,'rgba(0,0,0,.25)');g.addColorStop(.5,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(0,0,0,.18)');ctx.fillStyle=g;ctx.fillRect(-L/2,0,L,D);
  for(let i=0;i<n;i++){ctx.fillStyle=i%2?c2:c1;ctx.beginPath();ctx.arc(-L/2+(i+.5)*L/n,D,L/n/2,0,Math.PI);ctx.fill()}
  /* enseigne */const lit=night||dusk>.3,fl=s.flick?(Math.sin(TIME*23)*Math.sin(TIME*7.3)>.2?1:.15):1,on=lit?fl:0;const bw=Math.min(L*.8,8+s.kd.t.length*6.2);
  ctx.fillStyle='#1c1c1e';ctx.fillRect(-bw/2,D+3,bw,11);ctx.strokeStyle=on?s.kd.n:'#555';ctx.lineWidth=1;ctx.strokeRect(-bw/2+.5,D+3.5,bw-1,10);
  ctx.font='bold 8px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=on?s.kd.n:'#d8d8d0';{const tx=LANG==='ar'?s.kd.ar:s.kd.t;if(Math.cos(rot)<-.5){ctx.save();ctx.translate(0,D+8.6);ctx.rotate(Math.PI);ctx.fillText(tx,0,0);ctx.restore()}else ctx.fillText(tx,0,D+8.6)}
  if(s.kd.k==='ph'){const bl=lit?(Math.sin(TIME*4)>0?1:.55):.8;ctx.save();ctx.translate(bw/2+9,D+8);ctx.fillStyle=lit?'rgba(60,255,140,'+bl+')':'#1f8a4c';ctx.fillRect(-2.2,-7,4.4,14);ctx.fillRect(-7,-2.2,14,4.4);
    if(lit){ctx.globalCompositeOperation='lighter';const gg=ctx.createRadialGradient(0,0,0,0,0,26);gg.addColorStop(0,'rgba(60,255,140,'+(.45*bl)+')');gg.addColorStop(1,'rgba(60,255,140,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(0,0,26,0,TAU);ctx.fill()}ctx.restore()}
  if(on>.5){ctx.globalCompositeOperation='lighter';const gg=ctx.createRadialGradient(0,D+8,0,0,D+8,bw*.8);gg.addColorStop(0,s.kd.n+'55');gg.addColorStop(1,s.kd.n+'00');ctx.fillStyle=gg;ctx.fillRect(-bw,D-20,bw*2,56)}
  ctx.restore()}
function spill(s){/* lumière de la vitrine sur le trottoir la nuit */const x=s.x+s.nx*26,y=s.y+s.ny*26,r=s.L*.55;ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,215,150,.22)');g.addColorStop(1,'rgba(255,215,150,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.restore()}
function fronts(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;build();const night=stats.tod==='night',dusk=night?1:clamp(((SUNK||0)-.55)/.3,0,1);
  for(const s of SH.list){if(!vis(s.x,s.y,s.L+40))continue;if(s.b.al!=null&&s.b.al<.6)continue;if(night||dusk>.4)spill(s);awning(s,night,dusk)}}
function pharm(){if(game.mode!=='play'||!player||!player.alive||player.inPlane)return;for(const s of SH.list){if(s.kd.k!=='ph'||s.used)continue;const x=s.x+s.nx*22,y=s.y+s.ny*22;if(Math.hypot(player.x-x,player.y-y)<55&&player.hp<80){s.used=1;const g=Math.min(20,100-player.hp);player.hp+=g;
    sysFeed('⚕️ '+SL('Pharmacie de garde : premiers soins · +'+g+' PV','On-duty pharmacy: first aid · +'+g+' HP','صيدلية الحراسة: إسعافات · +'+g),3,'tip');try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.3,0),t=AC.currentTime;tone(o,t,.12,'sine',660,660,.2);tone(o,t+.12,.2,'sine',880,880,.2)}}catch(e){}}}}
{const _b=drawBirds;drawBirds=function(){try{fronts()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){SH.key='';return _s.apply(this,arguments)}}
setInterval(()=>{try{pharm()}catch(e){}},300);
}
