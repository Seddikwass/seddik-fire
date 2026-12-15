/* ===== v3.03 — Image plus claire : voiles allégés, vue un peu plus proche, sol préparé à l'avance ===== */
{
/* 1. vue un peu plus proche pour mieux voir bâtiments, arbres, plages et véhicules (le réglage Caméra reste actif) */
{const _z=baseZoom;baseZoom=function(){return _z.apply(this,arguments)*(MOBF?1.12:1.05)}}
/* 2. les tuiles de détail du sol autour de la vue sont préparées à l'avance : plus de carrés vides en arrivant dans une zone */
let LZ=0;const DUM=document.createElement('canvas');DUM.width=DUM.height=1;const DX=DUM.getContext('2d');
{const _d=drawDetailCached;drawDetailCached=function(x0,y0,x1,y1,z){LZ=z;return _d.apply(this,arguments)};
  setInterval(()=>{try{if(game.mode!=='play'||(typeof P3!=='undefined'&&P3.on)||!LZ||!player||player.inPlane)return;const m=MOBF?220:320,s=ctx;ctx=DX;try{_d(V.x0-m,V.y0-m,V.x1+m,V.y1+m,LZ)}finally{ctx=s}}catch(e){}},90)}
}
