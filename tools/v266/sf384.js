/* ===== v3.84 — Nuit réaliste : lampes torches arrêtées par les murs (ombres projetées), faisceau doux avec poussière, halos de tir, et coupure de courant générale ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const NL=self.SFNL||{FL:{list:[]},fk:()=>0,lampOn:()=>false};
/* ---------- faisceau : dégradé angulaire et radial calculé une fois ---------- */
let CT=null,CW=null,CR=null,HO=null;const HA=.5;
function cone(rgb){const N=256,cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d'),im=g.createImageData(N,N),d=im.data;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=(x+.5)/N,Y=(y+.5)/N-.5,r=Math.hypot(X,Y),a=Math.abs(Math.atan2(Y,X));let k=1-Math.min(1,Math.max(0,(a-.17)/(HA-.19)));k=k*k*(3-2*k);let q=Math.max(0,1-r);q=Math.pow(q,.62)*(r<.05?r/.05:1);const hot=Math.exp(-(a*a)/.012)*.25*(1-r);const i=(y*N+x)*4;d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2];d[i+3]=255*Math.min(1,k*(q+hot))}g.putImageData(im,0,0);return cv}
function halo(){const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.35,'rgba(0,0,0,.72)');q.addColorStop(.7,'rgba(0,0,0,.24)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return cv}
function tex(){if(!CT){CT=cone([0,0,0]);CW=cone([226,238,255]);CR=cone([255,214,150]);HO=halo()}}
/* ---------- murs proches et polygone visible ---------- */
const block=c=>c.t==='r'&&(c.k==='wall'||c.k==='cont'||c.k==='container'||(c.w>90&&c.h>60&&c.k!=='water'));
let RS=[],rk='';function near(x,y,R){const o=[];for(const c of RS)if(c.x<x+R&&c.x+c.w>x-R&&c.y<y+R&&c.y+c.h>y-R&&!(x>c.x&&x<c.x+c.w&&y>c.y&&y<c.y+c.h))o.push(c);return o}
function scan(){const k=(MAP&&MAP.id)+'|'+solids.length;if(k===rk)return;rk=k;RS=solids.filter(block)}
function poly(x,y,R,a0,a1){const L=near(x,y,R),A=[],full=a1-a0>6.2,n=full?56:26;for(let i=0;i<=n;i++)A.push(a0+(a1-a0)*i/n);
  for(const c of L)for(const [px,py] of [[c.x,c.y],[c.x+c.w,c.y],[c.x,c.y+c.h],[c.x+c.w,c.y+c.h]]){if((px-x)**2+(py-y)**2>R*R*1.1)continue;let a=Math.atan2(py-y,px-x);const m=(a0+a1)/2;a+=TAU*Math.round((m-a)/TAU);if(a>a0&&a<a1)A.push(a-.0012,a,a+.0012)}
  A.sort((a,b)=>a-b);const P=[];for(const a of A){const dx=Math.cos(a),dy=Math.sin(a),ix=1/(dx||1e-9),iy=1/(dy||1e-9);let t=R;for(const c of L){let p=(c.x-x)*ix,q=(c.x+c.w-x)*ix;if(p>q){const z=p;p=q;q=z}let r=(c.y-y)*iy,s=(c.y+c.h-y)*iy;if(r>s){const z=r;r=s;s=z}const mn=p>r?p:r,mx=q<s?q:s;if(mx>=mn&&mn>0&&mn<t)t=mn}
    if(t<R)t+=15;P.push([x+dx*t,y+dy*t])}return P}
/* ---------- coupure de courant ---------- */
const BK={at:0,on:0,said:0};
function bk(){if(!BK.on)return 0;const t=matchT-BK.at;if(t<0)return 0;if(t<1.3)return Math.sin(t*38)+Math.sin(t*23)>.1?1:.1;if(t<30)return 1;if(t<31.2)return Math.sin(t*41)>-.1?1:.15;return 0}
function plan(){BK.on=0;BK.said=0;BK.at=stats.tod==='night'?rand(55,130):1e9}
function snd(up){if(!AC||!stats.sound)return;try{const t=AC.currentTime,o=sOut(.5,0);if(up){tone(o,t,.9,'sawtooth',40,120,.18);tone(o,t+.7,.2,'square',240,240,.08)}else{nz(o,t,.25,'highpass',2400,.7,.5);tone(o,t+.1,1.8,'sawtooth',130,28,.4);tone(o,t+.1,1.6,'triangle',220,40,.35)}}catch(e){}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{if(stats.tod==='night'&&player&&player.alive&&!player.inPlane&&!(player.air>0)){if(!BK.on&&!BK.said&&matchT>=BK.at){BK.on=1;BK.said=1;BK.at=matchT;snd(0);sysFeed('⚡ '+SL('Coupure de courant ! L\'île est dans le noir','Power cut! The island goes dark','انقطع الضوء! الجزيرة في الظلام'),4.5,'alert');buzz([40,60,120])}
    if(BK.on&&matchT-BK.at>31.3){BK.on=0;snd(1);sysFeed('💡 '+SL('Le courant est revenu','The power is back','رجع الضوء'),3)}}}catch(e){self.__e384=String(e)}return r}}
{const _s=startMatch;startMatch=function(){const r=_s.apply(this,arguments);try{plan();rk=''}catch(e){}return r}}
/* dans le noir complet, les ennemis te repèrent aussi de moins loin, sauf si tu tires */
{const _c=canSee;canSee=function(b,o,q){if(BK.on&&stats.tod==='night'&&q>300*300&&o.firedT<=0&&!o.veh)return false;return _c.apply(this,arguments)}}
self.sfT384={BK,cut(){BK.at=matchT;BK.on=1;BK.said=1},poly,off(){BK.on=0}};
/* ---------- rendu ---------- */
drawNight=function(toS,z){tex();scan();const S=LOWD?5:3,w=Math.ceil(VW/S),h=Math.ceil(VH/S);
  if(!NCV){NCV=document.createElement('canvas');NCX=NCV.getContext('2d')}if(NCV.width!==w||NCV.height!==h){NCV.width=w;NCV.height=h}
  const c=NCX,p=player,fly=!p||p.inPlane||p.air>0,B=fly?0:bk(),FL=NL.FL,TB=[];self.sfBK=B;
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,w,h);c.fillStyle=fly?'rgba(4,8,22,.5)':'rgba(3,6,18,'+(.83+.13*B)+')';c.fillRect(0,0,w,h);
  const clip=(g,P,k)=>{g.beginPath();P.forEach((q,i)=>{const s=toS(q[0],q[1]);i?g.lineTo(s[0]/k,s[1]/k):g.moveTo(s[0]/k,s[1]/k)});g.closePath();g.clip()};
  if(!fly){c.globalCompositeOperation='destination-out';
    const hole=(wx,wy,r,a)=>{const q=toS(wx,wy),x=q[0]/S,y=q[1]/S,R=r*z/S;if(x<-R||y<-R||x>w+R||y>h+R)return;c.globalAlpha=a;c.drawImage(HO,x-R,y-R,2*R,2*R)};
    const shad=(wx,wy,r,a)=>{const q=toS(wx,wy),x=q[0]/S,y=q[1]/S,R=r*z/S;if(x<-R||y<-R||x>w+R||y>h+R)return;if(LOWD)return hole(wx,wy,r,a);c.save();clip(c,poly(wx,wy,r,-Math.PI,Math.PI),S);c.globalAlpha=a;c.drawImage(HO,x-R,y-R,2*R,2*R);c.restore()};
    const beam=(e,L,a,col)=>{const mx=e.x+Math.cos(e.angle)*16,my=e.y+Math.sin(e.angle)*16,q=toS(mx,my),l=L*z;if(q[0]<-l||q[1]<-l||q[0]>VW+l||q[1]>VH+l)return;let bx=mx,by=my;const wl=RS.length&&near(e.x,e.y,20).length;if(wl){bx=e.x;by=e.y}const P=poly(bx,by,L,e.angle-HA,e.angle+HA);P.unshift([bx,by]);const s=toS(bx,by);c.save();clip(c,P,S);c.globalAlpha=a;c.translate(s[0]/S,s[1]/S);c.rotate(e.angle+CAMROT);c.drawImage(CT,0,-l/S/2,l/S,l/S);c.restore();TB.push([P,s,l,e.angle+CAMROT,col,bx,by,L])};
    if(!p.alive)hole(p.x,p.y,420,.93);else{hole(p.x,p.y,120,.72);shad(p.x,p.y,300,.86);if(!p.veh)beam(p,720,1,0)}
    let n=0;for(const e of ents){if(e===p||!e.alive||e.inPlane||e.air>0)continue;if(e.firedT>1.02)shad(e.x,e.y,250,.92);else if(p.team&&e.team===p.team)hole(e.x,e.y,120,.6);if(NL.lampOn(e)&&n<7&&vis(e.x,e.y,420)){n++;beam(e,440,.8,1);hole(e.x,e.y,46,.5)}}
    if(p.firedT>1.02)shad(p.x+Math.cos(p.angle)*30,p.y+Math.sin(p.angle)*30,330,.8);
    for(const v of vehs)if(v.alive&&v.drv&&vis(v.x,v.y,600)){beam({x:v.x+Math.cos(v.a)*v.L*.45,y:v.y+Math.sin(v.a)*v.L*.45,angle:v.a},700,.97,1);hole(v.x,v.y,150,.7)}
    if(!LOWD&&B<1)for(const l of LAMPS)hole(l.x,l.y,215,.82*(1-B));
    for(const f of fires)hole(f.x,f.y,f.r*2.4*(.95+.05*Math.sin(TIME*13+f.x)),.9);
    for(const b of fxBooms)if(TIME-b.t<.6||matchT-b.t<.6)hole(b.x,b.y,b.r*3,.95);
    for(const d of drops)hole(d.x,d.y,170,.55);
    for(const f of FL.list){const k=NL.fk(f);if(k>0)hole(f.x,f.y-f.h*.3,620*k,.92*Math.min(1,k*1.4))}}
  c.globalAlpha=1;ctx.drawImage(NCV,0,0,VW,VH);if(fly)return;
  ctx.fillStyle='rgba(40,70,140,'+(.07*(1-B))+')';ctx.fillRect(0,0,VW,VH);
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const [P,s,l,a,col,bx,by,L] of TB){ctx.save();clip(ctx,P,1);ctx.save();ctx.translate(s[0],s[1]);ctx.rotate(a);ctx.globalAlpha=col?.26:.17+.05*B;ctx.drawImage(col?CR:CW,0,-l/2,l,l);ctx.restore();
    /* poussière dans le faisceau */
    if(!LOWD&&!col&&!reduceMotion){ctx.fillStyle='#e8f2ff';for(let i=0;i<30;i++){const X=Math.floor(bx/300)*300+((i*97.3+TIME*9)%600)-150,Y=Math.floor(by/300)*300+((i*173.7+Math.sin(TIME*.5+i)*14)%600)-150,d=Math.hypot(X-bx,Y-by);if(d>L*.75||d<30)continue;let da=Math.atan2(Y-by,X-bx)-(a-CAMROT);da-=TAU*Math.round(da/TAU);if(Math.abs(da)>.34)continue;const q=toS(X,Y);ctx.globalAlpha=(.5+.4*Math.sin(TIME*2+i))*(1-d/L)*.7;ctx.beginPath();ctx.arc(q[0],q[1],.8+(i%3)*.5,0,TAU);ctx.fill()}}
    ctx.restore()}
  ctx.globalAlpha=1;for(const f of FL.list){const k=NL.fk(f);if(k<=0)continue;const q=toS(f.x,f.y-f.h*.3),R=560*z*k,fl=.85+.15*Math.sin(TIME*23+f.x);const g=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],R);g.addColorStop(0,'rgba(255,90,60,'+(.22*fl).toFixed(3)+')');g.addColorStop(1,'rgba(255,60,40,0)');ctx.fillStyle=g;ctx.fillRect(q[0]-R,q[1]-R,2*R,2*R)}
  ctx.restore()}
}
