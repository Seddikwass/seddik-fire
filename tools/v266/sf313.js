/* ===== v3.13 — Fenêtres sur les façades (qui s'allument le soir), rayons de soleil et poussière à l'intérieur des bâtiments ===== */
{
/* ---------- 1. FENÊTRES SUR LA FAÇADE VISIBLE DES BÂTIMENTS ---------- */
const lerp=(a,b,t)=>a+(b-a)*t;
function facades(){if(LOWD||CAMROT||(game.mode!=='play'&&game.mode!=='paused')||PTY>=0)return;const night=stats.tod==='night',dusk=night?1:clamp(((SUNK||0)-.5)/.35,0,1);ctx.save();
  for(const b of blds){if(b.st==='hut'||b.st==='cabin'||b.w<60)continue;if(b.al!=null&&b.al<.5)continue;const H=b.fh||FH;if(H<26)continue;if(!vis(b.x+b.w/2,b.y+b.h,b.w))continue;
    const sc=1+PK*H,yg=b.y+b.h,yr=cam.y+(yg-cam.y)*sc+PTY*H,xr0=cam.x+(b.x-cam.x)*sc,xr1=xr0+b.w*sc;const fh=yg-yr;if(fh<7)continue;
    const glass=b.st==='glass',floors=Math.max(1,Math.min(8,Math.round(H/(glass?22:28)))),cols=Math.max(2,Math.floor(b.w/(glass?22:30)));const hsh=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;
    for(let f=0;f<floors;f++){const t0=(f+.28)/floors,t1=(f+.78)/floors;for(let c=0;c<cols;c++){const u0=(c+.22)/cols,u1=(c+.78)/cols;
        const P=(u,t)=>[lerp(lerp(b.x,b.x+b.w,u),lerp(xr0,xr1,u),t),lerp(yg,yr,t)];const a=P(u0,t0),bb=P(u1,t0),cc=P(u1,t1),d=P(u0,t1);
        const k=(hsh>>>((f*cols+c)%27))&7,lit=(night||dusk>0)&&k<(night?4:Math.round(dusk*4));
        ctx.fillStyle=lit?(k%2?'rgba(255,214,140,.85)':'rgba(255,236,190,.8)'):(glass?'rgba(40,70,105,.55)':'rgba(32,40,52,.62)');
        ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(bb[0],bb[1]);ctx.lineTo(cc[0],cc[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fill();
        if(!lit&&!night){ctx.fillStyle='rgba(200,225,245,.22)';ctx.beginPath();ctx.moveTo(d[0],d[1]);ctx.lineTo(lerp(d[0],cc[0],.45),lerp(d[1],cc[1],.45));ctx.lineTo(lerp(a[0],bb[0],.2),lerp(a[1],bb[1],.2));ctx.closePath();ctx.fill()}
        if(lit&&night){const g=ctx.createRadialGradient((a[0]+cc[0])/2,(a[1]+cc[1])/2,0,(a[0]+cc[0])/2,(a[1]+cc[1])/2,14);g.addColorStop(0,'rgba(255,200,120,.25)');g.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=g;ctx.fillRect((a[0]+cc[0])/2-14,(a[1]+cc[1])/2-14,28,28)}}}}
  ctx.restore()}
/* ---------- 2. À L'INTÉRIEUR : rayons de soleil par les portes et poussière qui flotte dedans ---------- */
const DM=[];
function indoor(){const p=player;if(LOWD||stats.tod==='night'||document.body.classList.contains('sfRain')||game.mode!=='play'||!p||!p.alive)return;let b=null;try{b=bldAt(p.x,p.y)}catch(e){}if(!b||!b.doors||!b.doors.length){DM.length=0;return}
  const ang=.78-.28*(SUNK||0),dx=Math.cos(ang),dy=Math.sin(ang);ctx.save();ctx.beginPath();ctx.rect(b.x,b.y,b.w,b.h);ctx.clip();ctx.globalCompositeOperation='screen';
  for(const d of b.doors){const L=Math.min(260,Math.max(b.w,b.h)*.8),w=34;const g=ctx.createLinearGradient(d.x,d.y,d.x+dx*L,d.y+dy*L);g.addColorStop(0,'rgba(255,228,170,.34)');g.addColorStop(1,'rgba(255,228,170,0)');ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(d.x-dy*w*.5,d.y+dx*w*.5);ctx.lineTo(d.x+dy*w*.5,d.y-dx*w*.5);ctx.lineTo(d.x+dx*L+dy*w,d.y+dy*L-dx*w);ctx.lineTo(d.x+dx*L-dy*w,d.y+dy*L+dx*w);ctx.closePath();ctx.fill();
    if(DM.length<60&&Math.random()<.5){const s=Math.random()*L*.8;DM.push({x:d.x+dx*s+(Math.random()-.5)*w,y:d.y+dy*s+(Math.random()-.5)*w,t:TIME,vx:(Math.random()-.5)*6,vy:(Math.random()-.5)*6-2})}}
  ctx.globalCompositeOperation='source-over';for(let i=DM.length-1;i>=0;i--){const m=DM[i],a=TIME-m.t;if(a>5){DM.splice(i,1);continue}const al=Math.sin(a/5*Math.PI)*.75;m.x+=m.vx*.016;m.y+=m.vy*.016;ctx.fillStyle='rgba(255,245,215,'+al.toFixed(3)+')';ctx.beginPath();ctx.arc(m.x+Math.sin(TIME+i)*2,m.y+Math.cos(TIME*.7+i)*2,.9+(i%3)*.4,0,TAU);ctx.fill()}
  ctx.restore()}
{const _b=drawBirds;drawBirds=function(){try{facades()}catch(e){}const r=_b.apply(this,arguments);try{indoor()}catch(e){}return r}}
}
