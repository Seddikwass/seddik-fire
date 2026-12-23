/* ===== v3.81 — Sol en haute définition : sable ridé, herbe brin par brin, terre caillouteuse, asphalte granuleux et dalles, avec relief éclairé par le soleil ===== */
{
const IM=new Image(),TX=[];let ok=false;IM.onload=()=>{for(let k=0;k<5;k++){const c=document.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(IM,k*512,0,512,512,0,0,512,512);TX.push(c)}ok=true;try{DC.m.clear()}catch(e){}};IM.src='assets/props/sol4.webp';
const RM=20,N=64,mk=(w,rf)=>{const c=document.createElement('canvas');c.width=c.height=w;return[c,c.getContext('2d',rf?{willReadFrequently:true}:undefined)]};
let S0=null,M=null,O=null,L=null,PT=new Map();
/* classe chaque zone d'après la couleur du sol : herbe, asphalte, dalles, sable ou terre */
function masks(X,Y,S){const k=ground.width/WS,P=S/N,E=2,W=N+2*E;if(!S0){S0=mk(W,true);M=[0,1,2,3,4].map(()=>mk(W,true))}const g=S0[1];g.fillStyle='#0e5f86';g.fillRect(0,0,W,W);g.imageSmoothingEnabled=true;g.drawImage(ground,(X-E*P)*k,(Y-E*P)*k,W*P*k,W*P*k,0,0,W,W);const d=g.getImageData(0,0,W,W).data,im=M.map(m=>m[1].createImageData(W,W)),th=mapTheme(),city=MAP.gen==='city'||MAP.st==='ville',de=th==='desert',use=[0,0,0,0,0];
  for(let j=0;j<W;j++)for(let i=0;i<W;i++){const q=(j*W+i)*4,x=X+(i-E+.5)*P,y=Y+(j-E+.5)*P,r=d[q],G=d[q+1],b=d[q+2],mx=Math.max(r,G,b),mn=Math.min(r,G,b),sat=mx?(mx-mn)/mx:0;let w=[0,0,0,0,0];
    if(x<RM||y<RM||x>WS-RM||y>WS-RM)continue;if(isWater(x,y)||isWater(x+P*3,y)||isWater(x-P*3,y)||isWater(x,y+P*3)||isWater(x,y-P*3))continue;
    if(MAP.snow||MAP.bare){w[0]=mx>196?.85:.5}else if(city&&sat<.22){if(mx<135)w[3]=1;else w[4]=1}else{const gr=clamp((G-r)/22+.55,0,1);w[1]=gr;const sd=sandy(x,y)||de?1:clamp((mx-178)/40,0,1);w[0]=(1-gr)*sd;w[2]=(1-gr)*(1-sd)}
    for(let t=0;t<5;t++)if(w[t]>.03){im[t].data[q+3]=255*w[t];use[t]=1}}
  for(let t=0;t<5;t++)if(use[t])M[t][1].putImageData(im[t],0,0);return{use,E,W,P}}
const AL=[.66,.74,.54,.56,.5];
function paint(X,Y,S,sc){if(!ok||stats.noT3||!ground||!ground.width)return;const px=Math.ceil(S*sc),m=masks(X,Y,S);if(!m.use.some(Boolean))return;if(!O||O[0].width!==px){O=mk(px);L=mk(px)}const k=ground.width/WS,g=O[1],l=L[1];
  g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,px,px);g.imageSmoothingQuality='high';g.drawImage(ground,X*k,Y*k,S*k,S*k,0,0,px,px);
  const big=px*m.W/N,off=-px*m.E/N,mask=(q,c)=>{q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.drawImage(c,off,off,big,big)};
  for(let t=0;t<5;t++){if(!m.use[t])continue;l.globalCompositeOperation='source-over';l.globalAlpha=1;l.clearRect(0,0,px,px);l.save();l.scale(sc/2,sc/2);l.translate(-((X*2)%512),-((Y*2)%512));l.fillStyle=l.createPattern(TX[t],'repeat');l.fillRect(0,0,S*2+512,S*2+512);l.restore();l.globalCompositeOperation='destination-in';mask(l,M[t][0]);
    g.globalCompositeOperation='overlay';g.globalAlpha=AL[t];g.drawImage(L[0],0,0);if(t===1||t===2){g.globalCompositeOperation='soft-light';g.globalAlpha=.4;g.drawImage(L[0],0,0)}}
  /* couleurs naturelles : on retire l'excès de saturation ajouté par le relief */
  g.globalCompositeOperation='saturation';g.globalAlpha=m.use[1]&&!m.use[0]?.16:.3;g.fillStyle='#808080';g.fillRect(0,0,px,px);g.globalAlpha=1;
  /* fondu vers l'eau et le hors-carte */
  l.globalCompositeOperation='source-over';l.globalAlpha=1;l.clearRect(0,0,px,px);for(let t=0;t<5;t++)if(m.use[t])mask(l,M[t][0]);g.globalCompositeOperation='destination-in';g.globalAlpha=1;g.drawImage(L[0],0,0);g.globalCompositeOperation='source-over';
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(O[0],X,Y,S,S);ctx.restore()}
const _m=mapTint;mapTint=function(X,Y,S){if(S===512&&!LOWD){try{const t=ctx.getTransform();paint(X,Y,S,t.a)}catch(e){self.__sol=String(e.stack)}}return _m.apply(this,arguments)};
}
