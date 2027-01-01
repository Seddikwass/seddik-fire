// extrait le corps (pose T, doigts fermés) + clips -> base.json
import * as T from 'three';import fs from 'fs';import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {MeshoptDecoder} from 'meshoptimizer';await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const cl=n=>n.replace(/^mixamorig:?/,'');
function tree(d){const m=new Map(),s=d.getRoot().listScenes()[0],root=new T.Group();const w=(n,p)=>{const o=new T.Object3D();o.name=cl(n.getName());o.position.fromArray(n.getTranslation());o.quaternion.fromArray(n.getRotation());o.scale.fromArray(n.getScale());p.add(o);m.set(n,o);n.listChildren().forEach(c=>w(c,o))};s.listChildren().forEach(n=>w(n,root));root.updateMatrixWorld(true);return{root,m}}
const d=await io.read('seddik.glb'),{root,m}=tree(d);
const B=['Hips','Spine','Spine1','Spine2','Neck','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot'];
const get=(r,n)=>{let x;r.traverse(o=>{if(o.name===n)x=x||o});return x};
const map=n=>{let o=n;while(o&&!B.includes(o.name))o=o.parent;return o?B.indexOf(o.name):0};
const rest={};for(const b of B){const o=get(root,b);rest[b]={p:o.getWorldPosition(new T.Vector3()).toArray(),q:o.getWorldQuaternion(new T.Quaternion()).toArray(),parent:map(o.parent)}}
// doigts fermés : rotation autour de l'axe monde Z (main gauche vers +X)
for(const s of['Left','Right'])for(const f of['Index','Middle','Ring','Pinky'])for(const k of[1,2,3]){const o=get(root,s+'Hand'+f+k);if(!o)continue;const q=new T.Quaternion();o.parent.getWorldQuaternion(q);const ax=new T.Vector3(0,0,1).applyQuaternion(q.invert());o.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(ax,(s==='Left'?-1:1)*1.25));root.updateMatrixWorld(true)}
const out={B,rest,parts:{}};
for(const n of d.getRoot().listNodes()){const me=n.getMesh(),sk=n.getSkin();if(!me||!sk)continue;const J=sk.listJoints(),I=sk.getInverseBindMatrices();const mats=J.map((j,i)=>{const a=new T.Matrix4().fromArray(I.getElement(i,[]));return m.get(j).matrixWorld.clone().multiply(a)});
 for(const p of me.listPrimitives()){const g=s=>p.getAttribute(s),N=g('POSITION').getCount(),o={p:[],n:[],uv:[],j:[],w:[],i:[...p.getIndices().getArray()]};
 for(let i=0;i<N;i++){const v=new T.Vector3(...g('POSITION').getElement(i,[])),nn=new T.Vector3(...g('NORMAL').getElement(i,[])),j=g('JOINTS_0').getElement(i,[]),w=g('WEIGHTS_0').getElement(i,[]);const V=new T.Vector3(),NN=new T.Vector3(),W={};
  for(let k=0;k<4;k++)if(w[k]>0){V.addScaledVector(v.clone().applyMatrix4(mats[j[k]]),w[k]);NN.addScaledVector(nn.clone().transformDirection(mats[j[k]]),w[k]);const b=map(m.get(J[j[k]]));W[b]=(W[b]||0)+w[k]}
  const e=Object.entries(W).sort((a,b)=>b[1]-a[1]).slice(0,4),S=e.reduce((a,b)=>a+b[1],0);NN.normalize();o.p.push(...V.toArray());o.n.push(...NN.toArray());o.uv.push(...g('TEXCOORD_0').getElement(i,[]));for(let k=0;k<4;k++){o.j.push(e[k]?+e[k][0]:0);o.w.push(e[k]?e[k][1]/S:0)}}
 out.parts[me.getName()]=o;const t=p.getMaterial().getBaseColorTexture();fs.writeFileSync('t_'+me.getName()+'.webp',t.getImage());const b=new T.Box3().setFromArray(o.p);console.log(me.getName(),N,b.min.toArray().map(x=>+x.toFixed(2)),b.max.toArray().map(x=>+x.toFixed(2)))}}
// clips : rotations locales
out.clips={};for(const[f,names]of[['mx-soldier.glb',['Walk','Idle','Run']],['mx-xbot.glb',['walk','idle','run']]]){const a=await io.read(f),t=tree(a);
 for(const an of a.getRoot().listAnimations()){if(!names.includes(an.getName()))continue;const ch=an.listChannels().map(c=>({o:t.m.get(c.getTargetNode()),p:c.getTargetPath(),t:c.getSampler().getInput().getArray(),v:c.getSampler().getOutput()}));const dur=Math.max(...ch.map(c=>c.t[c.t.length-1])),F=24,fr=[];
 for(let i=0;i<F;i++){const s=dur*i/F;for(const c of ch){if(!c.o||c.p==='scale')continue;let k=0;while(k<c.t.length-2&&c.t[k+1]<s)k++;const k2=Math.min(k+1,c.t.length-1),u=k2===k?0:Math.min(1,Math.max(0,(s-c.t[k])/(c.t[k2]-c.t[k]))),a=c.v.getElement(k,[]),b=c.v.getElement(k2,[]);if(c.p==='rotation')c.o.quaternion.fromArray(a).slerp(new T.Quaternion().fromArray(b),u);else c.o.position.fromArray(a).lerp(new T.Vector3().fromArray(b),u)}
  t.root.updateMatrixWorld(true);const o={};for(const b of B){const x=get(t.root,b);o[b]=x.getWorldQuaternion(new T.Quaternion()).toArray()}o.h=get(t.root,'Hips').getWorldPosition(new T.Vector3()).toArray();fr.push(o)}
 const rr=tree(a),rq={};for(const b of B)rq[b]=get(rr.root,b).getWorldQuaternion(new T.Quaternion()).toArray();out.clips[(f.includes('sold')?'s':'x')+an.getName()]={dur,fr,rest:rq};console.log(f,an.getName(),dur.toFixed(2),fr[0].h,fr[6].h)}}
for(const b of B)console.log(b,rest[b].p.map(x=>+x.toFixed(3)).join(' '),'q',rest[b].q.map(x=>+x.toFixed(2)).join(' '),' clip rest',out.clips.xwalk.rest[b].map(x=>+x.toFixed(2)).join(' '));
fs.writeFileSync('base.json',JSON.stringify(out));
