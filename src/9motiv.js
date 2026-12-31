/* ---------- Motivation : maillots, mode Légende, série, écarts avec le record ---------- */
const MAIL=[
 {s:0,n:['Weld el houma','ولد الحومة','Local kid'],a:'#e3172d',b:'#1b1c20'},
 {s:20,n:['Sidi Bou','سيدي بو','Sidi Bou'],a:'#f4f6f8',b:'#0d5fc9'},
 {s:50,n:['Aigle de Carthage','نسر قرطاج','Carthage eagle'],a:'#f7f4ee',b:'#c8102e'},
 {s:90,n:['Oasis','الواحة','Oasis'],a:'#0f7a4f',b:'#0b3a2a'},
 {s:140,n:['Nuit de Douz','ليلة دوز','Douz night'],a:'#5a3cc0',b:'#131a3a'},
 {s:200,n:['Harissa','هريسة','Harissa'],a:'#ff6a13',b:'#7a1010'},
 {s:270,n:['Or de Kairouan','ذهب القيروان','Kairouan gold'],a:'#d9a531',b:'#15120c'}];
Object.assign(TXT,{legm:['Mode Légende','وضع الأسطورة','Legend mode'],legd:['Plus vite, une seule vie. Rejoue un stage déjà réussi et gagne sa flamme.','أسرع، وروح وحدة. عاود مرحلة ربحتها وخوذ شعلتها.','Faster, one life. Replay a cleared stage and earn its flame.'],legw:['Flamme de légende ! +{0}','شعلة الأسطورة ! +{0}','Legend flame! +{0}'],
 vest:['Maillots de Seddik','مريولات صدّيق','Seddik’s jerseys'],need:['{0} étoiles','{0} نجمة','{0} stars'],newm:['Nouveau maillot : {0}','مريول جديد : {0}','New jersey: {0}'],nxm:['Encore {0} étoiles pour le maillot {1}','مازالت {0} نجوم للمريول {1}','{0} more stars for the {1} jersey'],
 serie:['Série de {0} victoires : +{1} % de dinars','{0} انتصارات متتالية : +{1}% دنانير','{0} wins in a row: +{1}% coins'],cont:['Repartir d’ici','كمّل من هوني','Continue from here'],near:['Il te restait {0} m. Tu y es presque !','بقاولك {0} متر. قريب توصل !','Only {0} m left. You’re nearly there!'],newt:['Temps record','وقت قياسي','Best time'],ahead:['{0} s d’avance','{0} ث سابق','{0} s ahead'],behind:['{0} s de retard','{0} ث متأخّر','{0} s behind']});
TXT.o3=['gardes K.-O.','80% من الدنانير','80% of the coins'];
const flames=()=>Object.keys(S.fl||{}).length;
/* recolore la tenue : le rouge devient la couleur A, le plastron la couleur B */
const TEN={};function tenue(src,k){if(TEN[k])return TEN[k];const M=MAIL[k],im=src.image,w=im.width,h=im.height,A=new THREE.Color(M.a),B2=new THREE.Color(M.b),c=cv(w,h,g=>{g.drawImage(im,0,0,w,h);const D=g.getImageData(0,0,w,h),d=D.data,hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),a=hx(M.a),b=hx(M.b);
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const r=d[i],G1=d[i+1],b1=d[i+2],u=x/w,v=y/h;if(r>60&&G1<r*.42&&b1<r*.48){const l=Math.min(1.12,r/228);d[i]=a[0]*l;d[i+1]=a[1]*l;d[i+2]=a[2]*l}else if(u>.375&&u<.625&&(v<.3||v>.535&&v<.85)&&Math.max(r,G1,b1)<72&&Math.max(r,G1,b1)>8){const l=Math.min(1.12,.6+Math.max(r,G1,b1)/125);d[i]=b[0]*l;d[i+1]=b[1]*l;d[i+2]=b[2]*l}}g.putImageData(D,0,0)});
 const t=src.clone();t.source=new THREE.Source(c);t.needsUpdate=true;return TEN[k]=t}
function habille(r){const m=r.mats[0];r.m0=r.m0||m.map;const k=S.mail||0;if(!r.m0?.image)return;m.map=k?tenue(r.m0,k):r.m0;m.needsUpdate=true}
const vestUI=()=>`<h3 class="vt">${tr('vest')}</h3><div class="vs">${MAIL.map((m,i)=>{const ok=mOk(i);return`<button data-a="mail:${i}" class="${(S.mail||0)==i?'on':''}" ${ok?'':'disabled'}><i style="--a:${m.a};--b:${m.b}"><b>B13</b></i><span>${m.n[LG]}</span>${ok?'':`<small>${m.px?tr('pas')+' '+m.px:tr('need',m.s)}</small>`}</button>`}).join('')}</div>`;
const nextM=()=>MAIL.find(m=>m.s>stCount()&&!m.px);
const contP=()=>100+G.stg.n*3;
function repart(){S.co-=contP();save();G.cont=1;G.shown=0;G.hp=1;closeOv();$('hud').hidden=false;P.respawn();resetLife();G.near=14;hist=[];G.cy=P.y;G.st='run';hudAll();sfx('win');pop('Yalla !','')}
/* écart avec son meilleur passage, à chaque quart */
function ecart(k){G.spl[k-1]=G.rt;const o=S.sp?.[G.stg.n];if(!o||G.stg.lg||G.tip)return;const e=G.rt-o[k-1];if(!isFinite(e)||Math.abs(e)<.05)return;pop(tr(e<0?'ahead':'behind',Math.abs(e).toFixed(1).replace('.',LG==2?'.':',')),'')}

/* stage du jour : le même pour toute la journée, en Légende, grosse prime une fois */
const dayN=()=>{const m=Math.min(NMAX,S.unl-1);return m<1?0:1+[...today()].reduce((a,c)=>a*33+c.charCodeAt(0)>>>0,5)%m},dayP=()=>300+dayN()*6;
Object.assign(TXT,{sdj:['Stage du jour','مرحلة اليوم','Stage of the day'],sdjd:['Stage {0} en Légende : {1} dinars à gagner','المرحلة {0} في وضع الأسطورة : {1} دينار','Stage {0} in Legend mode: win {1} coins'],sdjw:['Stage du jour gagné ! +{0}','ربحت مرحلة اليوم ! +{0}','Stage of the day won! +{0}']});
const sdjUI=()=>dayN()?`<div class="li sj"><div><b>${tr('sdj')}</b><small>${tr('sdjd',dayN(),dayP())}</small></div>${S.sdj==today()?`<em>${tr('done')}</em>`:bt('sdj',tr('play'),'s')}</div>`:'';
