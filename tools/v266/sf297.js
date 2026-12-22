/* ===== v2.97 — Mosquées, hôtel, forteresses et cafés aménagés + porteur de l'arme légendaire ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* ---------- 1. INTÉRIEURS ---------- */
const RR=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const sh=(c,f)=>{c.save();c.translate(2.5,3);c.globalAlpha*=.28;f('#1a120a');c.restore()};
const circ=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
function env(b){const PX=self.sfPX||1.5,cv=document.createElement('canvas');cv.width=Math.ceil(b.w*PX);cv.height=Math.ceil(b.h*PX);const c=cv.getContext('2d');c.scale(PX,PX);
  let sd=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;const R=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296};
  const pad=T+4,ws=[];for(const w of walls){if(w.x<b.x+b.w&&w.x+w.w>b.x&&w.y<b.y+b.h&&w.y+w.h>b.y)ws.push({x:w.x-b.x-4,y:w.y-b.y-4,w:w.w+8,h:w.h+8})}
  const dr=b.doors.map(d=>({x:d.x-b.x,y:d.y-b.y})),placed=[];const hit=(a,q)=>a.x<q.x+q.w&&a.x+a.w>q.x&&a.y<q.y+q.h&&a.y+a.h>q.y;
  const free=(x,y,w,h,m)=>{const r={x,y,w,h};if(x<pad||y<pad||x+w>b.w-pad||y+h>b.h-pad)return false;for(const q of ws)if(hit(r,q))return false;for(const p of placed)if(hit(r,{x:p.x-(m||4),y:p.y-(m||4),w:p.w+2*(m||4),h:p.h+2*(m||4)}))return false;for(const d of dr)if(d.x>x-30&&d.x<x+w+30&&d.y>y-30&&d.y<y+h+30)return false;return true};
  const take=(x,y,w,h)=>placed.push({x,y,w,h});
  return{cv,PX,c,R,pad,free,take,W:b.w,H:b.h,dr}}
/* mosquée : salle de prière orientée vers la qibla (à l'est), mihrab, minbar, lustre, colonnes */
function mosque(b){const E=env(b),{c,R,pad,W,H}=E,x0=pad,y0=pad,w=W-2*pad,h=H-2*pad;
  c.fillStyle='#e9dfc8';c.fillRect(x0,y0,w,h);
  /* grand tapis rouge avec rangées de prière (lignes verticales, face à l'est) */
  const cx0=x0+6,cy0=y0+6,cw=w-22,chh=h-12;c.fillStyle='#8e1f24';c.fillRect(cx0,cy0,cw,chh);c.strokeStyle='#d8b25a';c.lineWidth=2;c.strokeRect(cx0+3,cy0+3,cw-6,chh-6);
  const row=19;for(let x=cx0+8;x+row<=cx0+cw-4;x+=row){c.fillStyle='rgba(255,255,255,.05)';c.fillRect(x,cy0+6,row-3,chh-12);c.strokeStyle='rgba(216,178,90,.55)';c.lineWidth=1;c.beginPath();c.moveTo(x+row-2,cy0+6);c.lineTo(x+row-2,cy0+chh-6);c.stroke();
    for(let y=cy0+8;y+16<=cy0+chh-6;y+=16){c.strokeStyle='rgba(30,90,70,.55)';c.beginPath();c.moveTo(x+row-5,y+2);c.arc(x+row-9,y+8,4,-Math.PI/2,Math.PI/2,false);c.stroke()}}
  /* colonnes */
  const nx=Math.max(1,Math.floor(cw/62)),ny=Math.max(1,Math.floor(chh/62));for(let i=1;i<=nx;i++)for(let j=1;j<=ny;j++){const px=cx0+i*cw/(nx+1),py=cy0+j*chh/(ny+1);if(!E.free(px-6,py-6,12,12,0))continue;circ(c,px+2,py+3,6.5,'rgba(0,0,0,.25)');circ(c,px,py,6.5,'#f4ecda');circ(c,px,py,4,'#e2d4b4')}
  /* mihrab au mur est */
  const my=y0+h/2;c.fillStyle='#16685a';c.beginPath();c.moveTo(x0+w,my-18);c.lineTo(x0+w-14,my-18);c.arc(x0+w-14,my,18,-Math.PI/2,Math.PI/2,true);c.lineTo(x0+w,my+18);c.closePath();c.fill();
  c.strokeStyle='#e7c25e';c.lineWidth=2;c.stroke();c.fillStyle='#0d3f37';c.beginPath();c.arc(x0+w-10,my,9,Math.PI/2,-Math.PI/2,false);c.fill();for(let k=-2;k<=2;k++)circ(c,x0+w-22,my+k*6,1.2,'#e7c25e');
  /* minbar : escalier en bois à côté du mihrab */
  const mbx=x0+w-26,mby=my+24;if(E.free(mbx,mby,22,30,0)){sh(c,col=>{c.fillStyle=col;c.fillRect(mbx,mby,22,30)});c.fillStyle='#6b3f1f';c.fillRect(mbx,mby,22,30);for(let k=0;k<5;k++){c.fillStyle=k%2?'#8a552b':'#7a4a24';c.fillRect(mbx+2,mby+2+k*5.5,18,5)}c.fillStyle='#e7c25e';c.fillRect(mbx+7,mby+26,8,3);E.take(mbx,mby,22,30)}
  /* lustre */
  const lx=cx0+cw/2,ly=cy0+chh/2;c.strokeStyle='rgba(231,194,94,.85)';c.lineWidth=2;c.beginPath();c.arc(lx,ly,16,0,TAU);c.stroke();c.beginPath();c.arc(lx,ly,9,0,TAU);c.stroke();for(let k=0;k<10;k++){const a=k*TAU/10;circ(c,lx+Math.cos(a)*16,ly+Math.sin(a)*16,2,'#fff2c0')}circ(c,lx,ly,3,'#e7c25e');
  /* supports de Coran */
  for(let k=0;k<4;k++){const x=cx0+20+R()*(cw-60),y=cy0+14+R()*(chh-34);if(!E.free(x,y,10,8,6))continue;c.fillStyle='#7a4a24';c.beginPath();c.moveTo(x,y+8);c.lineTo(x+5,y);c.lineTo(x+10,y+8);c.closePath();c.fill();c.fillStyle='#1e5c3a';c.fillRect(x+2,y+1,6,4);E.take(x,y,10,8)}
  return{cv:E.cv,PX:E.PX}}
/* hôtel : hall en marbre, réception, salon, plantes, chariot à bagages, ascenseurs */
function hotel(b){const E=env(b),{c,R,pad,W,H}=E,x0=pad,y0=pad,w=W-2*pad,h=H-2*pad;
  for(let y=y0;y<y0+h;y+=18)for(let x=x0;x<x0+w;x+=18){c.fillStyle=((x-x0)/18+(y-y0)/18)%2<1?'#efe7da':'#e1d6c4';c.fillRect(x,y,18,18)}
  c.fillStyle='#7c1f2a';c.fillRect(x0+w*.3,y0+h*.3,w*.4,h*.4);c.strokeStyle='#d8b25a';c.lineWidth=2;c.strokeRect(x0+w*.3+4,y0+h*.3+4,w*.4-8,h*.4-8);
  /* réception */
  const rx=x0+14,ry=y0+10,rw=Math.min(90,w*.45);if(E.free(rx,ry,rw,20,0)&&self.sf4&&self.sf4(c,'ca',rx,ry,rw,20,0,45))E.take(rx,ry,rw,20);else if(E.free(rx,ry,rw,20,0)){sh(c,col=>{c.fillStyle=col;RR(c,rx,ry,rw,20,4);c.fill()});c.fillStyle='#5a3a22';RR(c,rx,ry,rw,20,4);c.fill();c.fillStyle='#f2e8d6';c.fillRect(rx+3,ry+3,rw-6,6);c.fillStyle='#222';c.fillRect(rx+10,ry+11,12,7);c.fillStyle='#d8b25a';circ(c,rx+rw-14,ry+14,3,'#d8b25a');E.take(rx,ry,rw,20)}
  /* salons : canapés autour d'une table basse */
  for(let k=0;k<3;k++){for(let t=0;t<25;t++){const x=x0+10+R()*(w-80),y=y0+40+R()*(h-90);if(!E.free(x,y,62,46,8))continue;if(self.sf4&&self.sf4(c,'sf'+(1+k%3),x,y,62,16,0,24)){self.sf4(c,'sf'+(1+k%3),x,y+30,62,16,2,24);self.sf4(c,'te',x+20,y+12,22,22);E.take(x,y,62,46);break}const col=['#2f5d7c','#6b4a8a','#3d6b4a'][k%3];
      sh(c,cc=>{c.fillStyle=cc;c.fillRect(x,y,62,14);c.fillRect(x,y+32,62,14)});c.fillStyle=col;RR(c,x,y,62,14,4);c.fill();RR(c,x,y+32,62,14,4);c.fill();c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x+4,y+3,54,5);c.fillRect(x+4,y+38,54,5);
      c.fillStyle='#4a2f1a';RR(c,x+16,y+18,30,10,3);c.fill();circ(c,x+24,y+23,2.5,'#fff');circ(c,x+38,y+23,2.5,'#d0e8f0');E.take(x,y,62,46);break}}
  /* plantes dans les coins, ascenseurs, chariot */
  for(const [px,py] of [[x0+12,y0+h-14],[x0+w-14,y0+12],[x0+w-14,y0+h-14]]){if(!E.free(px-9,py-9,18,18,0))continue;if(self.sf4&&self.sf4(c,'pl1',px-15,py-15,30,30))continue;circ(c,px,py,8,'#6b4a2e');for(let k=0;k<7;k++){const a=k*TAU/7;c.fillStyle=k%2?'#3f8a3a':'#2f6e2c';c.beginPath();c.ellipse(px+Math.cos(a)*6,py+Math.sin(a)*6,6,3,a,0,TAU);c.fill()}}
  const ex=x0+w-58,ey=y0+h/2-14;if(E.free(ex,ey,50,10,0)){for(let k=0;k<2;k++){c.fillStyle='#9aa3ab';c.fillRect(ex+k*26,ey,22,8);c.strokeStyle='#6b737b';c.beginPath();c.moveTo(ex+k*26+11,ey);c.lineTo(ex+k*26+11,ey+8);c.stroke()}}
  for(let t=0;t<20;t++){const x=x0+20+R()*(w-60),y=y0+20+R()*(h-50);if(!E.free(x,y,22,16,6))continue;c.strokeStyle='#d8b25a';c.lineWidth=2;c.strokeRect(x,y,22,16);c.fillStyle='#8a2f2f';c.fillRect(x+2,y+2,8,12);c.fillStyle='#2f4f8a';c.fillRect(x+12,y+3,8,10);E.take(x,y,22,16);break}
  return{cv:E.cv,PX:E.PX}}
/* forteresse, kasbah, ribat : cour en terre battue, puits, canons, tonneaux et caisses */
function fort(b){const E=env(b),{c,R,pad,W,H}=E,x0=pad,y0=pad,w=W-2*pad,h=H-2*pad;
  c.fillStyle='#c9a774';c.fillRect(x0,y0,w,h);for(let i=0;i<w*h/90;i++){c.fillStyle='rgba('+(R()<.5?'120,90,50':'235,215,170')+','+(R()*.18).toFixed(2)+')';c.fillRect(x0+R()*w,y0+R()*h,2+R()*3,2+R()*3)}
  c.fillStyle='rgba(150,120,80,.5)';c.fillRect(x0,y0,w,8);c.fillRect(x0,y0+h-8,w,8);c.fillRect(x0,y0,8,h);c.fillRect(x0+w-8,y0,8,h);
  const px=x0+w/2,py=y0+h/2;if(E.free(px-16,py-16,32,32,0)){circ(c,px+3,py+4,16,'rgba(0,0,0,.25)');circ(c,px,py,16,'#9a8f80');circ(c,px,py,11,'#2b3a44');circ(c,px-3,py-3,4,'rgba(160,200,220,.35)');c.strokeStyle='#5a3a22';c.lineWidth=2.5;c.beginPath();c.moveTo(px-18,py);c.lineTo(px+18,py);c.stroke();E.take(px-16,py-16,32,32)}
  const cannon=(x,y,a)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-10,-7,30,16);c.fillStyle='#6b4a2e';c.fillRect(-12,-9,16,18);c.fillStyle='#3a3d40';RR(c,-6,-5,30,10,5);c.fill();circ(c,24,0,4,'#222');circ(c,-8,-10,3.5,'#4a3020');circ(c,-8,10,3.5,'#4a3020');c.restore()};
  const nC=Math.max(2,Math.floor((w+h)/140));for(let k=0;k<nC;k++){for(let t=0;t<20;t++){const side=Math.floor(R()*4),x=side%2?(side===1?x0+w-26:x0+26):x0+30+R()*(w-60),y=side%2?y0+30+R()*(h-60):(side===2?y0+h-24:y0+24),a=[-Math.PI/2,0,Math.PI/2,Math.PI][side];if(!E.free(x-18,y-18,36,36,6))continue;cannon(x,y,a);E.take(x-18,y-18,36,36);break}}
  for(let k=0;k<6;k++){for(let t=0;t<20;t++){const x=x0+16+R()*(w-40),y=y0+16+R()*(h-40);if(!E.free(x,y,18,18,4))continue;if(R()<.5){circ(c,x+11,y+11,9,'rgba(0,0,0,.25)');circ(c,x+9,y+9,9,'#7a4a24');c.strokeStyle='#3a3a3a';c.lineWidth=1.5;c.beginPath();c.arc(x+9,y+9,6,0,TAU);c.stroke()}else{c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x+2,y+3,18,18);c.fillStyle='#a37a46';c.fillRect(x,y,18,18);c.strokeStyle='#5a3a1a';c.strokeRect(x+.5,y+.5,17,17);c.beginPath();c.moveTo(x,y);c.lineTo(x+18,y+18);c.stroke()}E.take(x,y,18,18);break}}
  return{cv:E.cv,PX:E.PX}}
/* café tunisien au bord de la route */
function cafe(b){const E=env(b),{c,R,pad,W,H}=E,x0=pad,y0=pad,w=W-2*pad,h=H-2*pad;
  for(let y=y0;y<y0+h;y+=12)for(let x=x0;x<x0+w;x+=12){c.fillStyle=((x-x0)/12+(y-y0)/12)%2<1?'#f3efe6':'#2a2a2a';c.fillRect(x,y,12,12)}
  const cw=Math.min(80,w*.5);if(E.free(x0+8,y0+8,cw,16,0)&&self.sf4&&self.sf4(c,'bc',x0+8,y0+6,cw,20))E.take(x0+8,y0+8,cw,16);else if(E.free(x0+8,y0+8,cw,16,0)){c.fillStyle='#5a3a22';RR(c,x0+8,y0+8,cw,16,3);c.fill();c.fillStyle='#b8bec4';c.fillRect(x0+14,y0+10,14,10);for(let k=0;k<4;k++)circ(c,x0+36+k*9,y0+16,2.5,'rgba(200,120,60,.8)');E.take(x0+8,y0+8,cw,16)}
  for(let k=0;k<6;k++){for(let t=0;t<20;t++){const x=x0+14+R()*(w-40),y=y0+34+R()*(h-50);if(!E.free(x-4,y-4,30,30,6))continue;if(self.sf4&&self.sf4(c,'cf'+(k%2),x-9,y-9,40,40)){E.take(x-6,y-6,34,34);break}const tx=x+11,ty=y+11;for(let q=0;q<3;q++){const a=q*TAU/3+R();circ(c,tx+Math.cos(a)*13,ty+Math.sin(a)*13,4.5,'#2f6e9a')}circ(c,tx+2,ty+3,8,'rgba(0,0,0,.25)');circ(c,tx,ty,8,'#c9ccd0');circ(c,tx-2,ty-2,2,'rgba(190,80,40,.9)');circ(c,tx+3,ty+2,2,'rgba(190,80,40,.9)');
      if(R()<.4){c.fillStyle='#2f8a6a';c.fillRect(tx+11,ty-12,4,8);circ(c,tx+13,ty-13,3,'#d8b25a')}E.take(x-4,y-4,30,30);break}}
  return{cv:E.cv,PX:E.PX}}
const BUILD={mosq:mosque,bmin:mosque,hotel:hotel,fort:fort,kasbah:fort,ribat:fort,cafe:cafe};
{const _f=furnBuild;furnBuild=function(b){try{const K=b.tun||b.tunRoof,fn=BUILD[K];if(fn&&b.w>=(K==='cafe'?60:80)&&b.h>=(K==='cafe'?56:80))return fn(b)}catch(e){}return _f.apply(this,arguments)}}
/* ---------- 2. PORTEUR DE L'ARME LÉGENDAIRE ---------- */
const L={it:null,h:null,its:[],chk:0};
function lscan(){try{if(game.mode!=='play'){return}
  if(!L.it&&!L.h){for(const it of items)if(it.gold&&it.k==='w'&&it.type==='awm'&&!it._lt){L.it=it;break}}
  if(L.it&&!L.it.alive&&!L.h){let best=null,bd=160*160;for(const e of ents){if(!e.alive||!e.slots||!e.slots.some(s=>s&&s.type==='awm'))continue;const q=dd2(e.x,e.y,L.it.x,L.it.y);if(q<bd){bd=q;best=e}}if(best){L.h=best;L.it._lt=1;L.it=null}else if(!L.it._t0)L.it._t0=matchT;else if(matchT-L.it._t0>3){L.it._lt=1;L.it=null}}
  const h=L.h;if(h&&(!h.alive||!h.slots.some(s=>s&&s.type==='awm'))){if(!h.alive){for(const it of items)if(it.alive&&it.k==='w'&&it.type==='awm'&&dd2(it.x,it.y,h.x,h.y)<90*90){it.gold=1;L.its.push(it);L.it=it;break}
      if(h!==player&&player&&player.alive)try{sysFeed(SL('⭐ Le porteur de l\'arme légendaire est tombé : elle est au sol !','⭐ The legendary weapon carrier is down: it\'s on the ground!','⭐ حامل السلاح الأسطوري سقط: السلاح على الأرض!'),3,'alert')}catch(e){}}L.h=null}}catch(e){}}
setInterval(lscan,250);
function gl(x,y,r,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,214,90,'+a+')');g.addColorStop(1,'rgba(255,190,40,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
function aura(){if(game.mode!=='play'&&game.mode!=='paused')return;ctx.save();
  for(const it of L.its)if(it.alive&&vis(it.x,it.y,40))gl(it.x,it.y,26+3*Math.sin(TIME*4),.45);
  const h=L.h;if(h&&h.alive&&!h.inPlane&&!(h.air>0)&&vis(h.x,h.y,80)){const p=.5+.5*Math.sin(TIME*4);gl(h.x,h.y,52+p*8,.6)}
  ctx.restore()}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{aura()}catch(e){}return r}}
function tag(){const h=L.h;if(!h||!h.alive||h.inPlane||h.air>0||game.mode!=='play'||!vis(h.x,h.y))return;const sc=Math.max(1,.85/cam.z),p=.5+.5*Math.sin(TIME*4);
  ctx.save();ctx.strokeStyle='rgba(255,214,90,'+(.6+p*.35)+')';ctx.shadowColor='rgba(255,200,60,.9)';ctx.shadowBlur=10;ctx.lineWidth=2.5;ctx.setLineDash([7,6]);ctx.lineDashOffset=-TIME*24;ctx.beginPath();ctx.arc(h.x,h.y,(h.r||16)+14,0,TAU);ctx.stroke();ctx.restore();
  for(let k=0;k<3;k++){const a=TIME*2.2+k*TAU/3,R=(h.r||16)+14;ctx.fillStyle='rgba(255,240,170,.9)';ctx.beginPath();ctx.arc(h.x+Math.cos(a)*R,h.y+Math.sin(a)*R,2.4,0,TAU);ctx.fill()}
  if(h===player)return;
  ctx.save();ctx.translate(h.x,h.y);if(CAMROT)ctx.rotate(-CAMROT);ctx.scale(sc,sc);const t='⭐ '+SL('LÉGENDAIRE','LEGENDARY','أسطوري');ctx.font='900 10px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText(t).width+12,y=-46;
  ctx.fillStyle='rgba(50,34,4,.88)';RR(ctx,-w/2,y-7,w,14,7);ctx.fill();ctx.strokeStyle='#ffd25e';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='#ffd25e';ctx.fillText(t,0,y+.5);ctx.restore()}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{tag()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){L.it=null;L.h=null;L.its=[];return _s.apply(this,arguments)}}
}
