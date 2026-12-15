/* ===== v3.37 — Ombres portées des soldats et des véhicules qui s'allongent avec le soleil (jambes qui bougent dans l'ombre, parachutes, hélices) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
let tip=0;
const hidden=e=>{if(e===player)return false;const b=bldAt(e.x,e.y);if(b&&!(b.al!=null&&b.al<.5))return true;if(e.bushed)return true;for(const t of trees){const r=(t.r||20)*.9;if(Math.abs(t.x-e.x)<r&&Math.abs(t.y-e.y)<r&&(t.x-e.x)**2+(t.y-e.y)**2<r*r)return true}return false};
function sun(){const s=SUNK||0,ang=.78-.28*s;return{s,dx:Math.cos(ang),dy:Math.sin(ang),k:.35+1.5*s,al:.14+.16*s,ang}}
function man(x,y,S,ph,mv,crouch,sc){/* ombre d'un soldat debout : jambes, buste, tête */const L=86*S.k*(crouch?.55:1)*sc,ca=S.dx,sa=S.dy,nx=-sa,ny=ca;
  const sw=mv?Math.sin(ph)*7*sc:0,leg=L*.48;
  ctx.lineCap='round';ctx.lineWidth=5.5*sc;ctx.beginPath();for(const k of[-1,1]){const ox=nx*k*3*sc,oy=ny*k*3*sc,f=k*sw;ctx.moveTo(x+ox,y+oy);ctx.lineTo(x+ca*leg+nx*(k*3.5*sc+f*.4)+ca*f*.5,y+sa*leg+ny*(k*3.5*sc+f*.4)+sa*f*.5)}ctx.stroke();
  const bx=x+ca*leg,by=y+sa*leg;ctx.beginPath();ctx.ellipse(bx+ca*L*.17,by+sa*L*.17,L*.2,8.5*sc,S.ang,0,TAU);ctx.fill();
  ctx.lineWidth=3.6*sc;ctx.beginPath();ctx.moveTo(bx+ca*L*.08+nx*8*sc,by+sa*L*.08+ny*8*sc);ctx.lineTo(bx+ca*L*.3+nx*(9-sw*.3)*sc,by+sa*L*.3+ny*(9-sw*.3)*sc);ctx.moveTo(bx+ca*L*.08-nx*8*sc,by+sa*L*.08-ny*8*sc);ctx.lineTo(bx+ca*L*.3-nx*(9+sw*.3)*sc,by+sa*L*.3-ny*(9+sw*.3)*sc);ctx.stroke();
  ctx.beginPath();ctx.ellipse(bx+ca*L*.45,by+sa*L*.45,6*sc,5.2*sc,S.ang,0,TAU);ctx.fill()}
function shadows(){if(LOWD||stats.tod==='night'||document.body.classList.contains('sfRain')||(game.mode!=='play'&&game.mode!=='paused'))return;const S=sun();
  ctx.save();ctx.fillStyle=ctx.strokeStyle='rgba(18,20,34,'+S.al.toFixed(3)+')';
  for(const e of ents){if(!e.alive||e.inPlane||e.veh)continue;if(!vis(e.x+S.dx*60,e.y+S.dy*60,120))continue;if(hidden(e))continue;if(isWater(e.x,e.y))continue;
    if(e.air>0){/* parachute : ombre qui grossit en approchant du sol */const h=Math.min(1,e.air/8),ox=S.dx*220*h*S.k,oy=S.dy*220*h*S.k;ctx.globalAlpha=1-h*.6;ctx.beginPath();ctx.ellipse(e.x+ox,e.y+oy,26-h*8,20-h*6,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(e.x+ox*.7,e.y+oy*.7,6,5,0,0,TAU);ctx.fill();ctx.globalAlpha=1;continue}
    man(e.x,e.y,S,e.walkPh||0,(e._ws||0)>.3,!!(e.using||e.bushed),1)}
  for(const v of vehs){if(v.alive===false||!vis(v.x+S.dx*40,v.y+S.dy*40,140))continue;const D=VEH[v.type];if(!D)continue;const L=(v.L||D.L)*(VDS||1),W=(v.W||D.W)*(VDS||1),hgt=v.type==='moto'?40:v.type==='pick'||v.type==='tout'?52:46,o=hgt*S.k*.55;
    ctx.save();ctx.translate(v.x+S.dx*o,v.y+S.dy*o);ctx.rotate(v.a);ctx.beginPath();if(rrect)rrect(ctx,-L/2,-W/2,L,W,6);else ctx.rect(-L/2,-W/2,L,W);ctx.fill();ctx.restore();
    ctx.save();ctx.translate(v.x+S.dx*o*.5,v.y+S.dy*o*.5);ctx.rotate(v.a);ctx.globalAlpha=.6;ctx.beginPath();ctx.rect(-L/2,-W/2,L,W);ctx.fill();ctx.restore()}
  ctx.restore();
  if(!tip&&S.s>.55&&player&&player.alive&&game.mode==='play'){tip=1;sysFeed('🌇 '+SL('Le soleil baisse : les ombres s\'allongent… elles peuvent trahir un ennemi derrière un mur','The sun is setting: shadows grow… they can give away an enemy behind a wall','الشمس تطيح: الظلال تطوال… تنجم تفضح عدو ورا حيط'),4.5,'tip')}}
{const _d=drawScorches;drawScorches=function(){const r=_d.apply(this,arguments);try{shadows()}catch(e){}return r}}
{const _s=startMatch;startMatch=function(){tip=0;return _s.apply(this,arguments)}}
}
