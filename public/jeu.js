// Interface, sauvegarde, sons et boucle de jeu
import * as J from './regles.js';import {creer,px,pz,ZR,CW,TEINTE} from './scene.js';
const $=i=>document.getElementById(i),{min,max,sin,PI,random:R}=Math,T2=PI*2;
const CHAP=[['L’aube de Byrsa','Batailles 1 à 10, lumière du matin'],['Le golfe de Tunis','Batailles 11 à 20, plein midi'],['Le couchant de Zama','Batailles 21 à 30, soleil rasant'],['La nuit d’Hannibal','Batailles 31 à 40, torches et clair de lune']];
const RANG=[[0,'Recrue'],[8,'Archer d’élite'],[20,'Garde de Byrsa'],[40,'Capitaine'],[65,'Stratège'],[90,'Suffète'],[115,'Légende de Carthage']];
const CADEAU=[30,40,50,60,80,100,200];
// ---- sauvegarde (reprend la progression de la première version)
let S={niv:1,et:{},gem:0,up:{mur:0,or:0,arme:0},son:1,rec:0,cj:0,cd:'',qd:'',q:[],vit:1};
try{const s=JSON.parse(localStorage.getItem('carthage1'));if(s&&s.up)S={...S,...s}}catch(e){}
const save=()=>{try{localStorage.setItem('carthage1',JSON.stringify(S))}catch(e){}};
const jour=(k=0)=>{const d=new Date();d.setDate(d.getDate()+k);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const MODELE=[['tues',[60,90,120],n=>`Vaincre ${n} Romains`],['fus',[20,30,40],n=>`Réussir ${n} fusions`],['gag',[1,2,3],n=>n>1?`Gagner ${n} batailles`:'Gagner une bataille'],['ruee',[2,3,4],n=>`Lancer ${n} charges d’éléphants`],['combo',[15,20,25],n=>`Atteindre un combo de ${n}`],['vag',[10,15,20],n=>`Repousser ${n} vagues`]];
function quetes(){if(S.qd===jour())return;S.qd=jour();const m=[0,1,2,3,4,5].sort(()=>R()-.5).slice(0,3);S.q=m.map(i=>{const k=R()*3|0;return{i,n:MODELE[i][1][k],v:0,g:25+k*15,p:0}});save()}
const av=(t,n,maxi)=>{for(const q of S.q)if(MODELE[q.i][0]===t)q.v=maxi?max(q.v,n):q.v+n};
// ---- sons synthétisés
let ac,sortie,mus;function audio(){if(!S.son)return;try{if(!ac){ac=new(window.AudioContext||webkitAudioContext)();sortie=ac.createDynamicsCompressor();sortie.connect(ac.destination);bruitB=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=bruitB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;vagues()}if(ac.state==='suspended')ac.resume()}catch(e){ac=null}}
let bruitB,gMer;const env=(g,t,a,v,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
function ton(f,f2,d,v,ty='sine',t=0,a=.004){if(!ac||!S.son)return;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f2,s+d);env(g,s,a,v,d);o.connect(g).connect(sortie);o.start(s);o.stop(s+a+d+.05)}
function souffle(f,q,d,v,t=0,f2=f,ty='bandpass'){if(!ac||!S.son)return;const b=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain(),s=ac.currentTime+t;b.buffer=bruitB;b.loop=true;l.type=ty;l.Q.value=q;l.frequency.setValueAtTime(f,s);l.frequency.exponentialRampToValueAtTime(f2,s+d);env(g,s,.004,v,d);b.connect(l).connect(g).connect(sortie);b.start(s,R());b.stop(s+d+.1)}
function vagues(){const b=ac.createBufferSource(),l=ac.createBiquadFilter(),o=ac.createOscillator(),og=ac.createGain();gMer=ac.createGain();b.buffer=bruitB;b.loop=true;l.type='lowpass';l.frequency.value=480;gMer.gain.value=S.son?.045:0;o.frequency.value=.11;og.gain.value=.028;o.connect(og).connect(gMer.gain);b.connect(l).connect(gMer).connect(sortie);b.start();o.start()}
const tamb=(t,v,g)=>{ton(g?92:160,g?46:120,g?.34:.13,v,'sine',t);souffle(g?300:1900,.8,g?.05:.06,v*.5,t)};
const MOTIF='D..tD.t.D.ttD.t.';let pasM=0,tM=0;// rythme de guerre, plus dense quand la vague avance
function musique(feu){if(!ac||!S.son)return;if(tM<ac.currentTime)tM=ac.currentTime+.06;while(tM<ac.currentTime+.18){const c=MOTIF[pasM%16],t=tM-ac.currentTime;if(c==='D')tamb(t,feu?.34:.13,1);else if(c==='t'&&feu)tamb(t,.13,0);if(feu&&pasM%64===0){const n=[110,98,123.5,82.4][(pasM/64)%4];for(const k of[1,1.5,2])ton(n*k,n*k,2.6,.035,'sawtooth',t,.5)}pasM++;tM+=feu?.145:.21}}
const cor=()=>{for(const[f,t,d]of[[147,0,.5],[220,.45,1.3]])for(const k of[1,2,3])ton(f*k*.985,f*k,d,.10/k,'sawtooth',t,.07)};
const barrit=()=>{for(const k of[1,1.5,2.02])ton(330*k,520*k,.5,.06,'sawtooth',0,.08),ton(520*k,260*k,.55,.06,'sawtooth',.48)};
const son={tir(){souffle(2600,1.5,.09,.07,0,900)},impact(){souffle(900,1,.06,.11);ton(150,70,.07,.08)},lance(){souffle(3400,6,.16,.12,0,1500);ton(1250,1100,.16,.018,'triangle')},choc(){ton(74,34,.42,.5);souffle(240,.6,.3,.25,0,80,'lowpass')},mort(){ton(170,80,.16,.07,'triangle');souffle(700,.8,.12,.08)},fus(l){const b=392*Math.pow(1.0595,l*2);[0,4,7,12].forEach((n,i)=>ton(b*Math.pow(1.0595,n),b*Math.pow(1.0595,n),.35,.09,'triangle',i*.05));souffle(5200,4,.35,.04,0,9000)},rec(){ton(520,780,.12,.1,'triangle');souffle(2400,2,.06,.05)},piece(){ton(1320,1320,.07,.04,'square');ton(1760,1760,.13,.035,'square',.06)},gagne(){cor();[523,659,784,1047].forEach((f,i)=>ton(f,f,.7,.1,'triangle',.5+i*.14))},perdu(){ton(220,70,1.3,.2,'sawtooth');ton(70,30,1.5,.5)}};
// ---- état
let G=null,Sc,W=1,H=1,drag=null,fx=[],pause=false,lent=0,finT=-1,temps=0,chap=-1,tuto=0;const su=$('sur'),k=su.getContext('2d');
const dit=t=>{$('dit').hidden=!t;if(t)$('dit').firstElementChild.textContent=t};
const gros=(t,s='')=>{const g=$('gros');g.textContent=t;if(s){const e=document.createElement('small');e.textContent=s;g.append(e)}g.classList.remove('on');void g.offsetWidth;g.classList.add('on')};
const ambi=c=>{if(c!==chap){chap=c;Sc.ambiance(c)}};
function jouer(n,sf=false){audio();G=J.partie(n,{...S.up},sf);fx=[];drag=null;pause=false;finT=-1;lent=0;$('menu').hidden=$('pan').hidden=true;$('jeu').hidden=false;ambi(sf?2:(n-1)/10|0);Sc.mode('jeu');hk='';tuto=n===1&&!S.et[1]?1:0;
 $('pts').innerHTML=sf?'':Array.from({length:G.nb},()=>'<i></i>').join('');gros(sf?'Siège sans fin':`Bataille ${n}`,sf?`Record : ${S.rec} vagues`:CHAP[(n-1)/10|0][0]);
 dit(tuto?'Glissez un archer sur l’autre pour les fusionner':n===2?'Nouveau : le lancier transperce toute sa colonne':n===5?'Nouveau : l’éléphant frappe 3 colonnes et repousse':n%5===0&&!sf?'Un général romain arrive à la dernière vague':'')}
let hk='';function hud(){const pl=G.grid.every(Boolean),c=J.cout(G),h=[Math.ceil(G.mur),G.or,G.vague,G.act,G.charge,pl,S.vit,c].join();if(h===hk)return;hk=h;const r=G.mur/G.max,m=$('mur');m.children[0].style.transform=m.children[1].style.transform=`scaleX(${r})`;m.children[1].style.filter=r>.5?'':r>.25?'hue-rotate(-75deg) saturate(1.6)':'hue-rotate(-130deg) saturate(2)';m.children[2].textContent=Math.ceil(G.mur);
 $('vague').textContent=G.sansFin?`Vague ${G.vague}`:`${G.vague}/${G.nb}`;[...$('pts').children].forEach((e,i)=>e.className=i<G.vague-(G.act?1:0)?'ok':i===G.vague-1?'la':'');$('vit').textContent='x'+S.vit;$('tres').textContent=G.or;
 $('rec').disabled=pl||G.or<c;$('rec').firstChild.data=pl?'Cour pleine':'Recruter';$('rec').lastElementChild.textContent=c;$('go').disabled=G.act;$('go').lastElementChild.textContent=G.act?'En cours':'Lancer la '+(G.vague+1);
 const p=G.charge/J.CHARGE;$('ru').style.setProperty('--c',p*100);$('ru').disabled=p<1;$('ru').classList.toggle('pret',p>=1);$('ru').querySelector('em').textContent=p<1?`${G.charge}/${J.CHARGE}`:'Charge'}
// ---- événements du combat
let dernMur=0,cs=0;const lim={};const un=(n,d,f)=>{if((lim[n]||0)<temps){lim[n]=temps+d;f()}};
function evts(){for(const e of G.ev){const x=e.x!=null?px(e.x):0,z=e.p!=null?pz(e.p):0,y=e.x!=null?Sc.hs(x,z):0;
 if(e.k==='mort'){Sc.mort(e.e,e.x,e.p);fx.push({x,y:y+2,z,t:0,s:'+'+e.g,c:'#ffd35c',n:19});un('mort',.05,son.mort);av('tues',1);av('combo',G.cmax,1);if(e.t==='boss'){Sc.secoue(.8);Sc.etinc(x,y+1.5,z,40,[1,.7,.2],1.6);Sc.onde(x,y+.1,z,7);son.choc();lent=1}else if(e.t==='bel'){Sc.secoue(.4);Sc.poussiere(x,y,z,14,1.7);son.choc()}}
 else if(e.k==='tir')un('tir',.06,son.tir);else if(e.k==='impact'){Sc.etinc(x,y+1.1,z+.3,3,[1,.75,.45],.6);un('imp',.06,son.impact)}
 else if(e.k==='crit')fx.push({x,y:y+2.3,z,t:0,s:'Critique !',c:'#ff7a3c',n:22});
 else if(e.k==='lance'){un('lance',.08,son.lance);for(const[a,b]of e.q){const X=px(a),Z=pz(b);Sc.etinc(X,Sc.hs(X,Z)+1,Z+.3,5,[.8,.9,1],.8)}const X=px(e.i%5);for(let i=0;i<5;i++)Sc.poussiere(X,-2.15,-6-i*3.4,1,.7)}
 else if(e.k==='choc'){un('choc',.15,son.choc);Sc.secoue(.13);Sc.onde(px(e.i%5),-2.0,-9,5.2);Sc.poussiere(px(e.i%5),-2.1,-7.5,8,1.6)}
 else if(e.k==='combo'){gros('Combo x'+e.n,e.n>=20?'Carthage vous acclame !':e.n>=10?'Impressionnant !':'');ton(440+e.n*18,660+e.n*22,.2,.1,'triangle')}
 else if(e.k==='general'){gros('Le général romain !','Il attend derrière la vague');cor()}
 else if(e.k==='bonus'){gros('Vague repoussée',`+${e.g} or`);son.piece();av('vag',1)}}G.ev.length=0;
 if(G.mur<dernMur-.01&&temps>cs){cs=temps+.5;Sc.secoue(.09);souffle(190,.7,.14,.2);$('rouge').style.opacity=.25+.5*(1-G.mur/G.max)}else if(temps>cs)$('rouge').style.opacity=0;dernMur=G.mur}
// ---- calque 2D : vies, niveaux, textes
const txt=(s,x,y,n,c,al=1)=>{k.globalAlpha=al;k.font=`800 ${n}px Tajawal,sans-serif`;k.textAlign='center';k.lineWidth=n*.22;k.lineJoin='round';k.strokeStyle='#1a0b06';k.strokeText(s,x,y);k.fillStyle=c;k.fillText(s,x,y);k.globalAlpha=1};
function calque(dt){const d=su.width/W;k.setTransform(d,0,0,d,0,0);k.clearRect(0,0,W,H);if(!G)return;
 for(const e of G.en){if(e.hp>=e.max&&e.t!=='boss')continue;const X=px(e.x),Z=pz(e.p),[a,b]=Sc.proj(X,Sc.hs(X,Z)+Sc.haut[e.t],Z),u=Sc.proj(X+.5,Sc.hs(X,Z)+Sc.haut[e.t],Z)[0]-a,w=max(16,u*(e.t==='boss'?3.4:1.5)),h=e.t==='boss'?7:4;k.fillStyle='#120806dd';k.beginPath();k.roundRect(a-w/2-1,b-h/2-1,w+2,h+2,3);k.fill();k.fillStyle=e.t==='boss'?'#ffb52e':'#ff4e3a';k.beginPath();k.roundRect(a-w/2,b-h/2,w*max(.03,e.hp/e.max),h,2);k.fill()}
 if(!G.fin)G.grid.forEach((u,i)=>{if(!u||drag&&drag.i===i)return;const[a,b]=Sc.proj(px(i%5)-(u.f===2?.62:.50),u.f===2?1.95:1.55,ZR[i/5|0]+.1);k.fillStyle='#170b08';k.beginPath();k.arc(a,b,12.5,0,T2);k.fill();k.fillStyle=TEINTE[min(8,u.l-1)].getStyle();k.beginPath();k.arc(a,b,10.5,0,T2);k.fill();k.fillStyle=u.l===8?'#170b08':'#fff';k.font='800 15px Tajawal,sans-serif';k.textAlign='center';k.fillText(u.l,a,b+5)});
 for(const f of fx){f.t+=dt*1.25;const[a,b]=Sc.proj(f.x,f.y+f.t*1.1,f.z);txt(f.s,a,b,f.n*(f.t<.15?.6+f.t*3.3:1.1),f.c,1-max(0,f.t-.5)*2)}fx=fx.filter(f=>f.t<1);
 if(tuto===1&&!drag&&!G.fin){const q=(temps*.7)%1,u=min(1,q*1.5),A=Sc.proj(px(1),.5,ZR[1]),B=Sc.proj(px(3),.5,ZR[1]),x=A[0]+(B[0]-A[0])*u*u*(3-2*u),y=A[1]+(B[1]-A[1])*u;k.globalAlpha=q>.8?(1-q)*5:1;k.fillStyle='#fff';k.strokeStyle='#170b08';k.lineWidth=3;k.beginPath();k.arc(x,y,13,0,T2);k.fill();k.stroke();k.beginPath();k.arc(x,y,20+4*sin(temps*8),0,T2);k.strokeStyle='#fff';k.stroke();k.globalAlpha=1}}
// ---- gestes
const cv=$('cv'),caseA=p=>{if(!p)return-1;const c=Math.round(p.x/CW+2);let r=-1;ZR.forEach((z,i)=>{if(Math.abs(p.z-z)<.98)r=i});return c>=0&&c<5&&r>=0?r*5+c:-1};
const P=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const surU=(x,y)=>{let i=caseA(Sc.sol(x,y,.0));const j=caseA(Sc.sol(x,y,1.0));if(j>=0&&G.grid[j]&&(i<0||!G.grid[i]))i=j;return i};
cv.onpointerdown=e=>{audio();if(!G||G.fin||pause||drag)return;const[x,y]=P(e),i=surU(x,y);if(i>=0&&G.grid[i]){const p=Sc.sol(x,y,0);drag={i,x:p.x,z:p.z,id:e.pointerId,c:i};try{cv.setPointerCapture(e.pointerId)}catch(_){}}};
cv.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;const p=Sc.sol(...P(e),0);if(p){drag.x=max(-5,min(5,p.x));drag.z=max(-1,min(5.4,p.z));drag.c=caseA(p)}};
cv.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;const d=drag;drag=null;if(d.c<0)return;const r=J.poser(G,d.i,d.c);if(r==='fusion'){const X=px(d.c%5),Z=ZR[d.c/5|0],l=G.grid[d.c].l,c=TEINTE[min(8,l-1)];Sc.etinc(X,.9,Z,22+l*4,[c.r*2+.5,c.g*2+.4,c.b*2+.2],1);Sc.etinc(X,.9,Z,12);Sc.onde(X,.06,Z,1.9,'#ffe0a0',.6);son.fus(l);try{navigator.vibrate?.(18)}catch(_){}fx.push({x:X,y:2,z:Z,t:0,s:'Niveau '+l,c:'#ffe7a8',n:21});av('fus',1);if(l===5)gros('Unité d’élite !','Niveau 5 atteint');if(tuto===1){tuto=2;dit('Bravo ! Recrutez, puis lancez la vague')}}else if(r==='bouge')souffle(600,1,.07,.08)};
cv.onpointercancel=()=>drag=null;
$('rec').onclick=()=>{audio();if(!G||G.fin)return;const i=J.recruter(G);if(i>=0){son.rec();const X=px(i%5),Z=ZR[i/5|0];Sc.poussiere(X,.02,Z,6,.7);Sc.onde(X,.05,Z,1.2,'#9fe8ff',.45);if(tuto===2&&G.or<J.cout(G))dit('Lancez la vague quand vous êtes prêt')}};
$('ru').onclick=()=>{if(G&&J.ruee(G)){barrit();son.choc();gros('La charge !');av('ruee',1)}};
$('go').onclick=()=>{audio();if(G&&J.lancer(G)){dit('');cor();pasM=0}};$('vit').onclick=()=>{S.vit=S.vit%3+1;save()};
// ---- panneaux
const pan=h=>{$('pan').firstElementChild.innerHTML=h;$('pan').hidden=false},clic=(i,f)=>$(i).onclick=f;
function enPause(){if(!G||G.fin||pause)return;pause=true;drag=null;const QN=['Fluide','Équilibrée','Maximale'];pan(`<h2>Pause</h2><button id="p1" class="or">Reprendre</button><button id="p2"></button><button id="p4"></button><button id="p3">Quitter la bataille</button>`);const l=()=>{$('p2').textContent=S.son?'Son : activé':'Son : coupé';$('p4').textContent='Qualité : '+QN[Sc.qualite]};l();clic('p1',()=>{pause=false;$('pan').hidden=true});clic('p2',()=>{S.son=S.son?0:1;if(gMer)gMer.gain.value=S.son?.045:0;save();l()});clic('p4',()=>{S.ql=Sc.qualite=(Sc.qualite+1)%3;save();l()});clic('p3',menu)}
$('pause').onclick=enPause;document.addEventListener('visibilitychange',()=>{if(document.hidden){enPause();ac?.suspend()}else if(S.son)ac?.resume()});
const ETO='<path d="M24 3l6.3 13.6 14.9 1.8-11 10.2 2.9 14.7L24 36l-13.1 7.3 2.9-14.7-11-10.2 14.9-1.8z"/>';
function bilan(){const g=G,ok=g.fin==='gagne',n=ok?J.etoiles(g):0,gain=ok?J.gainVictoire(g,n):J.gainDefaite(g);let rec=0;if(ok){if(!S.et[g.niv])rec=2;S.et[g.niv]=max(S.et[g.niv]||0,n);S.niv=max(S.niv,min(J.NIVEAUX,g.niv+1));av('gag',1)}if(g.sansFin&&g.vague>S.rec){S.rec=g.vague;rec=1}S.gem+=gain;save();const der=ok&&g.niv===J.NIVEAUX;
 pan(`<h2>${der?'Carthage est éternelle !':ok?'Victoire !':g.sansFin?(rec?'Nouveau record !':'Le siège s’achève'):'Le rempart est tombé'}</h2>${ok?`<div id="et" role="img" aria-label="${n} étoiles sur 3">${[0,1,2].map(i=>`<svg viewBox="0 0 48 48" class="${i<n?'on':''}" style="animation-delay:${.25+i*.22}s">${ETO}</svg>`).join('')}</div>`:''}<div id="bil"><div><b>${g.tues}</b><span>vaincus</span></div><div><b>x${g.cmax}</b><span>combo</span></div><div><b id="ga">${gain}</b><span>talents</span></div></div><button id="p4">Doubler le butin (pub simulée)</button><button id="p5" class="feu">${ok&&!der?'Bataille suivante':'Rejouer'}</button><button id="p6">Renforts et campagne</button>`);
 clic('p4',()=>{const b=$('p4');b.disabled=true;b.textContent='Vidéo…';setTimeout(()=>{S.gem+=gain;save();if(b.isConnected){$('ga').textContent=gain*2;b.textContent='Butin doublé';son.piece()}},1800)});clic('p5',()=>jouer(ok&&!der?g.niv+1:g.niv,g.sansFin));clic('p6',menu)}
// ---- menu
const AM=[['arme','Forges puniques','+10 % de dégâts'],['mur','Maçons de Byrsa','+20 points de rempart'],['or','Marchands de Kerkouane','+12 or au départ']];
function menu(){G=null;pause=false;drag=null;$('jeu').hidden=$('pan').hidden=true;$('rouge').style.opacity=0;$('menu').hidden=false;$('menu').scrollTop=0;quetes();ambi(0);Sc.mode('menu');rendu()}
function rendu(){const et=Object.values(S.et).reduce((a,b)=>a+b,0),r=RANG.filter(x=>x[0]<=et).pop(),sv=RANG[RANG.indexOf(r)+1],ch=(S.niv-1)/10|0;$('ra').textContent=`${r[1]}, ${et} étoiles`+(sv?` (encore ${sv[0]-et} pour ${sv[1]})`:'');$('ge').textContent=S.gem;
 $('jouer').innerHTML=`Jouer la bataille ${S.niv}<small>${CHAP[ch][0]}</small>`;const ou=S.niv>5;$('sf').disabled=!ou;$('sf').textContent=ou?`Siège sans fin, record ${S.rec}`:'Siège sans fin, après la bataille 5';
 const pris=S.cd===jour(),suite=S.cd===jour(-1)||pris,c=suite?S.cj:0;$('jours').innerHTML=CADEAU.map((g,i)=>{const f=i<(pris&&c%7===0?7:c%7),la=!pris&&i===c%7;return`<div class="${f?'ok':la?'la':''}">${g}<small>J${i+1}</small></div>`}).join('');$('cad').disabled=pris;$('cad').textContent=pris?'Revenez demain':`Recevoir ${CADEAU[c%7]} talents`;
 $('que').innerHTML=S.q.map((q,i)=>{const v=min(q.v,q.n);return`<div class="l"><div><b>${MODELE[q.i][2](q.n)}</b>${v}/${q.n}<div class="q"><i style="width:${v/q.n*100}%"></i></div></div><button data-q="${i}" class="${v>=q.n&&!q.p?'or':''}" ${v<q.n||q.p?'disabled':''}>${q.p?'Reçu':'+'+q.g}</button></div>`}).join('');
 $('am').innerHTML=AM.map(([a,n,d])=>{const p=J.prix(S.up[a]),m=S.up[a]>=J.UPMAX;return`<div class="l"><div><b>${n}, niveau ${S.up[a]}</b>${d}</div><button data-k="${a}" class="${!m&&S.gem>=p?'or':''}" ${m||S.gem<p?'disabled':''}>${m?'Max':p}</button></div>`}).join('');
 $('camp').innerHTML=CHAP.map(([n,d],q)=>`<div class="ch"><h3>${n}</h3><p>${d}</p><div class="g">${Array.from({length:10},(_,i)=>{const b=q*10+i+1;return`<button data-n="${b}" aria-label="Bataille ${b}, ${S.et[b]||0} étoiles" class="${b===S.niv?'la':''} ${b%5?'':'bo'}" ${b>S.niv?'disabled':''}>${b}<small>${'★'.repeat(S.et[b]||0)}</small></button>`}).join('')}</div></div>`).join('')}
$('am').onclick=e=>{const a=e.target.dataset.k;if(a&&S.gem>=J.prix(S.up[a])&&S.up[a]<J.UPMAX){audio();S.gem-=J.prix(S.up[a]);S.up[a]++;save();son.fus(2);rendu()}};
$('que').onclick=e=>{const q=S.q[e.target.dataset.q];if(q&&q.v>=q.n&&!q.p){audio();q.p=1;S.gem+=q.g;save();son.piece();rendu()}};
$('cad').onclick=()=>{if(S.cd===jour())return;audio();const c=S.cd===jour(-1)?S.cj:0;S.gem+=CADEAU[c%7];S.cj=c+1;S.cd=jour();save();son.gagne();rendu()};
$('camp').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)jouer(+b.dataset.n)};$('jouer').onclick=()=>jouer(S.niv);$('sf').onclick=()=>jouer(20,true);
// ---- boucle + qualité automatique
function taille(){const r=$('app').getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;const d=min(2,devicePixelRatio||1);su.width=W*d;su.height=H*d;Sc.taille(W,H)}
let avant=0,im=0,tq=0;function boucle(ms){requestAnimationFrame(boucle);const br=(ms-avant)/1000;avant=ms;const dt=min(.05,br);temps+=dt;if(document.hidden)return;
 im++;tq+=br;if(tq>3){const f=im/tq;im=0;tq=0;if(S.ql==null&&temps>4&&f<34&&Sc.qualite>0)Sc.qualite--}
 if(lent>0)lent=max(0,lent-dt);const v=lent>0?.3:1;
 if(G&&!pause){if(!G.fin){for(let i=0;i<S.vit;i++)J.pas(G,dt*v);evts();if(G.fin){evts();finT=0;drag=null;if(G.fin==='gagne'){son.gagne();lent=.7;gros('Victoire !')}else{son.perdu();Sc.secoue(1);Sc.poussiere(0,0,-1.5,30,3)}}}else if(finT>=0){finT+=dt;if(G.fin==='gagne'&&R()<dt*9)Sc.etinc((R()-.5)*8,2.5+R()*2,R()*3-1,14,[1+R(),.6+R()*.6,.2+R()],.9);if(finT>2.3){finT=-1;bilan()}}hud();musique(G.act&&!G.fin)}
 if(G){const d=drag&&G.grid[drag.i];Sc.cases.forEach((c,i)=>{const u=G.grid[i],ok=d&&i!==drag.i&&u&&u.f===d.f&&u.l===d.l,c0=ok?(i===drag.c?1.3:.75+.25*sin(temps*7)):d&&i===drag.c?.5:0;c.uniforms.k.value+=(c0-c.uniforms.k.value)*min(1,dt*14)})}
 Sc.dessiner(G,drag,temps,pause?0:dt*v,!pause);calque(pause?0:dt)}
// ---- démarrage
(async()=>{try{Sc=await creer(cv,p=>$('jauge').firstElementChild.style.transform=`scaleX(${p})`)}catch(e){console.error(e);$('et0').textContent='Le décor 3D n’a pas pu se charger. Vérifiez votre connexion puis rechargez la page.';return}
 if(S.ql!=null)Sc.qualite=S.ql;new ResizeObserver(taille).observe($('app'));taille();menu();requestAnimationFrame(t=>{avant=t;boucle(t);setTimeout(()=>{$('charge0').style.opacity=0;setTimeout(()=>$('charge0').remove(),500)},250)});window.CD={get G(){return G},Sc,jouer,menu,J,S}})();
