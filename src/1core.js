import * as THREE from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {Pass,FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const $=i=>document.getElementById(i), PI=Math.PI, V3=THREE.Vector3;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;

/* ---------- Courbure du monde (tous les matériaux) ---------- */
const bend={value:new THREE.Vector2(0,-.0009)};
const SUNU={sMap:{value:null},sPar:{value:new THREE.Vector4(0,0,20,0)},sOf:{value:new THREE.Vector3(0,1e6,-1e6)},sSz:{value:new THREE.Vector2(1024,4096)}},uAmb={value:Array.from({length:6},()=>new THREE.Vector3(.5,.5,.5))},UB=s=>{s.uniforms.uBend=bend;s.uniforms.uAmb=uAmb;Object.assign(s.uniforms,SUNU)};
{const C=THREE.ShaderChunk, pv=C.project_vertex, end='gl_Position = projectionMatrix * mvPosition;';
 for(const k of ['depth','distanceRGBA'])THREE.ShaderLib[k].vertexShader=THREE.ShaderLib[k].vertexShader.replace('#include <project_vertex>',pv);
 const b='mvPosition.xy += uBend * mvPosition.z * mvPosition.z;\n';
 C.project_vertex=pv.replace(end,b+end).replace('mvPosition = modelViewMatrix * mvPosition;','vSW=(modelMatrix*mvPosition).xyz;\nmvPosition = modelViewMatrix * mvPosition;');
 C.clipping_planes_pars_vertex='uniform vec2 uBend;varying vec3 vSW;\n'+C.clipping_planes_pars_vertex;
 /* Ombres du soleil sur toute la ville : la rue se répète tous les 108 m, une seule carte suffit jusqu'à l'horizon */
 C.lights_pars_begin=`varying vec3 vSW;uniform sampler2D sMap;uniform vec4 sPar;uniform vec3 sOf;uniform vec2 sSz;
 float sH(vec2 t){vec2 c=texture2D(sMap,t).rg;return (c.r*255.+c.g)*(24./256.)-1.;}
 float sShade(){if(sPar.w<=0.)return 1.;float A=vSW.z-sOf.x;if(A>sOf.y||A<sOf.z)return 1.;vec2 t=vec2((vSW.x-vSW.y*sPar.x)/(2.*sPar.z)+.5,(A-vSW.y*sPar.y)/108.);if(t.x<.002||t.x>.998)return 1.;
  float y=vSW.y+.16;
#ifdef MATTE
 if(vSW.z<-46.)return 1.-step(y,sH(t))*sPar.w;
#endif
 vec2 q=t*sSz-.5,f=fract(q);q=(floor(q)+.5)/sSz;vec2 e=1./sSz;
  float s=mix(mix(step(y,sH(q)),step(y,sH(q+vec2(e.x,0.))),f.x),mix(step(y,sH(q+vec2(0.,e.y))),step(y,sH(q+e)),f.x),f.y);return 1.-s*sPar.w;}
`+C.lights_pars_begin;
 C.lights_fragment_begin=C.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight );directLight.color*=sShade();');
 /* MATTE : pierre, tissu, feuillage… même lumière, trois fois moins de calcul (téléphone) */
 const L='lights_physical_pars_fragment',E='envmap_physical_pars_fragment',rp=(k,a,b)=>{if(!C[k].includes(a))console.error('chunk',k);C[k]=C[k].replace(a,b)};
 rp(L,'reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );','#ifndef MATTE\nreflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n#else\n{vec3 hv=normalize(directLight.direction+geometryViewDir);float nh=saturate(dot(geometryNormal,hv));nh*=nh;nh*=nh;reflectedLight.directSpecular+=irradiance*nh*nh*.012;}\n#endif');
 rp(L,'vec3 singleScattering = vec3( 0.0 );','#ifdef MATTE\nreflectedLight.indirectDiffuse+=material.diffuseColor*irradiance*(RECIPROCAL_PI*.97);reflectedLight.indirectSpecular+=irradiance*(RECIPROCAL_PI*.03);\n#else\nvec3 singleScattering = vec3( 0.0 );');
 rp(L,'reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;','	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n#endif');
 rp(E,'#ifdef USE_ENVMAP','#ifdef USE_ENVMAP\nuniform vec3 uAmb[6];');
 rp(E,'vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );','#ifdef MATTE\nvec3 n2=worldNormal*worldNormal;return PI*envMapIntensity*(n2.x*(worldNormal.x>0.?uAmb[0]:uAmb[1])+n2.y*(worldNormal.y>0.?uAmb[2]:uAmb[3])+n2.z*(worldNormal.z>0.?uAmb[4]:uAmb[5]));\n#endif\nvec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );');
 rp(E,'vec3 reflectVec = reflect( - viewDir, normal );','#ifdef MATTE\nreturn vec3(0.);\n#endif\nvec3 reflectVec = reflect( - viewDir, normal );');
 rp('roughnessmap_fragment','#ifdef USE_ROUGHNESSMAP','#if defined(USE_ROUGHNESSMAP)&&!defined(MATTE)');
 /* au loin, ni relief ni ombre portée : l'œil ne les voit pas */
 rp('normal_fragment_begin','mat3 tbn = getTangentFrame( - vViewPosition, normal,','#ifdef MATTE\nmat3 tbn=mat3(1.);if(vViewPosition.z<38.)tbn=getTangentFrame(-vViewPosition,normal,\n#else\nmat3 tbn = getTangentFrame( - vViewPosition, normal,\n#endif\n');
 rp('normal_fragment_maps','mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );','mapN.xy *= normalScale;\n#ifdef MATTE\nif(vViewPosition.z<38.)normal=normalize(mix(normal,normalize(tbn*mapN),smoothstep(38.,22.,vViewPosition.z)));\n#else\nnormal = normalize( tbn * mapN );\n#endif');
 C.lights_fragment_begin=C.lights_fragment_begin.replace('( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap','( directLight.visible && receiveShadow && vViewPosition.z<27. ) ? getShadow( directionalShadowMap');
 THREE.Material.prototype.onBeforeCompile=function(s){UB(s)};}
/* Liste des matières qui passent en mode mat quand la qualité n'est pas « Élevée » */
const QM={m:0,L:new Set},matte=(m,o)=>{if((o.roughness??1)>=.5&&!(o.metalness>.3)&&!o.metalnessMap){QM.L.add(m);if(QM.m)m.defines={...m.defines,MATTE:''}}return m};

/* ---------- Textures dessinées ---------- */
function cv(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c}
function tx(c,srgb=true,rep=true){const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}
const gray=v=>`rgb(${v|0},${v|0},${v|0})`;
function speck(g,w,h,n,a,dark=0){for(let i=0;i<n;i++){const v=Math.random()<.5+dark?0:255;g.fillStyle=`rgba(${v},${v},${v},${Math.random()*a})`;const s=1+Math.random()*3;g.fillRect(Math.random()*w,Math.random()*h,s,s)}}
function blot(g,w,h,n,a){for(let i=0;i<n;i++){const x=rnd(w),y=rnd(h),r=rnd(w*.05,w*.22),v=Math.random()<.6?0:255;for(const ox of[-w,0,w])for(const oy of[-h,0,h]){if(x+ox+r<0||x+ox-r>w||y+oy+r<0||y+oy-r>h)continue;const q=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,r);q.addColorStop(0,`rgba(${v},${v},${v},${a})`);q.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=q;g.fillRect(x+ox-r,y+oy-r,2*r,2*r)}}}
const TX={
 zel:cv(512,512,(g,w,h)=>{const s=128;for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.save();g.translate(i*s+64,j*s+64);g.fillStyle='#f6f3e6';g.fillRect(-64,-64,128,128);g.fillStyle='#1257a8';for(let k=0;k<8;k++){g.rotate(PI/4);g.beginPath();g.moveTo(0,-14);g.lineTo(13,-40);g.lineTo(0,-60);g.lineTo(-13,-40);g.fill()}g.fillStyle='#f0a81c';g.beginPath();g.arc(0,0,15,0,7);g.fill();g.fillStyle='#1c8a62';for(const a of[-1,1])for(const b of[-1,1]){g.beginPath();g.arc(a*64,b*64,20,0,7);g.fill()}g.strokeStyle='#b9b39c';g.lineWidth=2;g.strokeRect(-63,-63,126,126);g.restore()}}),
 foutas:cv(512,256,(g,w,h)=>{const P=[['#e3172d','#fff'],['#0b5cc4','#fff'],['#ffb51a','#d2232a'],['#12866b','#f8ecd0']];P.forEach(([a,b],i)=>{const x=i*128;g.fillStyle=a;g.fillRect(x,0,128,256);g.fillStyle=b;for(const y of[18,30,42,60,190,208,226])g.fillRect(x,y,128,y==60||y==190?10:5);for(let k=0;k<4;k++){g.save();g.translate(x+16+k*32,126);g.rotate(PI/4);g.fillRect(-12,-12,24,24);g.fillStyle=a;g.fillRect(-6,-6,12,12);g.fillStyle=b;g.restore()}g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+125,0,3,256);for(let k=0;k<32;k++){g.fillStyle=k%2?b:a;g.fillRect(x+k*4,246,4,10)}})})
};
/* ---------- Fichiers : photos, humains, animations ---------- */
const AS='assets/',AU=n=>AS+n+(window.AH?.[n]?'?'+AH[n]:''),mob=matchMedia('(pointer:coarse)').matches,TL_=new THREE.TextureLoader();
/* Images compressées ASTC : la carte graphique les lit telles quelles, 8 à 9 fois moins de mémoire et aucun décodage */
let ASTC=0;const T_={},ANI=n=>mob?(/^(pave|stone|asphalt|ballast)_c/.test(n)?8:/_c\./.test(n)?4:2):16,AF={5:THREE.RGBA_ASTC_5x5_Format,6:THREE.RGBA_ASTC_6x6_Format,8:THREE.RGBA_ASTC_8x8_Format};
async function astc(n){const[b,w,h,l]=window.AC[n],r=await fetch(AU(n+'.astc'));if(!r.ok)throw Error(r.status);const d=new Uint8Array(await r.arrayBuffer()),M=[];let o=0;for(let i=0;i<l;i++){const W=Math.max(1,w>>i),H=Math.max(1,h>>i),z=Math.ceil(W/b)*Math.ceil(H/b)*16;M.push({data:d.subarray(o,o+z),width:W,height:H});o+=z}const t=new THREE.CompressedTexture(M,w,h,AF[b]);t.magFilter=THREE.LinearFilter;t.minFilter=l>1?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;return t}
/* Sans ASTC, les images secondaires sont réduites de moitié sur téléphone */
const HALF=/^(pane|bete|vehe|camel|faris|salah|zohra)[_.].*jpg$|^(?!seddik|asphalt|plaster).*_[nr]\.jpg$/;
const half=(n,t)=>{const i=t.image;if(mob&&HALF.test(n)&&i.width>512)t.image=cv(i.width>>1,i.height>>1,g=>{g.imageSmoothingQuality='high';g.drawImage(i,0,0,i.width>>1,i.height>>1)});return t};
const img=(n,srgb,rep=1)=>T_[n]||(T_[n]=(async()=>{let t=null;if(ASTC&&window.AC?.[n])try{t=await astc(n)}catch(e){console.warn('astc',n)}if(!t)t=await new Promise(r=>TL_.load(AU(n),r,undefined,()=>r(null)));if(!t){console.warn('texture',n);delete T_[n];return null}if(!t.isCompressedTexture)half(n,t);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANI(n);t.needsUpdate=true;return t})());
const js=n=>fetch(AU(n+'.json')).then(r=>{if(!r.ok)throw Error(n+' '+r.status);return r.json()});
const un64=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
const SM=(o)=>matte(new THREE.MeshStandardMaterial({vertexColors:true,...o}),o);
// repère tangent calculé dans le shader : u et v par mètre, V vers la caméra
const TBN=`vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);vec2 dx=dFdx(vMapUv),dy=dFdy(vMapUv);vec3 Ng=normalize(cross(dpx,dpy));vec3 r1=cross(dpy,Ng),r2=cross(Ng,dpx);float dt=dot(dpx,r1);vec3 Tg=(r1*dx.x+r2*dy.x)/dt,Bg=(r1*dx.y+r2*dy.y)/dt;vec3 Vg=normalize(vViewPosition);vec2 slope=-vec2(dot(Vg,Tg),dot(Vg,Bg))/max(.14,abs(dot(Vg,Ng)));`;
// relief réel des pavés, pierres et briques (parallaxe avec occlusion)
const POM=`#ifdef USE_POM
 vec2 pomUv=vMapUv;float pomH=1.;{${TBN}float ds=length(vViewPosition),fd=1.-smoothstep(9.,24.,ds);if(fd>0.){vec2 st=slope*pomD*fd/16.;float d=0.,h=1.-textureLod(hm,pomUv,1.).r,ph=h,pd=0.;for(int i=0;i<16&&d<h;i++){ph=h;pd=d;d+=1./16.;pomUv+=st;h=1.-textureLod(hm,pomUv,1.).r;}float a=(ph-pd),b=(d-h);pomUv-=st*clamp(b/max(a+b,1e-4),0.,1.);pomH=mix(1.,smoothstep(-.1,.75,1.-h),fd*.55);}}
 #define vMapUv pomUv
 #define vNormalMapUv pomUv
 #endif
`;
/* Ombres de nuages qui glissent sur la ville */
const windT={value:0},cloudK={value:0};
// casse la répétition des textures en relisant la photo à grande échelle
function macro(m,k=.13,lo=.74,hi=1.2){m.onBeforeCompile=s=>{UB(s);s.uniforms.hm={value:m.userData.hm||null};s.uniforms.wT=windT;s.uniforms.cK=cloudK;s.uniforms.pomD={value:m.userData.pd||.03};s.fragmentShader='uniform float wT,cK;\n#ifdef USE_POM\nuniform sampler2D hm;uniform float pomD;\n#endif\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n'+POM).replace('#include <map_fragment>',`#include <map_fragment>
 {float g1=texture2D(map,vMapUv*${k}+.37).g;
#ifdef MATTE
float g2=g1;
#else
float g2=texture2D(map,vMapUv.yx*${(k*.37).toFixed(4)}).g;
#endif
diffuseColor.rgb*=mix(${lo},${hi},smoothstep(.35,.95,g1*.5+g2*.5));{float dz=1.-smoothstep(5.,16.,length(vViewPosition));if(dz>0.)diffuseColor.rgb*=1.+(texture2D(map,vMapUv.yx*5.3+.21,-.6).g-.62)*.42*dz;}{vec2 cq=vMapUv*.16;float cs=sin(cq.x+wT*.11+1.7*sin(cq.y*.6-wT*.05))*sin(cq.y*.83-wT*.13+1.3*sin(cq.x*.7+wT*.04));diffuseColor.rgb*=1.+cK*(.35-smoothstep(-.15,.75,cs));}\n#ifdef USE_POM\ndiffuseColor.rgb*=pomH;\n#endif\n}`)};m.customProgramCacheKey=()=>'mac'+k+lo+hi;return m}
/* Vent : feuillages, palmes et tissus bougent */
function wind(m,a,y0=0){m.onBeforeCompile=s=>{UB(s);s.uniforms.wT=windT;s.vertexShader='uniform float wT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 {float w=${a.toFixed(3)}*smoothstep(${y0.toFixed(2)},${(y0+2.5).toFixed(2)},position.y);transformed.x+=w*(sin(wT*1.6+position.z*.55+position.x*.3)+.45*sin(wT*4.3+position.z*2.1+position.y*1.7));transformed.y+=w*.4*sin(wT*2.2+position.x*1.3+position.z*.8);}`)};m.customProgramCacheKey=()=>'wind'+a+y0;return m}
/* Ombre lissée en 4 lectures au lieu de 17 (téléphone) */
{const k='shadowmap_pars_fragment',s=THREE.ShaderChunk[k],i=s.indexOf('float dx0 = '),j=s.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )');if(i>0&&j>i)THREE.ShaderChunk[k]=s.slice(0,i)+`vec2 uv0=shadowCoord.xy*shadowMapSize-.5,f0=fract(uv0);uv0=(floor(uv0)+.5)*texelSize;
 shadow=mix(mix(texture2DCompare(shadowMap,uv0,shadowCoord.z),texture2DCompare(shadowMap,uv0+vec2(texelSize.x,0.),shadowCoord.z),f0.x),mix(texture2DCompare(shadowMap,uv0+vec2(0.,texelSize.y),shadowCoord.z),texture2DCompare(shadowMap,uv0+texelSize,shadowCoord.z),f0.x),f0.y);
 `+s.slice(j)}
THREE.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);fogFactor*=mix(fogFactor,1.,.25);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
#endif`;
/* Feuillages et dentelles de fer : bords lissés, et feuilles qui ne disparaissent plus au loin */
THREE.ShaderChunk.alphatest_fragment=`#if defined(USE_ALPHATEST)&&defined(USE_MAP)
 {vec2 aS=vMapUv*vec2(textureSize(map,0));vec2 aX=dFdx(aS),aY=dFdy(aS);diffuseColor.a*=1.+.30*max(0.,.5*log2(max(dot(aX,aX),dot(aY,aY))));}
#endif
`+THREE.ShaderChunk.alphatest_fragment;
const MAT={
 plaster:macro(SM({roughness:.93}),.21,.86,1.1), stone:macro(SM({roughness:.88}),.17,.72,1.25), brick:macro(SM({roughness:.9}),.13,.8,1.2), pave:macro(SM({roughness:.7}),.19,.7,1.25),
 asphalt:macro(SM({roughness:.82}),.23,.75,1.2), sand:macro(SM({roughness:.97}),.21,.85,1.12), bark:SM({roughness:.95}), wood:SM({roughness:.52}),
 zel:SM({map:tx(TX.zel),roughness:.2}), soft:SM({roughness:.78}), paint:SM({roughness:.4,metalness:.15}),
 gloss:mob?SM({roughness:.24,metalness:.18,envMapIntensity:1.5}):new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.42,metalness:.1,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3}), chrome:SM({roughness:.2,metalness:.95,envMapIntensity:1.4}), glass:SM({color:new THREE.Color(4,3.3,2.9),roughness:.04,metalness:.85,envMapIntensity:1.5}),
 leaf:wind(SM({alphaToCoverage:true,alphaTest:.42,side:2,roughness:.62}),.05,.3), frond:wind(SM({alphaToCoverage:true,alphaTest:.36,side:2,roughness:.55}),.16,2),grass:wind(SM({alphaToCoverage:true,alphaTest:.38,side:2,roughness:.9}),.07,-1.2), camel:SM({roughness:.9}), bete:SM({roughness:.88}),
 cloth:wind(SM({map:tx(TX.foutas),side:2,roughness:.95}),.05,-.6), glow:new THREE.MeshBasicMaterial({vertexColors:true}), sea:SM({roughness:.16,metalness:0,envMapIntensity:.42}), sign:null,
 clear:new THREE.MeshPhysicalMaterial({vertexColors:true,transparent:true,opacity:.5,roughness:.02,metalness:0,envMapIntensity:2.4,depthWrite:false,specularIntensity:1,ior:1.7}), inner:SM({side:1,roughness:.9}), pot:SM({metalness:1,roughness:1,envMapIntensity:1.5}), lant:SM({metalness:1,roughness:1,emissive:0xffffff,emissiveIntensity:1.6}), fishm:SM({metalness:.5,roughness:.55,envMapIntensity:1.4}),
 rail:SM({roughness:.46,metalness:.5,envMapIntensity:.72}), ballast:macro(SM({roughness:.93}),.11,.82,1.16), kilim:SM({roughness:.95,side:2}),
 coin:SM({roughness:.3,metalness:.72,envMapIntensity:1.7,emissive:0x7a4800,emissiveIntensity:.6}),
 orn:SM({alphaToCoverage:true,alphaTest:.4,side:2,roughness:.62,envMapIntensity:.8}),
 veh:SM({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.16,metalness:.15,envMapIntensity:1.4,emissive:0xffffff,emissiveIntensity:1.5}),
 decal:SM({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,roughness:.9}), pane:SM({roughness:.07,metalness:.12,envMapIntensity:1.5,emissive:0xffffff,emissiveIntensity:.25}), tole:SM({roughness:.45,metalness:.45}),
 ao:new THREE.MeshBasicMaterial({color:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,map:tx(cv(128,128,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const f=v=>{const q=Math.min(v,127-v)/34;return q>=1?1:q*q*(3-2*q)};d.data[(y*w+x)*4+3]=235*f(x)*f(y)}g.putImageData(d,0,0)}),false,false)})
};
const MODEL={};// vitrines en volume : la pièce derrière la vitre bouge avec la caméra
MAT.sea.onBeforeCompile=s=>{UB(s);s.uniforms.wT=windT;
 s.vertexShader='varying vec3 sP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsP=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader='varying vec3 sP;uniform float wT;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 {float q=abs(sP.x)-6.;float sh=smoothstep(26.,0.,q);diffuseColor.rgb=mix(diffuseColor.rgb*.62,diffuseColor.rgb*vec3(1.1,1.5,1.25)+vec3(.0,.10,.09),sh);
 float w=sin(sP.x*.55+sin(sP.x*.21+wT*.4)*1.7+wT*.9)*.5+.5;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.98,1.),smoothstep(.93,1.,w)*smoothstep(34.,4.,q)*.55);}`).replace('#include <fog_fragment>',`#ifdef USE_FOG
 float fF=smoothstep(fogNear,fogFar,vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fF*fF*.72);
 #endif`)};
MAT.pane.onBeforeCompile=s=>{UB(s);s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
 vec2 pnUv;float pnK=1.;{${TBN}vec2 cs=vec2(4.,3.),ce=floor(vMapUv*cs),f=fract(vMapUv*cs);float shop=step(ce.y,1.5);vec2 o=slope*mix(.16,.85,shop)*cs;f=.5+(f-.5)*mix(.96,.86,shop)+clamp(o,-1.2,1.2);vec2 w=max(abs(f-.5)-.485,0.);float q=max(w.x,w.y);pnK=1.-.82*smoothstep(0.,.3,q);if(w.x>0.)f.x=.5+sign(f.x-.5)*(.485-fract(w.x*.6)*.25);f.y=clamp(f.y,.02,.98);pnUv=(ce+clamp(f,.02,.98))/cs;}
 #define vMapUv pnUv
 #define vEmissiveMapUv pnUv
`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n diffuseColor.rgb*=pnK;totalEmissiveRadiance*=pnK;')};MAT.pane.customProgramCacheKey=()=>'pane';
async function loadMats(){MAT.leaf.color.setScalar(1.45);MAT.frond.color.setScalar(1.18);MAT.orn.color.setScalar(1.1);{const[a,e]=await Promise.all([img('veh.webp',1,0),img('vehe.jpg',1,0)]);MAT.veh.map=a;MAT.veh.emissiveMap=e;const[o,n]=await Promise.all([img('orn.webp',1,0),img('orn_n.jpg',0,0)]);MAT.orn.map=o;MAT.grass.map=await img('grass.webp',1,0);MAT.bete.map=await img('bete.jpg',1,0);MAT.orn.normalMap=n;MAT.orn.normalScale=new THREE.Vector2(1.1,1.1);[MAT.coin.map,MAT.coin.normalMap]=await Promise.all([img('coin.jpg',1,0),img('coin_n.jpg',0,0)])}if(!mob)await Promise.all(Object.entries({pave:.05,stone:.06,brick:.05}).map(async([k,d])=>{const h=await img(k+'_h.jpg');if(h){MAT[k].userData.hm=h;MAT[k].userData.pd=d}}));await Promise.all([...[['car',mob?'carm':'car'],['wheel','wheel'],['fishm','fishm'],['lant','lant'],['bete','bete'],['pot','pot']].map(async([k,f])=>{const j=await js(f);for(const g in j){const o=j[g],e=new THREE.BufferGeometry(),P=un64(o.p,Float32Array),N=un64(o.n,Int8Array);e.setAttribute('position',new THREE.BufferAttribute(P,3));e.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N).map(v=>v/127),3));e.setAttribute('uv',new THREE.BufferAttribute(o.u?un64(o.u,Float32Array):new Float32Array(P.length/3*2),2));e.setIndex(new THREE.BufferAttribute(un64(o.i,Uint16Array),1));j[g]=e}MODEL[k]=j}),...['pot','lant','fishm'].map(async k=>{const[c,n,r]=await Promise.all([img(k+'_c.jpg',1),img(k+'_n.jpg'),img(k+'_r.jpg')]);for(const t of[c,n,r])t.flipY=false,t.needsUpdate=true;Object.assign(MAT[k],{map:c,normalMap:n,roughnessMap:r,metalnessMap:r});if(k=='lant'){const e=await img('lant_e.jpg',1);e.flipY=false;e.needsUpdate=true;MAT.lant.emissiveMap=e}})]);const[dc,pn,tc,tn]=await Promise.all([img('decal.webp',1,0),img('pane.jpg',1,0),img('tole_c.jpg',1),img('tole_n.jpg')]);MAT.kilim.map=await img('kilim.jpg',1);MAT.decal.map=dc;MAT.pane.map=MAT.pane.emissiveMap=pn;MAT.tole.map=tc;MAT.tole.normalMap=tn;const N={ballast:1.35,plaster:1.1,stone:1.5,brick:1.3,pave:1.3,asphalt:1,sand:1,bark:1.3,wood:.9};await Promise.all(Object.keys(N).map(async k=>{const m=MAT[k];m.map=await img(k+'_c.jpg',1);m.normalMap=await img(k+'_n.jpg');m.normalScale.setScalar(N[k])}));
 const[f,l,w,mt,mn,wv,cc,cn]=await Promise.all([img('frond.webp',1,0),img('leaf.webp',1,0),img('water_n.jpg'),img('metal_c.jpg',1),img('metal_n.jpg'),img('weave_n.jpg'),img('camel_body_c.jpg',1),img('camel_body_n.jpg')]);
 MAT.frond.map=f;MAT.leaf.map=l;MAT.sea.normalMap=w;MAT.sea.normalScale.setScalar(.55);MAT.gloss.map=mt;MAT.rail.map=mt;MAT.cloth.normalMap=wv;MAT.camel.map=cc;MAT.camel.normalMap=cn}
const SCALE={ballast:2.1,plaster:4.6,stone:3.6,brick:3,pave:3.2,asphalt:6,sand:7,zel:1.6,sea:9,bark:1.5,wood:1.6,gloss:4,tole:1.6};

/* ---------- Enseignes ---------- */
const SIGNS=[['Pâtisserie','حلويات','#b3122a','#fff'],['Café','مقهى','#0b5cc4','#fff'],['Publinet','أنترنات','#fff','#0b5cc4'],['Bambalouni','بمبالوني','#ffc21a','#8f0716'],
['Librairie','مكتبة','#12705a','#fff'],['Épices','عطار','#e06a00','#fff'],['Souk','السوق','#5a2d14','#ffd98a'],['Fricassé','فريكاسي','#fff','#e3172d'],
['LOUAGE','لواج','#fff','#e3172d'],['TAXI','تاكسي','#111','#ffd400'],['Tunis Marine','تونس البحرية','#111','#ffb000'],['Gabès','قابس','#e3172d','#fff'],
['Sidi Bou Saïd','سيدي بوسعيد','#0b5cc4','#fff'],['Avenue Bourguiba','شارع بورقيبة','#0b5cc4','#fff'],['Médina de Tunis','المدينة العربي','#0b5cc4','#fff'],['El Jem','الجم','#0b5cc4','#fff'],
['Oasis de Gabès','واحة قابس','#0b5cc4','#fff'],['Tozeur','توزر','#0b5cc4','#fff'],['Chapatti','شباطي','#e3172d','#ffe45c'],['Hanout','حانوت','#0e7a3b','#fff'],
['T','','#ffc21a','#0a2347'],['O','','#ffc21a','#0a2347'],['U','','#ffc21a','#0a2347'],['N','','#ffc21a','#0a2347'],['E','','#ffc21a','#0a2347'],['S','','#ffc21a','#0a2347'],['1','','#e8a200','#fff2b8'],['','','#fff','#fff'],['La Marsa','المرسى','#0b5cc4','#fff'],['Tunis','تونس','#0b5cc4','#fff'],['Kairouan','القيروان','#0b5cc4','#fff'],['Douz','دوز','#0b5cc4','#fff'],
['Théâtre','المسرح البلدي','#1c2a33','#f2d58a'],['Bizerte','بنزرت','#0a4fa3','#fff'],['Hammamet','الحمامات','#0a4fa3','#fff'],['Nabeul','نابل','#0a4fa3','#fff'],['Monastir','المنستير','#0a4fa3','#fff'],['Tabarka','طبرقة','#0a4fa3','#fff'],['Aïn Draham','عين دراهم','#0a4fa3','#fff'],['Tataouine','تطاوين','#0a4fa3','#fff'],['Chenini','شنني','#0a4fa3','#fff'],['Tapis','زربية','#8f1d22','#ffe9b8'],['Makroudh','مقروض','#6b3a12','#ffd98a'],['Poterie','فخار','#a8481f','#fff3dc'],['Dattes','دقلة نور','#6b3a12','#ffd98a'],['Couffins','قفاف','#2f6b3a','#fff3dc'],['Nahj el Bacha','نهج الباشا','#0a4fa3','#fff'],['Nahj el Yasmine','نهج الياسمين','#0a4fa3','#fff'],['Nahj Bourguiba','نهج بورقيبة','#0a4fa3','#fff'],['Arrivée','الوصول','#b3101f','#fff'],['Mercerie','خياط','#4a2a6a','#fff'],['Boulangerie','مخبزة','#c98a2b','#2a1405'],['Bijouterie','صائغ','#1b1b1b','#e8c766'],['Harissa','هريسة','#a30f1a','#ffe45c'],['Zitouna','زيت زيتونة','#4c5a1e','#f5efd6'],['Coiffeur','حلاق','#fff','#0b5cc4'],['Tabac','تبغ','#123c2b','#fff'],['La Goulette','حلق الوادي','#0a4fa3','#fff'],['Carthage','قرطاج','#0a4fa3','#fff'],['Sousse','سوسة','#0a4fa3','#fff'],['Taxiphone','تاكسيفون','#0b5cc4','#ffd400'],['Seddik Run','صديق','#e3172d','#fff']];console.assert(SIGNS.length<=64);
const SI=n=>Math.max(0,SIGNS.findIndex(s=>s[0]===n));
function makeSigns(){
 const c=cv(2048,2048,(g)=>{SIGNS.forEach(([f,a,bg,fg],i)=>{const x=(i%4)*512,y=(i>>2)*128;g.save();g.beginPath();g.rect(x,y,512,128);g.clip();g.fillStyle=bg;g.fillRect(x,y,512,128);g.fillStyle=fg;g.textBaseline='middle';g.textAlign='center';
  if(!a){g.font='118px Lalezar,sans-serif';g.fillText(f,x+256,y+72);g.restore();return}
  g.lineWidth=5;g.strokeStyle=fg;g.globalAlpha=.7;g.strokeRect(x+9,y+9,494,110);g.globalAlpha=1;
  let s=52;do{g.font=`${s}px Lalezar,sans-serif`;s-=2}while(g.measureText(f).width+g.measureText(a).width>430);
  const wf=g.measureText(f).width,wa=g.measureText(a).width,gap=(494-wf-wa)/3;g.textAlign='left';g.fillText(f,x+9+gap,y+68);g.direction='rtl';g.textAlign='right';g.fillText(a,x+503-gap,y+66);g.restore()})});
 MAT.sign=SM({map:tx(c,true,false),roughness:.45});MAT.sign.map.generateMipmaps=true;
}

/* ---------- Constructeur : fusionne tout par matériau ---------- */
const _c=new THREE.Color(), _m=new THREE.Matrix4(), _q=new THREE.Quaternion(), _e=new THREE.Euler(), _s=new V3(), _p=new V3();
const GC={};const geo=(k,f)=>GC[k]||(GC[k]=f());
const _sa=new THREE.Vector3,_sb=new THREE.Vector3,_sc=new THREE.Vector3;
class B{
 constructor(){this.p={};this.m=new THREE.Matrix4();this.st=[]}
 push(x,y,z,ry=0,s=1){this.st.push(this.m.clone());this.m.multiply(_m.compose(_p.set(x,y,z),_q.setFromEuler(_e.set(0,ry,0)),_s.set(s,s,s)));return this}
 pop(){this.m=this.st.pop();return this}
 add(g,mat,col,x=0,y=0,z=0,o={}){
  g=g.index?g.toNonIndexed():g.clone();
  g.applyMatrix4(_m.compose(_p.set(x,y,z),_q.setFromEuler(_e.set(o.rx||0,o.ry||0,o.rz||0,o.or||'XYZ')),_s.set(o.sx||1,o.sy||1,o.sz||1)));
  const n=g.attributes.position.count,P=g.attributes.position.array,N=g.attributes.normal.array,U=g.attributes.uv.array,sc=SCALE[mat];
  if(sc&&!o.uv)for(let i=0;i<n;i++){const a=i*3,ax=Math.abs(N[a]),ay=Math.abs(N[a+1]),az=Math.abs(N[a+2]);let u,v;if(ay>.7){u=P[a];v=P[a+2]}else if(ax>az){u=P[a+2];v=P[a+1]}else{u=P[a];v=P[a+1]}U[i*2]=u/sc;U[i*2+1]=v/sc}
  const C=new Float32Array(n*3);_c.set(col);if(o.i)_c.multiplyScalar(o.i);
  for(let i=0;i<n;i++){let k=1;if(o.ao){k=lerp(o.ao,1,clamp(P[i*3+1]/(o.aoh||2),0,1))}if(o.gr)k*=o.gr(P[i*3],P[i*3+1],P[i*3+2]);C[i*3]=_c.r*k;C[i*3+1]=_c.g*k;C[i*3+2]=_c.b*k}
  g.setAttribute('color',new THREE.BufferAttribute(C,3));for(const k in g.attributes)if(!'position normal uv color'.includes(k))g.deleteAttribute(k);
  g.applyMatrix4(this.m);(this.p[mat]||(this.p[mat]=[])).push(g);return this}
 box(mat,col,w,h,d,x,y,z,o){return this.add(geo('b',()=>new THREE.BoxGeometry(1,1,1).translate(0,.5,0)),mat,col,x,y,z,{...o,sx:w,sy:h,sz:d})}
 rbox(mat,col,w,h,d,r,x,y,z,o){return this.add(geo(`r${w},${h},${d},${r}`,()=>new RoundedBoxGeometry(w,h,d,Math.max(w,h,d)>1.3?(mob?2:3):mob||Math.max(w,h,d)<.4?1:2,r)),mat,col,x,y+h/2,z,o)}
 cyl(mat,col,rt,rb,h,x,y,z,seg=14,o){return this.add(geo(`c${rt},${rb},${seg},${h}`,()=>new THREE.CylinderGeometry(rt,rb,h,seg).translate(0,h/2,0)),mat,col,x,y,z,o)}
 sph(mat,col,r,x,y,z,o){const q=this.hi?2:r<(mob?.13:.1)?0:r<(mob?.4:.25)?1:2;return this.add(geo('s'+q,()=>new THREE.SphereGeometry(1,[6,10,18][q],[4,7,12][q])),mat,col,x,y,z,{...o,sx:r*(o?.sx||1),sy:r*(o?.sy||1),sz:r*(o?.sz||1)})}
 dome(mat,col,r,x,y,z,sy=1){return this.add(geo('d',()=>new THREE.SphereGeometry(1,24,10,0,PI*2,0,PI/2)),mat,col,x,y,z,{sx:r,sy:r*sy,sz:r})}
 tor(mat,col,R,r,x,y,z,o={}){return this.add(geo(`t${R},${r},${o.arc||0}`,()=>new THREE.TorusGeometry(R,r,r<.01?3:R<.1?5:7,R<.1?12:R<.3?(r<.01?14:18):22,o.arc||PI*2)),mat,col,x,y,z,o)}
 plane(mat,col,w,d,x,y,z,sz=1,o){return this.add(new THREE.PlaneGeometry(w,d,1,sz).rotateX(-PI/2),mat,col,x,y,z,o)}
 quad(mat,col,w,h,x,y,z,o){return this.add(new THREE.PlaneGeometry(w,h),mat,col,x,y,z,o)}
 sign(name,w,h,x,y,z,o){const i=typeof name==='number'?name:SI(name),g=new THREE.PlaneGeometry(w,h),U=g.attributes.uv;const u0=(i%4)/4,v1=1-(i>>2)/16,n=SIGNS[i][1]?0:.09;for(let k=0;k<4;k++)U.setXY(k,u0+(n+U.getX(k)*(1-2*n)+(0))*.25,v1-.0625+U.getY(k)*.0625);return this.add(g,'sign','#fff',x,y,z,o)}
 leaves(ty,n,r,x,y,z,o={}){const g0=geo('q',()=>new THREE.PlaneGeometry(1,1));for(let i=0;i<n;i++){const T=Array.isArray(ty)?pick(ty):ty,a=rnd(PI*2),b=Math.acos(rnd(-.75,1)),q=Math.cbrt(rnd(.3,1));const dx=Math.sin(b)*Math.cos(a),dy=Math.cos(b),dz=Math.sin(b)*Math.sin(a);const g=g0.clone();const s=rnd(.8,1.3)*(o.s||.62)*1.55*Math.max(r,.4);
   const U=g.attributes.uv;for(let k=0;k<4;k++)U.setXY(k,(T%2)*.5+U.getX(k)*.5,(T<2?.5:0)+U.getY(k)*.5);
   g.applyMatrix4(_m.compose(_p.set(0,0,0),_q.setFromEuler(_e.set(rnd(6),rnd(6),rnd(6))),_s.set(s,s,s)));const N=g.attributes.normal;for(let k=0;k<4;k++)N.setXYZ(k,dx,dy*.8+.35,dz);
   this.add(g,'leaf','#fff',x+dx*r*q*(o.sx||1),y+dy*r*q*(o.sy||1),z+dz*r*q*(o.sz||1),{i:lerp(.62,1.35,(dy+1)/2)*rnd(.8,1.15)*(.55+.45*q)})}return this}
 cell(mat,i,nx,ny,w,h,x,y,z,o={}){const g=new THREE.PlaneGeometry(w,h),U=g.attributes.uv,f=o.flip?1:0;for(let k=0;k<4;k++)U.setXY(k,((i%nx)+.006+(f?1-U.getX(k):U.getX(k))*(o.uw||1)*.988)/nx,1-((i/nx|0)+1-.01-U.getY(k)*.98)/ny);return this.add(g,mat,o.c||'#fff',x,y,z,o)}
 fruit(i,r,x,y,z,o={}){return this.add(geo('fr'+i,()=>{const g=new THREE.SphereGeometry(1,14,9),U=g.attributes.uv;for(let k=0;k<U.count;k++)U.setXY(k,((i%4)+.01+U.getX(k)*.98)/4,1-((i>>2)+.99-U.getY(k)*.98)/4);return g}),'orn',o.c||'#fff',x,y,z,{...o,sx:r,sy:r,sz:r*(o.l||1)})}
 bete(n,x,y,z,ry=0,s=1){if(MODEL.bete){this.push(x,y,z,ry);this.add(MODEL.bete[n],'bete','#fff',0,0,0,{uv:1,sx:s,sy:s,sz:s});this.shade(n=='poule'||n=='coq'?.4:.8,n=='ane'?2.2:n=='poule'||n=='coq'?.45:1.3,0,.012,0);this.pop()}return this}
 herbe(x,y,z,s,g=0,c='#fff'){for(let k=0;k<2;k++)this.cell('grass',g,2,1,s*1.25,s,x,y+s*.47,z,{ry:k*1.57+rnd(-.5,.5),c});return this}
 orn(i,c,w,h,x,y,z,o){return this.cell('orn',i,4,4,w,h,x,y,z,{c,...o})}
 strip(i,c,w,h,x,y,z,q,o){const n=Math.max(1,Math.round(w/(h*q))),e=w/n;for(let k=0;k<n;k++)this.orn(i,c,e+.004,h,x-w/2+e*(k+.5),y,z,o);return this}
 decal(i,w,h,x,y,z=.03,o){return this.cell('decal',i,4,4,w,h,x,y,z,o)}
 floor(i,w,h,x,y,z,ry=0){return this.decal(i,w,h,x,y,z,{rx:-PI/2,ry,or:'YXZ'})}
 pane(i,w,h,x,y,z,o){return this.cell('pane',i,4,3,w,h,x,y,z,{flip:Math.random()<.5,...o})}
 /* plaque une image sur la carrosserie en suivant sa courbe */
 skin([rx,ry,rw,rh],s,cy,w,h,z0){const g=this.body.index?this.body.toNonIndexed():this.body,p=g.attributes.position,N=g.attributes.normal,P=[],M=[],U=[];for(let i=0;i<p.count;i+=3){let ok=1;for(let k=0;k<3;k++)if(p.getZ(i+k)*s<z0-1e-4)ok=0;_sa.fromBufferAttribute(p,i);_sb.fromBufferAttribute(p,i+1).sub(_sa);_sc.fromBufferAttribute(p,i+2).sub(_sa);if(!ok||Math.abs(_sb.cross(_sc).normalize().z)<.12)continue;for(let k=0;k<3;k++){const x=p.getX(i+k),y=p.getY(i+k),u=clamp(.5+s*x/w,0,1),v=clamp(.5+(y-cy)/h,0,1);P.push(x,y,p.getZ(i+k)+s*.004);N?M.push(N.getX(i+k),N.getY(i+k),N.getZ(i+k)):0;U.push((rx+1+u*(rw-2))/2048,1-(ry+rh-1-v*(rh-2))/2048)}}
  const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(P,3));e.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));N?e.setAttribute('normal',new THREE.Float32BufferAttribute(M,3)):e.computeVertexNormals();return this.add(e,'veh','#fff',0,0,0,{uv:1})}
 project([rx,ry,rw,rh],side,cu,cy,w,h,flip=0,o={}){const nx=o.nx||10,ny=o.ny||6,rc=new THREE.Raycaster(),m=new THREE.Mesh(this.body,new THREE.MeshBasicMaterial({side:2})),D={f:[0,0,-1],b:[0,0,1],l:[-1,0,0],r:[1,0,0]}[side],dv=new V3(...D),P=[],U=[],ok=[],I=[];m.updateMatrixWorld();for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=(i/nx-.5)*w,y=cy+(j/ny-.5)*h,u=flip?1-i/nx:i/nx;const og=side=='f'?new V3(cu+a,y,9):side=='b'?new V3(cu-a,y,-9):side=='l'?new V3(9,y,cu-a):new V3(-9,y,cu+a);rc.set(og,dv);const h0=rc.intersectObject(m)[0];ok.push(!!h0);const q=h0?h0.point.addScaledVector(dv,-(o.off||.004)):og;P.push(q.x,q.y,q.z);U.push((rx+.5+u*(rw-1))/2048,1-(ry+rh-.5-j/ny*(rh-1))/2048)}
  const M=nx+1;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*M+i,b=a+1,c=a+M,d=c+1;if(ok[a]&&ok[b]&&ok[c]&&ok[d])I.push(a,b,d,a,d,c)}if(!I.length)return this;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return this.add(g,'veh','#fff',0,0,0,{uv:1})}
 model(name,map,x=0,y=0,z=0,o={}){for(const k in MODEL[name]){const m=map[k];if(m)this.add(MODEL[name][k],m[0],m[1],x,y,z,{uv:!SCALE[m[0]],...o,...(m[2]||{})})}return this}
 shade(w,d,x,y,z){return this.add(new THREE.PlaneGeometry(w,d).rotateX(-PI/2),'ao','#fff',x,y,z)}
 /* carrosserie : sections successives reliées par une peau lisse */
 loft(c,cls,x=0,z=0){{const z=[c.z[0]];for(let i=1;i<c.z.length;i++){const a=c.z[i-1],b=c.z[i],v=Math.abs(c.top(a)-c.top(b))+Math.abs(c.plan(a)-c.plan(b))*2,n=v>.012?(mob?2:4):b-a>.8?2:1;for(let k=1;k<=n;k++)z.push(a+(b-a)*k/n)}c={...c,z}}const R=[],fr=c.fr||[0,.07,.35,.65,.9,1],low=c.low;const nS=low.length+fr.length-1,nT=c.nT||6;
  for(const q of c.z){const top=c.top(q),bl=Math.min(c.belt,top),ys=[...low.map(v=>Math.min(v,bl)),...fr.slice(1).map(f=>lerp(bl,Math.max(top,bl),f))],pf=c.plan(q),row=[];
   const hx=y=>{let h=c.W/2*pf;if(y<=c.belt+.001)h*=1-.09*Math.max(0,(c.belt-y)/c.belt)**2.2;else h*=(c.sh??.94)-(c.tum??.2)*(y-c.belt)/(c.H-c.belt);const t=(y-(top-.13))/.13;if(t>0)h*=1-.09*t*t;return h};
   const xt=hx(top);for(const y of ys)row.push([hx(y),y]);for(let i=1;i<nT;i++){const u=1-2*i/nT;row.push([xt*u,top+(c.crown??.035)*(1-u*u)])}for(const y of [...ys].reverse())row.push([-hx(y),y]);R.push(row)}
  const M=R[0].length,pos=[],idx={};R.forEach((r,i)=>r.forEach(p=>pos.push(p[0],p[1],c.z[i])));
  const all=[],capI=[],TK_=[];for(let i=0;i<R.length-1;i++)for(let j=0;j<M-1;j++){const a=i*M+j,b=a+1,d=a+M,e=d+1;const zm=(c.z[i]+c.z[i+1])/2,seg=j<nS-1?j:j>=M-nS?M-2-j:-1;const k=cls(zm,seg,seg<0?(j-nS+1):0,i);const f=[a,b,d,b,e,d];all.push(...f);TK_.push(k,k);(idx[k]||(idx[k]=[])).push(...f)}
  for(const[i,s]of[[0,1],[R.length-1,-1]])for(let j=1;j<M-1;j++){const o=i*M,f=s>0?[o,o+j+1,o+j]:[o,o+j,o+j+1];(idx[c.cap]||(idx[c.cap]=[])).push(...f);capI.push(...f)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));g.setIndex(all);g.computeVertexNormals();this.body=g.clone();this.body.setIndex([...all,...capI]);
  if(c.cr){const n=all.length/3,F=new Float32Array(n*3),A=new Map,key=i=>Math.round(pos[i*3]*2e3)+','+Math.round(pos[i*3+1]*2e3)+','+Math.round(pos[i*3+2]*2e3);for(let t=0;t<n;t++){_sa.fromArray(pos,all[t*3]*3);_sb.fromArray(pos,all[t*3+1]*3).sub(_sa);_sc.fromArray(pos,all[t*3+2]*3).sub(_sa);_sb.cross(_sc);F.set([_sb.x,_sb.y,_sb.z],t*3);for(let v=0;v<3;v++){const q=key(all[t*3+v]);(A.get(q)||A.set(q,[]).get(q)).push(t)}}
   const co=Math.cos(c.cr),by={};const len=t=>Math.hypot(F[t*3],F[t*3+1],F[t*3+2])||1e-9;for(let t=0;t<n;t++){const o=by[TK_[t]]||(by[TK_[t]]={P:[],N:[]}),lt=len(t);if(lt<1e-8)continue;for(let v=0;v<3;v++){const i=all[t*3+v];let x=0,y=0,z=0;for(const u of A.get(key(i))){const lu=len(u);if((F[t*3]*F[u*3]+F[t*3+1]*F[u*3+1]+F[t*3+2]*F[u*3+2])/(lt*lu)>co){x+=F[u*3];y+=F[u*3+1];z+=F[u*3+2]}}const l=Math.hypot(x,y,z)||1;o.P.push(pos[i*3],pos[i*3+1],pos[i*3+2]);o.N.push(x/l,y/l,z/l)}}
   if(c.inner){const inn=[];for(const k in idx)if(!k.startsWith('clear'))inn.push(...idx[k]);const h=g.clone();h.setIndex(inn);this.add(h,'inner',c.inner,x,0,z,{})}
   for(const i of capI){const o=by[c.cap]||(by[c.cap]={P:[],N:[]});o.P.push(pos[i*3],pos[i*3+1],pos[i*3+2]);o.N.push(0,0,pos[i*3+2]>0?1:-1)}
   for(const k in by){const h=new THREE.BufferGeometry(),o=by[k];h.setAttribute('position',new THREE.Float32BufferAttribute(o.P,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(o.N,3));h.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(o.P.length/3*2),2));const[m,col,i]=k.split('|');this.add(h,m,col,x,0,z,{ao:.5,aoh:.85,...(i?{i:+i}:{})})}return this}
  const inn=[];for(const k in idx)if(!k.startsWith('clear'))inn.push(...idx[k]);if(c.inner){const h=g.clone();h.setIndex(inn);this.add(h,'inner',c.inner,x,0,z,{})}for(const k in idx){const h=g.clone();h.setIndex(idx[k]);const[m,col,i]=k.split('|');this.add(h,m,col,x,0,z,{ao:.5,aoh:.85,...(i?{i:+i}:{})})}return this}
 geos(){const o={};for(const k in this.p){const g=mergeGeometries(this.p[k]);o[k]=mergeVertices(g,/^(man_|veh|orn|grass|decal|leaf|frond|pane|ao|clear)/.test(k)?1e-4:1e-3)}return o}
 tpl(){const g=this.geos();return Object.entries(g).map(([k,v])=>[v,k])}
}
/* Niveaux de détail : mêmes sommets, index allégé (sommets proches fusionnés). Rien à télécharger, presque pas de mémoire */
const LODX=/^(sign|veh|decal|ao|sea|glow|clear|sand|cloth)/;
function lod(g,q,uv,s){const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,C=g.attributes.color,n=P.count,I=g.index?.array,m=I?I.length:n;if(m<900)return g;
 const M=new Map(),rep=new Uint32Array(n),o=[];for(let i=0;i<n;i++){let k=Math.round(P.getX(i)/q)*73856093^Math.round(P.getY(i)/q)*19349663^Math.round(P.getZ(i)/q)*83492791;
  const a=(N.getX(i)>s?2:N.getX(i)<-s?0:1)*9+(N.getY(i)>s?2:N.getY(i)<-s?0:1)*3+(N.getZ(i)>s?2:N.getZ(i)<-s?0:1),c=C?(Math.round(C.getX(i)*3)&3)*16+(Math.round(C.getY(i)*3)&3)*4+(Math.round(C.getZ(i)*3)&3):0,u=uv&&U?(Math.round(U.getX(i)*6)&15)*16+(Math.round(U.getY(i)*6)&15):0;
  const t=(a*64+c)*256+u;let h=(k>>>0)*524288+t,r;while((r=M.get(h))!==undefined&&(Math.abs(P.getX(r)-P.getX(i))>q||Math.abs(P.getY(r)-P.getY(i))>q||Math.abs(P.getZ(r)-P.getZ(i))>q)){k=Math.imul(k,1103515245)+12345;h=(k>>>0)*524288+t}if(r===undefined)M.set(h,r=i);rep[i]=r}
 for(let i=0;i<m;i+=3){const a=rep[I?I[i]:i],b=rep[I?I[i+1]:i+1],d=rep[I?I[i+2]:i+2];if(a!==b&&b!==d&&a!==d)o.push(a,b,d)}
 if(o.length>m*.88)return g;const r=new THREE.BufferGeometry();for(const k in g.attributes)r.setAttribute(k,g.attributes[k]);r.setIndex(n>65535?new THREE.Uint32BufferAttribute(o,1):new THREE.Uint16BufferAttribute(o,1));r.boundingSphere=g.boundingSphere;return r}
/* 0 = près, 1 = moyen, 2 = loin */
function lodSet(g,l){if(g.userData.l===l)return;g.userData.l=l;for(const m of g.children){const L=m.userData.L;if(L){const o=L.userData.lo;m.geometry=l?o[Math.min(l,o.length)-1]:L}}}
/* Rue lointaine : la caméra est toujours devant, donc les faces qui lui tournent le dos et les détails plus petits qu'un point d'écran sont retirés */
function cull(g,z0,z1,min,two){const P=g.attributes.position.array,I=g.index?.array,m=I?I.length:P.length/3,n=P.length/3;let par=null;
 if(min){par=new Uint32Array(n);const K=new Map;for(let i=0;i<n;i++){const k=Math.round(P[i*3]*200)*73856093^Math.round(P[i*3+1]*200)*19349663^Math.round(P[i*3+2]*200)*83492791;const r=K.get(k);par[i]=r===undefined?i:r;if(r===undefined)K.set(k,i)}
  const f=i=>{while(par[i]!=i){par[i]=par[par[i]];i=par[i]}return i};for(let i=0;i<m;i+=3){const a=f(I?I[i]:i),b=f(I?I[i+1]:i+1),c=f(I?I[i+2]:i+2);par[b]=a;par[f(c)]=a}for(let i=0;i<n;i++)par[i]=f(i);
  const B=new Float32Array(n*6);for(let i=0;i<n;i++){B[i*6]=B[i*6+1]=B[i*6+2]=1e9;B[i*6+3]=B[i*6+4]=B[i*6+5]=-1e9}for(let i=0;i<n;i++){const r=par[i]*6;for(let a=0;a<3;a++){const v=P[i*3+a];if(v<B[r+a])B[r+a]=v;if(v>B[r+3+a])B[r+3+a]=v}}cull.B=B}
 const B=cull.B,o=[];for(let i=0;i<m;i+=3){const a=I?I[i]:i,b=I?I[i+1]:i+1,c=I?I[i+2]:i+2;if(min){const r=par[a]*6;if(Math.max(B[r+3]-B[r],B[r+4]-B[r+1])<min)continue}
  if(!two){const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],ux=P[b*3]-ax,uy=P[b*3+1]-ay,uz=P[b*3+2]-az,vx=P[c*3]-ax,vy=P[c*3+1]-ay,vz=P[c*3+2]-az,nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz);
   if(l<1e-9)continue;const s=Math.max(nx*-5,nx*5)-nx*ax+Math.max(ny*-1,ny*18)-ny*ay+Math.max(nz*z0,nz*z1)-nz*az;if(s<-l*.4)continue}
  o.push(a,b,c)}
 if(o.length>m*.96)return g;const r=new THREE.BufferGeometry();for(const q in g.attributes)r.setAttribute(q,g.attributes[q]);r.setIndex(n>65535?new THREE.Uint32BufferAttribute(o,1):new THREE.Uint16BufferAttribute(o,1));r.boundingSphere=g.boundingSphere;return r}
const TWO=/^(leaf|frond|grass|cloth|kilim|orn|inner|clear|decal)/;
function lodSeg(t){lodGen(t);for(const[g,k]of t)if(!g.userData.sg){g.userData.sg=1;if(/^(sea|sand|ao)/.test(k))continue;const[a,b]=g.userData.lo,w=TWO.test(k),s=!/^(leaf|frond|grass|orn|sign|glow|clear)/.test(k);g.userData.lo=[cull(a,38,180,0,w),cull(b,62,180,s?.11:0,w),cull(b,86,180,s?.24:0,w)]}}
function lodGen(t){for(const[g,k]of t)if(!g.userData.lo){if(LODX.test(k))g.userData.lo=[g,g];else{const u=/^(man_|orn|zel|pane|fishm|pot|lant|bete|camel|frond|leaf)/.test(k),a=lod(g,.05,u,.5);g.userData.lo=[a,lod(g,.13,u,.62)]}}}
function inst(t,cast=true){const g=new THREE.Group();for(const[ge,k]of t){const m=new THREE.Mesh(ge,MAT[k]);m.castShadow=cast&&k!=='glow'&&k!=='sea'&&k!=='ao'&&k!=='decal'&&k!=='clear'&&k!=='inner'&&k!=='veh';if(k=='clear')m.renderOrder=3;m.receiveShadow=k!=='glow'&&k!=='ao';m.userData.far=/^(man_|grass|bete|chrome|decal|ao|inner|pot|fishm|clear)/.test(k);m.frustumCulled=false;if(ge.userData.lo)m.userData.L=ge;g.add(m)}return g}

/* Panneau percé d'une arche */
function archGeo(w,h,aw,ah,d,horse=0){return geo(`a${[w,h,aw,ah,d,horse]}`,()=>{const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h);s.lineTo(w/2,h);s.lineTo(w/2,0);
 const r=aw/2,y=ah-r;if(horse){s.lineTo(r*.86,0);s.lineTo(r*.86,y-r*.5);s.absarc(0,y,r,-PI/6,PI+PI/6,false);s.lineTo(-r*.86,0)}else{s.lineTo(r,0);s.lineTo(r,y);s.absarc(0,y,r,0,PI,false);s.lineTo(-r,0)}
 s.lineTo(-w/2,0);return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:9})})}
