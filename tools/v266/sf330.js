/* ===== v3.30 — Véhicules abîmés qui fument et brûlent, feux stop et marche arrière + moment de tension (3 derniers survivants) ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en;
/* ---------- 1. VÉHICULES ---------- */
function vfx(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;const night=stats.tod==='night',dusk=(SUNK||0)>.45;
  for(const v of vehs){if(v.alive===false||!vis(v.x,v.y,160))continue;const D=VEH[v.type];if(!D)continue;const hp=v.hp/D.hp,ca=Math.cos(v.a),sa=Math.sin(v.a),L=v.L||D.L,W=v.W||D.W,moto=v.type==='moto';
    /* feux stop / marche arrière */
    const sp=v.sp||0,acc=sp-(v._psp==null?sp:v._psp);v._psp=sp;v._br=Math.max((v._br||0)-LDT*2,(v.drv&&Math.abs(sp)>8&&(acc*Math.sign(sp)<-1.2))?1:0);const rev=v.drv&&sp<-6;
    if(v.drv||v._br>0){const k=Math.max(v._br,v.drv?.25:0),rx=v.x-ca*L*.5*(VDS||1),ry=v.y-sa*L*.5*(VDS||1);ctx.save();ctx.globalCompositeOperation='lighter';
      for(const s of moto?[0]:[-1,1]){const x=rx-sa*s*W*.36*(VDS||1),y=ry+ca*s*W*.36*(VDS||1);const r=(night||dusk?16:9)*(.5+k*.7);const g=ctx.createRadialGradient(x,y,0,x,y,r);const c=rev?'235,240,255':'255,40,30';g.addColorStop(0,'rgba('+c+','+(.55*k+(night?.25:0))+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
        ctx.fillStyle='rgba('+c+','+(.6+.4*k)+')';ctx.beginPath();ctx.arc(x,y,1.8,0,TAU);ctx.fill()}ctx.restore()}
    /* fumée et flammes du moteur */
    if(hp<.45){const ex=v.x+ca*L*.32*(VDS||1),ey=v.y+sa*L*.32*(VDS||1),bad=hp<.2,N=bad?9:6;
      for(let i=0;i<N;i++){const u=((TIME*(bad?.55:.4))+i/N+(v.x%1))%1,z=u*(bad?110:80),sc=1+PK*z,dx=u*u*50+Math.sin(u*5+i)*6,dy=u*u*20,x=cam.x+(ex+dx-cam.x)*sc,y=cam.y+(ey+dy-cam.y)*sc+PTY*z,r=(4+u*(bad?26:18)),a=(u<.15?u/.15:1)*(1-u)*(bad?.72:.45);
        const c=bad?'28,26,24':'150,148,142';const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+c+','+a.toFixed(3)+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
      if(bad){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const f=.6+.4*Math.sin(TIME*17+i*2.1),x=ex+Math.sin(TIME*9+i)*4,y=ey+Math.cos(TIME*7+i*1.7)*3,r=(6+i*2)*f;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,230,140,.85)');g.addColorStop(.45,'rgba(255,120,30,.55)');g.addColorStop(1,'rgba(200,40,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
        if(night||dusk){const g=ctx.createRadialGradient(ex,ey,0,ex,ey,90);g.addColorStop(0,'rgba(255,140,50,.22)');g.addColorStop(1,'rgba(255,140,50,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(ex,ey,90,0,TAU);ctx.fill()}ctx.restore();
        if(Math.random()<LDT*6)puff(ex,ey,1,'rgba(255,190,90,.9)',60,.5,1.6,-50)}}}}
/* ---------- 2. TENSION : 3 DERNIERS ---------- */
const TN={on:0,said:0,wind:null,g:null,lv:0};
function windOn(on){try{if(!AC||!stats.sound)return;if(on&&!TN.wind){const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2}
      const s=AC.createBufferSource();s.buffer=b;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=420;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(AU.master);s.start();TN.wind=s;TN.g=g}
    if(TN.g){const t=AC.currentTime;TN.g.gain.cancelScheduledValues(t);TN.g.gain.setTargetAtTime(on?.16:0,t,on?1.2:.4)}
    if(AU.mus){const t=AC.currentTime;if(on){TN.mv=TN.mv==null?AU.mus.gain.value:TN.mv;AU.mus.gain.setTargetAtTime(TN.mv*.15,t,.8)}else if(TN.mv!=null){AU.mus.gain.setTargetAtTime(TN.mv,t,.6);TN.mv=null}}}catch(e){}}
function tun(lv){let el=document.getElementById('sfTun');if(!el){el=document.createElement('div');el.id='sfTun';document.body.appendChild(el)}el.style.setProperty('--k',lv.toFixed(3));el.className=lv>0.01?'on':''}
function tick(){const play=game.mode==='play'&&player&&player.alive&&!player.inPlane;let left=0,near=1e9;if(play)for(const e of ents)if(e.alive&&e!==player&&(!player.team||e.team!==player.team)){left++;near=Math.min(near,Math.hypot(e.x-player.x,e.y-player.y))}
  const on=play&&left>0&&left<=2&&!reduceMotion;if(on!==!!TN.on){TN.on=on;windOn(on);if(on&&!TN.said){TN.said=1;sysFeed('🤫 '+SL('Silence… Plus que '+(left+1)+' soldats en vie. Écoute le vent, guette chaque pas.','Silence… Only '+(left+1)+' soldiers left. Listen to the wind, watch every step.','سكوت… بقاو '+(left+1)+' جنود برك. اسمع الريح وراقب كل خطوة.'),5,'alert')}}
  const target=on?(.45+.55*clamp(1-(near-150)/650,0,1)):0;TN.lv+=(target-TN.lv)*.15;tun(TN.lv);if(game.mode!=='play'){TN.said=0}}
setInterval(()=>{try{tick()}catch(e){}},100);
{const _b=drawBirds;drawBirds=function(){try{vfx()}catch(e){}return _b.apply(this,arguments)}}
{const _s=startMatch;startMatch=function(){TN.said=0;return _s.apply(this,arguments)}}
}
