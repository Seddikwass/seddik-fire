/* ===== v3.52 — Moins d'animaux : oiseaux dans le ciel limités à 3 (les autres réglages de faune sont réduits dans leurs modules) ===== */
{
const _u=updBirds;updBirds=function(){const r=_u.apply(this,arguments);try{if(BIRDS.length>3)BIRDS.length=3}catch(e){}return r};
}
