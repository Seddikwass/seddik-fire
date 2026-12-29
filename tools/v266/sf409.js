/* ===== v4.09 — Images plus claires, toits en haute définition, habitants dans les maisons, les cafés et les commerces ===== */
{
const EX=k=>e=>{self['__e409'+k]=String(e&&e.stack||e).slice(0,400)},SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const PO=new Image();let ok=0,ask=0;PO.onload=()=>ok=1;const CE=200,U=55/200;
const HH=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return(h^(h>>>16))>>>0};
/* rangées de la planche : 0 jebba, 1 jeune, 2 safsari, 3 hijab, 4 robe, 5 fellah, 6 chemise, 7 gamin, 9 robe noire */
const MEN=[0,6,1,11,5,12,4],ALL=[0,3,6,4,2,1,9,0];
/* ---------- qui est là, et où ---------- */
function people(b){if(b._hab)return b._hab;const L=b._hab=[],h=HH(b.x|0,b.y|0),k=b._k2||'',F=b._fu||[];if(!b._rm||b._k2==='mosq'||/^(mil|port|ksar|hut)$/.test(b.st||''))return L;const hors=(x,y)=>b.doors.every(d=>Math.hypot(d.x-x,d.y-y)>38);
  const add=(x,y,a,r,s)=>{if(L.length<(MOBF?6:9)&&hors(x,y)&&L.every(z=>Math.hypot(z.x-x,z.y-y)>33))L.push({x,y,a,r,s,p:(HH(x|0,y|0)%628)/100,f:0})},front=(z,d)=>[z.x+(z.q===1?d:z.q===3?-d:0),z.y+(z.q===0?d:z.q===2?-d:0),z.q===0?-Math.PI/2:z.q===2?Math.PI/2:z.q===1?Math.PI:0];
  let t=0;for(const z of F){const q=HH(z.x|0,z.y|0);
    if(k==='cafe'){if(/^cft/.test(z.n)&&t<4){t++;for(let i=0;i<(q%3?2:1);i++){const a=.5+(z.n==='cfta'?Math.PI/2*(i*2+q%2):Math.PI*2/3*i);add(z.x+Math.sin(a)*31,z.y-Math.cos(a)*31-2,Math.atan2(Math.cos(a),-Math.sin(a)),MEN[((q>>3)+i*3)%7],1)}}else if(z.n==='cfco'){const [x,y,a]=front(z,17);add(x,y,a,6,0)}}
    else if(k&&k!=='hotel'&&k!=='fort'){if(z.n==='cais'||z.n==='vitr'){const [x,y,a]=front(z,-0);const d=z.q===2?-20:z.q===0?20:0,e=z.q===1?20:z.q===3?-20:0;add(z.x+e,z.y+d,a,(k==='pain'?[10,10,3,10]:[6,0,3,11])[q&3],0)}else if(z.n==='ban2'&&q%2)add(...front(z,3).slice(0,2),front(z,0)[2]+Math.PI,ALL[q&7],1)}
    else if(k==='hotel'){if(z.n==='rece'){const [x,y,a]=front(z,18);add(x,y,a,6,0)}else if(z.n==='faut'&&q%3===0)add(z.x,z.y,front(z,0)[2]+Math.PI,[8,6,4][q%3],1)}
    else if(!k&&h%5<3){if((z.n==='banq'||z.n==='ban2')&&L.filter(p=>p.s).length<2)add(...front(z,3).slice(0,2),front(z,0)[2]+Math.PI,ALL[(q>>2)&7],1);else if(z.n==='cuis'&&h%2){const [x,y,a]=front(z,19);add(x,y,a,[3,4,9][q%3],0)}else if(z.n==='tapp')add(z.x+13,z.y+9,Math.PI*1.2,7,1)}}
  return L}
/* ---------- danger : on se baisse, puis on se relève ---------- */
let al=0,sv=0,last=-9;
function danger(b,dt){let d=false;for(const q of bullets)if(q.x>b.x-60&&q.x<b.x+b.w+60&&q.y>b.y-60&&q.y<b.y+b.h+60){d=true;break}al=d?2.6:Math.max(0,al-dt);return al>0}
let lt=0;
function draw(){if(game.mode!=='play'&&game.mode!=='paused'||!player||stats.realLook===0)return;const b=bldAt(player.x,player.y);if(!b||!b._rm)return;if(!ask){ask=1;PO.src='assets/fx/pop.webp'}if(!ok)return;const L=people(b);if(!L.length)return;const dt=clamp(TIME-lt,0,.1);lt=TIME;const D=danger(b,game.mode==='play'?dt:0),S=CE*U;
  for(const p of L){p.f+=((D?1:0)-p.f)*Math.min(1,dt*7);const near=!D&&Math.hypot(player.x-p.x,player.y-p.y)<60,tg=near?Math.atan2(player.y-p.y,player.x-p.x):p.a;if(!p.s||near&&0){let e=tg-(p.c==null?p.a:p.c);e=Math.atan2(Math.sin(e),Math.cos(e));p.c=(p.c==null?p.a:p.c)+e*Math.min(1,dt*4)}const a=p.s?p.a:p.c==null?p.a:p.c,z=1-.14*p.f+(p.s?0:.012*Math.sin(TIME*1.9+p.p)),c=p.s||p.f>.5?(Math.sin(TIME*.7+p.p)>.2?9:10):0,j=p.f>.3?Math.sin(TIME*26+p.p)*.5*p.f:0;
    ctx.save();ctx.translate(p.x+j,p.y);ctx.fillStyle='rgba(12,8,4,.34)';ctx.beginPath();ctx.ellipse(3,4,12*z,10*z,0,0,TAU);ctx.fill();ctx.rotate(a+Math.sin(TIME*.6+p.p)*.05);ctx.scale(z,z);ctx.drawImage(PO,c*CE,p.r*CE,CE,CE,-S/2,-S/2,S,S);ctx.restore();
    if(near&&!p.m){p.m=TIME;if(TIME-last>7){last=TIME;const T=[['Marhba !','Marhba!','مرحبا !'],['Rabbi m’ak, ya batal !','God be with you, hero!','ربي معاك يا بطل !'],['Aïchek, protège-nous !','Thank you, protect us!','يعيشك، احمينا !'],['Fais attention dehors…','Careful out there…','رد بالك برّا…'],['Un café ? Après la bataille !','Coffee? After the battle!','قهوة ؟ بعد المعركة !']][HH(p.x|0,p.y|0)%5];floats.push({x:p.x,y:p.y-26,t:SL(T[0],T[1],T[2]),c:'#fff3d0',l:2.2,vy:-6})}}}}
{const _d=drawBlood;drawBlood=function(){const r=_d.apply(this,arguments);try{draw()}catch(e){EX('d')(e)}return r}}
/* éliminer un adversaire près des habitants : ils te remercient */
{const _k=kill;kill=function(t,s){const a=t&&t.alive,r=_k.apply(this,arguments);try{if(a&&s===player&&t!==player&&game.mode==='play'){let b=bldAt(t.x,t.y)||bldAt(player.x,player.y);if(b&&b._rm){const n=people(b).length;if(n&&!b._hbt){b._hbt=1;sv++;const X=20+n*5;addXp(X);stats.habit=(stats.habit|0)+1;sfBanner(SL('Habitants protégés','Residents protected','حميت الأهالي'),SL(n+' personnes à l’abri · +'+X+' XP',n+' people safe · +'+X+' XP',n+' في الأمان · +'+X+' XP'),2.6,'gold')}}}}catch(e){EX('k')(e)}return r}}
{const _s=startMatch;startMatch=function(){al=0;sv=0;last=-9;const r=_s.apply(this,arguments);for(const b of blds){b._hab=null;b._hbt=0}return r}}
self.SF409={people,sv:()=>sv};
}
