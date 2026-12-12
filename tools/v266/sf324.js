/* ===== v3.24 — Empreintes profondes dans le sable mouillé : elles se remplissent d'eau et la vague suivante les efface ===== */
{
const WP=[];let seen=null;
function grab(){if(!self.SFSHORE||!STEPS.length)return;const last=STEPS[STEPS.length-1];if(last===seen)return;
  for(let i=STEPS.length-1;i>=0;i--){const f=STEPS[i];if(f===seen)break;if(f._wc)continue;f._wc=1;const p=SFSHORE.near(f.x,f.y,70);if(!p||!p.sand)continue;
    const dd=(p.x-f.x)*p.nx+(p.y-f.y)*p.ny;if(dd<-4||dd>46)continue;if(isWater(f.x,f.y))continue;
    WP.push({x:f.x,y:f.y,a:f.a,t:TIME,p,dd,e:0});STEPS.splice(i,1);if(WP.length>90)WP.shift()}
  seen=STEPS[STEPS.length-1]||null}
function prints(){if(LOWD||(game.mode!=='play'&&game.mode!=='paused'))return;try{grab()}catch(e){}if(!WP.length)return;const dt=clamp(TIME-(prints.lt||TIME),0,.1);prints.lt=TIME;const night=stats.tod==='night';
  ctx.save();for(let i=WP.length-1;i>=0;i--){const f=WP[i],age=TIME-f.t;
    const cov=SFSHORE.reach(f.p)>f.dd+2;if(cov)f.e+=dt*(SFSHORE.rise(f.p)?1.1:.5);
    if(f.e>=1||age>40){WP.splice(i,1);continue}if(!vis(f.x,f.y,12))continue;
    const k=(1-f.e)*Math.min(1,(40-age)/6),wet=Math.min(1,age/5);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.a);const sq=1-f.e*.5;ctx.scale(1,sq);
    ctx.globalAlpha=k*.38;ctx.fillStyle='#e7d6b4';ctx.beginPath();ctx.ellipse(.4,.5,5.6,3,0,0,TAU);ctx.fill();
    ctx.globalAlpha=k*.62;ctx.fillStyle=night?'#1d1a18':'#3a2a17';ctx.beginPath();ctx.ellipse(0,0,4.9,2.4,0,0,TAU);ctx.fill();
    ctx.globalAlpha=k*.5;ctx.fillStyle='#24190e';ctx.beginPath();ctx.ellipse(2.6,0,1.6,1.9,0,0,TAU);ctx.ellipse(-3,0,1.2,1.5,0,0,TAU);ctx.fill();
    ctx.globalAlpha=k*.55*wet;ctx.fillStyle=night?'rgba(110,140,170,1)':'rgba(175,215,228,1)';ctx.beginPath();ctx.ellipse(-.3,.2,3.3*wet,1.4*wet,0,0,TAU);ctx.fill();
    if(!night&&wet>.3){ctx.globalAlpha=k*.6*wet;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.ellipse(-1.2,-.5,1.1,.35,0,0,TAU);ctx.fill()}
    ctx.restore()}ctx.restore()}
{const _d=drawScorches;drawScorches=function(){try{prints()}catch(e){}return _d.apply(this,arguments)}}
}
