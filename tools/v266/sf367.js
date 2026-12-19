/* ===== v3.67 — Toits réalistes : béton avec joints, gravier, taches d'eau et de rouille, rebord en relief (immeubles, magasins, maisons) ===== */
{
let PAT=null,PATW=null;
function mk(white){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');let s=white?77:31;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
  g.fillStyle='#808080';g.fillRect(0,0,256,256);
  /* grain du béton / gravier */
  for(let i=0;i<5200;i++){const v=110+R()*60|0,a=R()*.5;g.fillStyle='rgba('+v+','+v+','+v+','+a+')';const sz=R()<.85?1:2;g.fillRect(R()*256,R()*256,sz,sz)}
  /* taches d'eau et d'humidité */
  for(let i=0;i<7;i++){const x=R()*256,y=R()*256,r=14+R()*36,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,white?'rgba(90,85,75,.28)':'rgba(55,52,48,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  if(!white)for(let i=0;i<3;i++){const x=R()*256,y=R()*256,r=6+R()*10,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(140,80,40,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  /* joints de dilatation / bandes d'étanchéité */
  g.strokeStyle=white?'rgba(120,112,100,.35)':'rgba(40,38,36,.45)';g.lineWidth=1.2;for(let k=0;k<=256;k+=64){g.beginPath();g.moveTo(k+.5,0);g.lineTo(k+.5,256);g.moveTo(0,k+.5);g.lineTo(256,k+.5);g.stroke()}
  g.strokeStyle='rgba(255,255,255,.18)';for(let k=0;k<=256;k+=64){g.beginPath();g.moveTo(k+1.6,0);g.lineTo(k+1.6,256);g.stroke()}
  /* fissures fines */
  g.strokeStyle=white?'rgba(110,100,90,.35)':'rgba(35,33,30,.4)';g.lineWidth=.8;for(let i=0;i<6;i++){let x=R()*256,y=R()*256;g.beginPath();g.moveTo(x,y);for(let j=0;j<5;j++){x+=(R()-.5)*26;y+=(R()-.5)*26;g.lineTo(x,y)}g.stroke()}
  return c}
const FLAT=/^(res|tower|shop|market|house|med|farm|port)/;
function roofs(){if(LOWD||!Q.hi||(game.mode!=='play'&&game.mode!=='paused'))return;if(!PAT){PAT=ctx.createPattern(mk(0),'repeat');PATW=ctx.createPattern(mk(1),'repeat')}
  const nt=stats.tod==='night';
  for(const b of blds){if(b.tun||!FLAT.test(b.st||'')||b._co)continue;if(b.al!=null&&b.al<.6)continue;if(b.w<30||b.h<30)continue;if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;
    const _h=b.fh||FH,_sc=1+PK*_h,white=/^(house|med)/.test(b.st);ctx.save();ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc);if(b.al!=null&&b.al<1)ctx.globalAlpha=b.al;
    ctx.beginPath();ctx.rect(b.x,b.y,b.w,b.h);ctx.save();ctx.clip();ctx.globalCompositeOperation='overlay';ctx.globalAlpha*=white?.7:.9;ctx.fillStyle=white?PATW:PAT;ctx.fillRect(b.x,b.y,b.w,b.h);ctx.restore();
    /* rebord (acrotère) : bande intérieure en relief */
    const p=Math.min(7,b.w*.05);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=(b.al!=null&&b.al<1?b.al:1)*(nt?.5:.85);
    ctx.fillStyle=white?'rgba(255,255,255,.35)':'rgba(255,255,255,.16)';ctx.fillRect(b.x,b.y,b.w,p*.6);ctx.fillRect(b.x,b.y,p*.6,b.h);
    ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(b.x+p,b.y+p,b.w-2*p,2.2);ctx.fillRect(b.x+p,b.y+p,2.2,b.h-2*p);
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(b.x,b.y+b.h-p*.6,b.w,p*.6);ctx.fillRect(b.x+b.w-p*.6,b.y,p*.6,b.h);
    /* évacuation d'eau avec traînée */
    ctx.fillStyle='rgba(30,30,30,.55)';ctx.beginPath();ctx.arc(b.x+b.w-p-5,b.y+b.h-p-5,2.6,0,TAU);ctx.fill();
    ctx.restore()}}
{const _b=drawBirds;drawBirds=function(){try{roofs()}catch(e){}return _b.apply(this,arguments)}}
}
