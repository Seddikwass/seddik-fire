/* ===== v3.49 — Monde plus grand : caméra rapprochée (+30 % depuis v3.51), bâtiments plus hauts avec façades plus visibles, arbres plus hauts ===== */
{
const ZB=1.3,HB=1.3;
{const _z=baseZoom;baseZoom=function(){const r=_z.apply(this,arguments);return (game.mode==='play'||game.mode==='paused')&&!(player&&player.inPlane)?r*ZB:r}}
{const _d=drawScorches;drawScorches=function(){try{if(PK){PK*=HB;PTY*=HB}}catch(e){}return _d.apply(this,arguments)}}
}
