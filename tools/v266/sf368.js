/* ===== v3.68 — Façades usées et vivantes : traînées de pluie sous les fenêtres, salissures au pied des murs, crépi abîmé, graffitis tunisiens sur certains murs ===== */
{
const hh=(a,b)=>{let h=(a*73856093)^(b*19349663);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
const TAGS=['TOUNES','7OUMA','YALLA','SEDDIK','TN 216','تونس','حومة','ULTRAS','CLUB 1919','EST','CA','JOUD'];
const TCOL=['#e63946','#2a9d8f','#f4a261','#ffd23f','#3a86ff','#ff006e','#ffffff','#8338ec'];
const WEAR=/^(res|tower|shop|market|house|med|farm|port)/;
try{const _w=drawWalls;drawWalls=function(b,sc,ty){const r=_w.apply(this,arguments);try{if(LOWD||!Q.hi||!WEAR.test(b.st||'')||b._co)return r;
  const h=b.fh||FH,B=[[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h]],R=B.map(p=>[cam.x+(p[0]-cam.x)*sc,cam.y+(p[1]-cam.y)*sc+ty]);
  for(let i=0;i<4;i++){const j=(i+1)%4,n=WN[i],mx=(R[i][0]+R[j][0]-B[i][0]-B[j][0])/2,my=(R[i][1]+R[j][1]-B[i][1]-B[j][1])/2;if(mx*n[0]+my*n[1]>-.5)continue;const wh=Math.hypot(mx,my);if(wh<6)continue;
    const L=b.w*(i%2?0:1)+b.h*(i%2?1:0);
    const P=(t,v)=>[B[i][0]+(B[j][0]-B[i][0])*t+((R[i][0]-B[i][0])*(1-t)+(R[j][0]-B[j][0])*t)*v,B[i][1]+(B[j][1]-B[i][1])*t+((R[i][1]-B[i][1])*(1-t)+(R[j][1]-B[j][1])*t)*v];
    const poly=(t0,t1,v0,v1)=>{const a=P(t0,v0),b2=P(t1,v0),c2=P(t1,v1),d=P(t0,v1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b2[0],b2[1]);ctx.lineTo(c2[0],c2[1]);ctx.lineTo(d[0],d[1]);ctx.closePath()};
    ctx.save();
    /* salissure au pied du mur */
    {const a=P(.5,0),c=P(.5,.16),g=ctx.createLinearGradient(a[0],a[1],c[0],c[1]);g.addColorStop(0,'rgba(60,45,30,.38)');g.addColorStop(1,'rgba(60,45,30,0)');ctx.fillStyle=g;poly(0,1,0,.16);ctx.fill()}
    /* trace sombre sous l'acrotère */
    {const a=P(.5,1),c=P(.5,.9),g=ctx.createLinearGradient(a[0],a[1],c[0],c[1]);g.addColorStop(0,'rgba(40,35,30,.3)');g.addColorStop(1,'rgba(40,35,30,0)');ctx.fillStyle=g;poly(0,1,.9,1);ctx.fill()}
    /* traînées de pluie sous les fenêtres */
    const fl=Math.max(1,Math.round(h/21)),step=b.st==='tower'?26:46,nw=Math.floor(L/step);
    for(let f=0;f<fl;f++){const v0=(f+.36)/fl;for(let k=0;k<nw;k++){const t=(k+.5)/nw,q=hh((b.x|0)+k*7+i,(b.y|0)+f*13);if(q<.45)continue;const dw=(4+q*3)/L,len=(.12+q*.22)/fl;
      const a=P(t,v0),c=P(t,Math.max(0,v0-len)),g=ctx.createLinearGradient(a[0],a[1],c[0],c[1]);g.addColorStop(0,'rgba(45,40,35,.45)');g.addColorStop(1,'rgba(45,40,35,0)');ctx.fillStyle=g;poly(t-dw,t+dw,Math.max(0,v0-len),v0);ctx.fill()}}
    /* crépi abîmé */
    for(let k=0;k<3;k++){const q=hh((b.x|0)+i*31+k,(b.y|0)+k*17);if(q>.55)continue;const t=.1+hh(k,(b.x|0)+i)*.8,v=.12+hh((b.y|0)+i,k)*.6,dw=(6+q*14)/L,dv=.05+q*.1;ctx.fillStyle=q<.25?'rgba(255,255,255,.14)':'rgba(70,55,40,.16)';poly(t-dw,t+dw,v,v+dv);ctx.fill()}
    /* graffiti */
    const gq=hh((b.x|0)+i*101,(b.y|0)+i*57);if(gq<.35&&L>60&&/^(res|shop|market|house|port)/.test(b.st)){const word=TAGS[Math.floor(hh(b.x|0,i)*TAGS.length)],col=TCOL[Math.floor(hh(i,b.y|0)*TCOL.length)],t0=.12+hh(i+5,b.x|0)*.4,t1=Math.min(.95,t0+Math.min(.6,90/L));
      const o=P(t0,.06),ex=P(t1,.06),ey=P(t0,.06+Math.min(.34,.9/fl));const ax=ex[0]-o[0],ay=ex[1]-o[1],bx=ey[0]-o[0],by=ey[1]-o[1];
      ctx.save();ctx.transform(ax,ay,bx,by,o[0],o[1]);ctx.scale(1,-1);ctx.translate(0,-1);if(-(ax*by-bx*ay)<0){ctx.translate(1,0);ctx.scale(-1,1)}ctx.font='900 .8px "Saira Stencil One",Impact,sans-serif';ctx.textBaseline='middle';
      const tw=ctx.measureText(word).width||1;ctx.scale(Math.min(1/tw,1.6),1);ctx.lineWidth=.12;ctx.strokeStyle='rgba(15,15,20,.75)';ctx.strokeText(word,.04,.5);ctx.fillStyle=col;ctx.globalAlpha=.85;ctx.fillText(word,.04,.5);ctx.restore()}
    ctx.restore()}}catch(x){}return r}}catch(e){}
}
