/* ===== v3.70 — Vie des rues : poteaux électriques en bois le long des routes avec câbles qui pendent (en relief), fils entre les lampadaires en ville, objets du quotidien devant les maisons (bonbonnes de gaz, vespas, chaises de café, bidons d'huile, pots de géraniums) ===== */
{
const U={key:'',poles:[],wires:[],props:[]};self.SFUL=U;
const hh=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
function build(){U.poles=[];U.wires=[];U.props=[];if(MAP.prestige&&MAP.id!=='neotunis')return;
  /* poteaux le long des routes */
  for(const rd of roads){let acc=60,side=hh(rd.length,(rd[0][0]|0))<.5?-1:1,prev=null;
    for(let i=0;i<rd.length-1;i++){const[ax,ay]=rd[i],[bx,by]=rd[i+1],L=Math.hypot(bx-ax,by-ay);if(L<1)continue;const ux=(bx-ax)/L,uy=(by-ay)/L;
      for(;acc<L;acc+=170){const x=ax+ux*acc-uy*82*side,y=ay+uy*acc+ux*82*side;
        let ok=!(x<60||y<60||x>WS-60||y>WS-60)&&!isWater(x,y)&&!bldAt(x,y)&&!nearRoad(x,y,70);if(ok)for(const t of trees)if(Math.abs(t.x-x)<t.r+6&&Math.abs(t.y-y)<t.r+6){ok=false;break}
        if(!ok){prev=null;continue}const p={x,y,a:Math.atan2(uy,ux)};U.poles.push(p);if(prev&&Math.hypot(prev.x-x,prev.y-y)<260)U.wires.push([prev,p,hh(x|0,y|0)]);prev=p}
      acc-=L}}
  /* fils entre lampadaires (ville) */
  if(typeof LAMPS!=='undefined'&&LAMPS.length){const S=LAMPS.slice().sort((a,b)=>a.y-b.y||a.x-b.x);for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){const a=S[i],b=S[j];if(Math.abs(a.y-b.y)<3&&Math.abs(a.x-b.x)>60&&Math.abs(a.x-b.x)<330){if(!S.some(c=>c!==a&&c!==b&&Math.abs(c.y-a.y)<3&&c.x>Math.min(a.x,b.x)&&c.x<Math.max(a.x,b.x)))U.wires.push([{x:a.x,y:a.y,lamp:1},{x:b.x,y:b.y,lamp:1},hh(a.x|0,b.y|0)])}}}
  /* objets devant les portes */
  for(const b of blds){if(b.pr)continue;if(b.tun||b._co||!/^(house|med|farm|ksar|shop|res)/.test(b.st||''))continue;for(const d of b.doors||[]){const q=hh(d.x|0,d.y|0);if(q>.55)continue;
      const k=Math.floor(hh((d.x|0)+3,(d.y|0)+7)*5),off=34,lat=(hh(d.y|0,d.x|0)<.5?-1:1)*34,x=d.x+d.nx*off+d.ny*lat,y=d.y+d.ny*off-d.nx*lat;
      if(isWater(x,y)||bldAt(x,y)||nearRoad(x,y,66))continue;U.props.push({x,y,k,a:Math.atan2(d.ny,d.nx),c:Math.floor(q*997)%6})}}}
function ensure(){const k=MAP&&MAP.id+':'+WS+':'+blds.length;if(k&&U.key!==k){U.key=k;try{build()}catch(e){U.poles=[];U.wires=[];U.props=[]}}}
const PZ=30;const pr=(x,y,z)=>{const sc=1+PK*z;return[cam.x+(x-cam.x)*sc,cam.y+(y-cam.y)*sc+PTY*z]};
/* au sol : ombres des poteaux et objets */
function ground(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;ensure();const nt=stats.tod==='night';ctx.save();
  for(const p of U.poles){if(!vis(p.x,p.y,60))continue;ctx.strokeStyle='rgba(0,0,0,.22)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+18,p.y+12);ctx.stroke();ctx.fillStyle='#3d2e20';ctx.beginPath();ctx.arc(p.x,p.y,3.2,0,TAU);ctx.fill()}
  for(const o of U.props){if(!vis(o.x,o.y,40))continue;ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.a);if(self.SFRU&&SFRU.prop(o)){ctx.restore();continue}
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(3,3,12,8,0,0,TAU);ctx.fill();
    if(o.k===0){/* bonbonnes de gaz bleues */for(const dy of[-6,6]){ctx.fillStyle='#1f5fa8';ctx.beginPath();ctx.arc(0,dy,5.5,0,TAU);ctx.fill();ctx.fillStyle='#4f8fd8';ctx.beginPath();ctx.arc(-1.5,dy-1.5,2.4,0,TAU);ctx.fill();ctx.fillStyle='#c9ccd1';ctx.beginPath();ctx.arc(0,dy,1.6,0,TAU);ctx.fill()}}
    else if(o.k===1&&self.sfMoto3&&self.sfMoto3(o)){}else if(o.k===1){/* vespa garée */const C=['#d62828','#f1faee','#2a9d8f','#e9c46a','#457b9d','#6a994e'][o.c];ctx.fillStyle='#1b1b1b';ctx.fillRect(-12,-1.6,4,3.2);ctx.fillRect(8,-1.6,4,3.2);ctx.fillStyle=C;ctx.beginPath();ctx.ellipse(0,0,10,4.6,0,0,TAU);ctx.fill();ctx.fillStyle='#2b2b2b';ctx.beginPath();ctx.ellipse(-2,0,4.5,3.2,0,0,TAU);ctx.fill();ctx.strokeStyle='#bfc3c8';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(8,-5);ctx.lineTo(8,5);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(3,-1.5,3,1.2,0,0,TAU);ctx.fill()}
    else if(o.k===2){/* chaises de café en plastique et petite table */ctx.fillStyle='#e8e4da';ctx.beginPath();ctx.arc(0,0,5,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1;ctx.stroke();const cc=['#f1f1ec','#2f7fd8','#e63946','#2a9d8f','#f1f1ec','#ffb703'][o.c];for(const[cx,cy]of[[-9,-4],[8,5]]){ctx.fillStyle=cc;ctx.fillRect(cx-3.5,cy-3.5,7,7);ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(cx-3.5,cy-3.5,7,1.6)}ctx.fillStyle='#7a4b2a';ctx.beginPath();ctx.arc(1,-1,1.6,0,TAU);ctx.fill()}
    else if(o.k===3){/* bidons d'huile d'olive */for(const[dx,dy]of[[-5,-3],[3,-4],[-1,5]]){ctx.fillStyle='#e9e5d6';ctx.fillRect(dx-3.5,dy-4.5,7,9);ctx.fillStyle='rgba(160,140,30,.55)';ctx.fillRect(dx-3.5,dy,7,4.5);ctx.fillStyle='#2a9d3f';ctx.fillRect(dx-1.2,dy-6,2.4,2)}}
    else{/* pots de géraniums */for(const[dx,dy]of[[-6,-3],[5,2],[-2,7]]){ctx.fillStyle='#b5562c';ctx.beginPath();ctx.arc(dx,dy,4.2,0,TAU);ctx.fill();ctx.fillStyle='#3e7c34';ctx.beginPath();ctx.arc(dx,dy,3,0,TAU);ctx.fill();ctx.fillStyle=o.c%2?'#e63946':'#ff6fa8';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(dx+Math.cos(i*2.1)*1.6,dy+Math.sin(i*2.1)*1.6,1.2,0,TAU);ctx.fill()}}}
    ctx.restore()}
  ctx.restore()}
/* en hauteur : poteaux et câbles avec parallaxe */
function high(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused')||(!U.poles.length&&!U.wires.length))return;const nt=stats.tod==='night';ctx.save();ctx.lineCap='round';
  for(const p of U.poles){if(!vis(p.x,p.y,90))continue;const t=pr(p.x,p.y,PZ);if(self.SFRU&&SFRU.pole(p,t[0],t[1]))continue;ctx.strokeStyle='#5a4330';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(t[0],t[1]);ctx.stroke();ctx.strokeStyle='rgba(255,230,190,.25)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(p.x-1,p.y-1);ctx.lineTo(t[0]-1,t[1]-1);ctx.stroke();
    const ca=p.a+Math.PI/2,cx=Math.cos(p.a)*9,cy=Math.sin(p.a)*9;ctx.strokeStyle='#4a3626';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(t[0]-cx,t[1]-cy);ctx.lineTo(t[0]+cx,t[1]+cy);ctx.stroke();
    ctx.fillStyle='#d9d4c4';for(const s of[-1,1]){ctx.beginPath();ctx.arc(t[0]+cx*s*.8,t[1]+cy*s*.8,1.5,0,TAU);ctx.fill()}}
  for(const[a,b,q]of U.wires){if(!vis((a.x+b.x)/2,(a.y+b.y)/2,200))continue;const za=a.lamp?24:PZ,zb=b.lamp?24:PZ,zm=Math.min(za,zb)-8-q*5,sway=Math.sin(TIME*1.3+q*9)*1.2;
    ctx.globalAlpha=self.SFRU?SFRU.wire(a,b):1;for(const off of a.lamp?[0]:[-.8,.8]){const dx=-(b.y-a.y),dy=b.x-a.x,dl=Math.hypot(dx,dy)||1,ox=dx/dl*7*off,oy=dy/dl*7*off;
      const A=pr(a.x+ox,a.y+oy,za),B=pr(b.x+ox,b.y+oy,zb),M=pr((a.x+b.x)/2+ox,(a.y+b.y)/2+oy+sway,zm);
      ctx.strokeStyle=nt?'rgba(10,10,14,.7)':'rgba(25,22,20,.75)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.quadraticCurveTo(2*M[0]-(A[0]+B[0])/2,2*M[1]-(A[1]+B[1])/2,B[0],B[1]);ctx.stroke();
      if(!nt){ctx.strokeStyle='rgba(0,0,0,.12)';ctx.beginPath();const s=10;ctx.moveTo(a.x+ox+s,a.y+oy+s*.6);ctx.quadraticCurveTo((a.x+b.x)/2+ox+s,(a.y+b.y)/2+oy+s*.6,b.x+ox+s,b.y+oy+s*.6);ctx.stroke()}}}
  ctx.restore()}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{ground()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){try{high()}catch(e){}return _b.apply(this,arguments)}}
}
