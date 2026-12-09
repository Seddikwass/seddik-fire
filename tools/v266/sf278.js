/* ===== v2.78 — Ambiance du lobby selon l'événement ===== */
{
const th=()=>{const d=new Date().getDay();return d===0||d===6?'we':d===1||d===4?'sable':d===2||d===5?'chasse':'veteran'};
function amb(){const t=th();for(const c of [...document.body.classList])if(c.indexOf('sfTh-')===0)document.body.classList.remove(c);document.body.classList.add('sfTh-'+t)}
amb();setInterval(()=>{try{amb()}catch(e){}},60000);
}
