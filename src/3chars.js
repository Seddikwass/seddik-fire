
/* ---------- Personnages : vrais humains numérisés + capture de mouvement ---------- */
/* Équipe : les mêmes pilotes que SUPER SEDDIK & JOUD. Seddik est le plus fort. pk = bonus permanents */
const CH=[
{id:'seddik',n:'Seddik',d:'Le plus beau et le plus fort',p:0,w:100,pk:{all:.6,co:.25,fish:1,har:1}},
{id:'skander',m:'y_skander',n:'Skander',d:'Tacticien, maîtrise technique',p:1500,w:70,op:1,pk:{shoes:.4}},
{id:'emna',m:'y_emna',n:'Emna',d:'Élite, trajectoires propres',p:2500,w:72,op:1,f:1,pk:{x2:.4}},
{id:'dali',m:'y_dali',n:'Dali',d:'Rival agressif, puissance brute',p:4000,w:75,op:1,pk:{fish:1}},
{id:'nour',m:'n6',vh:'nour',n:'Nour',d:'Vétéran, expérience de course',p:5500,w:76,op:1,f:1,pk:{carpet:.5}},
{id:'nouh',m:'y_nouh',n:'Nouh',d:'Spécialiste des dépassements',p:7000,w:78,op:1,pk:{co:.1}},
{id:'molka',m:'y_molka',n:'Molka',d:'Attaque frontale',p:8500,w:80,op:1,f:1,pk:{co:.15}},
{id:'mazen',m:'n7',vb:'mazen',vh:'mazen',n:'Mazen',d:'Expert des courses nocturnes',p:10000,w:82,op:1,pk:{magnet:.5}},
{id:'rayhane',m:'n3',n:'Rayhane',d:'Grande vitesse',p:12000,w:83,op:1,f:1,pk:{shoes:.6}},
{id:'haroun',m:'y_haroun',n:'Haroun',d:'Spécialiste du contact',p:14000,w:85,pk:{fish:1,co:.05}},
{id:'yasmine',m:'y_yasmine',n:'Yasmine',d:'Furtive, course précise',p:16000,w:86,op:1,f:1,pk:{har:1}},
{id:'aziz',m:'y_aziz',n:'Aziz',d:'Sprinteur, accélération',p:18000,w:89,pk:{x2:.6}},
{id:'joseph',m:'y_joseph',n:'Joseph',d:'Tactique et régularité',p:21000,w:90,op:1,pk:{carpet:.7}},
{id:'yassine',m:'y_yassine',n:'Yassine',d:'Technicien, réglages fins',p:24000,w:92,op:1,pk:{co:.2}},
{id:'arafet',m:'y_arafet',n:'Arafet',d:'Maître des circuits',p:28000,w:95,pk:{all:.25}}
];const FAR={id:'faris'};
const NPC=[{id:'n1'},{id:'salah',op:1,chechia:1},{id:'n3',op:1,f:1},{id:'n4',f:1},{id:'n5',op:1},{id:'zohra',op:1,f:1},{id:'n2',op:1},{id:'n6',op:1,f:1},{id:'n7',op:1},{id:'n8',op:1,f:1},{id:'n9',op:1},{id:'n10'}];
let ANIM=null;async function loadAnims(){const A=await js('anims');for(const k in A)A[k].q=A[k].q.map(s=>un64(s,Int16Array));ANIM=A}
const RIG={};
function loadRig(c0){const id0=c0.m||c0.id,key=c0.vb||c0.vh?c0.id:id0,c={...c0,id:id0};return RIG[key]||(RIG[key]=(async()=>{
 const an=c.id=='sheep',[d,bc,bn,hc,hn,op]=await Promise.all([js(c.id),img((c.vb||c.id)+'_body_c.jpg',1),img(c.id+'_body_n.jpg'),an?null:img((c.vh||c.id)+'_head_c.jpg',1),an?null:img(c.id+'_head_n.jpg'),c.op?img((c.vh=='nour'?c.vh:c.id)+'_op.webp',1):null]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(un64(d.p,Float32Array),3));g.setAttribute('normal',new THREE.BufferAttribute(un64(d.n,Int8Array),3,true));g.setAttribute('uv',new THREE.BufferAttribute(un64(d.u,Float32Array),2));g.setAttribute('skinIndex',new THREE.BufferAttribute(un64(d.si,Uint8Array),4));{const w=un64(d.sw,Uint8Array);for(let i=0;i<w.length;i+=4){let m=i;for(let k=1;k<4;k++)if(w[i+k]>w[m])m=i+k;w[m]+=255-w[i]-w[i+1]-w[i+2]-w[i+3]}g.setAttribute('skinWeight',new THREE.BufferAttribute(w,4,true))}
 const I=un64(d.i,Uint16Array),by=[[],[],[]];for(const[s,n,m]of d.g)for(let k=s;k<s+n;k++)by[m].push(I[k]);g.setIndex(by.flat());let o=0;by.forEach((a,i)=>{if(a.length){g.addGroup(o,a.length,i);o+=a.length}});
 let lo=null;if(d.il){lo=g.clone();lo.clearGroups();lo.setIndex(new THREE.BufferAttribute(un64(d.il,Uint16Array),1));for(const[s,n,m]of d.gl)lo.addGroup(s,n,m)}const M=(o,hair)=>{const m=new THREE.MeshStandardMaterial(o);m.onBeforeCompile=s=>{s.uniforms.uBend=bend;s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.88,roughnessFactor,smoothstep(.01,.09,dot(diffuseColor.rgb,vec3(.33))));').replace('#include <opaque_fragment>','float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2);outgoingLight+=diffuseColor.rgb*vec3(.045,.016,.010);outgoingLight+=rm*('+(hair?'diffuseColor.rgb*.5':'.16*smoothstep(.02,.14,dot(diffuseColor.rgb,vec3(.33)))+diffuseColor.rgb*.75')+')*(.45+.55*saturate(normal.y+.35));\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'rim'+(hair?1:0);return m},mats=[M({map:bc,...(an?{bumpMap:bn,bumpScale:3}:{normalMap:bn}),roughness:.86,envMapIntensity:.95}),M({map:hc,normalMap:hn,roughness:.58,envMapIntensity:.62}),M({map:op,alphaTest:.3,side:2,roughness:.9,envMapIntensity:.55},1)];
 return{d,g,mats,lo}})().catch(e=>{delete RIG[key];throw e}))}
const Q1=new THREE.Quaternion(),Q2=new THREE.Quaternion(),Q3=new THREE.Quaternion(),AX={x:new V3(1,0,0),y:new V3(0,1,0),z:new V3(0,0,1)};
const SMILE=[['*MouthCorner',.0012,.0026,-.0006],['*Caninus',.0004,.0004,0],['*Upperlip',0,.0002,0],['*MouthBottom',.0008,.0012,0],['*Cheek',.0008,.0018,.0006],['*OuterEyebrow',0,.0012,0],['*EyeBlinkBottom',0,.0006,0]];
function rigOf({d,g,mats}){
 const root=new THREE.Group(),body=new THREE.Group(),inn=new THREE.Group(),sc=new THREE.Group(),hold=new THREE.Group();root.add(body);body.add(inn);inn.add(sc);sc.scale.setScalar(.01);sc.add(hold);new THREE.Matrix4().fromArray(d.pm).decompose(hold.position,hold.quaternion,hold.scale);
 const bs=d.b.map(o=>{const b=new THREE.Bone();b.name=o.n;b.position.fromArray(o.t);b.quaternion.fromArray(o.q);b.scale.fromArray(o.s);b.userData.q=b.quaternion.clone();return b});d.b.forEach((o,i)=>(o.p<0?hold:bs[o.p]).add(bs[i]));
 const m=new THREE.SkinnedMesh(g,mats);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;sc.add(m);m.bind(new THREE.Skeleton(d.sk.map(i=>bs[i]),d.inv.map(e=>new THREE.Matrix4().fromArray(e))),new THREE.Matrix4().fromArray(d.bm));
 const B={};bs.forEach(b=>B[b.name]=b);if(B.Bip01_LMouthCorner){root.updateMatrixWorld(true);const v=new V3();for(const[n,out,up,fw]of SMILE)for(const s of n[0]=='*'?['L','R']:['M']){const b=B['Bip01_'+(n[0]=='*'?s+n.slice(1):n)];if(!b)continue;v.setFromMatrixPosition(b.matrixWorld);v.x+=Math.sign(v.x)*out*(n[0]=='*'?1:0);v.y+=up;v.z+=fw;b.parent.worldToLocal(v);b.position.copy(v)}}const hip=bs[0].position.y;
 const R={root,body,inn,m,B,bs,hip,
  rest(){for(const b of bs)b.quaternion.copy(b.userData.q);bs[0].position.y=hip},
  clip(k,u){const c=ANIM[k],f=((u%1)+1)%1*(c.n-1),i=Math.floor(f),t=f-i;c.b.forEach((n,j)=>{const b=B[n];if(!b)return;const q=c.q[j];Q1.set(q[i*4],q[i*4+1],q[i*4+2],q[i*4+3]).normalize();const e=Math.min(i+1,c.n-1)*4;Q2.set(q[e],q[e+1],q[e+2],q[e+3]).normalize();b.quaternion.copy(Q1.slerp(Q2,t))});const y=lerp(c.pos[i][1],c.pos[Math.min(i+1,c.n-1)][1],t);bs[0].position.y=y*hip/(k.endsWith('f')?92.3:89.5)},
  rot(n,ax,a){const b=B[n];if(!b)return;Q3.identity();for(let p=b.parent;p&&p!==sc;p=p.parent)Q3.premultiply(p.quaternion);Q2.copy(Q3).invert();Q1.setFromAxisAngle(AX[ax],a);b.quaternion.premultiply(Q3).premultiply(Q1).premultiply(Q2)},
  snap(){R.old=bs.map(b=>b.quaternion.clone());R.oy=bs[0].position.y;R.bl=1},
  mix(dt,T=.13){if(!(R.bl>0))return;R.bl-=dt/T;const k=clamp(R.bl,0,1),w=k*k*(3-2*k);bs.forEach((b,i)=>b.quaternion.slerp(R.old[i],w));bs[0].position.y=lerp(bs[0].position.y,R.oy,w)}};
 return R}
let DT=.016;
function makeChar(c,data){
 const R=rigOf(data),{root,body,inn}=R,P=R,run=c.f?'runf':'run';
 if(c.chechia){root.updateMatrixWorld(true);const b=new B;b.hi=1;b.cyl('soft','#a30f1a',.098,.112,.105,0,0,0,30).add(new THREE.SphereGeometry(.098,28,6,0,PI*2,0,PI/2).scale(1,.12,1),'soft','#a30f1a',0,.105,0).cyl('soft','#111',.006,.006,.03,0,.115,0,6);for(let i=0;i<14;i++)b.box('soft','#0c0c0c',.004,.13,.004,.106+Math.sin(i)*.008,.0,-.03+Math.cos(i*2)*.012,{rz:-.05});const h=inst(b.tpl());const hd=R.B.Bip01_Head,wp=new V3().setFromMatrixPosition(hd.matrixWorld);h.position.set(wp.x,1.705,wp.z+.012);h.rotation.x=-.12;root.add(h);root.updateMatrixWorld(true);hd.attach(h)}
 const J={root,body,B:R.B,m:R.m};let cur='';const go=(n,T)=>{if(cur!==n){if(cur)R.snap();cur=n}};
 const base=()=>{body.position.set(0,0,0);body.rotation.set(0,0,0);inn.position.set(0,0,0)};
 J.setRun=(p,k)=>{go('run');base();R.clip(run,p/(PI*2));if(c.f){P.rot('Bip01_L_UpperArm','x',-.1)}if(J.trip)P.rot('Bip01_Spine','x',.55);R.mix(DT)};
 J.setJump=t=>{go('jump');base();const c0=ANIM[run];R.clip(run,.16+Math.min(.1,t*.12));P.rot('Bip01_L_UpperArm','z',.75);P.rot('Bip01_R_UpperArm','z',-.75);P.rot('Bip01_Spine1','x',.12);R.mix(DT,.1)};
 J.setRoll=t=>{go('roll');R.clip(run,.0);R.rest();for(const s of'LR'){const q=s=='L'?1:-1;P.rot(`Bip01_${s}_Thigh`,'x',-2.15);P.rot(`Bip01_${s}_Calf`,'x',2.25);P.rot(`Bip01_${s}_UpperArm`,'x',-1.2);P.rot(`Bip01_${s}_UpperArm`,'z',-q*.5);P.rot(`Bip01_${s}_Forearm`,'x',-1.5)}P.rot('Bip01_Spine','x',.45);P.rot('Bip01_Spine1','x',.45);P.rot('Bip01_Spine2','x',.35);P.rot('Bip01_Neck','x',.5);body.position.set(0,.42,0);body.rotation.set(t*PI*2,0,0);inn.position.set(0,-1.0,-.12);R.mix(DT,.08)};
 J.setIdle=t=>{base();const w=t%13;if(w<2.75){go('wave');R.clip('wave',Math.min(.999,w/2.8))}else{go('idle');const k=c.f?'idlef':'idle';R.clip(k,(t/ANIM[k].d)%1)}R.mix(DT,.35)};
 J.setFly=t=>{go('fly');base();R.rest();for(const s of'LR'){const q=s=='L'?1:-1;P.rot(`Bip01_${s}_Thigh`,'x',-1.42);P.rot(`Bip01_${s}_Thigh`,'y',q*.72);P.rot(`Bip01_${s}_Calf`,'y',-q*(s=='L'?2.05:2.2));P.rot(`Bip01_${s}_UpperArm`,'z',-q*(.15+Math.sin(t*2.4+q)*.05));P.rot(`Bip01_${s}_UpperArm`,'x',-.55);P.rot(`Bip01_${s}_Forearm`,'x',-.5)}P.rot('Bip01_Spine','x',.06+Math.sin(t*2)*.03);inn.position.y=-.79;R.mix(DT,.25)};
 J.setFall=t=>{go('fall');base();R.rest();const q=Math.min(1,t*2.4);for(const s of'LR'){const d=s=='L'?1:-1;P.rot(`Bip01_${s}_Thigh`,'x',-.5*(1.3-q)-.25*(d>0?1:0));P.rot(`Bip01_${s}_Thigh`,'z',d*.22);P.rot(`Bip01_${s}_Calf`,'x',.55+.3*d);P.rot(`Bip01_${s}_UpperArm`,'z',d*(.45+.4*Math.sin(q*PI)));P.rot(`Bip01_${s}_UpperArm`,'x',-.7*(1-q));P.rot(`Bip01_${s}_Forearm`,'x',-.7)}P.rot('Bip01_Neck','x',.25*Math.cos(t*5)*(t<2?1:0));body.rotation.set(-q*q*1.5,0,0);body.position.set(0,lerp(0,.16,q)+Math.sin(q*PI)*.3,-.3*q);R.mix(DT,.1)};
 J.setCheer=t=>{go('cheer',.3);base();R.clip('cheer',((t*.9+2)%ANIM.cheer.d)/ANIM.cheer.d);R.mix(DT,.3)};
 J.walk=(u,k)=>{R.clip(k,u)};
 return J}
/* Bélier : vrai mouton + cornes */
function makeSheep(data){const R=rigOf(data),{root,body,inn}=R;inn.scale.setScalar(1.12);root.updateMatrixWorld(true);const hd=R.B.Head,hp=new V3().setFromMatrixPosition(hd.matrixWorld);
 const b=new B;b.hi=1;for(const s of[-1,1])for(let i=0;i<26;i++){const a=i*.235,r=.125-.0022*i;b.tor('bark','#e6d2a8',.047-.0014*i,.011,s*(.075+i*.0052),Math.sin(a+1.9)*r+.02,-Math.cos(a+1.9)*r-.05,{ry:PI/2*0,rx:0,rz:0}).sph('bark',i%2?'#d9c196':'#c2a878',.05-.0015*i,s*(.075+i*.0052),Math.sin(a+1.9)*r+.02,-Math.cos(a+1.9)*r-.05)}
 const h=inst(b.tpl());h.position.set(hp.x,hp.y+.04,hp.z+.03);root.add(h);root.updateMatrixWorld(true);hd.attach(h);
 const S={root,h:{rotation:{x:0,y:0}}};S.run=(p,k=1)=>{R.rest();const l=(n,o,m=1)=>{const s=Math.sin(p+o)*k;R.rot(n[0],'x',-s*.85*m);R.rot(n[1],'x',(Math.max(0,Math.cos(p+o))*1.0*k)*(m>0?1:1));};l(['L_UpperArm','L_Forearm'],0);l(['R_UpperArm','R_Forearm'],.7);l(['L_Thigh','L_Calf'],PI);l(['R_Thigh','R_Calf'],PI+.7);R.rot('Spine1','x',Math.sin(p)*.1*k);R.rot('Neck','x',.12+Math.sin(p+1)*.13*k);R.rot('Neck1','y',S.h.rotation.y);body.position.y=Math.abs(Math.sin(p))*.16*k;body.rotation.x=Math.sin(p)*.1*k};return S}
function bakeStatic({d,g}){const R=rigOf({d,g,mats:new THREE.MeshBasicMaterial()});R.root.updateMatrixWorld(true);R.m.skeleton.update();const P=g.attributes.position,out=g.clone(),v=new V3(),a=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);R.m.applyBoneTransform(i,v);R.m.localToWorld(v);a.set([v.x,v.y,v.z],i*3)}out.setAttribute('position',new THREE.BufferAttribute(a,3));out.deleteAttribute('skinIndex');out.deleteAttribute('skinWeight');out.clearGroups();out.computeVertexNormals();return out}

/* Marchands et habitants : humains figés dans une pose naturelle, fusionnés au décor */
const MEN=[];function bakeMan(c,data,k,u,fx){if(data.lo)data={...data,g:data.lo};const R=rigOf(data);R.rest();R.clip(k,u);fx?.(R);const mats=['b','h','o'].map((m,i)=>{const n='man_'+c.id+m;if(!MAT[n]){MAT[n]=data.mats[i].clone();MAT[n].vertexColors=true}return n});R.root.updateMatrixWorld(true);R.m.skeleton.update();const P=data.g.attributes.position,v=new V3(),a=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);R.m.applyBoneTransform(i,v);R.m.localToWorld(v);a.set([v.x,v.y,v.z],i*3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('uv',data.g.attributes.uv);g.setIndex(data.g.index);g.computeVertexNormals();MEN.push(data.g.groups.map(q=>{const h=g.clone();h.setIndex([...data.g.index.array.slice(q.start,q.start+q.count)]);return[h,mats[q.materialIndex]]}))}
B.prototype.man=function(x,z,ry=0){if(!MEN.length||(mob&&Math.random()<.5))return this;this.push(x,0,z,ry);for(const[g,m]of pick(MEN))this.add(g,m,'#fff',0,0,0,{uv:1});this.shade(.9,.9,0,.02,0);return this.pop()};
const RIDE=[];function bakePose(c,data){const o=MEN.length;const R0=rigOf;bakeMan(c,data,'idle',.3,R=>{for(const s of'LR'){const q=s=='L'?1:-1;R.rot(`Bip01_${s}_Thigh`,'x',-1.25);R.rot(`Bip01_${s}_Thigh`,'y',q*.2);R.rot(`Bip01_${s}_Calf`,'x',1.25);R.rot(`Bip01_${s}_UpperArm`,'x',-.85);R.rot(`Bip01_${s}_UpperArm`,'z',q*.12);R.rot(`Bip01_${s}_Forearm`,'x',-.55)}R.rot('Bip01_Spine','x',.12);R.bs[0].position.y=R.hip*.2});RIDE.push(...MEN.splice(o))}
B.prototype.rider=function(x,z,i=0,y=.58,helm=1){if(!RIDE.length)return this;this.push(x,y,z,0);for(const[g,m]of RIDE[i%RIDE.length])this.add(g,m,'#fff',0,0,0,{uv:1});return this.pop()};
/* ---------- Passants ---------- */
let WALK=[];
async function loadWalkers(){const L=mob?NPC.slice(0,lv>2?3:5):NPC;for(const c of L){try{let r=await loadRig(c);if(mob&&r.lo)r={...r,g:r.lo};for(let k=0;k<(mob||NPC.indexOf(c)>4?1:2);k++){const J=makeChar(c,r);J.s=(WALK.length%2)?1:-1;J.v=(Math.random()<.5?-1:1)*rnd(1.15,1.45);J.d=G.d+12+WALK.length*15+rnd(6);J.x=J.s*rnd(5.2,5.75);J.u=Math.random();J.c=c;{const m=new THREE.Mesh(new THREE.PlaneGeometry(.95,.95).rotateX(-PI/2),MAT.ao);m.position.y=.02;m.frustumCulled=false;J.root.add(m)}J.root.scale.setScalar(rnd(.96,1.04));J.root.visible=false;scene.add(J.root);WALK.push(J)}}catch(e){console.warn(e)}await new Promise(r=>setTimeout(r,60))}}
function stepWalkers(dt){for(const w of WALK){w.d+=w.v*dt;let z=w.d-G.d;if(z<-9)w.d+=WALK.length*15+rnd(10),w.s=-w.s,w.x=w.s*rnd(5.2,5.75);const on=Q>0||WALK.indexOf(w)<3,vis=on&&z<100;w.root.visible=vis;if(!vis)continue;w.root.position.set(w.x,.2,-(w.d-G.d));w.root.rotation.y=w.v>0?PI:0;const k=w.c.f?'walkf':'walk';w.u+=dt*Math.abs(w.v)/1.3;if(z<55)w.walk(w.u,k);w.m.castShadow=z<28}}
