/* ===== v2.80 — Atmosphère cinématique en jeu (poussière, sable, ombres de nuages, étalonnage) ===== */
{
let cv=null,cx=null,raf=0,P=[],CL=[],lx=0,ly=0,mode='',last=0;
const evt=()=>{const d=new Date().getDay();return d===1||d===4?'sable':d===2||d===5?'chasse':d===3?'veteran':'we'};
function setup(){if(cv)return;cv=document.createElement('canvas');cv.id='sfAtmo';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);cx=cv.getContext('2d');
  const v=document.createElement('div');v.id='sfVig';v.setAttribute('aria-hidden','true');document.body.appendChild(v)}
function size(){const d=Math.min(1.5,window.devicePixelRatio||1);cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d);cv._d=d}
function seed(m){P=[];CL=[];const W=cv.width,H=cv.height;for(let i=0;i<3;i++)CL.push({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*.5+.6)*Math.max(W,H)*.45});const n=Math.round((m==='sable'?110:46)*(Q&&Q.hi?1:.5));
  for(let i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,z:Math.random()*.9+.1,s:Math.random()*2+.6,a:Math.random()*TAU,w:Math.random()*.6+.2})}
function frame(t){raf=requestAnimationFrame(frame);if(!cv)return;const on=game.mode==='play'&&player&&!player.inPlane;cv.style.opacity=on?1:0;if(!on){last=t;return}
  const dt=Math.min(.05,(t-(last||t))/1000);last=t;const W=cv.width,H=cv.height,d=cv._d||1;
  const dx=(player.x-lx),dy=(player.y-ly);lx=player.x;ly=player.y;const jump=Math.hypot(dx,dy)>200;
  cx.clearRect(0,0,W,H);const sand=mode==='sable',wind=sand?260:14;
  /* ombres de nuages qui glissent sur la carte (pas la nuit) */
  if(mode!=='chasse')for(const c of CL){c.x+=(sand?40:12)*dt*d-(jump?0:dx*.6*d);c.y+=4*dt*d-(jump?0:dy*.6*d);const R=c.r;
    if(c.x-R>W)c.x=-R;else if(c.x+R<0)c.x=W+R;if(c.y-R>H)c.y=-R;else if(c.y+R<0)c.y=H+R;
    const g=cx.createRadialGradient(c.x,c.y,0,c.x,c.y,R);g.addColorStop(0,'rgba(10,14,20,.16)');g.addColorStop(.6,'rgba(10,14,20,.08)');g.addColorStop(1,'rgba(10,14,20,0)');cx.fillStyle=g;cx.fillRect(c.x-R,c.y-R,R*2,R*2)}
  for(const p of P){p.a+=dt*p.w;
    p.x+=(wind*p.z+Math.cos(p.a)*8)*dt*d-(jump?0:dx*p.z*.9*d);p.y+=(Math.sin(p.a)*6+(sand?18:-4)*p.z)*dt*d-(jump?0:dy*p.z*.9*d);
    if(p.x<-20)p.x+=W+40;else if(p.x>W+20)p.x-=W+40;if(p.y<-20)p.y+=H+40;else if(p.y>H+20)p.y-=H+40;
    if(sand){cx.strokeStyle='rgba(235,190,120,'+(.18+p.z*.35)+')';cx.lineWidth=p.s*d*.8;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-(14+p.z*30)*d,p.y-2*d);cx.stroke()}
    else{const al=.12+p.z*.35;cx.fillStyle=mode==='chasse'?'rgba(200,220,255,'+al+')':'rgba(255,236,200,'+al+')';cx.beginPath();cx.arc(p.x,p.y,p.s*p.z*1.6*d,0,TAU);cx.fill()}}}
function start(){try{if(reduceMotion)return;setup();size();mode=evt();document.body.dataset.sfAtmo=mode;seed(mode);if(player){lx=player.x;ly=player.y}if(!raf)raf=requestAnimationFrame(frame)}catch(e){}}
addEventListener('resize',()=>{try{if(cv){size();seed(mode)}}catch(e){}});
{const _st=startMatch;startMatch=function(){_st.apply(this,arguments);start()}}
{const _f=finish;finish=function(){_f.apply(this,arguments);try{cancelAnimationFrame(raf);raf=0;if(cv)cv.style.opacity=0}catch(e){}}}
}
