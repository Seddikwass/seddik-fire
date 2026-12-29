/* ===== v4.12 — Maisons vues de l'intérieur : murs à la chaux d'un seul bloc ; habitants articulés ; objets en haute définition ===== */
{
const EX=k=>e=>{self['__e412'+k]=String(e&&e.stack||e).slice(0,400)},real=()=>stats.realLook!==0&&!LOWD&&!P3.on,mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h||w));return c};
const HH=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return(h^(h>>>16))>>>0};
/* ---------- dessus des murs : une seule image par maison, sans raccords ni grains ---------- */
let LIM=null;const lime=()=>{if(LIM)return LIM;const c=LIM=mk(256),g=c.getContext('2d'),im=g.createImageData(256,256),d=im.data,N=[];let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(const n of[4,9,21,64]){const a=[];for(let i=0;i<n*n;i++)a.push(R());N.push([n,a])}const sm=t=>t*t*(3-2*t);
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){let v=0;N.forEach(([n,a],k)=>{const u=x/256*n,w=y/256*n,i=u|0,j=w|0,p=sm(u-i),q=sm(w-j),A=(a_,b_)=>a[(b_%n)*n+a_%n];v+=((A(i,j)*(1-p)+A(i+1,j)*p)*(1-q)+(A(i,j+1)*(1-p)+A(i+1,j+1)*p)*q-.5)*[.42,.30,.18,.12][k]});const e=v*1.25,o=(y*256+x)*4;d[o]=d[o+1]=d[o+2]=e>0?255:70;d[o+2]=e>0?246:50;d[o+3]=Math.min(255,Math.abs(e)*235)}g.putImageData(im,0,0);return c};
const mix=(h,t,k)=>{const p=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16));let a;try{a=p(h)}catch(e){return h}const b=p(t);if(a.some(isNaN))return h;return'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k))+')'};
const CA=new Map(),PX=()=>(navigator.deviceMemory||4)>=4?2.5:2,M=16;
const list=b=>{const W=[];for(const w of walls)if(w.w>1&&w.x+w.w/2>b.x-2&&w.x+w.w/2<b.x+b.w+2&&w.y+w.h/2>b.y-2&&w.y+w.h/2<b.y+b.h+2)W.push(w);return W};
function bakeW(b,W){const p=PX(),c=mk((b.w+M*2)*p,(b.h+M*2)*p),g=c.getContext('2d'),m=mk(c.width,c.height),q=m.getContext('2d');q.setTransform(p,0,0,p,(M-b.x)*p,(M-b.y)*p);q.fillStyle='#000';for(const w of W)q.fillRect(w.x-.3,w.y-.3,w.w+.6,w.h+.6);
  g.save();g.shadowColor='rgba(16,10,6,.62)';g.shadowBlur=7*p;g.shadowOffsetX=5*p;g.shadowOffsetY=6*p;g.drawImage(m,0,0);g.restore();
  const t=mk(c.width,c.height),h=t.getContext('2d');h.drawImage(m,0,0);h.globalCompositeOperation='source-in';const st=STY[b.st]||STY.house,mil=b.mil||b.st==='mil'||b.st==='port'||b.st==='farm';h.fillStyle=mix(st.wall,mil?'#c9c4b6':'#e6dcc8',mil?.5:.72);h.fillRect(0,0,t.width,t.height);h.globalCompositeOperation='source-atop';h.save();h.scale(p*.62,p*.62);h.fillStyle=h.createPattern(lime(),'repeat');h.fillRect(0,0,t.width/p/.62+1,t.height/p/.62+1);h.restore();
  /* lumière du nord-ouest, ombre du sud-est */const G=h.createLinearGradient(0,0,t.width,t.height);G.addColorStop(0,'rgba(255,248,228,.22)');G.addColorStop(.55,'rgba(255,248,228,0)');G.addColorStop(1,'rgba(40,34,52,.16)');h.fillStyle=G;h.fillRect(0,0,t.width,t.height);
  const edge=(dx,dy,col)=>{const e=mk(c.width,c.height),k=e.getContext('2d');k.drawImage(m,0,0);k.globalCompositeOperation='destination-out';k.drawImage(m,dx*p,dy*p);k.globalCompositeOperation='source-in';k.fillStyle=col;k.fillRect(0,0,e.width,e.height);h.drawImage(e,0,0)};edge(-2,-2.2,'rgba(70,52,40,.34)');edge(1.1,1.1,'rgba(255,253,244,.80)');
  /* petites fissures */h.setTransform(p,0,0,p,(M-b.x)*p,(M-b.y)*p);h.strokeStyle='rgba(88,68,50,.30)';h.lineWidth=.55;for(const w of W){const V=w.h>w.w,L=V?w.h:w.w;for(let i=0;i<L/70;i++){const z=HH(w.x+i*31|0,w.y|0);if(z%5>1)continue;let x=w.x+(V?1:(z%997)/997*w.w),y=w.y+(V?(z%997)/997*w.h:1);h.beginPath();h.moveTo(x,y);for(let k=0;k<4;k++){const r=HH(z%9999+k,k*7);x+=V?2.6:(r%5-2)*1.4;y+=V?(r%5-2)*1.4:2.6;h.lineTo(x,y)}h.stroke()}}
  g.drawImage(t,0,0);return c}
let fr=-1,done=null,ch=0;const own=c=>{if(c._ow===undefined||c._owb!==blds){c._owb=blds;c._ow=bldAt(c.x+c.w/2,c.y+c.h/2)||null}return c._ow};
{const _d=drawSolid;drawSolid=function(c){if(c.k!=='wall'||!real())return _d.apply(this,arguments);const b=own(c);if(!b||!b._rm||b.st==='ksar'&&0)return _d.apply(this,arguments);if(self.SFSHUT&&SFSHUT(c,c.x+c.w/2,c.y+c.h/2))return;if(fr!==SFF){fr=SFF;done=new Set()}if(done.has(b))return;done.add(b);
  try{let e=CA.get(b);const n=walls.length;if(!e||e.n!==n||e.p!==PX()){const W=list(b),s=W.length+':'+W.reduce((a,w)=>a+w.x*3+w.y*7+w.w+w.h,0);if(!e||e.s!==s||e.p!==PX()){e={c:bakeW(b,W),s,p:PX()};if(CA.size>7)CA.delete(CA.keys().next().value);CA.set(b,e)}e.n=n}ctx.drawImage(e.c,b.x-M,b.y-M,b.w+M*2,b.h+M*2)}catch(x){EX('w')(x);return _d.apply(this,arguments)}}}
{const _s=startMatch;startMatch=function(){CA.clear();return _s.apply(this,arguments)}}
self.SF412={CA};
}
