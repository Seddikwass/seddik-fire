// Décor, lumière, personnages animés et effets (three.js)
import * as T from './three.module.min.js';
export const CW=1.62,ZR=[0,1.95,3.9],YB=-2.2,Z0=-35,Z1=-4.7;
export const px=x=>(x-2)*CW,pz=p=>Z0+(Z1-Z0)*p;
const V=(x,y,z)=>new T.Vector3(x,y,z),{sin,cos,PI,max,min,abs,random:R}=Math;
export const TEINTE=['#1f8a94','#2f63b8','#7b3aa6','#b92f5d','#d4581c','#c99416','#2c8f55','#e8e2d4','#26202c'].map(c=>new T.Color(c));
// le bronze devient argent, acier bleui puis or avec les niveaux
const METAL=[[1,1,1],[1,1,1],[1.12,1.02,.9],[1.3,1.65,2.6],[1.35,1.75,2.9],[1.1,1.55,3.1],[1.7,1.45,.85],[1.9,1.55,.8],[.55,.5,.75]];
const AMB=[
 {haut:'#2f6fae',bas:'#f3d9b0',soleil:'#ffd9a0',dir:[-.62,.42,-.40],is:4.2,ie:.75,brume:'#e2cdb0',mer:'#0d5566',exp:.92},
 {haut:'#1d66b8',bas:'#bfdcec',soleil:'#fff1d6',dir:[.45,.85,-.12],is:4.6,ie:.85,brume:'#c3d6df',mer:'#0a5f78',exp:.88},
 {haut:'#3a3f78',bas:'#ff9a4d',soleil:'#ff9a50',dir:[.42,.24,-.72],is:4.4,ie:.8,brume:'#e79a69',mer:'#183f5c',exp:.98},
 {haut:'#0a1330',bas:'#33476e',soleil:'#9db8ff',dir:[-.4,.62,-.45],is:1.9,ie:1.0,brume:'#26365a',mer:'#07182c',exp:1.15,nuit:1}];
const HS=`float hSable(vec2 q){return -2.2+.10*sin(q.x*.31+q.y*.17)*sin(q.y*.23)-smoothstep(-31.,-46.,q.y+sin(q.x*.13)*1.6+sin(q.x*.047+1.)*2.)*2.6+smoothstep(7.5,16.,abs(q.x))*.8*(.6+.4*sin(q.y*.4+q.x))*smoothstep(-40.,-26.,q.y);}`;
const hs=(x,z)=>{const ss=(a,b,v)=>{const t=max(0,min(1,(v-a)/(b-a)));return t*t*(3-2*t)};return -2.2+.10*sin(x*.31+z*.17)*sin(z*.23)-ss(31,46,-(z+sin(x*.13)*1.6+sin(x*.047+1)*2))*2.6+ss(7.5,16,abs(x))*.8*(.6+.4*sin(z*.4+x))*ss(-40,-26,z)};
export async function creer(canvas,progres){
 const ren=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.5,900);sc.fog=new T.Fog('#fff',30,330);
 // ---- chargement avec avancement réel
 const fich=['modeles.json','modeles.bin','os.bin'],poids=[1e3,2.85e6,5.8e5],tot=4.6e6;let lu=0;const ajoute=n=>{lu+=n;progres(min(1,lu/tot))};
 const bin=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u);const rd=r.body.getReader(),c=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;c.push(value);n+=value.length;ajoute(value.length)}const o=new Uint8Array(n);let k=0;for(const x of c){o.set(x,k);k+=x.length}return o.buffer};
 const tl=new T.TextureLoader(),tex=(u,s,rx=1,ry=rx)=>new Promise((ok,ko)=>tl.load(u,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=min(8,ren.capabilities.getMaxAnisotropy());if(s)t.colorSpace=T.SRGBColorSpace;ajoute(1.4e5);ok(t)},undefined,ko));
 const[info,mb,ob,sa,saN,pi,piN,da,daN,meN,br]=await Promise.all([fetch(fich[0]).then(r=>r.json()),bin(fich[1]),bin(fich[2]),tex('sable.webp',1,1),tex('sable_n.webp'),tex('pierre.webp',1),tex('pierre_n.webp'),tex('dalle.webp',1),tex('dalle_n.webp'),tex('mer_n.webp'),tex('bruit.webp')]);
 const os=new T.DataTexture(new Float32Array(ob),info.rw*3,info.rows,T.RGBAFormat,T.FloatType);os.needsUpdate=true;
 // ---- géométries
 const geo={};for(const t of info.types){const g=new T.BufferGeometry(),ib=new T.InterleavedBuffer(new Float32Array(mb,t.o,t.v*8),8);const u8=new Uint8Array(mb,t.o,t.v*32),i8=new Int8Array(mb,t.o,t.v*32);g.setAttribute('position',new T.InterleavedBufferAttribute(ib,3,0));
  const sub=(A,src,of,n,norm)=>{const a=new A(t.v*4);for(let i=0;i<t.v;i++)for(let k=0;k<n;k++)a[i*4+k]=src[i*32+of+k];return new T.BufferAttribute(a,4,norm)};
  const no=new Int8Array(t.v*3);for(let i=0;i<t.v;i++)for(let k=0;k<3;k++)no[i*3+k]=i8[i*32+12+k];g.setAttribute('normal',new T.BufferAttribute(no,3,true));
  g.setAttribute('aCol',sub(Uint8Array,u8,16,3,true));g.setAttribute('aMat',sub(Uint8Array,u8,20,4,true));g.setAttribute('aI',sub(Uint8Array,u8,24,4,false));g.setAttribute('aW',sub(Uint8Array,u8,28,4,true));
  const io=t.o+t.v*32;g.setIndex(new T.BufferAttribute(t.v>65535?new Uint32Array(mb,io,t.i):new Uint16Array(mb,io,t.i),1));geo[t.n]=g}
 // ---- matière commune : os lus dans une texture, couleurs/rugosité/métal par sommet
 const U={uOs:{value:os},uBruit:{value:br}};
 const SK=`attribute vec4 aI;attribute vec4 aW;attribute vec4 aAnim;uniform highp sampler2D uOs;mat4 oM(float b,int y){int x=int(b+.5)*3;vec4 a=texelFetch(uOs,ivec2(x,y),0),c=texelFetch(uOs,ivec2(x+1,y),0),d=texelFetch(uOs,ivec2(x+2,y),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
 mat4 oR(int y){mat4 m=oM(aI.x,y)*aW.x;if(aW.y>0.)m+=oM(aI.y,y)*aW.y;if(aW.z>0.)m+=oM(aI.z,y)*aW.z;if(aW.w>0.)m+=oM(aI.w,y)*aW.w;return m;}\n`;
 const BM=`mat4 bm=oR(int(aAnim.x+.5));if(aAnim.z>.01)bm=bm*(1.-aAnim.z)+oR(int(aAnim.y+.5))*aAnim.z;`;
 const mat=new T.MeshStandardMaterial({side:T.DoubleSide,envMapIntensity:1});mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=SK+'attribute vec4 aCol;attribute vec4 aMat;attribute vec3 aTint;attribute vec3 aMet;varying vec3 vC;varying vec4 vM;varying vec3 vT;varying vec3 vMe;varying vec3 vRe;varying float vFl;\n'+s.vertexShader.replace('#include <beginnormal_vertex>',BM+'vec3 objectNormal=mat3(bm)*normal;').replace('#include <begin_vertex>','vec3 transformed=(bm*vec4(position,1.)).xyz;vC=pow(aCol.rgb,vec3(2.2));vM=aMat;vT=aTint;vMe=aMet;vRe=position;vFl=aAnim.w;');
  s.fragmentShader='uniform sampler2D uBruit;varying vec3 vC;varying vec4 vM;varying vec3 vT;varying vec3 vMe;varying vec3 vRe;varying float vFl;\n'+s.fragmentShader.replace('#include <color_fragment>',`vec3 b1=texture2D(uBruit,vRe.xy*1.7).rgb,b2=texture2D(uBruit,vRe.zy*1.7+.37).rgb,bb=(b1+b2)*.5;float fin=texture2D(uBruit,vRe.xy*9.+vRe.z*7.).g;
   vec3 k=vC*mix(vec3(1.),vT,vM.z)*mix(vec3(1.),vMe,vM.w);k*=mix(.72+.56*bb.r,.84+.32*bb.r,vM.y);k*=mix(.82+.36*fin,1.,vM.y);diffuseColor.rgb=k+vFl*vec3(1.,.75,.5)*.9;`).replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vM.x+(bb.g-.5)*.55+(fin-.5)*.15,.08,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vM.y;')};
 const prof=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});prof.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=SK+s.vertexShader.replace('#include <begin_vertex>',BM+'vec3 transformed=(bm*vec4(position,1.)).xyz;')};
 class Troupe{constructor(n,N,ombre=true){const g=geo[n].clone();this.a=new T.InstancedBufferAttribute(new Float32Array(N*4),4);this.t=new T.InstancedBufferAttribute(new Float32Array(N*3),3);this.m=new T.InstancedBufferAttribute(new Float32Array(N*3).fill(1),3);for(const x of[this.a,this.t,this.m])x.setUsage(T.DynamicDrawUsage);g.setAttribute('aAnim',this.a);g.setAttribute('aTint',this.t);g.setAttribute('aMet',this.m);this.o=new T.InstancedMesh(g,mat,N);this.o.customDepthMaterial=prof;this.o.castShadow=ombre;this.o.receiveShadow=true;this.o.frustumCulled=false;this.N=N;this.n=0;sc.add(this.o)}
  vide(){this.n=0}
  met(M,c,ph,{boucle=1,fl=0,l=1}={}){if(this.n>=this.N)return;const[s,F]=info.clips[c];let f=(boucle?((ph%1)+1)%1*F:min(.999,max(0,ph))*(F-1));const a=Math.floor(f),b=boucle?(a+1)%F:min(F-1,a+1);this.o.setMatrixAt(this.n,M);this.a.setXYZW(this.n,s+a,s+b,f-a,max(0,fl));const c0=TEINTE[min(8,l-1)],m=METAL[min(8,l-1)];this.t.setXYZ(this.n,c0.r,c0.g,c0.b);this.m.setXYZ(this.n,...m);this.n++}
  fin(){this.o.count=this.n;this.o.visible=this.n>0;this.o.instanceMatrix.needsUpdate=this.a.needsUpdate=this.t.needsUpdate=this.m.needsUpdate=true}}
 const Tr={leg:new Troupe('leg',46),bou:new Troupe('bou',40),cav:new Troupe('cav',40),bel:new Troupe('bel',8),boss:new Troupe('boss',2),arc:new Troupe('arc',15),lan:new Troupe('lan',15),ele:new Troupe('ele',22),arcH:new Troupe('arcH',2),lanH:new Troupe('lanH',2),eleH:new Troupe('eleH',1),fleche:new Troupe('fleche',60,false)};
 const m4=new T.Matrix4(),q4=new T.Quaternion(),eu=new T.Euler();const pose=(x,y,z,ry=0,s=1,rx=0,rz=0)=>m4.compose(V(x,y,z),q4.setFromEuler(eu.set(rx,ry,rz,'YXZ')),V(s,s,s));
 const fixe=(n,L,ombre=true)=>{const t=new Troupe(n,L.length,ombre);L.forEach(a=>t.met(pose(...a),'fixe',0));t.fin();return t};
 // ---- terrain
 const plan=(w,h,nx,nz,zc)=>{const g=new T.PlaneGeometry(w,h,nx,nz);g.rotateX(-PI/2);g.translate(0,0,zc);return g};
 {const g=plan(150,62,120,90,-27),P=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);P.setY(i,hs(x,z));uv.setXY(i,x/8,-z/8)}g.computeVertexNormals();
  const m=new T.MeshStandardMaterial({map:sa,normalMap:saN,normalScale:new T.Vector2(.9,.9),roughness:.97});m.onBeforeCompile=s=>{s.uniforms.uBruit=U.uBruit;s.uniforms.uT=Ut;s.vertexShader='varying vec3 vP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
   s.fragmentShader='varying vec3 vP;uniform sampler2D uBruit;uniform float uT;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>\nvec3 gm=texture2D(uBruit,vP.xz*.021).rgb;diffuseColor.rgb*=.80+.42*gm.b;diffuseColor.rgb*=mix(vec3(1.),vec3(1.04,.97,.88),gm.r);float hum=1.-smoothstep(-2.62,-2.28,vP.y+(gm.r-.5)*.25+.05*sin(uT*.55));diffuseColor.rgb*=mix(1.,.46,hum);`).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.97,.24,hum);')};
  const o=new T.Mesh(g,m);o.receiveShadow=true;sc.add(o)}
 // ---- mer
 const Ut={value:0},mer=new T.ShaderMaterial({transparent:true,fog:false,uniforms:{uT:Ut,uN:{value:meN},uB:U.uBruit,uMer:{value:new T.Color()},uBas:{value:new T.Color()},uHaut:{value:new T.Color()},uSol:{value:new T.Color()},uDir:{value:V(0,1,0)},uBrume:{value:new T.Color()}},
  vertexShader:`varying vec3 vP;uniform float uT;void main(){vec3 p=position;p.y+=.06*sin(p.x*.5+uT)+.05*sin(p.z*.7-uT*1.3)+.10*sin(uT*.55);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`varying vec3 vP;uniform float uT;uniform sampler2D uN,uB;uniform vec3 uMer,uBas,uHaut,uSol,uDir,uBrume;${HS}
  void main(){vec3 v=normalize(cameraPosition-vP);float d=length(cameraPosition-vP);vec3 a=texture2D(uN,vP.xz*.045+vec2(.006,.018)*uT).xyz*2.-1.,b=texture2D(uN,vP.zx*.11+vec2(.021,-.013)*uT).xyz*2.-1.,c=texture2D(uN,vP.xz*.012-vec2(.003,.006)*uT).xyz*2.-1.;
  vec2 s=(a.xy*.9+b.yx*.6+c.xy*.8)*mix(.34,.10,clamp(d/240.,0.,1.));vec3 n=normalize(vec3(s.x,1.,s.y));float pr=vP.y-hSable(vP.xz);if(vP.z>-30.)discard;
  float f=.02+.98*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 ciel=mix(uBas,uHaut,smoothstep(0.,.55,r.y));
  vec3 eau=mix(vec3(.16,.52,.50)*(uBas*.6+.25),uMer,smoothstep(.1,2.1,pr));eau*=.72+.5*max(dot(n,uDir),0.);vec3 col=mix(eau,ciel,f*.85);
  float sp=pow(max(dot(r,uDir),0.),220.)*3.+pow(max(dot(r,uDir),0.),24.)*.16;col+=uSol*sp;
  float e=texture2D(uB,vP.xz*.16+vec2(0.,uT*.03)).r*.6+texture2D(uB,vP.xz*.55-vec2(uT*.02,0.)).g*.4;float w=sin(pr*9.+uT*1.5+e*5.)*.5+.5;float mo=smoothstep(.34,.0,pr)*smoothstep(.38,.60,e+.16)+smoothstep(.95,.2,pr)*smoothstep(.72,.95,w)*smoothstep(.42,.6,e);
  col=mix(col,vec3(.95,.97,.96)*(uBas*.5+.5),clamp(mo,0.,1.)*.92);col=mix(col,uBrume,smoothstep(70.,420.,d)*.75);gl_FragColor=vec4(col,smoothstep(0.,.10,pr)*mix(.72,1.,smoothstep(.1,1.,pr)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`});{const o=new T.Mesh(plan(1400,620,140,120,-335),mer);o.position.y=0;o.geometry.translate(0,-2.55,0);o.renderOrder=1;o.frustumCulled=false;sc.add(o)}
 // ---- ciel
 const ciel=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{uT:Ut,uB:U.uBruit,uBas:mer.uniforms.uBas,uHaut:mer.uniforms.uHaut,uSol:mer.uniforms.uSol,uDir:mer.uniforms.uDir,uBrume:mer.uniforms.uBrume,uNuit:{value:0}},vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vD;uniform float uT,uNuit;uniform sampler2D uB;uniform vec3 uBas,uHaut,uSol,uDir,uBrume;void main(){vec3 d=normalize(vD);float h=max(d.y,0.);vec3 c=mix(uBas,uHaut,pow(smoothstep(0.,.75,h),.62));float s=max(dot(d,uDir),0.);c+=uSol*(pow(s,7.)*.28+pow(s,60.)*.5+smoothstep(.9993,.9997,s)*14.);
  vec2 q=d.xz/(d.y+.16);float n=texture2D(uB,q*.09+uT*.0007).r*.55+texture2D(uB,q*.23+uT*.0011).r*.3+texture2D(uB,q*.7).g*.15;float k=smoothstep(.50,.74,n)*smoothstep(.01,.16,d.y);vec3 nu=mix(uBas*1.05+uSol*.12,uHaut*.6+uBas*.35,smoothstep(.55,.85,n));nu+=uSol*pow(s,5.)*.5;c=mix(c,nu,k*mix(.85,.45,uNuit));
  if(uNuit>.5){vec2 g=floor(d.xz/(d.y+.3)*130.);float r=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453);c+=step(.9965,r)*h*(1.-k)*vec3(.9,.95,1.1);}
  if(d.y<0.)c=mix(c,uBrume*.55,smoothstep(0.,-.25,d.y));gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`});const dome=new T.Mesh(new T.SphereGeometry(700,32,20),ciel);dome.frustumCulled=false;dome.renderOrder=-1;sc.add(dome);
 // ---- Djebel Bou Kornine et sa double corne, de l'autre côté du golfe
 {const g=new T.PlaneGeometry(520,90,200,30);g.rotateX(-PI/2);const P=g.attributes.position;const pic=(x,z,c,h,w)=>h*Math.exp(-Math.pow(abs(x-c)/w,1.35))*Math.exp(-(z*z)/900);for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);let y=pic(x,z,-18,40,34)+pic(x,z,22,34,24)+pic(x,z,-120,16,70)+pic(x,z,130,18,80);y+=(sin(x*.21+z*.1)*sin(z*.17)+.5*sin(x*.53-z*.3)+.3*sin(x*1.1+z*.7))*y*.055;P.setXYZ(i,x,y-4,z)}g.computeVertexNormals();const o=new T.Mesh(g,new T.MeshStandardMaterial({color:'#6f7a63',roughness:1}));o.position.set(25,0,-330);sc.add(o)}
 // ---- rempart et terrasse
 const pierre=new T.MeshStandardMaterial({map:pi,normalMap:piN,normalScale:new T.Vector2(1.1,1.1),roughness:.9}),dalle=new T.MeshStandardMaterial({map:da,normalMap:daN,normalScale:new T.Vector2(1,1),roughness:.82});
 const bx=(w,h,d,x,y,z,m=pierre,k=3.4)=>{const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,n=g.attributes.normal,P=g.attributes.position;for(let i=0;i<u.count;i++){const X=P.getX(i)+x,Y=P.getY(i)+y,Z=P.getZ(i)+z;if(abs(n.getY(i))>.5)u.setXY(i,X/k,Z/k);else if(abs(n.getX(i))>.5)u.setXY(i,Z/k,Y/k);else u.setXY(i,X/k,Y/k)}const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;sc.add(o);return o};
 bx(60,3.0,9,0,-1.5,3.2,dalle,4.4);bx(60,3.2,.9,0,-1.5,-1.62);bx(60,.5,.5,0,.05,-1.62);for(let i=-13;i<=13;i++)if(i%1===0)bx(1.05,.62,.5,i*2.1,.6,-1.62);bx(60,.16,1.15,0,-.35,-1.66);
 for(const s of[1,-1]){bx(3.6,6.2,3.6,s*7.6,.2,-2.6);bx(4.0,.35,4.0,s*7.6,3.2,-2.6);for(let i=0;i<4;i++){const a=i*PI/2;for(let k=-1;k<=1;k++){const u=k*1.45,x=i%2?(i===1?1.75:-1.75):u,z=i%2?u:(i===0?1.75:-1.75);if(i%2&&abs(k)===1)continue;bx(.75,.7,.75,s*7.6+x,3.7,-2.6+z)}}}
 // cases de l'armée : incrustations de bronze dans le dallage
 const cases=[];{const g=new T.PlaneGeometry(1.48,1.74);g.rotateX(-PI/2);for(let i=0;i<15;i++){const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:0},uC:{value:new T.Color('#ffb648')}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;uniform float k;uniform vec3 uC;float bo(vec2 p,float r){vec2 q=abs(p)-.94+r;return length(max(q,0.))-r+min(max(q.x,q.y),0.);}void main(){float d=bo(u,.2);float l=smoothstep(.03,.0,abs(d+.05)-.012);float in_=smoothstep(.0,-.5,d);vec3 c=mix(vec3(.20,.09,.05),uC,clamp(k,0.,1.));float a=l*(.55+.45*k)+(d<-.05?.10+k*.30*(1.-in_*.6):0.);gl_FragColor=vec4(c*(1.+k),a);}`});const o=new T.Mesh(g,m);o.position.set(px(i%5),.012,ZR[i/5|0]);o.renderOrder=2;sc.add(o);cases.push(m)}}
 // bannières de Tanit
 const ban=[];{const c=document.createElement('canvas');c.width=128;c.height=256;const k=c.getContext('2d');k.fillStyle='#5d1242';k.fillRect(0,0,128,256);k.strokeStyle='#d8a548';k.lineWidth=6;k.strokeRect(9,9,110,238);k.fillStyle='#ecc06a';k.beginPath();k.arc(64,82,17,0,7);k.fill();k.fillRect(28,104,72,10);k.beginPath();k.moveTo(64,106);k.lineTo(98,178);k.lineTo(30,178);k.fill();k.beginPath();k.arc(64,212,10,0,PI);k.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.9});m.onBeforeCompile=s=>{s.uniforms.uT=Ut;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;float q=(.5-uv.y)+.5;transformed.z+=sin(uT*2.4+position.y*2.2+position.x*1.5+modelMatrix[3].x)*.13*q;transformed.x+=sin(uT*1.7+position.y*1.3)*.04*q;')};
  for(const[x,y,z,ry,s]of[[-7.6,1.3,-.74,0,1.1],[7.6,1.3,-.74,0,1.1],[-5.78,1.3,-2.6,PI/2,1],[5.78,1.3,-2.6,-PI/2,1]]){const o=new T.Mesh(new T.PlaneGeometry(1.3*s,2.6*s,8,14),m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=true;sc.add(o);ban.push(o)}}
 fixe('palmier',[[-8.2,-2.2,-9,.3,.95],[9.2,-2.0,-12.5,2,1.1],[-10.5,-1.8,-17,4,1.15],[-9.3,-1.9,-26,1,1],[12,-1.7,-22,3,1.2],[10,-1.9,-29,5,.95],[14.5,-1.6,-15,1.2,1.2],[-14.5,-1.6,-12,2.2,1.25]]);
 fixe('rocher',[[-8.4,-2.2,-13,0,1.1],[-9.6,-2.1,-14.2,2,.7],[8.6,-2.1,-18,1,1.3],[9.9,-2.1,-19.6,3,.8],[-11,-2.3,-34,1,1.9],[-14,-2.6,-37,4,2.6],[13,-2.5,-36,2,2.3],[10.5,-2.6,-38,0,1.3],[-7.4,-2.25,-21,5,.45],[7.5,-2.25,-26,1,.5],[18,-2.4,-30,1,3]]);
 const bras=[[-4.85,0,-1.02],[4.85,0,-1.02],[-4.95,0,5.0],[4.95,0,5.0]];fixe('brasero',bras.map((b,i)=>[...b,i,.92]));
 fixe('jarre',[[-5.5,0,1.0,0,.95],[-5.9,0,1.6,1,.8],[5.6,0,1.9,0,1],[5.95,0,1.2,2,.75],[-5.6,0,3.0,2,.7]]);
 const nav=[[-11,-2.75,-58,2.75],[5,-2.75,-66,3.3],[19,-2.75,-56,3.7],[-27,-2.75,-84,2.9],[34,-2.75,-98,3.2]],flotte=new Troupe('navire',5,false);
 // épaves et pieux sur la plage
 {const g=new T.ConeGeometry(.09,1.5,6),m=new T.MeshStandardMaterial({color:'#4a2f1a',roughness:.95}),L=[];for(const s of[1,-1])for(let i=0;i<5;i++)L.push([s*(5.9+R()*1.3),-9-i*4.6-R()*1.5]);const o=new T.InstancedMesh(g,m,L.length*2);let n=0;for(const[x,z]of L)for(const k of[1,-1])o.setMatrixAt(n++,pose(x+k*.18,hs(x,z)+.42,z,R()*.4,1,.1,k*.55));o.castShadow=o.receiveShadow=true;sc.add(o)}
 // ---- lumières
 const sol=new T.DirectionalLight('#fff',4);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);sol.shadow.bias=-.0004;sol.shadow.normalBias=.03;Object.assign(sol.shadow.camera,{left:-13,right:13,top:17,bottom:-17,near:1,far:90});sc.add(sol,sol.target);
 const hemi=new T.HemisphereLight('#fff','#a07a50',.5);sc.add(hemi);const feux=[0,1].map(i=>{const l=new T.PointLight('#ff8a3a',0,13,1.8);l.position.set(i?4.6:-4.6,1.9,-.6);sc.add(l);return l});
 const pm=new T.PMREMGenerator(ren);let env=null,A=AMB[0],nuit=0;
 function ambiance(i){A=AMB[i];nuit=A.nuit||0;const u=mer.uniforms;u.uMer.value.set(A.mer);u.uBas.value.set(A.bas);u.uHaut.value.set(A.haut);u.uSol.value.set(A.soleil);u.uDir.value.set(...A.dir).normalize();u.uBrume.value.set(A.brume);ciel.uniforms.uNuit.value=nuit;sc.fog.color.set(A.brume);sol.color.set(A.soleil);sol.intensity=A.is;hemi.color.set(A.bas);hemi.intensity=nuit?.9:.55;ren.toneMappingExposure=A.exp;
  const s2=new T.Scene();s2.add(dome.clone());const tm=ren.toneMapping;ren.toneMapping=T.NoToneMapping;const e=pm.fromScene(s2,.02,1,1000);ren.toneMapping=tm;if(env)env.dispose();env=e;sc.environment=e.texture;sc.environmentIntensity=A.ie;ren.shadowMap.needsUpdate=true}
 // ---- particules
 class Part{constructor(N,add){this.N=N;this.L=[];const g=this.g=new T.BufferGeometry();this.p=new T.BufferAttribute(new Float32Array(N*3),3);this.c=new T.BufferAttribute(new Float32Array(N*4),4);this.s=new T.BufferAttribute(new Float32Array(N*2),2);g.setAttribute('position',this.p);g.setAttribute('aC',this.c);g.setAttribute('aS',this.s);this.u={uH:{value:800},uB:U.uBruit};const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,uniforms:this.u,vertexShader:'attribute vec4 aC;attribute vec2 aS;varying vec4 c;varying float g;uniform float uH;void main(){c=aC;g=aS.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(240.,aS.x*uH/-m.z);}',
   fragmentShader:`varying vec4 c;varying float g;uniform sampler2D uB;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;float n=texture2D(uB,gl_PointCoord*.35+g).r;float a=${add?'pow(max(0.,1.-d),1.6)*(.5+n)':'smoothstep(1.,.25,d+(n-.5)*1.1)'};gl_FragColor=vec4(c.rgb,c.a*a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`});const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=add?6:5;sc.add(o)}
  jet(x,y,z,o){if(this.L.length>=this.N)this.L.shift();this.L.push({x,y,z,vx:0,vy:0,vz:0,g:0,t:0,d:1,s0:.3,s1:.6,c:[1,1,1],a:1,fr:0,r:R(),...o})}
  maj(dt){let n=0;this.L=this.L.filter(q=>(q.t+=dt/q.d)<1);for(const q of this.L){q.vy-=q.g*dt;const f=Math.exp(-q.fr*dt);q.vx*=f;q.vz*=f;q.vy*=f;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.sol&&q.y<YB+.05){q.y=YB+.05;q.vx*=.5;q.vz*=.5;q.vy=0}this.p.setXYZ(n,q.x,q.y,q.z);this.c.setXYZW(n,...q.c,q.a*(q.t<.12?q.t/.12:1)*(1-q.t)**.8);this.s.setXY(n,q.s0+(q.s1-q.s0)*q.t,q.r);n++}this.g.setDrawRange(0,n);this.p.needsUpdate=this.c.needsUpdate=this.s.needsUpdate=true}}
 const pou=new Part(420,false),fe=new Part(360,true);const cs=()=>{const s=nuit?.22:.95;return[.72*s,.56*s,.38*s]};
 const poussiere=(x,y,z,n,f=1)=>{for(let i=0;i<n;i++){const a=R()*6.28,v=(.4+R()*1.2)*f;pou.jet(x+cos(a)*.15*f,y+.1,z+sin(a)*.15*f,{vx:cos(a)*v,vy:(.3+R()*.8)*f,vz:sin(a)*v,fr:1.8,g:.3,d:.7+R()*.7,s0:.35*f,s1:1.5*f,c:cs(),a:.42})}};
 const etinc=(x,y,z,n,c=[1,.62,.2],f=1)=>{for(let i=0;i<n;i++){const a=R()*6.28,v=(1+R()*3)*f;fe.jet(x,y,z,{vx:cos(a)*v,vy:1+R()*3*f,vz:sin(a)*v,g:7,d:.35+R()*.4,s0:.13,s1:.03,c,a:2})}};
 const ondes=[];{const g=new T.RingGeometry(.82,1,48);g.rotateX(-PI/2);for(let i=0;i<8;i++){const o=new T.Mesh(g,new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#ffcf87'}));o.visible=false;o.renderOrder=4;sc.add(o);ondes.push({o,t:9})}}const onde=(x,y,z,r,c='#ffcf87',d=.5)=>{const w=ondes.sort((a,b)=>b.t-a.t)[0];w.t=0;w.r=r;w.d=d;w.o.position.set(x,y,z);w.o.material.color.set(c)};
 const morts=[];let secousse=0,camM=0,qual=2,tp=0;
 // ---- caméra
 const camPos=V(0,13.6,17.6),camVis=V(0,-1.5,-6.8);let W=1,H=1,mode='menu',ouv=0;
 function taille(w,h){W=w;H=h;const d=min([1,1.35,2][qual],devicePixelRatio||1);ren.setPixelRatio(d);ren.setSize(w,h,false);cam.aspect=w/h;pou.u.uH.value=fe.u.uH.value=h*d*1.15;cadrer()}
 function cadrer(){if(mode==='menu'){cam.fov=46;cam.setViewOffset(W,H,0,H*.205,W,H)}else{cam.clearViewOffset();const a=W/H,zz=ZR[2]+.95,d=Math.hypot(camPos.y,camPos.z-zz);const th=max(4.05/d/a*1.04,.36);cam.fov=2*Math.atan(th)*180/PI;const bas_=1-150/H,pi_=Math.atan2(camPos.y,camPos.z-zz)-Math.atan((2*bas_-1)*th);camVis.set(0,camPos.y-20*Math.tan(pi_),camPos.z-20)}cam.updateProjectionMatrix()}
 const proj=(x,y,z)=>{const v=V(x,y,z).project(cam);return[(v.x*.5+.5)*W,(-v.y*.5+.5)*H,v.z]};
 const ray=new T.Raycaster(),plT=new T.Plane(V(0,1,0),0);const sol_=(sx,sy,h=0)=>{ray.setFromCamera(new T.Vector2(sx/W*2-1,1-sy/H*2),cam);plT.constant=-h;const o=V(0,0,0);return ray.ray.intersectPlane(plT,o)?o:null};
 const ressort=u=>u.n>0?1+.35*sin(min(1,u.n)*PI)*u.n:1;
 const dessineU=(tr,u,M,t,act)=>{const FC=[.8,1.3,2.2][u.f];let c,ph,bo=1;if(u.f===0){if(act&&u.tir<1.1){const q=u.tir/FC;c='aTir';bo=0;ph=u.tir<.18?.72+u.tir/.18*.28:min(.7,(q-.22)/.74*.7)}else{c='aIdle';ph=t*.4+u.id*.37}}
  else if(u.f===1){if(u.tir<.75){c='lCoup';bo=0;ph=.32+u.tir/.75*.68}else{c='lIdle';ph=t*.4+u.id*.37}}else{if(u.tir<1.1){c='eCoup';bo=0;ph=.42+u.tir/1.1*.58}else{c='eIdle';ph=t*.3+u.id*.41}}tr.met(M,c,ph,{boucle:bo,l:u.l,fl:u.n>0?u.n*.35:0})};
 const S0=u=>(u.f===2?.72:1)*(1+min(.16,(u.l-1)*.025));
 function dessiner(G,drag,t,dt,horsPause){
  Ut.value=t;for(const k in Tr)Tr[k].vide();tp+=dt;
  // bateaux
  flotte.vide();nav.forEach(([x,y,z,ry],i)=>flotte.met(pose(x,y+.16*sin(t*.8+i*2),z,ry,1.25,.03*sin(t*.6+i),.05*sin(t*.7+i*1.4)),'fixe',0));flotte.fin();
  if(tp>.045&&horsPause){tp=0;for(const[x,,z]of bras){fe.jet(x+(R()-.5)*.24,1.28,z+(R()-.5)*.24,{vy:1.3+R()*.9,vx:.15*sin(t*3),d:.5+R()*.35,s0:.62,s1:.12,c:[1.5,.48,.10],a:.75});if(R()<.16)fe.jet(x,1.4,z,{vy:1.8+R(),vx:(R()-.5),vz:(R()-.5),d:1.2,s0:.06,s1:.03,c:[1.6,.7,.2],a:1.6})}}
  for(const[i,l]of feux.entries())l.intensity=(nuit?34:5)*(.85+.15*sin(t*11+i)+.1*sin(t*23+i*2));
  if(mode==='menu'||!G){const s=sin(t*.16);cam.position.set(-.5+s*.8,-.70+.08*sin(t*.3),-2.5);cam.lookAt(.05,-.55,-14);const y=hs(0,-12.4);
   Tr.eleH.met(pose(.15,y,-12.9,.28+.04*s,1.0),t%9<1.6?'eCoup':'eIdle',t%9<1.6?(t%9)/1.6:t*.3,{l:4,boucle:t%9<1.6?0:1});Tr.lanH.met(pose(1.22,hs(1.2,-10.2),-10.4,-.3),'lIdle',t*.4,{l:3});Tr.arcH.met(pose(-1.12,hs(-1.1,-10.0),-10.2,.6),'aIdle',t*.38,{l:1});sol.target.position.set(0,-1,-12)}
  else{
   ouv=min(1,ouv+dt*.55);const o=1-Math.pow(1-ouv,3),sx=secousse*(sin(t*71)*.5),sy=secousse*sin(t*57)*.5;secousse*=Math.exp(-dt*7);cam.position.set(camPos.x+sx+(1-o)*5,camPos.y+sy-(1-o)*4,camPos.z-(1-o)*3);cam.lookAt(camVis.x+sx*.5,camVis.y+sy*.5,camVis.z-(1-o)*12);sol.target.position.set(0,-1,-8);
   const gagne=G.fin==='gagne';
   G.grid.forEach((u,i)=>{if(!u||drag&&drag.i===i)return;const M=pose(px(i%5),0,ZR[i/5|0],gagne?PI+.3*sin(i):PI,S0(u)*ressort(u));if(gagne&&u.f<2)Tr[u.f?'lan':'arc'].met(M,'win',t*.9+i*.17,{l:u.l});else dessineU(Tr[['arc','lan','ele'][u.f]],u,M,t,G.act)});
   if(drag&&G.grid[drag.i]){const u=G.grid[drag.i];Tr[['arc','lan','ele'][u.f]].met(pose(drag.x,.55,drag.z,PI,S0(u)*1.12,-.08),['aIdle','lIdle','eIdle'][u.f],t*.6,{l:u.l})}
   for(const e of G.en){const s=ENNs[e.t],x=px(e.x),z=pz(e.p),y=hs(x,z),at=e.p>=.97-(e.id%3)*.035&&e.sur>0;const k=e.t==='cav'?'cav':e.t;let c,ph;const D=(Z1-Z0);if(at){c=e.t==='cav'?'cAtk':e.t==='bel'?'bCoup':'rAtk';ph=t*(e.t==='bel'?.55:.95)+e.ph}else{c=e.t==='cav'?'cCourse':e.t==='bel'?'bMarche':'rWalk';ph=e.p*D/(e.t==='cav'?3.9:e.t==='bel'?2.1:1.42*s)+e.ph}
    Tr[k].met(pose(x,y,z,.10*sin(e.ph*40),s),c,ph,{fl:e.fl>0?e.fl*.5:0});
    if(horsPause){e.pou=(e.pou||0)+dt;if(e.pou>(e.t==='cav'?.1:.38)&&!at){e.pou=0;pou.jet(x+(R()-.5)*.3,y+.08,z-.25,{vx:(R()-.5)*.5,vy:.35,vz:-.5,fr:1.5,d:.9,s0:.25,s1:e.t==='cav'?1.5:.9,c:cs(),a:e.t==='cav'?.34:.2})}if(at&&R()<dt*3)etinc(x,y+.9,z+.7,2,[1,.8,.5],.5)}}
   for(const p of G.proj){const A_=[px(p.i%5),1.5,ZR[p.i/5|0]-.6],x=px(p.e.x),z=pz(p.e.p),B=[x,hs(x,z)+1.15,z],u=p.t,h=1.6+abs(B[2]-A_[2])*.07,f=(u)=>V(A_[0]+(B[0]-A_[0])*u,A_[1]+(B[1]-A_[1])*u+h*4*u*(1-u),A_[2]+(B[2]-A_[2])*u),a=f(u),b=f(min(1.05,u+.03)),d=b.sub(a).normalize();q4.setFromUnitVectors(V(0,0,1),d);Tr.fleche.met(m4.compose(a,q4,V(1.25,1.25,1.25)),'fixe',0);if(horsPause&&p.crit)fe.jet(a.x,a.y,a.z,{d:.3,s0:.35,s1:.05,c:[1.4,.5,.1],a:1})}
   if(G.ruee>0){for(let i=0;i<5;i++){const pp=G.rp-(i%2)*.05;if(pp<-.15||pp>1.02)continue;const x=px(i),z=pz(pp);Tr.ele.met(pose(x,hs(x,z),z,PI,.95),'eCourse',t*1.5+i*.23,{l:4});if(horsPause&&R()<.55)poussiere(x,hs(x,z),z+1.2,1,1.5)}secousse=max(secousse,.14)}
  }
  for(const d of morts){d.t+=dt;const q=min(1,d.t/.55),f=q*q*(3-2*q),s=ENNs[d.e.t];if(d.e.t==='bel'){const y=hs(d.x,d.z);Tr.bel.met(pose(d.x,y-max(0,d.t-.3)*.9,d.z,.15*f,1,.25*f,.3*f),'bCoup',0,{})}else{const y=hs(d.x,d.z)+.30*sin(min(1,q)*PI)*(1-q*.3)-max(0,d.t-1.1)*.7;Tr[d.e.t].met(pose(d.x+d.vx*f*.4,y+(d.e.t==='cav'?.25*f:.14*f),d.z-f*(d.e.t==='cav'?.2:.9),d.r*f,s,d.e.t==='cav'?0:-1.5*f,d.e.t==='cav'?1.35*f*d.s:0),d.e.t==='cav'?'cCourse':'rWalk',d.ph,{fl:max(0,.5-d.t*3)})}
   if(!d.pf&&d.t>.45){d.pf=1;poussiere(d.x,hs(d.x,d.z),d.z-.7,d.e.t==='bel'||d.e.t==='boss'?16:5,d.e.t==='bel'||d.e.t==='boss'?1.6:.9)}}
  for(let i=morts.length-1;i>=0;i--)if(morts[i].t>1.9)morts.splice(i,1);
  for(const k in Tr)Tr[k].fin();
  for(const w of ondes){w.t+=dt/(w.d||.5);w.o.visible=w.t<1;if(w.t<1){const s=w.r*(1-Math.pow(1-w.t,2));w.o.scale.set(s,1,s);w.o.material.opacity=(1-w.t)*.75}}
  if(horsPause){pou.maj(dt);fe.maj(dt)}
  const u=mer.uniforms.uDir.value;sol.position.copy(sol.target.position).addScaledVector(u,45);sol.target.updateMatrixWorld();dome.position.copy(cam.position);ren.render(sc,cam)}
 const ENNs={leg:1.04,cav:1,bou:1.1,bel:1.12,boss:1.5};
 return{dessiner,taille,ambiance,proj,sol:sol_,hs,cases,poussiere,etinc,onde,secoue:x=>secousse=max(secousse,x),ren,
  mode(m){mode=m;ouv=0;cadrer();morts.length=0;for(const k of cases)k.uniforms.k.value=0},
  mort(e,x,p){const X=px(x);if(morts.length<26)morts.push({e,x:X,z:pz(p),t:0,vx:(R()-.5),r:(R()-.5)*1.2,s:R()<.5?1:-1,ph:R()})},
  get qualite(){return qual},set qualite(q){qual=q;sol.shadow.mapSize.set([1024,1024,2048][q],[1024,1024,2048][q]);if(sol.shadow.map){sol.shadow.map.dispose();sol.shadow.map=null}ren.shadowMap.type=q?T.PCFSoftShadowMap:T.PCFShadowMap;taille(W,H)},
  haut:{leg:2.15,cav:3.0,bou:2.3,bel:2.5,boss:3.3}};
}
