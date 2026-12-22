/* ===== v3.83 — Lobby et écran de fin en vraie 3D (scène calculée avec Blender) : baie tunisienne, estrade en zellige, escouade, jeep ; feux d'artifice de victoire ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* repères dans l'image 1920x864 : centre de l'estrade, largeur de l'estrade */
const PX=.5,PY=.752,PW=.297,AR=1920/864;
const F={jour:'assets/lobby/baie_jour.webp',nuit:'assets/lobby/baie_nuit.webp'};
function mk(par,id){let d=document.getElementById(id);if(d)return d;d=document.createElement('div');d.id=id;d.className='sfScn';d.setAttribute('aria-hidden','true');d.innerHTML='<div class="im"></div><canvas></canvas><div class="vg"></div>';par.insertBefore(d,par.firstChild);return d}
function setImg(d,k){if(d._k===k)return;d._k=k;const im=new Image();im.onload=()=>{if(d._k===k){d.querySelector('.im').style.backgroundImage='url('+F[k]+')';d.classList.add('ok')}};im.src=F[k];d.dataset.k=k}
/* place l'image pour que les pieds du soldat tombent au centre de l'estrade */
function place(d,cx,fy,h){const W=innerWidth,H=innerHeight,land=W>H,m=h/1.79;let w=2.4*m/PW;w=Math.max(w,cx/PX,(W-cx)/(1-PX),fy/PY*AR);if(land)w=Math.max(w,(H-fy)/(1-PY)*AR);w=Math.min(w,Math.max(W,H*AR)*1.5);w*=1.02;const hh=w/AR,x=cx-w*PX,y=fy-hh*PY,k=[w,x,y].map(v=>Math.round(v)).join();d._g=[x,y,w,hh];if(d._p===k)return;d._p=k;const s=d.querySelector('.im').style;s.width=w+'px';s.height=hh+'px';s.transform='translate3d('+x+'px,'+y+'px,0)';d.style.setProperty('--b',Math.round(y+hh)+'px')}
const vis_=el=>el&&!el.hidden&&el.offsetParent!==null;
function lobby(){const L=document.getElementById('lobby');if(!L||L.hidden||game.mode!=='lobby')return;const d=mk(L,'sfScn');setImg(d,stats.tod==='night'?'nuit':'jour');document.body.classList.add('sfL3');
  const c=document.querySelector('#sfTurn canvas'),k=c&&vis_(c.parentNode)?c:document.getElementById('skinCv');if(!k)return;const r=k.getBoundingClientRect();if(r.height<20)return;const t=k===c;place(d,r.left+r.width/2,r.top+L.scrollTop+r.height*(t?.967:.9),r.height*(t?.874:.75))}
function fin(){const E=document.getElementById('end');if(!E||E.hidden)return;const d=mk(E,'sfScnE'),win=E.classList.contains('win');setImg(d,win||stats.tod==='night'?'nuit':'jour');d.classList.toggle('lose',!win);const W=innerWidth,H=innerHeight;place(d,W*.5,H*(W>H?.80:.52),H*.3)}
setInterval(()=>{try{lobby();fin()}catch(e){self.__e383=String(e)}},120);addEventListener('resize',()=>{try{lobby();fin()}catch(e){}});
/* ---------- lumières vivantes : lanternes, phares, reflets sur l'eau, étincelles ---------- */
const LT=[[.357,.700,1],[.648,.697,1],[.133,.570,.8],[.300,.532,.7]],HLP=[[.7215,.548],[.7515,.548]];
const hs=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
let GL=null;function gl(){if(GL)return GL;GL=document.createElement('canvas');GL.width=GL.height=64;const g=GL.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,226,160,1)');q.addColorStop(.25,'rgba(255,170,80,.45)');q.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=q;g.fillRect(0,0,64,64);return GL}
function live(d,t,fwk){const cv=d.querySelector('canvas'),W=innerWidth,H=innerHeight,D=Math.min(1.5,devicePixelRatio||1),w=Math.round(W*D),h=Math.round(H*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);if(!d._g)return;const G=d._g,X=u=>(G[0]+u*G[2])*D,Y=v=>(G[1]+v*G[3])*D,S=G[2]*D;
  c.globalCompositeOperation='lighter';const nt=d.dataset.k==='nuit';
  LT.forEach((l,i)=>{const f=.75+.18*Math.sin(t*9+i*2)+.12*Math.sin(t*23+i*5),r=S*.045*l[2]*(.92+.12*f);c.globalAlpha=(nt?.62:.4)*f;c.drawImage(gl(),X(l[0])-r,Y(l[1])-r,r*2,r*2)});
  HLP.forEach((l,i)=>{const r=S*(.03+.002*Math.sin(t*2+i));c.globalAlpha=nt?.6:.35;c.drawImage(gl(),X(l[0])-r,Y(l[1])-r,r*2,r*2);c.globalAlpha=nt?.35:.18;c.drawImage(gl(),X(l[0])-r*3.4,Y(l[1])-r*.18,r*6.8,r*.36)});
  /* scintillement de la mer sous le soleil ou la lune */
  for(let i=0;i<34;i++){const ph=(t*.7+hs(i)*7)%1,k=Math.sin(ph*Math.PI),u=nt?.36+hs(i+9)*.22:.53+(hs(i+9)-.5)*.13*(1+hs(i+3)),v=.478+hs(i+20)*.052;c.globalAlpha=k*k*(nt?.5:.85);c.fillStyle=nt?'#c8dcff':'#ffe6b0';const a=S*.0035*(1+hs(i+4)*1.6);c.fillRect(X(u)-a,Y(v),a*2,Math.max(1,S*.0007))}
  /* poussière dorée qui flotte */
  for(let i=0;i<26;i++){const u=(hs(i+50)+t*.008*(1+hs(i)))%1,v=(1+hs(i+70)-t*.014*(1+hs(i+2)))%1,k=.5+.5*Math.sin(t*1.4+i*2.1);c.globalAlpha=.5*k;c.fillStyle=i%3?'#ffcf86':'#fff0cc';c.beginPath();c.arc(u*w,(.2+v*.75)*h,(1+hs(i+5)*1.5)*D,0,TAU);c.fill()}
  if(fwk)fire(c,w,h*.62,t,D);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
/* ---------- feux d'artifice (sans mémoire : tout se calcule à partir du temps) ---------- */
const PAL=[['#ff4d3d','#ffd0a0'],['#ffc23a','#fff4c8'],['#4fd0ff','#e0f8ff'],['#7dff9a','#efffe8'],['#ff6ad0','#ffe0f4'],['#ffffff','#ff5a4a']];
function fire(c,w,h,t,D){const P=2.9,N=6;for(let s=0;s<N;s++){const T=t+s*P/N,n=Math.floor(T/P),u=(T/P-n)*P,sd=n*N+s,x0=w*(.1+.8*hs(sd)),yb=h*(.16+.42*hs(sd+.5)),up=.75;
    if(u<up){const k=u/up,e=1-(1-k)*(1-k),y=h*1.15+(yb-h*1.15)*e,x=x0+Math.sin(k*3+sd)*w*.006;c.globalAlpha=1-k*.4;const g=c.createLinearGradient(x,y,x,y+h*.13);g.addColorStop(0,'#fff2c0');g.addColorStop(1,'rgba(255,140,40,0)');c.strokeStyle=g;c.lineWidth=2.4*D;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+h*.13*(1-k*.6));c.stroke();continue}
    const v=u-up,L=P-up;if(v>L)continue;const k=v/L,R=Math.min(w,h*1.6)*(.15+.09*hs(sd+.2))*(1-Math.pow(1-Math.min(1,k*1.25),3)),fa=Math.pow(1-k,1.3),C=PAL[Math.floor(hs(sd+.8)*PAL.length)],dr=h*.16*k*k,M=52,typ=Math.floor(hs(sd+.33)*3);
    if(k<.12){const r=R*2+40*D;c.globalAlpha=(1-k/.12)*.9;c.drawImage(gl(),x0-r,yb-r,r*2,r*2)}
    c.lineCap='round';for(let i=0;i<M;i++){const ring=typ===1?(i%2?1:.55):typ===2?1:.35+.65*Math.sqrt(hs(sd*3+i)),a=i/M*TAU+hs(i+sd)*.14,rr=R*ring,x=x0+Math.cos(a)*rr,y=yb+Math.sin(a)*rr+dr,q=typ===2?.55:.80,px=x0+Math.cos(a)*rr*q,py=yb+Math.sin(a)*rr*q+dr*q*q;c.globalAlpha=fa*(k>.55?.45+.55*(Math.sin(t*40+i*7)>0?1:.1):1);c.strokeStyle=C[(i&1)&&typ?1:0];c.lineWidth=(1.9-1.1*k)*D;c.beginPath();c.moveTo(px,py);c.lineTo(x,y);c.stroke();c.fillStyle='#fff';c.fillRect(x-D*.8,y-D*.8,D*1.6,D*1.6)}}
  c.globalAlpha=1}
self.sfFire=fire;let lt=0;
(function loop(ts){requestAnimationFrame(loop);if(document.hidden||ts-lt<33)return;lt=ts;try{const L=document.getElementById('sfScn'),E=document.getElementById('sfScnE'),t=reduceMotion?1.7:ts/1000;if(L&&game.mode==='lobby'&&!L.parentNode.hidden){if(!reduceMotion||!L._o){L._o=1;live(L,t,0)}}if(E&&!E.parentNode.hidden)live(E,t,E.parentNode.classList.contains('win'))}catch(e){self.__e383b=String(e)}})(0);
/* ---------- victoire en jeu : titre doré et feux d'artifice au-dessus de l'île ---------- */
let wt=0;const won=()=>game.mode==='play'&&player&&player.alive&&!player.inPlane&&matchT>3&&endAt>0&&oneTeam();
function boom(){if(!AC||!stats.sound)return;try{const t=AC.currentTime,o=sOut(.35,0);for(let i=0;i<5;i++){const s=t+i*.55+Math.random()*.2;tone(o,s,.5,'sine',900,1900,.06);nz(o,s+.5,.5,'lowpass',900,.7,.55);tone(o,s+.5,.35,'sine',120,45,.5)}}catch(e){}}
{const _d=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_d.apply(this,arguments);try{if(won()){const n=performance.now()/1000;if(!wt){wt=n;boom();let b=document.getElementById('sfVic');if(!b){b=document.createElement('div');b.id='sfVic';document.body.appendChild(b)}b.innerHTML='<b>'+SL('VICTOIRE','VICTORY','انتصار')+'</b><span>'+SL('L\'île est à toi','The island is yours','الجزيرة ليك')+' · '+(player.kills|0)+' '+SL('élim.','kills','قتلى')+'</span>';void b.offsetWidth;b.className='on';const f=document.getElementById('sfFin');if(f)f.classList.remove('on')}
    if(!reduceMotion){ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='rgba(6,8,26,'+Math.min(.34,(n-wt)*.5)+')';ctx.fillRect(0,0,VW,VH);ctx.globalCompositeOperation='lighter';fire(ctx,VW,VH*.95,n-wt+1.2,1);ctx.restore()}}
  else if(wt){wt=0;const b=document.getElementById('sfVic');if(b)b.className=''}}catch(e){self.__e383c=String(e)}return r}}
setInterval(()=>{if(game.mode!=='play'){wt=0;const b=document.getElementById('sfVic');if(b&&b.className)b.className=''}},300);
}
