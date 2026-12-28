/* ---------- Sauvegarde ---------- */
const KEY='seddikb13';let S={co:0,own:['seddik'],sel:'seddik',up:{flow:0,mag:0,av:0},stars:{},best:{},unl:1,mute:false,mz:'fete',q:'auto',lv:null,lk:0,lang:0,day:'',streak:0,gd:'',gp:{},gc:{},seen:{},tut:{}};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S={...S,...o,up:{...S.up,...o.up}}}catch(e){}
if(!CH.some(c=>c.id==S.sel))S.sel='seddik';LG=S.lang||0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const nf=n=>Math.round(n).toLocaleString(LG==2?'en-US':'fr-FR'),stCount=()=>Object.values(S.stars).reduce((a,v)=>a+(v&1)+(v>>1&1)+(v>>2&1),0);
const today=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const G={st:'load',d:0,sp:10,t:0,har:0,zi:0,stg:null,shake:0,slow:0,feu:0};
let P=null,hero=null,riv=null,RB=null,RR=null,shad=[],hist=[],blob,rblob,handle;
/* ---------- Personnages ---------- */
const blobM=()=>new THREE.MeshBasicMaterial({color:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5,opacity:.6,map:blobM.t||(blobM.t=tx(cv(64,64,g=>{const q=g.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#000');q.addColorStop(.45,'#000a');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,64,64)}),false,false))});
let hTok=0;const aoM=()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.15).rotateX(-PI/2),blobM());m.frustumCulled=false;m.visible=false;scene.add(m);return m};
async function setHero(id){if(hero?.id==id)return hero;const k=++hTok,c=CH.find(c=>c.id==id),r=await loadRig(c);if(k!=hTok)return hero;if(id=='seddik')habille(r);if(hero){scene.remove(hero.root);hero.m.skeleton.dispose()}hero=makeTraceur(c,r);hero.id=id;scene.add(hero.root);return hero}
async function setRival(id){if(riv?.id==id)return;if(riv){scene.remove(riv.root);riv.m.skeleton.dispose();riv=null}if(!id)return;const c=CH.find(c=>c.id==id);let r=await loadRig(c);if(mob&&r.lo)r={...r,g:r.lo};riv=makeTraceur(c,r);riv.id=id;riv.n=c.n;scene.add(riv.root)}
/* Les Ombres : deux poursuivants, silhouettes noires */
async function loadShadows(){for(const c of[{id:'n9',op:1},{id:'n2',op:1}]){let r=await loadRig(c);const mats=r.mats.map((m,i)=>{const q=m.clone();q.onBeforeCompile=m.onBeforeCompile;q.customProgramCacheKey=m.customProgramCacheKey;if(i!=1)q.color.set('#3a3d46');return q});r={...r,mats,g:r.lo||r.g};const J=makeTraceur(c,r);J.root.visible=false;scene.add(J.root);shad.push(J);const K=makeTraceur(c,r);K.root.visible=false;scene.add(K.root);guards.push(K)}}
/* affiche l'état d'un coureur sur un corps */
function snapS(r){return{st:r.st,t:r.t,T:r.T,an:r.an,sl:r.sl,ro:r.ro,ph:r.ph,vn:r.vn,uc:r.uc,wy:r.w?.y,vm:r.vm,cn:r.cn,lnd:r.lnd,ln:r.ln,sn:r.sn,cy0:r.y0,gn:r.gn,x:r.x,y:r.y,d:r.d,lx:r.lane*LW,vy:r.vy,bm:r.fl?.k=='beam',s:r.w?.s||0,sw:r.slow,why:r.why,ot:r.o_?.ty,sp:r.sp}}
function show(J,q,o={}){const R=J.root;R.position.set(q.x+(o.ox||0),q.y,-q.d);const turn=clamp((q.lx-q.x)*.32,-.6,.6);R.rotation.set(0,PI-turn,0);
 if(q.st=='run'){if(q.ro>0)J.rollP(1-clamp(q.ro/.5,0,1));else if(q.sl>0)q.sn=='quadru'?J.mv('quadru',(q.ph/(2*PI))%1,.12):J.mv(q.sn||'slide',1-clamp(q.sl/.62,0,1),.09,{m:q.cn%4>1&&q.sn!='sousbar'});else if(q.lnd>0)J.mv(q.ln||'absorb',1-q.lnd/.17,.06);else J.run(q.ph,{k:q.bm?'beam':'run',lean:.07+clamp((q.sp-10)*.014,0,.13),tilt:-turn*.35,trip:q.sw>0?Math.sin(clamp(q.sw/.75,0,1)*PI):0})}
 else if(q.st=='air'){const a=q.an=='fall'?'jump':q.an,T={jump:.76,tuck:.85,flip:.74,twist:.74,split:.8,grab:.82,side:.76,gainer:.78,web:.78,papillon:.8,double:1.0,layout:.8,raiz:.78,aerial:.76,full:.8,detente:.8,tictac:.7,btwist:.82,etoile:.8,cork:.8,ange:1.02,wflip:.72}[a]||.8;q.vy<-15.5?J.mv('fall',(q.t*1.3)%1,.25):J.mv(a,q.t/T,.09,{m:q.vm})}
 else if(q.st=='vault')J.mv(q.vn,warp(Math.min(1,q.t/q.T),q.uc||.47),.08,{m:q.vm&&!/kong|dash|dive/.test(q.vn)});
 else if(q.st=='climb'){const u=q.t/q.T,h=q.wy-q.cy0;h<.55?J.mv('grue',.1+u*.7,.08):u<.3?J.mv('bras',.5+u*1.6,.07):J.mv(q.gn||'climb',(u-.3)/.7,.09)}
 else if(q.st=='wall')J.run(q.ph*1.12,{k:'wall',side:q.s,tilt:-.42*q.s,T:.1});
 else if(q.st=='swing')J.mv('swing',q.t/.56,.07);
 else if(q.st=='corde')J.mv('corde',q.t/.88,.08);
 else if(q.st=='zip')J.mv('zip',(q.t*.7)%1,.1);
 else if(q.st=='dead')q.why=='vide'?J.mv('fall',(q.t*1.3)%1,.2):J.setFall(q.t);
 else if(q.st=='done'){if(q.sp>1.2)J.run(q.ph,{lean:-.05});else if(q.t<3.1&&o.hero){R.rotation.y=o.face??0;const u=clamp((q.t-1.5)/1.15,0,1);u<=0?J.clipP('idle',(q.t*.3)%1,.25):J.mv(VIC[(G.stg?.n||0)%6],u,.12);if(u>0&&u<1&&/layout|btwist|full/.test(VIC[(G.stg?.n||0)%6]))R.position.y+=4.2*u*(1-u)}else{R.rotation.y=o.face??0;J.clipP('cheer',((q.t*.9+1)%ANIM.cheer.d)/ANIM.cheer.d)}}}
const VIC=['salto','roue','layout','btwist','full','rondade'];
/* répertoire : un geste réussi en course est acquis */
function learn(k){if(!k||S.mv?.[k])return;const m=MOV.find(m=>m[0]==k);if(!m)return;(S.mv=S.mv||{})[k]=1;save();if(G.st=='run'){G.co+=15;if(!G.tip&&G.t-(G.nt||-9)>2.6)G.nt=G.t,pop2(tr('nmv',m[1])+'  +15')}}
const pk=k=>PERK[S.sel]?.[k]||0;
/* ---------- Partie ---------- */
const CRY=['Mriguel !','Barcha behi !','Ya m3allem !','Tayara !','Nar !','Sa77a lik !','Bravo 3lik !','Yaatik essaha !'];
/* temps du pilote automatique : base du compte à rebours */
function botTime(C){const r=new Runner(C),b=new Bot(r);let t=0;while(t<160&&r.st!='done'&&r.st!='dead'){b.think();r.step(1/60);t+=1/60}return t}
let tok=0;
async function start(n,lg){audio();const k=++tok;const ch=(n-1)/10|0,c=CHAP[ch],mis=misOf(n),br=BRIEF[ch][mis],boss=n%10==0?PRIZE[n]:null,rid=boss&&(boss==S.sel?'nouh':boss);
 curtain(`${lg?tr('legm')+' ':tr('stage')+' '}${n}`,boss?tr('duel',CH.find(q=>q.id==rid).n):chN(c),n%10==1?c.s[LG]:br?br[LG]:'',c.z,CLOCK[ch],mis&&!boss?MISN[mis][LG]:'',boss&&boss==rid&&S.sel=='seddik'?boss:0);G.st='load';const t0=performance.now();
 const C=makeCourse(n,lg);C.n=n;await Promise.all([setHero(S.sel),setRival(rid).catch(()=>0)]);if(k!=tok)return;await buildLevel(C,c.z);if(k!=tok)return;mouille(!!Z[c.z].wet);
 G.stg={n,lg,boss,rid,z:c.z,ch,m:mis,lim:mis=='c'?botTime(C)*(1.10-.06*C.df):0};G.zi=c.z;begin();stepLevel(0,0);cam.position.set(0,3,6);cam.lookAt(0,1,-8);G.st='intro';G.it=0;DT=.016;visual(.016);G.st='load';if(setLv.w&&S.q=='auto'&&lv<LAD.length-1)setLv(lv+1);setLv.w=0;ren.compile(scene,cam);draw();chauffe();draw();
 const w=(n%10==1||br?2300:boss?1700:1000)-(performance.now()-t0);if(w>0)await new Promise(r=>setTimeout(r,w));if(k!=tok)return;curtain();const sid=n%10==1?'c'+ch:n%10==5?'m'+ch:n%10==8?'t'+ch:0;if(n==1&&!S.seen.pro&&!window.B13?.stop){S.seen.pro=1;await prologue();if(k!=tok)return}if(sid&&!S.seen[sid]&&!window.B13?.stop){S.seen[sid]=1;save();G.st='cine';$('hud').hidden=true;screen('hud');$('hud').hidden=true;await scene_(sid,rid);if(k!=tok)return}G.st='intro';G.it=0;screen('hud');hudAll()}
function begin(){tipUI();$('note').classList.remove('on');$('rad').className='';const C=LV.C,u=S.up;P=new Runner(C,{ev:onEv});hist=[];Object.assign(G,{d:0,t:0,rt:0,sc:0,co:0,cb:0,cbT:0,hp:3+pk('hp'),hp0:3+pk('hp'),lost:0,near:16+u.av*1.5+pk('av'),mag:0,slow:0,ts:1,shake:0,feu:0,sprint:0,cy:0,cx:0,roll:0,fov:62,tip:null,wt:0,shown:0,ck:0,lastCry:0,sf:0,dn:0,got:0,pass:0,pf:0,hold:0,cine:0,dip:0,dv:0,cc:-9,heli:G.stg&&!G.stg.rid&&(G.stg.n>=12)&&(G.stg.n%4==3||[2,7,9].includes(G.stg.ch)&&G.stg.n%2==1),hk:0});
 RR=null;G.cont=0;G.spl=[];G.rn=G.rs=0;if(G.stg?.m=='v'||G.stg?.lg)G.hp=G.hp0=1;else if(G.stg&&G.stg.n>25){const x=G.stg.n>60?1:0;G.hp=G.hp0=Math.max(2,G.hp0-x)}if(G.stg?.m=='f')G.near=11;G.tl_=G.stg?.lim||0;G.ctc=0;G.rv=G.rep=G.rpw=null;G.rps=2;$('rep').hidden=true;fanInit();crewInit();trafInit();G.fi=-1;
 if(G.stg?.m=='p'){RR=new Runner(C,{k:.934+.026*C.df});RB=new Bot(RR);RR.d=14+8*C.df;RR.thief=1}
 if(G.stg?.rid){RR=new Runner(C,{k:.962+G.stg.n*.0003});RB=new Bot(RR);RR.d=9;RR.lane=1;RR.x=LW}if(riv)riv.root.visible=!!G.stg?.rid;for(const s of[...shad,...guards])s.root.visible=false;for(const o of C.obs)o.yl=0;for(const r of LV.ropes||[])r.u=0;G.rad=0;G.inn=0;atmo(Z[G.zi],1);for(const p of LV.parts)p.off=0;resetLife(1)}
function addS(n){G.sc+=n*(1+Math.min(9,G.cb)*.1)*(G.feu>0?2:1)}
const count=(k,n=1)=>{S.gp[k]=(S.gp[k]||0)+n};
function move(k,perf,pts){G.cb++;G.cbT=5;addS(pts);P.flow=Math.min(1,P.flow+(perf?.17:.075)*(1+pk('fl')));G.near=Math.min(26,G.near+(perf?.9:.35));
 if(perf){count('perfect');G.pf=(G.pf||0)+1;pop(tr('perfect'),'x'+G.cb);sfx('pow');puff(P.x,P.y+.6,-P.d,14,['#fff',RED,'#7fd0ff'],3.6,{l:.5});navigator.vibrate?.(18)}
 if(G.cb%8==0&&G.t-G.lastCry>3){G.lastCry=G.t;const r=5+G.cb;G.co+=r;pop(pick(CRY),'+'+r);sfx('win')}
 if(P.flow>=1&&P.fire<=0){P.flow=.35;P.fire=5+S.up.flow*1.2;G.feu=P.fire;pop('NAR !','x2');sfx('fire');navigator.vibrate?.([30,40,60]);puff(P.x,P.y+.7,-P.d,40,['#ff3a1a','#ff8a1a','#fff'],6,{l:.8,g:-2})}}
function onEv(k,a,b){
 if(G.st=='menu')return;repMark(k,a,b);const z=-P.d;
 if(k=='lane')sfx('lane');if(k=='slide'){sfx('roll');count('slide');addS(20);puff(P.x,P.y+.1,z,8,'#e9d9b8',1.6)}
 if(k=='jump'){sfx('jump');if(b)move('jump',a,a?120:40);puff(P.x,P.y+.05,z,5,'#e9d9b8',1.4);if(a&&/roll|tramp|swing|zip/.test(b)&&!RM)G.slow=.42;if(a&&b&&G.t-G.cc>6.5&&!RM&&!G.tip){G.cc=G.t;G.slow=.6;G.cs=P.x>0?-1:P.x<0?1:(P.cn%2?1:-1);sfx('whoosh')}}
 if(k=='vault'){sfx('jump');count('vault');move('vault',a,a?150:60);puff(P.x,P.y+.9,z-.8,5,'#fff',1.2)}
 if(k=='wall'){sfx('lane');count('wall');move('wall',1,140)}if(k=='kick')sfx('jump');
 if(k=='pente'){sfx('roll');move('pente',0,60)}if(k=='swing'){sfx('lane');move('swing',0,120)}if(k=='zip'){sfx('lane');move('zip',0,120);zipS(1)}if(k=='release')zipS(0);
 if(k=='bounce'){osc('sine',140,420,AC?.currentTime||0,.25,.35);move('tramp',0,80);puff(P.x,P.y+.1,z,10,['#fff',RED],2.5)}
 if(k=='roll'){sfx('roll');count('roll');move('roll',a,a?160:30);puff(P.x,P.y+.1,z,14,'#e9d9b8',2.4);if(a)G.shake=.12;G.dv-=1.6}
 if(k=='land'){G.dv-=Math.min(2.6,.8+a*.5);sfx('land');puff(P.x,P.y+.05,z,5,'#e9d9b8',1.4)}if(k=='grab'&&a){sfx('land');move('climb',0,60)}
 if(k=='hard'){G.dv-=4;sfx('hit');G.shake=.35}
 if(k=='stumble'){sfx('bump');G.shake=.3;G.cb=0;G.near-=6.5;navigator.vibrate?.(45);puff(P.x,P.y+.8,z-.4,12,['#fff','#e9d9b8'],3);if(G.near<=1.2){P.st='run';P.inv=0;P.die('pris')}else if(G.near<7)sfx('heart')}
 if(k=='die'){sfx('hit');G.shake=.6;G.cb=0;G.hp--;G.lost++;G.feu=0;zipS(0);navigator.vibrate?.([80,40,80]);if(a!='vide')puff(P.x,P.y+1,z-.4,24,['#fff',RED,'#e9d9b8'],5);hudAll()}
 if(k=='done')finish()}
let zN_=null;function zipS(on){if(!AC||S.mute&&on)return;if(zN_){const g=zN_;zN_=null;g.g.gain.setTargetAtTime(0,AC.currentTime,.05);g.o.stop(AC.currentTime+.3)}if(on){const o=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();o.buffer=nbuf;o.loop=true;f.type='bandpass';f.frequency.setValueAtTime(900,AC.currentTime);f.frequency.linearRampToValueAtTime(2600,AC.currentTime+2);f.Q.value=6;g.gain.value=.22;o.connect(f).connect(g).connect(master);o.start();zN_={o,g}}}
function finish(){zipS(0);const n=G.stg.n;G.win=G.stg.m=='p'?!!G.ctc:!RR||RR.st!='done'&&RR.d<P.d;G.fail=G.stg.m=='p'?'p':'';G.wt=.001;sfx(G.win?'win':'hit');for(let i=0;i<3;i++)puff(P.x+rnd(-2,2),P.y+3,-P.d-2,26,[RED,'#fff','#2f8fff'],4,{l:1.8,g:3});
 const got=G.got/Math.max(1,LV.nC);const st=G.win?1|(G.lost?0:2)|(got>=.8?4:0):0;G.res={st,got};if(!G.win)return;
 const old=S.stars[n]||0;S.ws=(S.ws||0)+1;const pb=G.res.pb=Math.min(50,(S.ws-1)*5),s0=stCount();fanSave();let gain=G.co*(1+pk('co')+pb/100+hmN()*.02)|0;let bonus=0;for(const b of[1,2,4])if(st&b&&!(old&b))bonus+=40+n*2;G.res.bonus=bonus;G.res.gain=gain;S.co+=gain+bonus;S.stars[n]=old|st;const sc=Math.round(G.sc);G.res.nb=sc>(S.best[n]||0);if(G.res.nb)S.best[n]=sc;G.spl[3]=G.rt;if(!G.stg.lg&&(!S.bt?.[n]||G.rt<S.bt[n])){G.res.nt=!!S.bt?.[n];(S.bt=S.bt||{})[n]=G.rt;(S.sp=S.sp||{})[n]=G.spl.slice()}if(G.stg.lg&&!S.fl?.[n]){(S.fl=S.fl||{})[n]=1;G.res.lgw=150+n*5;S.co+=G.res.lgw}if(G.stg.lg&&n==dayN()&&S.sdj!=today()){S.sdj=today();S.co+=G.res.sj=dayP()}if(!S.mo?.[LV.mon]&&LV.mon){(S.mo=S.mo||{})[LV.mon]=1;S.co+=150;G.res.mo=LV.mon}G.res.ml=MAIL.find(m=>m.s>s0&&m.s<=stCount());{const a=rgOf(s0),b=rgOf(stCount());if(a!=b){G.res.rg=b;G.res.rgc=100+b[0]*4;S.co+=G.res.rgc}}count('win');count('coins',G.co);
 if(n==S.unl)S.unl=Math.min(101,n+1);if(PRIZE[n]&&!S.own.includes(PRIZE[n])){S.own.push(PRIZE[n]);G.res.prize=PRIZE[n]}save()}
const act=a=>{if(G.st!='run'||!P)return;if(G.hold){if(G.tip?.need!=a)return;S.tut[G.tip.k]=1;G.tip.ok=1;G.hold=0}else if(G.tip?.need==a&&G.tip.q.z-P.d<P.sp*.4)G.tip.ok=1;P.input(a)};
/* ---------- Boucle ---------- */
const NEED={jump:'u',vault:'u',slide:'d',climb:'u',wall:'u',roll:'u',tramp:'u',swing:'u',zip:'u',fen:'u',couloir:'u',corde:'u'};
function tutor(){const T=LV.C.tips;let best=null;for(const q of T){const e=q.z-P.d;if(e>-1&&e<P.sp*1.5){best=q;break}}
 if(!best||best.ok&&best.k!='roll'){if(G.tip){G.tip=null;tipUI()}return}
 if(G.tip?.q!=best){G.tip={q:best,k:best.k,need:NEED[best.k]};tipUI(best.k)}
 const e=best.z-P.d;if(G.tip.ok){best.ok=1;if(best.k=='roll'&&P.st=='air'&&P.rb<=0&&P.vy<-3&&!best.r2){if(G.tip.need!='d'){G.tip.need='d';tipUI('roll','d')}G.hold=S.tut.roll2?0:1}else if(P.rb>0){best.r2=1;G.hold=0;S.tut.roll2=1}if(best.k!='roll')G.hold=0;return}
 G.hold=G.tip.need&&P.st=='run'&&e<P.sp*(best.k=='vault'||best.k=='fen'||best.k=='slide'?.2:.1)&&!S.tut[best.k]?1:0}
function frame(raw){let dt=Math.min(raw,.05);G.t+=dt;SKYU.t.value+=dt;windT.value=G.t%600;const z=Z[G.zi];cloudK.value=z.night||z.wet?0:.2;if(G.shake>0)G.shake=Math.max(0,G.shake-dt*1.1);
 if(G.st=='run'){G.slow-=dt;const tgt=G.hold?.04:G.slow>0?.42:1;G.ts=lerp(G.ts,tgt,1-Math.exp(-dt*(G.hold?26:12)));const g=dt*G.ts;DT=g;
  const N=Math.max(1,Math.ceil(g/.0111));for(let i=0;i<N;i++){P.step(g/N);if(P.st!='dead'&&P.st!='done'){hist.push(snapS(P));hist[hist.length-1].rt=G.rt+g*(i+1)/N;if(hist.length>420)hist.splice(0,120)}if(RR&&(P.d>1||G.rt>.2)){RB.think();RR.step(g/N);if(RR.st=='dead')RR.respawn(),RB.i=0}}
  play(g)}
 else if(G.st=='intro'){DT=dt;G.it+=dt;if(G.it>1.9){G.st='run';G.ts=1}}
 else if(G.st=='menu'||G.st=='cine')DT=dt;else DT=dt*.0001;
 G.d=P?P.d:0;G.sp=P?P.sp:10;G.feu=P?P.fire:0;if(P)visual(dt)}
function play(dt){G.rt+=P.st=='done'?0:dt;G.cbT-=dt;if(G.cbT<=0)G.cb=0;P.flow=Math.max(0,P.flow-dt*.018);
 if(P.st!='done'){fanRec();repTick()}if(G.st=='run'&&P.st!='dead'&&P.st!='done'){tutor();if(G.stg.m=='f')G.near-=dt*(.42+.3*LV.C.df);else if(P.inv<=0)G.near=Math.min(Math.max(G.near,14+S.up.av*1.5+pk('av')),G.near+dt*.55);
  G.sc+=P.sp*dt*2;const L=LV.C.L;{const q=P.d/L,tp=!G.tip&&!RR;if(tp&&!(G.rad&1)&&q>.14&&G.stg.n>1){G.rad|=1;radio(G.heli?'heli':'deb')}else if(tp&&!(G.rad&2)&&q>.2&&LV.C.roofs.some(f=>f.inn&&f.z0>P.d&&f.z0<P.d+P.sp*2.2)){G.rad|=2;radio('inn')}else if(tp&&!(G.rad&4)&&q>.76&&G.stg.n>1){G.rad|=4;radio('fin')}}
  if(!G.sprint&&P.d>L-LV.C.v*7){G.sprint=1;pop('Yalla !','');if(CREW.length&&G.stg.n%10==1)setTimeout(()=>G.st=='run'&&pop2(tr('eqa')),1500);if(LV.mon)pop2(MONN[LV.mon][LG]);sfx('win')}
  const k=P.d/L*4|0;if(k>G.ck&&k<4){G.ck=k;if(k==2)sfx('pow');ecart(k)}
  if(G.stg.lim){G.tl_-=dt;if(G.tl_<10&&Math.ceil(G.tl_)!=G.tk){G.tk=Math.ceil(G.tl_);sfx('heart')}if(G.tl_<=0){G.st='over';G.shown=1;G.fail='c';sfx('hit');loseUI();return}}
  if(RR?.thief&&RR.st=='done'){G.st='over';G.shown=1;G.fail='p';sfx('hit');loseUI();return}if(RR?.thief){if(P.d>RR.d-1.1&&P.d>12){G.ctc=1;for(let i=0;i<2;i++)puff(RR.x,RR.y+1,-RR.d,26,[RED,'#fff','#ffd34d'],5,{l:.9});RR=null;shad[0].root.visible=false;G.co+=30+G.stg.n;addS(600);pop(tr('caught'),'+'+(30+G.stg.n));sfx('win')}}
  else if(RR&&!G.pass&&P.d>RR.d&&P.d>20){G.pass=1;pop(riv.n+' ✓','');sfx('win')}if(RR&&G.pass&&RR.d>P.d+2)G.pass=0}
 const mag=G.mag>0;G.mag-=dt;const py=P.y+(P.sl>0?.45:.95);for(let i=LV.cs.length-1;i>=0;i--){const c=LV.cs[i];if(c.z<P.d-4||c.z>P.d+(mag?12:1.5))continue;if(mag&&Math.abs(c.y-py)<5){c.g=Math.min(1,c.g+dt*5);c.x=lerp(c.x,P.x,c.g*.4);c.y=lerp(c.y,py,c.g*.4);c.z=lerp(c.z,P.d+.3,c.g*.35)}
  if(Math.abs(c.z-P.d)<.95&&Math.abs(c.x-P.x)<1&&Math.abs(c.y-py)<1.35){LV.cs.splice(i,1);G.got=(G.got||0)+1;G.co+=P.fire>0?2:1;G.sc+=5;sfx('coin');puff(c.x,c.y,-c.z,2,['#ffe27a','#fff'],2,{l:.3})}}
 for(const i of LV.items)if(!i.x&&Math.abs(i.z-P.d)<1&&Math.abs(i.l*LW-P.x)<1.2&&Math.abs(i.y-1-P.y)<2){i.x=1;const p=LV.parts.find(p=>p.g==i.h);p.off=1;p.g.visible=false;sfx('pow');puff(P.x,P.y+1,-P.d,20,[RED,'#fff'],4);if(i.t=='ind')indPris(i);else if(i.t=='har'){P.flow=1;move('har',0,50)}else if(i.t=='mag'){G.mag=(8+S.up.mag*2)*(1+pk('mg'))}else if(G.stg.m=='v'){G.co+=20;pop('+20','')}else{G.hp=Math.min(5,G.hp+1);hudAll()}}
 if(P.fire>0)puff(P.x+rnd(-.2,.2),P.y+.2,-P.d+.3,Q?2:1,['#ff3a1a','#ff8a1a','#ffd34d'],1,{l:.4,g:-3.5,vz:4});
 if(P.st=='run'&&P.sl<=0){const k=Math.floor(P.ph/PI);if(k!=G.sf){G.sf=k;sfx('step');if(!Q)return;if(Z[G.zi].wet)puff(P.x,P.y+.05,-P.d,4,['#dfe9f2','#b9cad8'],1.5,{l:.3,vz:2});else puff(P.x,P.y+.04,-P.d,2,'#e9d9b8',.7,{l:.35,g:1.5,vz:2})}}if(P.sl>0&&P.st=='run')puff(P.x,P.y+.06,-P.d+.4,1,Z[G.zi].wet?'#dfe9f2':'#e9d9b8',1.2,{l:.4,g:1});
 if(P.st=='dead'&&P.t>1.15){if(G.hp>0){P.respawn();resetLife();G.near=12;hist=[];sfx('jump');G.cy=P.y;pop(tr('stage')&&'Yalla !','')}else if(!G.shown){G.shown=1;G.st='over';loseUI()}}
 if(P.st=='done'){G.wt+=dt;if(Math.random()<.4)puff(P.x+rnd(-3,3),P.y+rnd(3,5),-P.d-rnd(-1,3),2,[RED,'#fff','#2f8fff','#1c8a62'],1.4,{l:2.2,g:2.2});if(G.wt>2.5&&!G.shown){G.shown=1;if(rejeu())return;G.win?(G.res.prize&&!window.B13?.stop?($('hud').hidden=true,(kk=>{G.st='cine';G.ac=riv;scene_('b'+G.stg.n,G.stg.rid).then(()=>G.stg.n==100&&kk==tok?scene_('fin').then(endUI):0).then(()=>{if(kk!=tok)return;G.st='run';winUI()})})(tok)):winUI()):(G.st='over',loseUI())}}
 if(G.near<8&&G.t-(G.hb||0)>.62){G.hb=G.t;sfx('heart')}G.dn=G.near<8?1:0;hudFast()}
/* menu : échauffement et démonstration des mouvements */
const DEM={precis:1.1,detente:1.3,quadru:1.6,funamb:2.4,sousbar:1.2,muscle:1.6,muraille:1.3,rondade:1.4,grue:1.1,bras:1.1,volteface:1.2,swing:1.2,corde:1.4,roue:1.5,pompe:3.2,pistol:2.6,btwist:1.05,ventre:1.2,etire:3.4,squat:1.5,atr:2.7,salto:1.25,double:1.35,ange:1.1,slide:1.2,genoux:1.2,climb:1.1,absorb:.8},HOP={kash:.35,turn:.3,mouton:.35,palm:.25,detente:.6,tictac:.6,bras:.5,volteface:.6,swing:.35,corde:.35,kong:.3,dkong:.35,dash:.35,speed:.3,lazy:.3,rev:.3,thief:.3,dive:.5,double:1.5,ange:.7};
function menuPose(){if(!G.demo&&!G.dl&&G.t-(G.wu||0)>7&&$('ov').hidden){G.wu=G.t;G.demo={k:['etire','squat','atr','pompe','salto','pistol','roue'][(G.wi=(G.wi||0)+1)%7],t:0}}const D=G.demo;if(D){const T=DEM[D.k]||1.0;D.t+=DT;const u=D.t/T;if(u>=1){G.demo=null;G.wu=G.t}else{const gd=/etire|squat|atr|salto|slide|genoux|ventre|roue|pompe|pistol|precis|quadru|funamb|sousbar|muscle|muraille|rondade|grue|absorb|climb|rollP/.test(D.k);hero.root.position.y=P.y+(gd?0:4*(HOP[D.k]||.95)*u*(1-u));if(G.dl)hero.root.rotation.y=.95;D.k=='rollP'?hero.rollP(u):hero.mv(D.k,u,.12);return}}hero.clipP(CH.find(c=>c.id==S.sel).f?'idlef':'idle',(G.t/ANIM.idle.d)%1)}
/* messages radio pendant la course */
const RADIO={deb:[['r','Deux hommes derrière toi. Ne ralentis pas !','زوز رجال وراك. ما تنقّصش !','Two men behind you. Don’t slow down!'],['b','Il est sur les toits ! Attrapez-le !','هاو فوق السطوحات ! شدّوه !','He’s on the rooftops! Grab him!'],['k','Ils bouchent la rue. Reste en hauteur.','سكّروا الشارع. أقعد الفوق.','They’ve blocked the street. Stay high.']],
 heli:[['b','Envoyez l’hélicoptère. Je le veux dans la lumière !','ابعثوا الهيليكوبتر. نحبّو في الضو !','Send the helicopter. I want him in the light!']],inn:[['k','Passe par l’intérieur, et sors par la fenêtre !','تعدّى من الداخل واخرج من الشبّاك !','Cut through the building and go out the window!']],
 fin:[['r','Encore un effort, je vois l’arrivée !','مازال شوية، نرا في الوصول !','Almost there, I can see the finish!'],['b','Fermez tout ! Il ne doit pas passer !','سكّروا الكل ! ما يلزمش يتعدّى !','Close everything! He must not get through!'],['r','Tout le quartier te regarde. Vole !','الحومة الكل تتفرّج فيك. طير !','The whole district is watching you. Fly!']]};
let rdT;function radio(k){const L=RADIO[k],l=L[(G.stg.n+(k=='fin'?1:0))%L.length],w=WHO[l[0]],e=$('rad');e.innerHTML=`<img src="${AU(`p_${w}.jpg`)}" alt=""><p>${l[LG+1]}</p>`;e.className='on'+(l[0]=='b'?' bad':'');sfx('radio');clearTimeout(rdT);rdT=setTimeout(()=>e.className='',3400)}
function prologue(){return new Promise(res=>{const e=$('prol');e.hidden=false;let i=-1,T;const end=()=>{clearTimeout(T);e.hidden=true;res()},nx=()=>{clearTimeout(T);if(++i>=PRO.length)return end();e.innerHTML=`<p>${PRO[i][LG]}</p><button>${tr('skip')}</button>`;e.style.backgroundImage=`linear-gradient(#0009,#000d),url(${AU('b'+[1,7,2,0][i]+'.jpg')})`;sfx('boom');T=setTimeout(nx,3600)};e.onclick=v=>v.target.tagName=='BUTTON'?end():nx();nx()})}
const cp=new V3(),cl_=new V3();
function visual(dt){if(G.rv&&repView(dt)){visFin(dt);return}const q=snapS(P);flapU.value=lerp(flapU.value,G.st=='run'?clamp(P.sp/11,.3,1.5)*(P.st=='air'?1.5:1):.18,.1);
 if(G.st=='menu'){hero.root.visible=true;hero.root.position.set(q.x,P.y,-P.d);hero.root.rotation.set(0,.25,0);menuPose()}
 else if(G.st=='intro'){hero.root.position.set(q.x,q.y,-q.d);hero.root.rotation.set(0,PI,0);hero.clipP(G.it<1.2?'idle':'run',G.it<1.2?(G.it/ANIM.idle.d)%1:((G.it-1.2)/.6)%1,.2)}
 else if(G.st=='cine');
 else if(!(G.st=='pause')){hero.lk=0;show(hero,q,{face:PI,hero:1});if(G.st=='run'&&P.st!='done'&&P.st!='dead'){inertia(hero,q,dt*G.ts);if(P.st!='run'&&P.st!='air')contacts(hero,q,P);sol(hero,q,dt*G.ts)}if(G.st=='run'&&hero.lk&&hero.lk!=G.lk){G.lk=hero.lk;learn(hero.lk)}}
 hero.root.visible=!(P.inv>.6&&G.st=='run'&&(P.t+P.inv)*12%2<.7&&P.slow<=0);
 const f=P.st=='air'||P.st=='vault'||P.st=='wall'||P.st=='zip'||P.st=='swing'||P.st=='corde'?P.roofAt(P.d,P.x,P.y+.2):P.fl;blob.visible=!!f&&P.st!='dead';if(f){const fh=fy(f,P.d),h=P.y-fh;blob.position.set(P.x,fh+.03,-P.d);blob.scale.setScalar(1+h*.15);blob.material.opacity=clamp(.62-h*.13,.1,.62)}
 handle.visible=P.st=='zip';if(handle.visible)handle.position.set(P.x,P.y+2.13,-P.d);
 if(RR?.thief&&shad[0]&&G.st!='cine'){const J=shad[0];J.root.visible=Math.abs(RR.d-P.d)<70;if(J.root.visible&&G.st!='pause'){G.st=='intro'?(J.root.position.set(RR.x,RR.y,-RR.d),J.root.rotation.set(0,PI,0),J.run(G.it*11)):show(J,snapS(RR),{face:0})}rblob.visible=J.root.visible&&RR.st=='run';rblob.position.set(RR.x,RR.y+.03,-RR.d)}else if(RR&&riv){const rq=snapS(RR);riv.root.visible=Math.abs(RR.d-P.d)<70;if(riv.root.visible&&G.st!='pause'){G.st=='cine'?0:G.st=='intro'?(riv.root.position.set(RR.x,RR.y,-RR.d),riv.root.rotation.set(0,PI,0),riv.clipP('idle',(G.it/ANIM.idle.d+.4)%1)):(show(riv,rq,{face:PI}),RR.st!='run'&&RR.st!='air'&&RR.st!='done'&&RR.st!='dead'&&Math.abs(RR.d-P.d)<22&&(contacts(riv,rq,RR),sol(riv,rq,dt*G.ts)))}rblob.visible=riv.root.visible&&RR.st=='run';rblob.position.set(RR.x,RR.y+.03,-RR.d)}else rblob.visible=false;
 /* Les Ombres rejouent la trace du joueur avec du retard */
 const vis=!G.stg?.rid&&!RR?.thief&&(G.st=='run'||G.st=='over'||G.st=='intro')&&P.st!='done';shad.forEach((J,i)=>{if(!vis){if(!(i==0&&RR?.thief))J.root.visible=false;return}const back=G.st=='intro'?9-G.it*1.6+i*1.4:Math.max(P.st=='dead'&&P.why!='vide'?1.1+i*.5:1.6,G.near*.62+i*1.5);
  if(G.st=='intro'){J.root.visible=true;J.root.position.set(i?1.7:-1.5,P.y,-P.d+back);J.root.rotation.set(0,PI,0);J.run(G.it*10+i*2);return}
  let h=null;for(let k=hist.length-1;k>=0;k--)if(hist[k].d<=P.d-back){h=hist[k];break}J.root.visible=!!h&&back<8;if(J.root.visible)show(J,h,{ox:clamp(h.x+(i?.85:-.85),-3.4,3.4)-h.x})});
 stepLevel(P.d,G.t);if(G.st=='cine'||G.acOn)cineActors();stepLife(G.st=='run'?dt*G.ts:G.st=='pause'?0:dt);wind_();
 /* caméra */
 const port=cam.aspect<.8,ky=1-Math.exp(-dt*(P.st=='dead'?2:7));
 if(G.st=='menu'){const w=innerWidth>innerHeight;const a=Math.sin(G.t*.12)*.22;cp.set(P.x+Math.sin(a)*4+(w?1.15:0),P.y+1.5,-P.d+(w?4.2:4.5));cam.position.copy(cp);cam.up.set(0,1,0);cam.lookAt(P.x+(w?1.15:0),P.y+(w?1.05:.72),-P.d);G.fov=w?46:50;if(G.dl){const z=w?6:8.6;cam.position.set(P.x+(w?1.7:0),P.y+1.7,-P.d+z);cam.lookAt(P.x+(w?1.7:0),P.y+(w?1.3:-1.25),-P.d)}}
 else if(G.st=='cine')cineCam();
 else if(G.st=='intro'){const u=sm3(clamp(G.it/1.9,0,1));const a=lerp(2.75,0,u),r=lerp(3.6,5.6,u);cam.position.set(P.x+Math.sin(a)*r,P.y+lerp(1.5,3.75,u),-P.d+Math.cos(a)*r);cam.up.set(0,1,0);cl_.set(P.x,P.y+lerp(1.1,.75,u),-P.d-7*u**4);cam.lookAt(cl_);G.fov=lerp(52,port?68:62,u);G.cy=P.y;G.cx=P.x*.7}
 else{const gy=P.st=='run'?P.y:P.st=='dead'&&P.why=='vide'?Math.max(P.y,(P.safe?.y||0)-1.5):P.y-.25*Math.max(0,P.y-(P.fl?fy(P.fl,P.d):P.y));G.cy=lerp(G.cy,gy,ky);G.cx=lerp(G.cx,P.x*.72,1-Math.exp(-dt*8));
  G.cine=lerp(G.cine,G.slow>0&&G.t-G.cc<1.2?1:0,1-Math.exp(-dt*6));if(!RM){G.dv+=(-G.dip*150-G.dv*15)*dt;G.dip+=G.dv*dt}const bob=P.st=='run'&&P.sl<=0&&!RM?Math.abs(Math.sin(P.ph))*.035:0;{const r=LV.C.roofs.find(f=>f.inn&&P.d>f.z0-2.5&&P.d<f.inn+.5);G.inn=lerp(G.inn||0,r?1:0,1-Math.exp(-dt*6))}const done=P.st=='done',w=clamp(G.wt/1.6,0,1),e=done?sm3(w):0,ac=G.ac_=lerp(G.ac_||0,P.st=='vault'||P.st=='climb'||P.st=='swing'||P.st=='wall'||P.st=='corde'||P.sl>0?1:0,1-Math.exp(-dt*(P.st=='run'?3:6))),back=lerp((port?5.35:4.9)-G.inn*.7-ac*.65,cineR?3.9:port?6.6:4.4,e),an=e*PI*.86+G.cine*.62*(G.cs||1);
  const zp=P.st=='zip'?1:0;G.zo=lerp(G.zo||0,zp*(P.x>0?-2.3:2.3),1-Math.exp(-dt*5));G.sd_=lerp(G.sd_||0,ac>.3?(P.st=='wall'?-P.w.s*1.1:(G.cs||1)*.55):0,1-Math.exp(-dt*4));cam.position.set(G.cx+G.zo+G.sd_+Math.sin(G.t*.7)*.035+Math.sin(an)*back,G.cy+G.dip*.5+bob+lerp(3.12-zp*.7-G.cine*1.1-G.inn*.75-ac*.42,1.7,e)+Math.sin(G.t*.9)*.03,-P.d+Math.cos(an)*back);{const f=P.st!='dead'&&P.fl&&P.d>P.fl.z0-1?fy(P.fl,P.d)+2.45:-99;G.fm=f>G.cy+1.5?lerp(G.fm??f,f,1-Math.exp(-dt*9)):f;if(!done&&!G.inn)cam.position.y=Math.max(cam.position.y,Math.min(G.fm,cam.position.y+1.6))}if(done||G.cine>.02)cam.position.x=lerp(cam.position.x,P.x+Math.sin(an)*back,done?e:G.cine);
  const tl=(P.st=='wall'?P.w.s*.13:0)+(P.lane*LW-P.x)*-.02;G.roll=lerp(G.roll,tl,1-Math.exp(-dt*7));cam.up.set(Math.sin(G.roll),Math.cos(G.roll),0);
  if(G.shake>0&&!RM){cam.position.x+=rnd(-1,1)*G.shake*.22;cam.position.y+=rnd(-1,1)*G.shake*.22}
  cl_.set(lerp(G.cx*.9,P.x,Math.max(e,G.cine)),G.cy+lerp(.42,cineR?(port?.75:1.0):port?-1.15:1.0,e)+G.inn*.25,-P.d-lerp(lerp(7,2.2,G.cine),0,e));cam.lookAt(cl_);G.fov=lerp(G.fov,(port?68:62)+(P.fire>0?7:0)+clamp((P.sp-9)*.7,0,5)-ac*3+(zp?6:0)-(G.slow>0?6:0),1-Math.exp(-dt*4))}
 fanStep();crewStep();trafStep(G.st=='run'?dt*G.ts:dt);visFin(dt)}
function visFin(dt){if(Math.abs(cam.fov-G.fov)>.02){cam.fov=G.fov;cam.updateProjectionMatrix()}
 fol.position.set(0,Math.round(G.rv?G.rv.hy:G.cy||P.y),-Math.round(G.rv?G.rv.L[0].d+4:P.d));sky.position.copy(cam.position);{const z=Z[G.zi];flare.visible=!z.night&&!z.wet;if(flare.visible){flare.position.copy(SKYU.sd.value).normalize().multiplyScalar(240).add(cam.position);flare.quaternion.copy(cam.quaternion);const s=170+Math.sin(G.t*1.7)*4;flare.scale.set(s,s,1);flare.material.opacity=lerp(.85,.35,G.inn||0)}}atmo(Z[G.zi],1-Math.exp(-dt*3));weather(dt);stepP(dt)}
/* souffle, vent et rotor */
let wN=null;function wind_(){if(!AC||AC.state!='running')return;if(!wN){const mk=(f,q)=>{const o=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();o.buffer=nbuf;o.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.value=0;o.connect(b).connect(g).connect(master);o.start();return{b,g}};wN=mk(500,.7);wN.h=mk(150,1.1);const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=13;l.type='sawtooth';lg.gain.value=0;l.connect(lg).connect(wN.h.g.gain);l.start();wN.lg=lg}const t=AC.currentTime,r=G.st=='run'&&P.st!='dead',a=r?clamp((P.sp-8)*.012,0,.09)+(P.st=='air'||P.st=='zip'?.07:0):0;wN.g.gain.setTargetAtTime(a,t,.08);wN.b.frequency.setTargetAtTime(r?420+P.sp*30+(P.st=='air'?350:0):400,t,.1);const h=r?(G.hk||0)*.34:0;wN.h.g.gain.setTargetAtTime(h*.6,t,.2);wN.lg.gain.setTargetAtTime(h*.5,t,.2);if(r&&P.st=='run'&&G.t-(G.br||0)>(G.near<8?.55:.95)){G.br=G.t;G.bi=!G.bi;if(!S.mute)noise(t,.2,G.near<8?.05:.022,'bandpass',G.bi?1500:900,1.4,master,G.bi?2100:600)}}
const sm3=t=>t*t*(3-2*t);
const pas=[];let last=0;function loop(t){requestAnimationFrame(loop);const raw=t-last;if(raw<9.6)return;last=t;/* 120 Hz : une image sur deux, le téléphone reste froid */if(document.hidden||G.st=='load'||window.B13?.stop)return;if(!$('map').hidden)return;if(!$('ov').hidden&&G.st!='run'&&(loop.k=(loop.k||0)+1)%2)return;if(G.st=='run'&&raw<250){G.rn=(G.rn||0)+1;G.rs=(G.rs||0)+raw}adapt(raw);pas.push(raw>120?17:raw);if(pas.length>5)pas.shift();const md=[...pas].sort((a,b)=>a-b)[pas.length>>1];frame((Math.abs(raw-md)<9?md:raw)/1000);draw()}
async function toMenu(){const k=++tok;G.st='load';zipS(0);const n=Math.min(100,S.unl),zi=CHAP[(n-1)/10|0].z;if(!LV.C?.menu||LV.zi!=zi){const C=makeCourse(1);C.menu=1;C.obs=[];C.coins=[];C.items=[];C.roofs[0].z1=15.2;C.roofs[0].out=null;for(const f of C.roofs.slice(1)){f.z0+=8;f.z1+=8}await buildLevel(C,zi)}if(k!=tok)return;await setHero(S.sel);if(k!=tok)return;G.stg=null;G.zi=zi;begin();for(const s of[...shad,...guards]){s.root.visible=false;if(s.bl)s.bl.visible=false}if(riv)riv.root.visible=false;P.d=5.2;P.y=0;G.d=P.d;G.st='menu';curtain();screen('menu');menuUI()}
/* ---------- Scènes ---------- */
const ACT={};async function actorOf(w){if(w=='seddik'&&S.sel=='seddik')return null;if(riv?.id==w)return riv;if(ACT[w])return ACT[w];const c=w=='baron'?{id:'salah',op:1}:CH.find(c=>c.id==w);let r=await loadRig(c);if(mob&&r.lo)r={...r,g:r.lo};const J=makeTraceur(c,r);J.id=w;J.f=c.f;J.root.visible=false;scene.add(J.root);return ACT[w]=J}
/* personnages présents dans la scène */
function cineActors(){const w=G.spk,A=G.ac,on=G.st=='cine';for(const k in ACT)ACT[k].root.visible=false;if(!on){if(G.acOn){G.acOn=0;for(const g of guards)g.root.visible=false}return}G.acOn=1;const u=G.t-(G.sht||0),tk=u<(G.tl||2)?1:0,z=-P.d-2.7,fh=CH.find(c=>c.id==S.sel).f?'idlef':'idle';
 if(A){A.root.visible=true;A.root.position.set(P.x+.25,P.y,z);A.root.rotation.set(0,.08,0);w!='seddik'&&tk?A.mv('parle',(u*.42)%1,.3):A.clipP(A.f?'idlef':'idle',(G.t*.23+.3)%1)}
 const bd=A?.id=='baron';guards.forEach((g,i)=>{g.root.visible=bd;if(!bd)return;g.root.position.set(P.x+(i?1.2:-.72),P.y,z-.9);g.root.rotation.set(0,i?-.15:.2,0);g.clipP('idle',(G.t*.21+i*.4)%1)});
 hero.root.position.set(P.x,P.y,-P.d);hero.root.rotation.set(0,PI,0);G.rdo?hero.mv('ecoute',.5+.5*Math.sin(G.t*1.1),.3):w=='seddik'&&tk?hero.mv('parle',(u*.42)%1,.3):hero.clipP(fh,(G.t/ANIM.idle.d)%1);
 if(riv&&riv!==A)riv.root.visible=false;blob.visible=true;blob.position.set(P.x,P.y+.03,-P.d);blob.scale.setScalar(1)}
function cineCam(){const u=G.t-(G.sht||0),pt=cam.aspect<.8,A=G.ac,z=-P.d-2.7,s=(G.shot||0)%2?1:-1;let cx,cy,cz,lx,ly,lz,f;
 if(G.spk!='seddik'&&A&&!G.rdo){cx=P.x+.62*s+.1;cy=P.y+1.72;cz=-P.d+1.25-u*.05;lx=P.x+.22;ly=P.y+1.42;lz=z;f=pt?44:27}
 else if(A&&!G.rdo){cx=P.x+.25-.62*s;cy=P.y+1.7;cz=z-1.25+u*.05;lx=P.x;ly=P.y+1.42;lz=-P.d;f=pt?44:27}
 else{const a=2.55*s+u*.03;cx=P.x+Math.sin(a)*2.7;cy=P.y+1.55;cz=-P.d+Math.cos(a)*2.7;lx=P.x;ly=P.y+1.6;lz=-P.d;f=pt?46:32}
 cam.position.set(cx,cy,cz);cam.up.set(0,1,0);cam.lookAt(lx,ly-(pt?.38:.14),lz);G.fov=f}
const WHO={s:'seddik',r:'rayhane',b:'baron',k:'skander',a:'arafet'};let cineR=null;
function scene_(id,opp){const L=STORY[id];if(!L||cineR)return Promise.resolve();return new Promise(res=>{let i=-1,tm=0,full='';const e=$('cine');e.hidden=false;document.body.classList.add('film');
 const end=()=>{clearInterval(tm);e.hidden=true;document.body.classList.remove('film');cineR=null;G.ac=null;res()};
 const next=()=>{if(tm&&$('ctx').textContent.length<full.length){clearInterval(tm);tm=0;$('ctx').textContent=full;return}if(++i>=L.length)return end();const l=L[i],w=l[0]=='x'?opp:WHO[l[0]];full=l[LG+1];G.spk=w;G.rdo=l[0]=='r';G.tl=full.length*.05+.4;if(!G.rdo&&w!='seddik'){const q=w;actorOf(w).then(A=>{if(G.spk==q)G.ac=A}).catch(()=>0)}else if(G.rdo)G.ac=null;$('cpi').src=AU(`p_${w}.jpg`);$('cpi').className=w=='baron'?'bad':'';$('cnm').textContent=l[0]=='b'?tr('baron'):l[0]=='r'?tr('radio'):CH.find(c=>c.id==w).n;$('cbx').classList.toggle('rt',l[0]!='s');$('ctx').textContent='';$('cbx').style.animation='none';$('cbx').offsetWidth;$('cbx').style.animation='';G.shot=i;G.sht=G.t;let n=0,o=0;const t0=performance.now();clearInterval(tm);tm=setInterval(()=>{n=Math.floor((performance.now()-t0)/15);$('ctx').textContent=full.slice(0,n);if(n-o>5)o=n,sfx('type');if(n>=full.length){clearInterval(tm);tm=0}},28);if(l[0]=='b')sfx('boom')};
 cineR={next,end};next()})}
