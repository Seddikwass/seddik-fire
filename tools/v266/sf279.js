/* ===== v2.79 — Médailles de partie, cadres de niveau ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const MED=[
 {id:'acc',i:'🎯',n:['Tireur d’élite','Sharpshooter','قنّاص'],d:['Précision ≥ 50 %','Accuracy ≥ 50%','دقة ≥ 50%'],ok:r=>r.sh>=20&&r.acc>=.5},
 {id:'hs',i:'💀',n:['Tête brûlée','Headhunter','صيّاد الرؤوس'],d:['3 tirs à la tête','3 headshots','3 ضربات في الراس'],ok:r=>r.hs>=3},
 {id:'lng',i:'🔭',n:['Œil de lynx','Eagle eye','عين الصقر'],d:['Élimination à 150 m','Kill at 150 m','قتلة من 150 م'],ok:r=>r.lk>=150},
 {id:'dmg',i:'💥',n:['Démolisseur','Demolisher','مدمّر'],d:['800 dégâts','800 damage','800 ضرر'],ok:r=>r.dmg>=800},
 {id:'run',i:'🏃',n:['Marathonien','Marathoner','عدّاء'],d:['3 km parcourus','3 km travelled','3 كم'],ok:r=>r.dist>=3000},
 {id:'srv',i:'⏱️',n:['Survivant','Survivor','صامد'],d:['8 minutes en vie','8 minutes alive','8 دقايق حي'],ok:r=>r.t>=480},
 {id:'blz',i:'⚡',n:['Blitz','Blitz','برق'],d:['3 élim. en 2 minutes','3 kills in 2 minutes','3 قتلات في دقيقتين'],ok:r=>r.blitz>=3},
 {id:'cln',i:'🛡️',n:['Intouchable','Untouchable','ما يتمسّش'],d:['Top 1 avec 80 PV','Top 1 with 80 HP','توب 1 بـ80 صحة'],ok:r=>r.win&&r.hp>=80}];
let KT=[];
{const _st=startMatch;startMatch=function(){KT=[];_st.apply(this,arguments)}}
{const _k=kill;kill=function(t,src,wn){const was=t&&t.alive;_k(t,src,wn);try{if(was&&src===player&&t!==player)KT.push(matchT)}catch(e){}}}
function blitz(){let b=0;for(let i=0;i<KT.length;i++){let n=0;for(let j=i;j<KT.length&&KT[j]-KT[i]<=120;j++)n++;b=Math.max(b,n)}return b}
{const _f=finish;finish=function(){const p=player,win=!!(p&&p.alive),r=p?{win,sh:p.shotsN|0,acc:(p.shotsN|0)?Math.min(1,(p.hitsN|0)/(p.shotsN|0)):0,hs:p.hs|0,lk:Math.round((p.longK||0)/10),dmg:p.dmg||0,dist:Math.round((p.distW||0)/10),t:win?matchT:(p.deathT||0),hp:p.hp|0,blitz:blitz()}:null;
  _f.apply(this,arguments);try{if(!r||MDcur.nostat)return;const got=MED.filter(m=>m.ok(r));if(!got.length)return;stats.medals=stats.medals||{};
    let h='<div class="sfMed"><small>'+SL('Médailles de la partie','Match medals','ميداليات الطرح')+'</small><div class="ml">';
    got.forEach((m,i)=>{const c=stats.medals[m.id]=(stats.medals[m.id]|0)+1;h+='<div class="md" style="animation-delay:'+(.15+i*.18)+'s"><span>'+m.i+'</span><b>'+esc(SL(m.n[0],m.n[1],m.n[2]))+'</b><i>'+esc(SL(m.d[0],m.d[1],m.d[2]))+'</i>'+(c===1?'<em>'+SL('1re fois !','First time!','أول مرة!')+'</em>':'<em class="x">×'+c+'</em>')+'</div>'});
    h+='</div></div>';saveStats();let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const m=$('#endMsg');m.parentNode.insertBefore(el,m.nextSibling)}
    const g=el.querySelector('.sfGoal');if(g)g.insertAdjacentHTML('afterend',h);else el.insertAdjacentHTML('afterbegin',h)}catch(e){console.error(e)}}}
/* ---------- cadre du badge de niveau selon le palier ---------- */
const FR=[[10,'b'],[20,'s'],[30,'g'],[40,'d'],[60,'l']];
function frame(){const el=document.querySelector('#lobby .lvl');if(!el)return;const lv=stats.level|0;let f='';for(const x of FR)if(lv>=x[0])f=x[1];
  el.classList.remove('sfFb','sfFs','sfFg','sfFd','sfFl');if(f)el.classList.add('sfF'+f)}
{const _sm=setMode;setMode=function(id){_sm(id);try{frame()}catch(e){}}}
setTimeout(()=>{try{frame()}catch(e){}},500);setInterval(()=>{try{if(game.mode==='lobby')frame()}catch(e){}},5000);
}
