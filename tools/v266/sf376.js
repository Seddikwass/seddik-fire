/* ===== v3.76 — Explosions de cinéma : boule de feu, colonne de fumée qui monte, onde de poussière, débris qui retombent, éclairs de tir réalistes ===== */
var SFSPR=null;
{
/* nuages dessinés par bruit fractal, éclairés du haut à gauche */
function mkNoise(seed){const N=64,a=new Float32Array(N*N);let s=seed;for(let i=0;i<N*N;i++){s=(s*16807)%2147483647;a[i]=s/2147483647}
  return(x,y)=>{let v=0,am=.5,f=1;for(let o=0;o<4;o++){const X=x*f,Y=y*f,ix=Math.floor(X),iy=Math.floor(Y);let u=X-ix,w=Y-iy;u=u*u*(3-2*u);w=w*w*(3-2*w);const q=(i,j)=>a[((iy+j)&63)*64+((ix+i)&63)];v+=am*((q(0,0)*(1-u)+q(1,0)*u)*(1-w)+(q(0,1)*(1-u)+q(1,1)*u)*w);am*=.5;f*=2}return v/.9375}}
function cloud(seed,ramp,hard){const Z=112,c=document.createElement('canvas');c.width=c.height=Z;const g=c.getContext('2d'),im=g.createImageData(Z,Z),n=mkNoise(seed),H=new Float32Array(Z*Z);
  for(let y=0;y<Z;y++)for(let x=0;x<Z;x++){const dx=(x-Z/2)/(Z/2),dy=(y-Z/2)/(Z/2),d=Math.hypot(dx,dy);H[y*Z+x]=Math.max(0,(1-d*d)*.95+(n(x*.085,y*.085)-.5)*1.5*(1-d*.25)-(d>.93?(d-.93)*14:0))}
  for(let y=0;y<Z;y++)for(let x=0;x<Z;x++){const i=y*Z+x,h=H[i],l=H[Math.max(0,y-3)*Z+Math.max(0,x-3)],r=H[Math.min(Z-1,y+3)*Z+Math.min(Z-1,x+3)],lit=clamp(.5+(r-l)*-.0+(h-l)*1.5,0,1),q=ramp(clamp(h,0,1),lit);
    im.data[i*4]=q[0];im.data[i*4+1]=q[1];im.data[i*4+2]=q[2];im.data[i*4+3]=255*clamp((h-.12)*hard,0,1)*q[3]}
  g.putImageData(im,0,0);return c}
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const RP=[[70,18,8],[196,52,10],[255,128,24],[255,206,90],[255,250,224]];
const fire=(h,l)=>{const t=clamp(h*.78+l*.3,0,.999)*4,i=t|0,c=mix(RP[i],RP[i+1],t-i);return[c[0],c[1],c[2],1]};
const smo=(d,b)=>(h,l)=>{const c=mix(d,b,l);return[c[0],c[1],c[2],.94]};
function flash(seed){const W=160,Hh=96,c=document.createElement('canvas');c.width=W;c.height=Hh;const g=c.getContext('2d');let s=seed;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};g.globalCompositeOperation='lighter';
  const ray=(a,L,w,col)=>{g.save();g.translate(34,48);g.rotate(a);const q=g.createLinearGradient(0,0,L,0);q.addColorStop(0,col);q.addColorStop(1,'rgba(255,90,10,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,-w*.4);g.quadraticCurveTo(L*.35,-w,L,0);g.quadraticCurveTo(L*.35,w,0,w*.4);g.fill();g.restore()};
  for(let i=0;i<7;i++)ray((R()-.5)*.5,70+R()*52,9+R()*9,'rgba(255,140,40,.45)');for(const k of [-1,1]){ray(k*(.9+R()*.3),30+R()*16,7,'rgba(255,170,70,.75)');ray(k*(1.7+R()*.3),18+R()*12,6,'rgba(255,150,60,.6)')}
  for(let i=0;i<4;i++)ray((R()-.5)*.24,48+R()*34,6,'rgba(255,235,170,.7)');const q=g.createRadialGradient(36,48,0,36,48,24);q.addColorStop(0,'rgba(255,255,245,1)');q.addColorStop(.4,'rgba(255,220,130,.8)');q.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=q;g.fillRect(0,0,W,Hh);return c}
function glow(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,240,200,1)');q.addColorStop(.25,'rgba(255,170,70,.55)');q.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return c}
function build(){if(SFSPR)return;const o={fire:[],dark:[],grey:[],dust:[],white:[],red:[],muz:[]};for(let i=0;i<3;i++){o.fire.push(cloud(101+i*37,fire,3.2));o.dark.push(cloud(211+i*53,smo([20,17,16],[104,92,82]),2.4))}
  for(let i=0;i<2;i++){o.grey.push(cloud(401+i*71,smo([92,88,84],[196,190,182]),1.7));o.dust.push(cloud(601+i*29,smo([132,104,70],[226,196,150]),1.5));o.white.push(cloud(701+i*43,smo([176,178,184],[250,250,250]),1.2));o.red.push(cloud(811+i*43,smo([112,30,28],[214,96,78]),1.4))}
  for(let i=0;i<4;i++)o.muz.push(flash(911+i*97));o.glow=glow();SFSPR=o}
setTimeout(()=>{try{build()}catch(e){}},1800);
const EX=[];
function blob(img,x,y,z,s,rot,a){const sc=1+PK*z,X=cam.x+(x-cam.x)*sc,Y=cam.y+(y-cam.y)*sc+PTY*z;ctx.globalAlpha=a;ctx.save();ctx.translate(X,Y);ctx.rotate(rot);ctx.drawImage(img,-s,-s,s*2,s*2);ctx.restore()}
const _fx=fxExplosion;
fxExplosion=function(x,y,r){if(LOWD)return _fx.apply(this,arguments);try{if(!isFinite(x)||!isFinite(y))return;build();r=clamp(+r||80,20,400);fxReset();
  fxBooms.push({x,y,r,t:matchT});if(fxBooms.length>8)fxBooms.shift();scorches.push({x,y,r:r*.7,t:matchT,rot:Math.random()*TAU});if(scorches.length>24)scorches.shift();
  const e={x,y,r,t:TIME,f:[],s:[],d:[],k:[]},n=MOBF?.7:1;for(let i=0;i<15*n;i++){const a=Math.random()*TAU,q=Math.sqrt(Math.random());e.f.push({a,q,s:rand(.36,.62),r:Math.random()*TAU,v:rand(-1.4,1.4),z:rand(10,70),i:Math.random()*3|0,l:rand(.5,.85),o:rand(0,.09)})}
  for(let i=0;i<15*n;i++)e.s.push({a:Math.random()*TAU,q:Math.sqrt(Math.random())*.75,s:rand(.4,.72),r:Math.random()*TAU,v:rand(-.5,.5),z:rand(40,135),i:Math.random()*3|0,l:rand(2.1,3.8),o:rand(.08,.4)});
  for(let i=0;i<14*n;i++)e.d.push({a:i/14/n*TAU+rand(-.2,.2),s:rand(.24,.4),r:Math.random()*TAU,i:Math.random()*2|0,q:rand(1.5,2.2)});
  for(let i=0;i<18*n;i++)e.k.push({a:Math.random()*TAU,v:rand(.9,2.6)*r,u:rand(90,240),s:rand(2,5.5),w:rand(-14,14),h:Math.random()<.4});
  EX.push(e);if(EX.length>6)EX.shift();
  for(let i=0;i<16*n&&parts.length<600;i++){const a=Math.random()*TAU,v=rand(.8,2.2)*r*2.8;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rand(.25,.55),m:.55,s:1,c:'#ffe6a0',g:0,spk:1})}
  if(player&&!reduceMotion){const d=Math.hypot(player.x-x,player.y-y),k=clamp(1-d/(r*7+300),0,1);if(k>0)cam.shake=Math.min(.75,cam.shake+.55*k)}}catch(err){}};
const _db=drawBooms;drawBooms=function(){if(LOWD)return _db.apply(this,arguments);for(let i=fxBooms.length-1;i>=0;i--){const g=matchT-fxBooms[i].t;if(g>.98||g<0)fxBooms.splice(i,1)}};
function ground(){for(const e of EX){const g=TIME-e.t;if(g>1.7||!vis(e.x,e.y,e.r*3))continue;const u=1-Math.exp(-g*4.2),a=clamp(1-g/1.7,0,1);ctx.save();for(const p of e.d){const d=e.r*p.q*u;blob(SFSPR.dust[p.i],e.x+Math.cos(p.a)*d,e.y+Math.sin(p.a)*d,0,e.r*p.s*(.6+u),p.r+g*.6,a*a*.75)}
    if(g<.4){ctx.globalCompositeOperation='lighter';blob(SFSPR.glow,e.x,e.y,0,e.r*3.4,0,(1-g/.4)*.8)}ctx.restore()}ctx.globalAlpha=1}
function air(){const nt=stats.tod==='night';for(let i=EX.length-1;i>=0;i--){const e=EX[i],g=TIME-e.t;if(g>4.4||g<0){EX.splice(i,1);continue}if(!vis(e.x,e.y,e.r*3+120))continue;const R=e.r;ctx.save();
    for(const p of e.s){const t=g-p.o;if(t<0||t>p.l)continue;const u=t/p.l,d=R*p.q*(1-Math.exp(-t*5))*(1+u*.35);blob(SFSPR.dark[p.i],e.x+Math.cos(p.a)*d+u*u*46,e.y+Math.sin(p.a)*d-u*12,p.z*(1-Math.exp(-t*1.2)),R*p.s*(.62+u*.95),p.r+t*p.v,(t<.12?t/.12:1)*Math.pow(1-u,1.3)*(nt?.75:.88))}
    for(const p of e.f){const t=g-p.o;if(t<0||t>p.l)continue;const u=t/p.l,d=R*.8*p.q*(1-Math.exp(-t*9));blob(SFSPR.fire[p.i],e.x+Math.cos(p.a)*d,e.y+Math.sin(p.a)*d,p.z*u,R*p.s*(.55+.75*(1-Math.exp(-t*8)))*(1-u*.25),p.r+t*p.v,Math.min(1,(1-u)*1.9))}
    if(g<.32){ctx.globalCompositeOperation='lighter';blob(SFSPR.glow,e.x,e.y,20,R*(1.5+g*3),0,(1-g/.32)*.95);ctx.globalCompositeOperation='source-over'}
    /* débris : montent, retombent, avec leur ombre au sol */
    for(const p of e.k){const T=p.u/210;if(g>T*2)continue;const z=p.u*g-105*g*g*(210/p.u)*(p.u/210),zz=Math.max(0,z),x=e.x+Math.cos(p.a)*p.v*g/(T*2),y=e.y+Math.sin(p.a)*p.v*g/(T*2);ctx.globalAlpha=.3;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(x+zz*.3,y+zz*.35,p.s,p.s*.6,0,0,TAU);ctx.fill();const sc=1+PK*zz;ctx.globalAlpha=1;ctx.save();ctx.translate(cam.x+(x-cam.x)*sc,cam.y+(y-cam.y)*sc+PTY*zz);ctx.rotate(p.w*g);ctx.fillStyle=p.h&&g<.7?'#ffb04a':'#3a2f26';ctx.fillRect(-p.s,-p.s*.6,p.s*2*(1+zz*.004),p.s*1.2*(1+zz*.004));ctx.fillStyle='rgba(255,230,190,.35)';ctx.fillRect(-p.s,-p.s*.6,p.s*2,1);ctx.restore()}
    ctx.restore()}ctx.globalAlpha=1}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{if(SFSPR&&EX.length)ground()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{if(SFSPR&&EX.length)air()}catch(e){}return r}}
/* éclair au bout du canon */
const _m=drawMuzzle;drawMuzzle=function(p){if(LOWD||!SFSPR)return _m.apply(this,arguments);if(p._v==null){p._v=Math.random()*4|0;p._f=Math.random()<.5?-1:1;p._k=rand(.85,1.2)}const k=clamp(p.l/p.m,0,1),L=p.s*6.4*p._k*(.75+.25*k);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.42*k;const G=p.s*8;ctx.drawImage(SFSPR.glow,p.x-G,p.y-G,G*2,G*2);ctx.translate(p.x,p.y);ctx.rotate(p.a||0);ctx.scale(1,p._f);ctx.globalAlpha=Math.min(1,k*1.5);ctx.drawImage(SFSPR.muz[p._v],-L*.21,-L*.3,L,L*.6);ctx.drawImage(SFSPR.muz[p._v],-L*.21,-L*.3,L,L*.6);ctx.restore()};
}
