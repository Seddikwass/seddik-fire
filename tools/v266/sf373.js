/* ===== v3.73 — Armurerie : les 16 armes redessinées en détail (acier, bois veiné, polymère, lunettes en verre), dans les mains, au sol, dans l'interface et l'arsenal ===== */
{
const ST={x:'#3a3f47',d:'#23262b',s:'#6d757f',l:'#9aa3ad',p:'#2a2d31',w:'#8a4a22',w2:'#a8602c',g:'#4f5b3a',t:'#a08a5c',br:'#c79a3e'};
const mix=(c,k)=>{const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'};
let c;
function path(p,r){c.beginPath();const n=p.length;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(i===0)c.moveTo(m[0],m[1]);const q=p[(i+2)%n];const rr=Math.min(b[2]!=null?b[2]:r,Math.hypot(b[0]-a[0],b[1]-a[1])/2,Math.hypot(q[0]-b[0],q[1]-b[1])/2);c.arcTo(b[0],b[1],q[0],q[1],rr)}c.closePath()}
/* pièce pleine : dégradé vertical, arête éclairée en haut, ombre en bas, grain */
function P(p,col,o){o=o||{};const ys=p.map(q=>q[1]),y0=Math.min(...ys),y1=Math.max(...ys),xs=p.map(q=>q[0]),x0=Math.min(...xs),x1=Math.max(...xs);
  path(p,o.r==null?2.5:o.r);const g=c.createLinearGradient(0,y0,0,y1);const m=o.m==null?1:o.m;g.addColorStop(0,mix(col,.34*m));g.addColorStop(.22,mix(col,.1*m));g.addColorStop(.6,mix(col,-.12*m));g.addColorStop(1,mix(col,-.45*m));c.fillStyle=g;c.fill();
  c.save();c.clip();
  if(o.wood){c.lineWidth=1.1;for(let i=0;i<16;i++){const y=y0+(y1-y0)*(i+.5)/16,h=Math.sin(i*7.3)*2.5;c.strokeStyle=i%3?'rgba(50,18,4,.26)':'rgba(255,200,140,.18)';c.beginPath();c.moveTo(x0,y+h);c.bezierCurveTo(x0+(x1-x0)*.3,y+h+4*Math.sin(i),x0+(x1-x0)*.6,y-h-3,x1,y+h*.4);c.stroke()}}
  if(o.stip){c.fillStyle='rgba(0,0,0,.28)';for(let y=y0+2;y<y1;y+=3.4)for(let x=x0+((y/3.4|0)%2)*1.7;x<x1;x+=3.4)c.fillRect(x,y,1.5,1.5)}
  path(p,o.r==null?2.5:o.r);c.lineWidth=2.6;c.strokeStyle='rgba(255,255,255,'+(o.wood?.2:.3)+')';c.translate(0,1.6);c.stroke();c.translate(0,-1.6);c.restore();
  path(p,o.r==null?2.5:o.r);c.lineWidth=1.5;c.strokeStyle='rgba(8,9,11,.9)';c.stroke()}
const R=(x,y,w,h,col,o)=>P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],col,o);
/* cylindre horizontal */
function T(x,y,w,h,col){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,mix(col,-.35));g.addColorStop(.25,mix(col,.6));g.addColorStop(.42,mix(col,.15));g.addColorStop(1,mix(col,-.6));c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle='rgba(8,9,11,.9)';c.lineWidth=1.3;c.strokeRect(x,y,w,h)}
function slots(x,y,n,dx,w,h,sk){for(let i=0;i<n;i++){const a=x+i*dx;c.fillStyle='rgba(0,0,0,.7)';c.beginPath();c.moveTo(a+(sk||0),y);c.lineTo(a+w+(sk||0),y);c.lineTo(a+w,y+h);c.lineTo(a,y+h);c.fill();c.fillStyle='rgba(255,255,255,.2)';c.fillRect(a,y+h,w,1)}}
function rail(x,y,w,col){R(x,y,w,5,col||ST.d,{r:.5});for(let a=x+3;a<x+w-3;a+=7){c.fillStyle='rgba(0,0,0,.75)';c.fillRect(a,y-.5,3,3)}}
function screw(x,y,r){c.fillStyle='#15171a';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='#8a929b';c.beginPath();c.arc(x-.3,y-.4,r*.68,0,TAU);c.fill();c.strokeStyle='#222';c.lineWidth=.9;c.beginPath();c.moveTo(x-r*.5,y+r*.3);c.lineTo(x+r*.5,y-r*.3);c.stroke()}
function guard(x,y,w,h){c.strokeStyle='#101214';c.lineWidth=5;c.beginPath();c.moveTo(x,y);c.lineTo(x+2,y+h-5);c.quadraticCurveTo(x+4,y+h,x+10,y+h);c.lineTo(x+w-8,y+h);c.quadraticCurveTo(x+w,y+h,x+w,y+h-9);c.lineTo(x+w,y);c.stroke();c.strokeStyle='#59616a';c.lineWidth=1.6;c.stroke();c.strokeStyle='#1a1c1f';c.lineWidth=4;c.beginPath();c.moveTo(x+w*.5,y);c.quadraticCurveTo(x+w*.36,y+h*.45,x+w*.58,y+h*.7);c.stroke()}
function grip(x,y,col,o){P([[x+4,y],[x+27,y],[x+19,y+44],[x-10,y+42]],col,Object.assign({r:5,stip:1},o||{}))}
function curved(x,y,w,h,col,b){const p=[],q=[];for(let i=0;i<=6;i++){const t=i/6;p.push([x+b*t*t,y+h*t]);q.unshift([x+w+b*t*t+t*2,y+h*t-b*.12*t])}P(p.concat(q),col,{r:2});c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1.4;for(let k=1;k<4;k++){c.beginPath();for(let i=0;i<=6;i++){const t=i/6,a=x+b*t*t+w*k/4;i?c.lineTo(a,y+h*t):c.moveTo(a,y+h*t)}c.stroke()}}
function box(x,y,w,h,sk,col){P([[x,y],[x+w,y],[x+w+sk,y+h],[x+sk,y+h]],col,{r:3});c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=1.5;for(let i=1;i<4;i++){const t=i/4;c.beginPath();c.moveTo(x+sk*t+3,y+h*t);c.lineTo(x+w+sk*t-3,y+h*t);c.stroke()}}
function scope(x,y,w,big){const h=15,f=big?25:22;for(const m of[x+w*.3,x+w*.62]){R(m-5,y+h-2,10,13,ST.d,{r:1});screw(m,y+h+6,2)}
  T(x+w*.2,y,w*.62,h,ST.p);P([[x,y-(f-h)/2+2],[x+w*.14,y-(f-h)/2+2],[x+w*.23,y],[x+w*.23,y+h],[x+w*.14,y+h+(f-h)/2-2],[x,y+h+(f-h)/2-2]],ST.p,{r:2});
  P([[x+w*.76,y],[x+w*.86,y-(f-h)/2],[x+w,y-(f-h)/2],[x+w,y+h+(f-h)/2],[x+w*.86,y+h+(f-h)/2],[x+w*.76,y+h]],ST.p,{r:2});
  R(x+w*.44,y-9,w*.12,11,ST.d,{r:2});slots(x+w*.45,y-7,4,w*.026,1.4,6);
  const g=c.createLinearGradient(x+w-1,y-5,x+w+4,y+h+5);g.addColorStop(0,'#bff2ff');g.addColorStop(.45,'#2f8fd8');g.addColorStop(1,'#5b2fa8');c.fillStyle=g;c.beginPath();c.ellipse(x+w,y+h/2,3.6,f/2-1.5,0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(x+w-.6,y+1,1.2,3.4,.2,0,TAU);c.fill()}
function brake(x,y,w,h){R(x,y,w,h,ST.d,{r:2});slots(x+5,y+3,Math.floor((w-6)/8),8,4,h-6)}
function bolt(x,y){T(x-26,y,32,6,ST.l);c.strokeStyle='#14161a';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,y+4);c.lineTo(x+7,y+20);c.stroke();c.strokeStyle='#a9b2bb';c.lineWidth=3.2;c.stroke();const g=c.createRadialGradient(x+6,y+21,1,x+8,y+23,7);g.addColorStop(0,'#e6ebf0');g.addColorStop(1,'#3a4048');c.fillStyle=g;c.beginPath();c.arc(x+8,y+23,6.5,0,TAU);c.fill();c.lineCap='butt'}
function port(x,y,w){c.fillStyle='#0c0d0f';c.fillRect(x,y,w,9);T(x+2,y+2,w-4,5.5,ST.br);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1;c.strokeRect(x-.5,y-.5,w+1,10)}
function pistol(o){/* 0..190 */
  P([[30,36],[62,36],[53,102],[14,98]],o.gc,{r:6,stip:!o.wood,wood:o.wood});if(o.wood)screw(42,62,3.4);R(13,97,41,7,ST.d,{r:2});
  P([[20,30],[150,30],[150,42],[96,46],[60,46],[26,42]],o.fr,{r:3});guard(62,44,36,25);R(98,41,50,5,ST.d,{r:1});
  P([[14,8],[o.L,8],[o.L+3,13],[o.L+3,31],[16,31]],o.sl,{r:3});slots(22,12,7,5.6,2.8,15,2);port(82,10,27);T(o.L+2,14,6,9,ST.s);R(20,3,10,6,ST.d,{r:1});R(o.L-13,3.5,7,5,ST.d,{r:1});c.fillStyle='#7dff9a';c.fillRect(23,4.4,3,2.4);c.fillStyle='#ff6a3c';c.fillRect(o.L-11,4.6,3,2.2);
  P([[8,20],[18,16],[20,28],[10,30]],ST.d,{r:2});screw(70,37,2.4);screw(112,37,2)}
function wstock(y,col,o){P([[0,y+4,5],[96,y,8],[118,y+4],[122,y+30],[104,y+32],[84,y+30],[10,y+52,6],[0,y+50,4]],col,Object.assign({r:8},o));R(-5,y+3,7,48,'#1b1c1f',{r:2})}
function pstock(y,col){P([[0,y+2,4],[70,y+2],[92,y+8],[116,y+8],[116,y+24],[88,y+26],[44,y+34],[12,y+50,4],[0,y+50,4]],col,{r:6});c.save();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.moveTo(24,y+18);c.lineTo(66,y+18);c.lineTo(28,y+32);c.fill();c.restore();R(-5,y+1,7,50,'#1b1c1f',{r:2})}
function tstock(y){T(24,y+9,94,10,ST.s);P([[0,y,4],[52,y],[60,y+8],[60,y+22],[36,y+26],[16,y+44,4],[0,y+44,4]],ST.p,{r:4});slots(24,y+6,4,8,4,8);R(-4,y,6,45,'#1b1c1f',{r:2})}
const D={
 m9(){pistol({gc:ST.p,fr:'#33373d',sl:'#4b525b',L:154})},
 m1911(){pistol({gc:ST.w,wood:1,fr:'#7f8890',sl:'#a5aeb7',L:160})},
 pm(){pistol({gc:'#5e5138',fr:'#8a7a55',sl:'#2f3339',L:142})},
 uzi(){T(0,24,66,6,ST.s);R(-3,16,7,34,ST.d);R(58,8,112,34,ST.x);slots(74,14,9,5,2.6,10);R(96,2,16,7,ST.d);port(124,14,28);T(170,17,34,13,ST.s);T(204,20,22,7,ST.d);grip(98,42,ST.p);box(104,84,18,46,0,ST.d);guard(128,42,32,24);R(170,32,24,9,ST.p,{stip:1})},
 mp5(){tstock(10);P([[112,8],[196,8],[196,40],[118,40]],ST.x,{r:3});port(150,14,26);T(196,8,96,9,ST.d);P([[192,16],[284,16],[288,24],[280,42],[196,42]],ST.p,{r:5});slots(206,24,7,10,5,11,3);T(284,22,34,9,ST.s);brake(316,20,18,13);grip(124,38,ST.p);guard(148,39,30,24);curved(184,40,19,58,ST.d,20);R(120,1,16,8,ST.d);R(276,-3,8,12,ST.d);screw(132,24,3)},
 m870(){wstock(12,ST.w,{wood:1});P([[108,10],[206,10],[206,42],[126,44]],ST.x,{r:4});port(150,16,34);T(204,13,196,11,ST.s);T(204,27,170,10,ST.d);P([[232,22,4],[318,22,4],[318,42,5],[232,42,5]],ST.w2,{wood:1,r:4});slots(242,24,9,8,3,16);guard(136,42,36,25);R(390,8,6,6,ST.br);R(368,12,9,27,ST.d);screw(122,26,3)},
 spas(){tstock(12);P([[112,8],[216,8],[216,44],[118,44]],'#33373c',{r:4});port(160,15,36);T(214,12,170,12,ST.s);T(214,28,150,11,ST.d);P([[224,8,3],[306,8,3],[312,24],[306,44,4],[224,44,4]],ST.p,{r:4});slots(234,13,8,9,4.5,25,3);grip(124,42,ST.p);guard(148,43,34,25);brake(382,8,22,20);R(352,10,9,30,ST.d);R(120,1,20,8,ST.d)},
 ak(){wstock(14,ST.w,{wood:1});P([[112,8],[216,8],[220,16],[220,42],[116,42]],ST.x,{r:4});P([[116,4],[206,4],[214,14],[116,14]],'#454b54',{r:5});port(158,18,30);c.fillStyle='rgba(0,0,0,.55)';c.fillRect(150,32,48,3);T(218,6,84,8,ST.s);P([[218,14],[300,12],[300,38],[218,40]],ST.w2,{wood:1,r:5});slots(232,16,4,16,9,4);T(298,15,96,9,ST.s);R(364,2,9,20,ST.d);R(212,0,14,9,ST.d);brake(388,13,24,13);grip(122,40,ST.w,{wood:1,stip:0});guard(144,41,34,25);curved(182,41,28,68,'#54402c',34);screw(136,30,3)},
 m4(){tstock(10);P([[112,8],[212,8],[212,40],[118,40]],ST.x,{r:3});rail(114,2,106);port(156,15,30);R(210,6,118,34,ST.p,{r:4});rail(212,1,114);slots(222,16,6,17,11,6);slots(230,28,6,17,11,6);T(326,16,60,9,ST.s);R(344,2,8,16,ST.d);brake(382,13,24,15);grip(120,38,ST.p);guard(144,39,32,24);curved(180,39,26,60,'#3d434b',9);R(130,-12,36,15,ST.d,{r:3});c.fillStyle='#ff4030';c.beginPath();c.arc(148,-5,3.4,0,TAU);c.fill();screw(128,30,3)},
 m16(){pstock(10,ST.p);P([[112,8],[214,8],[214,40],[118,40]],ST.x,{r:3});P([[126,8],[136,-10],[190,-10],[200,8]],ST.d,{r:4});c.save();c.globalCompositeOperation='destination-out';path([[142,4],[147,-4],[180,-4],[186,4]],2);c.fill();c.restore();port(156,16,30);P([[212,8],[320,10],[320,38],[212,40]],ST.p,{r:6});slots(222,12,11,9,4,22);T(318,16,92,9,ST.s);P([[330,16],[340,-4],[346,-4],[350,16]],ST.d,{r:1});brake(406,13,24,15);grip(122,38,ST.p);guard(146,39,32,24);box(182,39,26,48,5,'#3d434b')},
 sks(){P([[0,18,5],[92,12,8],[130,10],[290,12,5],[290,34,5],[150,40],[112,36],[86,42],[10,64,6],[0,62,4]],ST.w,{wood:1,r:8});R(-5,17,7,46,'#1b1c1f',{r:2});P([[128,2],[216,2],[222,14],[128,16]],ST.x,{r:4});port(164,5,28);T(220,4,90,8,ST.s);T(288,15,112,9,ST.s);T(290,27,86,5,ST.l);R(372,2,8,16,ST.d);brake(398,12,18,14);P([[172,38],[222,36],[216,58],[178,56]],ST.d,{r:4});guard(134,38,32,24);screw(150,27,3)},
 sn(o){const L=o.L;if(o.poly){P([[0,14,5],[78,10],[110,18],[300,16,5],[304,36,5],[200,42],[140,44],[132,74,6],[104,72,6],[100,46],[60,52],[12,62,6],[0,60,4]],o.c,{r:8});R(30,4,54,10,mix2(o.c),{r:4});c.save();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(74,38,16,7,-.2,0,TAU);c.fill();c.restore();slots(222,26,5,14,8,5)}
   else P([[0,16,5],[92,12,8],[128,12],[300,14,6],[302,32,6],[160,40],[122,38],[90,42],[10,62,6],[0,60,4]],o.c,{wood:1,r:8});
   R(-6,14,8,48,'#1b1c1f',{r:2});P([[130,2],[222,2],[226,18],[130,20]],ST.x,{r:4});port(168,5,30);T(224,6,L-224,o.th||10,ST.s);if(o.fl)slots(240,8,Math.floor((L-260)/16),16,10,2.6);bolt(150,6);guard(134,40,32,24);
   if(o.mag)box(176,38,36,o.mag,3,ST.d);else R(174,38,40,8,ST.d);if(o.br)brake(L-2,6-o.br/2+5,30,o.br);else R(L-12,1,7,6,ST.d);
   if(o.bi){c.strokeStyle='#14161a';c.lineWidth=6;c.beginPath();c.moveTo(286,34);c.lineTo(330,52);c.stroke();c.strokeStyle='#7b838c';c.lineWidth=2.6;c.stroke();R(326,46,12,9,'#1b1c1f',{r:3})}
   scope(120,-22,118,o.big)},
 kar(){D.sn({L:430,c:ST.w})},
 m24(){D.sn({L:436,c:'#59663f',poly:1,br:15})},
 mirage(){D.sn({L:432,c:'#8d8a78',poly:1,mag:22,fl:1,br:16})},
 aigle(){D.sn({L:470,c:'#30343a',poly:1,mag:40,th:13,br:28,big:1,bi:1})},
 awm(){D.sn({L:458,c:'#5f7340',poly:1,mag:26,fl:1,th:12,br:20,big:1,bi:1})}};
function mix2(col){const n=parseInt(col.slice(1),16);const h=v=>Math.min(255,Math.round(v*1.15)).toString(16).padStart(2,'0');return'#'+h(n>>16)+h(n>>8&255)+h(n&255)}
function bbox(cv){const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data;let a=w,b=h,e=0,f=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>110){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}return e>a?[a,b,e-a+1,f-b+1]:null}
const HD={};
function art(k){if(HD[k])return HD[k];const S=1.6,big=document.createElement('canvas');big.width=560*S;big.height=200*S;c=big.getContext('2d');c.scale(S,S);c.translate(24,56);c.lineJoin='round';D[k]();const b=bbox(big);if(!b)return null;const o=document.createElement('canvas');o.width=b[2];o.height=b[3];o.getContext('2d').drawImage(big,-b[0],-b[1]);return HD[k]=o}
const BB={};
function apply(){for(const k in WEAP){if(!D[k]&&!HD[k])continue;const G=GSPR[k],A=art(k);if(!G||!A||G._hd)continue;
    const G0=G._o||(G._o=G.cv),q=BB[k]||(BB[k]=bbox(G0));if(!q)continue;const K=2,o=document.createElement('canvas');o.width=G0.width*K;o.height=G0.height*K;const g=o.getContext('2d');g.imageSmoothingQuality='high';
    /* même longueur et même bouche de canon que l'ancienne arme : la position dans les mains ne change pas */
    const s=q[2]*K/A.width,h=A.height*s,y=Math.max(0,Math.min(o.height-h,(q[1]+q[3]/2)*K-h/2));g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=3*K;g.drawImage(A,q[0]*K,y,A.width*s,h);G.cv=o;G._hd=1;G._3d=1}
  try{ITC.clear()}catch(e){}}
function icons(){for(const k in WEAP){if(!D[k]&&!HD[k])continue;const A=art(k);if(!A)continue;const g=document.createElement('canvas');g.width=300;g.height=105;const x=g.getContext('2d');x.imageSmoothingQuality='high';const pis=WEAP[k].cls==='p',s=Math.min((pis?170:288)/A.width,95/A.height),w=A.width*s,h=A.height*s;
    x.shadowColor='rgba(255,255,255,.55)';x.shadowBlur=5;x.drawImage(A,(300-w)/2,(105-h)/2,w,h);x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=3;x.shadowOffsetY=2;x.drawImage(A,(300-w)/2,(105-h)/2,w,h);PIMG[k]=g;try{PURL[k]=g.toDataURL('image/png')}catch(e){}}}
{const _g=gun3Apply;gun3Apply=function(){const r=_g.apply(this,arguments);try{apply()}catch(e){}return r}}
{const _b=buildGunIcons;buildGunIcons=function(){const r=_b.apply(this,arguments);try{icons()}catch(e){}return r}}
{const _s=buildSoldierSprites;buildSoldierSprites=function(){const r=_s.apply(this,arguments);try{apply()}catch(e){}return r}}
try{if(Object.keys(GSPR).length)apply();if(Object.keys(PURL).length)icons()}catch(e){}
/* v3.83 : les 16 armes modélisées en 3D (Blender) remplacent les dessins dès que l'image est chargée */
/* v3.91 : lance-grenades et arbalète */
{const M={"lg":[0,0,640,205],"arc":[0,209,640,162]},im=new Image();im.onload=()=>{try{for(const k in M){const r=M[k],o=document.createElement('canvas');o.width=r[2];o.height=r[3];o.getContext('2d').drawImage(im,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);HD[k]=o;const G=GSPR[k];if(G)G._hd=0}apply();if(Object.keys(PURL).length)icons()}catch(e){self.__e373=String(e)}};im.src='assets/props/guns6.webp'}
{const M={"m9":[0,0,330,216],"m1911":[334,0,330,208],"pm":[668,0,330,234],"uzi":[0,238,640,356],"mp5":[644,238,640,192],"m870":[0,598,640,99],"spas":[644,598,640,135],"ak":[0,737,640,168],"m4":[644,737,640,174],"m16":[0,915,640,145],"sks":[644,915,640,99],"kar":[0,1064,640,144],"m24":[644,1064,640,144],"mirage":[0,1212,640,145],"aigle":[644,1212,640,140],"awm":[0,1361,640,138]},im=new Image();im.onload=()=>{try{for(const k in M){const r=M[k],o=document.createElement('canvas');o.width=r[2];o.height=r[3];o.getContext('2d').drawImage(im,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);HD[k]=o;const G=GSPR[k];if(G)G._hd=0}apply();if(Object.keys(PURL).length)icons();self.SFG3=1}catch(e){self.__e373=String(e)}};im.src='assets/props/guns5.webp'}
}
