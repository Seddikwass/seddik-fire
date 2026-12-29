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
/* Saison 2 */
vz(0,{id:'goulette',acc:{'#0d5fc9':'#1f86bd','#fbfaf5':'#f8e8c8','#fdfdfa':'#f6e2bb','#fbfbf8':'#f3dcae'},th:{c:'#f8e8c8',e:'#1f86bd',sh:'#1f86bd'},name:'La Goulette',sky:['#1c6fd0','#7cc3f2','#e6f3fa'],sun:'#fff0d0',si:5,dir:[.7,.8,.3],hemi:['#cbe4ff','#e2c896',1.1],fog:'#d8e9f5',hill:.5,sea:1,pic:'a',rot:.42,lum:1.14,ei:.72});
vz(2,{id:'carthage',acc:{'#0f6a58':'#2673b8','#e9d3aa':'#f3e7cf'},th:{m:'plaster',c:'#f6ecd8',e:'#2673b8',sh:'#2673b8'},name:'Carthage',night:0,sky:['#3f86d6','#a8d2ee','#fdf0d4'],sun:'#ffe0ae',si:5,dir:[-.7,.7,.35],hemi:['#dcebfb','#d2b07a',1.2],fog:'#eee6d4',hill:.55,sea:1,pic:'a',rot:.55,tint:'#fff6e6',lum:1.14,ei:.75});
vz(0,{id:'hammamet',acc:{'#0d5fc9':'#0f9aa6','#2d6aa8':'#0f9aa6'},th:{e:'#0f9aa6',sh:'#0f9aa6'},name:'Hammamet',sky:['#0f86cf','#62cdea','#e4f7f4'],sun:'#fff2cc',si:5.1,dir:[.75,.85,.3],hemi:['#c8f0ff','#ead6ac',1.15],fog:'#d6f0f2',hill:.2,sea:1,pic:'a',rot:.86,lum:1.16,ei:.74});
vz(4,{id:'nabeul',acc:{'#1c8a62':'#d8701c','#ecd3a6':'#fbf1dc','#efd2a2':'#fbeed2'},th:{c:'#fbf1dc',e:'#d8701c',sh:'#1c8a62'},name:'Nabeul',sky:['#3d8fd2','#b2d9e6','#fff0c4'],sun:'#ffe2a0',si:5,dir:[-.8,.6,.3],hemi:['#e2f0f5','#cfa860',1.25],fog:'#f2ead0',hill:.3,pic:'a',rot:.33,tint:'#fff7e2',lum:1.14,ei:.76});
vz(2,{id:'sousse',acc:{'#0f6a58':'#0d5fc9','#e9d3aa':'#f6ead2'},th:{m:'plaster',c:'#f7ecd6',e:'#0d5fc9',sh:'#0d5fc9'},name:'Sousse',night:0,sky:['#3a4f9c','#f08a5c','#ffd48a'],sun:'#ffb064',si:4.9,dir:[-.85,.42,.3],hemi:['#ffd0b4','#b07a4a',1.15],fog:'#fac694',hill:.1,sea:1,pic:'d',rot:.45,tint:'#ffcba0',lum:1.14,ei:.78});
vz(0,{id:'monastir',acc:{'#0d5fc9':'#1c8a62','#2d6aa8':'#1c8a62'},th:{e:'#1c8a62',sh:'#1c8a62'},name:'Monastir',sky:['#1a72d8','#74bdf0','#dcecf8'],sun:'#fff4d8',si:5.2,dir:[.5,.95,.35],hemi:['#c4e0ff','#e6cf9e',1.1],fog:'#d4e6f4',hill:.08,sea:1,pic:'a',rot:.02,lum:1.15,ei:.72});
vz(1,{id:'sfax',acc:{'#2d6aa8':'#8a5a2c','#f3e6cb':'#f1dcb4'},th:{c:'#f1dcb4',e:'#8a5a2c',sh:'#8a5a2c'},name:'Sfax',sky:['#6f9cc8','#d6d8cc','#ffeccc'],sun:'#ffe4b4',si:4.7,dir:[.8,.6,.3],hemi:['#e4ebf2','#d4b48a',1.25],fog:'#f0e6d2',hill:.06,sea:1,pic:'a',rot:.24,tint:'#fff3e0',lum:1.16,ei:.8});
vz(0,{id:'bizerte',acc:{'#0d5fc9':'#1b4f9c','#fbfaf5':'#e9eef2'},th:{c:'#eef2f4',e:'#1b4f9c',sh:'#1b4f9c'},name:'Bizerte',night:1,sky:['#081240','#23428f','#5f79c0'],sun:'#c2d2ff',si:4.3,dir:[.45,.9,.4],hemi:['#7f95dc','#6a7ca8',1.35],fog:'#25346e',hill:.4,sea:1});
vz(2,{id:'kef',acc:{'#0f6a58':'#8a3a22','#e9d3aa':'#d8c4a0'},th:{e:'#8a3a22',sh:'#8a3a22'},name:'Le Kef',night:0,wet:1,sky:['#4f6076','#8898aa','#c2ccd6'],sun:'#d2deee',si:2.7,dir:[-.45,.9,.3],hemi:['#b6c4d4','#6a665c',1.65],fog:'#aebbc8',hill:.95,pic:'b',rot:.7,tint:'#b4c2d4',lum:.98,ei:1.2});
vz(4,{id:'djerba',acc:{'#1c8a62':'#1d8fc0','#ecd3a6':'#fffaf0','#efd2a2':'#fffaf0','#f0dcb4':'#fffdf6'},th:{c:'#fffaf0',e:'#1d8fc0',sh:'#1d8fc0'},name:'Djerba',sky:['#5f7ed0','#ffb3a4','#ffe6bc'],sun:'#ffcf98',si:4.8,dir:[.85,.45,.3],hemi:['#ffe0e0','#d8b07a',1.2],fog:'#ffdcc0',hill:.03,sea:1,pic:'a',rot:.86,tint:'#ffe6d8',lum:1.14,ei:.8});
for(const z of Z)if(!z.night&&!z.wet)z.dir=[z.dir[0]*1.35,z.dir[1]*.8,z.dir[2]*.4];/* soleil de côté : reliefs et ombres longues */
const geoOf=z=>Z[z].geo??z,zoneAt=()=>G.zi;
