/* ===== v2.88 — Orage sur l'île : pluie, éclairs, tonnerre et flaques ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
let WX=false,nextL=0,flash=0,PUD=[],DR=[],SPL=[],nbuf=null;
const sand=()=>{const d=new Date().getDay();return d===1||d===4};
function thunder(dist){try{if(!AC||!AU.sfx)return;if(!nbuf){const n=AC.sampleRate*3;nbuf=AC.createBuffer(1,n,AC.sampleRate);const d=nbuf.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}}
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime;s.buffer=nbuf;f.type='lowpass';f.frequency.value=dist>.5?260:520;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(dist>.5?.5:.9,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+2.8);s.connect(f);f.connect(g);g.connect(AU.sfx);s.start(t);s.stop(t+3)}catch(e){}}
function banner(){try{let b=document.getElementById('sfWx');if(!b){b=document.createElement('div');b.id='sfWx';document.body.appendChild(b)}
  b.textContent=SL('⛈ Orage sur l\'île !','⛈ Storm over the island!','⛈ عاصفة على الجزيرة!');b.className='';void b.offsetWidth;b.className='on'}catch(e){}}
function start(){WX=false;PUD=[];SPL=[];document.body.classList.remove('sfRain');
  try{if(reduceMotion||sand()||(MAP&&(MAP.st==='sahara'||MAP.gen==='desert'))||!(MDcur&&!MDcur.nostat)&&false)return;if(Math.random()>.22&&!/[?&]orage/.test(location.search))return;WX=true;document.body.classList.add('sfRain');nextL=TIME+6+Math.random()*8;
    for(let i=0;i<160&&PUD.length<90;i++){const x=200+Math.random()*(WS-400),y=200+Math.random()*(WS-400);if(isWater(x,y)||(typeof bldAt==='function'&&bldAt(x,y)))continue;PUD.push({x,y,r:14+Math.random()*26,a:Math.random()*TAU,e:.45+Math.random()*.35})}
    setTimeout(banner,2500)}catch(e){WX=false}}
/* flaques au sol : elles grandissent pendant la partie et ondulent sous les gouttes */
function ground(){if(!WX||game.mode!=='play'&&game.mode!=='paused')return;const g=Math.min(1,.35+matchT/60);ctx.save();
  for(const p of PUD){if(!vis(p.x,p.y,p.r*2))continue;const r=p.r*g;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.scale(1,p.e);
    ctx.fillStyle='rgba(40,52,64,.42)';ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.fillStyle='rgba(170,195,220,.22)';ctx.beginPath();ctx.arc(-r*.25,-r*.25,r*.55,0,TAU);ctx.fill();
    if(Q.hi)for(let k=0;k<2;k++){const ph=(TIME*1.3+k*.5+p.x*.01)%1,rx=(Math.sin(p.y+k*9+Math.floor(TIME*1.3+k*.5+p.x*.01)*3.7))*r*.5;ctx.strokeStyle='rgba(220,235,255,'+(.5*(1-ph))+')';ctx.lineWidth=1;ctx.beginPath();ctx.arc(rx,rx*.6,2+ph*9,0,TAU);ctx.stroke()}
    ctx.restore()}ctx.restore()}
/* pluie et éclairs, par-dessus l'image */
function sky(){if(!WX||game.mode!=='play'&&game.mode!=='paused')return;if(!player||player.inPlane&&false)return;const W=VW,H=VH,n=LOWD?70:Q.hi?220:130;
  while(DR.length<n)DR.push({x:Math.random()*W,y:Math.random()*H,l:8+Math.random()*14,v:.7+Math.random()*.6});DR.length=n;
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='rgba(18,28,42,.2)';ctx.fillRect(0,0,W,H);
  const dt=1/60;ctx.strokeStyle='rgba(205,220,240,.55)';ctx.lineWidth=1.3;ctx.beginPath();
  for(const d of DR){d.x+=-140*d.v*dt;d.y+=620*d.v*dt;if(d.y>H+20||d.x<-20){d.y=-20;d.x=Math.random()*(W+120);if(SPL.length<60&&Math.random()<.5)SPL.push({x:Math.random()*W,y:Math.random()*H,t:0})}
    ctx.moveTo(d.x,d.y);ctx.lineTo(d.x+d.l*.22,d.y-d.l)}ctx.stroke();
  ctx.strokeStyle='rgba(220,232,250,.35)';for(let i=SPL.length-1;i>=0;i--){const s=SPL[i];s.t+=dt;if(s.t>.35){SPL.splice(i,1);continue}ctx.globalAlpha=1-s.t/.35;ctx.beginPath();ctx.ellipse(s.x,s.y,1+s.t*14,(1+s.t*14)*.5,0,0,TAU);ctx.stroke()}
  ctx.globalAlpha=1;
  if(TIME>nextL){nextL=TIME+9+Math.random()*14;flash=1;const far=Math.random();setTimeout(()=>thunder(far),300+far*1800)}
  if(flash>0){const f=flash>.75?1:flash>.55?.25:flash>.4?.8:flash;ctx.fillStyle='rgba(235,240,255,'+(f*.55)+')';ctx.fillRect(0,0,W,H);flash-=dt*2.4}
  ctx.restore()}
{const _s=startMatch;startMatch=function(){const r=_s.apply(this,arguments);start();return r}}
{const _f=finish;finish=function(){WX=false;document.body.classList.remove('sfRain');return _f.apply(this,arguments)}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{ground()}catch(e){}return r}}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_a.apply(this,arguments);try{sky()}catch(e){}return r}}
}
