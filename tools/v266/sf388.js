/* ===== v3.88 — Tenues exclusives, boss et véhicules de chaque carte Prestige, armes assorties ===== */
{
const SL=(fr,en,ar)=>LANG==='fr'?fr:LANG==='ar'?(ar||en):en,PR=self.SFPR;
/* ---------- tenues ---------- */
const H=[{id:'corsair',pm:'corsaires',n:['Corsaire de Dragut','Dragut corsair','قرصان درغوث']},{id:'astro',pm:'mars',n:['Astronaute rouge','Red planet astronaut','رائد الكوكب الأحمر']},{id:'punic',pm:'carthage',n:['Guerrier punique','Punic warrior','محارب بونيقي']},{id:'neon',pm:'neotunis',n:['Agent Néon','Neon agent','عميل النيون']},{id:'snow',pm:'neige',n:['Commando des neiges','Snow commando','كومندوس الثلج']}];
if(self.SFCH)for(const h of H)SFCH.list.push(h);
const byMap=k=>H.find(h=>h.pm===k);
/* tenue non possédée (remboursement, autre compte) : retour au Commandant Seddik */
function chk(){const h=H.find(x=>x.id===stats.p3d);if(h&&!PR.own(h.pm)){stats.p3d='seddik';saveStats();try{SFCH.load('seddik')}catch(e){}}}
setTimeout(chk,9000);{const _s=startMatch;startMatch=function(){try{chk()}catch(e){}return _s.apply(this,arguments)}}
/* ---------- boss de chaque carte ---------- */
const BS={corsaires:['DRAGUT LE CORSAIRE','DRAGUT THE CORSAIR','درغوث القرصان'],mars:['COMMANDANT ARÈS','COMMANDER ARES','القائد آريس'],carthage:['HANNIBAL BARCA','HANNIBAL BARCA','حنبعل برقا'],neotunis:['CYBER-BEY','CYBER-BEY','سايبر باي'],neige:['CAPITAINE BLIZZARD','CAPTAIN BLIZZARD','القبطان بليزارد']};
self.SFBN=()=>{const b=MAP&&MAP.prestige&&BS[MAP.id];return b?SL(b[0],b[1],b[2]):''};
self.SFBH=()=>{const h=MAP&&MAP.prestige&&byMap(MAP.id);return h?h.id:''};
{const _g=genWorld;genWorld=function(){const r=_g.apply(this,arguments);try{const h=self.SFBH();if(h)SFSETS.load(h);names()}catch(e){self.__e388=String(e)}return r}}
/* ---------- armes assorties à la tenue ---------- */
const GI={corsair:3,astro:4,punic:5,neon:6,snow:7};self.SFGL=id=>GI[id]||0;
self.SFGP={3:['#4a2a10','#c98a3a','#6e3c14','#ffd98a','#8a5a24','#e0ac3c'],4:['#d8dce0','#ffffff','#e8762a','#ffffff','#b8bec6','#f2f4f6'],5:['#6e1010','#d8a238','#a01c18','#ffe09a','#8a5a24','#c8322a'],6:['#0a1a3a','#18e4ff','#3a1a6a','#ff2bd0','#0a2a4a','#7af0ff'],7:['#9fb2c6','#ffffff','#c4d2e0','#ffffff','#8aa0b8','#eaf2fa']};
/* ---------- véhicules propres à chaque monde ---------- */
const HC=(b,u)=>({b,m:4.4,u}),VS={neige:{moto:{b:'x_snow',m:3.1,u:41,r:[0,-.52,0]}},neotunis:{moto:{b:'x_hbike',m:3.2,u:41,r:[0,-.34,0],hv:1},sedan:HC('x_hcar',30),taxi:HC('x_htaxi',30),police:HC('x_hpol',30)},mars:{moto:{b:'x_mbike',m:3.2,u:41,r:[0,-.34,0],hv:1},tout:HC('x_rover',35)}};
VS.neige.vespa=VS.neige.moto;VS.neotunis.vespa=VS.neotunis.moto;VS.mars.vespa=VS.mars.moto;for(const k of['buggy','sedan','taxi','police'])VS.mars[k]=VS.mars.tout;
self.SFVD=t=>{const s=MAP&&VS[MAP.id];return s&&s[t]&&X.ok?s[t]:null};
const X={ok:false,im:new Image()};X.im.onload=()=>{X.ok=true};let asked=0;
const XM={"x_hcar":[0,0,574,340,287.0,170.0,130],"x_htaxi":[576,0,574,340,287.0,170.0,130],"x_hpol":[1152,0,574,340,287.0,170.0,130],"x_rover":[0,342,431,288,202.0,144.0,130],"x_snow":[433,342,378,143,163.0,71.5,130],"x_hbike":[813,342,419,118,215.0,59.0,130],"x_mbike":[1234,342,419,118,215.0,59.0,130]};
self.SFVX=(k,burnt)=>{const r=XM[k];if(!r||!X.ok)return null;const s=.72,c=document.createElement('canvas');c.width=Math.ceil(r[2]*s);c.height=Math.ceil(r[3]*s);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(X.im,r[0],r[1],r[2],r[3],0,0,c.width,c.height);if(burnt){g.globalCompositeOperation='source-atop';g.globalAlpha=.86;g.fillStyle='#17120e';g.fillRect(0,0,c.width,c.height)}c._o=[r[4]*s,r[5]*s,r[6]*s];return c};
const VN0={},VN={neige:{moto:['Motoneige','Snowmobile','دراجة ثلج']},neotunis:{moto:['Moto volante','Hover bike','دراجة طايرة'],sedan:['Voiture volante','Hover car','كرهبة طايرة'],taxi:['Taxi volant','Hover taxi','تاكسي طاير'],police:['Police volante','Hover police','بوليس طاير']},mars:{moto:['Moto volante','Hover bike','دراجة طايرة'],tout:['Rover martien','Mars rover','مركبة المريخ']}};
VN.neige.vespa=VN.neige.moto;VN.neotunis.vespa=VN.neotunis.moto;VN.mars.vespa=VN.mars.moto;for(const k of['buggy','sedan','taxi','police'])VN.mars[k]=VN.mars.tout;
function names(){for(const k in VEH){if(VN0[k]==null)VN0[k]=VEH[k].n;const q=VN[MAP.id]&&VN[MAP.id][k];VEH[k].n=q?SL(q[0],q[1],q[2]):VN0[k]}if(VS[MAP.id]&&!asked){asked=1;X.im.src='assets/props/veh_x.webp'}}
/* engins volants : coussin de lumière sous la carrosserie */
{const _d=drawVehicle;drawVehicle=function(v){const s=MAP&&MAP.prestige&&self.SFVD(v.type);if(s&&(MAP.id==='neotunis'||s.hv)&&v.drv&&SFSPR){const R=(s.hv?70:100)+Math.sin(TIME*9+v.x)*3;ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(v.x,v.y,6,v.x,v.y,R);g.addColorStop(0,MAP.id==='mars'?'rgba(255,150,60,.5)':'rgba(40,210,255,.5)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(v.x-R,v.y-R,R*2,R*2);ctx.restore()}return _d.apply(this,arguments)}}
}
