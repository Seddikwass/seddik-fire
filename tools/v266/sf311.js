/* ===== v3.11 — Traînées des balles de sniper, vapeur des bouches d'égout, air qui tremble au-dessus des flammes ===== */
{
let LZ=1;{const _d=drawDetailCached;drawDetailCached=function(x0,y0,x1,y1,z){LZ=z||LZ;return _d.apply(this,arguments)}}
const toScr=(x,y)=>{const dx=(x-cam.x)*LZ,dy=(y-cam.y)*LZ;if(!CAMROT)return[VW/2+dx,VH/2+dy];const c=Math.cos(CAMROT),s=Math.sin(CAMROT);return[VW/2+dx*c-dy*s,VH/2+dx*s+dy*c]};
/* ---------- 1. TRAÎNÉE DE VAPEUR DERRIÈRE LES BALLES DE SNIPER ---------- */
const TR=[];
{const _u=updateBullets;updateBullets=function(){const r=_u.apply(this,arguments);try{if(!LOWD)for(const b of bullets){if(!b.sn)continue;if(b._lx!==undefined){TR.push({x0:b._lx,y0:b._ly,x1:b.x,y1:b.y,t:TIME,w:Math.random()*6});if(TR.length>260)TR.shift()}b._lx=b.x;b._ly=b.y}}catch(e){}return r}}
function trails(){if(!TR.length)return;ctx.save();ctx.lineCap='round';for(let i=TR.length-1;i>=0;i--){const s=TR[i],a=TIME-s.t;if(a>1.6){TR.splice(i,1);continue}if(!vis((s.x0+s.x1)/2,(s.y0+s.y1)/2,200))continue;const u=a/1.6,dr=a*6;
    ctx.strokeStyle='rgba(235,240,245,'+(.32*(1-u)*(1-u)).toFixed(3)+')';ctx.lineWidth=1.2+u*5;ctx.beginPath();ctx.moveTo(s.x0+Math.sin(s.w+a*2)*dr,s.y0+Math.cos(s.w+a*2)*dr);ctx.lineTo(s.x1+Math.sin(s.w+a*2.3)*dr,s.y1+Math.cos(s.w+a*2.3)*dr);ctx.stroke()}ctx.restore()}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{trails()}catch(e){}return r}}
/* ---------- 2. BOUCHES D'ÉGOUT QUI FUMENT EN VILLE (matin et nuit) ---------- */
const MH={key:'',list:[]};
function mhScan(){const key=(MAP&&MAP.id)+':'+WS+':'+roads.length;if(MH.key===key)return;MH.key=key;MH.list=[];let city=false;try{city=MAP.st==='ville'||mapTheme()==='city'}catch(e){}if(!city)return;
  for(const rd of roads)for(let i=0;i<rd.length-1;i++){const [x0,y0]=rd[i],[x1,y1]=rd[i+1],L=Math.hypot(x1-x0,y1-y0);for(let d=170;d<L-60;d+=340){const u=d/L,nx=-(y1-y0)/L,ny=(x1-x0)/L,x=x0+(x1-x0)*u+nx*16,y=y0+(y1-y0)*u+ny*16;if(isWater(x,y)||bldAt(x,y))continue;MH.list.push({x,y,ph:Math.random()*10})}}}
function manholes(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;try{mhScan()}catch(e){return}if(!MH.list.length)return;const steam=stats.tod==='night'||matchT<120||document.body.classList.contains('sfRain');
  for(const m of MH.list){if(!vis(m.x,m.y,120))continue;ctx.save();ctx.translate(m.x,m.y);ctx.fillStyle='#2b2d30';ctx.beginPath();ctx.arc(0,0,9,0,TAU);ctx.fill();ctx.strokeStyle='#55585c';ctx.lineWidth=1.5;ctx.stroke();ctx.strokeStyle='#1a1b1d';ctx.lineWidth=1.2;ctx.beginPath();for(let k=-6;k<=6;k+=3){const h=Math.sqrt(64-k*k);ctx.moveTo(k,-h);ctx.lineTo(k,h)}ctx.stroke();ctx.restore();
    if(steam&&game.mode==='play'&&Math.random()<.16&&ST.length<160)ST.push({x:m.x+rand(-3,3),y:m.y+rand(-3,3),vx:rand(4,10),vy:rand(-12,-5),a:0,l:rand(2,3)})}
  /* vapeur douce (v3.66) : nappes floues au lieu de bulles */
  const dt=Math.min(.05,Math.max(0,TIME-(ST.t||TIME)));ST.t=TIME;const S=stSpr();ctx.save();for(let i=ST.length-1;i>=0;i--){const p=ST[i];p.a+=dt;if(p.a>p.l){ST.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;const k=p.a/p.l,r=8+k*26;ctx.globalAlpha=.32*Math.sin(Math.PI*k);ctx.drawImage(S,p.x-r,p.y-r,r*2,r*2)}ctx.restore()}
const ST=[];let STS=null;function stSpr(){if(STS)return STS;STS=document.createElement('canvas');STS.width=STS.height=64;const g=STS.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(240,242,245,.9)');r.addColorStop(.5,'rgba(235,238,242,.4)');r.addColorStop(1,'rgba(235,238,242,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return STS}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{manholes()}catch(e){}return r}}
/* ---------- 3. L'AIR CHAUD TREMBLE AU-DESSUS DES INCENDIES ET DES VÉHICULES EN FEU ---------- */
function heat(){if(LOWD||MOBF&&!Q.hi||game.mode==='lobby')return;const src=[];for(const f of fires)src.push([f.x,f.y,f.r*.7]);for(const v of vehs){if(!v.alive)continue;const V=VEH[v.type];if(V&&v.hp<V.hp*.15)src.push([v.x,v.y,40])}if(!src.length)return;
  const cv=ctx.canvas,dp=DPR;ctx.save();ctx.setTransform(1,0,0,1,0,0);for(const [x,y,r] of src.slice(0,4)){const q=toScr(x,y),R=r*LZ;if(q[0]<-R||q[1]<-R||q[0]>VW+R||q[1]>VH+R)continue;const x0=Math.max(0,(q[0]-R)*dp|0),w=Math.min(cv.width-x0,(2*R*dp)|0),y0=Math.max(0,(q[1]-R*2.2)*dp|0),h=Math.min(cv.height-y0,(R*2.4*dp)|0);if(w<8||h<8)continue;
    const st=Math.max(3,(4*dp)|0);for(let yy=0;yy<h;yy+=st){const k=1-yy/h,off=Math.sin(TIME*9+yy*.09)*2.2*dp*(.4+.6*(1-k));ctx.globalAlpha=.55;ctx.drawImage(cv,x0,y0+yy,w,st,x0+off,y0+yy,w,st)}}
  ctx.restore();ctx.globalAlpha=1}
{const _a=drawSFAtmosphere;drawSFAtmosphere=function(){try{heat()}catch(e){}return _a.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){TR.length=0;MH.key='';return _s.apply(this,arguments)}}
}
