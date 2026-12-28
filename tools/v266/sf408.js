/* ===== v4.08 — Images haute définition des personnages (accueil, choix, fin de partie) + la vie dans les maisons (télé, kanoun, café fumant, chat, radio) ===== */
{
const EX=k=>e=>{self['__e408'+k]=String(e&&e.stack||e).slice(0,400)},SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* ---------- 1. LE HÉROS EN HAUTE DÉFINITION ---------- */
const HI={id:'',im:null,k:0,a:0,t:0,seen:0};
const W=880,H=1320;
/* renvoie true si l'image HD a été dessinée à la place du plateau tournant */
self.SFHDD=(TT,w)=>{try{const c=w.querySelector('canvas');if(HI.id!==TT.id){HI.id=TT.id;HI.k=0;HI.a=0;const im=new Image(),id=TT.id;im.decoding='async';im.onload=()=>{const go=()=>{if(HI.id===id){HI.im=im;HI.k=1;HI.seen=performance.now()}};im.decode?im.decode().then(go,go):go()};im.src='assets/mixamo/'+id+'_hd.webp'}
  TT.hd=HI.k;const n=performance.now();if(!HI.k||!TT.auto){if(c.width!==320){c.width=320;c.height=480}HI.a=0;return false}
  if(n-HI.t<(HI.a<1?30:95))return true;const dt=Math.min(.1,(n-HI.t)/1000);HI.t=n;HI.a=Math.min(1,HI.a+dt*4);if(c.width!==W){c.width=W;c.height=H}
  const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.imageSmoothingQuality='high';
  const s=g.createRadialGradient(440,0,8,440,0,270);s.addColorStop(0,'rgba(20,8,4,.66)');s.addColorStop(.55,'rgba(20,8,4,.3)');s.addColorStop(1,'rgba(20,8,4,0)');g.save();g.translate(0,1276);g.scale(1,.15);g.fillStyle=s;g.beginPath();g.arc(440,0,270,0,Math.PI*2);g.fill();g.restore();
  /* respiration : le buste se soulève à peine, les pieds ne bougent pas */const b=Math.sin(n/1150)*.0032,x=Math.sin(n/2300)*1.6;g.globalAlpha=.35+.65*HI.a;const Y=560;g.drawImage(HI.im,0,Y,W,H-Y,0,Y,W,H-Y);g.drawImage(HI.im,0,0,W,Y,-W*b*.35+x*0,-Y*b,W*(1+b*.7),Y*(1+b)+.6);g.globalAlpha=1;
  /* lumière du soir qui glisse sur la tenue */const q=(n/7200)%1,L=-300+q*1500;g.globalCompositeOperation='source-atop';const l=g.createLinearGradient(L,0,L+260,160);l.addColorStop(0,'rgba(255,236,196,0)');l.addColorStop(.5,'rgba(255,236,196,.13)');l.addColorStop(1,'rgba(255,236,196,0)');g.fillStyle=l;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';return true}catch(e){EX('h')(e);return false}};
/* ---------- 2. LA VIE DANS LES MAISONS ---------- */
let pet=new WeakMap(),nP=0;
const glow=(x,y,r,c,a)=>{const q=ctx.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,c+a+')');q.addColorStop(1,c+'0)');ctx.fillStyle=q;ctx.fillRect(x-r,y-r,r*2,r*2)};
const steam=(x,y,k,n,h)=>{for(let i=0;i<n;i++){const t=((TIME*.42+i/n+k*.13)%1),a=(1-t)*Math.min(1,t*5)*.30;ctx.fillStyle='rgba(255,252,244,'+a.toFixed(3)+')';ctx.beginPath();ctx.arc(x+Math.sin(TIME*1.7+i*2.1+k)*3.2*t+(i-n/2)*1.1,y-t*h,1.4+t*4.2,0,TAU);ctx.fill()}};
function vie(){if(game.mode!=='play'&&game.mode!=='paused'||!player)return;const b=bldAt(player.x,player.y);if(!b||!b._fu||!b._rm||stats.realLook===0)return;const S7=self.SF407,me=S7.rat(b,player.x,player.y),nt=stats.tod==='night';ctx.save();
  for(const z of b._fu){const x=z.x,y=z.y,k=(z.x*7+z.y*3)|0;
    if(z.n==='tele'){const f=.5+.5*Math.sin(TIME*9+Math.sin(TIME*3.1)*4),dx=z.q===1?16:z.q===3?-16:0,dy=z.q===2?-14:z.q&1?0:14;ctx.globalCompositeOperation='lighter';glow(x+dx,y+dy,nt?70:46,f>.5?'rgba(110,170,255,':'rgba(150,140,255,',(nt?.26:.13)*(.6+.4*f));ctx.globalCompositeOperation='source-over'}
    else if(z.n==='kano'){const f=.75+.25*Math.sin(TIME*7+k);ctx.globalCompositeOperation='lighter';glow(x-5,y,nt?52:34,'rgba(255,120,40,',(nt?.42:.26)*f);ctx.globalCompositeOperation='source-over';steam(x-1,y-11,k,5,24)}
    else if(z.n==='cuis')steam(x+(z.q===0?17:z.q===2?-17:0),y+(z.q&1?(z.q===1?17:-17):-14),k,4,26);
    else if(z.n==='cfco')steam(x+(z.q===0?-17:z.q===2?17:0),y+(z.q&1?(z.q===1?-17:17):-12),k,5,26);
    else if(z.n==='cfta'||z.n==='cftb')steam(x+4,y-8,k,2,13);
    else if(z.n==='four'){const f=.7+.3*Math.sin(TIME*6+k);ctx.globalCompositeOperation='lighter';glow(x+(z.q===1?20:z.q===3?-20:0),y+(z.q===0?16:0),50,'rgba(255,130,40,',.34*f);ctx.globalCompositeOperation='source-over'}
    else if(z.n==='chic'){const t=(TIME*.3+k%7*.1)%1;ctx.fillStyle='rgba(235,238,240,'+(.2*(1-t)).toFixed(3)+')';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x+4+Math.sin(TIME+i*2)*5*t+i*2,y-9-t*22-i*3,3+t*7,0,TAU);ctx.fill()}}
    else if(z.n==='lampe'){}
    else if(z.n==='chat'){/* il dort : petit souffle, et ronronne quand on passe */const d=Math.hypot(player.x-x,player.y-y),u=.5+.5*Math.sin(TIME*2.2+k);ctx.fillStyle='rgba(255,240,210,'+(.05*u).toFixed(3)+')';ctx.beginPath();ctx.ellipse(x,y,6+u,5+u*.8,0,0,TAU);ctx.fill();const p=pet.get(z);if(!p&&d<34&&!player.veh&&(player.firedT||9)>1){pet.set(z,TIME);nP++;try{addXp(5);for(let i=0;i<5;i++)setTimeout(()=>blip(62+i%2*9,.12,.07,'triangle'),i*130);sysFeed('🐈 '+SL('Le chat de la maison ronronne · +5 XP','The house cat purrs · +5 XP','قطوس الدار يخرخر · +5 XP'),2.4,'gold')}catch(e){}}
      if(p&&TIME-p<3){const t=(TIME-p)/3;ctx.globalAlpha=1-t;ctx.font='700 '+(8+t*4)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.fillStyle='#ff6a7a';ctx.fillText('♥',x+Math.sin(t*9)*4,y-10-t*20);ctx.globalAlpha=1}else if(!p||TIME-p>4){const t=(TIME*.35+k%5*.2)%1;ctx.globalAlpha=(1-t)*.8;ctx.font='700 '+(6+t*4)+'px system-ui,sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('z',x+7+t*6,y-7-t*14);ctx.globalAlpha=1}}
    else if(z.n==='comm'&&k%3===0&&me===S7.rat(b,x,y)){/* la radio joue */const t=(TIME*.45+k%9*.1)%1;ctx.globalAlpha=(1-t)*.75;ctx.font='700 9px system-ui,sans-serif';ctx.fillStyle='#ffe2a0';ctx.textAlign='center';ctx.fillText(k&1?'♪':'♫',x+Math.sin(t*7)*6,y-12-t*22);ctx.globalAlpha=1}}
  /* poussière dorée dans la lumière du jour */if(!nt&&!LOWD){ctx.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const h=(i*73+((b.x*3)|0))%997/997,v=(i*191+((b.y*5)|0))%991/991,x=b.x+16+((h+TIME*.008*(1+i%3))%1)*(b.w-32),y=b.y+16+((v+Math.sin(TIME*.3+i)*.03+1)%1)*(b.h-32);ctx.fillStyle='rgba(255,226,160,'+(.16+.14*Math.sin(TIME*1.3+i*2)).toFixed(3)+')';ctx.beginPath();ctx.arc(x,y,.9+(i%3)*.35,0,TAU);ctx.fill()}ctx.globalCompositeOperation='source-over'}
  ctx.restore()}
{const _d=drawBlood;drawBlood=function(){const r=_d.apply(this,arguments);try{vie()}catch(e){ctx.restore();EX('v')(e)}return r}}
{const _s=startMatch;startMatch=function(){pet=new WeakMap();nP=0;return _s.apply(this,arguments)}}
self.SF408={HI,nP:()=>nP};
}
