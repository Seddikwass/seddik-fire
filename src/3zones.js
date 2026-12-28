const Z=[
{id:'sidi',pic:'a',rot:.12,lum:1.12,ei:.7,name:'Sidi Bou Saïd',sky:['#1763c9','#6fb9f2','#d8eefb'],sun:'#ffe9c4',si:5,dir:[.6,.8,.35],hemi:['#bcdcff','#e8d2ae',1.05],fog:'#cfe6f7',hill:.55,sea:1,
 tr:{g:'pave',gc:'#c9c2b4',lc:'#ddd6c8',sw:'pave',sc:'#efe8da'}},
{id:'tunis',pic:'a',rot:.3,tint:'#f2f5ff',lum:1.2,ei:.75,name:'Avenue Bourguiba',sky:['#2f74bf','#9cc6e6','#ffe3b0'],sun:'#ffd9a0',si:4.6,dir:[-.75,.62,.3],hemi:['#d5e6f7','#d8c2a0',1.25],fog:'#f3dfbf',hill:.25,
 tr:{g:'asphalt',gc:'#8f9297',lc:'#a9abae',sw:'pave',sc:'#ddd2c2'}},
{id:'medina',name:'Médina de Tunis',night:1,sky:['#0b1645','#2a3f8c','#7a67ac'],sun:'#b4c6ff',si:3.8,dir:[.4,.9,.45],hemi:['#6f7fc4','#c98048',1.15],fog:'#2c2c5e',hill:.1,
 tr:{g:'stone',gc:'#a08e78',lc:'#bba88e',sw:'stone',sc:'#c4ad8c',kerb:'#d9c39c'}},
{id:'jem',pic:'b',rot:.62,tint:'#ffd9c4',lum:1.05,ei:.75,name:'El Jem',sky:['#5a78c4','#f3a9a0','#ffe0b0'],sun:'#ffc48a',si:4.6,dir:[.8,.5,.3],hemi:['#f0d8e6','#d9a468',1.2],fog:'#ffd9b0',hill:.12,
 tr:{g:'sand',gc:'#dcbf98',lc:'#c9a981',sleep:'#7d6854',sw:'stone',sc:'#e3bd88',kerb:'#efcf9c'}},
{id:'gabes',pic:'a',rot:.98,lum:1.15,ei:.75,name:'Oasis de Gabès',sky:['#0e79c9','#66c9ea','#e2f7ee'],sun:'#fff0c8',si:5,dir:[-.5,.95,.4],hemi:['#cdf1ff','#c9c087',1.3],fog:'#dfeeea',hill:.05,sea:1,
 tr:{g:'sand',gc:'#e6d0a8',lc:'#d2b98f',sleep:'#84705a',sw:'sand',sc:'#e9ca94',kerb:'#d9b47c'}},
{id:'tozeur',pic:'d',rot:.6,tint:'#ffb98a',lum:1.15,ei:.8,name:'Tozeur',sky:['#3c3f94','#f0764a','#ffcf6e'],sun:'#ff9d55',si:5,dir:[-.85,.42,.25],hemi:['#ffc7a8','#b9703c',1.15],fog:'#ffbd7c',hill:.3,dune:1,
 tr:{g:'sand',gc:'#e6b583',lc:'#d3a06c',sleep:'#75593f',sw:'sand',sc:'#eeb066',kerb:'#d6924e'}},
];
function minaret(b,x,z){b.box('stone','#e6cc98',4.4,17,4.4,x,0,z).box('stone','#f3dfb4',4.8,.4,4.8,x,17,z).box('stone','#e6cc98',2.2,3.6,2.2,x,17.4,z).cyl('paint','#1d7a55',.1,1.7,2,x,21,z,4,{ry:PI/4}).sph('chrome','#e8b840',.22,x,23.2,z);for(let t=0;t<3;t++)for(const q of[-1,1])b.box('glow','#ffb54a',.05,1.5,.6,x+2.23,8+t*3,z+q*.9,{i:1.6});for(let k=0;k<5;k++)b.box('zel','#fff',.06,1.2,.8,x+2.23,15.4,z-1.8+k*.9)}
/* Mêmes villes, autre heure et autre météo */
const vz=(g,o)=>Z.push({...Z[g],...o,geo:g});
vz(0,{id:'marsa',name:'La Marsa',sky:['#38508f','#ef9a6a','#ffd9a0'],sun:'#ffad66',si:4.6,dir:[-.8,.36,.3],hemi:['#ffd2b0','#a8785a',1.1],fog:'#f6c79c',pic:'d',rot:.6,tint:'#ffd2ae',lum:1.12,ei:.75});
vz(1,{id:'pluie',name:'Tunis sous la pluie',sg:'Tunis',sky:['#566578','#8d9cad','#c6d0d9'],sun:'#c9d6e6',si:2.3,dir:[-.4,.9,.3],hemi:['#aebccb','#5a5f66',1.6],fog:'#b4c0cb',hill:.1,pic:'b',rot:.3,tint:'#aebccd',lum:.92,ei:1.15,wet:1});
vz(2,{id:'kairouan',name:'Kairouan',night:0,sky:['#5b8fd0','#f3cfa0','#fff0d2'],sun:'#ffd49a',si:5,dir:[.75,.55,.35],hemi:['#dbe8f7','#c9a070',1.2],fog:'#f2dfc2',hill:.12,pic:'a',rot:.18,tint:'#fff0dd',lum:1.1,ei:.75});
vz(5,{id:'douz',name:'Douz',night:1,sky:['#050a22','#15224f','#3d3a6e'],sun:'#b9c9ff',si:4.2,dir:[.4,.85,.4],hemi:['#6f7fc4','#8a6a4a',1.2],fog:'#262b52',dune:1,hill:.2});
for(const z of Z)if(!z.night&&!z.wet)z.dir=[z.dir[0]*1.35,z.dir[1]*.8,z.dir[2]*.4];/* soleil de côté : reliefs et ombres longues */
const geoOf=z=>Z[z].geo??z,zoneAt=()=>G.zi;
