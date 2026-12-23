/* ===== v3.85 — Nouveaux soldats (Blender + clips Mixamo) : jambes et buste indépendants, pieds verrouillés au sol, arme 3D tenue à deux mains, tir et rechargement en courant ===== */
{
const GM={"m9":[0,0,195,114,41.0,65.0],"m1911":[197,0,202,114,41.0,65.0],"pm":[401,0,181,114,41.0,65.0],"uzi":[584,0,282,131,141.4,64.5],"mp5":[0,133,407,114,170.2,59.9],"m870":[409,133,484,89,171.4,52.9],"spas":[0,249,488,103,170.2,57.3],"ak":[490,249,498,119,171.3,57.9],"m4":[0,370,490,121,170.2,66.6],"m16":[492,370,519,111,171.4,64.3],"sks":[0,493,503,89,171.3,56.7],"kar":[0,584,520,112,172.5,78.0],"m24":[0,698,559,116,172.5,77.9],"mirage":[0,816,554,116,172.5,78.0],"aigle":[0,934,598,119,172.5,77.8],"awm":[0,1055,584,116,172.5,77.9],"lg":[586,1055,417,120,171.3,66.9],"arc":[0,1177,507,355,171.3,191.2]},GI=new Image();let gok=false;GI.onload=()=>{gok=true};GI.src='assets/props/gtop.webp';
const SETS=new Map(),PPM=48*.86*1.3*1.12;/* unités du monde par mètre pour pSize=1 */
function load(id){let s=SETS.get(id);if(s)return s;s={id,ok:false,im:[],cut:new Map()};SETS.set(id,s);fetch('assets/mixamo/'+id+'_a.json').then(r=>r.json()).then(m=>{s.meta=m;let n=0;for(let k=0;k<m.sheets;k++){const im=new Image();im.onload=()=>{const fin=b=>{s.im[k]=b;if(++n===m.sheets){s.ok=true;self.SFNS=1}};if(self.createImageBitmap)createImageBitmap(im).then(fin,()=>fin(im));else fin(im)};im.onerror=()=>console.warn('planche',id,k);im.src='assets/mixamo/'+id+'_a'+(k+1)+'.webp'}}).catch(()=>{console.warn('soldat introuvable',id);setTimeout(()=>{if(!s.ok)SETS.delete(id)},8000)});return s}
self.SFSETS={SETS,load,setOf:e=>setOf(e),tnOf:(e,s)=>tnOf(e,s),cut:(s,A,f,t)=>cut(s,A,f,t),tint:(im,x,y,C,t)=>tint(im,x,y,C,t),blit:(c,i,h,r)=>blit(c,i,h,r),gunAt:(c,e,G,w,l)=>gunAt(c,e,G,w,l)};
/* tenues des adversaires : bleu, olive, sable, noir */
const TN=[null,['color','#6e6b52',.92,'#c2bb95'],['color','#8f7658',.9,'#d8bd90'],['color','#5c6068',.9,'#7c808a'],['color','#71594a',.9,'#b08a72']];
const hs=e=>{if(e._qh==null){let h=7;for(const c of String(e.name||''))h=(h*31+c.charCodeAt(0))|0;e._qh=(h>>>0)}return e._qh};
function tint(im,sx,sy,C,tn){const c=document.createElement('canvas');c.width=c.height=C;const g=c.getContext('2d');g.drawImage(im,sx,sy,C,C,0,0,C,C);const T=TN[tn];if(T){g.globalCompositeOperation=T[0];g.globalAlpha=T[2];g.fillStyle=T[1];g.fillRect(0,0,C,C);g.globalAlpha=1;g.globalCompositeOperation='multiply';g.fillStyle=T[3];g.fillRect(0,0,C,C);g.globalCompositeOperation='destination-in';g.drawImage(im,sx,sy,C,C,0,0,C,C)}return c}
function cut(s,A,f,tn){const key=(A.i+f)*8+tn;let c=s.cut.get(key);if(c)return c;const m=s.meta,C=m.cell,i=A.i+f,q=i%m.per,im=s.im[(i/m.per)|0];c=document.createElement('canvas');c.width=c.height=C;const g=c.getContext('2d'),sx=(q%m.k)*C,sy=((q/m.k)|0)*C;g.drawImage(im,sx,sy,C,C,0,0,C,C);const T=TN[tn];if(T){g.globalCompositeOperation=T[0];g.globalAlpha=T[2];g.fillStyle=T[1];g.fillRect(0,0,C,C);g.globalAlpha=1;g.globalCompositeOperation='multiply';g.fillStyle=T[3];g.fillRect(0,0,C,C);g.globalCompositeOperation='destination-in';g.drawImage(im,sx,sy,C,C,0,0,C,C)}if(s.cut.size>900)s.cut.clear();s.cut.set(key,c);return c}
const setOf=e=>{if(e===player&&self.SFCH&&self.SFCH.id){const s=load(self.SFCH.id);if(s.ok)return s}if(e._boss&&self.SFBH&&SFBH()){const s=load(SFBH());if(s.ok)return s}const b=load(botSet(e));return b.ok?b:(load('swat').ok?load('swat'):null)};
const botSet=e=>{if(MOBF||LOWD||!Q.hi)return'swat';const h=hs(e)%7;return h===2?'ch24':h===5?'heraklios':'swat'};
const tnOf=(e,s)=>e===player&&s.id!=='swat'?0:s.id!=='swat'?0:e===player?0:hs(e)%5;
const w1=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* ---------- choix de l'animation ---------- */
function full(e,A,mv){const n=(k,q)=>[k,Math.min(A[k].n-1,Math.max(0,Math.floor(q*A[k].n)))],lp=(k,t)=>[k,Math.floor((((t/A[k].dur)%1+1)%1)*A[k].n)];
  if(e===player&&e.alive&&endAt&&!e.veh&&oneTeam())return lp('dance',TIME);
  if(e.landT!=null&&!e._swim){const q=(matchT-e.landT)/.6;if(q>=0&&q<1)return n('land',q)}
  if(e.mel&&e.mwT!=null){const ma=MXMEL[e.mel];if(ma&&A[ma]){const q=(matchT-e.mwT)/mxMelDur(e);if(q>=0&&q<1)return n(ma,q)}}
  if(e.kkT!=null){const q=(matchT-e.kkT)/.46;if(q>=0&&q<1)return n('kick',q)}
  if(e._swim)return lp('swim',TIME*(mv?1.1:.55)+(e.x||0)*.0007);
  if(e.using&&!mv)return lp('kneel',TIME);
  if(e.bushed&&!mv&&!e.reloadT&&(e.thrT==null||matchT-e.thrT>1))return lp('prone',TIME);return null}
function track(e){const t=TIME;if(e._qt==null||t<e._qt||t-e._qt>.4){e._qt=t;e._qx=e.x;e._qy=e.y;e._qv=[0,0];e._la=e.angle;e._lp=e._lp||0;e._ld=0;return}const dt=t-e._qt;if(dt<.004)return;const dx=e.x-e._qx,dy=e.y-e._qy,d=Math.hypot(dx,dy);e._qt=t;e._qx=e.x;e._qy=e.y;const k=1-Math.exp(-dt*14),V=e._qv;if(d<60){V[0]+=(dx/dt-V[0])*k;V[1]+=(dy/dt-V[1])*k;e._ld=d}else e._ld=0;e._qd=dt}
const DM={L_side:.806,L_walk:1.25,L_run:1.95,L_sprint:2.5,L_walkB:1.15};
function legs(e,A,PS){const V=e._qv,sp=Math.hypot(V[0],V[1]),dt=e._qd||.016,mv=sp>(e._mv?16:28);e._mv=mv;let an='L_stand',f=0;const M=PPM*PS;
  if(mv){let r=w1(Math.atan2(V[1],V[0])-e.angle);const ar=Math.abs(r);e._sd=!!A.L_side&&!e._spr&&!(e._ldr>0)&&ar>(e._sd?.8:1.02)&&ar<(e._sd?2.35:2.12);if(e._sd){const sg=r>0?1:-1,want=e.angle+clamp(w1(r-sg*Math.PI/2),-.6,.6);e._bk=false;e._la+=w1(want-e._la)*(1-Math.exp(-dt*15));const D=DM.L_side*Math.max(1,sp/M/2.1);e._lp=(e._lp+sg*e._ld/(D*M)+10)%1;e._tn=0;return['L_side',Math.floor(e._lp*A.L_side.n)%A.L_side.n,w1(e._la-e.angle),mv,sp/M]}const lim=e._bk?1.45:1.85;e._bk=Math.abs(r)>lim;if(e._bk)r=w1(r+Math.PI);const want=e.angle+r;e._la+=w1(want-e._la)*(1-Math.exp(-dt*13));an=e._bk?'L_walkB':e._spr&&sp>120?'L_sprint':sp/M<1.15?'L_walk':'L_run';if(e._bk&&sp/M>1.6)an='L_run';
    const D=DM[an]*Math.max(1,sp/M/(an==='L_walk'?1.5:an==='L_sprint'?4.2:3.6));e._lp=(e._lp+(e._bk&&an==='L_run'?-1:1)*e._ld/(D*M)+10)%1;f=Math.floor(e._lp*A[an].n)%A[an].n;e._tn=0}
  else{const q=w1(e.angle-e._la);if(Math.abs(q)>.62)e._tn=1;if(e._tn){e._la+=q*(1-Math.exp(-dt*11));if(Math.abs(q)<.06)e._tn=0;else if(Math.abs(q)>.2){e._lp=(e._lp+dt*1.6)%1;an='L_walk';f=Math.floor((.22+.16*Math.sin(e._lp*TAU))*A.L_walk.n)%A.L_walk.n}}}
  return[an,f,w1(e._la-e.angle),mv,sp/M]}
function top(e,A,L){const mv=L[3],w=curW(e),W=w&&WEAP[w.type];if(A.U_hit&&e._hitT!=null&&!(e.reloadT>0)){const q=(matchT-e._hitT)/.34;if(q>=0&&q<1)return['U_hit',Math.floor(q*A.U_hit.n),0]}if(e.thrT!=null){const q=(matchT-e.thrT)/.95;if(q>=0&&q<1)return['U_toss',Math.floor(q*A.U_toss.n),0]}
  if(e.reloadT>0){const q=clamp(1-e.reloadT/(e.reloadTot||1),0,.999);return['U_reload',Math.floor(q*A.U_reload.n),0]}
  if(W&&(e.firedT||0)>.3){const s=Math.max(0,W.rate-(e.fireCd||0)),q=s/.17;if(q<1&&e.fireCd>0)return['U_fire',Math.min(A.U_fire.n-1,Math.floor(q*A.U_fire.n)),1]}
  if(mv){const an=L[0]==='L_side'?(L[4]>1.5?'U_run':'U_walk'):L[0]==='L_sprint'&&!((e.firedT||0)>0)?'U_sprint':L[0]==='L_run'?'U_run':'U_walk';return[an,Math.floor(e._lp*A[an].n)%A[an].n,0]}
  return['U_idle',Math.floor((((TIME+(hs(e)%97)*.05)/A.U_idle.dur)%1)*A.U_idle.n),0]}
/* ---------- dessin ---------- */
const GT={};function gun(k,l){const id=k+l;if(GT[id])return GT[id];const r=GM[k];if(!r||!gok)return null;const c=document.createElement('canvas');c.width=r[2];c.height=r[3];const g=c.getContext('2d');g.drawImage(GI,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);
  if(l){g.globalCompositeOperation='source-atop';const q=g.createLinearGradient(0,0,r[2],r[3]*.6),P=l>2?self.SFGP[l]:l===2?['#8a5408','#ffd76a','#c98a18','#fff2b8','#c07c10','#ffcf4a']:['#12305c','#4fa8ff','#1a4a8c','#9fdcff','#1c4f96','#5ab4ff'];P.forEach((x,i)=>q.addColorStop(i/5,x));g.globalAlpha=.6;g.fillStyle=q;g.fillRect(0,0,r[2],r[3])}return GT[id]=c}
const US=.213*.48/1.15;/* px de l'image de l'arme -> unités du soldat (48 par mètre) */
function blit(c,im,h,rot){if(rot){c.save();c.rotate(rot)}c.drawImage(im,-h,-h,h*2,h*2);if(rot)c.restore()}
function gunAt(c,e,G,w,lev){const W=WEAP[w.type],pis=W.cls==='p',im=gun(w.type,lev);if(!im)return;const r=GM[w.type],n=Math.hypot(G[2],G[3])||1,a=Math.atan2(G[3],G[2]);let x=G[0]+1.6*G[2]-1.9*G[3],y=G[1]+1.6*G[3]+1.9*G[2];if(pis){x+=G[2]*11;y+=G[3]*11}c.save();c.translate(x,y);c.rotate(a);c.scale(US*Math.max(.45,n),US);c.drawImage(im,-r[4],-r[5]);c.restore();e._mz=[x+Math.cos(a)*(r[2]-r[4]-9)*US*n,y+Math.sin(a)*(r[2]-r[4]-9)*US*n]}
function draw(c,e,s){const A=s.meta.anims,tn=tnOf(e,s),PS=clamp(+stats.pSize||1.25,.8,1.8);track(e);const w=curW(e),lev=e===player&&(self.SFEV|0)||(self.SFGL?SFGL(s.id):0),mv0=Math.hypot(e._qv[0],e._qv[1])>28;c.save();c.scale(SV*MXK,SV*MXK);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  const F=full(e,A,mv0);
  if(F){const [an,f]=F,B=A[an];e._mxA=an;e._mxF=f;e._la=e.angle;let im=cut(s,B,f,tn);
    if(an==='swim'){const t=TIME*2.2+(e.x||0)*.01;c.save();c.strokeStyle='rgba(235,250,255,.55)';c.lineWidth=1.6;for(let i=0;i<2;i++){const ph=(t*.5+i*.5)%1;c.globalAlpha=(1-ph)*.7;c.beginPath();c.ellipse(-2,0,16+ph*17,13+ph*13,0,0,TAU);c.stroke()}c.restore();blit(c,im,B.half);c.save();c.globalAlpha=.42;c.fillStyle='#2f86a8';c.beginPath();c.ellipse(-20,0,20,9,0,0,TAU);c.fill();c.restore()}
    else blit(c,im,B.half);if(B.g&&w&&WEAP[w.type]&&an!=='swim')gunAt(c,e,B.g[f],w,lev);c.restore();return true}
  const L=legs(e,A,PS),U=top(e,A,L),LB=A[L[0]],UB=A[U[0]],f=Math.min(U[1],UB.n-1);e._mxA=U[0];e._mxF=f;
  c.save();c.globalAlpha*=.28;c.fillStyle='#0c0804';c.beginPath();c.ellipse(2.5,3,13,15,0,0,TAU);c.fill();c.restore();
  blit(c,cut(s,LB,L[1],tn),LB.half,L[2]);
  const tw=L[3]?clamp(L[2]*.16,-.2,.2):0;if(tw)c.rotate(tw);
  /* fondu court entre deux gestes (course vers visée, etc.) */
  if(e._ua!==U[0]){if(e._ua&&U[0]!=='U_fire'&&e._ua!=='U_fire')e._up={a:e._ua,f:e._uf,t:TIME};e._ua=U[0]}e._uf=f;const pv=e._up&&TIME-e._up.t<.13?e._up:null,k=pv?(TIME-pv.t)/.13:1;
  const im=cut(s,UB,f,tn);if(pv&&A[pv.a]){blit(c,cut(s,A[pv.a],Math.min(pv.f,A[pv.a].n-1),tn),A[pv.a].half);const ga=c.globalAlpha;c.globalAlpha=ga*k;blit(c,im,UB.half);c.globalAlpha=ga}else blit(c,im,UB.half);
  let G=UB.g&&UB.g[f];if(G&&w&&WEAP[w.type]){if(pv&&A[pv.a]&&A[pv.a].g){const P=A[pv.a].g[Math.min(pv.f,A[pv.a].n-1)];if(P)G=G.map((v,i)=>P[i]+(v-P[i])*k)}gunAt(c,e,G,w,lev);
    const H=UB.hd[f];c.save();c.beginPath();c.arc(H[0],H[1],6.1,0,TAU);c.clip();blit(c,im,UB.half);c.restore()}
  c.restore();return true}
{const _o=sfMxDraw;sfMxDraw=function(c,e){const sk=e.sk||SOLDIERS[1];if(!stats.noMx&&!sk.cape&&!e.inPlane&&!(e.air>0)){const s=setOf(e);if(s){e._swim=isWater(e.x,e.y)&&!e.veh;try{const r=draw(c,e,s);if(r){if(e.mel&&!curW(e)&&MELEE[e.mel]){const m=MX.meta;MX.meta=s.meta;try{mxMelee(c,e)}catch(x){}finally{MX.meta=m}}return true}}catch(x){self.__e385=String(x&&x.stack||x).slice(0,400)}}}return _o.apply(this,arguments)}}
mxOn=function(){return!stats.noMx&&(load('swat').ok||MX.ok)};
/* ---------- corps à terre ---------- */
const DKM={death:'death',dying:'deathR',deathHF:'death',deathR:'deathR',deathBk:'deathBk',deathHB:'deathBk'};
{const _k=kill;kill=function(t){const n=corpses.length,s=t&&setOf(t),tn=s?tnOf(t,s):0;const r=_k.apply(this,arguments);try{const k=corpses[corpses.length-1];if(s&&k&&corpses.length>0&&k.x===t.x&&k.y===t.y&&!k._s){k._s=s;k._tn=tn}}catch(x){}return r}}
{const _c=drawCorpse;drawCorpse=function(k){const s=k._s||(!(k.sk&&k.sk.cape)&&!stats.noMx&&load('swat').ok?load('swat'):null);if(!s||!s.ok||k.sk&&k.sk.cape)return _c.apply(this,arguments);const age=matchT-k.t,al=age>22?Math.max(0,1-(age-22)/8):1;if(al<=0)return;const A=s.meta.anims[DKM[k.dk]||'death'],q=age/(A.dur*.62),f=Math.min(A.n-1,Math.floor(q*A.n));
  ctx.save();ctx.translate(k.x,k.y);ctx.rotate(k.a);if(k.fl)ctx.scale(1,-1);const z=clamp(+stats.pSize||1.25,.8,1.8)*VSC*SV*MXK;ctx.scale(z,z);ctx.globalAlpha=al;if(q>.75){const g=Math.min(1,(q-.75)*.6);ctx.globalAlpha=al*.4*g;ctx.fillStyle='#4a120c';ctx.beginPath();ctx.ellipse(12,3,17*g+4,12*g+3,.3,0,TAU);ctx.fill();ctx.globalAlpha=al}else{ctx.globalAlpha=al*.25;ctx.fillStyle='#0c0804';ctx.beginPath();ctx.ellipse(3,4,15,15,0,0,TAU);ctx.fill();ctx.globalAlpha=al}
  ctx.imageSmoothingQuality='high';blit(ctx,cut(s,A,f,k._tn||0),A.half);ctx.restore()}}
/* ---------- en parachute : même soldat que sur l'île ---------- */
{const _b=drawBody;drawBody=function(c,e){if(c===ctx&&e&&e.air>0&&!e.inPlane&&!stats.noMx&&!(e.sk&&e.sk.cape)){const s=setOf(e);if(s){const A=s.meta.anims.swim,f=Math.floor(((TIME*.35+(hs(e)%9)*.1)%1)*A.n);c.save();const z=1.12*SV*MXK;c.scale(z,z);blit(c,cut(s,A,f,tnOf(e,s)),A.half);c.restore();return}}return _b.apply(this,arguments)}}
/* ---------- la flamme sort du canon, pas du corps ---------- */
{const _f=tryFire;tryFire=function(e){const n=parts.length;const r=_f.apply(this,arguments);try{if(e._mz&&e._ua&&parts.length>n){const z=clamp(+stats.pSize||1.25,.8,1.8)*VSC*SV*MXK,a=e.angle,ca=Math.cos(a),sa=Math.sin(a),x=e.x+(e._mz[0]*ca-e._mz[1]*sa)*z,y=e.y+(e._mz[0]*sa+e._mz[1]*ca)*z;for(let i=n;i<parts.length;i++){const p=parts[i];if(p.fl||p.sm){p.x=x;p.y=y}}}}catch(x){}return r}}
/* repère du joueur : une flèche discrète au lieu d'un anneau posé sur le corps */
{const _p=drawPlayerMark;drawPlayerMark=function(){if(!self.SFNS||!player||player.team)return _p.apply(this,arguments);const e=player;if(game.mode==='lobby'||!e.alive||e.inPlane||e.air>0||e.veh)return;const a=e.angle,R=62*clamp(+stats.pSize||1.25,.8,1.8)/1.25+Math.sin(TIME*4)*2;ctx.save();ctx.translate(e.x+Math.cos(a)*R*1.35,e.y+Math.sin(a)*R*1.35);ctx.rotate(a);ctx.fillStyle='rgba(255,178,64,.95)';ctx.strokeStyle='rgba(20,10,2,.6)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(-4,-6);ctx.lineTo(-1,0);ctx.lineTo(-4,6);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()}}
load('swat');setInterval(()=>{try{if(self.SFCH&&self.SFCH.id)load(self.SFCH.id);if(!MOBF&&!LOWD&&Q.hi&&game.mode==='play'){load('ch24');load('heraklios')}
  /* on libère les personnages qui ne servent plus */
  for(const [id,s] of SETS)if(s.ok&&id!=='swat'&&id!==(self.SFCH&&self.SFCH.id)&&id!==(self.SFBH&&SFBH())&&(MOBF||LOWD||!(id==='ch24'||id==='heraklios')))SETS.delete(id)}catch(x){}},1200);
}
