/* courbe de difficulté : cherche (arg « cherche ») ou contrôle les graines des 200 stages */
import fs from 'fs';const src=fs.readFileSync('src/6course.js','utf8'),mk=S=>{globalThis.SALT_=S;return new Function(src+';return{makeCourse,Runner,Bot,LW}')()};
const run=(f,C)=>{let bad=0;const r=new f.Runner(C,{ev:k=>{if(k=='die'||k=='stumble')bad=1}}),b=new f.Bot(r);let t=0;while(!bad&&t<200&&r.st!='done'&&r.st!='dead'){b.think();r.step(1/60);t+=1/60}return!bad&&r.st=='done'?t:0};
/* note : gestes par 10 s, enchaînements serrés et obstacles mobiles comptent plus, puis la vitesse */
const note=(C,t)=>{const W=C.way.map(w=>w.z).sort((a,b)=>a-b);let s=0;W.forEach((z,i)=>{const g=i?(z-W[i-1])/C.v:2;s+=1+Math.max(0,.95-g)*1.1});s+=C.obs.filter(o=>o.mv).length*.6;return s/t*10*Math.sqrt(C.v/10)};
if(process.argv[2]=='cherche'){const S=[0];const T=n=>{const u=(n-1)/199;return 7.3+13.6*Math.pow(u,.62)};const out=[];
 for(let n=1;n<=200;n++){let best=null;for(let s=1;s<=70;s++){S[n]=s;globalThis.SALT_=S;const f=mk(S),C=f.makeCourse(n),t=run(f,C);if(!t)continue;const N=note(C,t),e=Math.abs(N-T(n));if(best&&e>=best.e)continue;if(!run(f,f.makeCourse(n,1))||n>11&&!run(f,f.makeCourse(n,0,0,1)))continue;best={s,e,N};if(e<.12)break}
  if(!best){console.log('aucune graine',n);S[n]=0;continue}S[n]=best.s;out.push(best.N);if(n%10==0||n<4)console.log(n,'cible',T(n).toFixed(1),'note',best.N.toFixed(1),'graine',best.s)}
 fs.writeFileSync('/tmp/salt.json',JSON.stringify(S))}
else{const f=mk(undefined);let p=0,rec=0,bad=0;const N=[];for(let n=1;n<=200;n++){const C=f.makeCourse(n),t=run(f,C);if(!t){bad++;console.log('XX',n);continue}N[n]=note(C,t)}
 for(let k=0;k<20;k++){const m=N.slice(k*10+1,k*10+11).reduce((a,b)=>a+b)/10;if(m<p)rec++;console.log(`stages ${k*10+1}-${k*10+10}`,m.toFixed(1),m<p?'RECUL':'');p=m}let d=0;for(let n=2;n<=200;n++)d=Math.max(d,N[n-1]-N[n]);console.log('plus grand recul entre deux stages',d.toFixed(2),'reculs par ville',rec,'bad',bad)}
