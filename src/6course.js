/* ---------- Parcours : 100 stages tracés par graine, toujours les mêmes à chaque essai ---------- */
const LW=2.3,RW=4.1,GR=26,JV=9.6; // largeur de voie, demi-toit, gravité, impulsion
const rngOf=n=>{let a=(n*2654435761)>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
/* premier stage où chaque mouvement apparaît */
const LEARN={jump:1,vault:1,slide:2,climb:3,dodge:4,beam:5,wall:6,fen:7,roll:8,tramp:11,swing:14,zip:17,mob:34,couloir:13,pente:16,garde:3,corde:22};
const fy=(f,d)=>f.k=='pente'?f.y+(f.y1-f.y)*Math.max(0,Math.min(1,(d-f.z0)/(f.z1-f.z0))):f.y;
const warp=(u,c)=>u<c?u/c*.47:.47+(u-c)/(1-c)*.53;
/* difficulté de 0 à 1 du stage 1 au stage 200, toujours croissante */
/* stages où l'on défend la cité : plus d'adversaires */
const DEF=n=>n%10==4||n%10==2&&n>10;
const dur=n=>Math.max(0,Math.min(1,(n-1)/199));
/* graine choisie par stage pour que chaque stage soit au moins aussi dense que le précédent (tools : test_courbe.mjs) */
const SALT=globalThis.SALT_||[0,13,5,13,1,3,5,18,59,15,47,48,29,1,54,5,30,24,46,49,66,8,30,50,28,38,33,15,12,61,55,45,44,65,3,62,2,45,42,36,22,32,59,10,22,29,59,23,48,20,52,62,1,10,68,5,23,63,48,26,68,43,62,31,1,43,3,39,57,7,4,41,34,16,11,13,12,30,19,27,15,3,22,9,21,7,9,3,8,7,2,28,1,22,19,3,4,6,12,2,12,20,15,4,10,18,17,5,17,5,1,1,2,17,14,25,3,40,3,44,2,22,3,1,34,4,6,4,29,2,28,5,52,1,59,9,14,15,18,9,44,13,1,1,29,35,5,5,3,4,9,12,5,22,4,1,1,13,13,4,7,16,49,18,2,11,21,24,27,10,1,9,10,4,14,10,12,19,7,14,57,21,60,10,5,10,17,50,37,50,5,19,69,23,26,21,28,13,4,20,42];
const stageV=n=>9.8+Math.min(n,8)*.12+Math.min(n,100)*.083+Math.max(0,n-100)*.034,stageL=n=>310+Math.min(n,100)*7+Math.max(0,n-100)*3.2;
function makeCourse(n,lg,sd=0,ft=0){
 if(!sd&&DEF(n))ft=1;
 const R=rngOf(n*7+13+(sd||(SALT[n]||0)*1000)),r=(a,b)=>a+R()*(b-a),P=a=>a[R()*a.length|0],v=stageV(n)*(lg?1.09:1),L=stageL(n),df=Math.min(1,(n-1)/82*.9+(n>3?.12:0)+(lg?.12:0)),dx=Math.max(0,Math.min(1,(n-35)/145)),u_=dur(n);
 const C={n,v,L,df,roofs:[],obs:[],walls:[],bars:[],zips:[],coins:[],items:[],way:[],tips:[]};
 let z=-14,y=0,lane=0,last='',lc='',seenT={};
 const tip=(k,z)=>{if(LEARN[k]===n&&(seenT[k]=(seenT[k]||0)+1)<=2||n===1&&(k=='jump'||k=='vault')&&(seenT[k]=(seenT[k]||0)+1)<=2)C.tips.push({k,z})};
 const way=(z,l,a,o)=>C.way.push({z,l,a,o});
 const coinsL=(l,a,b,y)=>{for(let q=a;q<=b;q+=1.7)C.coins.push({l,z:q,y:y+.8})};
 const arc=(z0,len,l,y0,h,y1=y0)=>{const m=Math.max(4,Math.round(len/1.6));for(let i=0;i<=m;i++){const u=i/m;C.coins.push({l,z:z0+u*len,y:y0+(y1-y0)*u+h*4*u*(1-u)+.95})}};
 const have=k=>n>=LEARN[k];
 const force=[];for(const k of['climb','beam','wall','roll','tramp','swing','zip','couloir','pente','corde'])if(LEARN[k]===n)force.push(k,'gap',k);
 /* un toit avec ses obstacles */
 /* écart entre deux gestes : 1,25 s au début, 0,56 s au stage 200, et il se resserre vers la fin du stage */
 const G0=Math.round((.56+.69*Math.pow(1-u_,3.4)-(lg?.02:0))*1e4)/1e4,rowGap=()=>v*G0*(1.05-.10*Math.min(1,z/L))*r(.95,1.07);
 function roof(len,first,inn){
  const z0=z,z1=z+len,f={z0,z1,y,k:'roof',i:C.roofs.length};if(inn)f.inn=z1-v*.72;C.roofs.push(f);let q=first?26:z0+v*((/roll|drop|zip|tramp|swing|climb/.test(lc)?1.02:.76)-.1*df),end=inn?z1-v*1.75:z1-v*(.62-.1*df),rows=0;const free=[];let q0=first?8:z0+1;
  while(q<end){const L0=[],n0=lane;
   const T=[];T.push(['mur',3]);if(have('slide'))T.push(['tuyau',3]);if(n>2)T.push(['clim',2],['verriere',1.6]);if(have('dodge'))T.push(['citerne',3],['deux',1.5+df*4]);if(have('fen'))T.push(['fen',2.6]);if(n>9)T.push(['linge',2]);if(n>22)T.push(['mix',1+df*5.5]);if(have('mob'))T.push(['chariot',1+df*3.4]);
   if(have('garde'))T.push(['garde',(3+df*3)*(ft?2.4:1)]);if(n>7&&!inn)T.push(['duo',(1.8+df*2.4)*(ft?3:1)]);if(n>11&&!inn)T.push(['bande',(1.8+df*2.2)*(ft?3:1)]);if(inn)for(let i=T.length;i--;)if(!/mur|tuyau|clim|citerne|deux|garde/.test(T[i][0]))T.splice(i,1);
   let s=0;for(const t of T)if(t[0]!=last)s+=t[1];let u=R()*s,k='mur';for(const t of T){if(t[0]==last)continue;u-=t[1];if(u<=0){k=t[0];break}}
   if(n==1)k=rows%2||C.roofs.length<3?'mur':'clim';if(LEARN.slide==n&&C.roofs.length<3&&rows%2==0)k='tuyau';if(LEARN.fen==n&&rows%2==0&&C.roofs.length<4)k='fen';if(LEARN.dodge==n&&C.roofs.length<4&&rows%2==0)k=P(['citerne','deux']);if(LEARN.mob==n&&rows%2==0&&C.roofs.length<5)k='chariot';
   last=k;const O=(ty,ls,o)=>{const e={ty,ls,z:q,l:.5,h:1,y0:0,y,...o};C.obs.push(e);return e};
   if(LEARN.garde==n&&rows%2==0&&C.roofs.length<6)k='garde';if(!inn&&dx>0&&R()<.10+.34*dx&&q+v*1.1<end)k=P(n>110&&q+v*2<end?['glisvol','zigzag','volglis','triple','zigzag3']:['glisvol','zigzag','volglis']);if(k!=last)last=k;
   if(k=='garde'){const o=O('garde',[lane],{l:.7,h:1.9,mv:0});tip('garde',q);P([-1,1]);way(q,lane,'k',o)}
   /* deux gardes à la suite, ou une bande qui barre les trois voies */
   else if(k=='duo'){for(let i=0;i<2;i++){if(i){if(q+v*1.02>end)break;q+=v*(1.02-.16*dx)}const o=O('garde',[lane],{l:.7,h:1.9});way(q,lane,'k',o)}}
   else if(k=='bande'){for(const l of[-1,0,1]){const o=O('garde',[l],{l:.7,h:1.9});if(l==lane)way(q,lane,'k',o)}}
   else if(k=='mur'){const o=O('mur',[-1,0,1],{l:.45,h:.95});tip('vault',q);way(q,lane,'v',o)}
   else if(k=='fen'){const o=O('fen',[-1,0,1],{l:.35,h:.95});tip('fen',q);way(q,lane,'v',o)}
   else if(k=='tuyau'){const o=O('tuyau',[-1,0,1],{l:.5,h:2.1,y0:1.05,v:P([0,1])});tip('slide',q);way(q,lane,'s',o)}
   else if(k=='verriere'){const l=P([-1,0,1]),ls=R()<.4+.4*df?[-1,0,1]:[l,l==1?0:l+1],o=O('verriere',ls,{l:1.9,h:.42});way(q,lane,ls.includes(lane)?'j':'',o)}
   else if(k=='clim'){const ls=R()<.5?[lane]:[lane,lane==1?0:lane+1],o=O('clim',ls,{l:.8,h:1});way(q,lane,'v',o)}
   else if(k=='citerne'){const l=lane,o=O('citerne',[l],{l:1.3,h:2.2,v:P([0,1,2])});tip('dodge',q);const t=l?0:P([-1,1]);lane=t;way(q,t,'',o)}
   else if(k=='deux'){const fr=lane?P([0,-lane]):P([-1,1]),o=O('citerne',[-1,0,1].filter(a=>a!=fr),{l:1.3,h:2.2,v:P([0,1,2])});tip('dodge',q);lane=fr;way(q,fr,'',o)}
   /* enchaînements des grands stages : deux gestes liés */
   else if(k=='glisvol'){const a=O('tuyau',[-1,0,1],{l:.5,h:2.1,y0:1.05,v:P([0,1])});way(q,lane,'s',a);q+=v*(.86-.1*dx);const o=O('mur',[-1,0,1],{l:.45,h:.95});way(q,lane,'v',o)}
   else if(k=='volglis'){const a=O('mur',[-1,0,1],{l:.45,h:.95});way(q,lane,'v',a);q+=v*(.92-.1*dx);const o=O('linge',[-1,0,1],{l:.2,h:2.3,y0:1.0});way(q,lane,'s',o)}
   else if(k=='zigzag'){for(let i=0;i<2;i++){if(i)q+=v*(.80-.1*dx);const fr=lane?0:P([-1,1]);O('citerne',[-1,0,1].filter(a=>a!=fr),{l:1.3,h:2.2,v:P([0,1,2])});lane=fr;way(q,fr,'',C.obs[C.obs.length-1])}}
   else if(k=='triple'){for(let i=0;i<3;i++){if(i)q+=v*(i==1?.84:.90);const s=i%2==0,o=s?O('tuyau',[-1,0,1],{l:.5,h:2.1,y0:1.05,v:P([0,1])}):O('mur',[-1,0,1],{l:.45,h:.95});way(q,lane,s?'s':'v',o)}}
   else if(k=='zigzag3'){for(let i=0;i<3;i++){if(i)q+=v*.74;const fr=lane?0:P([-1,1]);O('citerne',[-1,0,1].filter(a=>a!=fr),{l:1.3,h:2.2,v:P([0,1,2])});lane=fr;way(q,fr,'',C.obs[C.obs.length-1])}}
   else if(k=='linge'){const o=O('linge',[-1,0,1],{l:.2,h:2.3,y0:1.0});way(q,lane,'s',o)}
   else if(k=='mix'){const a=[-1,0,1];for(let i=2;i>0;i--){const j=R()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}if(Math.abs(a[2]-lane)>1&&df<.5){const t=a[2];a[2]=a[0];a[0]=t}O('citerne',[a[0]],{l:1.3,h:2.2,v:P([0,1,2])});const w=R()<.5;const o=w?O('clim',[a[1]],{l:.8,h:1}):O('tuyau',[a[1]],{l:.5,h:2.1,y0:1.05,v:2});O('citerne',[a[2]],{l:1.3,h:2.2,v:P([0,1,2])});lane=a[1];way(q,lane,w?'v':'s',o)}
   else if(k=='chariot'){const s=P([-1,1]),o=O('chariot',[s,0],{l:1.1,h:1.9,mv:s});tip('mob',q);lane=-s;way(q,-s,'',o)}
   if(q-q0>5)free.push([n0,q0,q-v*.33,lane]);q0=q+v*.32;q+=rowGap();rows++}
  if(z1-q0>5)free.push([lane,q0,z1-2,lane]);
  if(inn){for(const o of C.obs)if(o.z>z0&&o.y==y&&o.ty!='garde')o.inn=1;q=f.inn;const o={ty:'fen',ls:[-1,0,1],z:q,l:.35,h:.95,y0:0,y,inn:1};C.obs.push(o);way(q,lane,'v',o)}
  for(const[a,s,e,b]of free){if(R()<.82){const m=(s+e)/2;if(a==b)coinsL(a,s,e,y);else{coinsL(a,s,m-1,y);coinsL(b,m+1,e,y)}}}
  z=z1;return f}
 let guard=0;const bal=()=>y>4?-1:y<-3?1:0;
 roof(Math.max(40,v*4.4),1);
 while(z<L-v*3&&guard++<200){
  const T=[['gap',4]];if(have('climb'))T.push(['climb',bal()>=0?2.6:.3]);if(n>1)T.push(['drop',bal()<=0?2:.3]);if(have('beam'))T.push(['beam',1.8]);if(have('wall'))T.push(['wall',2.2+df]);if(have('roll'))T.push(['roll',bal()<=0?2.2:.2]);if(have('tramp'))T.push(['tramp',bal()>=0?1.8:.2]);if(have('swing'))T.push(['swing',2]);if(have('zip'))T.push(['zip',bal()<=0?1.4:.2]);if(n>45)T.push(['wall2',2]);if(n>38)T.push(['swing2',1.6]);if(have('couloir'))T.push(['couloir',2.4]);if(have('pente'))T.push(['pente',bal()<=0?2.2:.2]);if(have('corde'))T.push(['corde',2]);if(n>28)T.push(['iles',1.6+df]);
  let k;if(force.length&&C.roofs.length>1)k=force.shift();else{let s=0;for(const t of T)if(t[0]!=lc)s+=t[1];let u=R()*s;k='gap';for(const t of T){if(t[0]==lc)continue;u-=t[1];if(u<=0){k=t[0];break}}}
  if(n==1)k='gap';lc=k;const e=z;C.roofs[C.roofs.length-1].out=k;
  if(k=='gap'){const g=v*r(.35+.12*df,.45+.2*df);tip('jump',e);way(e,lane,'J',{g});arc(e-v*.1,g+v*.25,lane,y,1.5);z+=g;y+=r(-.3,.3)*(n>1?1:0)}
  else if(k=='drop'){const g=v*r(.36,.5+.12*df),dy=r(1,1.6);way(e,lane,'J',{g});arc(e-v*.1,g+v*.3,lane,y,1.4,y-dy);z+=g;y-=dy}
  else if(k=='climb'){const g=n<6?0:v*r(0,.3),dy=r(1.9,2.4+.3*df);tip('climb',e+g);way(e+g,lane,'C',{g});z+=g;y+=dy}
  else if(k=='roll'){const g=v*r(.4,.55+.1*df),dy=r(2.6,3.6);tip('roll',e);C.roofs[C.roofs.length-1].hard=1;way(e,lane,'R',{g});arc(e-v*.1,g+v*.35,lane,y,1.3,y-dy);z+=g;y-=dy}
  else if(k=='beam'){let m=n>30&&R()<.5?2:1,l=lane||P([-1,1]);if(n<12)l=lane;tip('beam',e);for(let i=0;i<m;i++){const len=v*r(.9,1.3),g=i?v*.36:0;if(i){way(z,l,'J',{g});z+=g}C.roofs.push({z0:z-.05,z1:z+len,y,k:'beam',l,i:C.roofs.length});way(z,l,'',{});coinsL(l,z+1,z+len-1,y);z+=len;lane=l}z+=0}
  else if(k=='wall'||k=='wall2'){let s=lane||P([-1,1]),a=e;for(let i=0;i<(k=='wall2'?2:1);i++){const len=v*r(.95,1.25+.3*df),g0=v*.26;tip('wall',a);if(i)a+=v*.34;C.walls.push({z0:a+g0*.5,z1:a+g0+len,s,y});way(a,s,i?'W2':'W',{});for(let q=a+g0+1;q<a+g0+len;q+=1.7)C.coins.push({l:s*1.12,z:q,y:y+1.7});a+=g0+len;s=-s}lane=0;z=a+v*.36;C.roofs[C.roofs.length-1].wl=1}
  else if(k=='swing'||k=='swing2'){let a=e;for(let i=0;i<(k=='swing2'?2:1);i++){const b=a+(i?v*.5:v*.4);C.bars.push({z:b,y:y+2.95});if(!i){tip('swing',a);way(a,lane,'S',{})}a=b+1.2}arc(a,v*.5,lane,y+.8,.8,y);z=a+v*.5}
  else if(k=='zip'){const len=v*r(2.2,3.2),dy=r(2,3.4),l=lane;tip('zip',e);C.zips.push({z0:e-1.2,z1:e+len,y0:y+2.75,y1:y-dy+3.1,l});way(e,l,'Z',{});for(let q=e+3;q<e+len-1;q+=1.9)C.coins.push({l,z:q,y:y+.7-(dy-.35)*(q-e)/len+.7});z+=len-1;y-=dy}
  else if(k=='couloir'){const g=v*r(.32,.42);tip('couloir',e);way(e,lane,'J',{g});arc(e-v*.05,g+v*.2,lane,y,1.2);z+=g;roof(v*r(3.7,4.6),0,1);const g2=v*r(.34,.44);way(z,lane,'J',{g:g2});arc(z-v*.1,g2+v*.25,lane,y,1.4);C.roofs[C.roofs.length-1].out='gap';z+=g2}
  else if(k=='pente'){const len=v*r(1.5,2.1),dy=r(2.4,3.4);tip('pente',e);C.roofs.push({z0:z-.05,z1:z+len,y,y1:y-dy,k:'pente',i:C.roofs.length});for(let q=2;q<len-1;q+=1.7)C.coins.push({l:lane,z:z+q,y:y-dy*q/len+.6});z+=len;y-=dy;const g=v*r(.36,.48);way(z,lane,'J',{g});arc(z-v*.05,g+v*.2,lane,y,1.4);z+=g}
  else if(k=='corde'){tip('corde',e);const b={z:e+v*.4,y:y+2.95,r:1,L:v*.85,ry:y};C.bars.push(b);way(e,lane,'S',{});for(let q=0;q<6;q++)C.coins.push({l:0,z:b.z+v*.14*q,y:y+1-Math.sin(q/5*Math.PI)*.8+.8});lane=0;z=e+v*.4+v*.85+v*.48}
  else if(k=='tramp'){const s=v*.35,w=v*.62;tip('tramp',e);C.roofs.push({z0:e+s,z1:e+s+w,y:y-1.2,k:'tramp',i:C.roofs.length});way(e,lane,'J',{g:v*.5});arc(e+s+w*.6,v*.85,lane,y-1.2,3.2,y+2.1);z=e+s+v*.8;y+=2.1}
  else if(k=='iles'){const m=2+(R()*2|0);for(let i=0;i<m;i++){const g=v*r(.32,.42);way(z,lane,'J',{g});arc(z-v*.05,g+v*.15,lane,y,1.4);z+=g;const len=v*r(.62,.8);C.roofs.push({z0:z,z1:z+len,y,k:'ilot',i:C.roofs.length,out:'gap'});z+=len}const g=v*.36;way(z,lane,'J',{g});z+=g}
  roof(v*r(1.7,3.3+.5*df))}
 {const g=C.roofs[C.roofs.length-1];g.last=1;g.z1+=60;C.L=z+8;C.obs=C.obs.filter(o=>o.z<z-1);C.way=C.way.filter(w=>w.z<z-1||w.a!='v'&&w.a!='s')}
 /* bonus */
 const F=C.roofs.filter(f=>f.k=='roof'&&!f.last&&f.i>1);const m=1+(n>12)+(n>50);for(let i=0;i<m&&F.length;i++){const f=F[Math.min(F.length-1,Math.floor((i+.35+R()*.4)*F.length/m))];const near=C.way.filter(w=>w.z>=f.z0).sort((a,b)=>a.z-b.z)[0];C.items.push({t:P(n<5?['har','mag']:['har','mag','vie']),l:near?near.l:0,z:f.z0+v*.42,y:f.y+1.1})}
 C.coins.sort((a,b)=>a.z-b.z);C.way.sort((a,b)=>a.z-b.z);C.obs.sort((a,b)=>a.z-b.z);return C}

/* ---------- Coureur : la même physique pour le joueur, le rival et le testeur automatique ---------- */
class Runner{
 constructor(C,o={}){this.C=C;this.o=o;this.ev=o.ev||(()=>{});this.k=o.k||1;this.ko=new Set;this.fr=null;Object.assign(this,{d:0,x:0,y:0,vy:0,lane:0,pl:0,st:'run',t:0,sl:0,ro:0,cn:0,lnd:0,buf:0,rb:0,coy:0,pk:0,slow:0,inv:0,flow:0,fire:0,ph:0,an:'jump',vk:0,sp:C.v*.55,safe:0,lt:9,dead:0,T:0,ri:0,wi:0})}
 roofAt(d,x,y){let b=null;for(const f of this.C.roofs){if(f.z0>d+.02||f.z1<d)continue;if(f.k=='beam'?Math.abs(x-f.l*LW)>1.0:Math.abs(x)>RW)continue;const h=fy(f,d);if(h<=y+.36&&(!b||h>fy(b,d)))b=f}return b}
 face(d,y,x){for(const f of this.C.roofs)if(f.k!='tramp'&&f.k!='beam'&&f.k!='pente'&&f.z0>d-.6&&f.z0<=d+.42&&f.y>y+.36)return f;return null}
 obAt(l,a,b){for(const o of this.C.obs){if(o.z>b)break;if(o.z+o.l<a||o.gone)continue;if(o.ls.includes(l)&&Math.abs(o.y-this.base())<1.2)return o}return null}
 base(){return this.fl?fy(this.fl,this.d):this.y}
 mvx(o){return o.mv?Math.sin((o.z-this.d)*.16)*o.mv*LW*.5*Math.min(1,Math.max(0,(o.z-this.d-this.sp*.55)/12)):0}
 input(a){const s=this.st;if(s=='dead'||s=='done')return;if((a=='u'||a=='d')&&this.frappe(a))return;
  if(a=='l'||a=='r'){if(s=='zip'||s=='swing'||s=='climb'||s=='corde')return;const t=a=='l'?-1:1;if(s=='wall'){if(t==-this.w.s){this.kick(1)}return}const n=Math.max(-1,Math.min(1,this.lane+t));if(n!=this.lane){this.pl=this.lane;this.lane=n;this.lt=0;this.ev('lane')}return}
  if(a=='u'){if(s=='run'){this.sl=0;this.leap()}else if(s=='wall')this.kick(0);else this.buf=.17;return}
  if(a=='d'){if(s=='run'){if(this.sl<=0)this.ev('slide');this.sl=.62;const o=this.obAt(Math.round(this.x/LW),this.d,this.d+this.sp*.5);this.sn=this.fl?.k=='beam'?'quadru':o&&o.ty=='tuyau'&&this.cn%4!=3?'sousbar':['slide','genoux','ventre'][this.cn%3]}else if(s=='air'){this.rb=.75;this.ev('ready')}else this.db=.2}}
 /* coup porté à un garde devant soi : vers le haut pied ou genou, vers le bas balayage, en l'air pied plongeant */
 frappe(a){const s=this.st,air=s=='air';if(s!='run'&&!air)return 0;const v=this.sp,b=this.base();let g=null;for(const o of this.C.obs){const e=o.z-this.d;if(e>v*.62)break;if(e<-.4||o.gone||this.ko.has(o))continue;if(air?this.y-o.y<-.6||this.y-o.y>2.6:Math.abs(o.y-b)>1.2)continue;const on=o.ls.some(l=>Math.abs(this.lane*LW-l*LW)<1.2);if(!on)continue;if(o.ty=='garde'){g=o;break}return 0}
  if(!g)return 0;const e=g.z-this.d,c=++this.kc||(this.kc=1);this.ko.add(g);this.perf=e<v*.3;this.fr={k:air?'volant':a=='d'?'balaye':['piedsaute','direct','genou','chasse','crochet','coude'][c%6],t:0,T:air?.5:a=='d'?.55:c%6==1||c%6>3?.42:.56};this.fr.t=Math.min(.3*this.fr.T,.42*this.fr.T-Math.max(0,e-1.5)/v);if(a=='d'&&!air)this.sl=.5;this.ev('ko',this.perf,g);return 1}
 leap(){const v=this.sp,o=this.obAt(Math.round(this.x/LW),this.d,this.d+v*.42);this.ro=0;
  if(o&&o.h<=1.1&&!o.y0){const e=o.z-this.d;this.st='vault';this.t=0;this.o_=o;this.T=(Math.max(e,.25)+o.l+.75)/v;this.T=Math.max(this.T,.34);this.uc=Math.max(.3,Math.min(.7,(Math.max(e,0)+o.l*.5+.1)/(v*this.T)));this.y0=this.y;{const c=++this.cn,K=o.ty=='fen'?['dive']:o.ls.length>2?['kong','dash','speed','rev','dkong','lazy','thief','kash','mouton','turn']:['speed','kong','lazy','dkong','thief','dash','palm','kash','turn','mouton','rev'];this.vn=K[(c*3+(this.C.n||0))%K.length];this.vm=c%2}this.perf=e<v*.24;this.ev('vault',this.perf);return}
  const f=this.fl,g=f?f.z1-this.d:9;this.perf=g<v*.17;this.st='air';this.vy=JV;this.t=0;this.pk=this.y;this.jy=this.y;this.fromEdge=g<v*.6&&f&&f.out;const out=this.fromEdge;{const c=++this.cn,F=['flip','side','web','twist','cork','gainer','papillon','layout','raiz','btwist','aerial','full'],hot=this.fire>0||this.perf;this.vm=c%2;this.an=out=='roll'?(c%2?'ange':hot?'double':'split'):out=='drop'?(hot?F[c%12]:c%2?'etoile':'tuck'):out=='tramp'?'tuck':/gap|corde/.test(out)&&hot?F[c%12]:/swing|zip|wall/.test(out)?'jump':['split','jump','grab','tuck','etoile','detente'][c%6]}this.ev('jump',out?this.perf:false,out)}
 kick(s){this.st='air';this.vy=s?6.6:7;this.t=0;this.cn++;this.vm=this.w.s>0?0:1;this.an=s?'wflip':['tictac','side','split'][this.cn%3];this.pk=this.y;this.jy=this.y;const nw=this.C.walls.find(w=>w!==this.lw&&w.z0>this.d-1&&w.z0<this.d+this.sp*.6);this.lane=nw?nw.s:0;this.pl=0;this.ev('kick',s)}
 stumble(w){if(this.inv>0)return;this.slow=.75;this.flow=Math.max(0,this.flow-.45);this.fire=0;this.inv=.55;this.ev('stumble',w)}
 die(w){if(this.st=='dead')return;if(this.inv>0&&w=='choc')return;this.st='dead';this.t=0;this.why=w;this.ev('die',w)}
 step(dt){const C=this.C;this.lt+=dt;this.buf-=dt;this.db=(this.db||0)-dt;this.rb-=dt;this.inv-=dt;this.slow-=dt;this.t+=dt;if(this.fire>0){this.fire-=dt}if(this.fr&&(this.fr.t+=dt)>this.fr.T)this.fr=null;
  if(this.st=='dead'){if(this.why=='vide'){this.vy-=GR*dt;this.y+=this.vy*dt;this.d+=this.sp*.35*dt}return}
  if(this.st=='done'){this.sp=Math.max(0,this.sp-dt*this.C.v*.8);this.d+=this.sp*dt;this.ph+=dt*(4+this.sp*.7);this.x+=(0-this.x)*Math.min(1,dt*3);if(this.y>0)this.settle(dt);return}
  const vt=C.v*this.k*(1+.08*Math.min(1,this.d/C.L))*(this.fire>0?1.13:1+.05*this.flow)*(this.slow>0?.72:1)*(this.sl>0?1.04:1);this.sp+=(vt-this.sp)*Math.min(1,dt*(this.slow>0?9:3));const v=this.sp;
  const m=LW/.16*dt,tx=this.lane*LW;if(this.st!='wall')this.x=Math.abs(tx-this.x)<m?tx:this.x+Math.sign(tx-this.x)*m;
  this.ph+=dt*(7.6+v*.62);
  this.lnd-=dt;if(this.st=='run'){this.d+=v*dt;const f=this.roofAt(this.d,this.x,this.y);
   if(this.sl>0){this.sl-=dt}if(this.ro>0)this.ro-=dt;
   if(f){this.fl=f;this.y=fy(f,this.d);this.coy=.09;if(f.k=='pente'){if(this.sl<=0)this.ev('pente');this.sl=.25;this.d+=v*.14*dt}if(f.k=='tramp')return this.bounce(f);if(f.k=='roof'||f.k=='ilot')this.safe=f}
   else{this.coy-=dt;if(this.coy<=0){this.st='air';this.vy=0;this.t=0;this.an='fall';this.pk=this.y;this.jy=this.y;this.fromEdge=0}}
   const w=this.face(this.d,this.y);if(w)this.grab(w,1);
  }
  else if(this.st=='air'){this.d+=v*dt;this.vy-=GR*dt;this.y+=this.vy*dt;this.pk=Math.max(this.pk,this.y);
   for(const w of C.walls)if(this.d>w.z0&&this.d<w.z1-1.5&&this.lane==w.s&&Math.abs(this.x-w.s*LW)<1.1&&this.y>w.y-1.4&&w!==this.lw){this.st='wall';this.w=this.lw=w;this.t=0;this.y0=this.y;this.wz=this.d;this.x=w.s*LW;this.ev('wall');return}
   for(const b of C.bars)if(b!==this.lb&&Math.abs(b.z-1-this.d)<.6+v*dt&&this.y<b.y-.9&&this.y>b.y-3.5){this.st=b.r?'corde':'swing';this.b=this.lb=b;if(b.r){this.lane=this.pl=0}this.t=0;this.y0=this.y;this.d0=this.d;this.ev('swing');return}
   for(const q of C.zips)if(q!==this.lz&&this.d>q.z0&&this.d<q.z0+v*.6&&Math.abs(this.x-q.l*LW)<1&&this.vy<JV-1){this.st='zip';this.z=this.lz=q;this.t=0;this.y0=this.y;this.lane=q.l;this.ev('zip');return}
   const w=this.face(this.d,this.y);if(w){if(w.y-this.y<(this.an=='fall'?1.1:2.75))this.grab(w,0);else{this.die('choc2');this.why='vide';this.vy=Math.min(this.vy,-2);this.sp=0}return}
   if(this.vy<=0){const f=this.roofAt(this.d,this.x,this.y-this.vy*dt);if(f&&this.y<=fy(f,this.d))this.land(f)}
   if(this.y<(this.safe?this.safe.y:0)-9)this.die('vide')}
  else if(this.st=='vault'){this.d+=v*dt;const u0=Math.min(1,this.t/this.T),o=this.o_,u=warp(u0,this.uc);this.y=this.y0+Math.sin(Math.min(1,u*1.02)*Math.PI)**.8*(o.h-.12);if(u>=1){this.y=this.y0;this.st='run';this.coy=.09;if(this.buf>0){this.buf=0;this.leap()}else if(this.db>0)this.sl=.62}}
  else if(this.st=='climb'){const u=Math.min(1,this.t/this.T);this.y=this.y0+(this.w.y-this.y0)*(u*u*(3-2*u));this.d=this.d0+u*u*.9+Math.max(0,u-.6)*.6;if(u>=1){this.st='run';this.y=this.w.y;this.coy=.1;this.fl=this.w;this.sp=Math.max(this.sp*.86,C.v*.7);this.ev('up');if(this.buf>0){this.buf=0;this.leap()}}}
  else if(this.st=='wall'){const w=this.w;this.d+=v*1.03*dt;const u=(this.d-this.wz)/(w.z1-this.wz),hy=w.y+.85;this.y=this.y0+(hy-this.y0)*Math.min(1,this.t/.22)+Math.sin(Math.min(1,u)*Math.PI)*.35;if(this.d>=w.z1){this.kick(0)}}
  else if(this.st=='swing'){const T=.56,u=Math.min(1,this.t/T),b=this.b;const e=Math.min(1,this.t/.1);this.y=this.y0+(b.y-2.12-this.y0)*e;this.d=this.d0+(b.z+.05-this.d0)*Math.min(1,this.t/.1);if(u>=1){this.d=b.z+.5;this.st='air';this.vy=7.4;this.t=0;this.an=['tuck','gainer','flip'][++this.cn%3];this.pk=this.y;this.jy=this.y;this.ev('release')}}
  else if(this.st=='corde'){const T=.88,u=Math.min(1,this.t/T),b=this.b,e=Math.min(1,this.t/.12),k=.5-.5*Math.cos(u*Math.PI),yy=b.ry+.85-Math.sin(u*Math.PI)*.95+u*.55;this.y=this.y0+(yy-this.y0)*e;const dd=b.z+k*b.L;this.d=this.d0+(dd-this.d0)*e;if(u>=1){this.st='air';this.vy=7;this.t=0;this.an=['gainer','flip','papillon'][++this.cn%3];this.pk=this.y;this.jy=this.y;this.sp=this.C.v*1.02;this.ev('release')}}
  else if(this.st=='zip'){const q=this.z;this.d+=Math.max(v,C.v)*1.4*dt;const u=Math.min(1,(this.d-q.z0)/(q.z1-q.z0)),e=Math.min(1,this.t/.14),yy=q.y0+(q.y1-q.y0)*u-Math.sin(u*Math.PI)*.8-2.16;this.y=this.y0+(yy-this.y0)*e;this.x+=(q.l*LW-this.x)*Math.min(1,dt*14);if(u>=1){this.st='air';this.vy=1.5;this.t=0;this.an='jump';this.pk=this.y;this.ev('release')}}
  if(this.st!='dead')this.hit();
  if(this.d>=C.L&&this.st=='run'){this.st='done';this.t=0;this.ev('done')}}
 settle(){const f=this.roofAt(this.d,this.x,this.y);if(f)this.y=f.y}
 bounce(f){this.st='air';this.vy=15.6;this.t=0;this.an=['flip','cork','gainer','side','twist'][++this.cn%5];this.vm=0;this.pk=this.y;this.jy=this.y;this.fl=f;this.sl=0;this.ev('bounce',f)}
 grab(f,run){if(f.y-this.y>2.75){this.die('choc');if(this.st!='dead'){this.st='dead';this.ev('die','choc')}return}const h=f.y-this.y;this.sl=0;if(run)this.stumble('mur');this.st='climb';this.w=f;this.t=0;this.y0=this.y;this.d0=Math.min(this.d,f.z0-.3);this.d=this.d0;this.gn=h<.55?'climb':['muraille','climb','muscle'][this.cn++%3];this.T=(h<.55?.18:.3+.13*h)*(run?1.5:1);this.ev('grab',h>1)}
 land(f){this.y=fy(f,this.d);const H=this.pk-this.y;this.fl=f;if(f.k=='tramp')return this.bounce(f);this.st='run';this.vy=0;this.coy=.09;this.t=0;
  if(H>3.35){if(this.rb>0){this.ro=.5;this.ev('roll',1)}else{this.ev('hard');this.stumble('dur')}}else if(this.rb>0&&this.rb<.75){this.ro=.45;this.ev('roll',0)}else{this.ln=f.k=='ilot'||f.k=='beam'?'precis':this.cn%4==1?'grue':'absorb';this.lnd=.17;this.ev('land',H)}
  this.rb=0;if(this.buf>0){this.buf=0;this.leap()}}
 hit(){const h=this.sl>0||this.ro>0?.9:1.68;if(this.st=='vault'||this.st=='climb'||this.st=='zip'||this.st=='swing'||this.st=='corde')return;
  for(const o of this.C.obs){if(o.z>this.d+3)break;if(o.z+o.l<this.d-.1||o.gone||o.ok||this.ko.has(o))continue;if(this.d+.28<o.z)continue;const rel=this.y-o.y;if(rel<-1.5||rel>4)continue;
   const mx=this.mvx(o);let on=0;for(const l of o.ls)if(Math.abs(this.x-l*LW-mx)<(o.ls.length>2?2:1.0))on=1;if(!on)continue;
   if(o.y0?rel+h<=o.y0||rel>o.h:rel>=o.h-.14)continue;
   if(o.ty=='garde'){this.ko.add(o);if(this.inv<=0){this.ev('coup',o);this.stumble('garde')}return}
   if(this.inv>0&&o.h>1.2&&!o.y0){o.ok=1;continue}
   if(o.h>1.2&&!o.y0){if(this.lt<.2&&this.pl!=this.lane&&!o.ls.includes(this.pl)){this.lane=this.pl;this.stumble('cote');return}this.die('choc')}else{o.ok=1;this.stumble(o.ty)}return}}
 respawn(){const f=this.safe||this.C.roofs[0];let d=f.i?f.z0+.6:0;const w=this.C.way.find(w=>w.z>=d);Object.assign(this,{st:'run',d,y:f.y,vy:0,lane:w&&!'JWRSZC'.includes(w.a||'-')?w.l:0,sl:0,ro:0,rb:0,buf:0,slow:0,inv:2,t:0,sp:this.C.v*.75,lb:null,lz:null,lw:null,flow:0,fire:0,fl:f,pk:f.y,coy:.1});this.x=this.lane*LW;this.pl=this.lane;
  for(const o of this.C.obs)if(o.z>=d-1)o.ok=0}
}
/* Pilote automatique (rival + test des 100 stages) */
class Bot{
 constructor(r){this.r=r;this.i=0}
 think(){const r=this.r,W=r.C.way,v=r.sp;while(this.i<W.length&&W[this.i].z+(W[this.i].o?.l||0)*1.1<r.d-(W[this.i].a=='C'?.5:0)-.01)this.i++;const w=W[this.i];if(r.st=='dead'||r.st=='done')return;
  if(r.st=='air'&&r.vy<-6&&r.pk-r.y>1&&r.rb<=0)r.input('d');
  if(!w)return;const e=w.z-r.d;
  const go=e<v&&w.a!='W2';if(go&&r.lane!=w.l&&(r.st=='run'||r.st=='air'&&r.t>.12||r.st=='vault')&&Math.abs(r.x-r.lane*LW)<.3){const p=W[this.i-1];r.input(w.l<r.lane?'l':'r');return}
  if(w.a=='k'){if(e<v*.3&&(r.st=='run'||r.st=='air')&&!r.ko.has(w.o)&&Math.abs(r.x-w.l*LW)<.6)r.input(this.i%3==1&&r.st=='run'?'d':'u');return}
  if(r.st=='run'){if(w.a=='v'&&e<v*.2)r.input('u');if(w.a=='s'&&e<v*.24&&r.sl<=.1)r.input('d');if(w.a=='j'&&e<v*.16)r.input('u');if('JRSWZ'.includes(w.a)&&w.a&&e<v*.09)r.input('u');if(w.a=='C'&&(w.o.g>0?e-w.o.g<v*.08:e<v*.22))r.input('u')}}
}
