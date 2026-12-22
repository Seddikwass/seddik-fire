/* ===== v2.94 — Intérieurs réalistes : magasins, cafés tunisiens, casernes et bureaux aménagés ===== */
{
const RR=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const OL='rgba(30,20,12,.7)';
const sh=(c,x,y,w,h)=>{c.fillStyle='rgba(15,10,5,.25)';RR(c,x+2.5,y+3,w,h,3);c.fill()};
const bx=(c,x,y,w,h,col,r)=>{c.fillStyle=col;RR(c,x,y,w,h,r==null?2:r);c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke()};
const circ=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
function grid(c,x,y,w,h,s,base,line,R,vary){c.fillStyle=base;c.fillRect(x,y,w,h);if(vary)for(let yy=y;yy<y+h;yy+=s)for(let xx=x;xx<x+w;xx+=s){c.fillStyle='rgba(0,0,0,'+(R()*.06)+')';c.fillRect(xx,yy,s,s)}c.strokeStyle=line;c.lineWidth=.7;c.beginPath();for(let yy=y;yy<=y+h;yy+=s){c.moveTo(x,yy);c.lineTo(x+w,yy)}for(let xx=x;xx<=x+w;xx+=s){c.moveTo(xx,y);c.lineTo(xx,y+h)}c.stroke()}
function checker(c,x,y,w,h,s,a,b2){for(let yy=y,i=0;yy<y+h;yy+=s,i++)for(let xx=x,j=0;xx<x+w;xx+=s,j++){c.fillStyle=(i+j)%2?a:b2;c.fillRect(xx,yy,s,s)}}
function chair(c,x,y,a,col){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(-4,-3,10,10);bx(c,-5,-5,10,10,col,2);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-5,-5,10,2.5);c.restore()}
/* --- MAGASIN --- */
function shelfRow(c,x,y,L,R){if(self.sf4&&self.sf4(c,['ry0','ry1','ry2'],x,y,L,14,0,40))return;sh(c,x,y,L,14);bx(c,x,y,L,14,'#cfd3d6',2);c.fillStyle='#9aa2a8';c.fillRect(x+1,y+6.5,L-2,1);const P=['#d9483a','#f0c24a','#3f7bd9','#46a35a','#f08a3a','#ffffff','#8e44ad'];for(let i=x+3;i<x+L-4;i+=5){c.fillStyle=P[Math.floor(R()*P.length)];c.fillRect(i,y+2,4,4);c.fillStyle=P[Math.floor(R()*P.length)];c.fillRect(i,y+8,4,4)}}
function fridgeWall(c,x,y,L,horiz){if(self.sf4&&self.sf4(c,'vf',x,y,horiz?L:16,horiz?16:L,horiz?0:3,40))return;const w=horiz?L:16,h=horiz?16:L;sh(c,x,y,w,h);bx(c,x,y,w,h,'#e8eef2',2);c.fillStyle='rgba(140,200,240,.45)';c.fillRect(x+2,y+2,w-4,h-4);const P=['#d9483a','#2a7fd4','#f0c24a','#46a35a','#ffffff'];let k=0;if(horiz){for(let i=x+4;i<x+L-3;i+=4)circ(c,i,y+8,1.5,P[(k++)%5])}else{for(let i=y+4;i<y+L-3;i+=4)circ(c,x+8,i,1.5,P[(k++)%5])}c.strokeStyle='rgba(60,90,110,.5)';c.beginPath();for(let i=1;i<4;i++){if(horiz){c.moveTo(x+L*i/4,y+1);c.lineTo(x+L*i/4,y+15)}else{c.moveTo(x+1,y+L*i/4);c.lineTo(x+15,y+L*i/4)}}c.stroke()}
function till(c,x,y){if(self.sf4&&self.sf4(c,'ca',x,y,44,18.6))return;sh(c,x,y,44,18);bx(c,x,y,44,18,'#8a5a34',2);c.fillStyle='#e2d6c0';c.fillRect(x+2,y+2,40,14);bx(c,x+6,y+4,12,9,'#2b2d30',1);c.fillStyle='#7fe0a0';c.fillRect(x+8,y+5,8,3);circ(c,x+30,y+9,3.5,'#c9a24a');c.fillStyle='#ffffff';c.fillRect(x+35,y+5,5,7)}
function shop(c,b,z,R,door){grid(c,z.x,z.y,z.w,z.h,12,'#dcdcd6','rgba(110,110,105,.35)',R,true);
  const vert=z.w<z.h,n=Math.max(1,Math.floor(((vert?z.w:z.h)-44)/30));
  if(!vert){for(let i=0;i<n;i++){const y=z.y+26+i*30;let L=z.w-70,x=z.x+35;if(door(x,y,L,14)){L=L*.55;x=z.x+z.w-35-L}if(!door(x,y,L,14))shelfRow(c,x,y,L,R)}if(!door(z.x+4,z.y+4,z.w-8,16))fridgeWall(c,z.x+20,z.y+4,z.w-40,true)}
  else{for(let i=0;i<n;i++){const x=z.x+26+i*30;let L=z.h-70,y=z.y+35;if(door(x,y,14,L)){L=L*.55;y=z.y+z.h-35-L}if(!door(x,y,14,L)){c.save();c.translate(x+14,y);c.rotate(Math.PI/2);shelfRow(c,0,0,L,R);c.restore()}}if(!door(z.x+4,z.y+4,16,z.h-8))fridgeWall(c,z.x+4,z.y+20,z.h-40,false)}
  const tx=z.x+z.w-52,ty=z.y+z.h-24;if(!door(tx,ty,44,18))till(c,tx,ty);else if(!door(z.x+8,ty,44,18))till(c,z.x+8,ty);
  for(let i=0;i<2;i++){const x=z.x+12+i*14,y=z.y+z.h-18;if(!door(x,y,10,10)){bx(c,x,y,11,9,'#d9483a',2);c.strokeStyle='rgba(255,255,255,.6)';c.strokeRect(x+2,y+2,7,5)}}}
/* --- CAFÉ TUNISIEN --- */
function cafeTable(c,x,y,R){if(self.sf4&&self.sf4(c,'cf'+self.sf4i('r',x*3+y,2),x-22,y-22,44,44))return;circ(c,x+2.5,y+3,9.5,'rgba(0,0,0,.22)');const n=2+Math.floor(R()*2);for(let i=0;i<n;i++){const a=i*TAU/n+R();chair(c,x+Math.cos(a)*15,y+Math.sin(a)*15,a+Math.PI/2,'#2f5d7c')}
  circ(c,x,y,9,'#e9e4d8');c.strokeStyle='#8a8070';c.lineWidth=1;c.beginPath();c.arc(x,y,9,0,TAU);c.stroke();for(let i=0;i<n;i++){const a=i*TAU/n+.4;circ(c,x+Math.cos(a)*4.5,y+Math.sin(a)*4.5,1.9,'rgba(200,120,40,.9)');c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=.6;c.beginPath();c.arc(x+Math.cos(a)*4.5,y+Math.sin(a)*4.5,1.9,0,TAU);c.stroke()}}
function chicha(c,x,y){if(self.sf4&&self.sf4(c,'ch',x-7,y-7,18,22))return;circ(c,x+2,y+2,5,'rgba(0,0,0,.25)');circ(c,x,y,5,'#2a6f6a');circ(c,x,y,3,'#c9a24a');circ(c,x,y,1.4,'#e85d2a');c.strokeStyle='#4a3020';c.lineWidth=1.2;c.beginPath();c.moveTo(x+4,y);c.quadraticCurveTo(x+14,y+4,x+10,y+12);c.stroke()}
function bar(c,x,y,L,horiz){if(self.sf4&&self.sf4(c,'bc',x,y,horiz?L:21,horiz?21:L,horiz?0:3))return;const w=horiz?L:20,h=horiz?20:L;sh(c,x,y,w,h);bx(c,x,y,w,h,'#5a3620',2);c.fillStyle='#b98a52';RR(c,x+2,y+2,w-4,h-4,2);c.fill();
  /* machine à café, verres, sucrier */const mx=horiz?x+L*.2:x+4,my=horiz?y+4:y+L*.2;bx(c,mx,my,14,11,'#b9c0c6',2);circ(c,mx+4,my+6,1.6,'#2b2d30');circ(c,mx+10,my+6,1.6,'#2b2d30');
  for(let i=0;i<5;i++){const px=horiz?x+L*.45+i*7:x+10,py=horiz?y+10:y+L*.45+i*7;circ(c,px,py,2,'rgba(210,240,230,.9)')}
  for(let i=0;i<Math.floor(L/22);i++){const px=horiz?x+10+i*22:x+28,py=horiz?y+28:y+10+i*22;circ(c,px+2,py+2,5,'rgba(0,0,0,.2)');circ(c,px,py,5,'#3b3b3e');circ(c,px,py,3.4,'#8a2b25')}}
function cafe(c,b,z,R,door){checker(c,z.x,z.y,z.w,z.h,12,'#e8e2d4','#3a3a3c');c.fillStyle='rgba(255,240,210,.08)';c.fillRect(z.x,z.y,z.w,z.h);
  const horiz=z.w>=z.h;if(horiz){if(!door(z.x+20,z.y+4,z.w-40,20))bar(c,z.x+20,z.y+4,z.w-40,true);else if(!door(z.x+20,z.y+z.h-24,z.w-40,20))bar(c,z.x+20,z.y+z.h-24,z.w-40,true)}else{if(!door(z.x+4,z.y+20,20,z.h-40))bar(c,z.x+4,z.y+20,z.h-40,false)}
  const x0=z.x+(horiz?30:60),y0=z.y+(horiz?62:30),x1=z.x+z.w-30,y1=z.y+z.h-28;for(let y=y0;y<=y1;y+=46)for(let x=x0;x<=x1;x+=50){if(door(x-18,y-18,36,36))continue;cafeTable(c,x,y,R);if(R()<.35)chicha(c,x+16,y-14)}
  /* télé pour les matchs */const tx=z.x+z.w-8,ty=z.y+z.h/2-22;if(!door(tx-6,ty,10,44)){bx(c,tx-4,ty,6,44,'#1b1b1d',1);c.fillStyle='rgba(90,200,120,.6)';c.fillRect(tx-3,ty+3,2,38)}}
/* --- CASERNE --- */
function bunk(c,x,y,vert){if(self.sf4&&self.sf4(c,'co',x,y,vert?24:52,vert?52:24,vert?0:3))return;const w=vert?24:52,h=vert?52:24;sh(c,x,y,w,h);bx(c,x,y,w,h,'#4d5a3a',2);c.fillStyle='#7c8a5c';RR(c,x+2,y+2,w-4,h-4,2);c.fill();c.fillStyle='#e7e3d4';if(vert)RR(c,x+4,y+3,w-8,9,2);else RR(c,x+3,y+4,9,h-8,2);c.fill();c.strokeStyle='rgba(30,35,20,.6)';c.lineWidth=1;c.beginPath();if(vert){c.moveTo(x+2,y+h*.55);c.lineTo(x+w-2,y+h*.55)}else{c.moveTo(x+w*.55,y+2);c.lineTo(x+w*.55,y+h-2)}c.stroke()}
function locker(c,x,y,w,h){if(self.sf4&&self.sf4(c,'cs',x,y,w,h,w>h?0:3))return;sh(c,x,y,w,h);bx(c,x,y,w,h,'#5f6b70',1);c.strokeStyle='rgba(20,25,28,.6)';c.beginPath();const n=Math.max(2,Math.round(Math.max(w,h)/14));for(let i=1;i<n;i++){if(w>h){c.moveTo(x+w*i/n,y+1);c.lineTo(x+w*i/n,y+h-1)}else{c.moveTo(x+1,y+h*i/n);c.lineTo(x+w-1,y+h*i/n)}}c.stroke()}
function rack(c,x,y,L){if(self.sf4&&self.sf4(c,'rt',x,y,L,13))return;sh(c,x,y,L,12);bx(c,x,y,L,12,'#3e3a34',1);for(let i=x+5;i<x+L-4;i+=8){c.fillStyle='#1d1f20';c.fillRect(i,y+1,2.4,10);c.fillStyle='#6b4a2a';c.fillRect(i-.6,y+7,3.6,4)}}
function brief(c,x,y,R){if(self.sf4&&self.sf4(c,'br',x-1,y-11,72,62))return;sh(c,x,y,70,40);bx(c,x,y,70,40,'#6b5b44',2);c.fillStyle='#c9bf9a';c.fillRect(x+4,y+4,62,32);c.strokeStyle='#6d7f8e';c.lineWidth=1;c.beginPath();c.moveTo(x+8,y+28);c.bezierCurveTo(x+22,y+8,x+40,y+30,x+62,y+10);c.stroke();circ(c,x+30,y+18,3,'#d9483a');circ(c,x+50,y+14,3,'#2a7fd4');c.strokeStyle='#d9483a';c.beginPath();c.moveTo(x+30,y+18);c.lineTo(x+50,y+14);c.stroke();
  for(let i=0;i<3;i++){chair(c,x+12+i*23,y-9,0,'#3d4a2c');chair(c,x+12+i*23,y+49,Math.PI,'#3d4a2c')}}
function mil(c,b,z,R,door){grid(c,z.x,z.y,z.w,z.h,24,'#8d8f86','rgba(60,62,58,.35)',R,true);const horiz=z.w>=z.h;
  /* dortoir : lits superposés le long d'un mur */const n=Math.floor(((horiz?z.w:z.h)*.55)/32);for(let i=0;i<n;i++){if(horiz){const x=z.x+6+i*32;if(!door(x,z.y+4,24,52)){bunk(c,x,z.y+4,true);locker(c,x+2,z.y+60,20,10)}}else{const y=z.y+6+i*32;if(!door(z.x+4,y,52,24)){bunk(c,z.x+4,y,false);locker(c,z.x+60,y+2,10,20)}}}
  /* armurerie */const L=Math.min(90,(horiz?z.w:z.h)*.35);if(horiz){if(!door(z.x+z.w-L-6,z.y+z.h-18,L,12))rack(c,z.x+z.w-L-6,z.y+z.h-18,L)}else{if(!door(z.x+z.w-18,z.y+z.h-L-6,12,L)){c.save();c.translate(z.x+z.w-6,z.y+z.h-L-6);c.rotate(Math.PI/2);rack(c,0,0,L);c.restore()}}
  /* salle de briefing */const bxp=z.x+z.w*.62-35,byp=z.y+z.h*.5-10;if(z.w>140&&z.h>110&&!door(bxp,byp-12,70,64))brief(c,bxp,byp,R);
  /* caisses de munitions */for(let i=0;i<3;i++){const x=z.x+z.w-30-i*16,y=z.y+8;if(!door(x,y,13,9)&&!(self.sf4&&self.sf4(c,'mu',x,y,14,10))){bx(c,x,y,13,9,'#4f5a32',1);c.fillStyle='#d9c76a';c.fillRect(x+3,y+3.5,7,2)}}}
/* --- BUREAUX --- */
function desk(c,x,y,R){if(self.sf4&&self.sf4(c,'bu'+self.sf4i('r',x*7+y,2),x-1,y-2,40,38))return;sh(c,x,y,38,20);bx(c,x,y,38,20,'#c9c2b4',2);bx(c,x+12,y+2,16,4,'#1d1f22',1);c.fillStyle='rgba(120,190,255,.5)';c.fillRect(x+13,y+2.6,14,2.4);c.fillStyle='#2b2d30';c.fillRect(x+13,y+9,12,4);c.fillStyle='#f4f4f0';c.fillRect(x+30,y+9,6,8);chair(c,x+19,y+27,Math.PI,'#2b3a4a');if(R()<.5)circ(c,x+5,y+6,2.4,'#8a4b2a')}
function office(c,b,z,R,door){grid(c,z.x,z.y,z.w,z.h,16,'#7f8c99','rgba(40,48,56,.25)',R,true);
  for(let y=z.y+12;y+34<z.y+z.h-8;y+=42)for(let x=z.x+14;x+38<z.x+z.w-10;x+=50){if(door(x,y,38,32))continue;desk(c,x,y,R)}
  if(!door(z.x+z.w-22,z.y+6,14,14)){bx(c,z.x+z.w-22,z.y+6,14,14,'#dfe7ec',3);circ(c,z.x+z.w-15,z.y+13,4,'#6fb7e8')}}
/* --- aiguillage --- */
function build(b,K){const PX=self.sfPX||1.5,cv=document.createElement('canvas');cv.width=Math.ceil(b.w*PX);cv.height=Math.ceil(b.h*PX);const c=cv.getContext('2d');c.scale(PX,PX);
  let sd=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;const R=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296};
  const pad=T+3,z={x:pad,y:pad,w:b.w-2*pad,h:b.h-2*pad},dr=b.doors.map(d=>({x:d.x-b.x,y:d.y-b.y}));const door=(x,y,w,h)=>dr.some(d=>d.x>x-28&&d.x<x+w+28&&d.y>y-28&&d.y<y+h+28);
  if(K==='shop'){(((Math.round(b.x)*7+Math.round(b.y)*13)>>>0)%2?cafe:shop)(c,b,z,R,door)}else if(K==='mil')mil(c,b,z,R,door);else office(c,b,z,R,door);return{cv,PX}}
{const _f=furnBuild;furnBuild=function(b){try{const K=furnKind(b.st);if((K==='shop'||K==='mil'||K==='office')&&b.w>=110&&b.h>=100){let inner=false;for(const w of walls){if(w.x>b.x+T+2&&w.x+w.w<b.x+b.w-T-2&&w.y>b.y+T+2&&w.y+w.h<b.y+b.h-T-2){inner=true;break}}if(!inner)return build(b,K)}}catch(e){}return _f.apply(this,arguments)}}
}
