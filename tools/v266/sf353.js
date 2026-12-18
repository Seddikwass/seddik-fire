/* ===== v3.53 — Style battle royale « façon PUBG », 100 % tunisien : histoire en 5 chapitres, 8 rangs avec divisions V→I, emblème de rang, style d'image réaliste, écran de fin « Mabrouk ! Couscous du champion » ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* ---------- 1. Rangs : 8 paliers tunisiens, 5 divisions chacun ---------- */
const RK=[['Bronze de Dougga',0,'#b8733a'],['Argent de Tozeur',300,'#c9d2da'],['Or de Carthage',700,'#f2c14e'],['Platine de Kairouan',1200,'#6fd3c8'],['Diamant de Djerba',1800,'#7ab8ff'],['Couronne d\'Hannibal',2600,'#ffb347'],['As de Seddik',3600,'#ff6b5a'],['Conquérant de Carthage',5000,'#e9d27a']];
try{LEAGUES.length=0;for(const r of RK)LEAGUES.push([r[0],r[1]])}catch(e){}
const ROM=['V','IV','III','II','I'];
function rk(rp){rp=Math.max(0,rp|0);let t=0;for(let i=0;i<RK.length;i++)if(rp>=RK[i][1])t=i;const lo=RK[t][1],hi=RK[t+1]?RK[t+1][1]:null;
  if(hi==null)return{t,name:RK[t][0],div:'',col:RK[t][2],p:1,rp,next:null};const f=(rp-lo)/(hi-lo),d=Math.min(4,Math.floor(f*5)),dlo=lo+(hi-lo)*d/5,dhi=lo+(hi-lo)*(d+1)/5;
  return{t,name:RK[t][0],div:ROM[d],col:RK[t][2],p:(rp-dlo)/(dhi-dlo),rp,next:Math.ceil(dhi)}}
self.SFRK=rk;
try{const _l=leagueLabel;leagueLabel=function(){const r=rk(stats.rp);return SL('Rang ','Rank ','رتبة ')+r.name+(r.div?' '+r.div:'')+' · '+r.rp+' pts'}}catch(e){}
function emblem(r,s){const c=r.col,t=r.t;const stars=Math.min(3,Math.floor(t/2)+1);let st='';for(let i=0;i<stars;i++){const x=s/2+(i-(stars-1)/2)*s*.14;st+='<circle cx="'+x+'" cy="'+(s*.1)+'" r="'+(s*.045)+'" fill="'+c+'" stroke="#fff" stroke-width="'+(s*.012)+'"/>'}
  const wings=t>=5?'<path d="M'+s*.18+' '+s*.42+'q-'+s*.14+' -'+s*.02+' -'+s*.16+' -'+s*.16+'q'+s*.1+' '+s*.04+' '+s*.2+' '+s*.06+'zM'+s*.82+' '+s*.42+'q'+s*.14+' -'+s*.02+' '+s*.16+' -'+s*.16+'q-'+s*.1+' '+s*.04+' -'+s*.2+' '+s*.06+'z" fill="'+c+'" opacity=".9"/>':'';
  return '<svg viewBox="0 0 '+s+' '+s+'" width="'+s+'" height="'+s+'" aria-hidden="true"><defs><linearGradient id="sfRg'+t+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="'+c+'"/><stop offset="1" stop-color="#1b1612"/></linearGradient></defs>'+wings+
    '<path d="M'+s/2+' '+s*.2+'L'+s*.8+' '+s*.32+'V'+s*.56+'Q'+s*.8+' '+s*.8+' '+s/2+' '+s*.94+'Q'+s*.2+' '+s*.8+' '+s*.2+' '+s*.56+'V'+s*.32+'Z" fill="url(#sfRg'+t+')" stroke="#f6ecd6" stroke-width="'+s*.03+'"/>'+
    '<path d="M'+s/2+' '+s*.34+'l'+s*.05+' '+s*.1+'h'+s*.11+'l-'+s*.09+' '+s*.07+'l'+s*.035+' '+s*.11+'l-'+s*.095+'-'+s*.065+'l-'+s*.095+' '+s*.065+'l'+s*.035+'-'+s*.11+'l-'+s*.09+'-'+s*.07+'h'+s*.11+'z" fill="#fff" opacity=".9"/>'+
    '<text x="'+s/2+'" y="'+s*.8+'" text-anchor="middle" font-size="'+s*.15+'" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">'+(r.div||'★')+'</text>'+st+'</svg>'}
/* ---------- 2. Histoire ---------- */
const CH=[
 {g:0,t:['L\'Appel de Seddik','The Call of Seddik'],d:['2031. Un mécène masqué, « le Bey », rachète l\'île abandonnée de Seddik. Il y lance un tournoi secret : 30 combattants, un seul survivant, un million de dinars. Ton cousin t\'a inscrit sans te demander…','2031. A masked patron, “the Bey”, buys the abandoned island of Seddik and launches a secret tournament: 30 fighters, one survivor, a million dinars. Your cousin signed you up without asking…'],o:['Survis à ta première partie et fais-toi un nom.','Survive your first match and make a name for yourself.']},
 {g:5,t:['Les Corsaires de Djerba','The Corsairs of Djerba'],d:['Le tournoi s\'étend à Djerba. Dans les houmts et les ksour, on parle d\'un trésor de corsaires caché depuis Dragut. Le Bey veut le trouver avant tout le monde.','The tournament spreads to Djerba. In the villages and ksour, people whisper of a corsair treasure hidden since Dragut. The Bey wants it first.'],o:['Fouille les ksour et les ports, et reste en vie.','Search the ksour and the harbours, and stay alive.']},
 {g:12,t:['La Tempête du Sahara','The Sahara Storm'],d:['Tozeur, Tataouine, Douz. Les tempêtes de sable cachent la vérité : la zone rouge, ce sont les canons du Bey, tirés depuis une base enterrée sous les dunes.','Tozeur, Tataouine, Douz. Sandstorms hide the truth: the red zone is the Bey\'s artillery, fired from a base buried under the dunes.'],o:['Survis aux bombardements et gagne au désert.','Survive the bombardments and win in the desert.']},
 {g:22,t:['Le Secret de Carthage','The Secret of Carthage'],d:['Dans les ruines de Carthage, les reliques d\'Hannibal refont surface. Le Bey cherche la Couronne d\'Hannibal : celui qui la porte contrôlerait tout le tournoi.','In the ruins of Carthage, Hannibal\'s relics resurface. The Bey seeks Hannibal\'s Crown: whoever wears it would control the whole tournament.'],o:['Trouve les reliques et grimpe jusqu\'au rang Couronne.','Find the relics and climb to Crown rank.']},
 {g:35,t:['Le Dernier Bey','The Last Bey'],d:['La finale. Les meilleurs combattants de Tunisie se retrouvent sur l\'île de Seddik. Deviens Conquérant de Carthage, et le Bey devra enlever son masque devant toi.','The final. Tunisia\'s best fighters meet on Seddik island. Become Conqueror of Carthage, and the Bey will have to take off his mask before you.'],o:['Atteins le rang Conquérant de Carthage.','Reach Conqueror of Carthage rank.']}];
const RADIO=[['Radio Seddik : « Le Bey regarde. Ne le décevez pas. »','Radio Seddik: “The Bey is watching. Don\'t disappoint him.”'],['Radio Seddik : « Il paraît qu\'un largage tombe près des oliviers… »','Radio Seddik: “Word is a supply drop is falling near the olive groves…”'],['Radio Seddik : « Un seul repartira avec le million. Yalla ! »','Radio Seddik: “Only one leaves with the million. Yalla!”'],['Radio Seddik : « Les anciens disent que la zone rouge vient du Sahara… »','Radio Seddik: “The elders say the red zone comes from the Sahara…”'],['Radio Seddik : « Le champion mangera le couscous de ma mère ce soir ! »','Radio Seddik: “Tonight the champion eats my mother\'s couscous!”']];
const L2=a=>LANG==='fr'?a[0]:a[1];
function chap(){const g=stats.games|0,u=stats.chUnl|0;let k=0;for(let i=0;i<CH.length;i++)if(g>=CH[i].g||u>=i)k=i;return k}
self.SFCHAP={chap,CH,L2};
function storyOpen(){let m=document.getElementById('sfStory');if(!m){m=document.createElement('div');m.id='sfStory';m.onclick=e=>{if(e.target===m)m.remove()};document.body.appendChild(m)}
  const k=chap(),g=stats.games|0;let h='<div class="sfSb"><h3>📜 '+SL('Histoire · Le Tournoi du Bey','Story · The Bey\'s Tournament','القصّة · بطولة الباي')+'</h3>';
  CH.forEach((c,i)=>{const on=i<=k;h+='<div class="sfSc'+(on?'':' lock')+(i===k?' cur':'')+'"><b>'+SL('Chapitre ','Chapter ','الفصل ')+(i+1)+' — '+L2(c.t)+'</b>'+(on?'<p>'+L2(c.d)+'</p><i>🎯 '+L2(c.o)+'</i>'+(self.SFMIS?self.SFMIS.html(i):''):'<p>🔒 '+SL('Joue encore '+(c.g-g)+' parties, ou réussis les 3 missions du chapitre précédent.','Play '+(c.g-g)+' more matches, or complete the 3 missions of the previous chapter.')+'</p>')+'</div>'});
  h+='<button type="button" class="cta" id="sfStX">'+SL('Fermer','Close','سكّر')+'</button></div>';m.innerHTML=h;m.querySelector('#sfStX').onclick=()=>m.remove()}
/* carte de chapitre au début de la partie (façon cinématique) */
function chapCard(){const k=chap(),c=CH[k],seen=(stats.chSeen|0)>k;let el=document.getElementById('sfChap');if(!el){el=document.createElement('div');el.id='sfChap';document.body.appendChild(el)}
  el.innerHTML='<small>'+SL('CHAPITRE ','CHAPTER ','الفصل ')+(k+1)+'</small><b>'+L2(c.t).toUpperCase()+'</b>'+(seen?'':'<p>'+L2(c.d)+'</p>')+'<i>🎯 '+L2(c.o)+'</i>'+(self.SFMIS?self.SFMIS.line(k):'');
  el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),seen?3500:8000);
  if(!seen){stats.chSeen=k+1;try{saveStats()}catch(e){}}
  setTimeout(()=>{try{if(game.mode==='play')sysFeed('📻 '+L2(RADIO[(Math.random()*RADIO.length)|0]),4,'info')}catch(e){}},14000)}
try{const _s=startMatch;startMatch=function(){const r=_s.apply(this,arguments);try{setTimeout(chapCard,5200)}catch(e){}return r}}catch(e){}
/* ---------- 3. Style d'image réaliste (par défaut) ---------- */
function look(){document.body.classList.toggle('sfPubg',stats.look!==1)}
/* ---------- lobby : emblème de rang, histoire, style ---------- */
function lobby(){try{const go=document.querySelector('#lobby .go');if(!go)return;let w=document.getElementById('sfRkBox');
  if(!w){w=document.createElement('div');w.id='sfRkBox';w.onclick=()=>{try{openCareer()}catch(e){}};go.insertBefore(w,go.firstChild)}
  const r=rk(stats.rp),k=chap(),html='<span class="em">'+emblem(r,54)+'</span><span class="tx"><b style="color:'+r.col+'">'+r.name+(r.div?' '+r.div:'')+'</b><span class="bar"><i style="width:'+Math.round(r.p*100)+'%;background:'+r.col+'"></i></span><small>'+r.rp+' pts'+(r.next?' · '+SL('prochaine division ','next division ')+r.next:'')+'</small></span>';
  if(w._h!==html){w._h=html;w.innerHTML=html}
  let s=document.getElementById('sfStB');if(!s){s=document.createElement('button');s.type='button';s.id='sfStB';s.onclick=storyOpen;go.appendChild(s)}
  const st='📜 '+SL('Histoire · Chapitre ','Story · Chapter ','القصّة · الفصل ')+(k+1)+' : '+L2(CH[k].t);if(s.textContent!==st)s.textContent=st;
  let b=document.getElementById('sfLookB');if(!b){b=document.createElement('button');b.type='button';b.id='sfLookB';b.onclick=()=>{stats.look=stats.look===1?0:1;saveStats();look();lobby()};go.appendChild(b)}
  const lt='🎨 '+SL('Image : ','Look: ','الصورة: ')+(stats.look===1?SL('vive (couleurs fortes)','vivid','ألوان قويّة'):SL('réaliste (style battle royale)','realistic (battle royale style)','واقعيّة'));if(b.textContent!==lt)b.textContent=lt;look()}catch(e){}}
setInterval(lobby,1000);setTimeout(lobby,300);
/* ---------- 4. Écran de fin ---------- */
try{const _f=finish;finish=function(){const r=_f.apply(this,arguments);try{const win=player&&player.alive;let el=document.getElementById('sfDin');const hero=document.querySelector('#end .endrk');
  if(hero){if(!el){el=document.createElement('div');el.id='sfDin';hero.insertBefore(el,hero.firstChild)}
    el.className=win?'win':'';el.innerHTML=win?SL('MABROUK ! COUSCOUS POUR LE CHAMPION ! 🍲','MABROUK! COUSCOUS FOR THE CHAMPION! 🍲','مبروك! كسكسي للبطل! 🍲'):SL('MA3LICH… LA PROCHAINE SERA LA BONNE','MA3LICH… NEXT ONE IS YOURS','معليش… الجاية متاعك');
    const rr=rk(stats.rp);let e2=document.getElementById('sfDinR');if(!e2){e2=document.createElement('div');e2.id='sfDinR';hero.appendChild(e2)}e2.innerHTML=emblem(rr,40)+'<span>'+rr.name+(rr.div?' '+rr.div:'')+'</span>'}}catch(e){}return r}}catch(e){}
}
