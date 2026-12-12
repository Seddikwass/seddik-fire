/* ===== v3.22 — Fumée des cheminées et des fours à pain (tabouna), penchée par le vent ===== */
{
const hb=b=>((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;
const wet=()=>document.body.classList.contains('sfRain');
const SM={key:'',src:[],tab:[]};
function build(){const k=(MAP&&MAP.id)+':'+blds.length;if(SM.key===k)return;SM.key=k;SM.src=[];SM.tab=[];
  for(const b of blds){if(!/^(house|med|ksar|farm|cabin|hut)/.test(b.st||'')||b.tun)continue;const h=hb(b);if(b.w<40||b.h<40)continue;
    if(h%4===0){const cx=(h>>>9)%2?b.x+b.w*.78:b.x+b.w*.22,cy=(h>>>10)%2?b.y+b.h*.25:b.y+b.h*.7;SM.src.push({b,x:cx,y:cy,z:(b.fh||FH),h,kind:'ch'})}
    if(h%5===1||(/^(farm|hut|cabin)/.test(b.st)&&h%2===0)){for(let t=0;t<4;t++){const s=(h>>>(t*3))%4,x=s===0?b.x-18:s===1?b.x+b.w+18:b.x+b.w*(.3+.4*((h>>>5)%10)/10),y=s===2?b.y-18:s===3?b.y+b.h+18:b.y+b.h*(.3+.4*((h>>>7)%10)/10);
        if(isWater(x,y)||bldAt(x,y)||bldAt(x+12,y)||bldAt(x-12,y)||(typeof nearRoad==='function'&&nearRoad(x,y,30)))continue;let bad=false;for(const s2 of solids||[]){if(Math.abs((s2.x+(s2.w||0)/2)-x)<30&&Math.abs((s2.y+(s2.h||0)/2)-y)<30){bad=true;break}}if(bad)continue;
        SM.tab.push({x,y,h});SM.src.push({x:x+2,y:y-2,z:14,h:h+7,kind:'tab'});break}}}}
function wind(){const st=wet();return{a:.55+Math.sin(TIME*.05)*.35,s:st?2.2:1,rise:st?.45:1}}
/* four à pain en terre cuite, au sol */
function tabouna(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;build();const night=stats.tod==='night'||(SUNK||0)>.7;
  for(const t of SM.tab){if(!vis(t.x,t.y,40))continue;ctx.save();ctx.translate(t.x,t.y);
    ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(4,5,15,13,0,0,TAU);ctx.fill();
    ctx.fillStyle='rgba(60,45,30,.25)';ctx.beginPath();ctx.arc(0,0,19,0,TAU);ctx.fill();
    const g=ctx.createRadialGradient(-4,-4,2,0,0,14);g.addColorStop(0,'#d59a68');g.addColorStop(.7,'#b36f42');g.addColorStop(1,'#7e4a2a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,13,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(90,55,30,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,9,0,TAU);ctx.stroke();
    ctx.fillStyle='#2a1a12';ctx.beginPath();ctx.arc(0,0,5,0,TAU);ctx.fill();
    const f=.6+.4*Math.sin(TIME*7+t.h)*Math.sin(TIME*3.1);ctx.fillStyle='rgba(255,'+(120+60*f|0)+',40,'+(night?.9:.55)*f+')';ctx.beginPath();ctx.arc(0,0,3.3,0,TAU);ctx.fill();
    if(night){ctx.globalCompositeOperation='lighter';const gl=ctx.createRadialGradient(0,0,0,0,0,34);gl.addColorStop(0,'rgba(255,150,60,'+(.35*f)+')');gl.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(0,0,34,0,TAU);ctx.fill()}
    /* bois et galettes de pain posées à côté */
    ctx.globalCompositeOperation='source-over';ctx.strokeStyle='#5d4127';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(15,8);ctx.lineTo(25,4);ctx.moveTo(15,11);ctx.lineTo(26,9);ctx.stroke();
    if(!night&&t.h%3===0){ctx.fillStyle='#e2b878';ctx.beginPath();ctx.arc(-17,9,4.2,0,TAU);ctx.arc(-21,2,4,0,TAU);ctx.fill();ctx.fillStyle='rgba(140,90,40,.6)';ctx.beginPath();ctx.arc(-17,9,1.2,0,TAU);ctx.arc(-21,2,1.1,0,TAU);ctx.fill()}
    ctx.restore()}}
/* cheminées sur les toits */
function chim(){for(const s of SM.src){if(s.kind!=='ch')continue;const b=s.b;if(b.al!=null&&b.al<.6)continue;if(!vis(s.x,s.y,30))continue;
    ctx.save();const _sc=1+PK*s.z;ctx.translate(cam.x*(1-_sc),cam.y*(1-_sc)+PTY*s.z);ctx.scale(_sc,_sc);
    ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(s.x-4,s.y-3,11,11);ctx.fillStyle='#d9d2c2';ctx.fillRect(s.x-6,s.y-6,12,12);ctx.fillStyle='#b9b09c';ctx.fillRect(s.x+3,s.y-6,3,12);ctx.fillStyle='#2b2622';ctx.fillRect(s.x-3.5,s.y-3.5,7,7);ctx.restore()}}
/* volutes de fumée : plus elles montent, plus elles s'écartent (perspective) et s'élargissent */
function smoke(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;build();chim();const W=wind(),wx=Math.cos(W.a),wy=Math.sin(W.a),night=stats.tod==='night',N=MOBF?9:12;
  const base=night?'70,72,80':'200,198,194';
  for(const s of SM.src){if(!vis(s.x,s.y,260))continue;if(s.kind==='ch'&&s.b.al!=null&&s.b.al<.6)continue;
    for(let i=0;i<N;i++){const u=((TIME*(.16+(s.h%5)*.012))+i/N)%1,z=s.z+u*150*W.rise,dr=u*u*90*W.s+u*14,
        swirl=Math.sin(TIME*.9+i*2.3+s.h)*u*10,x0=s.x+wx*dr-wy*swirl,y0=s.y+wy*dr+wx*swirl,sc=1+PK*z,x=cam.x+(x0-cam.x)*sc,y=cam.y+(y0-cam.y)*sc+PTY*z,
        r=(s.kind==='tab'?5:6)+u*(s.kind==='tab'?28:34),a=(u<.12?u/.12:1)*(1-u)*(s.kind==='tab'?.75:.65);
      ctx.fillStyle='rgba(0,0,0,'+(a*.28).toFixed(3)+')';ctx.beginPath();ctx.arc(x0+u*30,y0+u*36,r*.9,0,TAU);ctx.fill();
      const g=ctx.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);g.addColorStop(0,'rgba('+base+','+a.toFixed(3)+')');g.addColorStop(.55,'rgba('+base+','+(a*.7).toFixed(3)+')');g.addColorStop(1,'rgba('+base+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{tabouna()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{smoke()}catch(e){}return _b.apply(this,arguments)}}
}
