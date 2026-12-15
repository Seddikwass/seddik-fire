/* ===== v3.50 — Mer réaliste : eau peu profonde turquoise et transparente près du bord (sable visible dessous), reflets de lumière ondulants au fond (caustiques), sillage d'écume derrière les bateaux ===== */
{
const CK=400,ST=20,H={key:'',ch:new Map()};
function spr(col){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,col);r.addColorStop(.55,col.replace(/[\d.]+\)$/,'0.55)'));r.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));g.fillStyle=r;g.fillRect(0,0,64,64);return c}
let SPT=null,SPS=null,CAU=[];
function caust(ph){const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d');let s=7+ph*131;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
  g.strokeStyle='rgba(255,255,255,1)';g.lineCap='round';
  for(let i=0;i<46;i++){const x=R()*160,y=R()*160,a=R()*TAU,l=14+R()*22;g.lineWidth=.8+R()*1.4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a+1)*l*.6,y+Math.sin(a+1)*l*.6,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();
    for(const dx of[-160,160])for(const dy of[-160,160,0]){g.beginPath();g.moveTo(x+dx,y+dy);g.lineTo(x+dx+Math.cos(a)*l,y+dy+Math.sin(a)*l);g.stroke()}}
  return c}
function init(){if(SPT)return;SPT=spr('rgba(110,235,215,1)');SPS=spr('rgba(236,214,160,1)');for(let i=0;i<3;i++)CAU.push(caust(i))}
function chunk(cx,cy){const k=cx+','+cy;let c=H.ch.get(k);if(c)return c;c={p:[],path:null};const x0=cx*CK,y0=cy*CK;
  for(let y=y0;y<y0+CK;y+=ST)for(let x=x0;x<x0+CK;x+=ST){if(x<0||y<0||x>WS||y>WS||!isWater(x,y))continue;let d=999;
    for(const r of[18,36,56,80])for(let i=0;i<8&&d>r;i++){const a=i*TAU/8;if(!isWater(x+Math.cos(a)*r,y+Math.sin(a)*r))d=r}
    if(d<=80)c.p.push({x,y,d})}
  if(c.p.length){const P=new Path2D();for(const p of c.p){P.moveTo(p.x+ST*1.2,p.y);P.arc(p.x,p.y,ST*1.2,0,TAU)}c.path=P}
  H.ch.set(k,c);return c}
let budget=0;
function shallow(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;init();const mk=MAP&&MAP.id+':'+WS;if(H.key!==mk){H.key=mk;H.ch.clear()}
  const nt=stats.tod==='night',K=nt?.35:1;budget=1;ctx.save();
  const cxs=Math.floor((V.x0-40)/CK),cxe=Math.floor((V.x1+40)/CK),cys=Math.floor((V.y0-40)/CK),cye=Math.floor((V.y1+40)/CK);
  for(let cy=cys;cy<=cye;cy++)for(let cx=cxs;cx<=cxe;cx++){const k=cx+','+cy;if(!H.ch.has(k)){if(budget--<=0)continue}const c=chunk(cx,cy);if(!c.p.length)continue;
    /* teinte turquoise des hauts-fonds, plus claire près du bord */
    ctx.globalCompositeOperation='screen';for(const p of c.p){if(!vis(p.x,p.y,40))continue;ctx.globalAlpha=(.34*(1-p.d/96))*K;const r=ST*2.1;ctx.drawImage(SPT,p.x-r,p.y-r,r*2,r*2)}
    ctx.globalCompositeOperation='source-over';for(const p of c.p){if(p.d>36||!vis(p.x,p.y,40))continue;ctx.globalAlpha=(p.d<=18?.3:.14)*K;const r=ST*1.5;ctx.drawImage(SPS,p.x-r,p.y-r,r*2,r*2)}
    /* caustiques : reflets du soleil qui dansent sur le fond */
    if(!nt&&Q.hi&&c.path){ctx.save();ctx.clip(c.path);ctx.globalCompositeOperation='soft-light';
      for(let i=0;i<2;i++){const im=CAU[(Math.floor(TIME*2.2)+i)%3],u=TIME*(i?9:-7),v=TIME*(i?6:8);ctx.globalAlpha=.55;const pat=ctx.createPattern(im,'repeat');ctx.save();ctx.translate(u%160,v%160);ctx.fillStyle=pat;ctx.fillRect(cx*CK-u%160-160,cy*CK-v%160-160,CK+320,CK+320);ctx.restore()}
      ctx.restore()}}
  ctx.restore()}
/* sillage en V derrière les bateaux de la côte */
function wakes(){if(LOWD||typeof coastX!=='function'||mapTheme()!=='coast'||(game.mode!=='play'&&game.mode!=='paused'))return;ctx.save();
  for(let i=0;i<4;i++){const yy=430+i*820+Math.sin(TIME*.16+i*1.7)*18,xx=coastX(yy)+125+(i%2)*105+Math.sin(TIME*.11+i)*13;if(!vis(xx,yy,200))continue;
    const a=Math.PI/2+Math.sin(TIME*.08+i)*.035;ctx.save();ctx.translate(xx,yy);ctx.rotate(a);
    for(let k=0;k<14;k++){const d=40+k*11,sp=d*.32,al=.32*(1-k/14),w=Math.sin(TIME*3+k*.8+i)*1.5;ctx.fillStyle='rgba(240,252,250,'+al+')';
      for(const s of[-1,1]){ctx.beginPath();ctx.ellipse(-d,s*(sp+w),3+k*.35,1.6+k*.15,0,0,TAU);ctx.fill()}
      if(k<8){ctx.fillStyle='rgba(225,248,245,'+al*.6+')';ctx.beginPath();ctx.ellipse(-d+4,Math.sin(TIME*2+k)*1.2,5-k*.3,2.2,0,0,TAU);ctx.fill()}}
    ctx.fillStyle='rgba(245,255,252,.45)';ctx.beginPath();ctx.ellipse(36,0,5,10,0,0,TAU);ctx.fill();ctx.restore()}
  ctx.restore()}
{const _d=drawScorches;drawScorches=function(){try{shallow();wakes()}catch(e){}return _d.apply(this,arguments)}}
}
