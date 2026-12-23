/* ===== v3.21 — Linge qui sèche au vent sur les toits, paraboles et citernes d'eau ===== */
{
const CLO=['#f4f1ea','#e9e6dc','#2f6fb5','#c0392b','#e8b53a','#6fa8dc','#d35d8f','#3a8f5c','#ffffff','#8e5a3c'];
const hb=b=>((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;
const wet=()=>document.body.classList.contains('sfRain');
function roofT(b){const _h=b.fh||FH,_sc=1+PK*_h;ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc)}
function line(b,h,k,wind){const hor=b.w>=b.h,L=(hor?b.w:b.h)*(.62+((h>>>(5+k))%20)/100),m=10,off=((h>>>(3+k*4))%60)/100;
  let x0,y0,x1,y1;if(hor){y0=y1=b.y+m+(b.h-2*m)*(.25+off*.6+k*.3);x0=b.x+(b.w-L)/2;x1=x0+L}else{x0=x1=b.x+m+(b.w-2*m)*(.25+off*.6+k*.3);y0=b.y+(b.h-L)/2;y1=y0+L}
  if(hor?(y0>b.y+b.h-m):(x0>b.x+b.w-m))return;
  const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
  /* poteaux + fil */
  ctx.fillStyle='rgba(0,0,0,.25)';for(const[p,q]of[[x0,y0],[x1,y1]]){ctx.beginPath();ctx.arc(p+3,q+3,2.4,0,TAU);ctx.fill()}
  ctx.fillStyle='#6b6f75';for(const[p,q]of[[x0,y0],[x1,y1]]){ctx.beginPath();ctx.arc(p,q,2.2,0,TAU);ctx.fill()}
  ctx.strokeStyle='rgba(60,60,60,.7)';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  /* vêtements */
  let t=6+((h>>>k)%5);let i=0;
  while(t<len-8){const r=(h>>>((i*3+k)%24))%100,c=CLO[(r+i*7)%CLO.length],big=r<28,wd=big?24+r%9:11+r%7,dp=big?16:9+r%6;if(t+wd>len-4)break;
    const sw=Math.sin(TIME*(2.2+r%5*.25)+i*1.7+h%7)*wind,px=x0+ux*(t+wd/2),py=y0+uy*(t+wd/2),dpp=dp*(1+.25*Math.abs(sw));
    ctx.save();ctx.translate(px,py);ctx.rotate(Math.atan2(uy,ux)+sw*.18);
    ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(-wd/2+3,3+sw*2,wd,dpp);
    ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-wd/2,0);ctx.lineTo(wd/2,0);ctx.lineTo(wd/2+sw*2,dpp);ctx.lineTo(-wd/2+sw*2,dpp);ctx.closePath();ctx.fill();
    if(big&&r%3===0){ctx.fillStyle='rgba(192,57,43,.75)';ctx.fillRect(-wd/2+sw*.7,dpp*.25,wd,1.5);ctx.fillRect(-wd/2+sw*1.3,dpp*.6,wd,1.5)}
    ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(-wd/2,dpp*.7,wd,dpp*.3);
    ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(-wd/2,0,wd,dpp*.25);
    ctx.fillStyle='#d8d2c0';ctx.fillRect(-wd/2+1,-1,1.4,2);ctx.fillRect(wd/2-2.4,-1,1.4,2);
    ctx.restore();t+=wd+3+r%4;i++}}
function dish(x,y,h){ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+3,y+3,7,6,.6,0,TAU);ctx.fill();const g=ctx.createRadialGradient(x-2,y-2,1,x,y,7.5);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#c9ccd1');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,7.5,6.5,.6+(h%5)*.2,0,TAU);ctx.fill();ctx.strokeStyle='#8a8f96';ctx.lineWidth=.8;ctx.stroke();ctx.strokeStyle='#5c6168';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+5,y-4);ctx.stroke();ctx.fillStyle='#3a3f45';ctx.fillRect(x+4,y-5,2.4,2.4)}
function tank(x,y,h){const blue=h%3===0;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(x+4,y+4,8,0,TAU);ctx.fill();const g=ctx.createRadialGradient(x-3,y-3,1,x,y,8.5);g.addColorStop(0,blue?'#5d8fc4':'#5a5d63');g.addColorStop(1,blue?'#1f4f86':'#1c1e22');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,8,0,TAU);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x,y,5.5,0,TAU);ctx.stroke();ctx.fillStyle=blue?'#163a63':'#0f1012';ctx.beginPath();ctx.arc(x,y,2.6,0,TAU);ctx.fill()}
function roofs(){if(mapTheme()==='wood')return;if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;const wind=(wet()?1.7:.75)*(.7+.3*Math.sin(TIME*.3));
  for(const b of blds){if(b.pr)continue;if(!/^(med|ksar)/.test(b.st||'')||b.tun||b._rk==='patio'||b._rk==='coupole')continue;if(b.al!=null&&b.al<.6)continue;if(b.w<50||b.h<50)continue;if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;const h=hb(b);
    ctx.save();roofT(b);ctx.beginPath();ctx.rect(b.x+2,b.y+2,b.w-4,b.h-4);ctx.clip();if(b.al!=null&&b.al<1)ctx.globalAlpha=b.al;
    if(h%10<6){line(b,h,0,wind);if(Math.min(b.w,b.h)>90&&h%4===0)line(b,h,1,wind)}
    const cx=(h>>>7)%2?b.x+14:b.x+b.w-14,cy=(h>>>8)%2?b.y+14:b.y+b.h-14;
    if(h%7<4)tank(cx,cy,h);if(h%5<3){const dx=(h>>>11)%2?b.x+b.w-13:b.x+13,dy=(h>>>12)%2?b.y+b.h-13:b.y+13;if(Math.hypot(dx-cx,dy-cy)>20)dish(dx,dy,h)}
    ctx.restore()}}
{const _b=drawBirds;drawBirds=function(){try{roofs()}catch(e){}return _b.apply(this,arguments)}}
}
