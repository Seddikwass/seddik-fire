/* ---------- Mouvements de parkour : poses clés dans le repère du personnage (x- = vers l'avant pour bras et jambes) ---------- */
const BN={SP:'Spine',S1:'Spine1',S2:'Spine2',NK:'Neck',HD:'Head',LK:'L_Clavicle',RK:'R_Clavicle',LA:'L_UpperArm',RA:'R_UpperArm',LF:'L_Forearm',RF:'R_Forearm',LT:'L_Thigh',RT:'R_Thigh',LC:'L_Calf',RC:'R_Calf',LP:'L_Foot',RP:'R_Foot'};
/* bx,by,bz : rotation du corps autour du pivot pv ; py,pz : décalage */
const MOVES={
 jump:[[0,{SP:[.12],LT:[-1.35],LC:[1.25],RT:[.45],RC:[.3],RP:[.5],LA:[.75,0,.25],LF:[-.9],RA:[-1.7,0,-.2],RF:[-.6]}],
  [.45,{SP:[.18],LT:[-1.55],LC:[1.0],RT:[.55],RC:[1.05],LA:[-1.5,0,.55],LF:[-.45],RA:[-1.9,0,-.55],RF:[-.45],NK:[-.1]}],
  [1,{SP:[.35],LT:[-1.05],LC:[.5],RT:[-.75],RC:[.75],LA:[-.7,0,.75],LF:[-.5],RA:[-.5,0,-.75],RF:[-.5],NK:[-.15]}]],
 tuck:[[0,{SP:[.1],LT:[-1.0],LC:[1.2],RT:[-.6],RC:[1.0],LA:[-1.9,0,.3],RA:[-1.9,0,-.3]}],
  [.5,{SP:[.35],S1:[.2],LT:[-2.0],LC:[2.0],RT:[-1.9],RC:[2.0],LA:[-1.25,0,.35],LF:[-.4],RA:[-1.25,0,-.35],RF:[-.4],NK:[-.2]}],
  [1,{SP:[.4],LT:[-1.0],LC:[.55],RT:[-.95],RC:[.55],LA:[-.9,0,.5],LF:[-.4],RA:[-.9,0,-.5],RF:[-.4],NK:[-.2]}]],
 flip:[[0,{SP:[.1],LT:[-.9],LC:[1],RT:[.1],RC:[.4],LA:[-2.6,0,.1],RA:[-2.6,0,-.1],pv:1}],
  [.22,{bx:1.1,SP:[.5],S1:[.3],LT:[-1.9],LC:[2.1],RT:[-1.9],RC:[2.1],LA:[-1.1],LF:[-1.1],RA:[-1.1],RF:[-1.1],NK:[.35],pv:1}],
  [.74,{bx:5.1,SP:[.5],S1:[.3],LT:[-1.95],LC:[2.15],RT:[-1.95],RC:[2.15],LA:[-1.1],LF:[-1.1],RA:[-1.1],RF:[-1.1],NK:[.3],pv:1}],
  [1,{bx:6.283,SP:[.3],LT:[-.8],LC:[.6],RT:[-.7],RC:[.7],LA:[-.8,0,.7],RA:[-.8,0,-.7],pv:1}]],
 twist:[[0,{SP:[.1],LT:[-1],LC:[1],RT:[.2],RC:[.4],LA:[-1.7,0,.9],RA:[.4,0,-.9],pv:1}],
  [.5,{by:3.6,bz:.55,SP:[.1],LT:[-.6,0,.25],LC:[1.1],RT:[.25,0,-.2],RC:[1.2],LA:[-.9,.6,.2],LF:[-1.3],RA:[-.9,-.6,-.2],RF:[-1.3],pv:1}],
  [1,{by:6.283,SP:[.3],LT:[-.9],LC:[.6],RT:[-.7],RC:[.7],LA:[-.6,0,.9],RA:[-.6,0,-.9],pv:1}]],
 kong:[[0,{bx:.45,SP:[.15],LT:[-.5],LC:[.5],RT:[.5],RC:[.4],LA:[-2.0,0,.1],RA:[-2.0,0,-.1],NK:[-.4],pv:1}],
  [.3,{bx:1.05,py:.18,SP:[.15],LT:[.15],LC:[.55],RT:[.3],RC:[.5],LA:[-1.75],RA:[-1.75],NK:[-.7],pv:1}],
  [.58,{bx:.5,py:.22,SP:[.5],S1:[.2],LT:[-2.2],LC:[2.2],RT:[-2.1],RC:[2.2],LA:[-.55,0,.15],RA:[-.55,0,-.15],NK:[-.4],pv:1}],
  [.82,{bx:.05,py:.05,SP:[.3],LT:[-1.5],LC:[.9],RT:[-1.1],RC:[1.1],LA:[.5,0,.35],LF:[-.4],RA:[.5,0,-.35],RF:[-.4],pv:1}],
  [1,{SP:[.15],LT:[-1.0],LC:[.8],RT:[.2],RC:[.7],LA:[.4,0,.2],LF:[-1],RA:[-.6,0,-.2],RF:[-1.1],pv:1}]],
 speed:[[0,{SP:[.15],LT:[-1.0],LC:[.8],RT:[.4],RC:[.4],LA:[-.9,0,.2],RA:[-.5,0,-.3],pv:1}],
  [.4,{bz:-.95,py:.12,by:-.2,SP:[.1,0,.25],LT:[-.75,0,.5],LC:[.25],RT:[-1.35,0,.45],RC:[1.0],RA:[-.35,0,-.25],RF:[-.05],LA:[-.7,0,1.1],LF:[-.5],NK:[0,0,.45],pv:1}],
  [.68,{bz:-.7,py:.12,SP:[.15,0,.2],LT:[-1.35,0,.3],LC:[.4],RT:[-1.0,0,.4],RC:[1.2],RA:[.25,0,-.3],LA:[-.8,0,1.0],LF:[-.5],NK:[0,0,.35],pv:1}],
  [1,{SP:[.2],LT:[-.9],LC:[.6],RT:[.25],RC:[.8],LA:[.4,0,.3],LF:[-.9],RA:[-.7,0,-.3],RF:[-.9],pv:1}]],
 slide:[[0,{SP:[.1],LT:[-1],LC:[.8],RT:[.2],RC:[.9]}],
  [.22,{bx:-.72,py:-.56,pz:.1,SP:[.25],S1:[.2],NK:[.35],LT:[-1.0,0,.08],LC:[.16],RT:[-1.35,0,-.25],RC:[2.1],RA:[.85,0,-.55],RF:[-.25],LA:[-.65,0,.8],LF:[-.5],LP:[-.2]}],
  [.8,{bx:-.78,py:-.58,pz:.1,SP:[.28],S1:[.2],NK:[.35],LT:[-.95,0,.08],LC:[.12],RT:[-1.35,0,-.25],RC:[2.1],RA:[.9,0,-.6],RF:[-.25],LA:[-.75,0,.85],LF:[-.5],LP:[-.2]}],
  [1,{bx:-.1,py:-.2,SP:[.3],LT:[-1.3],LC:[1.4],RT:[-.6],RC:[1.5],RA:[.3,0,-.4],LA:[-.6,0,.4]}]],
 climb:[[0,{SP:[-.05],LA:[-2.75,0,-.35],LF:[-.15],RA:[-2.75,0,.35],RF:[-.15],LT:[-1.1],LC:[1.35],RT:[-.35],RC:[.8],LP:[-.3],NK:[-.3]}],
  [.4,{bx:.12,SP:[.15],LA:[-1.9,0,.15],LF:[-1.2],RA:[-1.9,0,-.15],RF:[-1.2],LT:[-.5],LC:[1.0],RT:[-1.7],RC:[1.7],NK:[-.2]}],
  [.72,{bx:.5,SP:[.35],LA:[-.35,0,.25],LF:[-.25],RA:[-.35,0,-.25],RF:[-.25],LT:[-2.0,0,.1],LC:[2.0],RT:[-.1],RC:[.7],NK:[-.5]}],
  [1,{bx:.2,SP:[.3],LA:[.4],LF:[-.8],RA:[-.7],RF:[-.8],LT:[-1.2],LC:[1.3],RT:[.3],RC:[.5]}]],
 fall:[[0,{SP:[-.1],LT:[-.7,0,.2],LC:[.9],RT:[.2,0,-.2],RC:[.9],LA:[-2.2,0,.7],LF:[-.5],RA:[-1.4,0,-1.2],RF:[-.5],pv:1}],
  [.5,{bx:.25,SP:[-.1],LT:[.2,0,.25],LC:[.9],RT:[-.9,0,-.2],RC:[1.1],LA:[-1.2,0,1.3],LF:[-.6],RA:[-2.5,0,-.6],RF:[-.4],pv:1}],
  [1,{bx:.1,SP:[-.1],LT:[-.7,0,.2],LC:[.9],RT:[.2,0,-.2],RC:[.9],LA:[-2.2,0,.7],LF:[-.5],RA:[-1.4,0,-1.2],RF:[-.5],pv:1}]],
 zip:[[0,{SP:[.05],LA:[-2.95,0,-.42],LF:[-.2],RA:[-2.95,0,.42],RF:[-.2],LT:[-.9],LC:[1.0],RT:[-.55],RC:[1.05],NK:[-.1]}],
  [.5,{bx:-.12,SP:[.05],LA:[-2.95,0,-.42],LF:[-.2],RA:[-2.95,0,.42],RF:[-.2],LT:[-1.2],LC:[1.2],RT:[-.9],RC:[1.2],NK:[-.1]}],
  [1,{SP:[.05],LA:[-2.95,0,-.42],LF:[-.2],RA:[-2.95,0,.42],RF:[-.2],LT:[-.9],LC:[1.0],RT:[-.55],RC:[1.05],NK:[-.1]}]],
 swing:[[0,{bx:.55,pv:2.12,SP:[.0],LA:[-3.0,0,-.35],RA:[-3.0,0,.35],LT:[.35],LC:[.7],RT:[.25],RC:[.8]}],
  [.5,{bx:-.05,pv:2.12,SP:[.05],LA:[-3.0,0,-.35],RA:[-3.0,0,.35],LT:[-.2],LC:[.2],RT:[-.1],RC:[.25]}],
  [1,{bx:-1.05,pv:2.12,SP:[.2],LA:[-2.95,0,-.35],RA:[-2.95,0,.35],LT:[-1.15],LC:[.5],RT:[-1.0],RC:[.6]}]],
 crouch:[[0,{py:-.02,SP:[.3],LT:[-.9],LC:[1.1],RT:[-.2],RC:[.9],LA:[-.3,0,.5],RA:[-.3,0,-.5]}],[1,{py:-.02,SP:[.3],LT:[-.9],LC:[1.1],RT:[-.2],RC:[.9],LA:[-.3,0,.5],RA:[-.3,0,-.5]}]]
};
const BK=['bx','by','bz','py','pz','pv'],ORD=['SP','S1','S2','NK','HD','LK','RK','LA','RA','LF','RF','LT','RT','LC','RC','LP','RP'];
/* aplatit chaque pose en nombres pour interpoler vite */
const FL={};for(const k in MOVES)FL[k]=MOVES[k].map(([t,p])=>{const a=new Float32Array(BK.length+ORD.length*3);BK.forEach((n,i)=>a[i]=p[n]||0);ORD.forEach((n,i)=>{const q=p[n];if(q)for(let j=0;j<3;j++)a[BK.length+i*3+j]=q[j]||0});return[t,a]});
const PB=new Float32Array(BK.length+ORD.length*3);
function poseAt(k,t){const F=FL[k];t=clamp(t,0,1);let i=0;while(i<F.length-2&&t>F[i+1][0])i++;const[a0,A]=F[i],[a1,Bb]=F[i+1];let u=clamp((t-a0)/(a1-a0),0,1);u=u*u*(3-2*u)*.6+u*.4;for(let j=0;j<PB.length;j++)PB[j]=A[j]+(Bb[j]-A[j])*u;return PB}
/* Un traceur : humain + mouvements. set(nom, t, options) */
function makeTraceur(c,data){
 const J=makeChar(c,data),R=J.R,{body,inn}=R,run=c.f?'runf':'run';let cur='',b0=[0,0,0,0,0,0],bl=0,last=[0,0,0,0,0,0];
 const setB=(bx,by,bz,py,pz,pv)=>{const w=bl>0?bl*bl*(3-2*bl):0,q=last;const v=[bx,by,bz,py,pz,pv].map((x,i)=>x+b0[i]*w);q[0]=v[0];q[1]=v[1];q[2]=v[2];q[3]=v[3];q[4]=v[4];q[5]=v[5];body.rotation.set(v[0],v[1],v[2],'YXZ');body.position.set(0,v[5]+v[3],v[4]);inn.position.set(0,-v[5],0)};
 const wrap=a=>{a=(a+PI)%(2*PI);if(a<0)a+=2*PI;return a-PI};
 const go=(n,first)=>{if(cur===n)return false;R.snap();cur=n;bl=1;return true};
 let sm=[0,0,0,0,0,0];
 const begin=(n,T,tgt)=>{if(go(n)){for(let i=0;i<6;i++)b0[i]=(i<3?wrap(last[i]-tgt[i]):last[i]-tgt[i])}bl=Math.max(0,bl-DT/T)};
 J.mv=(k,t,T=.1,o={})=>{const p=poseAt(k,t),m=o.m?-1:1;const b=[p[0],p[1]*m,p[2]*m,p[3],p[4],p[5]];begin(k+(o.m?'m':''),T,b);R.rest();
  ORD.forEach((n,i)=>{const j=BK.length+i*3;let nm=n;if(o.m)nm=n[0]=='L'?'R'+n[1]:n[0]=='R'?'L'+n[1]:n;const B='Bip01_'+BN[nm];if(p[j+2])R.rot(B,'z',p[j+2]*m);if(p[j+1])R.rot(B,'y',p[j+1]*m);if(p[j])R.rot(B,'x',p[j])});
  setB(...b);R.mix(DT,T)};
 J.run=(ph,o={})=>{const k=o.k||'run';begin(k,o.T||.14,[o.lean||0,0,o.tilt||0,0,0,0]);R.clip(run,ph/(PI*2));if(c.f)R.rot('Bip01_L_UpperArm','x',-.1);
  if(k=='beam'){R.rot('Bip01_L_UpperArm','z',.95);R.rot('Bip01_R_UpperArm','z',-.95)}
  if(k=='wall'){const s=o.side;R.rot(`Bip01_${s>0?'R':'L'}_UpperArm`,'z',s>0?-.9:.9);R.rot(`Bip01_${s>0?'L':'R'}_UpperArm`,'z',s>0?.55:-.55)}
  if(o.trip)R.rot('Bip01_Spine','x',.6*o.trip);
  setB(o.lean||0,0,o.tilt||0,0,0,0);R.mix(DT,o.T||.14)};
 J.rollP=t=>{begin('roll',.08,[t*PI*2,0,0,-.55,-.1,1]);R.clip(run,0);R.rest();for(const s of'LR'){const q=s=='L'?1:-1;R.rot(`Bip01_${s}_Thigh`,'x',-2.15);R.rot(`Bip01_${s}_Calf`,'x',2.25);R.rot(`Bip01_${s}_UpperArm`,'x',-1.2);R.rot(`Bip01_${s}_UpperArm`,'z',-q*.5);R.rot(`Bip01_${s}_Forearm`,'x',-1.5)}R.rot('Bip01_Spine','x',.45);R.rot('Bip01_Spine1','x',.45);R.rot('Bip01_Spine2','x',.35);R.rot('Bip01_Neck','x',.5);setB(t*PI*2,0,0,-.55,-.1,1);R.mix(DT,.08)};
 J.clipP=(k,u,T=.3)=>{begin(k,T,[0,0,0,0,0,0]);R.clip(k,u);setB(0,0,0,0,0,0);R.mix(DT,T)};
 return J}
