/* ===== v3.02 — Hangars militaires, commissariat, centre commercial, scierie et mine de phosphate aménagés ===== */
{
const RR=(c,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const circ=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const shadow=(c,x,y,w,h,r)=>{c.save();c.fillStyle='rgba(20,14,8,.28)';RR(c,x+3,y+4,w,h,r||2);c.fill();c.restore()};
const box=(c,x,y,w,h,col,r,edge)=>{shadow(c,x,y,w,h,r);c.fillStyle=col;RR(c,x,y,w,h,r||2);c.fill();c.strokeStyle=edge||'rgba(0,0,0,.35)';c.lineWidth=1;c.stroke()};
const lightPool=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,250,225,'+a+')');g.addColorStop(1,'rgba(255,250,225,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
function env(b){const PX=self.sfPX||1.6,cv=document.createElement('canvas');cv.width=Math.ceil(b.w*PX);cv.height=Math.ceil(b.h*PX);const c=cv.getContext('2d');c.scale(PX,PX);
  let sd=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;const R=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296};
  const pad=T+4,ws=[];for(const w of walls){if(w.x<b.x+b.w&&w.x+w.w>b.x&&w.y<b.y+b.h&&w.y+w.h>b.y)ws.push({x:w.x-b.x-4,y:w.y-b.y-4,w:w.w+8,h:w.h+8})}
  const dr=b.doors.map(d=>({x:d.x-b.x,y:d.y-b.y})),placed=[];const hit=(a,q)=>a.x<q.x+q.w&&a.x+a.w>q.x&&a.y<q.y+q.h&&a.y+a.h>q.y;
  const free=(x,y,w,h,m,dm)=>{const r={x,y,w,h};m=m==null?4:m;dm=dm==null?32:dm;if(x<pad||y<pad||x+w>b.w-pad||y+h>b.h-pad)return false;for(const q of ws)if(hit(r,q))return false;for(const p of placed)if(hit(r,{x:p.x-m,y:p.y-m,w:p.w+2*m,h:p.h+2*m}))return false;for(const d of dr)if(d.x>x-dm&&d.x<x+w+dm&&d.y>y-dm&&d.y<y+h+dm)return false;return true};
  const take=(x,y,w,h)=>placed.push({x,y,w,h});
  /* pose un objet w×h : contre un mur (wall=true) ou libre ; f(x,y,w,h,rot) le dessine dans un repère tourné */
  const put=(W,H,f,wall,tries,m)=>{for(let k=0;k<(tries||40);k++){let x,y,w=W,h=H,rot=0;
      if(wall){const side=Math.floor(R()*4);if(side===0){x=pad+R()*(b.w-2*pad-W);y=pad}else if(side===2){x=pad+R()*(b.w-2*pad-W);y=b.h-pad-H;rot=Math.PI}else{w=H;h=W;y=pad+R()*(b.h-2*pad-W);x=side===1?b.w-pad-H:pad;rot=side===1?Math.PI/2:-Math.PI/2}}
      else{if(R()<.5){w=H;h=W;rot=Math.PI/2}x=pad+R()*(b.w-2*pad-w);y=pad+R()*(b.h-2*pad-h)}
      if(!free(x,y,w,h,m))continue;take(x,y,w,h);c.save();c.translate(x+w/2,y+h/2);c.rotate(rot);f(-W/2,-H/2,W,H);c.restore();return true}return false};
  return{cv,PX,c,R,pad,free,take,put,W:b.w,H:b.h,dr,x0:pad,y0:pad,w:b.w-2*pad,h:b.h-2*pad}}
const out=E=>({cv:E.cv,PX:E.PX});
/* sols */
function concrete(E,base,joint){const {c,R,x0,y0,w,h}=E;c.fillStyle=base;c.fillRect(x0,y0,w,h);
  for(let i=0;i<w*h/50;i++){c.fillStyle='rgba('+(R()<.5?'0,0,0':'255,255,255')+','+(R()*.05).toFixed(3)+')';c.fillRect(x0+R()*w,y0+R()*h,1+R()*2.5,1+R()*2.5)}
  if(joint){c.strokeStyle=joint;c.lineWidth=.8;c.beginPath();for(let x=x0+40;x<x0+w;x+=40){c.moveTo(x,y0);c.lineTo(x,y0+h)}for(let y=y0+40;y<y0+h;y+=40){c.moveTo(x0,y);c.lineTo(x0+w,y)}c.stroke()}}
function stains(E,n,col){const {c,R,x0,y0,w,h}=E;for(let i=0;i<n;i++){const x=x0+20+R()*(w-40),y=y0+20+R()*(h-40),r=6+R()*16;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,r,r*(.5+R()*.5),R()*3,0,TAU);c.fill()}}
/* ---------- HANGAR MILITAIRE ---------- */
function truck(c,x,y,W,H){if(self.sfVeh&&self.sfVeh(c,'jeep',x,y,W,H))return;/* vue de dessus, capot vers la droite */
  shadow(c,x,y,W,H,5);for(const [wx,wy] of [[.16,-.06],[.16,.94],[.42,-.06],[.42,.94],[.84,-.06],[.84,.94]]){c.fillStyle='#1b1b1b';RR(c,x+W*wx-6,y+H*wy-3,12,6,2);c.fill()}
  c.fillStyle='#4f5a33';RR(c,x,y+2,W*.66,H-4,4);c.fill();c.strokeStyle='rgba(0,0,0,.4)';c.stroke();
  c.strokeStyle='rgba(30,36,18,.7)';c.lineWidth=1.4;c.beginPath();for(let i=1;i<6;i++){const xx=x+W*.66*i/6;c.moveTo(xx,y+3);c.lineTo(xx,y+H-3)}c.stroke();
  c.fillStyle='rgba(255,255,255,.07)';c.fillRect(x+2,y+4,W*.62,H*.25);
  c.fillStyle='#5d6a3c';RR(c,x+W*.69,y+3,W*.3,H-6,5);c.fill();c.strokeStyle='rgba(0,0,0,.45)';c.stroke();
  c.fillStyle='#253038';RR(c,x+W*.82,y+6,W*.07,H-12,2);c.fill();c.fillStyle='rgba(180,210,230,.35)';c.fillRect(x+W*.83,y+7,W*.02,H-14);
  c.fillStyle='#e8e2c0';c.font='700 7px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.save();c.translate(x+W*.33,y+H/2);c.fillText('★',0,0);c.restore()}
function jeep(c,x,y,W,H){if(self.sfVeh&&self.sfVeh(c,'tout',x,y,W,H))return;shadow(c,x,y,W,H,5);for(const [wx,wy] of [[.2,-.05],[.2,.95],[.8,-.05],[.8,.95]]){c.fillStyle='#1b1b1b';RR(c,x+W*wx-5,y+H*wy-3,10,6,2);c.fill()}
  c.fillStyle='#6b6b3a';RR(c,x,y+2,W,H-4,5);c.fill();c.strokeStyle='rgba(0,0,0,.4)';c.stroke();c.fillStyle='#3e3e22';RR(c,x+W*.12,y+5,W*.5,H-10,3);c.fill();
  c.fillStyle='#2a2a1a';for(const s of [.22,.44])RR(c,x+W*s,y+H*.2,W*.14,H*.24,2),c.fill();c.fillStyle='#2b3640';c.fillRect(x+W*.64,y+5,3,H-10);c.fillStyle='#22261a';circ(c,x+W*.05,y+H/2,4,'#222')}
function hangar(b){const E=env(b),{c,R,x0,y0,w,h}=E;
  concrete(E,'#9a9c98','rgba(60,62,60,.35)');stains(E,9,'rgba(30,28,24,.45)');
  /* marquage au sol : allée jaune et zone hachurée près des portes */
  c.strokeStyle='rgba(235,190,40,.85)';c.lineWidth=3;c.strokeRect(x0+24,y0+h*.28,w-48,h*.44);
  c.save();c.beginPath();c.rect(x0+24,y0+h*.28,w-48,h*.44);c.clip();c.strokeStyle='rgba(235,190,40,.18)';c.lineWidth=1;for(let i=-h;i<w;i+=14){c.beginPath();c.moveTo(x0+i,y0+h*.28);c.lineTo(x0+i+h*.44,y0+h*.72);c.stroke()}c.restore();
  for(const d of E.dr){const horiz=d.y<E.pad+8||d.y>E.H-E.pad-8;c.save();c.translate(d.x,d.y);if(!horiz)c.rotate(Math.PI/2);c.beginPath();c.rect(-34,-9,68,18);c.clip();for(let i=-40;i<40;i+=8){c.fillStyle=(i/8&1)?'#1d1d1d':'#e8b923';c.beginPath();c.moveTo(i,-9);c.lineTo(i+8,-9);c.lineTo(i+20,9);c.lineTo(i+12,9);c.closePath();c.fill()}c.restore()}
  /* éclairage zénithal */
  for(let i=0;i<3;i++)lightPool(c,x0+w*(i+.5)/3,y0+h/2,Math.min(w,h)*.42,.16);
  /* véhicules garés */
  const tw=Math.min(132,w*.48),th=48;if(E.free(x0+w/2-tw/2-14,y0+h/2-th/2,tw,th,2,10)){E.take(x0+w/2-tw/2-14,y0+h/2-th/2,tw,th);truck(c,x0+w/2-tw/2-14,y0+h/2-th/2,tw,th)}
  E.put(64,32,(x,y,W,H)=>jeep(c,x,y,W,H),false,40,10);
  /* établi + panneau d'outils */
  E.put(84,20,(x,y,W,H)=>{box(c,x,y,W,H,'#7a5a3a',2);c.fillStyle='#5b4027';c.fillRect(x+2,y+2,W-4,4);c.fillStyle='#6d7378';RR(c,x+6,y+8,14,8,1);c.fill();c.fillStyle='#c0392b';RR(c,x+W-26,y+7,18,10,2);c.fill();c.fillStyle='#e8e8e8';c.fillRect(x+W-24,y+11,14,1.2);
    for(let i=0;i<5;i++){c.strokeStyle=['#c8ccd0','#e0b030','#b0b4b8','#d04030','#c8ccd0'][i];c.lineWidth=1.6;c.beginPath();c.moveTo(x+28+i*7,y+7);c.lineTo(x+28+i*7,y+15);c.stroke()}},true,50);
  /* fûts d'huile, jerricans, pneus, moteur sur support */
  for(let k=0;k<3;k++)E.put(26,26,(x,y)=>{for(const [dx,dy,col] of [[7,7,'#2e5aa8'],[19,7,'#b03a2e'],[13,19,'#2e5aa8']]){circ(c,x+dx+2,y+dy+3,6.5,'rgba(0,0,0,.25)');circ(c,x+dx,y+dy,6.5,col);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;c.beginPath();c.arc(x+dx,y+dy,4.2,0,TAU);c.stroke();circ(c,x+dx+2,y+dy-2,1.2,'#ddd')}},true,40);
  E.put(22,14,(x,y,W,H)=>{for(let i=0;i<3;i++){box(c,x+i*7.5,y,6.5,H,'#5b6b2e',1)}},true,40);
  E.put(24,24,(x,y)=>{for(let i=0;i<3;i++){circ(c,x+12+i*1.5,y+12-i*1.5,11,'#1c1c1c');circ(c,x+12+i*1.5,y+12-i*1.5,6,'#3a3a3a')}circ(c,x+15,y+9,4,'#666')},false,40,8);
  E.put(28,20,(x,y,W,H)=>{c.strokeStyle='#c0392b';c.lineWidth=2;c.strokeRect(x+1,y+1,W-2,H-2);box(c,x+4,y+3,W-8,H-6,'#6d7378',2);for(let i=0;i<4;i++){c.fillStyle='#4a4f53';c.fillRect(x+7+i*4.5,y+5,2.5,H-10)}},false,40,8);
  /* caisses de munitions empilées */
  for(let k=0;k<2;k++)E.put(30,18,(x,y,W,H)=>{if(self.sf4&&self.sf4(c,'mu',x,y,W,H,0,15))return;box(c,x,y,W,H,'#55602f',1);c.fillStyle='#3f4723';c.fillRect(x+2,y+H/2-1,W-4,2);c.fillStyle='#e8e2c0';c.font='700 5px system-ui';c.textAlign='center';c.fillText('7.62',x+W/2,y+H/2-3)},true,40);
  return out(E)}
/* ---------- COMMISSARIAT ---------- */
function police(b){const E=env(b),{c,R,x0,y0,w,h}=E;
  c.fillStyle='#c9c6be';c.fillRect(x0,y0,w,h);for(let i=0;i<w*h/14;i++){c.fillStyle=['rgba(80,80,80,.18)','rgba(255,255,255,.35)','rgba(140,90,60,.15)'][i%3];c.fillRect(x0+R()*w,y0+R()*h,1.2,1.2)}
  c.strokeStyle='rgba(120,116,108,.35)';c.lineWidth=.7;c.beginPath();for(let x=x0+30;x<x0+w;x+=30){c.moveTo(x,y0);c.lineTo(x,y0+h)}for(let y=y0+30;y<y0+h;y+=30){c.moveTo(x0,y);c.lineTo(x0+w,y)}c.stroke();
  for(let i=0;i<3;i++)lightPool(c,x0+w*(i+.5)/3,y0+h*.45,60,.18);
  /* cellules de garde à vue alignées le long d'un mur */
  const cw=48,ch=52;let nc=Math.max(1,Math.min(4,Math.floor((w*.55)/cw))),cx=0,cy=0,okc=false;
  for(;nc>=2&&!okc;nc--)for(const [px,py] of [[x0+w-nc*cw-2,y0+2],[x0+2,y0+2],[x0+w-nc*cw-2,y0+h-ch-2],[x0+2,y0+h-ch-2],[x0+w/2-nc*cw/2,y0+2],[x0+w/2-nc*cw/2,y0+h-ch-2]]){if(E.free(px,py,nc*cw,ch,0,26)){cx=px;cy=py;okc=true;break}}if(okc)nc++;
  if(okc){const bot=cy>y0+h/2;E.take(cx,cy,nc*cw,ch);for(let i=0;i<nc;i++){const x=cx+i*cw;c.fillStyle='#9e9a92';c.fillRect(x,cy,cw,ch);c.strokeStyle='#5a5a5a';c.lineWidth=2;c.strokeRect(x+1,cy+1,cw-2,ch-2);
      const iy=bot?cy+ch-14:cy+5;c.fillStyle='#7a5a3a';c.fillRect(x+4,iy,cw-18,9);circ(c,x+cw-9,iy+5,4.5,'#e8e8e8');circ(c,x+cw-9,iy+5,2.5,'#b8c4cc');
      const by=bot?cy+1:cy+ch-6;c.strokeStyle='#2c2c2c';c.lineWidth=1.4;c.beginPath();for(let k=3;k<cw;k+=5){c.moveTo(x+k,by);c.lineTo(x+k,by+5)}c.stroke();c.fillStyle='#2c2c2c';c.fillRect(x,bot?cy:cy+ch-7,cw,2)}}
  /* comptoir d'accueil près d'une porte */
  E.put(90,22,(x,y,W,H)=>{if(self.sf4&&self.sf4(c,'ca',x,y,W,20,0,45))return;box(c,x,y,W,H,'#3d4a5c',3);c.fillStyle='#e8e4da';c.fillRect(x+3,y+3,W-6,7);c.fillStyle='#1a1a1a';RR(c,x+12,y+12,14,8,1);c.fill();RR(c,x+W-30,y+12,14,8,1);c.fill();c.fillStyle='#5a8fd0';c.fillRect(x+14,y+13,10,5);c.fillRect(x+W-28,y+13,10,5);circ(c,x+W/2,y+16,3,'#c0392b')},true,60);
  /* bureaux des agents */
  const desk=(x,y,W,H)=>{if(self.sf4&&self.sf4(c,'bu1',x,y-1,W,41))return;box(c,x,y,W,H,'#8a6a48',2);c.fillStyle='#1a1a1a';RR(c,x+W/2-8,y+3,16,6,1);c.fill();c.fillStyle='#4a90d9';c.fillRect(x+W/2-6,y+4,12,4);c.fillStyle='#f4f1ea';c.fillRect(x+6,y+H-10,10,7);c.fillRect(x+W-18,y+H-11,8,9);circ(c,x+W-6,y+5,2.2,'#222');
    c.fillStyle='#24314a';RR(c,x+W/2-7,y+H+3,14,10,3);c.fill()};
  for(let k=0;k<6;k++)E.put(44,22,desk,false,50,16);
  /* armurerie, étagères de scellés, drapeau, fontaine */
  E.put(40,14,(x,y,W,H)=>{box(c,x,y,W,H,'#5f666b',1);for(let i=0;i<5;i++){c.strokeStyle='#22262a';c.lineWidth=1.6;c.beginPath();c.moveTo(x+5+i*7.5,y+2);c.lineTo(x+5+i*7.5,y+H-2);c.stroke()}c.fillStyle='#c9a227';c.fillRect(x+W-4,y+5,2,4)},true,50);
  E.put(46,12,(x,y,W,H)=>{box(c,x,y,W,H,'#7d7d78',1);for(let i=0;i<6;i++){c.fillStyle=['#c8a878','#b89a68','#d2b48c'][i%3];c.fillRect(x+2+i*7.3,y+2,6.3,H-4)}},true,50);
  E.put(16,16,(x,y)=>{circ(c,x+8,y+8,7,'#d8e8f0');circ(c,x+8,y+8,4.5,'#4aa3df');circ(c,x+6.5,y+6.5,1.6,'#fff')},true,40);
  E.put(14,14,(x,y)=>{if(self.sf4&&self.sf4(c,'pl0',x-5,y-5,24,24))return;circ(c,x+7,y+7,6.5,'#6b4a2e');for(let k=0;k<6;k++){const a=k*TAU/6;c.fillStyle=k%2?'#3f8a3a':'#2f6e2c';c.beginPath();c.ellipse(x+7+Math.cos(a)*4.5,y+7+Math.sin(a)*4.5,5,2.5,a,0,TAU);c.fill()}},true,40);
  E.put(22,8,(x,y,W,H)=>{c.fillStyle='#e70013';c.fillRect(x,y,W,H);circ(c,x+W/2,y+H/2,3,'#fff');circ(c,x+W/2+.6,y+H/2,2.2,'#e70013');circ(c,x+W/2+1.4,y+H/2,1.7,'#fff')},true,40);
  return out(E)}
/* ---------- CENTRE COMMERCIAL ---------- */
function mall(b){const E=env(b),{c,R,x0,y0,w,h}=E;
  c.fillStyle='#ece5d6';c.fillRect(x0,y0,w,h);c.strokeStyle='rgba(190,178,156,.45)';c.lineWidth=.8;c.beginPath();for(let x=x0+24;x<x0+w;x+=24){c.moveTo(x,y0);c.lineTo(x,y0+h)}for(let y=y0+24;y<y0+h;y+=24){c.moveTo(x0,y);c.lineTo(x0+w,y)}c.stroke();
  const g=c.createLinearGradient(x0,y0,x0+w,y0+h);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.45,'rgba(255,255,255,.28)');g.addColorStop(.55,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(x0,y0,w,h);
  /* allée centrale en marbre */
  const ay=y0+h*.38,ah=h*.24;c.fillStyle='#d9cdb4';c.fillRect(x0,ay,w,ah);c.strokeStyle='#b8a47c';c.lineWidth=1.5;c.beginPath();c.moveTo(x0,ay);c.lineTo(x0+w,ay);c.moveTo(x0,ay+ah);c.lineTo(x0+w,ay+ah);c.stroke();
  for(let x=x0+30;x<x0+w-20;x+=60){c.fillStyle='rgba(150,120,80,.25)';c.beginPath();c.moveTo(x,ay+ah/2-6);c.lineTo(x+6,ay+ah/2);c.lineTo(x,ay+ah/2+6);c.lineTo(x-6,ay+ah/2);c.closePath();c.fill()}
  /* boutiques en rangée, au nord et au sud de l'allée */
  const COL=[['#c0392b','clothes'],['#2e86c1','phone'],['#27ae60','food'],['#8e44ad','shoes'],['#d35400','cafe'],['#16a085','pharm']];let si=Math.floor(R()*COL.length);
  const unit=(x,y,W,H,top)=>{const [col,kind]=COL[si++%COL.length];c.fillStyle='rgba(255,255,255,.55)';c.fillRect(x,y,W,H);c.fillStyle=col;const fy=top?y+H-5:y;c.fillRect(x,fy,W,5);c.fillStyle='rgba(180,220,240,.6)';c.fillRect(x+2,top?y+H-7:y+5,W-4,2);
    c.strokeStyle='rgba(120,110,95,.6)';c.lineWidth=1;c.strokeRect(x+.5,y+.5,W-1,H-1);const iy=top?y+4:y+10,ih=H-16;
    if(self.sfMall&&self.sfMall(c,kind,x,iy,W,ih)){}else if(kind==='clothes'){for(let r=0;r<2;r++){c.strokeStyle='#555';c.beginPath();c.moveTo(x+6,iy+6+r*14);c.lineTo(x+W-6,iy+6+r*14);c.stroke();for(let k=x+8;k<x+W-8;k+=4)circ(c,k,iy+6+r*14,1.8,['#e74c3c','#f1c40f','#3498db','#ecf0f1','#2c3e50'][(k|0)%5])}}
    else if(kind==='phone'){box(c,x+6,iy+ih/2-5,W-12,10,'#f4f4f4',2);for(let k=x+10;k<x+W-10;k+=7){c.fillStyle='#111';RR(c,k,iy+ih/2-3,4,6,1);c.fill()}}
    else if(kind==='food'||kind==='cafe'){for(let k=0;k<3;k++){const tx=x+10+k*(W-20)/2.2,ty=iy+ih/2;circ(c,tx,ty,4.5,'#fff');circ(c,tx-5,ty,1.8,'#7a5a3a');circ(c,tx+5,ty,1.8,'#7a5a3a')}c.fillStyle=kind==='cafe'?'#5a3a22':'#e67e22';c.fillRect(x+4,iy,W-8,4)}
    else if(kind==='shoes'){for(let r=0;r<3;r++)for(let k=x+6;k<x+W-6;k+=6){c.fillStyle=['#2c3e50','#ecf0f1','#a0522d'][r];c.beginPath();c.ellipse(k+2,iy+4+r*7,2.3,1.2,0,0,TAU);c.fill()}}
    else{for(let r=0;r<2;r++){c.fillStyle='#fff';c.fillRect(x+5,iy+3+r*12,W-10,7);for(let k=x+7;k<x+W-7;k+=4){c.fillStyle=['#27ae60','#e74c3c','#3498db'][(k|0)%3];c.fillRect(k,iy+4+r*12,2.5,5)}}c.fillStyle='#16a085';c.fillRect(x+W/2-1.5,iy+ih-2,3,7);c.fillRect(x+W/2-3.5,iy+ih+.5,7,2)}};
  const uw=62;for(const top of [true,false]){const y=top?y0:ay+ah,H=top?ay-y0:y0+h-(ay+ah);if(H<36)continue;for(let x=x0;x+uw<=x0+w;x+=uw+2){if(!E.free(x,y,uw,H,0,22))continue;E.take(x,y,uw,H);unit(x,y,uw,H,top)}}
  /* fontaine, escalator, bancs, plantes dans l'allée */
  const fx=x0+w/2,fy=ay+ah/2,fr=Math.min(ah*.42,22);if(E.free(fx-fr,fy-fr,2*fr,2*fr,0,20)){E.take(fx-fr,fy-fr,2*fr,2*fr);if(!(self.sf4&&self.sf4(c,'fo',fx-fr,fy-fr,2*fr,2*fr))){circ(c,fx+2,fy+3,fr,'rgba(0,0,0,.2)');circ(c,fx,fy,fr,'#cfc6b4');circ(c,fx,fy,fr-3,'#3a9ad9');for(let k=1;k<4;k++){c.strokeStyle='rgba(255,255,255,'+(.5-k*.12)+')';c.lineWidth=1;c.beginPath();c.arc(fx,fy,k*fr/4.5,0,TAU);c.stroke()}circ(c,fx,fy,3,'#e8e2d0')}}
  const ex=x0+w*.18,ew=44,eh=Math.min(ah-6,22);if(E.free(ex,ay+3,ew,eh,0,20)){E.take(ex,ay+3,ew,eh);box(c,ex,ay+3,ew,eh,'#9aa1a6',2);c.fillStyle='#2b2f33';c.fillRect(ex+3,ay+6,ew-6,eh-6);c.strokeStyle='#7f868b';c.lineWidth=.8;c.beginPath();for(let k=ex+5;k<ex+ew-3;k+=3){c.moveTo(k,ay+6);c.lineTo(k,ay+eh)}c.stroke();c.fillStyle='#1a1a1a';c.fillRect(ex,ay+3,ew,2);c.fillRect(ex,ay+eh+1,ew,2)}
  for(let k=0;k<4;k++){const bx=x0+w*(.35+k*.16),by=ay+ah/2-4;if(E.free(bx-12,by-2,24,10,2,20)){E.take(bx-12,by-2,24,10);box(c,bx-12,by-1,24,7,'#7a5a3a',2);c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(bx-10,by+2.5);c.lineTo(bx+10,by+2.5);c.stroke()}}
  for(let k=0;k<3;k++){const px=x0+w*(.1+k*.4),py=ay+ah/2;if(!E.free(px-8,py-8,16,16,2,20))continue;E.take(px-8,py-8,16,16);if(self.sf4&&self.sf4(c,'pl'+(k%3),px-14,py-14,28,28))continue;box(c,px-8,py-8,16,16,'#a08a68',3);for(let q=0;q<7;q++){const a=q*TAU/7;c.fillStyle=q%2?'#3f8a3a':'#2f6e2c';c.beginPath();c.ellipse(px+Math.cos(a)*5,py+Math.sin(a)*5,6,3,a,0,TAU);c.fill()}}
  for(let i=0;i<4;i++)lightPool(c,x0+w*(i+.5)/4,ay+ah/2,46,.2);
  return out(E)}
/* ---------- SCIERIE ---------- */
function sawmill(b){const E=env(b),{c,R,x0,y0,w,h}=E;
  for(let y=y0;y<y0+h;y+=9){c.fillStyle=((y-y0)/9&1)?'#8a6740':'#94704a';c.fillRect(x0,y,w,9);c.strokeStyle='rgba(50,32,16,.35)';c.lineWidth=.6;c.beginPath();c.moveTo(x0,y);c.lineTo(x0+w,y);c.stroke();for(let x=x0+(R()*60|0);x<x0+w;x+=50+R()*40){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+9);c.stroke()}}
  for(let i=0;i<14;i++){const x=x0+R()*w,y=y0+R()*h,r=8+R()*22;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(236,206,140,.7)');g.addColorStop(1,'rgba(236,206,140,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
  /* grande scie à ruban avec sa grume sur le chariot */
  const tw=Math.min(150,w*.55),th=30,tx=x0+w/2-tw/2,ty=y0+h/2-th/2;if(E.free(tx,ty,tw,th,0,20)){E.take(tx,ty,tw,th);box(c,tx,ty,tw,th,'#6d7378',2);c.strokeStyle='#4a4f53';c.lineWidth=1;c.beginPath();c.moveTo(tx+4,ty+8);c.lineTo(tx+tw-4,ty+8);c.moveTo(tx+4,ty+th-8);c.lineTo(tx+tw-4,ty+th-8);c.stroke();
    c.fillStyle='#7b4f2a';RR(c,tx+10,ty+6,tw*.55,th-12,8);c.fill();c.strokeStyle='rgba(40,24,10,.5)';c.beginPath();for(let k=0;k<5;k++){c.moveTo(tx+14,ty+9+k*2.6);c.lineTo(tx+8+tw*.55,ty+9+k*2.6)}c.stroke();
    const ex=tx+10;circ(c,ex,ty+th/2,(th-12)/2,'#d9a86a');c.strokeStyle='rgba(120,70,30,.6)';for(let k=1;k<4;k++){c.beginPath();c.arc(ex,ty+th/2,k*2.2,0,TAU);c.stroke()}
    const sx=tx+tw*.75,sy=ty+th/2;circ(c,sx,sy,12,'#b8bec4');c.fillStyle='#8a9096';for(let k=0;k<20;k++){const a=k*TAU/20;c.beginPath();c.moveTo(sx+Math.cos(a)*12,sy+Math.sin(a)*12);c.lineTo(sx+Math.cos(a+.12)*14,sy+Math.sin(a+.12)*14);c.lineTo(sx+Math.cos(a+.3)*12,sy+Math.sin(a+.3)*12);c.fill()}circ(c,sx,sy,3,'#555');
    c.fillStyle='#e8b923';c.fillRect(tx+tw-12,ty+3,8,th-6)}
  /* tas de grumes : bouts avec cernes */
  const logs=(x,y)=>{for(let r=0;r<3;r++)for(let k=0;k<4-r;k++){const lx=x+10+k*13+r*6.5,ly=y+30-r*11;circ(c,lx+1.5,ly+2,6.5,'rgba(0,0,0,.25)');circ(c,lx,ly,6.5,'#6b4423');circ(c,lx,ly,5,'#d9a86a');c.strokeStyle='rgba(120,70,30,.55)';c.lineWidth=.6;for(let q=1;q<4;q++){c.beginPath();c.arc(lx,ly,q*1.4,0,TAU);c.stroke()}}};
  for(let k=0;k<2;k++)E.put(60,40,(x,y)=>logs(x,y),true,50);
  /* piles de planches */
  for(let k=0;k<3;k++)E.put(56,20,(x,y,W,H)=>{for(let i=0;i<4;i++){box(c,x+i*.8,y+i*4.2,W-3,4.5,i%2?'#d8b483':'#e2c193',1)}c.strokeStyle='rgba(120,80,40,.4)';c.beginPath();c.moveTo(x+W*.3,y);c.lineTo(x+W*.3,y+H);c.moveTo(x+W*.7,y);c.lineTo(x+W*.7,y+H);c.stroke()},false,50,8);
  /* établi avec tronçonneuse, hache et lanterne */
  E.put(64,18,(x,y,W,H)=>{box(c,x,y,W,H,'#6b4a2e',2);c.fillStyle='#e67e22';RR(c,x+6,y+5,16,8,2);c.fill();c.fillStyle='#9aa0a6';c.fillRect(x+21,y+7,16,4);c.strokeStyle='#8b5a2b';c.lineWidth=2;c.beginPath();c.moveTo(x+42,y+4);c.lineTo(x+56,y+14);c.stroke();c.fillStyle='#b8bec4';c.beginPath();c.moveTo(x+40,y+2);c.lineTo(x+46,y+2);c.lineTo(x+44,y+8);c.closePath();c.fill();circ(c,x+W-6,y+H/2,3.5,'#f5c542')},true,50);
  /* tas de sciure */
  E.put(34,26,(x,y,W,H)=>{const g=c.createRadialGradient(x+W/2,y+H/2,2,x+W/2,y+H/2,W/2);g.addColorStop(0,'#f2d9a0');g.addColorStop(1,'rgba(220,180,110,.4)');c.fillStyle=g;c.beginPath();c.ellipse(x+W/2,y+H/2,W/2,H/2,0,0,TAU);c.fill()},false,40,6);
  return out(E)}
/* ---------- MINE DE PHOSPHATE (CPG) ---------- */
function mine(b){const E=env(b),{c,R,x0,y0,w,h}=E;
  concrete(E,'#b9b4a8',null);stains(E,12,'rgba(235,232,220,.55)');
  /* rails de wagonnets avec traverses */
  const ry=y0+h*.72;c.fillStyle='#6b4a2e';for(let x=x0+6;x<x0+w-6;x+=9)c.fillRect(x,ry-7,4,14);c.strokeStyle='#5d6266';c.lineWidth=1.8;c.beginPath();c.moveTo(x0+4,ry-4);c.lineTo(x0+w-4,ry-4);c.moveTo(x0+4,ry+4);c.lineTo(x0+w-4,ry+4);c.stroke();
  const cw=30;const cx=x0+w*.6;box(c,cx,ry-9,cw,18,'#7a5230',2);const g0=c.createRadialGradient(cx+cw/2,ry,1,cx+cw/2,ry,12);g0.addColorStop(0,'#f1ede1');g0.addColorStop(1,'#c9c3b2');c.fillStyle=g0;RR(c,cx+3,ry-6,cw-6,12,4);c.fill();E.take(cx-4,ry-12,cw+8,24);
  /* tas de phosphate */
  const heap=(x,y,r)=>{const g=c.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#f6f3ea');g.addColorStop(.6,'#ddd7c6');g.addColorStop(.92,'#bdb5a0');g.addColorStop(1,'rgba(150,140,118,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle='rgba(150,140,118,.35)';c.lineWidth=.7;for(let k=1;k<4;k++){c.beginPath();c.arc(x+k*1.5,y+k*1.5,r*k/4.5,0,TAU);c.stroke()}};
  for(let k=0;k<3;k++)E.put(54,54,(x,y)=>heap(x+27,y+27,27),false,40,2);
  /* tapis roulant avec rouleaux et trémie */
  const bl=Math.min(w*.5,120);E.put(bl,16,(x,y,W,H)=>{box(c,x,y,W,H,'#5c6166',2);c.fillStyle='#2a2c2e';c.fillRect(x+2,y+3,W-4,H-6);for(let k=x+6;k<x+W-4;k+=10){c.fillStyle='#8a9096';c.fillRect(k,y+1,2,H-2)}for(let k=0;k<6;k++)circ(c,x+12+R()*(W-24),y+H/2,2+R()*1.5,'#e8e3d4');
    box(c,x+W-20,y-6,20,H+12,'#7a7f84',2);c.fillStyle='#3a3d40';c.beginPath();c.moveTo(x+W-17,y-3);c.lineTo(x+W-3,y-3);c.lineTo(x+W-8,y+H+3);c.lineTo(x+W-12,y+H+3);c.closePath();c.fill()},false,50,8);
  /* casques de chantier, fûts, panneau de sécurité */
  E.put(30,12,(x,y,W,H)=>{box(c,x,y,W,H,'#6d7378',1);for(let k=0;k<4;k++){circ(c,x+5+k*7,y+H/2,3.2,'#f1c40f');circ(c,x+4+k*7,y+H/2-1,1,'#fff6c0')}},true,40);
  E.put(26,26,(x,y)=>{for(const [dx,dy] of [[7,7],[19,7],[13,19]]){circ(c,x+dx+2,y+dy+3,6.5,'rgba(0,0,0,.25)');circ(c,x+dx,y+dy,6.5,'#27ae60');c.strokeStyle='rgba(0,0,0,.35)';c.beginPath();c.arc(x+dx,y+dy,4.2,0,TAU);c.stroke()}},true,40);
  E.put(16,12,(x,y,W,H)=>{c.fillStyle='#f1c40f';c.beginPath();c.moveTo(x+W/2,y);c.lineTo(x+W,y+H);c.lineTo(x,y+H);c.closePath();c.fill();c.strokeStyle='#222';c.lineWidth=1;c.stroke();c.fillStyle='#222';c.fillRect(x+W/2-.8,y+4,1.6,4);c.fillRect(x+W/2-.8,y+9,1.6,1.4)},true,40);
  return out(E)}
const BY={'H-1':hangar,'H-2':hangar,'POLICE':police,'MALL':mall,'SCIERIE':sawmill,'PHOSPHATE':mine,'CPG':mine};
{const _f=furnBuild;furnBuild=function(b){try{const fn=b.label&&BY[b.label];if(fn&&b.w>=100&&b.h>=90)return fn(b)}catch(e){}return _f.apply(this,arguments)}}
}
