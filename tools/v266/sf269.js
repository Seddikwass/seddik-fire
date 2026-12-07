/* ===== v2.69 — Némésis, ralenti du Top 1, titre au-dessus du soldat ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
let NEM=null,SLO=0,NEMXP=0;
function hy(big,small,cls,ms){let el=$('#sfHype');if(!el){el=document.createElement('div');el.id='sfHype';el.setAttribute('aria-live','polite');document.body.appendChild(el)}
  el.className='';void el.offsetWidth;el.innerHTML='<b>'+esc(big)+'</b>'+(small?'<small>'+esc(small)+'</small>':'');el.className='on '+(cls||'');clearTimeout(el._t9);el._t9=setTimeout(()=>{el.className=''},ms||2200)}
/* ---------- début de partie : la Némésis revient ---------- */
{const _sm=startMatch;startMatch=function(){NEM=null;SLO=0;NEMXP=0;document.body.classList.remove('sfCine');_sm.apply(this,arguments);try{
  const n=stats.nem;if(!n||!n.n||MDcur.nostat||MDcur.team)return;
  const bots=ents.filter(e=>e!==player&&e.bot&&e.alive);if(!bots.length)return;
  NEM=bots[Math.floor(Math.random()*bots.length)];NEM.name=n.n;NEM.nem=1;
  setTimeout(()=>{if(game.mode==='play'&&NEM&&NEM.alive)hy('☠ '+n.n,SL('Ta Némésis est sur l’île · '+n.c+'× contre toi','Your Nemesis is on the island · '+n.c+'× against you','عدوّك اللدود في الجزيرة · '+n.c+' مرات ضدك'),'nem',3200)},2600)}catch(e){}}}
/* ---------- éliminations : vengeance et ralenti final ---------- */
{const _k=kill;kill=function(t,src,wn){const was=t&&t.alive;_k(t,src,wn);try{if(!was||game.mode!=='play'||!player)return;
  if(t===NEM&&src===player){NEMXP=300;const nm=NEM.name;NEM=null;stats.nemWon=(stats.nemWon|0)+1;stats.nem=null;saveStats();
    setTimeout(()=>{if(game.mode==='play')hy(SL('Vengeance','Revenge','انتقام'),nm+' · +300 XP','rev',2600)},500);try{buzz(80)}catch(_){}}
  if(src===player&&t!==player&&player.alive&&oneTeam()&&!reduceMotion){SLO=1.5;if(!$('#sfBars')){const b=document.createElement('div');b.id='sfBars';document.body.appendChild(b)}document.body.classList.add('sfCine');setTimeout(()=>document.body.classList.remove('sfCine'),3600)}}catch(e){}}}
{const _u=update;update=function(dt){if(SLO>0){SLO-=dt;return _u(dt*.3)}return _u(dt)}}
/* ---------- dessin : badge Némésis et titre du joueur ---------- */
{const _p=p3Ents;p3Ents=function(){_p.apply(this,arguments);try{if(!player||game.mode!=='play')return;
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.textAlign='center';
  if(NEM&&NEM.alive&&!NEM.veh&&!NEM.inPlane){const d=Math.hypot(NEM.x-player.x,NEM.y-player.y);if(d<620&&los(player.x,player.y,NEM.x,NEM.y)){const q=p3ToS(NEM.x,NEM.y,122*NEM.r/15);
    if(q[0]>-40&&q[0]<VW+40&&q[1]>0&&q[1]<VH){ctx.font='900 11px system-ui,sans-serif';const t='☠ '+SL('NÉMÉSIS','NEMESIS','عدوّ لدود'),tw=ctx.measureText(t).width+14,y=q[1]-(NEM===BOUNTY?50:30);
      ctx.fillStyle='rgba(60,0,0,.85)';rrect(ctx,q[0]-tw/2,y,tw,17,8);ctx.fill();ctx.strokeStyle='#ff3b3b';ctx.lineWidth=1.5;rrect(ctx,q[0]-tw/2,y,tw,17,8);ctx.stroke();ctx.fillStyle='#ffd0d0';ctx.fillText(t,q[0],y+12.5)}}}
  if(matchT>2&&matchT<10&&!player.inPlane&&player.air<=0&&player.alive){const el=$('#sfTitle');const tt=el?el.textContent.replace('▾','').trim():'';if(tt){
    const q=p3ToS(player.x,player.y,122*player.r/15),a=clamp(Math.min(matchT-2,10-matchT),0,1);ctx.globalAlpha=a;ctx.font='800 italic 12px system-ui,sans-serif';
    const tw=ctx.measureText(tt).width+16;ctx.fillStyle='rgba(30,18,4,.78)';rrect(ctx,q[0]-tw/2,q[1]-34,tw,18,9);ctx.fill();ctx.strokeStyle='rgba(255,200,90,.8)';ctx.lineWidth=1;rrect(ctx,q[0]-tw/2,q[1]-34,tw,18,9);ctx.stroke();
    ctx.fillStyle='#ffe7b0';ctx.fillText(tt,q[0],q[1]-21);ctx.globalAlpha=1}}}catch(e){}}}
/* ---------- fin de partie : nouvelle Némésis ou vengeance ---------- */
{const _f=finish;finish=function(){const win=!!(player&&player.alive),ns=!!MDcur.nostat,team=!!MDcur.team,kl=player&&player.killer,xp=NEMXP;
  SLO=0;document.body.classList.remove('sfCine');_f();try{if(ns)return;let h='';
  if(xp){addXp(xp);stats.lastXp=(+stats.lastXp||0)+xp;try{fillEnd(win)}catch(e){}h+='<p class="eb rev">⚔️ '+SL('Vengeance accomplie','Revenge complete','الانتقام تمّ')+' · +'+xp+' XP</p>'}
  if(!win&&!team&&kl&&kl!==player&&kl.bot&&kl.name){const same=stats.nem&&stats.nem.n===kl.name;stats.nem={n:kl.name,c:same?(stats.nem.c|0)+1:1};
    h+='<p class="eb nem">☠ <b>'+esc(kl.name)+'</b> '+SL(same?'reste ta Némésis ('+stats.nem.c+'×) · il sera là la prochaine fois':'devient ta Némésis · il sera là la prochaine fois',same?'is still your Nemesis ('+stats.nem.c+'×) · he’ll be back':'is now your Nemesis · he’ll be back next match',same?'باقي عدوّك اللدود ('+stats.nem.c+') · راجع الطرح الجاي':'ولّى عدوّك اللدود · راجع الطرح الجاي')+'</p>'}
  saveStats();if(!h)return;
  let el=$('#sfEndPlus');if(!el){el=document.createElement('div');el.id='sfEndPlus';const m=$('#endMsg');m.parentNode.insertBefore(el,m.nextSibling)}
  el.insertAdjacentHTML('afterbegin',h)}catch(e){console.error(e)}}}
}
