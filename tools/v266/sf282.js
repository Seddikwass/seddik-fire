/* ===== v2.82 — Herbe vivante qui ondule au vent et s'écarte au passage, feuillages qui bruissent ===== */
{
const G=50;let GR=null,GN=0,gref=null,last=0;
function grid(){try{if(typeof ground==='undefined'||!ground||!ground.width)return null;if(GR&&gref===ground)return GR;
  GN=Math.ceil(WS/G);const c=document.createElement('canvas');c.width=c.height=GN;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(ground,0,0,ground.width,ground.height,0,0,GN,GN);
  const d=x.getImageData(0,0,GN,GN).data;GR=new Int32Array(GN*GN);
  for(let i=0;i<GN*GN;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2];GR[i]=(g>b+22&&r-g<20&&g>55&&g<215)?(r<<16|g<<8|b):(g>b+30&&r-g<42&&r-g>=20&&g>70)?-2:-1}
  gref=ground;return GR}catch(e){return null}}
/* v3.74 : pas d'herbe sur les routes, places pavées et bâtiments (résultat mémorisé) */
let OKM=null,okr=null;function okT(cx,cy,t,x,y){if(!OKM||okr!==GR){OKM=new Uint8Array(GN*GN*3);okr=GR}const i=(cy*GN+cx)*3+t;let v=OKM[i];if(!v){v=1;if(nearRoad(x,y,mapTheme()==='city'?88:46)||bldAt(x,y))v=2;else for(const p of PAVED)if(x>p.x-6&&y>p.y-6&&x<p.x+p.w+6&&y<p.y+p.h+6){v=2;break}OKM[i]=v}return v===1}
function sh(c,k){return 'rgb('+Math.min(255,((c>>16)&255)*k|0)+','+Math.min(255,((c>>8)&255)*k|0)+','+Math.min(255,(c&255)*k|0)+')'}
function grass(){if(MAP.snow||MAP.bare||!Q.hi||reduceMotion||game.mode!=='play'||!player||player.inPlane||!V)return;const g=grid();if(!g)return;
  const near=[];for(const e of ents)if(e.alive&&!e.inPlane&&!(e.air>0)&&!e.veh&&e.x>V.x0-40&&e.x<V.x1+40&&e.y>V.y0-40&&e.y<V.y1+40)near.push(e);
  const cx0=Math.max(0,Math.floor(V.x0/G)),cy0=Math.max(0,Math.floor(V.y0/G)),cx1=Math.min(GN-1,Math.ceil(V.x1/G)),cy1=Math.min(GN-1,Math.ceil(V.y1/G));
  if((cx1-cx0)*(cy1-cy0)>1400)return;
  ctx.save();ctx.lineCap='round';ctx.lineWidth=1.6;const wind=TIME*1.7,des=mapTheme()==='desert';
  for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++){let c=g[cy*GN+cx];if(c===-1)continue;const dry=c===-2||des;
    const h=Math.sin(cx*127.1+cy*311.7)*43758.5453,f=h-Math.floor(h);
    for(let t=0;t<(dry?1:3);t++){const ff=(f*(t?7.13*t:1)+t*.37)%1,x=cx*G+ff*G,y=cy*G+((ff*9.71)%1)*G;
      if(dry&&ff<(des?.72:.45))continue;if(!okT(cx,cy,t,x,y))continue;
      let bx=Math.sin(wind+x*.021+y*.013)*2.6+Math.sin(wind*2.3+x*.05)*.8,by=-1.2;
      for(const e of near){const dx=x-e.x,dy=y-e.y,d2=dx*dx+dy*dy;if(d2<1600){const d=Math.sqrt(d2)||1,k=(1-d/40)*7;bx+=dx/d*k;by+=dy/d*k}}
      const L=11+ff*8;ctx.lineWidth=1.8;ctx.strokeStyle=dry?(ff>.7?'#8f7a3c':'#a68d48'):sh(c,.66+ff*.16);ctx.beginPath();
      for(let i=-2;i<=2;i++){const ox=i*2.4,lean=i*1.5;ctx.moveTo(x+ox,y);ctx.quadraticCurveTo(x+ox+bx*.4+lean,y-L*.5+by*.3,x+ox+bx+lean*1.6,y-L+by)}
      ctx.stroke();if(ff>.4){ctx.lineWidth=1.5;ctx.strokeStyle=dry?'#d8c27c':sh(c,1.3);ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+bx*.4,y-L*.6,x+bx*1.1,y-L*1.1+by);ctx.stroke()}}}
  ctx.restore()}
/* feuillages : quand un soldat traverse un buisson, des feuilles s'envolent et le buisson bruisse */
function rustle(){if(game.mode!=='play'||typeof bushes==='undefined')return;const now=TIME;if(now-last<.2)return;last=now;
  for(const e of ents){if(!e.alive||e.inPlane||e.air>0||e.veh||!((e._ws||0)>.5))continue;if(!vis(e.x,e.y,60))continue;
    for(const b of bushes){const dx=e.x-b.x,dy=e.y-b.y;if(dx*dx+dy*dy<b.r*b.r){puff(e.x,e.y,3,Math.random()<.5?'#4f7a2a':'#6f9a3a',38,.7,2.6);puff(e.x,e.y,1,'#8a7a3a',30,.9,2);break}}}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{grass();rustle()}catch(e){}return r}}
}
