/* ===== v3.34 (+3.43 galerie) — Personnages Mixamo comme joueur : 10 personnages rendus depuis leurs fichiers FBX, au choix de chaque joueur ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const CHARS=[{id:'seddik',n:['Commandant Seddik','Commander Seddik','القائد الصدّيق']},{id:'ch35',n:['Opérateur SWAT','SWAT operator','عنصر SWAT']},{id:'swat',n:['Agente SWAT','SWAT agent','عونة SWAT']},{id:'heraklios',n:['Héraklios','Heraklios','هيراكليوس']},
  {id:'erika',n:["Erika l'Archère",'Erika the Archer','إيريكا الرامية']},{id:'survivor',n:['Le Survivant','The Survivor','الناجي']},{id:'ch24',n:["Ninja de l'ombre",'Shadow ninja','نينجا الظل']},
  {id:'ch32',n:['Le Prisonnier','The Prisoner','السجين']},{id:'ch42',n:['Karim','Karim','كريم']},{id:'ch22',n:['Yasmine','Yasmine','ياسمين']},{id:'ch26',n:['Salma','Salma','سلمى']}];
const CH={id:'',meta:null,imgs:[],img:null,ok:false,list:CHARS,cache:{}};self.SFCH=CH;CH.load=id=>load(id);
const nm=c=>SL(c.n[0],c.n[1],c.n[2]);
/* nouveau héros (3.85) : proposé une fois à tout le monde, reste modifiable au lobby */
if(!stats.hero85){stats.hero85=1;stats.p3d='seddik';try{saveStats()}catch(e){}}
const cur=()=>{if(stats.p3d===undefined)stats.p3d=stats.ch35===0?'':'ch35';return stats.p3d};
function load(id){if(!id){CH.ok=false;CH.id='';return}if(CH.id===id&&(CH.ok||CH.loading))return;CH.id=id;CH.ok=false;const c=CH.cache[id];if(c&&c.ok){Object.assign(CH,{meta:c.meta,imgs:c.imgs,img:c.imgs[0],ok:true});return}
  CH.ok=true;CH.loading=0;if(self.SFSETS)self.SFSETS.load(id)}
load(cur());
const on=()=>CH.ok&&cur()!=='';
{const _m=sfMxDraw;sfMxDraw=function(c,e){if(1)return _m.apply(this,arguments);
  const sm=MX.meta,si=MX.imgs,s1=MX.img,sk=e.sk;MX.meta=CH.meta;MX.imgs=CH.imgs;MX.img=CH.img;
  if(sk){const k=Object.assign({},sk);k.top=null;k.base=null;e.sk=k}
  try{return _m.apply(this,arguments)}finally{MX.meta=sm;MX.imgs=si;MX.img=s1;e.sk=sk}}}
/* ---------- carte au lobby + galerie de choix ---------- */
function card(){try{const go=document.querySelector('#lobby .go');if(!go)return;let el=document.getElementById('sfCh35');if(!el){el=document.createElement('button');el.type='button';el.id='sfCh35';el.onclick=pick;const ref=document.getElementById('sfMus')||document.getElementById('sfFlame');go.insertBefore(el,ref?ref.nextSibling:go.firstChild)}
  const id=cur(),c=CHARS.find(x=>x.id===id);el.className=c?'on':'';el.innerHTML=(c?'<img src="assets/mixamo/'+c.id+'_por3.webp" alt="">':'<em>👤</em>')+'<span><b>'+(c?esc(nm(c)):SL('Personnage classique','Classic character','الشخصية الكلاسيكية'))+'</b><small>'+SL('Personnage 3D · touche pour choisir','3D character · tap to choose','شخصية ثلاثية الأبعاد · اضغط للاختيار')+'</small></span><i>›</i>'}catch(e){}}
function pick(){let d=document.getElementById('sfPick');if(d)d.remove();d=document.createElement('div');d.id='sfPick';const id=cur();
  d.innerHTML='<div class="box"><button class="x" aria-label="close">✕</button><h3>'+SL('Choisis ton personnage','Choose your character','اختار شخصيتك')+'</h3><p>'+SL('Rendus en 3D · 32 animations chacun','Rendered in 3D · 32 animations each','مرسومين ثلاثي الأبعاد · 32 حركة لكل واحد')+'</p><div class="g">'+
    CHARS.map(c=>'<button data-id="'+c.id+'" class="'+(c.id===id?'sel':'')+(c.pm&&!(self.SFPR&&SFPR.own&&SFPR.own(c.pm))?' lk':'')+'"><img loading="lazy" src="assets/mixamo/'+c.id+'_por3.webp" alt=""><b>'+esc(nm(c))+'</b></button>').join('')+
    '<button data-id="" class="none'+(id===''?' sel':'')+'"><em>👤</em><b>'+SL('Classique','Classic','كلاسيكي')+'</b></button></div></div>';
  d.onclick=e=>{const b=e.target.closest('button[data-id]');if(b){const q=CHARS.find(x=>x.id===b.dataset.id);if(q&&q.pm&&!(self.SFPR&&SFPR.own&&SFPR.own(q.pm))){d.remove();if(self.SFPR)SFPR.openShop(q.pm);return}stats.p3d=b.dataset.id;stats.ch35=b.dataset.id?1:0;saveStats();load(stats.p3d);card();d.remove();return}if(e.target===d||e.target.classList.contains('x'))d.remove()};document.body.appendChild(d)}
setInterval(()=>{if(game.mode==='lobby')card()},1000);
}
