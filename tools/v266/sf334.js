/* ===== v3.34 (+3.43 galerie) — Personnages Mixamo comme joueur : 10 personnages rendus depuis leurs fichiers FBX, au choix de chaque joueur ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const CHARS=[{id:'ch35',n:['Opérateur SWAT','SWAT operator','عنصر SWAT']},{id:'swat',n:['Agente SWAT','SWAT agent','عونة SWAT']},{id:'heraklios',n:['Héraklios','Heraklios','هيراكليوس']},
  {id:'erika',n:["Erika l'Archère",'Erika the Archer','إيريكا الرامية']},{id:'survivor',n:['Le Survivant','The Survivor','الناجي']},{id:'ch24',n:["Ninja de l'ombre",'Shadow ninja','نينجا الظل']},
  {id:'ch32',n:['Le Prisonnier','The Prisoner','السجين']},{id:'ch42',n:['Karim','Karim','كريم']},{id:'ch22',n:['Yasmine','Yasmine','ياسمين']},{id:'ch26',n:['Salma','Salma','سلمى']}];
const CH={id:'',meta:null,imgs:[],img:null,ok:false,list:CHARS,cache:{}};self.SFCH=CH;
const nm=c=>SL(c.n[0],c.n[1],c.n[2]);
const cur=()=>{if(stats.p3d===undefined)stats.p3d=stats.ch35===0?'':'ch35';return stats.p3d};
function load(id){if(!id){CH.ok=false;CH.id='';return}if(CH.id===id&&(CH.ok||CH.loading))return;CH.id=id;CH.ok=false;const c=CH.cache[id];if(c&&c.ok){Object.assign(CH,{meta:c.meta,imgs:c.imgs,img:c.imgs[0],ok:true});return}
  CH.loading=1;const st={meta:null,imgs:[],n:0,ok:false};CH.cache[id]=st;const done=()=>{if(st.meta&&st.n===5){st.ok=true;if(CH.id===id){Object.assign(CH,{meta:st.meta,imgs:st.imgs,img:st.imgs[0],ok:true});CH.loading=0}}};
  fetch('assets/mixamo/'+id+'_meta.json').then(r=>r.json()).then(m=>{st.meta=m;done()}).catch(()=>{console.warn('meta introuvable',id);CH.loading=0});
  for(let k=0;k<5;k++){const im=new Image();im.onload=()=>{st.imgs[k]=im;st.n++;done()};im.onerror=()=>{console.warn('planche introuvable',id,k+1);CH.loading=0};im.src='assets/mixamo/'+id+'_'+(k+1)+'.webp'}}
load(cur());
const on=()=>CH.ok&&cur()!=='';
{const _m=sfMxDraw;sfMxDraw=function(c,e){if(!(e===player&&on()&&typeof mxOn==='function'&&mxOn()))return _m.apply(this,arguments);
  const sm=MX.meta,si=MX.imgs,s1=MX.img,sk=e.sk;MX.meta=CH.meta;MX.imgs=CH.imgs;MX.img=CH.img;
  if(sk){const k=Object.assign({},sk);k.top=null;k.base=null;e.sk=k}
  try{return _m.apply(this,arguments)}finally{MX.meta=sm;MX.imgs=si;MX.img=s1;e.sk=sk}}}
/* ---------- carte au lobby + galerie de choix ---------- */
function card(){try{const go=document.querySelector('#lobby .go');if(!go)return;let el=document.getElementById('sfCh35');if(!el){el=document.createElement('button');el.type='button';el.id='sfCh35';el.onclick=pick;const ref=document.getElementById('sfMus')||document.getElementById('sfFlame');go.insertBefore(el,ref?ref.nextSibling:go.firstChild)}
  const id=cur(),c=CHARS.find(x=>x.id===id);el.className=c?'on':'';el.innerHTML=(c?'<img src="assets/mixamo/'+c.id+'_portrait.webp" alt="">':'<em>👤</em>')+'<span><b>'+(c?esc(nm(c)):SL('Personnage classique','Classic character','الشخصية الكلاسيكية'))+'</b><small>'+SL('Personnage 3D · touche pour choisir','3D character · tap to choose','شخصية ثلاثية الأبعاد · اضغط للاختيار')+'</small></span><i>›</i>'}catch(e){}}
function pick(){let d=document.getElementById('sfPick');if(d)d.remove();d=document.createElement('div');d.id='sfPick';const id=cur();
  d.innerHTML='<div class="box"><button class="x" aria-label="close">✕</button><h3>'+SL('Choisis ton personnage','Choose your character','اختار شخصيتك')+'</h3><p>'+SL('Rendus en 3D depuis les fichiers Mixamo · 31 animations chacun','Rendered in 3D from the Mixamo files · 31 animations each','مرسومين ثلاثي الأبعاد من ملفات Mixamo · 31 حركة لكل واحد')+'</p><div class="g">'+
    CHARS.map(c=>'<button data-id="'+c.id+'" class="'+(c.id===id?'sel':'')+'"><img loading="lazy" src="assets/mixamo/'+c.id+'_portrait.webp" alt=""><b>'+esc(nm(c))+'</b></button>').join('')+
    '<button data-id="" class="none'+(id===''?' sel':'')+'"><em>👤</em><b>'+SL('Classique','Classic','كلاسيكي')+'</b></button></div></div>';
  d.onclick=e=>{const b=e.target.closest('button[data-id]');if(b){stats.p3d=b.dataset.id;stats.ch35=b.dataset.id?1:0;saveStats();load(stats.p3d);card();d.remove();return}if(e.target===d||e.target.classList.contains('x'))d.remove()};document.body.appendChild(d)}
setInterval(()=>{if(game.mode==='lobby')card()},1000);
}
