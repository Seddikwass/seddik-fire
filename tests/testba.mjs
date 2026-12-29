import fs from 'fs';
const f=new Function(fs.readFileSync('src/6course.js','utf8')+';return{makeCourse,Runner,Bot,LW}')();
let bad=0;for(let n=1;n<=200;n++){const C=f.makeCourse(n,0,0,1),E={};const r=new f.Runner(C,{ev:(k,a)=>{E[k]=(E[k]||0)+1;if(k=="die"||k=="stumble"){const w=C.way.filter(w=>w.z<r.d+2).pop();(E.log=E.log||[]).push(`${k}:${a}@${r.d|0} ${r.st} way:${w?.a}@${w?.z|0} l${w?.l}/${r.lane} y${r.y.toFixed(1)}`)}}}),b=new f.Bot(r);let t=0;
 while(t<200&&r.st!='done'){b.think();r.step(1/60);t+=1/60;if(r.st=='dead'){r.respawn();b.i=0;if((E.die||0)>8)break}}
 const ok=r.st=='done'&&!E.die&&!E.stumble;if(!ok)bad++;if(!ok)console.log(n,ok?'OK':'XX',t.toFixed(0)+'s','L'+(C.L|0),'v'+C.v.toFixed(1),'roofs',C.roofs.length,'obs',C.obs.length,JSON.stringify(E).slice(0,260))}
console.log('bad',bad)
