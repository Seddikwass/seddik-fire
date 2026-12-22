/* ===== v2.93 — Maisons avec de vraies pièces : salon tunisien, chambre, cuisine, salle de bain, chacune avec son sol et son mobilier ===== */
{
const RR=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const OL='rgba(30,20,12,.7)';
function sh(c,x,y,w,h){c.fillStyle='rgba(15,10,5,.26)';RR(c,x+2.5,y+3,w,h,3);c.fill()}
function bx(c,x,y,w,h,col,r){c.fillStyle=col;RR(c,x,y,w,h,r==null?2:r);c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke()}
/* --- sols --- */
function floor(c,z,t,R){c.save();c.beginPath();c.rect(z.x,z.y,z.w,z.h);c.clip();
  if(t==='terre'){for(let y=z.y;y<z.y+z.h;y+=13)for(let x=z.x;x<z.x+z.w;x+=13){const v=R();c.fillStyle='rgb('+(176+v*22|0)+','+(98+v*16|0)+','+(62+v*10|0)+')';c.fillRect(x,y,12.4,12.4)}c.fillStyle='rgba(60,30,15,.35)';for(let y=z.y;y<z.y+z.h;y+=13)c.fillRect(z.x,y-.6,z.w,1.2);for(let x=z.x;x<z.x+z.w;x+=13)c.fillRect(x-.6,z.y,1.2,z.h)}
  else if(t==='parquet'){for(let x=z.x,i=0;x<z.x+z.w;x+=7,i++){let y=z.y-(i%3)*14;while(y<z.y+z.h){const L=30+R()*26,v=R();c.fillStyle='rgb('+(140+v*30|0)+','+(92+v*20|0)+','+(52+v*12|0)+')';c.fillRect(x,y,6.6,L-.8);y+=L}}c.fillStyle='rgba(255,230,190,.08)';c.fillRect(z.x,z.y,z.w,z.h)}
  else if(t==='carreau'){c.fillStyle='#e7e9e6';c.fillRect(z.x,z.y,z.w,z.h);c.strokeStyle='rgba(120,130,135,.45)';c.lineWidth=.8;c.beginPath();for(let y=z.y;y<z.y+z.h;y+=10){c.moveTo(z.x,y);c.lineTo(z.x+z.w,y)}for(let x=z.x;x<z.x+z.w;x+=10){c.moveTo(x,z.y);c.lineTo(x,z.y+z.h)}c.stroke();
    /* frise de zellige le long des murs */const Z=['#1f6f8b','#e2b23a','#2f7a4c','#ffffff'];for(let x=z.x;x<z.x+z.w;x+=6){c.fillStyle=Z[(x/6|0)%4];c.fillRect(x,z.y,6,5)}}
  else if(t==='bain'){c.fillStyle='#bfdbe6';c.fillRect(z.x,z.y,z.w,z.h);c.strokeStyle='rgba(60,110,130,.4)';c.lineWidth=.6;c.beginPath();for(let y=z.y;y<z.y+z.h;y+=6){c.moveTo(z.x,y);c.lineTo(z.x+z.w,y)}for(let x=z.x;x<z.x+z.w;x+=6){c.moveTo(x,z.y);c.lineTo(x,z.y+z.h)}c.stroke()}
  c.restore()}
/* --- meubles --- */
function kilim(c,x,y,w,h,R){if(self.sf4&&self.sf4(c,'tp'+self.sf4i('r',x+y*3+w,3),x,y,w,h,h>w?1:0))return;const P=[['#9e2b25','#e3c07a','#1f3b5c','#f3ead6'],['#1f4e79','#d9a441','#8e2a22','#efe4cc'],['#6d2b4f','#e0b25a','#2f5d50','#f1e6d0']][Math.floor(R()*3)];
  sh(c,x,y,w,h);c.fillStyle=P[0];c.fillRect(x,y,w,h);c.strokeStyle=P[3];c.lineWidth=2;c.strokeRect(x+3,y+3,w-6,h-6);c.strokeStyle=P[1];c.lineWidth=1.4;c.strokeRect(x+7,y+7,w-14,h-14);
  const n=Math.max(2,Math.round(w/26));for(let i=0;i<n;i++){const cx=x+w*(i+.5)/n,cy=y+h/2,s=Math.min(h*.28,w/n*.4);c.fillStyle=i%2?P[2]:P[1];c.beginPath();c.moveTo(cx,cy-s);c.lineTo(cx+s*.8,cy);c.lineTo(cx,cy+s);c.lineTo(cx-s*.8,cy);c.closePath();c.fill();c.fillStyle=P[3];c.beginPath();c.moveTo(cx,cy-s*.35);c.lineTo(cx+s*.3,cy);c.lineTo(cx,cy+s*.35);c.lineTo(cx-s*.3,cy);c.closePath();c.fill()}
  c.strokeStyle=P[3];c.lineWidth=.8;c.beginPath();for(let yy=y+2;yy<y+h;yy+=3){c.moveTo(x,yy);c.lineTo(x-3,yy);c.moveTo(x+w,yy);c.lineTo(x+w+3,yy)}c.stroke()}
function sedari(c,x,y,L,horiz,col){if(self.sf4&&self.sf4(c,'sf'+self.sf4i('s',col.d),x,y,horiz?L:18,horiz?18:L,horiz?0:3,24))return;/* banquette tunisienne basse avec coussins */const D=17;if(horiz){sh(c,x,y,L,D);bx(c,x,y,L,D,col.d,3);c.fillStyle=col.c;RR(c,x+2,y+2,L-4,D*.5,2);c.fill();const n=Math.max(2,Math.round(L/24));for(let i=0;i<n;i++){c.fillStyle=i%2?col.a:col.b;RR(c,x+3+i*(L-6)/n,y+D*.52,(L-6)/n-2,D*.42,3);c.fill()}}
  else{sh(c,x,y,D,L);bx(c,x,y,D,L,col.d,3);c.fillStyle=col.c;RR(c,x+2,y+2,D*.5,L-4,2);c.fill();const n=Math.max(2,Math.round(L/24));for(let i=0;i<n;i++){c.fillStyle=i%2?col.a:col.b;RR(c,x+D*.52,y+3+i*(L-6)/n,D*.42,(L-6)/n-2,3);c.fill()}}}
function teaTable(c,x,y){if(self.sf4&&self.sf4(c,'te',x-14,y-14,28,28))return;c.fillStyle='rgba(15,10,5,.3)';c.beginPath();c.arc(x+2.5,y+3,13,0,TAU);c.fill();c.fillStyle='#6e4322';c.beginPath();c.arc(x,y,13,0,TAU);c.fill();c.fillStyle='#c9a24a';c.beginPath();c.arc(x,y,10.5,0,TAU);c.fill();c.strokeStyle='rgba(120,80,20,.6)';c.lineWidth=.7;c.beginPath();c.arc(x,y,7,0,TAU);c.stroke();
  c.fillStyle='#d9d9d4';c.beginPath();c.arc(x-2.5,y-1,3.4,0,TAU);c.fill();c.fillStyle='#9fa3a6';c.fillRect(x+.5,y-1.6,3,1.2);c.fillStyle='rgba(190,230,200,.9)';for(const [a,b] of [[5,3],[4,-4],[-5,4]]){c.beginPath();c.arc(x+a,y+b,1.5,0,TAU);c.fill()}}
function tv(c,x,y,w,horiz){if(self.sf4&&self.sf4(c,'tv',horiz?x:x-3,y,horiz?w:13,horiz?13:w,horiz?0:1))return;if(horiz){sh(c,x,y,w,10);bx(c,x,y,w,10,'#5b3a22',2);c.fillStyle='#111';c.fillRect(x+w*.15,y+2,w*.7,3.5);c.fillStyle='rgba(120,170,255,.35)';c.fillRect(x+w*.15,y+2,w*.7,1.2)}else{sh(c,x,y,10,w);bx(c,x,y,10,w,'#5b3a22',2);c.fillStyle='#111';c.fillRect(x+2,y+w*.15,3.5,w*.7)}}
function bed(c,x,y,w,h,col,headTop){if(self.sf4&&self.sf4(c,'lt'+self.sf4i('b',col),x,y,w,h))return;sh(c,x,y,w,h);bx(c,x,y,w,h,'#6b4a30',3);c.fillStyle='#f2efe7';RR(c,x+2.5,y+2.5,w-5,h-5,3);c.fill();
  const hy=headTop?y+4:y+h-14;c.fillStyle='#ffffff';RR(c,x+5,hy,w/2-7,10,3);c.fill();RR(c,x+w/2+2,hy,w/2-7,10,3);c.fill();c.strokeStyle='rgba(0,0,0,.15)';c.stroke();
  const by=headTop?y+h*.38:y+3,bh=h*.6;c.fillStyle=col;RR(c,x+2.5,by,w-5,bh-3,3);c.fill();c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x+2.5,headTop?by:by+bh-8,w-5,4);c.strokeStyle='rgba(0,0,0,.12)';c.lineWidth=.8;c.beginPath();for(let i=1;i<4;i++){c.moveTo(x+w*i/4,by+2);c.lineTo(x+w*i/4,by+bh-5)}c.stroke()}
function night(c,x,y){if(self.sf4&&self.sf4(c,'nu',x-.5,y-.5,14,14))return;sh(c,x,y,13,13);bx(c,x,y,13,13,'#7a5534',2);c.fillStyle='#f3e2b0';c.beginPath();c.arc(x+6.5,y+6.5,3.6,0,TAU);c.fill();c.strokeStyle='rgba(120,90,40,.6)';c.stroke()}
function wardrobe(c,x,y,w,h){if(self.sf4&&self.sf4(c,'ar',x,y,w,h,w>h?0:3))return;sh(c,x,y,w,h);bx(c,x,y,w,h,'#7d5634',2);c.strokeStyle='rgba(40,25,10,.6)';c.lineWidth=1;c.beginPath();if(w>h){c.moveTo(x+w/2,y+2);c.lineTo(x+w/2,y+h-2)}else{c.moveTo(x+2,y+h/2);c.lineTo(x+w-2,y+h/2)}c.stroke();c.fillStyle='#d9b45a';if(w>h){c.fillRect(x+w/2-4,y+h/2-1,2,2);c.fillRect(x+w/2+2,y+h/2-1,2,2)}else{c.fillRect(x+w/2-1,y+h/2-4,2,2);c.fillRect(x+w/2-1,y+h/2+2,2,2)}}
function counter(c,x,y,L,horiz){if(self.sf4&&self.sf4(c,'cu',x,y,horiz?L:20,horiz?20:L,horiz?0:3))return;const D=19;const w=horiz?L:D,h=horiz?D:L;sh(c,x,y,w,h);bx(c,x,y,w,h,'#8a6a4a',2);c.fillStyle='#ddd6c8';RR(c,x+1.5,y+1.5,w-3,h-3,2);c.fill();
  /* évier */const sx=horiz?x+L*.25:x+3,sy=horiz?y+3:y+L*.25,sw=horiz?20:D-6,shh=horiz?D-6:20;c.fillStyle='#b9c0c6';RR(c,sx,sy,sw,shh,3);c.fill();c.fillStyle='#8e979e';RR(c,sx+2,sy+2,sw-4,shh-4,2);c.fill();c.fillStyle='#596066';c.beginPath();c.arc(sx+sw/2,sy+shh/2,1.2,0,TAU);c.fill();
  /* plaque de cuisson */const px=horiz?x+L*.62:x+2,py=horiz?y+2:y+L*.62,pw=horiz?24:D-4,ph=horiz?D-4:24;c.fillStyle='#2a2a2c';RR(c,px,py,pw,ph,2);c.fill();c.strokeStyle='#6d6d70';c.lineWidth=1;for(const [a,b] of [[.28,.3],[.72,.3],[.28,.72],[.72,.72]]){c.beginPath();c.arc(px+pw*a,py+ph*b,Math.min(pw,ph)*.18,0,TAU);c.stroke()}
  c.fillStyle='#c0392b';c.beginPath();c.arc(px+pw*.72,py+ph*.3,Math.min(pw,ph)*.12,0,TAU);c.fill()}
function fridge(c,x,y){if(self.sf4&&self.sf4(c,'fr',x,y,22,23))return;sh(c,x,y,22,22);bx(c,x,y,22,22,'#eef1f2',3);c.fillStyle='rgba(0,0,0,.08)';c.fillRect(x+2,y+14,18,1);c.fillStyle='#9aa1a6';c.fillRect(x+17,y+4,2,7)}
function dining(c,x,y,R){if(self.sf4&&self.sf4(c,'di',x-9,y-1,46,24))return;c.fillStyle='rgba(15,10,5,.28)';c.fillRect(x+2,y+3,28,22);for(const [a,b] of [[-7,6],[35,6]]){c.fillStyle='#6b4a30';RR(c,x+a,y+b,10,11,2);c.fill()}bx(c,x,y,28,22,'#9b6b3d',2);c.fillStyle='#f0e6d0';c.beginPath();c.arc(x+9,y+11,3.5,0,TAU);c.arc(x+19,y+11,3.5,0,TAU);c.fill();c.fillStyle='#d9483a';c.beginPath();c.arc(x+14,y+6,2.2,0,TAU);c.fill()}
function toilet(c,x,y){if(self.sf4&&self.sf4(c,'wc',x-7,y-4,14,20))return;c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(x+2,y+11,7,9,0,0,TAU);c.fill();bx(c,x-6,y-3,12,6,'#f4f6f7',2);c.fillStyle='#f4f6f7';c.beginPath();c.ellipse(x,y+9,6.5,8,0,0,TAU);c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.stroke();c.fillStyle='#cfd8dc';c.beginPath();c.ellipse(x,y+10,3.5,5,0,0,TAU);c.fill()}
function shower(c,x,y,s){if(self.sf4&&self.sf4(c,'do',x,y,s,s))return;c.fillStyle='#e6eef2';c.fillRect(x,y,s,s);c.strokeStyle='rgba(80,120,140,.6)';c.lineWidth=1.2;c.strokeRect(x+1,y+1,s-2,s-2);c.fillStyle='#8ea4ae';c.beginPath();c.arc(x+s/2,y+s/2,2,0,TAU);c.fill();c.strokeStyle='rgba(180,220,240,.9)';c.lineWidth=1.6;c.beginPath();c.moveTo(x+s,y);c.lineTo(x+s,y+s);c.stroke()}
function basin(c,x,y){if(self.sf4&&self.sf4(c,'la',x-1,y-1,20,14))return;c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x+2,y+2,18,12);bx(c,x,y,18,12,'#f2f4f5',3);c.fillStyle='#cdd6da';c.beginPath();c.ellipse(x+9,y+7,5.5,3.5,0,0,TAU);c.fill();c.fillStyle='#98a2a7';c.fillRect(x+8,y+1.5,2,2.5)}
function plant(c,x,y,R){if(self.sf4&&self.sf4(c,'pl'+self.sf4i('r',x+y,3),x-13,y-13,26,26))return;c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.arc(x+2,y+3,8,0,TAU);c.fill();c.fillStyle='#a65a34';c.beginPath();c.arc(x,y,6.5,0,TAU);c.fill();c.fillStyle='#6b3a20';c.beginPath();c.arc(x,y,4.8,0,TAU);c.fill();const o=R()*6;for(let i=0;i<8;i++){const a=i*.8+o,l=8+(i%3)*2;c.fillStyle=i%2?'#3f7a32':'#5c9a3e';c.beginPath();c.ellipse(x+Math.cos(a)*l*.55,y+Math.sin(a)*l*.55,l*.55,2.4,a,0,TAU);c.fill()}}
/* --- plan de la maison --- */
function homeBuild(b){const PX=self.sfPX||1.5,cv=document.createElement('canvas');cv.width=Math.ceil(b.w*PX);cv.height=Math.ceil(b.h*PX);const c=cv.getContext('2d');c.scale(PX,PX);
  let sd=((Math.round(b.x)*73856093)^(Math.round(b.y)*19349663))>>>0;const R=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296};
  const pad=T+3,W=b.w,H=b.h,dr=b.doors.map(d=>({x:d.x-b.x,y:d.y-b.y}));
  const nearDoor=(x,y,w,h)=>dr.some(d=>d.x>x-40&&d.x<x+w+40&&d.y>y-40&&d.y<y+h+40);
  const flip=W<H;/* on travaille dans un repère où la maison est plus large que haute */
  const iw=(flip?H:W)-2*pad,ih=(flip?W:H)-2*pad;
  const Z=(x,y,w,h)=>flip?{x:pad+y,y:pad+x,w:h,h:w}:{x:pad+x,y:pad+y,w,h};
  const big=b.w*b.h>26000,sx=Math.round(iw*.56),sy=Math.round(ih*(big?.5:.52));
  const salon=Z(0,0,sx,ih),chambre=Z(sx,0,iw-sx,sy),cuisine=Z(sx,sy,big?(iw-sx)*.58:iw-sx,ih-sy),bain=big?Z(sx+(iw-sx)*.58,sy,(iw-sx)*.42,ih-sy):null;
  floor(c,salon,'terre',R);floor(c,chambre,'parquet',R);floor(c,cuisine,'carreau',R);if(bain)floor(c,bain,'bain',R);
  /* seuils entre les pièces */c.strokeStyle='rgba(70,52,36,.55)';c.lineWidth=2.2;c.beginPath();
  if(!flip){c.moveTo(pad+sx,pad);c.lineTo(pad+sx,pad+ih);c.moveTo(pad+sx,pad+sy);c.lineTo(pad+iw,pad+sy);if(bain){c.moveTo(bain.x,bain.y);c.lineTo(bain.x,bain.y+bain.h)}}
  else{c.moveTo(pad,pad+sx);c.lineTo(pad+ih,pad+sx);c.moveTo(pad+sy,pad+sx);c.lineTo(pad+sy,pad+iw);if(bain){c.moveTo(bain.x,bain.y);c.lineTo(bain.x+bain.w,bain.y)}}c.stroke();
  const col=[{d:'#6b2b25',c:'#8a3b2e',a:'#d9a441',b:'#2f5d7c'},{d:'#2c4a63',c:'#2f5d7c',a:'#e8c46a',b:'#b5462a'},{d:'#4f3567',c:'#6b4a8a',a:'#e3c07a',b:'#3c6b48'}][Math.floor(R()*3)];
  /* SALON : tapis, banquettes en L, table à thé, télé */
  {const z=salon,m=4;const rw=Math.min(z.w-60,150),rh=Math.min(z.h-60,96);if(rw>40&&rh>30)kilim(c,z.x+(z.w-rw)/2,z.y+(z.h-rh)/2,rw,rh,R);
    const L1=z.w-2*m-6;if(!nearDoor(z.x,z.y,z.w,20))sedari(c,z.x+m,z.y+m,L1,true,col);else if(!nearDoor(z.x,z.y+z.h-20,z.w,20))sedari(c,z.x+m,z.y+z.h-17-m,L1,true,col);
    const L2=z.h-2*m-26;if(L2>30&&!nearDoor(z.x,z.y+22,20,L2))sedari(c,z.x+m,z.y+m+21,L2,false,col);
    teaTable(c,z.x+z.w/2,z.y+z.h/2);if(!nearDoor(z.x+z.w-16,z.y+z.h/2-25,16,50))tv(c,z.x+z.w-14,z.y+z.h/2-24,48,false);plant(c,z.x+z.w-14,z.y+14,R)}
  /* CHAMBRE : lit double, tables de nuit, armoire */
  {const z=chambre;if(z.w>50&&z.h>50){const vert=z.h>=z.w*.9,bw=vert?Math.min(48,z.w-30):Math.min(70,z.w-30),bh=vert?Math.min(70,z.h-12):Math.min(48,z.h-12),bxp=z.x+(z.w-bw)/2,byp=vert?z.y+5:z.y+(z.h-bh)/2;
    bed(c,bxp,byp,bw,bh,['#b5462a','#2f5d7c','#3c6b48','#8e44ad'][Math.floor(R()*4)],true);if(vert){night(c,bxp-15,byp+2);night(c,bxp+bw+2,byp+2)}
    if(z.w>60){const ww=Math.min(46,z.w-14);if(!nearDoor(z.x+4,z.y+z.h-20,ww,18))wardrobe(c,z.x+4,z.y+z.h-19,ww,15)}
    c.fillStyle='rgba(230,215,180,.55)';RR(c,bxp-4,byp+bh+3,bw+8,10,3);c.fill()}}
  /* CUISINE : plan de travail avec évier et plaques, frigo, table */
  {const z=cuisine;if(z.w>40&&z.h>40){const L=z.w-30;counter(c,z.x+3,z.y+7,L,true);fridge(c,z.x+z.w-25,z.y+6);if(z.h>70&&z.w>60)dining(c,z.x+z.w/2-14,z.y+z.h-34,R)}}
  /* SALLE DE BAIN : douche, WC, lavabo */
  if(bain&&bain.w>34&&bain.h>40){const z=bain;shower(c,z.x+z.w-30,z.y+z.h-30,28);toilet(c,z.x+12,z.y+9);basin(c,z.x+z.w-22,z.y+8)}
  return{cv,PX}}
{const _f=furnBuild;furnBuild=function(b){try{if(furnKind(b.st)==='home'&&b.w>=110&&b.h>=100){/* maisons avec cloisons d'origine : on garde l'ancien aménagement */
    let inner=false;for(const w of walls){if(w.x>b.x+T+2&&w.x+w.w<b.x+b.w-T-2&&w.y>b.y+T+2&&w.y+w.h<b.y+b.h-T-2){inner=true;break}}if(!inner)return homeBuild(b)}}catch(e){}return _f.apply(this,arguments)}}
}
