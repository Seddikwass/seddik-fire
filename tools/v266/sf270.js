/* ===== v2.70 — Carte de résultat à partager, braises du lobby ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
let LAST=null;
const HF=()=>{try{return (getComputedStyle(document.documentElement).getPropertyValue('--f-head')||'').trim()||'system-ui'}catch(e){return 'system-ui'}};
function card(r){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F=HF();
  // fond : nuit chaude et lueur de feu
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a0f08');gr.addColorStop(.55,'#2a1206');gr.addColorStop(1,'#080506');g.fillStyle=gr;g.fillRect(0,0,W,H);
  gr=g.createRadialGradient(W/2,H*.42,40,W/2,H*.42,W*.75);gr.addColorStop(0,r.win?'rgba(255,170,40,.55)':'rgba(255,90,20,.4)');gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.save();g.translate(W/2,H*.42);g.globalAlpha=.08;g.fillStyle='#fff';for(let i=0;i<24;i++){g.rotate(Math.PI/12);g.beginPath();g.moveTo(0,0);g.lineTo(-40,-1100);g.lineTo(40,-1100);g.closePath();g.fill()}g.restore();
  for(let i=0;i<70;i++){const x=Math.random()*W,y=Math.random()*H,s=Math.random()*5+1;g.fillStyle='rgba(255,'+(120+Math.random()*100|0)+',40,'+(Math.random()*.7+.2)+')';g.beginPath();g.arc(x,y,s,0,7);g.fill()}
  g.textAlign='center';
  // logo
  g.font='italic 900 64px '+F;g.fillStyle='#fff';g.shadowColor='rgba(255,110,20,.9)';g.shadowBlur=30;g.fillText('SEDDIK FIRE',W/2,130);g.shadowBlur=0;
  g.font='700 26px system-ui';g.fillStyle='rgba(255,220,180,.7)';g.fillText(SL('BATTLE ROYALE · ÎLE DE SEDDIK','BATTLE ROYALE · SEDDIK ISLAND','باتل رويال · جزيرة صدّيق'),W/2,180);
  // rang
  const big=r.win?'TOP 1':'#'+r.rank;gr=g.createLinearGradient(0,330,0,600);gr.addColorStop(0,'#fff6d8');gr.addColorStop(.45,'#ffc14a');gr.addColorStop(1,'#e2400c');
  g.font='italic 900 '+(r.win?260:300)+'px '+F;g.fillStyle='rgba(60,10,0,.9)';g.fillText(big,W/2+8,578);g.fillStyle=gr;g.fillText(big,W/2,570);
  g.font='800 34px system-ui';g.fillStyle='#ffe2c6';g.fillText(r.win?SL('DERNIER SURVIVANT SUR '+r.np,'LAST ONE STANDING OF '+r.np,'آخر واحد من '+r.np):SL('SUR '+r.np+' SOLDATS','OF '+r.np+' SOLDIERS','من '+r.np+' جندي'),W/2,640);
  // joueur et titre
  g.font='italic 900 72px '+F;g.fillStyle='#fff';g.fillText(r.name,W/2,770);
  if(r.title){g.font='800 34px system-ui';const tw=g.measureText(r.title).width+56;g.fillStyle='rgba(255,170,50,.2)';g.strokeStyle='rgba(255,200,90,.8)';g.lineWidth=3;
    g.beginPath();g.roundRect?g.roundRect(W/2-tw/2,800,tw,58,29):g.rect(W/2-tw/2,800,tw,58);g.fill();g.stroke();g.fillStyle='#ffe7b0';g.fillText(r.title,W/2,841)}
  // statistiques
  const st=[[SL('ÉLIMINATIONS','KILLS','قتلات'),r.k],[SL('DÉGÂTS','DAMAGE','ضرر'),r.dmg],[SL('SURVIE','SURVIVAL','صمود'),r.surv]];
  st.forEach((s,i)=>{const x=110+i*300,y=920;g.fillStyle='rgba(255,255,255,.07)';g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;g.beginPath();g.roundRect?g.roundRect(x,y,260,170,24):g.rect(x,y,260,170);g.fill();g.stroke();
    g.font='800 24px system-ui';g.fillStyle='rgba(255,220,180,.75)';g.fillText(s[0],x+130,y+52);g.font='italic 900 78px '+F;g.fillStyle='#fff';g.fillText(String(s[1]),x+130,y+138)});
  if(r.stars){g.font='90px system-ui';for(let i=0;i<3;i++){g.fillStyle=i<r.stars?'#ffd36b':'rgba(255,255,255,.15)';g.shadowColor='rgba(255,200,60,.8)';g.shadowBlur=i<r.stars?24:0;g.fillText('★',W/2+(i-1)*110,1200)}g.shadowBlur=0}
  else{g.font='italic 700 34px system-ui';g.fillStyle='rgba(255,226,198,.85)';g.fillText(r.win?SL('L’île est à moi.','The island is mine.','الجزيرة متاعي.'):SL('Je reviens pour le Top 1.','Coming back for Top 1.','راجع للتوب 1.'),W/2,1190)}
  g.font='800 30px system-ui';g.fillStyle='#ff9a4a';g.fillText(SL('Défie-moi sur ','Challenge me at ','تحدّاني في ')+'seddik-fire.onrender.com',W/2,1290);
  return c}
async function share(btn){if(!LAST)return;btn.disabled=true;const c=card(LAST);
  const txt=(LAST.win?SL('Top 1 sur Seddik Fire ! ','Top 1 on Seddik Fire! ','توب 1 في صدّيق فاير! '):SL('#'+LAST.rank+' sur Seddik Fire. ','#'+LAST.rank+' on Seddik Fire. ','#'+LAST.rank+' في صدّيق فاير. '))+LAST.k+' '+SL('élim.','kills','قتلات')+' — https://seddik-fire.onrender.com';
  try{const blob=await new Promise(res=>c.toBlob(res,'image/png'));const f=new File([blob],'seddik-fire-resultat.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:txt,title:'Seddik Fire'})}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='seddik-fire-resultat.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);btn.textContent='✓ '+SL('Image enregistrée','Image saved','الصورة تسجّلت')}
  }catch(e){}btn.disabled=false}
const fmt=s=>{s=Math.max(0,s|0);return (s/60|0)+':'+String(s%60).padStart(2,'0')};
{const _f=finish;finish=function(){const win=!!(player&&player.alive),cupI=stats.mode==='cup'?stats.stage|0:-1,before=cupI>=0&&stats.cupStars?stats.cupStars[cupI]|0:0;
  const r={win,rank:win?1:(player&&player.rank|0)||0,k:player?player.kills|0:0,dmg:Math.round(player?player.dmg||0:0),surv:fmt(win?matchT:(player?player.deathT||0:0)),np:ents.length,name:player?player.name:'',
    title:(($('#sfTitle')||{}).textContent||'').replace('▾','').trim()};
  _f();try{if(MDcur.nostat)return;if(win&&cupI>=0){const k=r.k;r.stars=1+(k>=3?1:0)+(k>=6?1:0)}LAST=r;
    let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const m=$('#endMsg');m.parentNode.insertBefore(el,m.nextSibling)}
    el.insertAdjacentHTML('beforeend','<button class="sfShare" type="button">📸 '+SL('Partager mon résultat','Share my result','شارك نتيجتي')+'</button>');
    const b=el.querySelector('.sfShare:last-of-type');b.addEventListener('click',()=>share(b))}catch(e){console.error(e)}}}
/* ---------- braises qui montent au lobby ---------- */
function embers(){const lb=$('#lobby');if(!lb||$('#sfEmb'))return;const d=document.createElement('div');d.id='sfEmb';d.setAttribute('aria-hidden','true');
  let h='';for(let i=0;i<18;i++){const l=Math.random()*100,s=(Math.random()*4+2).toFixed(1),du=(Math.random()*7+6).toFixed(1),de=(-Math.random()*12).toFixed(1),dx=(Math.random()*60-30|0);
    h+='<i style="left:'+l.toFixed(1)+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+du+'s;animation-delay:'+de+'s;--dx:'+dx+'px"></i>'}
  d.innerHTML=h;lb.insertBefore(d,lb.firstChild)}
setTimeout(()=>{try{if(!reduceMotion)embers()}catch(e){}},600);
}
