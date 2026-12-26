from view import *
import json
A={k:k for k in '''m_cheer_01 m_cheer_02 m_cheer_03 m_cheer_04 m_cheer_05 f_cheer_01 f_cheer_02 f_cheer_03 f_cheer_04 f_cheer_05 m_claphands_01 f_claphands_01 m_idle_breathe_02 f_idle_breathe_02 m_gestic_laugh_loud f_gestic_laugh_loud m_run_fast_01 m_run_fast_02 m_run_injured f_run_injured m_run_start f_run_start m_run_stop f_run_stop m_walk_stroll_01 f_walk_stroll_01 m_walk_stroll_02 f_walk_stroll_02'''.split()}
JA='''async(L)=>{const b64=t=>{const u=new Uint8Array(t.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};const out={};
 for(const [k,f] of L){const o=await new FBXLoader().loadAsync('/d/rb/an/'+f+'.fbx');const c=o.animations[0];const ok=/^Bip01(_(Pelvis|Spine\\d?|Neck|Head|[LR]_(Clavicle|UpperArm|Forearm|Hand|Finger\\d+|Thigh|Calf|Foot|Toe0)))?$/;const fps=/run|walk/.test(k)?30:15;const n=Math.max(2,Math.round(c.duration*fps)+1);
  const names=[],Q=[];let pos=null;for(const t of c.tracks){const [b,pr]=t.name.split('.');if(!ok.test(b))continue;const it=t.createInterpolant?t.createInterpolant():t.InterpolantFactoryMethodLinear(null);if(pr=='quaternion'){const a=new Int16Array(n*4);let pv;for(let i=0;i<n;i++){const q=[...it.evaluate(i/(n-1)*c.duration)];if(pv&&pv[0]*q[0]+pv[1]*q[1]+pv[2]*q[2]+pv[3]*q[3]<0)for(let z=0;z<4;z++)q[z]*=-1;pv=q;for(let z=0;z<4;z++)a[i*4+z]=Math.round(q[z]*32767)}names.push(b);Q.push(b64(a))}else if(pr=='position'&&b=='Bip01'){pos=[];for(let i=0;i<n;i++)pos.push([...it.evaluate(i/(n-1)*c.duration)].map(v=>+v.toFixed(3)))}}
  out[k]={d:c.duration,n,b:names,q:Q,pos};console.log(k,c.duration,n,names.length,JSON.stringify(pos.slice(0,2)),JSON.stringify(pos.at(-1)))}
 return JSON.stringify(out)}'''
def f(pg):
  open('cand.json','w').write(pg.evaluate(JA,list(A.items())))
run(f)
