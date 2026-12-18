/* ===== v3.57 — Quai de départ équitable : cibles d'entraînement à abattre, objets du quai mis de côté pendant l'attente, munitions et armes remises à zéro au décollage ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const D={set:false,tg:[],stash:[],snap:null,hit:0};
function setup(){const W=self.SFWAIT;D.set=true;D.tg=[];D.stash=[];D.hit=0;
  /* objets autour du quai : mis de côté jusqu'au décollage */
  for(let i=items.length-1;i>=0;i--){const it=items[i];if(it.alive&&Math.hypot(it.x-W.x,it.y-W.y)<420){D.stash.push(it);items.splice(i,1)}}
  /* sauvegarde de l'équipement du joueur */
  const p=player;D.snap={slots:p.slots.map(s=>s?Object.assign({},s):null),cur:p.cur,ammo:Object.assign({},p.ammo),hp:p.hp,vest:p.vest,vestLvl:p.vestLvl,helmet:p.helmet};
  /* cibles : face au joueur, en arc */
  const base=Math.random()*TAU;let n=0;for(let k=0;k<30&&n<6;k++){const a=base+n*.55+(k>12?Math.random():0),r=150+(n%3)*45,x=W.x+Math.cos(a)*r,y=W.y+Math.sin(a)*r;
    if(isWater(x,y)||bldAt(x,y)||pointBlocked(x,y,14))continue;D.tg.push({x,y,a:Math.atan2(W.y-y,W.x-x),down:0,fall:0,hits:0});n++}
  try{if(D.tg.length)sysFeed('🎯 '+SL('Cibles d\'entraînement sur le quai : abats-les avant le décollage !','Training targets on the dock: knock them down before take-off!','أهداف تدريب: طيّحهم قبل الإقلاع!'),3.5,'tip')}catch(e){}}
function teardown(){D.set=false;for(const it of D.stash){it.alive=true;items.push(it)}D.stash=[];
  const s=D.snap,p=player;if(s&&p&&p.alive){p.slots=s.slots;p.cur=s.cur;p.ammo=s.ammo;p.hp=s.hp;p.vest=s.vest;p.vestLvl=s.vestLvl;p.helmet=s.helmet}D.snap=null;
  if(D.tg.length){try{sysFeed('🎯 '+SL('Entraînement : '+D.hit+'/'+D.tg.length+' cibles abattues','Training: '+D.hit+'/'+D.tg.length+' targets down'),3,D.hit===D.tg.length?'good':'info')}catch(e){}}D.tg=[]}
function shots(dt){for(let i=bullets.length-1;i>=0;i--){const b=bullets[i];if(b.o!==player)continue;const nx=b.x+b.vx*dt,ny=b.y+b.vy*dt;
  for(const t of D.tg){if(t.down)continue;if(segCirc(b.x,b.y,nx,ny,t.x,t.y,11)>=0){bullets.splice(i,1);t.hits++;t.wob=.25;
    for(let k=0;k<6;k++)parts.push({x:t.x,y:t.y,vx:rand(-90,90),vy:rand(-90,90),l:.35,m:.35,s:rand(1.5,3),c:k%2?'#d9b37c':'#7a5230',g:0});
    if(t.hits>=2){t.down=1;D.hit++;try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.3,0),tt=AC.currentTime;tone(o,tt,.08,'square',880,660,.18);tone(o,tt+.08,.12,'square',1320,990,.16)}}catch(e){}
      if(D.hit===D.tg.length){try{sysFeed('🏅 '+SL('Toutes les cibles sont tombées, tireur d\'élite !','All targets down, sharpshooter!','طيّحت الكل!'),3,'good')}catch(e){}}}
    else{try{if(AC&&stats.sound&&vOK(.4)){const o=sOut(.25,0),tt=AC.currentTime;tone(o,tt,.06,'triangle',520,400,.15)}}catch(e){}}break}}}}
try{const _u=update;update=function(dt){const W=self.SFWAIT;try{if(W&&W.on&&game.mode==='play'){if(!D.set)setup();shots(dt)}else if(D.set)teardown()}catch(e){}
  const r=_u.apply(this,arguments);try{for(const t of D.tg){if(t.down&&t.fall<1)t.fall=Math.min(1,t.fall+dt*3);if(t.wob>0)t.wob-=dt}}catch(e){}return r}}catch(e){}
try{const _s=startMatch;startMatch=function(){D.set=false;D.tg=[];D.stash=[];D.snap=null;return _s.apply(this,arguments)}}catch(e){}
function draw(){if(!D.tg.length||(game.mode!=='play'&&game.mode!=='paused'))return;
  for(const t of D.tg){if(!vis(t.x,t.y,40))continue;ctx.save();ctx.translate(t.x,t.y);ctx.rotate(t.a+Math.PI/2);
    ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(3,4,12,5,0,0,TAU);ctx.fill();
    ctx.fillStyle='#6b4a2a';ctx.fillRect(-12,-2,24,4);ctx.fillRect(-2,-4,4,8);
    const f=t.fall,wob=t.wob>0?Math.sin(t.wob*60)*.12:0;ctx.save();ctx.translate(0,-2);ctx.scale(1,Math.max(.15,1-f*.85));ctx.rotate(wob);
    ctx.fillStyle='#e9dcc0';ctx.beginPath();ctx.arc(0,-14,11,0,TAU);ctx.fill();ctx.strokeStyle='#5a3d22';ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='#e70013';ctx.beginPath();ctx.arc(0,-14,7.5,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-14,4.5,0,TAU);ctx.fill();ctx.fillStyle='#e70013';ctx.beginPath();ctx.arc(0,-14,2,0,TAU);ctx.fill();
    ctx.fillStyle='#8a6238';ctx.fillRect(-1.5,-4,3,6);ctx.restore();
    if(t.down){ctx.fillStyle='#4fe070';ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.fillText('✔',0,10)}ctx.restore()}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{draw()}catch(e){}return r}}
}
