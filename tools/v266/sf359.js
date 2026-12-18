/* ===== v3.59 — Tenues de saison sur le personnage : bandana rouge de corsaire, turban doré de garde du Bey (débloqués par le rang) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
const OUT=[{id:0,t:-1,n:['aucune','none']},{id:1,t:1,n:['bandana de corsaire','corsair bandana']},{id:2,t:5,n:['turban du Bey','Bey turban']}];
const HO=[3,9];const L2=a=>LANG==='fr'?a[0]:a[1];
const ok=o=>o.t<0||(self.SFS1&&self.SFS1.has(o.t));
function cur(){const o=OUT[stats.outfit|0]||OUT[0];return ok(o)?o.id:0}
function band(c){const w=Math.sin(TIME*9)*1.2;c.fillStyle='#c8102e';c.beginPath();c.arc(-.6,0,4.9,0,TAU);c.fill();
  c.fillStyle='rgba(255,255,255,.9)';for(const[x,y]of[[1.6,-2],[-1.8,1.9],[-2.4,-1.6],[1.2,2.3],[3.2,.2]]){c.beginPath();c.arc(x,y,.55,0,TAU);c.fill()}
  c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(.6,-1.4,2.2,0,TAU);c.fill();
  c.fillStyle='#a00c24';c.beginPath();c.arc(-5.2,0,1.5,0,TAU);c.fill();
  c.strokeStyle='#c8102e';c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.moveTo(-5.6,-.6);c.quadraticCurveTo(-8.5,-2+w,-11,-2.6+w*1.4);c.moveTo(-5.6,.6);c.quadraticCurveTo(-8.6,2.4-w,-10.4,3.4-w*1.2);c.stroke()}
function turb(c){const g=c.createRadialGradient(-1,-1.6,.5,0,0,6.2);g.addColorStop(0,'#fff6d6');g.addColorStop(.55,'#e9c25a');g.addColorStop(1,'#a3791f');c.fillStyle=g;c.beginPath();c.arc(-.4,0,6,0,TAU);c.fill();
  c.strokeStyle='rgba(120,85,20,.75)';c.lineWidth=.8;for(let i=0;i<4;i++){c.beginPath();c.arc(-.4,0,1.6+i*1.2,-.6+i*.3,2.4+i*.3);c.stroke()}
  c.fillStyle='#e70013';c.beginPath();c.arc(3.6,0,1.5,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(3.2,-.5,.5,0,TAU);c.fill();
  c.strokeStyle='#fff';c.lineWidth=1.1;c.beginPath();c.moveTo(3.6,-1.5);c.lineTo(5.6,-3.4);c.stroke()}
try{const _m=sfMxDraw;sfMxDraw=function(c,e){const r=_m.apply(this,arguments);try{if(r&&e===player&&!e._swim){const k=cur();if(k){c.save();c.scale(SV,SV);const pk=MX&&MX.meta&&MX.meta.anims[e._mxA];if(e._mxA&&/death|dying/.test(e._mxA)){c.restore();return r}const H=self.__HO||HO;c.translate(H[0],0);c.rotate(-(e.angle||0));c.translate(0,-H[1]);c.rotate(e.angle||0);if(k===1)band(c);else turb(c);c.restore()}}}catch(x){}return r}}catch(e){}
/* bouton dans le lobby */
function lobby(){try{const go=document.querySelector('#lobby .go');if(!go)return;let b=document.getElementById('sfOutB');
  if(!b){b=document.createElement('button');b.type='button';b.id='sfOutB';b.onclick=()=>{let i=cur();for(let k=1;k<=OUT.length;k++){const o=OUT[(i+k)%OUT.length];if(ok(o)){stats.outfit=o.id;break}}try{saveStats()}catch(e){}lobby()};const s=document.getElementById('sfSeB');s?go.insertBefore(b,s.nextSibling):go.appendChild(b)}
  const n=OUT.filter(ok).length-1,o=OUT[cur()],tx='🎽 '+SL('Tenue : ','Outfit: ','اللبسة: ')+L2(o.n)+(n?'':' · '+SL('débloque-les avec ton rang','unlock with rank'));if(b.textContent!==tx)b.textContent=tx;b.disabled=!n}catch(e){}}
setInterval(lobby,1000);setTimeout(lobby,500);
}
