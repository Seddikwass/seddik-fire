/* ===== v3.55 — Saison 1 « Le Tournoi du Bey » (compte à rebours, récompenses selon le meilleur rang) + cinématique de fin de l'histoire ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const END=new Date(2027,2,31,23,59,0).getTime();
const RW=[{t:1,i:'🏴‍☠️',n:['Tenue de corsaire (bandana rouge)','Corsair outfit (red bandana)']},{t:2,i:'🇹🇳',n:['Parachute drapeau tunisien','Tunisian flag parachute']},{t:3,i:'💨',n:['Fumée rouge et blanche en parachute','Red & white parachute smoke']},{t:4,i:'🛡️',n:['Cadre doré autour de l\'emblème','Golden emblem frame']},{t:5,i:'👳',n:['Turban doré de garde du Bey','Bey guard golden turban']},{t:7,i:'👑',n:['Couronne du Conquérant','Conqueror\'s crown']}];
const RKN=['Bronze de Dougga','Argent de Tozeur','Or de Carthage','Platine de Kairouan','Diamant de Djerba','Couronne d\'Hannibal','As de Seddik','Conquérant de Carthage'];
const L2=a=>LANG==='fr'?a[0]:a[1];
function best(){try{const t=self.SFRK(stats.rp).t;if((stats.s1best|0)<t){stats.s1best=t;saveStats()}}catch(e){}return stats.s1best|0}
const has=t=>best()>=t;
function days(){return Math.max(0,Math.ceil((END-Date.now())/864e5))}
/* lobby : bandeau de saison et fenêtre des récompenses */
function seasonOpen(){let m=document.getElementById('sfSea');if(!m){m=document.createElement('div');m.id='sfSea';m.onclick=e=>{if(e.target===m)m.remove()};document.body.appendChild(m)}
  const b=best();let h='<div class="sfSb"><h3>🏆 '+SL('Saison 1 · Le Tournoi du Bey','Season 1 · The Bey\'s Tournament','الموسم 1 · بطولة الباي')+'</h3><p class="sfSd">'+SL('Fin dans '+days()+' jours. Ton meilleur rang de la saison : ','Ends in '+days()+' days. Your best rank this season: ')+'<b>'+RKN[b]+'</b></p>';
  for(const r of RW){const on=b>=r.t;h+='<div class="sfRw'+(on?' on':'')+'"><span class="i">'+r.i+'</span><span><b>'+L2(r.n)+'</b><small>'+(on?SL('Débloqué ✔','Unlocked ✔'):SL('Atteins le rang ','Reach rank ')+RKN[r.t])+'</small></span></div>'}
  if(stats.endSeen)h+='<button type="button" id="sfReEnd" class="sfRe">🎬 '+SL('Revoir la fin de l\'histoire','Watch the story ending again')+'</button>';
  h+='<button type="button" class="cta" id="sfSeX">'+SL('Fermer','Close','سكّر')+'</button></div>';m.innerHTML=h;m.querySelector('#sfSeX').onclick=()=>m.remove();const re=m.querySelector('#sfReEnd');if(re)re.onclick=()=>{m.remove();cine()}}
function lobby(){try{const go=document.querySelector('#lobby .go');if(!go)return;let s=document.getElementById('sfSeB');
  if(!s){s=document.createElement('button');s.type='button';s.id='sfSeB';s.onclick=seasonOpen;const st=document.getElementById('sfStB');st?go.insertBefore(s,st):go.appendChild(s)}
  const n=RW.filter(r=>has(r.t)).length,tx='🏆 '+SL('Saison 1 · fin dans '+days()+' j · récompenses '+n+'/'+RW.length,'Season 1 · ends in '+days()+'d · rewards '+n+'/'+RW.length);if(s.textContent!==tx)s.textContent=tx;
  const em=document.querySelector('#sfRkBox .em');if(em){em.classList.toggle('gold',has(4));em.classList.toggle('crown',has(7))}}catch(e){}}
setInterval(lobby,1000);setTimeout(lobby,400);
/* parachute drapeau tunisien + fumée */
function flag(c,r){c.fillStyle='#e70013';c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.fillStyle='#e70013';c.beginPath();c.arc(-r*.12,0,r*.72,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(r*.06,0,r*.58,0,TAU);c.fill();
  c.fillStyle='#e70013';c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.2:r*.46;c.lineTo(r*.2+Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill()}
try{const _c=drawChute;drawChute=function(e){const r=_c.apply(this,arguments);try{if(e===player&&has(2)){const s=1+e.air*.9,F=-30,W2=34,D=12;ctx.save();ctx.translate(e.x,e.y);ctx.scale(s,s);ctx.rotate(e.angle);
  rrect(ctx,F-D*.5,-W2,D*1.6,W2*2,7);ctx.save();ctx.clip();ctx.beginPath();ctx.rect(F-D*.5,-W2,D*1.6,W2*2);ctx.save();ctx.translate(F+D*.3,0);ctx.rotate(Math.PI/2);ctx.beginPath();ctx.rect(-W2,-D,W2*2,D*2);flag(ctx,D*.85);ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(F-D*.5,-W2,D*.45,W2*2);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(F+D*.55,-W2,D*.5,W2*2);ctx.restore();ctx.restore();
  if(has(3)&&Math.random()<.6)parts.push({x:e.x+rand(-6,6),y:e.y+rand(-6,6),vx:rand(-10,10),vy:rand(5,25),l:1.6,m:1.6,s:rand(7,12),c:Math.random()<.5?'rgba(231,0,19,.55)':'rgba(255,255,255,.6)',g:0})}}catch(x){}return r}}catch(e){}
/* ---------- cinématique de fin ---------- */
const SC=[
 [['Le dernier coup de feu résonne sur l\'île de Seddik.','The last gunshot echoes over Seddik island.'],''],
 [['Un hélicoptère se pose. Un homme masqué descend : le Bey.','A helicopter lands. A masked man steps out: the Bey.'],'mask'],
 [['« Conquérant de Carthage… Tu as gagné le droit de voir mon visage. »','“Conqueror of Carthage… You have earned the right to see my face.”'],'mask'],
 [['Il retire lentement son masque…','He slowly takes off his mask…'],'half'],
 [['C\'est ton cousin.','It\'s your cousin.'],'cousin'],
 [['« Je t\'ai inscrit parce que je savais que tu étais le meilleur. Le million est à toi… et le couscous de ma mère aussi. »','“I signed you up because I knew you were the best. The million is yours… and my mother\'s couscous too.”'],'cousin'],
 [['FIN DE LA SAISON 1 — Merci d\'avoir joué à Seddik Fire. 🇹🇳','END OF SEASON 1 — Thanks for playing Seddik Fire. 🇹🇳'],'end']];
function face(k){const sk='#c98d5f';const mask=k==='mask',half=k==='half';
  return '<svg viewBox="0 0 200 220" width="170" height="187" aria-hidden="true"><defs><radialGradient id="sfFg" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#3a2b20"/><stop offset="1" stop-color="#0c0806"/></radialGradient></defs>'+
  '<rect x="0" y="0" width="200" height="220" fill="url(#sfFg)" rx="18"/>'+
  '<path d="M40 220 Q45 160 100 150 Q155 160 160 220Z" fill="#1d1a2a"/><path d="M88 150 L100 175 L112 150Z" fill="#e8e1d0"/>'+
  '<ellipse cx="100" cy="95" rx="44" ry="54" fill="'+sk+'"/><path d="M56 80 Q60 34 100 36 Q142 34 146 80 Q136 56 100 56 Q66 56 56 80Z" fill="#1b130d"/>'+
  (mask||half?'<g'+(half?' transform="translate(60 -40) rotate(28 100 95)" opacity=".95"':'')+'><path d="M54 70 Q100 50 146 70 L144 118 Q100 136 56 118Z" fill="#c9a227" stroke="#7a5c10" stroke-width="3"/><ellipse cx="80" cy="92" rx="11" ry="7" fill="#0c0806"/><ellipse cx="120" cy="92" rx="11" ry="7" fill="#0c0806"/><path d="M70 72 Q100 64 130 72" stroke="#fff3c4" stroke-width="2" fill="none" opacity=".6"/></g>':'')+
  (!mask?'<ellipse cx="82" cy="93" rx="5" ry="4" fill="#1b130d"/><ellipse cx="118" cy="93" rx="5" ry="4" fill="#1b130d"/><path d="M72 82 Q82 77 92 82M108 82 Q118 77 128 82" stroke="#1b130d" stroke-width="3" fill="none"/><path d="M100 98 L96 115 L104 115" stroke="#8a5a3a" stroke-width="2.5" fill="none"/><path d="M84 128 Q100 '+(k==='cousin'?'140':'132')+' 116 128" stroke="#5a2a1a" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M76 122 Q100 132 124 122 Q118 146 100 148 Q82 146 76 122Z" fill="#1b130d" opacity=".85"/>':'')+'</svg>'}
function cine(){let el=document.getElementById('sfEndC');if(el)el.remove();el=document.createElement('div');el.id='sfEndC';document.body.appendChild(el);let i=0,tm=0;
  const show=()=>{if(i>=SC.length){el.classList.add('out');setTimeout(()=>el.remove(),900);return}const s=SC[i];
    el.innerHTML='<div class="fr">'+(s[1]&&s[1]!=='end'?face(s[1]):s[1]==='end'?'<div class="big">🏆</div>':'<div class="big">🏝️</div>')+'<p>'+L2(s[0])+'</p></div><button type="button" class="sk">'+SL('Passer ⏭','Skip ⏭')+'</button><button type="button" class="nx">'+SL('Suite ▶','Next ▶')+'</button>';
    el.querySelector('.sk').onclick=()=>{clearTimeout(tm);i=SC.length;show()};el.querySelector('.nx').onclick=()=>{clearTimeout(tm);i++;show()};
    try{if(AC&&stats.sound&&vOK(.3)){const o=sOut(.25,0),t=AC.currentTime;tone(o,t,.9,'sine',i===4?220:110,i===4?330:110,.2)}}catch(e){}
    clearTimeout(tm);tm=setTimeout(()=>{i++;show()},i===4?3500:5200)};show();stats.endSeen=1;try{saveStats()}catch(e){}}
self.SFCINE=cine;self.SFS1={has,best};
try{const _f=finish;finish=function(){const r=_f.apply(this,arguments);try{const M=self.SFMIS;if(M&&!stats.endSeen&&M.MS[4].every((_,i)=>M.isDone(4,i)))setTimeout(cine,4500)}catch(e){}return r}}catch(e){}
}
