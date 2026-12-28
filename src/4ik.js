/* ---------- Contacts réels : mains posées sur les murets, rebords et barres, regard et inertie ---------- */
const sm=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t)};
const LOW=[['Bip01_Pelvis',.14],['Bip01_L_Calf',.1],['Bip01_R_Calf',.1],['Bip01_L_Foot',.1],['Bip01_R_Foot',.1]];
const _ia=new V3(),_ib=new V3(),_ic=new V3(),_it=new V3(),_n1=new V3(),_n2=new V3(),_n3=new V3(),_dq=new THREE.Quaternion(),_pq=new THREE.Quaternion(),_pi=new THREE.Quaternion();
function turnW(b,q){b.parent.getWorldQuaternion(_pq);_pi.copy(_pq).invert();b.quaternion.premultiply(_pq).premultiply(q).premultiply(_pi);b.updateMatrixWorld(true)}
/* bras s ('L'|'R') vers un point du monde, poids w */
function reach(J,s,tx,ty,tz,w,g,far){const B=J.B,A=B[`Bip01_${s}_${g?'Thigh':'UpperArm'}`],F=B[`Bip01_${s}_${g?'Calf':'Forearm'}`],H=B[`Bip01_${s}_${g?'Foot':'Hand'}`];if(!A||w<=.01)return;w=Math.min(1,w);
 A.getWorldPosition(_ia);F.getWorldPosition(_ib);H.getWorldPosition(_ic);_it.set(tx,ty,tz).sub(_ic).multiplyScalar(w).add(_ic);
 const l1=_ia.distanceTo(_ib),l2=_ib.distanceTo(_ic);let d=_ia.distanceTo(_it);if(d>(l1+l2)*1.35&&!far)return;d=clamp(d,.12,(l1+l2)*.995);
 _n1.copy(_ia).sub(_ib).normalize();_n2.copy(_ic).sub(_ib).normalize();const cur=Math.acos(clamp(_n1.dot(_n2),-1,1)),want=Math.acos(clamp((l1*l1+l2*l2-d*d)/(2*l1*l2),-1,1));
 _n3.crossVectors(_n1,_n2);if(_n3.lengthSq()<1e-4){F.getWorldQuaternion(_pq);_n3.set(1,0,0)}_n3.normalize();_dq.setFromAxisAngle(_n3,want-cur);turnW(F,_dq);
 H.getWorldPosition(_ic);_n1.copy(_ic).sub(_ia).normalize();_n2.copy(_it).sub(_ia).normalize();_dq.setFromUnitVectors(_n1,_n2);turnW(A,_dq)}
const bell=(u,a,b,c,d)=>sm(a,b,u)*(1-sm(c,d,u));
const TWO=/kong|kash|mouton|dash|rev|turn/;
function contacts(J,q,r){J.root.updateMatrixWorld(true);const z=-q.d;
 if(q.st=='vault'&&r.o_){const o=r.o_,u=warp(Math.min(1,q.t/q.T),q.uc||.47),ty=o.y+o.h+.03,tz=-(o.z+o.l*.5),env=bell(u,.06,.32,.66,.95);
  if(o.ty=='fen'){J.B.Bip01_Pelvis.getWorldPosition(_ic);J.root.position.y-=clamp(_ic.y-(o.y+1.42),-.3,1.1)*env;return}
  let hs='LR';const Y=s=>{J.B[`Bip01_${s}_UpperArm`].getWorldPosition(_ia);return _ia.y},yl=Y('L'),zl=_ia.z,yr=Y('R'),zr=_ia.z;if(!TWO.test(q.vn))hs=yl<yr?'L':'R';
  const sh=hs.length>1?(yl+yr)/2:Math.min(yl,yr),sz=hs=='R'?zr:hs=='L'?zl:(zl+zr)/2;J.root.position.y-=clamp(sh-(ty+.5),0,1.15)*env;J.root.updateMatrixWorld(true);
  let up=0;for(const[k,m]of LOW){J.B[k].getWorldPosition(_ic);const dz=Math.min(-_ic.z-o.z,o.z+o.l+_ic.z);if(dz>-.12)up=Math.max(up,(ty+m-_ic.y)*sm(-.12,.1,dz))}if(up>0){J.root.position.y+=Math.min(up,.9);J.root.updateMatrixWorld(true)}
  const w=1-sm(.34,.62,Math.abs(sz-tz));if(w>.01)for(const s of hs){J.B[`Bip01_${s}_Hand`].getWorldPosition(_ic);reach(J,s,hs.length>1?q.x+(s=='L'?-1:1)*.21:_ic.x,ty,tz,w)}}
 else if(q.st=='climb'&&r.w){const u=q.t/q.T,h=r.w.y-r.y0,ly=r.w.y+.03,tz=-(r.w.z0+.09);if(h<.55)return;const a0=-Math.min(1.98,h+.3),a1=Math.max(a0,-.95);
  const pf=u<.25?a0:u<.6?lerp(a0,a1,sm(.25,.6,u)):lerp(a1,.03,sm(.55,.84,u)),k=bell(u,0,.1,.9,1.01),tz0=-(r.w.z0-.30);J.root.position.y=lerp(q.y,r.w.y+pf,k);J.root.position.z=lerp(-q.d,tz0,k*(1-sm(.74,1,u)));J.root.updateMatrixWorld(true);
  const w=1-sm(.74,.93,u);for(const s of'LR')reach(J,s,q.x+(s=='L'?-1:1)*.24,ly,tz,w,0,1)}
 else if(q.st=='swing'&&r.b)for(const s of'LR')reach(J,s,q.x+(s=='L'?-1:1)*.22,r.b.y-.02,-r.b.z,1-sm(.85,1,q.t/.56));
 else if(q.st=='zip')for(const s of'LR')reach(J,s,q.x+(s=='L'?-1:1)*.26,q.y+2.12,z,1);
 else if(q.st=='corde')for(const s of'LR')reach(J,s,q.x+(s=='L'?-.03:.03),q.y+(s=='L'?2.02:1.84),z,1);
 else if(q.st=='wall'){const s=q.s>0?'R':'L',p=.5+.5*Math.sin(q.ph*1.12);reach(J,s,q.s*(LW+.55),q.y+1.25+p*.35,z-.45+p*.5,.55+.35*p)}}
/* contact au sol : le point le plus bas du corps touche, sans flotter ni s'enfoncer */
const PIEDS=[['L_Toe0',.028],['R_Toe0',.028],['L_Foot',.082],['R_Foot',.082]],CORPS=[...PIEDS,['Pelvis',.135],['Spine2',.15],['Head',.12],['L_Calf',.07],['R_Calf',.07],['L_Hand',.035],['R_Hand',.035],['L_Forearm',.05],['R_Forearm',.05],['L_UpperArm',.09],['R_UpperArm',.09]];
function sol(J,q,dt){if(J.so===undefined)J.so=0;if(q.st!='run'){J.so*=Math.exp(-dt*14);if(Math.abs(J.so)>.002)J.root.position.y+=J.so;return}
 J.root.updateMatrixWorld(true);const full=q.ro>0||q.sl>0||q.lnd>0;let lo=9;for(const[k,r]of full?CORPS:PIEDS){const b=J.B['Bip01_'+k]||J.B['Bip01_'+k.replace('Toe0','Toe')];if(b){b.getWorldPosition(_ic);if(k=='Head')_ic.y+=0;lo=Math.min(lo,_ic.y-r)}}if(lo>5)return;const d=q.y-lo;
 J.so=d>J.so?lerp(J.so,d,1-Math.exp(-dt*60)):lerp(J.so,d,1-Math.exp(-dt*(full?32:7)));J.root.position.y+=clamp(J.so,-.9,.9);
 /* pied d'appui planté : il ne patine plus */
 if(full){J.pl=null;return}const K=J.pl||(J.pl={L:{o:0},R:{o:0}});J.root.updateMatrixWorld(true);for(const s of'LR'){const k=K[s],t=J.B[`Bip01_${s}_Toe0`],f=J.B[`Bip01_${s}_Foot`];if(!t)return;t.getWorldPosition(_ic);const bas=_ic.y-q.y<.075,z=_ic.z;if(bas&&k.z!==undefined&&dt>0)k.o=clamp(k.o-(z-k.z)*.82,-.02,.34);else if(!bas)k.o*=Math.exp(-dt*16);k.z=z;if(k.o>.004){f.getWorldPosition(_it);const x=_it.x,y=_it.y;reach(J,s,x,y,_it.z+k.o,1,1)}}}
/* poids du corps : le buste et la tête suivent avec un léger retard */
function inertia(J,q,dt){const k=J.kn||(J.kn={x:0,v:0,y:0,w:0,ly:q.y,vy:0,lx:q.x,vx:0});if(dt<=0)return;const vy=clamp((q.y-k.ly)/dt,-20,20),vx=clamp((q.x-k.lx)/dt,-16,16);k.ly=q.y;k.lx=q.x;const ay=clamp(vy-k.vy,-6,6),ax=clamp(vx-k.vx,-6,6);k.vy=vy;k.vx=vx;
 k.v+=(-k.x*190-k.v*17)*dt-ay*.055;k.x=clamp(k.x+k.v*dt,-.3,.3);k.w+=(-k.y*170-k.w*15)*dt+ax*.05;k.y=clamp(k.y+k.w*dt,-.28,.28);const R=J.R;
 if(q.st=='run'||q.st=='air'){R.rot('Bip01_Spine1','x',-k.x*.7);R.rot('Bip01_Neck','x',k.x*.55);R.rot('Bip01_Spine1','z',-k.y*.8);R.rot('Bip01_Head','z',k.y*.6);for(const s of'LR')R.rot(`Bip01_${s}_UpperArm`,'x',k.x*1.1)}
 if(q.st=='air'){const t=clamp(-(q.vy??vy)*.05,-.1,.42);R.rot('Bip01_Neck','x',-t*.5);R.rot('Bip01_Head','x',-t*.4)}
 if(q.st=='run'&&q.ro<=0&&q.sl<=0){const tn=clamp((q.lx-q.x)*.3,-.5,.5);R.rot('Bip01_Head','y',-tn*.8);
  /* regard : le prochain obstacle, puis le bord du toit ; souffle dans le buste */
  let o=null;for(const e of LV.C.obs)if(e.z>q.d+.5&&e.z<q.d+11){o=e;break}const ly=o?clamp((q.d+11-o.z)/9,0,1)*.2:0,lx=o&&o.l!=null?clamp((o.l*LW-q.x)*.05,-.18,.18):0;k.hx=lerp(k.hx||0,ly,1-Math.exp(-dt*7));k.hy=lerp(k.hy||0,lx+Math.sin(G.t*.83)*.05,1-Math.exp(-dt*5));R.rot('Bip01_Head','x',k.hx);R.rot('Bip01_Head','y',-k.hy);const br=Math.sin(G.t*9.5)*.018;R.rot('Bip01_Spine2','x',br);for(const s of'LR')R.rot(`Bip01_${s}_Clavicle`,'z',(s=='L'?1:-1)*br*1.6)}}
