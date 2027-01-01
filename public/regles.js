// Règles de Carthage Défense : aucune dépendance, simulables hors écran.
export const FAM=[{n:'Archer',d:6,cd:.8},{n:'Lancier',d:13,cd:1.3},{n:'Éléphant',d:13,cd:2.2}];
// vie, vitesse, dégâts/s au mur, prime
export const ENN={leg:{hp:20,v:.058,a:3,g:4,s:1},cav:{hp:17,v:.115,a:3,g:4,s:1},bou:{hp:52,v:.045,a:4,g:7,s:1.05},bel:{hp:150,v:.034,a:9,g:16,s:1},boss:{hp:520,v:.028,a:14,g:60,s:1.45}};
export const COLS=5,ROWS=3,CHARGE=22,NIVEAUX=40;
const R=Math.random;
export const puiss=l=>Math.pow(2.3,l-1);
export function partie(niv,up,sansFin=false){
 const g={niv,up,sansFin,mur:100+up.mur*20,grid:Array(15).fill(null),or:60+up.or*12,achats:0,en:[],proj:[],ev:[],vague:0,nb:sansFin?9999:4+Math.min(4,Math.floor(niv/4)),file:[],act:false,charge:0,tues:0,fus:0,fin:null,t:0,ruee:0,combo:0,ct:0,cmax:0,id:0};
 g.max=g.mur;g.grid[6]={f:0,l:1,cd:0,id:++g.id};g.grid[8]={f:0,l:1,cd:0,id:++g.id};return g}
export const cout=g=>10+g.achats*2;
const dispo=g=>g.niv>=5||g.sansFin?[0,0,1,1,2]:g.niv>=2?[0,0,1]:[0];
export function recruter(g){const v=g.grid.map((u,i)=>u?-1:i).filter(i=>i>=0);if(!v.length||g.or<cout(g))return -1;g.or-=cout(g);g.achats++;const d=dispo(g),i=v[R()*v.length|0];g.grid[i]={f:d[R()*d.length|0],l:1,cd:.4,id:++g.id,n:1};return i}
export function poser(g,a,b){const A=g.grid[a],B=g.grid[b];if(a===b||!A)return'';if(B&&B.f===A.f&&B.l===A.l&&A.l<9){g.grid[a]=null;g.grid[b]={f:A.f,l:A.l+1,cd:0,id:++g.id,n:1};g.fus++;return'fusion'}g.grid[a]=B;g.grid[b]=A;return'bouge'}
export const ech=g=>g.sansFin?Math.pow(1.19,g.vague-1)*1.3:Math.pow(1.085,Math.min(19,g.niv-1))*Math.pow(1.047,Math.max(0,g.niv-20))*Math.pow(1.27,g.vague-1);
export function lancer(g){if(g.act||g.fin)return false;g.vague++;g.act=true;const w=g.vague,n=g.sansFin?Math.min(30,4+w):g.niv,last=w===g.nb,k=Math.round(5+Math.min(n,24)*.45+Math.min(w,12)*1.6),L=['leg'];
 if(n>=2)L.push('leg','cav');if(n>=3)L.push('bou');if(n>=6)L.push('cav','bou');for(let i=0;i<k;i++)g.file.push({t:L[R()*L.length|0],d:Math.max(.35,1.25-n*.03-w*.04)});
 if(n>=4&&w>=3)for(let i=0;i<1+Math.min(3,Math.floor(n/8));i++)g.file.splice(Math.floor(k*.6),0,{t:'bel',d:1});
 if(last&&n%5===0||g.sansFin&&w%5===0){g.file.push({t:'boss',d:1.5});g.ev.push({k:'general'})}g.att=.5;return true}
function touche(g,e,d,crit){if(e.hp<=0)return;e.hp-=d;e.fl=1;if(crit)g.ev.push({k:'crit',x:e.x,p:e.p,d});
 if(e.hp<=0){g.tues++;g.combo++;g.ct=1.7;g.cmax=Math.max(g.cmax,g.combo);g.charge=Math.min(CHARGE,g.charge+1);const b=ENN[e.t].g+Math.min(3,Math.floor(g.combo/8));g.or+=b;g.ev.push({k:'mort',x:e.x,p:e.p,g:b,t:e.t,e});if(g.combo>=5&&g.combo%5===0)g.ev.push({k:'combo',n:g.combo})}}
export function ruee(g){if(g.charge<CHARGE||g.fin)return false;g.charge=0;g.ruee=2.2;g.rp=1.05;g.rt=new Set();return true}
export function pas(g,dt){if(g.fin)return;g.t+=dt;if(g.ct>0&&(g.ct-=dt)<=0)g.combo=0;
 if(g.ruee>0){g.ruee-=dt;g.rp-=dt*.62;for(const e of g.en)if(!g.rt.has(e)&&e.p>=g.rp-.03){g.rt.add(e);touche(g,e,70*ech(g)*(1+.1*g.up.arme));if(e.hp>0&&e.t!=='boss')e.p=Math.max(0,e.p-.3)}}
 if(g.file.length){g.att-=dt;if(g.att<=0){const s=g.file.shift(),h=ENN[s.t].hp*ech(g);g.en.push({id:++g.id,t:s.t,x:s.t==='boss'?2:(R()*5|0)+(R()-.5)*.45,p:0,hp:h,max:h,ph:R(),v:.92+R()*.16});g.att=s.d}}
 for(const e of g.en){if(e.fl>0)e.fl-=dt*7;const but=.985-(e.id%3)*.035;if(e.p<but){e.p=Math.min(but,e.p+ENN[e.t].v*e.v*dt);e.sur=0}else{e.sur=(e.sur||0)+dt;g.mur-=ENN[e.t].a*dt}}
 const bonus=1+.1*g.up.arme;
 g.grid.forEach((u,i)=>{if(!u)return;if(u.n>0)u.n-=dt*2.6;u.tir=(u.tir??9)+dt;u.cd-=dt;if(u.cd>0)return;const c=i%5,F=FAM[u.f],crit=R()<.07,d=F.d*puiss(u.l)*bonus*(crit?2.2:1);let ok=false;
  if(u.f===0){let b=null;for(const e of g.en)if(e.hp>(e.res||0)&&e.p>.05&&(!b||e.p>b.p))b=e;if(b){b.res=(b.res||0)+d;g.proj.push({i,e:b,d,t:0,crit});ok=true}}
  else{const r=u.f===1?.75:1.6,m=u.f===1?.3:.5,q=g.en.filter(e=>e.hp>0&&Math.abs(e.x-c)<r&&e.p>m);if(q.length){ok=true;for(const e of q){touche(g,e,d,crit);if(u.f===2&&e.t!=='boss')e.p=Math.max(0,e.p-.035)}g.ev.push({k:u.f===1?'lance':'choc',i,l:u.l,q:q.map(e=>[e.x,e.p])})}}
  if(ok){u.cd=F.cd;u.tir=0;if(u.f===0)g.ev.push({k:'tir',i})}else u.cd=.08});
 for(const p of g.proj){p.t+=dt/.34;if(p.t>=1){p.e.res-=p.d;touche(g,p.e,p.d,p.crit);g.ev.push({k:'impact',x:p.e.x,p:p.e.p})}}
 g.proj=g.proj.filter(p=>p.t<1);g.en=g.en.filter(e=>e.hp>0);
 if(g.mur<=0){g.mur=0;g.fin='perdu';return}
 if(g.act&&!g.file.length&&!g.en.length){g.act=false;if(g.vague>=g.nb)g.fin='gagne';else{const b=12+g.vague*4;g.or+=b;g.ev.push({k:'bonus',g:b})}}}
export const etoiles=g=>g.mur>=g.max*.8?3:g.mur>=g.max*.4?2:1;
export const gainVictoire=(g,n)=>20+g.niv*4+n*8,gainDefaite=g=>g.sansFin?g.vague*9:8+g.vague*3;
export const prix=n=>30+n*25,UPMAX=15;
