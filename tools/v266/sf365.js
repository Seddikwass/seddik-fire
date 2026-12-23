/* ===== v3.65 — Ciel vivant : ombres de nuages qui glissent sur la carte pendant toute la partie, reflets du soleil qui balaient les toits vitrés ===== */
{
let CB=null;function cblob(){if(CB)return CB;const c=document.createElement('canvas');c.width=256;c.height=192;const g=c.getContext('2d');let s=11;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
  for(let i=0;i<9;i++){const x=60+R()*136,y=50+R()*92,r=38+R()*46,gr=g.createRadialGradient(x,y,r*.2,x,y,r);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}return CB=c}
const hh=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
function clouds(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused')||stats.tod==='night')return;if(player&&player.inPlane)return;
  const G=1100,wx=TIME*16,wy=TIME*6,B=cblob(),al=stats.tod==='gold'?.22:.3;ctx.save();ctx.globalCompositeOperation='multiply';
  const x0=V.x0-700-wx,x1=V.x1+200-wx,y0=V.y0-500-wy,y1=V.y1+200-wy;
  for(let j=Math.floor(y0/G);j<=Math.floor(y1/G);j++)for(let i=Math.floor(x0/G);i<=Math.floor(x1/G);i++){const h=hh(i,j);if(h<.45)continue;
    const sc=1.6+hh(i+7,j-3)*1.8,w=256*sc,hgt=192*sc,cx=i*G+hh(i,j+5)*G*.5+wx,cy=j*G+hh(i-2,j)*G*.5+wy;
    if(cx+w<V.x0||cx>V.x1||cy+hgt<V.y0||cy>V.y1)continue;ctx.globalAlpha=al*(.6+.4*hh(i,j+9));ctx.drawImage(B,cx,cy,w,hgt)}
  ctx.restore()}
function glass(){if(LOWD||!Q.hi||(game.mode!=='play'&&game.mode!=='paused')||stats.tod==='night')return;
  for(const b of blds){if(b.pr)continue;if(b.tun||!/^(glass|tower)/.test(b.st||''))continue;if(b.al!=null&&b.al<.6)continue;if(!vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)))continue;
    const per=7+(b.x%5),ph=((TIME+(b.x*.013+b.y*.007))%per)/per;if(ph>.35)continue;const _h=b.fh||FH,_sc=1+PK*_h,k=ph/.35;
    ctx.save();ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*_h);ctx.scale(_sc,_sc);ctx.beginPath();ctx.rect(b.x,b.y,b.w,b.h);ctx.clip();ctx.globalCompositeOperation='screen';
    const L=b.w+b.h,p=-L*.3+k*L*1.6,x=b.x+p,g=ctx.createLinearGradient(x-40,b.y,x+40,b.y+b.h*.4);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,250,230,.55)');g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-30,b.y);ctx.lineTo(x+30,b.y);ctx.lineTo(x+30-b.h*.8,b.y+b.h);ctx.lineTo(x-30-b.h*.8,b.y+b.h);ctx.fill();
    if(k>.4&&k<.6){const sx=b.x+b.w*.18,sy=b.y+b.h*.2,s=(1-Math.abs(k-.5)*10)*14;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(sx-s,sy);ctx.lineTo(sx+s,sy);ctx.moveTo(sx,sy-s);ctx.lineTo(sx,sy+s);ctx.stroke()}
    ctx.restore()}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{clouds()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{glass()}catch(e){}return _b.apply(this,arguments)}}
}
