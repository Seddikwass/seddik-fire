const fs=require('fs');let s=fs.readFileSync('/tmp/v266/sf373.js','utf8');
const a=s.indexOf('const D={'),b=s.indexOf('function bbox(');const st=s.slice(s.indexOf('const ST='),s.indexOf('const mix='));
const get=n=>{const i=s.indexOf('function '+n+'(');let j=s.indexOf('{',i),d=0;for(;;j++){if(s[j]==='{')d++;if(s[j]==='}'&&--d===0)break}return s.slice(i,j+1)};
const TAU=Math.PI*2;let L=[],mode='';
const c=new Proxy({},{get:(t,k)=>k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{},set:()=>true});
const src=`${st};const path=()=>{};
const P=(p,col,o)=>{o=o||{};L.push({k:mode==='scope'?'rev':'poly',p:p.map(q=>[q[0],q[1]]),r:o.r==null?2.5:o.r,c:col,w:o.wood?1:0,st:o.stip?1:0})};
const R=(x,y,w,h,col,o)=>{const m=mode;mode='';P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],col,o);mode=m;L[L.length-1].rect=1};
const T=(x,y,w,h,col)=>L.push({k:'cyl',x,y,w,h,c:col});
const slots=(x,y,n,dx,w,h,sk)=>L.push({k:'slots',x,y,n,dx,w,h,sk:sk||0});
const rail=(x,y,w,col)=>L.push({k:'rail',x,y,w,c:col||ST.d});
const screw=(x,y,r)=>L.push({k:'screw',x,y,r});
const guard=(x,y,w,h)=>L.push({k:'guard',x,y,w,h});
const bolt=(x,y)=>L.push({k:'bolt',x,y});const port=(x,y,w)=>L.push({k:'port',x,y,w});
const brake=(x,y,w,h)=>L.push({k:'brake',x,y,w,h});
const curved=(x,y,w,h,col,b)=>L.push({k:'curved',x,y,w,h,c:col,b});
${get('grip')};${get('box')};const _box=box;
${get('scope').replace('function scope(x,y,w,big){','function scope(x,y,w,big){mode="scope";L.push({k:"lens",x:x+w,y:y+7.5,r:(big?25:22)/2-1.5});').replace(/}$/,';mode="";}')}
${get('pistol')};${get('wstock')};${get('pstock')};${get('tstock')};
${s.slice(a,b)}
return D`;
const D=new Function('L','c','TAU','mode',src.replace(/L\.push/g,'__p.push').replace(/L\[L\.length-1\]/g,'__p[__p.length-1]').replace("const ST","const __p=globalThis.__p;const ST"));
globalThis.__p=[];const DD=D(L,c,TAU,'');const out={};for(const k in DD){if(k==='sn')continue;globalThis.__p.length=0;DD[k]();out[k]=JSON.parse(JSON.stringify(globalThis.__p))}
fs.writeFileSync('guns.json',JSON.stringify(out));console.log(Object.keys(out).map(k=>k+':'+out[k].length).join(' '));
