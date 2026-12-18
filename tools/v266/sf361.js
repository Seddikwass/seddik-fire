/* ===== v3.61 — Chiffres de dégâts façon Free Fire (gros, animés, jaunes pour la tête) + lumière qui tourne au coucher du soleil pendant la partie ===== */
{
const DN=[];let HS={t:-9,x:0,y:0};
try{if(!stats.v361){stats.v361=1;stats.noNums=false;saveStats()}}catch(e){}
try{const _a=addFloat;addFloat=function(x,y,t,c){try{if(/T[êe]te|Head|راس/i.test(String(t)))HS={t:TIME,x,y}}catch(e){}return _a.apply(this,arguments)}}catch(e){}
try{const _g=damage;damage=function(t,amt,src,wn){const h0=t&&t.alive?t.hp:0;const r=_g.apply(this,arguments);try{if(src===player&&t&&t!==player&&!stats.noNums&&amt>0&&h0>0){const v=Math.round(Math.max(amt,h0-(t.hp||0)));if(v>0){if(DN.length>40)DN.shift();DN.push({wx:t.x+rand(-10,10),wy:t.y-30,v,b:TIME,dx:rand(-18,18),hs:TIME-HS.t<.15?1:0})}}}catch(e){}return r}}catch(e){}
function nums(){if(!DN.length)return;const T=ctx.getTransform();ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.textAlign='center';ctx.textBaseline='middle';
  for(let i=DN.length-1;i>=0;i--){const d=DN[i],a=TIME-d.b;if(a>.95){DN.splice(i,1);continue}const P=T.transformPoint(new DOMPoint(d.wx,d.wy)),s=[P.x/DPR,P.y/DPR];
    const pop=a<.12?1.7-a/.12*.7:1,rise=a*46,al=a>.6?1-(a-.6)/.35:1,big=d.v>=50,sz=(d.hs?27:big?24:20)*pop,x=s[0]+d.dx*a,y=s[1]-rise;
    ctx.globalAlpha=Math.max(0,al);ctx.font='900 '+sz.toFixed(1)+'px "Saira Stencil One",Impact,sans-serif';
    ctx.lineWidth=4.5;ctx.lineJoin='round';ctx.strokeStyle=d.hs?'#7a2a00':'rgba(10,10,14,.9)';ctx.strokeText(d.v,x,y);
    const g=ctx.createLinearGradient(0,y-sz*.5,0,y+sz*.5);if(d.hs){g.addColorStop(0,'#fff6a8');g.addColorStop(1,'#ffb000')}else if(big){g.addColorStop(0,'#ffe2c4');g.addColorStop(1,'#ff7a2c')}else{g.addColorStop(0,'#ffffff');g.addColorStop(1,'#d8dde6')}
    ctx.fillStyle=g;ctx.fillText(d.v,x,y);
    if(d.hs&&a<.5){ctx.font='900 '+(11*pop).toFixed(1)+'px system-ui,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#5a1e00';const t='💀';ctx.fillText(t,x+sz*.9,y-sz*.35)}}
  ctx.restore()}
/* coucher de soleil progressif : la lumière se réchauffe au fil de la partie (cartes de jour) */
function sunset(){if(stats.tod!=='day'||game.mode!=='play'&&game.mode!=='paused')return;const k=Math.max(0,Math.min(1,(SUNK||0)));if(k<.05)return;
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='soft-light';const g=ctx.createLinearGradient(0,0,VW*.4,VH);
  g.addColorStop(0,'rgba(255,170,80,'+(.4*k).toFixed(3)+')');g.addColorStop(.6,'rgba(255,120,70,'+(.22*k).toFixed(3)+')');g.addColorStop(1,'rgba(70,60,140,'+(.35*k).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
  ctx.globalCompositeOperation='multiply';const v=ctx.createRadialGradient(VW*.5,VH*.5,Math.min(VW,VH)*.35,VW*.5,VH*.5,Math.max(VW,VH)*.75);v.addColorStop(0,'rgba(255,255,255,1)');v.addColorStop(1,'rgba('+Math.round(255-60*k)+','+Math.round(255-90*k)+','+Math.round(255-60*k)+',1)');ctx.fillStyle=v;ctx.fillRect(0,0,VW,VH);
  ctx.restore()}
{const _s=drawSFAtmosphere;drawSFAtmosphere=function(){const r=_s.apply(this,arguments);try{sunset()}catch(e){}return r}}
{const _b=drawBirds;drawBirds=function(){const r=_b.apply(this,arguments);try{nums()}catch(e){}return r}}
try{const _m=startMatch;startMatch=function(){DN.length=0;return _m.apply(this,arguments)}}catch(e){}
}
