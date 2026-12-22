/* ===== v3.48 — Plages vivantes : parasols rayés (ombre au sol, repliés la nuit), serviettes, transats, poste de maître-nageur, ballon de plage qu'on peut pousser ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const B={key:'',g:[],tw:[],ball:[]};
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const COL=[['#e8493a','#fff4e6'],['#2f7fd8','#ffffff'],['#f2b632','#ffffff'],['#1fa38a','#fdf3dc'],['#d94b8c','#fff'],['#ff7a1a','#1d3557']];
const TWC=['#e63946','#457b9d','#f4a261','#2a9d8f','#e9c46a','#8e44ad','#ff6b6b'];
function roadNear(x,y,m){if(typeof roads==='undefined')return false;for(const r of roads)for(let i=1;i<r.length;i++){const[ax,ay]=r[i-1],[bx,by]=r[i],dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;let t=((x-ax)*dx+(y-ay)*dy)/L;t=t<0?0:t>1?1:t;if(Math.hypot(ax+dx*t-x,ay+dy*t-y)<m)return true}return false}
function treeNear(x,y,m){for(const t of trees)if(Math.abs(t.x-x)<m+t.r&&Math.abs(t.y-y)<m+t.r&&Math.hypot(t.x-x,t.y-y)<m+t.r*.6)return true;return false}
function build(){B.g=[];B.tw=[];B.ball=[];const th=mapTheme();if(th==='desert'||th==='wood')return;let n=0;seed=(String(MAP.id).split('').reduce((a,c)=>a*31+c.charCodeAt(0),7)%2147483646)+1;
  for(let y=150;y<WS-150;y+=64)for(let x=150;x<WS-150;x+=64){const px=x+(rnd()-.5)*30,py=y+(rnd()-.5)*30;if(rnd()>.42)continue;if(isWater(px,py))continue;
    let nx=0,ny=0,near=false,hit=false;for(let i=0;i<8;i++){const a=i*TAU/8,c=Math.cos(a),s=Math.sin(a);if(isWater(px+c*30,py+s*30)){near=true;break}if(isWater(px+c*70,py+s*70)||isWater(px+c*115,py+s*115)){hit=true;nx+=c;ny+=s}}
    if(near||!hit)continue;const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;if(!isWater(px+nx*240,py+ny*240)||!isWater(px+nx*420,py+ny*420))continue;
    if((self.SFCO||[]).some(o=>px>o.px-30&&px<o.px+o.pw+30&&py>o.py-30&&py<o.py+o.ph+30))continue;if(bldAt(px,py)||bldAt(px-nx*30,py-ny*30)||roadNear(px,py,46)||treeNear(px,py,26))continue;
    if(B.g.some(g=>Math.hypot(g.x-px,g.y-py)<95))continue;
    const life=n%9===4&&B.g.filter(g=>g.life).length<3;
    const g={x:px,y:py,nx,ny,c:COL[(rnd()*COL.length)|0],r:15+rnd()*5,life,ph:rnd()*TAU,bed:rnd()<.4};B.g.push(g);n++;
    if(!life){const k=1+(rnd()*2|0);for(let j=0;j<k;j++){const side=j?-1:1,tx=-ny*side*20+nx*6,ty=nx*side*20+ny*6;B.tw.push({x:px+tx,y:py+ty,a:Math.atan2(ny,nx),c:TWC[(rnd()*TWC.length)|0],c2:TWC[(rnd()*TWC.length)|0],bed:g.bed&&j===0})}
      if(rnd()<.18&&B.ball.length<6)B.ball.push({x:px-ny*34,y:py+nx*34,vx:0,vy:0,a:0,ox:px-ny*34,oy:py+nx*34})}
    if(n>=70)break}}
function ensure(){const k=MAP&&MAP.id+':'+WS;if(k&&B.key!==k){B.key=k;try{build()}catch(e){B.g=[]}}}
const night=()=>stats.tod==='night';
function sunOff(z){const s=SUNK||0;return[z*(.55+.5*s),z*(.42+.2*s)]}
/* au sol : serviettes, transats, ombres des parasols, ballons */
function ground(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;ensure();if(!B.g.length)return;ctx.save();
  for(const t of B.tw){if(!vis(t.x,t.y,40))continue;ctx.save();ctx.translate(t.x,t.y);ctx.rotate(t.a);
    if(t.bed&&self.sfBed4&&self.sfBed4(t)){}else if(t.bed){ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(-15,-6,32,14);ctx.fillStyle='#f3efe6';ctx.fillRect(-17,-8,32,14);ctx.fillStyle=t.c;for(let i=-15;i<13;i+=4)ctx.fillRect(i,-7,2.2,12);ctx.fillStyle='#d8d2c4';ctx.fillRect(9,-8,6,14)}
    else{ctx.fillStyle=t.c;ctx.fillRect(-14,-6,28,12);ctx.fillStyle=t.c2;ctx.fillRect(-14,-1.5,28,3);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-14,-6,28,1.2);ctx.fillStyle='rgba(255,255,255,.6)';for(let i=-12;i<13;i+=3)ctx.fillRect(13,i*.4,2,1)}
    ctx.restore()}
  const nt=night();for(const g of B.g){if(!vis(g.x,g.y,60))continue;const z=g.life?34:20,[ox,oy]=sunOff(z);
    ctx.fillStyle='rgba(20,15,10,'+(nt?.12:.24)+')';ctx.beginPath();ctx.ellipse(g.x+ox,g.y+oy,g.life?14:(nt?4:g.r),g.life?10:(nt?4:g.r*.8),0,0,TAU);ctx.fill();
    if(g.life){ctx.fillStyle='rgba(0,0,0,.25)';for(const[a,b]of[[-7,-7],[7,-7],[-7,7],[7,7]])ctx.fillRect(g.x+a-1,g.y+b-1,2.4,2.4)}
    else{ctx.fillStyle='#6b5a45';ctx.beginPath();ctx.arc(g.x,g.y,1.8,0,TAU);ctx.fill()}}
  for(const b of B.ball){if(!vis(b.x,b.y,30))continue;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(b.x+3,b.y+3,6,4.5,0,0,TAU);ctx.fill();
    ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);const cs=['#e63946','#ffffff','#2f7fd8','#ffd23f','#ffffff','#2a9d8f'];for(let i=0;i<6;i++){ctx.fillStyle=cs[i];ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,6,i*TAU/6,(i+1)*TAU/6);ctx.fill()}
    ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.arc(-2,-2,1.8,0,TAU);ctx.fill();ctx.restore()}
  ctx.restore()}
/* en hauteur : toiles de parasol et postes de maître-nageur, avec la parallaxe des toits */
function high(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused')||!B.g.length)return;const nt=night();
  for(const g of B.g){if(!vis(g.x,g.y,80))continue;const z=g.life?34:20,sc=1+PK*z,x=cam.x+(g.x-cam.x)*sc,y=cam.y+(g.y-cam.y)*sc+PTY*z;
    ctx.save();ctx.translate(x,y);
    if(g.life){ctx.fillStyle='#f4f1ea';ctx.fillRect(-12,-12,24,24);ctx.fillStyle='#d62828';ctx.fillRect(-12,-12,24,5);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.strokeRect(-12,-12,24,24);
      const w=Math.sin(TIME*4+g.ph)*3;ctx.strokeStyle='#5b4a3a';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(10,-10);ctx.lineTo(10,-26);ctx.stroke();ctx.fillStyle='#d62828';ctx.beginPath();ctx.moveTo(10,-26);ctx.quadraticCurveTo(17,-24+w,24,-23+w*1.3);ctx.lineTo(10,-19);ctx.fill();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(10,-22.5);ctx.lineTo(20,-21.5+w);ctx.lineTo(10,-20);ctx.fill();
      ctx.fillStyle='#fff';ctx.font='bold 6px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(SL('SECOURS','LIFEGUARD','إنقاذ'),0,1);}
    else if(nt){ctx.fillStyle=g.c[0];ctx.beginPath();ctx.arc(0,0,3.6,0,TAU);ctx.fill();ctx.fillStyle=g.c[1];ctx.beginPath();ctx.arc(0,0,1.6,0,TAU);ctx.fill()}
    else if(self.sfSun4&&(ctx.rotate(Math.sin(TIME*1.6+g.ph)*.05),self.sfSun4(g,COL.indexOf(g.c)))){}else{const r=g.r,wob=Math.sin(TIME*1.6+g.ph)*.05;ctx.rotate(g.ph+wob);
      for(let i=0;i<8;i++){ctx.fillStyle=g.c[i&1];ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,i*TAU/8,(i+1)*TAU/8);ctx.closePath();ctx.fill()}
      const gr=ctx.createRadialGradient(-r*.35,-r*.35,1,0,0,r);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(.6,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.28)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=.8;for(let i=0;i<8;i++){const a=i*TAU/8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);ctx.stroke()}
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,1.7,0,TAU);ctx.fill()}
    ctx.restore()}}
/* ballons : on les pousse en marchant, en roulant dessus ou en tirant dessus */
function step(dt){if(!B.ball.length||game.mode!=='play')return;for(const b of B.ball){
  for(const e of ents){if(!e.alive)continue;const dx=b.x-e.x,dy=b.y-e.y,d=Math.hypot(dx,dy);if(d<16&&d>.1){const k=(16-d)*9+40;b.vx+=dx/d*k*dt*6;b.vy+=dy/d*k*dt*6}}
  if(typeof vehs!=='undefined')for(const v of vehs){const dx=b.x-v.x,dy=b.y-v.y,d=Math.hypot(dx,dy);if(d<30&&d>.1){b.vx+=dx/d*260*dt*6;b.vy+=dy/d*260*dt*6}}
  const sp=Math.hypot(b.vx,b.vy);if(sp>420){b.vx*=420/sp;b.vy*=420/sp}
  const nx=b.x+b.vx*dt,ny=b.y+b.vy*dt;if(isWater(nx,ny)||bldAt(nx,ny)){b.vx*=-.5;b.vy*=-.5}else{b.x=nx;b.y=ny}
  b.a+=sp*dt*.12;const f=Math.pow(.25,dt);b.vx*=f;b.vy*=f;
  if(sp>160&&player&&player.alive&&Math.hypot(player.x-b.x,player.y-b.y)<40&&!b._cd){b._cd=3;try{if(AC&&stats.sound&&vOK(.3)){const o=sOut(.25,0),t=AC.currentTime;tone(o,t,.06,'sine',190,90,.25)}}catch(e){}}
  if(b._cd)b._cd=Math.max(0,b._cd-dt)}}
{const _d=drawScorches;drawScorches=function(){try{ground()}catch(e){}return _d.apply(this,arguments)}}
{const _b=drawBirds;drawBirds=function(){try{high()}catch(e){}return _b.apply(this,arguments)}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{step(dt)}catch(e){}return r}}
self.SFBEACH=B;
}
