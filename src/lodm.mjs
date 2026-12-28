import fs from 'fs';import {MeshoptSimplifier as S} from 'meshoptimizer';await S.ready;
const de=(s,T)=>{const b=Buffer.from(s,'base64');return new T(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))},en=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const J=n=>JSON.parse(fs.readFileSync(`src3d/lod/${n}.json`));
console.log(Object.entries(J('fishm').fish).map(([k,v])=>[k,v.length??v]),Object.keys(J('wheel').rim));
function simp(m,r){const p=de(m.p,Float32Array),nv=p.length/3;const I=m.i?new Uint32Array(de(m.i,nv>65535?Uint32Array:Uint16Array)):Uint32Array.from({length:nv},(_,i)=>i);
 const B={};for(const k in m)if(k!='i'){const b=Buffer.from(m[k],'base64');B[k]=[b,b.length/nv]}
 // soude les sommets identiques
 const M=new Map(),rm=new Uint32Array(nv);for(let i=0;i<nv;i++){const k=[p[i*3],p[i*3+1],p[i*3+2]].map(v=>v.toFixed(5)).join()+(B.u?B.u[0].subarray(i*B.u[1],(i+1)*B.u[1]).toString('hex'):'');let q=M.get(k);if(q===undefined)M.set(k,q=i);rm[i]=q}
 const W=I.map(i=>rm[i]);const[o,e]=S.simplify(W,p,3,Math.floor(I.length*r/3)*3,.2,[]);
 const mp=new Map(),ni=[];for(const i of o){if(!mp.has(i))mp.set(i,mp.size);ni.push(mp.get(i))}const out={};for(const k in B){const[b,s]=B[k],t=Buffer.alloc(s*mp.size);for(const[a,c]of mp)b.copy(t,c*s,a*s,(a+1)*s);out[k]=t.toString('base64')}
 if(m.i)out.i=en(Uint16Array.from(ni));else{for(const k in B){const[b,s]=B[k],t=Buffer.alloc(s*o.length);o.forEach((a,c)=>b.copy(t,c*s,a*s,(a+1)*s));out[k]=t.toString('base64')}}
 console.log(I.length/3,'→',o.length/3,'err',e.toFixed(4));return out}
for(const[n,k,r]of[['fishm','fish',.2],['pot','pot',.3],['lant','lant',.38]]){const j=J(n);j[k+'2']=simp(j[k],r);fs.writeFileSync(`assets/${n}.json`,JSON.stringify(j))}
{const j=J('wheel');j.tire=simp(j.tire,.6);j.rim=simp(j.rim,.5);j.chrome=simp(j.chrome,.5);fs.writeFileSync('assets/wheel.json',JSON.stringify(j))}
