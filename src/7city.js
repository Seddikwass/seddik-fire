/* ---------- La ville : toits à parcourir et quartiers autour ---------- */
/* code couleur du parcours : tout ce qui est ROUGE se saute, se grimpe ou s'attrape */
const RED='#e3172d',SEG=36,WX=RW+2.5;
const TH=[
 {m:'plaster',c:'#fbfaf5',tops:[['pave','#d98f68'],['plaster','#e2c79c'],['plaster','#8fb4d6']],tc:'#d98f68',e:'#0d5fc9',sh:'#0d5fc9'},
 {m:'plaster',c:'#f3e6cb',tops:[['pave','#c9795a'],['plaster','#cfc4b2'],['plaster','#9db0ad']],tc:'#d3cabb',e:'#2d6aa8',sh:'#2d6aa8'},
 {m:'stone',c:'#e9d3aa',tops:[['pave','#d9a878'],['plaster','#c7b39a'],['plaster','#a9b89a']],tc:'#d9c39c',e:'#0f6a58',sh:'#0f6a58'},
 {m:'plaster',c:'#efd2a2',tops:[['pave','#c9845c'],['plaster','#e3c08a'],['plaster','#b9a58c']],tc:'#e8cda0',e:'#2673b8',sh:'#2673b8'},
 {m:'plaster',c:'#ecd3a6',tops:[['pave','#c98a5e'],['plaster','#dcc08c'],['plaster','#9fb58c']],tc:'#e4c89a',e:'#1c8a62',sh:'#1c8a62'},
 {m:'brick',c:'#ffd59c',tops:[['pave','#b8694a'],['plaster','#e0ad72'],['plaster','#c9906a']],tc:'#e8bd86',e:'#7a4a20',sh:'#7a4a20'}];
/* pochoirs et graffitis */
function makeMarks(){const S1=256,c=cv(1024,512,g=>{const cell=(i,f)=>{g.save();g.translate((i%4)*S1+128,(i>>2)*S1+128);f();g.restore()};g.lineCap='round';g.lineJoin='round';
  const spray=()=>{g.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){g.globalAlpha=Math.random()*.6;g.beginPath();g.arc(rnd(-124,124),rnd(-124,124),rnd(.5,3),0,7);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over'};
  const chev=(n,dy,w=26)=>{g.lineWidth=w;for(let k=0;k<n;k++){g.beginPath();g.moveTo(-70,58-k*52+dy);g.lineTo(0,2-k*52+dy);g.lineTo(70,58-k*52+dy);g.stroke()}};
  g.strokeStyle=g.fillStyle=RED;
  cell(0,()=>{chev(3,30);spray()});
  cell(1,()=>{g.lineWidth=24;g.beginPath();g.arc(0,0,74,-2.4,2.5);g.stroke();g.beginPath();g.moveTo(-108,-20);g.lineTo(-58,-62);g.lineTo(-30,-4);g.fill();spray()});
  cell(2,()=>{g.rotate(-PI/3.2);chev(3,30);spray()});
  cell(3,()=>{g.rotate(PI/3.2);chev(3,30);spray()});
  cell(4,()=>{g.font='150px "Rubik Spray Paint",Lalezar,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('B13',0,8,236);spray()});
  g.strokeStyle=g.fillStyle='#fff';
  cell(5,()=>{g.font='120px Lalezar,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('ب ١٣',0,8,236);spray()});
  cell(6,()=>{g.fillStyle=RED;g.beginPath();g.arc(0,0,104,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,62,0,7);g.fill();g.fillStyle=RED;g.beginPath();g.arc(4,0,48,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(16,0,39,0,7);g.fill();g.fillStyle=RED;g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5+PI,r=i%2?11:28;g.lineTo(18+Math.cos(a)*r,Math.sin(a)*r)}g.fill()});
  cell(7,()=>{g.fillStyle=RED;g.font='100px "Rubik Spray Paint",Lalezar,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('SEDDIK',0,8,240);spray()})});
 MAT.mark=SM({map:tx(c,true,false),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,roughness:.85})}
B.prototype.mark=function(i,w,h,x,y,z,o){return this.cell('mark',i,4,2,w,h,x,y,z,o)};
const gmark=(b,i,w,h,x,y,z)=>b.mark(i,w,h,x,y,z,{rx:-PI/2,or:'YXZ'});
/* objets de toit */
function citerne(b,x,z,v){b.push(x,0,z);
 if(v==0){b.box('soft','#7d7670',1.75,.28,1.3,0,0,0).cyl('gloss','#e9eef0',.78,.78,1.62,0,.28,0,22).dome('gloss','#e9eef0',.78,0,1.9,0,.32);for(const y of[.62,1.05,1.48])b.tor('gloss','#cfd8dc',.785,.03,0,y,0,{rx:PI/2});b.cyl('soft','#2a3f63',.17,.17,.12,0,2.1,0,12).cyl('chrome','#8d9296',.03,.03,1.5,.72,.1,.42,6);b.mark(4,1.0,.8,0,1.15,.80)}
 else if(v==1){b.box('plaster','#f7f2e6',1.95,2.05,1.25,0,0,0).box('paint',RED,2.05,.1,1.35,0,2.05,0).box('wood','#1f66b8',.85,1.65,.05,-.3,0,.63).orn(3,'#2f7fd6',.84,1.62,-.3,.82,.665);b.mark(5,.7,.6,.6,1.3,.64);b.cyl('chrome','#999',.02,.02,1.3,.7,2.1,-.3,5).box('chrome','#999',.7,.02,.02,.7,3.2,-.3).box('chrome','#999',.45,.02,.02,.7,3,-.3)}
 else{b.box('plaster','#fff9ec',1.7,1.25,1.25,0,0,0).dome('plaster','#fffdf6',.8,0,1.22,0,1.15).sph('chrome','#d9a942',.07,0,2.2,0).box('paint',RED,1.78,.09,1.32,0,1.16,0);b.mark(4,.95,.8,0,.62,.64)}
 b.shade(2.3,2,0,.02,0).pop()}
function unite(b,x,z){b.push(x,0,z);b.rbox('gloss','#dfe2e0',1.95,.9,.78,.05,0,.02,0).box('paint',RED,2.0,.07,.84,0,.93,0);for(const s of[-1,1]){b.cyl('soft','#24282a',.34,.34,.03,s*.48,.47,.385,20,{rx:PI/2});for(let i=0;i<3;i++)b.tor('soft','#8c9092',.1+i*.1,.009,s*.48,.47,.415)}b.shade(2.3,1.3,0,.02,0).pop()}
function tuyaux(b,x,w,z,v){b.push(x,0,z);const h=w/2-.12;
 if(v==1){for(const s of[-1,1])b.box('wood','#8a6138',.12,2.35,.12,s*h,0,0);b.box('paint',RED,w,.2,.2,0,1.12,0).box('wood','#a87a48',w,.16,.12,0,1.95,0);for(let i=-2;i<3;i++)b.cyl('soft','#c9a25c',.015,.015,.62,i*w/6,1.33,0,4);b.box('cloth','#fff',w*.5,.58,.03,0,1.36,0)}
 else{for(const s of[-1,1]){b.cyl('chrome','#9aa3a8',.09,.09,2.0,s*h,0,0,10).box('soft','#6d6862',.4,.1,.4,s*h,0,0)}for(const[y,r,c]of[[1.3,.17,RED],[1.78,.21,'#d7dcde']]){b.cyl('gloss',c,r,r,w,w/2,y,0,16,{rz:PI/2});if(w>3)for(const q of[-.3,0,.3])b.cyl('chrome','#8e979c',r+.03,r+.03,.12,q*w+.06,y,0,16,{rz:PI/2})}}
 b.pop()}
function linge(b,z){for(const s of[-1,1])b.cyl('wood','#8a6138',.05,.06,2.55,s*3.7,0,z,7);b.cyl('soft','#e8e2d0',.012,.012,7.4,3.7,2.36,z,4,{rz:PI/2});for(let i=0;i<5;i++){const g=new THREE.PlaneGeometry(1.32,1.26,6,4),P=g.attributes.position,U=g.attributes.uv;for(let k=0;k<P.count;k++){P.setZ(k,Math.sin(P.getX(k)*5+i)*.06);U.setX(k,((i%4)+U.getX(k))/4)}g.computeVertexNormals();b.add(g,'cloth','#fff',-2.85+i*1.42,1.7,z,{uv:1})}b.box('paint',RED,7.4,.07,.05,0,1.03,z)}
function mur(b,z,th){b.box(th.m,th.c,2*RW-.7,.86,.42,0,0,z).box('paint',RED,2*RW-.6,.1,.5,0,.86,z).box('zel','#fff',2*RW-.72,.3,.02,0,.42,z+.215);b.shade(2*RW-.4,.85,0,.02,z)}
function verriere(b,x,z){b.push(x,0,z);b.box('paint',RED,2.14,.34,.1,0,0,.92).box('paint',RED,2.14,.34,.1,0,0,-.92);for(const s of[-1,1])b.box('paint',RED,.1,.34,1.9,s*1.02,0,0);b.box('soft','#16324a',1.95,.04,1.75,0,.16,0).box('clear','#bfe3ff',1.95,.05,1.75,0,.26,0);for(const q of[-.5,0,.5])b.box('chrome','#dfe6ea',.04,.05,1.75,q,.3,0);b.pop()}
function deco(b,z,th,s){const x=s*3.62,k=Math.random();if(k<.26)pot(b,x,z);else if(k<.42)dish(b,x,0,z);else if(k<.54){b.push(x,0,z,-s*PI/2);clim(b,0,.05);b.pop()}else if(k<.64)caisse(b,x,z,.52,rnd(-.4,.4));else if(k<.72){b.cyl('chrome','#ccc',.3,.3,.03,x,.6,z,12).cyl('chrome','#999',.025,.025,.6,x,0,z,6).box('paint','#0d5fc9',.32,.35,.32,x,0,z+.6)}else if(k<.78)cat(b,x,z,s>0?-1.4:1.4,pick(['#d98b3a','#4a4a4a','#efe9dd']));else if(k<.86){b.model('lant',{lant:['lant','#fff']},x,0,z,{sx:2.4,sy:2.4,sz:2.4})}else if(k<.93){b.cyl(th.m,th.c,.22,.26,.9,x,0,z,10).cyl('soft','#4a4642',.27,.27,.08,x,.9,z,10)}}
/* bloc sous le toit */
function bloc(b,th,w,len,o={}){const g=(x,y)=>lerp(.42,1,clamp((y+13)/12,0,1));b.box(th.m,th.c,w,14.95,len,0,-15,-len/2,{gr:g}).box(th.t,th.tc,w+.04,.06,len+.04,0,-.06,-len/2);
 const n=o.n??3;if(n&&!o.nof)for(const y of mob?[-3.1]:[-3.1,-6.3])for(let i=0;i<n;i++){b.push(0,0,0);win(b,(i-(n-1)/2)*w/n,y,.95,1.35,th.sh,{sh:mob?0:1});b.pop()}
 b.box(th.m,'#fffaf0',w+.16,.16,.12,0,-.3,.03).box('paint',th.e,w+.02,.2,.02,0,-.62,.02)}
function bords(b,th,len,d0=0){for(const s of[-1,1]){b.box(th.m,th.c,.24,.4,len,s*(RW-.12),0,-len/2).box('paint',th.e,.27,.06,len,s*(RW-.12),.4,-len/2)}}
/* construit un tronçon jouable */
function roofG(C,f,zi){const th0=TH[geoOf(zi)],tp=th0.tops[f.i%3],th={...th0,t:tp[0],tc:tp[1]},b=new B,len=f.z1-f.z0,v=C.v;
 if(f.k=='beam'){const x=f.l*LW;b.box('wood','#b98a55',.62,.13,len+.7,x,-.13,-len/2).box('paint',RED,.64,.03,.35,x,.0,-.2).box('paint',RED,.64,.03,.35,x,.0,-len+.2);for(let q=1.2;q<len-1;q+=1.5)b.box('soft','#6d4a28',.66,.02,.06,x,.0,-q);for(const s of[-1,1])b.cyl('soft','#3a3f42',.018,.018,len+.7,x+s*.24,-.3,.35,5,{rx:-PI/2});return b}
 if(f.k=='tramp'){const n=9,w=6.4;for(let i=0;i<n;i++)b.box('soft',i%2?'#fff':RED,w/n+.01,.05,len,-w/2+(i+.5)*w/n,-.05,-len/2);for(const s of[-1,1]){b.cyl('chrome','#c9d0d4',.06,.06,len,s*w/2,0,0,8,{rx:-PI/2});for(const q of[0,-len])b.cyl('chrome','#aab2b7',.06,.06,14,s*w/2,-14,q,8)}for(const q of[0,-len])b.cyl('chrome','#c9d0d4',.06,.06,w,w/2,0,q,8,{rz:PI/2});gmark(b,0,1.8,2,0,.02,-len/2);return b}
 const il=f.k=='ilot';bloc(b,th,2*RW,len,{n:il?2:3});if(!il)bords(b,th,len);
 const OB=C.obs.filter(o=>o.z>=f.z0&&o.z<f.z1&&o.y==f.y);
 for(const o of OB){const z=-(o.z-f.z0)-o.l/2;if(o.ty=='mur')mur(b,z,th);else if(o.ty=='tuyau')o.ls.length>2?tuyaux(b,0,2*RW-.5,z,o.v):tuyaux(b,o.ls[0]*LW,LW-.05,z,0);else if(o.ty=='linge')linge(b,z);else if(o.ty!='chariot')for(const l of o.ls)o.ty=='clim'?unite(b,l*LW,z):o.ty=='citerne'?citerne(b,l*LW,z,o.v):verriere(b,l*LW,z)}
 for(let q=2.5;q<len-2;q+=rnd(2.2,4)){const s=pick([-1,1]);if(!OB.some(o=>Math.abs(o.z-f.z0-q)<1.7))deco(b,-q,th,s)}
 for(let i=0;i<len/9;i++)b.floor(pick([2,2,8]),rnd(1.4,2.6),rnd(1.4,3),rnd(-3,3),.012,-rnd(1,Math.max(2,len-1)),rnd(3));
 if(!il&&len>16&&Math.random()<.7)gmark(b,pick([4,5,7,6]),2.6,2.4,pick([-1,0,1])*LW,.016,-len*rnd(.35,.6));
 if(f.out&&!f.last){const wy=C.way.find(w=>w.z>=f.z1-.5),l=wy?wy.l:0,k=f.out=='roll'?1:/^wall/.test(f.out)?(l<0?2:3):0;b.box('paint',f.out=='roll'?'#ffc531':RED,2*RW-.5,.03,.3,0,.0,-len+.17);if(/beam|wall|zip/.test(f.out))gmark(b,k,1.7,2,l*LW,.02,-len+2.2);else for(const q of[-1,0,1])gmark(b,k,1.5,1.8,q*LW,.02,-len+1.9)}
 return b}
function wallB(w){const b=new B,L=w.z1-w.z0,s=w.s,x=s*(LW+.78);b.box('plaster','#f4ecdc',.42,18,L,x,-13.6,-L/2,{gr:(q,y)=>lerp(.5,1,clamp((y+12)/11,0,1))}).box('paint',RED,.5,.12,L+.06,x,4.4,-L/2).box('paint',RED,.02,.16,L,x-s*.22,.72,-L/2);const n=Math.max(1,Math.round(L/4.4));for(let i=0;i<n;i++)b.mark([4,6,7,5][(i+(w.z0|0))%4],2.6,2.4,x-s*.222,2.7,-(i+.5)*L/n,{ry:-s*PI/2});b.box('zel','#fff',.03,.7,L,x-s*.212,-.5,-L/2);return b}
function barB(){const b=new B;for(const s of[-1,1]){b.cyl('chrome','#8f999f',.09,.11,17,s*3.75,-14,0,10).sph('gloss',RED,.15,s*3.75,3.05,0);b.cyl('chrome','#8f999f',.035,.035,2.4,s*3.75,1.1,0,6,{rz:s*.62})}b.cyl('gloss',RED,.065,.065,7.5,3.75,2.95,0,12,{rz:PI/2,i:1.25});return b}
function zipB(q){const b=new B,L=q.z1-q.z0,N=16,x=q.l*LW;const y=u=>q.y0+(q.y1-q.y0)*u-Math.sin(u*PI)*.8-q.y0;for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,y0=y(u0),y1=y(u1),l=Math.hypot(L/N,y1-y0);b.add(new THREE.CylinderGeometry(.028,.028,l+.03,6).rotateX(-PI/2).translate(0,0,-l/2),'chrome','#e8edf0',x,y0,-u0*L,{rx:Math.atan2(y1-y0,L/N),uv:1})}
 for(const[u,h]of[[0,2.9],[1,3.3]]){const yy=y(u);b.cyl('wood','#8a6138',.11,.14,h+.3,x+1.05,yy-h,-u*L,9).box('paint',RED,1.3,.14,.16,x+.45,yy,-u*L)}return b}
function finB(){const b=new B;for(const s of[-1,1]){b.box('plaster','#fff',.7,4.6,.7,s*3.5,0,0).box('zel','#fff',.74,1.2,.74,s*3.5,.5,0).box('paint',RED,.84,.18,.84,s*3.5,4.6,0);b.cyl('chrome','#ddd',.03,.03,2,s*3.5,4.7,0,6).mark(6,1.1,1,s*3.5+.56,6.2,0)}b.box('paint',RED,7.7,1.5,.4,0,3.5,0).mark(4,2.6,1.7,0,4.25,.22).mark(6,1.1,1.1,-2.4,4.25,.22).mark(6,1.1,1.1,2.4,4.25,.22);for(let i=0;i<16;i++)for(let k=0;k<2;k++)b.box('soft',(i+k)%2?'#111':'#fff',.45,.02,.45,-3.37+i*.45,.005,-k*.45);return b}
function chariotB(){const b=new B;for(const x of[-1.9,-.6,.6,1.9])for(const z of[-.35,.35])b.cyl('soft','#1c1d1f',.17,.17,.1,x+.05,.17,z,14,{rz:PI/2});b.box('paint',RED,4.25,.13,1.05,0,.32,0);for(let i=0;i<5;i++)caisse(b,-1.66+i*.83,rnd(-.08,.08),.8,rnd(-.07,.07),.45);for(let i=0;i<3;i++)caisse(b,-1.2+i*1.15,0,.64,rnd(-.25,.25),1.25);for(let i=0;i<16;i++)b.fruit(i%3,.11,-1.7+i*.22,1.27,.32);b.shade(4.7,1.6,0,.02,0);return b}
function itemB(t){const b=new B;b.hi=1;if(t=='har'){for(let i=0;i<9;i++)b.sph('gloss','#e3172d',.15-.013*i,Math.sin(i*.22)*.12,.25-i*.075,0,{i:1.2});b.cyl('soft','#2f9a4c',.03,.05,.16,0,.36,0,8)}
 else if(t=='mag'){b.tor('gloss',RED,.24,.085,0,.05,0,{arc:PI});for(const s of[-1,1])b.cyl('gloss',RED,.085,.085,.2,s*.24,-.14,0,12).cyl('chrome','#fff',.088,.088,.11,s*.24,-.25,0,12)}
 else{for(const s of[-1,1])b.sph('gloss',RED,.17,s*.13,.12,0,{sz:.75});b.cyl('gloss',RED,.285,.01,.36,0,-.3,0,18,{sz:.62})}return b}
/* ---------- Quartiers de chaque côté ---------- */
function maison(b,x,z,w,d,top,c,m='plaster'){b.box(m,c,w,top+16,d,x,-16,z,{gr:(q,y)=>lerp(.4,1,clamp((y+14)/14,0,1))});for(const s of[-1,1]){b.box(m,c,w,.35,.2,x,top,z+s*(d/2-.1)).box(m,c,.2,.35,d,x+s*(w/2-.1),top,z)}for(let i=0;i<w/2.6;i++)for(let k=0;k<2;k++)if(Math.random()<.75)b.box('soft',pick(['#2b3b4a','#1d4f8f','#33475a']),.8,1.15,.06,x-w/2+1.3+i*2.5,top-2.3-k*3,z+d/2)}
function dressR(b,x,y,z,k=Math.random()){b.push(x,y,z);if(k<.22)dish(b,0,0,0);else if(k<.4)b.cyl('gloss','#c9d3da',.55,.55,1.3,0,.1,0,14).dome('gloss','#c9d3da',.55,0,1.4,0,.35);else if(k<.52)b.dome('plaster','#fffdf6',1.3,0,0,0,1);else if(k<.68){for(const s of[-1,1])b.cyl('wood','#8a6138',.03,.03,1.7,s*1.3,0,0,5);b.box('cloth','#fff',2.5,.85,.02,0,.8,0)}else if(k<.8)b.leaves([1,3],14,.6,0,.4,0,{s:.7});else b.box('plaster','#f5efe2',1.7,1.9,1.7,0,0,0).box('wood','#0d5fc9',.7,1.4,.04,0,0,.86);b.pop()}
const SIDEV=[
 (b,k,s)=>{const sea=k==1&&s>0;for(let i=0;i<4;i++){HH=rnd(6,7.2);const t=rnd(-2.6,.9);b.push(s*WX,t-HH,-SEG/2+4.5+i*9,-s*PI/2);fSidi(b,9);b.box('plaster','#eef0f0',9,9,8,0,-9,-4,{i:.75});b.pop();dressR(b,s*(WX+3),t+.02,-SEG/2+3+i*9);dressR(b,s*(WX+5.5),t+.02,-SEG/2+6.5+i*9)}
  if(sea){b.plane('sea','#1479c4',150,SEG,s*(WX+84),-9,0,8);for(let i=0;i<3;i++){const x=rnd(22,60),z=rnd(-16,16);b.sph('paint',pick([RED,'#0d5fc9','#fff']),1,x,-8.8,z,{sx:.9,sz:2.4,sy:.55}).cyl('soft','#8a6a42',.05,.06,3.4,x,-8.4,z,5)}}
  else for(let i=0;i<7;i++){const w=rnd(6,10),t=rnd(-6,3.2),x=s*rnd(20,58),z=rnd(-18,18);maison(b,x,z,w,rnd(6,10),t,'#fbfbf8');Math.random()<.45?b.dome('plaster','#fff',w*.3,x,t,z,1):dressR(b,x,t,z)}},
 (b,k,s)=>{for(let i=0;i<4;i++){HH=12.6;const t=rnd(-2.4,.8);b.push(s*WX,t-HH,-SEG/2+4.5+i*9,-s*PI/2);fTunis(b,9);b.pop();dressR(b,s*(WX+3.2),t+.02,-SEG/2+3+i*9);dressR(b,s*(WX+6),t+.02,-SEG/2+6.5+i*9)}for(let i=0;i<7;i++){const t=rnd(-4,5),x=s*rnd(21,58),z=rnd(-18,18);maison(b,x,z,rnd(7,12),rnd(7,11),t,pick(['#f3e6cb','#f7efdf','#e6d5bb','#dfd8cc']));dressR(b,x,t,z)}},
 (b,k,s)=>{for(let i=0;i<4;i++){HH=rnd(5.8,7);const t=rnd(-2.6,.9);b.push(s*WX,t-HH,-SEG/2+4.5+i*9,-s*PI/2);fMedina(b,9);b.box('stone','#cdb68c',9,9,8,0,-9,-4,{i:.7});b.pop();dressR(b,s*(WX+3),t+.02,-SEG/2+3+i*9);dressR(b,s*(WX+5.5),t+.02,-SEG/2+6.5+i*9)}for(let i=0;i<7;i++){const w=rnd(6,10),t=rnd(-6,2.5),x=s*rnd(20,58),z=rnd(-18,18);maison(b,x,z,w,rnd(6,10),t,pick(['#e9d3aa','#f1e4c8','#dcc196']),'stone');Math.random()<.5?b.dome('plaster','#fbf2de',w*.32,x,t,z,1):dressR(b,x,t,z)}if(k==0&&s<0){b.push(0,-11,0);minaret(b,-21,2);b.pop()}if(k==2&&s>0){b.push(38,-11,0,PI);minaret(b,0,-6);b.pop()}},
 (b,k,s)=>{for(let i=0;i<3;i++){const t=rnd(-2.4,.4);b.push(s*(WX-.4),t-3.8,-SEG/2+6+i*12,-s*PI/2);fJem(b,12);b.box('plaster','#e6c794',12,12,8,0,-12,-3.4,{i:.75});b.pop();dressR(b,s*(WX+3.6),t-.4,-SEG/2+4+i*12)}if(k==0&&s<0){b.push(-26,-11,0,PI/2);colosse(b,21);b.pop()}for(let i=0;i<6;i++){const t=rnd(-6,1),x=s*rnd(k==0&&s<0?44:21,62),z=rnd(-18,18);maison(b,x,z,rnd(7,11),rnd(6,10),t,pick(['#efd2a2','#e8c48f','#f3dcb4']));dressR(b,x,t,z)}for(let i=0;i<3;i++)palm(b,s*rnd(15,19),rnd(-17,17),1)},
 (b,k,s)=>{for(let i=0;i<4;i++){const t=rnd(-3,.2);maison(b,s*(WX+3.6),-SEG/2+4.5+i*9,7,8,t,pick(['#ecd3a6','#f5ead2','#e0bf8a']));dressR(b,s*(WX+2.6),t,-SEG/2+4+i*9)}b.push(0,-9,0);for(let i=0;i<(mob?6:9);i++)palm(b,s*rnd(15.5,34),rnd(-18,18),rnd(8,12),rnd(1.1,1.4));b.pop();if(k==1&&s>0)b.plane('sea','#12a2b4',150,SEG,s*(WX+104),-10,0,8);b.leaves([3,3,0],60,2.4,s*22,-7,0,{sx:4,sz:7,s:.7})},
 (b,k,s)=>{for(let i=0;i<3;i++){const t=rnd(-2.6,.4);maison(b,s*(WX+4),-SEG/2+6+i*12,8,10.5,t,'#ffd59c','brick');b.push(s*WX,t-4.6,-SEG/2+6+i*12,-s*PI/2);for(let j=0;j<3;j++)b.add(archGeo(1.3,1.9,.75,1.45,.16,1),'brick','#fbdba6',-3+j*3,1.6,.02).box('soft','#2c1a10',.72,1.4,.05,-3+j*3,1.6,.02);b.strip(8,'#f3c283',10.4,1.1,0,4,.03,1,{i:1.15});b.pop();dressR(b,s*(WX+3.2),t,-SEG/2+4+i*12)}b.push(0,-14.4,0);for(let i=0;i<2;i++)dune(b,s*rnd(48,66),rnd(-14,14),rnd(20,30),rnd(14,20));b.pop();b.push(0,-9,0);for(let i=0;i<4;i++)palm(b,s*rnd(18,30),rnd(-17,17),rnd(7,10),1.2);b.pop();for(let i=0;i<2;i++)maison(b,s*rnd(22,30),rnd(-15,15),9,9,rnd(-6,0),'#f3c78c','brick')}
];
const GROUND=[['pave','#b9b2a4'],['asphalt','#8f9297'],['stone','#a08e78'],['sand','#d8ba8c'],['sand','#d9c194'],['sand','#e0ae78']];
function autoG(b,x,z,ry,c){b.push(x,0,z,ry).rbox('gloss',c,1.7,.62,4,.2,0,.3,0).rbox('gloss',c,1.5,.55,2.1,.22,0,.85,-.1).box('soft','#1b2730',1.54,.34,2.0,0,.95,-.1);for(const s of[-1,1])for(const q of[-1.2,1.2])b.cyl('soft','#111',.32,.32,.2,s*.8+.1,.32,q,10,{rz:PI/2});if(c=='#f4b400')b.box('glow','#fff3c0',.5,.18,.2,0,1.4,-.1);b.pop()}
const SIDET={};function sideT(g){return SIDET[g]||(SIDET[g]=[0,1,2].map(k=>{const b=new B;for(const s of[-1,1])SIDEV[g](b,k,s);const[m,c]=GROUND[g];b.plane(m,c,2*WX+2,SEG,0,-14.6,0,1);for(const s of[-1,1])b.plane(m,c,90,SEG,s*(WX+46),-14.7,0,1);b.box('soft','#fff',.12,.02,3,0,-14.59,-8).box('soft','#fff',.12,.02,3,0,-14.59,4);b.push(0,-14.6,0);for(let i=0;i<4;i++)autoG(b,pick([-3,3]),-14+i*9,rnd(-.05,.05),pick(['#f4b400','#f4b400','#f2f2ee','#b3122a','#2f6fb5']));b.pop();return b.tpl()}))}
/* ---------- Niveau en cours ---------- */
const LV={C:null,g:null,parts:[],sides:[],coins:null,items:[],mv:[]};
const coinT=()=>LV.ct||(LV.ct=(()=>{const g=new THREE.CylinderGeometry(.34,.34,.075,mob?14:22).rotateX(PI/2),U=g.attributes.uv,P=g.attributes.position;for(let i=0;i<U.count;i++)U.setXY(i,.5+P.getX(i)/.72,.5+P.getY(i)/.72);g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(P.count*3).fill(1),3));return g})());
const pathY=(C,z)=>{let a=0,w=0;for(const f of C.roofs){if(f.k!='roof')continue;const m=(f.z0+f.z1)/2,q=1/(1+((m-z)/14)**4);a+=f.y*q;w+=q}return w?a/w:0};
async function buildLevel(C,zi,pr){
 if(LV.g){scene.remove(LV.g);for(const p of LV.parts)p.g.children.forEach(m=>m.geometry.dispose());LV.coins?.dispose?.()}
 const g=LV.g=new THREE.Group();LV.C=C;LV.parts=[];LV.sides=[];LV.items=[];LV.mv=[];LV.zi=zi;scene.add(g);
 const wait=()=>new Promise(r=>setTimeout(r));const had=!!SIDET[geoOf(zi)];if(!had){await wait();sideT(geoOf(zi));await wait()}
 const T=sideT(geoOf(zi)),nS=Math.ceil((C.L+260)/SEG);for(let i=-2;i<nS;i++){const h=inst(T[((i%3)+3)%3]);const z=i*SEG+SEG/2;h.position.set(0,pathY(C,clamp(z,0,C.L)),-z);h.visible=false;g.add(h);LV.sides.push({g:h,z0:z-SEG/2,z1:z+SEG/2})}
 const add=(b,z0,z1,y,x=0)=>{const h=inst(b.tpl());h.position.set(x,y,-z0);h.visible=false;g.add(h);LV.parts.push({g:h,z0,z1});return h};
 let t=performance.now();for(const f of C.roofs){add(roofG(C,f,zi),f.z0,f.z1,f.y);if(performance.now()-t>60){await wait();t=performance.now()}}
 for(const w of C.walls)add(wallB(w),w.z0,w.z1,w.y);for(const q of C.bars)add(barB(),q.z,q.z+1,q.y-2.95);for(const q of C.zips)add(zipB(q),q.z0,q.z1,q.y0);if(!C.menu)add(finB(),C.L+1.5,C.L+3,C.roofs[C.roofs.length-1].y);
 for(const o of C.obs)if(o.ty=='chariot'){const h=add(chariotB(),o.z+o.l/2,o.z+1,o.y);LV.mv.push({o,h})}
 for(const i of C.items){const h=add(itemB(i.t),i.z,i.z+1,i.y,i.l*LW);h.scale.setScalar(1.5);LV.items.push({...i,h})}
 LV.coins=new THREE.InstancedMesh(coinT(),MAT.coin,mob?90:150);LV.coins.frustumCulled=false;LV.coins.castShadow=false;g.add(LV.coins);LV.cs=C.coins.map(c=>({x:c.l*LW,y:c.y,z:c.z,g:0}));LV.nC=LV.cs.length}
const _m4=new THREE.Matrix4(),_qq=new THREE.Quaternion(),_v1=new V3(1,1,1),_v2=new V3(),_yA=new V3(0,1,0);
function stepLevel(d,t){for(const L of[LV.parts,LV.sides])for(const p of L)p.g.visible=p.z1>d-(L==LV.sides?16:14)&&p.z0<d+VD&&!p.off;
 for(const m of LV.mv)if(m.h.visible)m.h.position.x=m.o.ls.reduce((a,b)=>a+b,0)/m.o.ls.length*LW+P.mvx(m.o)+(m.o.mv*0);
 for(const i of LV.items){i.h.rotation.y=t*2.4;i.h.position.y=i.y+Math.sin(t*3)*.12}
 let n=0;_qq.setFromAxisAngle(_yA,t*3.2);const M=LV.coins,mx=M.instanceMatrix.count;for(const c of LV.cs){if(c.z<d-3)continue;if(c.z>d+75||n>=mx)break;M.setMatrixAt(n++,_m4.compose(_v2.set(c.x,c.y,-c.z),_qq,_v1))}M.count=n;M.instanceMatrix.needsUpdate=true}
