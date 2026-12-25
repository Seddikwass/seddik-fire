
/* ---------- Sauvegarde ---------- */
const KEY='ejri1';let S={dt:0,best:0,har:3,own:['seddik'],v:3,sel:'seddik',up:{magnet:0,x2:0,shoes:0,carpet:0},set:0,prog:[0,0,0],day:'',streak:0,mute:false,q:'auto',lv:null,sc:0,seen:0,stars:{},unl:1,ws:0,pr:{},lang:''};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
{const M={salah:'arafet',zohra:'molka',faris:'haroun',ali:'skander'};S.own=[...new Set(['seddik',...S.own.map(x=>M[x]||x).filter(x=>x!='joud')])];S.sel=M[S.sel]||S.sel;if(S.sel=='joud')S.sel='seddik';}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const nf=n=>Math.floor(n).toLocaleString('fr-FR');
const mult=()=>1+Math.min(29,S.set);
const RANKS=['Weld el houma','Coureur du souk','Terreur des louages','Maître de la médina','Lion de l’Atlas','Aigle de Carthage','Légende de Tunisie'];
const rank=()=>RANKS[Math.min(RANKS.length-1,S.set/3|0)];
const MT={coins:n=>tr('g_co',nf(n)),jumps:n=>tr('g_ju',n),rolls:n=>tr('g_sl',n),dist:n=>tr('g_di',nf(n)),pows:n=>tr('g_po',n),roofs:n=>tr('g_ro',nf(n)),score:n=>tr('g_sc',nf(n)),zones:n=>tr('g_re',n),har:n=>tr('g_tu',n)};
function missions(k=S.set){const T=Object.keys(MT),base={coins:120,jumps:20,rolls:15,dist:1500,pows:4,roofs:200,score:4000,zones:2,har:1},g=1+k*.45;return[0,1,2].map(i=>{const t=T[(k*3+i*(1+(k%2)*3)+(k/3|0))%9];const used=T[(k*3+i)%9];const ty=used;let n=base[ty]*g;if(ty=='score')n*=1+k*.5;n=n>100?Math.round(n/50)*50:Math.ceil(n);return{ty,n}})}
function track_(ty,v,abs){if(!v)return;missions().forEach((m,i)=>{if(m.ty!==ty||S.prog[i]>=m.n)return;S.prog[i]=abs?Math.max(S.prog[i],v):S.prog[i]+v;if(S.prog[i]>=m.n){toast(tr('mdone'));sfx('win')}})}
function claimSet(){const ms=missions();if(ms.every((m,i)=>S.prog[i]>=m.n)){S.set++;S.prog=[0,0,0];const r=300+S.set*100;S.dt+=r;save();return r}return 0}

/* ---------- Son : tout est synthétisé ---------- */
let AC,master,mus,nbuf,mt0=0,mstep=0,mtimer;
function audio(){if(AC){AC.resume?.();return}try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 master=AC.createGain();master.gain.value=S.mute?0:.8;const c=AC.createDynamicsCompressor();master.connect(c).connect(AC.destination);mus=AC.createGain();mus.gain.value=.5;mus.connect(master);
 nbuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;mt0=AC.currentTime+.1;mtimer=setInterval(sched,60)}
function env(g,t,a,p,d){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function osc(type,f0,f1,t,d,v,out=master,flt){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+d);env(g,t,.006,v,d);let n=o;if(flt){const f=AC.createBiquadFilter();f.type=flt[0];f.frequency.value=flt[1];f.Q.value=flt[2]||1;o.connect(f);n=f}n.connect(g).connect(out);o.start(t);o.stop(t+d+.05);return o}
function noise(t,d,v,type,f,q=1,out=master,f1){const s=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter();s.buffer=nbuf;b.type=type;b.frequency.setValueAtTime(f,t);if(f1)b.frequency.exponentialRampToValueAtTime(f1,t+d);b.Q.value=q;env(g,t,.003,v,d);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*.5,d+.1)}
// phrase originale en mode hijaz (ré), 64 doubles-croches
const HZ=[0,1,4,5,7,8,10,12,13],MEL=[4,-1,4,5,4,3,2,-1, 3,-1,2,1,2,-1,0,-1, 0,1,2,3,4,-1,5,4, 3,2,3,-1,2,-1,-1,-1, 7,-1,7,6,5,4,5,-1, 4,-1,3,2,3,-1,4,-1, 2,3,2,1,0,-1,1,2, 1,-1,0,-1,0,-1,-1,-1];
const DRB='D.TkT.DkD.T.TkTk'; const BS=[0,0,0,5,0,0,-2,-4];
function sched(){if(!AC||AC.state!=='running'||G.st=='pause')return;const bpm=G.st=='run'?(G.sprint?146:112+Math.min(28,(G.sp-13)*1.7)):96,st=60/bpm/4;if(mt0<AC.currentTime-.3)mt0=AC.currentTime+.05;
 while(mt0<AC.currentTime+.16){const i=mstep%16,bar=(mstep/16|0),t=mt0;const h=DRB[i];
  if(h=='D')osc('sine',150,62,t,.2,.75,mus),noise(t,.03,.2,'lowpass',900,1,mus);if(h=='T')noise(t,.07,.42,'bandpass',2300,2.2,mus),osc('triangle',420,300,t,.06,.2,mus);if(h=='k')noise(t,.035,.2,'bandpass',3400,3,mus);
  if(i%2==0)noise(t,.03,.06,'highpass',8000,1,mus);if(i%4==2&&bar%2)noise(t,.09,.09,'highpass',6500,1,mus);
  if(i%4==0||i==6||i==14){const n=38+BS[(mstep/16|0)%8];osc('triangle',440*2**((n-69)/12),440*2**((n-69)/12),t,.2,.42,mus,['lowpass',520])}
  if((bar>>2)%3!=2||G.st!='run'){const m=MEL[(mstep>>1)%64];if(mstep%2==0&&m>=0){const f=440*2**((62+HZ[m]-69)/12);const o=osc('sawtooth',f,f,t,st*2.1,.1,mus,['bandpass',1500,1.1]);o.detune.setValueAtTime(-35,t);o.detune.linearRampToValueAtTime(0,t+.05);osc('square',f*1.004,f*1.004,t,st*2,.035,mus,['bandpass',2100,2])}}
  else if(i%8==0)osc('sawtooth',146.8,146.8,t,st*7,.05,mus,['bandpass',900,1]);
  mstep++;mt0+=st}}
let cn=0,ct=0;
function sfx(k){if(!AC||S.mute)return;const t=AC.currentTime;
 if(k=='coin'){cn=t-ct<.35?Math.min(cn+1,12):0;ct=t;const f=880*2**(HZ[cn%7]/12)*(cn>6?2:1);osc('sine',f,f,t,.12,.14);osc('sine',f*2,f*2,t+.03,.14,.09)}
 if(k=='jump')osc('sine',260,620,t,.2,.18),noise(t,.18,.08,'bandpass',700,1,master,1800);if(k=='roll')noise(t,.32,.17,'bandpass',1500,1,master,350);if(k=='lane')noise(t,.1,.06,'bandpass',1200,1,master,2200);if(k=='land')osc('sine',130,60,t,.1,.25);
 if(k=='hit')osc('square',170,50,t,.35,.3),noise(t,.4,.5,'lowpass',1400,1,master,200);if(k=='bump')osc('sine',160,70,t,.15,.4),noise(t,.1,.25,'lowpass',900);
 if(k=='pow')[0,4,7,12].forEach((n,i)=>osc('triangle',440*2**(n/12),440*2**(n/12),t+i*.06,.22,.2));if(k=='win')[0,5,7,12,17].forEach((n,i)=>osc('triangle',523*2**(n/12),523*2**(n/12),t+i*.09,.3,.18));
 if(k=='baa'){for(let i=0;i<9;i++)osc('sawtooth',330+(i%2)*46,300+(i%2)*40,t+i*.065,.075,.24*(1-i/12),master,['bandpass',1150,1.4])}
 if(k=='heart'){osc('sine',72,44,t,.13,.5);osc('sine',64,40,t+.17,.15,.38)}if(k=='horn')for(const f of[392,494])osc('sawtooth',f,f,t,.4,.06,master,['lowpass',1500]);if(k=='ui')osc('sine',620,760,t,.07,.12);if(k=='fire')noise(t,.9,.35,'bandpass',300,1,master,2400),osc('sawtooth',90,420,t,.7,.14,master,['lowpass',1300])}

/* ---------- Rendu ---------- */
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{ return color; \}/,`vec3 CustomToneMapping(vec3 color){vec3 c=ACESFilmicToneMapping(color);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.1);c=pow(max(c,0.),vec3(.4545));c=mix(c,c*c*(3.-2.*c),.3);c+=mix(vec3(-.010,.0,.016),vec3(.016,.006,-.014),smoothstep(.15,.8,l));return pow(clamp(c,0.,1.),vec3(2.2));}`);
/* Ombres de contact calculées à l'écran (qualité Max) */
class AOPass extends Pass{constructor(s,c){super();this.s=s;this.c=c;this.rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});this.rt.depthTexture=new THREE.DepthTexture(4,4);this.q=new FullScreenQuad(this.m=new THREE.ShaderMaterial({uniforms:{c:{value:this.rt.texture},d:{value:this.rt.depthTexture},px:{value:new THREE.Vector2()},nf:{value:new THREE.Vector2(.1,400)},pr:{value:1},as:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v;uniform sampler2D c,d;uniform vec2 px,nf;uniform float pr,as;float Z(vec2 u){float z=texture2D(d,u).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
 vec3 P(vec2 u){float z=Z(u);return vec3((u*2.-1.)*vec2(as,1.)*z/pr,-z);}
 void main(){vec4 k=texture2D(c,v);float z=Z(v);float ao=0.;if(z<70.){vec3 p=P(v),a=P(v+vec2(px.x,0.))-p,a2=p-P(v-vec2(px.x,0.)),b=P(v+vec2(0.,px.y))-p,b2=p-P(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(a2.z)?a:a2,abs(b.z)<abs(b2.z)?b:b2));
  float r0=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))*6.283;float R=.55*pr/z*.5;R=clamp(R,px.y*3.,.09);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;float an=r0+float(i)*2.4;vec2 o=vec2(cos(an)/as,sin(an))*R*sqrt(f);vec3 q=P(v+o)-p;float l=length(q);ao+=max(0.,dot(n,q)/(l+1e-3)-.12)*smoothstep(1.1,.15,l);}ao=clamp(ao/12.*2.1,0.,.8)*smoothstep(70.,35.,z);}
  gl_FragColor=vec4(k.rgb*mix(vec3(1.),vec3(.32,.30,.34),ao),k.a);}`}))}
 setSize(w,h){this.rt.setSize(w,h);this.m.uniforms.px.value.set(1/w,1/h)}
 render(r,w){r.setRenderTarget(this.rt);r.clear();r.render(this.s,this.c);const u=this.m.uniforms;u.pr.value=this.c.projectionMatrix.elements[5];u.as.value=this.c.aspect;r.setRenderTarget(this.renderToScreen?null:w);this.q.render(r)}}
/* Étalonnage type caméra : netteté, contraste, grain, vignettage */
const GRADE={uniforms:{tDiffuse:{value:null},px:{value:new THREE.Vector2(1/800,1/800)},t:{value:0},su:{value:new THREE.Vector3(.5,.5,0)},sv:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform vec2 px;uniform float t,sv;uniform vec3 su;void main(){vec2 q=v-.5;float r=dot(q,q);vec3 c=texture2D(tDiffuse,v).rgb;float nz=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);float bl=sv*smoothstep(.09,.42,r);if(bl>.02){vec3 a=c;for(int i=1;i<6;i++)a+=texture2D(tDiffuse,v-q*bl*(float(i)+nz-.5)*.0058).rgb;c=a/6.;}
 if(su.z>.01){vec2 st=(su.xy-v)*.62/18.;vec2 u=v+st*nz;float w=1.;vec3 a=vec3(0.);for(int i=0;i<18;i++){vec3 s=texture2D(tDiffuse,clamp(u,0.,1.)).rgb;a+=max(s-.72,0.)*w;w*=.93;u+=st;}c+=a*vec3(1.,.86,.66)*su.z*.13;}
c.r=mix(c.r,texture2D(tDiffuse,v+q*r*.0022).r,.7*(1.-min(1.,bl*6.)));c.b=mix(c.b,texture2D(tDiffuse,v-q*r*.0022).b,.7*(1.-min(1.,bl*6.)));
 vec3 b=(texture2D(tDiffuse,v+vec2(px.x,0.)).rgb+texture2D(tDiffuse,v-vec2(px.x,0.)).rgb+texture2D(tDiffuse,v+vec2(0.,px.y)).rgb+texture2D(tDiffuse,v-vec2(0.,px.y)).rgb)*.25;c+=clamp((c-b)*.55,-.08,.08)*(1.-min(1.,bl*6.))*step(su.z,9.);
 float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.07);c=mix(c,c*c*(3.-2.*c),.22);c+=mix(vec3(-.008,.0,.014),vec3(.014,.006,-.012),smoothstep(.15,.8,l));c+=(fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;gl_FragColor=vec4(c,1.);}`};let grade;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let lampL,ren,scene,cam,sun,hemi,sky,comp,bloom,world,Q=2,envT;
const SKYU={top:{value:new THREE.Color()},mid:{value:new THREE.Color()},low:{value:new THREE.Color()},fogc:{value:new THREE.Color()},sc:{value:new THREE.Color()},sd:{value:new V3()},t:{value:0},hill:{value:.5},sea:{value:0},pA:{value:null},pB:{value:null},pm:{value:0},ra:{value:0},rb:{value:0},ta:{value:new THREE.Color(1,1,1)},tb:{value:new THREE.Color(1,1,1)},night:{value:0},dune:{value:0}};
function initGL(){
 ren=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});ren.shadowMap.enabled=true;ren.shadowMap.type=mob?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=.86;ren.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||a.z-b.z||a.material.id-b.material.id||a.id-b.id);
 scene=new THREE.Scene();scene.fog=new THREE.Fog(0xffffff,48,mob?138:172);cam=new THREE.PerspectiveCamera(62,1,.1,400);world=new THREE.Group();scene.add(world);
 hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1);sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(mob?1024:3072,mob?1024:3072);const c=sun.shadow.camera;c.left=-22;c.right=22;c.top=30;c.bottom=-26;if(mob){c.left=-15;c.right=15;c.top=22;c.bottom=-15}c.near=1;c.far=130;sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sun.target.position.set(0,0,-17);lampL=new THREE.PointLight('#ffb266',0,26,1.4);lampL.position.set(0,5,-7);scene.add(hemi,sun,sun.target);if(!mob)scene.add(lampL);
 sky=new THREE.Mesh(new THREE.SphereGeometry(300,40,24),new THREE.ShaderMaterial({side:1,depthWrite:false,glslVersion:null,depthTest:true,fog:false,uniforms:SKYU,vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;gl_Position.z*=.999995;}',
 fragmentShader:`varying vec3 d;uniform vec3 top,mid,low,fogc,sc,sd;uniform float t,hill,sea,night,dune,pm,ra,rb;uniform sampler2D pA,pB;uniform vec3 ta,tb;
 vec3 ph(sampler2D s,float r,vec3 k,vec3 v,float e){vec2 u=vec2(fract(atan(v.x,-v.z)/6.28318+r),1.-(1.5708-asin(clamp(v.y+.06,-1.,1.)))/1.6336);vec3 c=textureLod(s,vec2(u.x,clamp(u.y,.005,.998)),0.).rgb;c=c/(1.02-.62*c);return c*k;}
 float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}
 void main(){vec3 v=normalize(d);float e=v.y+.115;vec3 c=mix(low,mid,smoothstep(0.,.24,e));c=mix(c,top,smoothstep(.18,.75,e));
 float s=max(dot(v,normalize(sd)),0.);c+=sc*(pow(s,900.)*6.*(1.-night)+pow(s,24.)*.28+pow(s,5.)*.12);
 float cl=0.;if(night>.004){vec2 q=v.xz/(e+.12)*1.5;cl=smoothstep(.5,.86,fb(q+t*.012));}vec3 day=mix(ph(pA,ra,ta,v,e),ph(pB,rb,tb,v,e),pm);day=mix(day,low,smoothstep(.2,.0,e)*.55)+sc*(pow(s,1400.)*9.+pow(s,60.)*.35+pow(s,8.)*.1);c=mix(day,mix(c,mid*1.4,cl*smoothstep(.02,.2,e)*.25),night);
 if(night>.5){vec2 g=vec2(atan(v.x,-v.z)*70.,v.y*70.);float r=h2(floor(g));c+=step(.985,r)*smoothstep(.45,.0,length(fract(g)-.5))*(.5+.5*sin(t*2.+r*900.))*1.2*(1.-cl);
  vec3 m=normalize(vec3(.17,.36,-1.));float dm=distance(v,m),d2=distance(v,normalize(m+vec3(.026,.012,0.)));c+=vec3(1.,.95,.78)*(smoothstep(.052,.048,dm)*smoothstep(.044,.05,d2)*2.2+.18*smoothstep(.3,.0,dm));}
 float a=atan(v.x,-v.z);float hh=hill*(.13*exp(-pow((a+.33)*5.5,2.))+.17*exp(-pow((a+.13)*7.,2.))+.05*fb(vec2(a*6.,3.))+.035*fb(vec2(a*21.,1.)));hh+=dune*.05*abs(sin(a*5.+sin(a*3.)));
 float m=smoothstep(hh+.003,hh-.003,e);c=mix(c,mix(fogc,mid*.55+fogc*.3,.62),m*smoothstep(-.02,.06,e+.03));
 c=mix(fogc,c,smoothstep(-.015,.06,e));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));sky.frustumCulled=false;sky.renderOrder=10;scene.add(sky);
 const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});comp=new EffectComposer(ren,rt);comp.addPass(new AOPass(scene,cam));bloom=new UnrealBloomPass(new THREE.Vector2(256,256),.32,.5,.92);comp.addPass(bloom);comp.addPass(new OutputPass());grade=new ShaderPass(GRADE);comp.addPass(grade);
 addEventListener('resize',size);setQ()}
const LAD=mob?[[1,1],[1,.82],[1,.68],[0,.9],[0,.72],[0,.58]]:[[2,1],[2,.75],[1,1],[1,.78],[0,.92],[0,.72]];let lv=0,DS=1,RS=1,VD=mob?130:172;
function setQ(){RS=1;if(S.q=='auto'){if(S.lv==null){let r='';try{const x=ren.getContext(),e=x.getExtension('WEBGL_debug_renderer_info');r=e?x.getParameter(e.UNMASKED_RENDERER_WEBGL):''}catch(e){}S.lv=/swiftshader|llvmpipe|basic render|software/i.test(r)?LAD.length-1:!mob&&/intel|radeon\(tm\) graphics|vega \d/i.test(r)?2:0}lv=clamp(S.lv??0,0,LAD.length-1);[Q,DS]=LAD[lv]}else{Q=+S.q;DS=1}applyQ()}
function setLv(n){n=clamp(n,0,LAD.length-1);const o=Q;lv=S.lv=n;[Q,DS]=LAD[n];RS=1;o==Q?size():applyQ()}
/* En course on ne touche qu'à la résolution ; le changement de qualité attend la prochaine course */
function adapt(raw){if(raw>1500)return;ft=lerp(ft,raw,raw>90?.2:.05);if(S.q!='auto'||(fc+=raw)<(G.st=='menu'?900:850))return;fc=0;if(G.st=='menu'){if(ft>21&&lv<LAD.length-1&&$('ov').hidden&&$('map').hidden){setLv(lv+1);ft=16}else if(ft<12.5&&lv>0&&!setLv.up){setLv.up=1;setLv(lv-1);ft=16}}else if(G.st=='run'){if(ft>21&&RS>.55){RS=Math.max(.55,RS*.86);size();setLv.w=1;ft=17}}}
function applyQ(){ren.toneMapping=Q==2?THREE.ACESFilmicToneMapping:THREE.CustomToneMapping;for(const k of['pave','stone','brick']){const m=MAT[k];if(Q==2&&m.userData.hm)m.defines={...m.defines,USE_POM:1};else if(m.defines)delete m.defines.USE_POM}ren.shadowMap.enabled=Q>0;sun.castShadow=Q>0;size();for(const k in MAT)if(MAT[k])MAT[k].needsUpdate=true}
function size(){const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,[1,1.5,2][Q])*DS*RS;ren.setPixelRatio(d);ren.setSize(w,h,false);comp.setPixelRatio(d);comp.setSize(w,h);grade?.uniforms.px.value.set(1/(w*d),1/(h*d));cam.aspect=w/h;cam.updateProjectionMatrix()}
const _sv=new V3();function sunFx(){const z=Z[zoneAt(G.d)],u=grade.uniforms;_sv.copy(SKYU.sd.value).normalize();if(z.night)_sv.set(.17,.36,-1).normalize();_sv.multiplyScalar(200).add(cam.position);const f=_e.setFromQuaternion(cam.quaternion);_sv.project(cam);const inn=_sv.z<1?1-clamp(Math.max(Math.abs(_sv.x),Math.abs(_sv.y))-1,0,1):0;u.su.value.set(_sv.x*.5+.5,_sv.y*.5+.5,lerp(u.su.value.z,inn*(z.wet?0:z.night?.3:1),.1));u.sv.value=lerp(u.sv.value,G.st=='run'&&!RM?clamp((G.sp-11)/16,0,1.2)*(G.har>0?1.6:1):0,.08)}
/* Prépare une région hors écran : aucun à-coup quand elle apparaît */
const WARM={};function warm(zi){const g0=geoOf(zi),key=g0+'_'+Q;if(WARM[key])return;WARM[key]=1;const L=[];for(let k=0;k<3;k++){const p=SP[g0+'_'+k];if(!p||!p.length){const g=segPool(g0,k);g.position.z=-20;scene.add(g);L.push([g,g0+'_'+k])}}for(const k in TPL)if(!OP[k]?.length){const g=inst(TPL[k]);g.position.set(0,0,-20);g.userData.t=k;scene.add(g);L.push([g,0,k])}
 ren.setScissorTest(true);ren.setScissor(0,0,2,2);try{draw()}finally{ren.setScissorTest(false)}for(const[g,k,t]of L){scene.remove(g);if(k)SP[k].push(g);else(OP[t]||(OP[t]=[])).push(g)}}
const draw=()=>Q==2?(sunFx(),grade.uniforms.t.value=G.t%10,comp.render()):ren.render(scene,cam);
const _a=new THREE.Color();
function atmo(z,k){const L=(c,h)=>c.lerp(_a.set(h),k),n=v=>v||0;L(SKYU.top.value,z.sky[0]);L(SKYU.mid.value,z.sky[1]);L(SKYU.low.value,z.sky[2]);L(SKYU.fogc.value,z.fog);L(SKYU.sc.value,z.sun);SKYU.sd.value.lerp(_p.set(z.dir[0],z.dir[1]*.55,-Math.abs(z.dir[2])-.5),k);SKYU.hill.value=lerp(SKYU.hill.value,z.hill,k);SKYU.dune.value=lerp(SKYU.dune.value,n(z.dune),k);SKYU.night.value=lerp(SKYU.night.value,n(z.night),k);
 scene.fog.color.copy(SKYU.fogc.value);scene.fog.near=lerp(scene.fog.near,z.night?35:mob?40:48,k);L(sun.color,z.sun);sun.intensity=lerp(sun.intensity,z.si,k);L(hemi.color,z.hemi[0]);L(hemi.groundColor,z.hemi[1]);hemi.intensity=lerp(hemi.intensity,z.hemi[2]*(z.night?1.5:.2),k);sun.position.lerp(_p.set(z.dir[0]*50,z.dir[1]*50+4,z.dir[2]*50-17),k);scene.environmentIntensity=lerp(scene.environmentIntensity??1,z.night?2.1:z.ei||.8,k);MAT.pane.emissiveIntensity=lerp(MAT.pane.emissiveIntensity,z.night?1.1:.22,k);skySwap(z);SKYU.pm.value=k>=1?1:Math.min(1,SKYU.pm.value+DT*.6);lampL.intensity=lerp(lampL.intensity,z.night?14:0,k);bloom.strength=lerp(bloom.strength,z.night?.42:.12,k)}

/* Lumière d'ambiance tirée des ciels photographiés */
const SKY={};async function loadSkies(){const P=new THREE.PMREMGenerator(ren);await Promise.all(['a','b','d'].map(async k=>{const[t,e]=await Promise.all([img('sky_'+k+'.jpg',1),img('env_'+k+'.jpg')]);if(t){t.wrapT=THREE.ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;t.needsUpdate=true}const c=cv(128,64,g=>g.drawImage(e.image,0,0,128,64)),d=c.getContext('2d').getImageData(0,0,128,64).data;SKY[k]={t,d}}));
 for(const z of Z){const n=z.night,src=SKY[z.pic||'a'].d,f=new Float32Array(128*64*4),gr=new THREE.Color(z.tr.gc),tn=new THREE.Color(z.tint||'#fff');for(let y=0;y<64;y++)for(let x=0;x<128;x++){const i=((63-y)*128+((x+Math.round((z.rot||0)*128))&127))*4,o=(y*128+x)*4;for(let k=0;k<3;k++){const ch='rgb'[k];let v=(src[i+k]/255)**3*16;v*=tn[ch];if(n)v=[.05,.07,.17][k]*(1+y/64);if(y<33)v=gr[ch]*(n?.35:1.15)*lerp(.55,1,y/33);f[o+k]=v}f[o+3]=1}
  if(n)for(let q=0;q<26;q++){const x=q*5%128,o=((34+q%4)*128+x)*4;f[o]=9;f[o+1]=5;f[o+2]=2}
  const T=new THREE.DataTexture(f,128,64,THREE.RGBAFormat,THREE.FloatType);T.mapping=THREE.EquirectangularReflectionMapping;T.magFilter=T.minFilter=THREE.LinearFilter;T.needsUpdate=true;z.env=P.fromEquirectangular(T).texture}}
let zCur=null;function skySwap(z){if(zCur===z)return;const U=SKYU,p=SKY[z.pic||'a'];if(!p)return;if(!zCur){U.pA.value=U.pB.value=p.t;U.pm.value=1}else{U.pA.value=U.pB.value;U.ra.value=U.rb.value;U.ta.value.copy(U.tb.value);U.pm.value=0}U.pB.value=p.t;U.rb.value=z.rot||0;U.tb.value.set(z.tint||'#fff').multiplyScalar(z.lum||1);zCur=z;scene.environment=z.env}

/* ---------- Particules ---------- */
const PN=260;let pts,pd=[],pi=0;
function initP(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(PN*3),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(PN*3),3));const t=tx(cv(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.35,'rgba(255,255,255,.85)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}),true,false);
 pts=new THREE.Points(g,new THREE.PointsMaterial({size:.2,map:t,vertexColors:true,transparent:true,depthWrite:false}));pts.frustumCulled=false;scene.add(pts);for(let i=0;i<PN;i++)pd.push({l:0,p:new V3(0,-99,0),v:new V3,c:new THREE.Color,g:0,m:1})}
function puff(x,y,z,n,col,sp,o={}){for(let i=0;i<n;i++){const p=pd[pi++%PN];p.p.set(x+rnd(-.2,.2),y+rnd(-.1,.2),z+rnd(-.2,.2));p.v.set(rnd(-1,1)*sp,rnd(.1,1)*sp*(o.up||1),rnd(-1,1)*sp+(o.vz||0));p.c.set(Array.isArray(col)?pick(col):col);p.l=p.m=o.l||.5;p.g=o.g??9}}
function stepP(dt){const P=pts.geometry.attributes.position,C=pts.geometry.attributes.color;for(let i=0;i<PN;i++){const p=pd[i];if(p.l>0){p.l-=dt;p.v.y-=p.g*dt;p.p.addScaledVector(p.v,dt);const k=Math.max(0,p.l/p.m);C.setXYZ(i,p.c.r*k+ (1-k)*p.c.r*.6,p.c.g*k+(1-k)*p.c.g*.6,p.c.b*k+(1-k)*p.c.b*.6)}if(p.l<=0)p.p.y=-99;P.setXYZ(i,p.p.x,p.p.y,p.p.z)}P.needsUpdate=C.needsUpdate=true}

/* ---------- Météo : pluie, sol mouillé, oiseaux ---------- */
let rain,gulls=[],wetK=0;const RN=mob?260:620,rd=[],WETM=['asphalt','pave','stone'],WR={};
function initRain(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(RN*6),3));for(let i=0;i<RN;i++)rd.push([rnd(-9,9),rnd(0,11),rnd(-26,4),rnd(17,24)]);rain=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#d5e2ee',transparent:true,opacity:.34,depthWrite:false}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);for(const k of WETM)WR[k]=MAT[k].roughness;
 const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute([0,0,.25, 0,0,-.25, .55,.0,-.05, 0,0,.25, -.55,0,-.05, 0,0,-.25],3));for(let i=0;i<(mob?5:9);i++){const m=new THREE.Mesh(b,new THREE.MeshBasicMaterial({color:'#e9eef2',side:2}));m.frustumCulled=false;scene.add(m);gulls.push({m,x:rnd(-22,22),y:rnd(12,20),z:-rnd(20,75),p:rnd(6),s:rnd(.7,1.3)})}}
function weather(dt){const z=Z[zoneAt(G.d)],w=z.wet||0;wetK=G.st=='menu'&&G.t<.2?w:lerp(wetK,w,1-Math.exp(-dt*2));for(const k of WETM){MAT[k].roughness=lerp(WR[k],k=='asphalt'?.2:.34,wetK);MAT[k].color.setScalar(lerp(1,.42,wetK));MAT[k].envMapIntensity=lerp(1,1.05,wetK);MAT[k].normalScale.setScalar(lerp(k=='asphalt'?1:1.35,k=='asphalt'?.32:.8,wetK))}
 rain.visible=w>0;if(w){const P=rain.geometry.attributes.position.array,v=G.st=='run'?G.sp:0;rd.forEach((r,i)=>{r[1]-=r[3]*dt;r[2]+=v*dt*.9;if(r[1]<0||r[2]>5){if(r[1]<0&&r[2]>-14&&i%4==0)puff(cam.position.x+r[0],.04,r[2],1,'#c4d2de',.9,{l:.18,up:1.2});r[0]=rnd(-9,9);r[1]=rnd(7,12);r[2]=rnd(-28,2)}const o=i*6,l=r[3]*.021;P[o]=P[o+3]=cam.position.x*.8+r[0];P[o+1]=r[1];P[o+4]=r[1]+l;P[o+2]=r[2];P[o+5]=r[2]-v*.012});rain.geometry.attributes.position.needsUpdate=true}
 const sea=!z.night&&!w;for(const g of gulls){g.m.visible=sea;if(!sea)continue;g.x+=dt*2.2*g.s;if(g.x>30)g.x=-30;const f=Math.sin(G.t*6*g.s+g.p);g.m.position.set(g.x,g.y+Math.sin(G.t+g.p)*.8,g.z);g.m.rotation.set(0,PI/2,f*.12);g.m.scale.set(g.s,1,g.s);g.m.rotation.x=f*.35}}

/* ---------- Décor défilant ---------- */
const ZL=648;let SEGT=[],GATE=[],segs=[],gates=[];
const geoOf=z=>Z[z].geo??z,zoneAt=d=>G.stg?G.stg.z:Math.floor(Math.max(0,d)/ZL)%Z.length;
function buildZone(i){if(Z[i].geo!==undefined){GATE[i]=gateB(i);return}SEGT[i]=Z[i].v.map((f,k)=>{const b=new B;const o={...Z[i].tr};if(Z[i].open?.[k])o.open=Z[i].open[k];track(b,o);f(b);rue(b,k,i);betes(b,k,i,o.open||0);if(i>2||i==0){const N=mob?16:34;for(let t=0;t<N;t++){const s=t%2?1:-1,far=i>2&&t%3==0;if(o.open==s&&t%4)continue;b.herbe(s*(far?rnd(7.5,16):rnd(4.05,i?6.3:4.2)),far?0:.2,rnd(-17.5,17.5),rnd(.18,i==0?.3:.5),i==0||i==4?1:rnd(1)<.7?0:1)}}if(i>2)for(const s of[-1,1])if(o.open!=s){b.plane('sand',['','','','#cfae82','#d8bd8c','#e0a970'][i],80,SEG,s*(WALL+40),.0,0,12);if(i==3)for(let t=0;t<(mob?3:6);t++)tree(b,OLIVE,s*rnd(15,34),rnd(-17,17),1.6,1.6,{n:mob?18:34,sy:.8});if(i==5&&!(k==1&&s<0)&&!(k==2&&s>0))for(let t=0;t<2;t++)dune(b,s*rnd(24,40),rnd(-14,14),rnd(9,14),rnd(2.5,5.5))}if(i<4)flags(b);if(i<3&&!k)for(const s of[-1,1]){b.push(s*5.7,.2,rnd(-12,12),s*.25);scoot(b,pick(['#2b2e31','#a3242b','#e0e0dc']));b.pop()}return b.tpl()});GATE[i]=gateB(i)}
function segAt(n){let s=segs.find(s=>s.n===n);if(s)return;const zi=geoOf(zoneAt(n*SEG+SEG/2)),k=((n%3)+3)%3;const g=segPool(zi,k);g.position.z=-(n*SEG+SEG/2);g.visible=true;world.add(g);segs.push({n,g,zi,k});
 if(!G.stg&&n>0&&(n*SEG)%ZL==0){const g=inst(GATE[zoneAt(n*SEG+1)]);g.position.z=-n*SEG;world.add(g);gates.push({n,g})}}
const SP={};function segPool(z,k){const a=SP[z+'_'+k]||(SP[z+'_'+k]=[]);const g=a.pop();if(g)return g;const n=inst(SEGT[z][k]);n.userData.k=z+'_'+k;return n}
function stepSegs(d){const a=Math.floor((d-(G.stg&&d>G.stg.L-40?72:14))/SEG),b=Math.floor((d+VD)/SEG);for(let i=segs.length-1;i>=0;i--)if(segs[i].n<a||segs[i].n>b||segs[i].zi!==geoOf(zoneAt(segs[i].n*SEG+SEG/2))){const s=segs[i];world.remove(s.g);SP[s.g.userData.k].push(s.g);segs.splice(i,1)}for(let i=gates.length-1;i>=0;i--)if(G.stg||gates[i].n<a||gates[i].n>b){world.remove(gates[i].g);gates.splice(i,1)}for(let i=a;i<=b;i++)segAt(i);for(const s of segs){const f=s.n*SEG>d+(mob?52:88);if(s.g.userData.f!==f){s.g.userData.f=f;for(const m of s.g.children)if(m.userData.far)m.visible=!f}const c=s.n*SEG<d+(mob?22:34);if(s.g.userData.c!==c){s.g.userData.c=c;s.g.children.forEach(m=>m.castShadow=c&&m.material!==MAT.glow&&m.material!==MAT.sea&&m.material!==MAT.ao&&m.material!==MAT.clear&&m.material!==MAT.veh&&m.material!==MAT.orn&&m.material!==MAT.inner&&m.material!==MAT.decal&&!(mob&&(m.material===MAT.chrome||m.material===MAT.gloss||m.material===MAT.paint||m.material===MAT.pane||m.material===MAT.sign)))}}}

/* ---------- Obstacles, dinars, bonus ---------- */
const K={moto:{h:1.75,l:1.9,mv:.75,t:['moto0','moto1']},barrel:{h:.92,l:.92,j:1,roll:1,t:['barrel']},pit:{h:.3,l:2.3,j:1,t:['pit']},cart:{h:2,l:1.9,t:['cart']},tram:{h:3.02,l:TL,w:1,t:['tram0','tram1','tram2']},ramp:{h:3.02,l:7,w:1,ramp:1,t:['ramp']},lou:{h:2.13,l:5.4,w:1,t:['lou0','lou1']},taxi:{h:1.42,l:4.1,w:1,t:['taxi','taxi','taxi1']},low:{h:1.02,l:.5,j:1,t:['low0','low1','low2']},high:{u:1,h:2.85,y0:1.14,l:.5,t:['high0','high1']},full:{h:2.7,l:1.6,t:['full']},camel:{h:2.7,l:1.3,t:['camelA','camelB']}};
let CHG=[],obs=[],coins=[],items=[],cur=0,nextItem=0,nextL=0,coinM;const OP={};
function mkO(ty,lane,d,o={}){const k=K[ty],t=o.t||pick(k.t),a=OP[t]||(OP[t]=[]),g=a.pop()||inst(TPL[t]);g.userData.t=t;g.position.set(lane*LW,0,-(d+k.l/2));g.rotation.y=o.back?PI:0;g.visible=true;g.rotation.z=0;world.add(g);if(k.roll)g.position.y=.47;const r={ty,k,lane,fx:o.fx,x:lane*LW,d,l:k.l,g,mv:o.mv||0,h:k.h,y0:k.y0||0,z0:d,z1:d+k.l};obs.push(r);return r}
function freeO(r){world.remove(r.g);OP[r.g.userData.t].push(r.g)}
const coin=(lane,d,y=.95)=>coins.push({x:lane*LW,y,d,g:0});
function line(lane,d,n,y,s=1.9){for(let i=0;i<n;i++)coin(lane,d+i*s,y)}
function arc(lane,d,sp){const L=sp*.7,n=7;for(let i=0;i<n;i++){const t=i/(n-1);coin(lane,d-L/2+t*L,.95+4*2.05*t*(1-t))}}
const jumpable=()=>pick(['low','low','high']);
function shuffle(){const a=[-1,0,1];for(let i=2;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function gen(){if(!G.stg)return gen0();const o=Math.random;Math.random=G.rng;try{gen0()}finally{Math.random=o}}
function gen0(){const sg=G.stg,d=cur,sp=G.sp0(d),df=sg?sg.df:clamp(d/3500,0,1),[a,b,c]=shuffle();let L=6;const r=sg?[.1,.3,.5,.7,.8,.95,1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9][pick(sg.pat)]:d>400&&Math.random()<.34?pick([1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9]):Math.random(),R=[.22,.42,.6,.74,.86,1];
 if(d<(sg?62:130)||r<R[0]){ // rangée de barrières
  const t=jumpable();mkO(t,a,d);if(t=='low')arc(a,d,sp);else line(a,d-5,6,.5);if(d>60)mkO(Math.random()<.5+df*.4?jumpable():'full',b,d);if((sg?sg.n>12:d>200)&&Math.random()<.35+df*.5)mkO(pick(['full','low','high']),c,d);else line(c,d-4,5)}
 else if(r<R[1]){ // deux métros, un couloir
  const n=1+(Math.random()*2.2|0);for(let i=0;i<n;i++){mkO('tram',a,d+i*(TL+.3),{t:'tram'+(d/200|0)%3});if(i<n-(Math.random()<.5))mkO('tram',b,d+i*(TL+.3),{t:'tram'+(1+(d/200|0))%3})}L=n*(TL+.3);line(c,d,Math.floor(L/2.4),.95,2.3);if(n>1&&df>.12){const q=jumpable();mkO(q,c,d+L*.62)}}
 else if(r<R[2]){ // toits
  const n=2+(Math.random()*2|0);mkO('ramp',a,d);for(let i=0;i<n;i++){mkO('tram',a,d+7+i*(TL+.25),{t:'tram0'});mkO('tram',b,d+3+i*(TL+.25),{t:'tram1'})}L=7+n*(TL+.25);line(a,d+9,Math.floor((L-14)/2),3.95,2);if(Math.random()<.6)for(let i=0;i<2;i++)mkO(jumpable(),c,d+sp*.7+i*L*.5);else mkO('tram',c,d+3);nextItem=Math.min(nextItem,Math.random()<.3?d+L-9:1e9);if(nextItem<d+L&&nextItem>=d)addItem(b,d+3+(n-.5)*(TL+.25),4.1),nextItem=d+rnd(210,300)}
 else if(r<R[3]&&(sg||d>250)){ // métro en marche
  mkO('tram',a,d,{mv:.6});L=TL+44;const q=jumpable();mkO(q,b,d+4);line(c,d,8);mkO(pick(['lou','taxi']),c,d+L*.55);mkO(jumpable(),b,d+L*.78);line(b,d+18,7)}
 else if(r<R[4]){ // zigzag de louages et taxis
  const g=sp*.95;mkO('lou',a,d);mkO(pick(['lou','taxi']),b,d+rnd(2));line(c,d-2,5);mkO(pick(['lou','taxi']),c,d+5.4+g);mkO(pick(['full','lou']),pick([a,b]),d+5.4+g);L=11+g;}
 else if(r==1.1){ // nid-de-poule en travaux
  mkO('pit',a,d);arc(a,d+1.1,sp);mkO(df>.25?jumpable():'pit',b,d+rnd(2));if(df>.45)mkO('full',c,d);else line(c,d-3,5);L=4}
 else if(r==1.2){ // tonneaux d'huile d'olive qui roulent
  mkO('barrel',a,d,{mv:.45});mkO('barrel',b,d+(df>.5?sp*.55:14),{mv:.45});if(df>.3)mkO(pick(['full','high','low']),c,d+4);else line(c,d,8);line(a,d+16,5);L=34}
 else if(r==1.3){ // enchaînement saut puis glissade
  const g=sp*lerp(1.0,.78,df),n=df<.3?2:df<.7?3:4;for(let i=0;i<n;i++){const t=i%2?'high':pick(['low','low','pit']);mkO(t,a,d+i*g);if(t=='high')line(a,d+i*g-3,4,.5);else arc(a,d+i*g,sp);mkO(i%2?'low':'high',b,d+i*g);if(df>.2)mkO(pick(['full','high','lou']),c,d+i*g)}L=(n-1)*g+3}
 else if(r==1.4){ // mobylette à contresens
  mkO('moto',a,d,{mv:.75});L=58;mkO(jumpable(),b,d+5);if(df>.35)mkO(jumpable(),c,d+5+sp*.9);line(c,d,7);mkO(pick(['taxi','lou']),b,d+34);if(df>.6)mkO('moto',a,d+22,{mv:.75});line(c,d+38,8)}
 else if(r==1.5){ // charrette poussée en travers
  const f=a==0?pick([-1,1]):0;mkO('cart',a,d,{fx:f*LW});const o=[-1,0,1].filter(x=>x!=a),[p,q]=Math.random()<.5?o:o.reverse();mkO(jumpable(),p,d+1);if(df>.5)mkO(jumpable(),q,d+3);else line(q,d-3,5);L=5}
 else if(r==1.7){ // trois voies fermées, deux fois de suite
  const g=sp*lerp(1.08,.9,df),n=df>.6?3:2;for(let i=0;i<n;i++){const u=i%2;for(const l of[a,b,c])mkO(l==a?(u?'high':'low'):jumpable(),l,d+i*g);u?line(a,d+i*g-3,4,.5):arc(a,d+i*g,sp)}L=(n-1)*g+2}
 else if(r==1.8){ // slalom serré entre louages
  const n=df>.7?4:3,g=5.4+sp*lerp(.78,.72,df);let o=0;for(let i=0;i<n;i++){for(const l of[-1,0,1])if(l!=o)mkO(pick(['lou','taxi']),l,d+i*g);line(o,d+i*g,3,.95,1.9);o=o?0:pick([-1,1])}L=(n-1)*g+5.4}
 else if(r==1.9&&!(sg&&sg.k=='roofs'&&0)){ // le bélier charge : la voie rouge devient mortelle
  const n=df>.65?3:df>.3?2:1,g=sp*1.55;for(let i=0;i<n;i++)CHG.push({d:d+i*g});line(pick([-1,0,1]),d+sp*.4,6,.95,2);if(df>.45)for(let i=1;i<n;i++)mkO(jumpable(),pick([-1,0,1]),d+i*g+sp*.35);L=(n-1)*g+sp*1.6}
 else if(r==1.6&&camelG){ // chameau qui traverse
  const s=pick([-1,1]);mkO('camel',a,d,{fx:s*5.7,t:s>0?'camelA':'camelB'});mkO(jumpable(),b,d+1);if(df>.45)mkO(pick(['low','high','barrel']),c,d+2);else line(c,d-3,5);L=5}
 else{ // marché
  mkO('high',a,d);mkO('high',b,d);mkO(df>.3?'low':'full',c,d);line(a,d-4,5,.5);const g=sp*.95;mkO('low',b,d+g,{t:'low1'});arc(b,d+g,sp);mkO(pick(['full','low']),a,d+g);L=g+2}
 cur=d+L+Math.max(sp*(1.03-df*.31),10.2)+(sg?(1-df)*2.5:0);if(sg?.k=='coins')line(pick([-1,0,1]),d+L+3,Math.floor((cur-d-L-5)/1.9),.95);
 const m=d+L+(cur-d-L)*.5;if(d>nextItem){addItem(pick([-1,0,1]),m,1.1);nextItem=d+(sg?.k=='pows'?rnd(55,85):sg?rnd(75,125):rnd(120,190))}else if(d>nextL){items.push(mkItem('L'+G.nl(),pick([-1,0,1]),m,1.15));nextL=d+(sg?.k=='letters'?rnd(55,85):rnd(260,420))}}
function mkItem(t,lane,d,y){const g=inst(TPL[t=='carpet'?'carpetI':t]);if(t[0]!='L')g.scale.setScalar(1.7);g.position.set(lane*LW,y,-d);world.add(g);return{t,x:lane*LW,y,d,g}}
function addItem(lane,d,y){items.push(mkItem(pick(G.stg?(G.stg.n<4?['magnet','coral','chest','fish']:['magnet','x2','shoes','tea','fish','chest','coral',...(d<G.stg.L-260?['carpet']:[])]):d>300?['magnet','x2','shoes','carpet','tea','fish','chest','coral']:['magnet','x2','coral','fish']),lane,d,y))}

/* ---------- Partie ---------- */
const chTex=()=>{const t=tx(cv(64,256,g=>{g.fillStyle='#ffffff66';g.fillRect(0,0,64,256);g.fillStyle='#fff';for(let i=0;i<4;i++){g.beginPath();g.moveTo(8,56+i*64);g.lineTo(32,14+i*64);g.lineTo(56,56+i*64);g.lineTo(56,34+i*64+14);g.lineTo(32,14+i*64+20);g.lineTo(8,48+i*64);g.fill()}g.fillRect(0,0,4,256);g.fillRect(60,0,4,256)}),true,true);t.repeat.set(1,5);return t};
let chM,blob,blob2,fin,hero,ship,carp,shield,ring,charT=0;
const G={st:'load',d:0,sp:13,score:0,co:0,lane:0,x:0,y:0,vy:0,fl:0,roll:0,pow:{},inv:0,har:0,trip:0,t:0,phase:0,let:0,rev:0,shake:0,z:0,fly:0,deadT:0,cy:0,
 sp0:d=>G.stg?G.stg.v+d/G.stg.L*2.6:14+17*(1-Math.exp(-d/2200)),nl:()=>{for(let i=0;i<6;i++)if(!(G.let&(1<<i)))return i;return 0}};
/* Bonus du personnage choisi ; chaque coéquipier gagné renforce toute l'équipe (+2 % de dinars) */
const pkOf=k=>{const p=CH.find(c=>c.id==S.sel)?.pk||{};return k=='co'||k=='fish'||k=='har'?p[k]||0:Math.max(p.all||0,p[k]||0)};
const team=()=>(S.own.length-1)*.02,bonusCo=()=>Math.round(G.co*(pkOf('co')+team()));
/* Rival des étapes de défi : court devant, saute, glisse et change de voie */
let riv=null,rTok=0;async function setRival(id){if(riv?.id===id)return;const k=++rTok;if(riv){scene.remove(riv.root,riv.sh);riv=null}if(!id)return;const c=CH.find(c=>c.id==id);let r=await loadRig(c);if(mob&&r.lo)r={...r,g:r.lo};if(k!==rTok)return;const J=makeChar(c,r);J.id=id;J.n=c.n;const m=new THREE.Mesh(new THREE.PlaneGeometry(1.05,1.05).rotateX(-PI/2),MAT.ao);m.frustumCulled=false;J.sh=m;scene.add(m);J.root.visible=m.visible=false;scene.add(J.root);riv=J}
const RV={l:1,x:LW,y:0,vy:0,roll:0,air:0,ph:0,g:30};
function stepRival(dt){if(G.st!='run'&&G.dn){G.dn=0;$('dng').classList.remove('on')}if(!riv)return;const on=G.stg?.boss&&(G.st=='run'||G.st=='dead'),R=RV;if(!on||(R.g<-7&&G.bt)){riv.root.visible=riv.sh.visible=false;if(!on)return}
 R.g=lerp(R.g,G.bt?-14:clamp(G.gap,1.6,30),1-Math.exp(-dt*(G.bt?1.1:2)));if(R.g<-7)return;const d=G.d+R.g,sp=G.sp;
 const clr=l=>{let b=60;for(const r of obs)if(r.lane==l&&r.z1>d-.8&&!r.k.j&&!r.k.u)b=Math.min(b,Math.max(0,r.z0-d));if(Math.abs(R.g)<4.5&&l==G.lane)b-=26;return b};
 if(Math.abs(R.x-R.l*LW)<.12&&clr(R.l)<sp*.75){let bl=R.l,bs=clr(R.l)+2;for(const l of[R.l-1,R.l+1])if(l>=-1&&l<=1&&clr(l)>bs)bs=clr(l),bl=l;R.l=bl}
 const mv=dt*LW/.17;R.x+=clamp(R.l*LW-R.x,-mv,mv);let fl=0;for(const r of obs){if(Math.abs(r.x-R.x)>1.2)continue;const e=r.z0-d;if(r.k.w&&e<.5&&r.z1>d-.4)fl=Math.max(fl,r.k.ramp?clamp(-e/r.l,0,1)*r.h:r.h);else if(!r.k.w&&e>0&&e<sp*.24){if(r.k.u)R.roll=.6;else if(R.y<=fl+.05&&R.roll<=0)R.vy=r.h>1.3?15.5:12.5}}
 R.vy-=35.5*dt;R.y+=R.vy*dt;if(R.y<fl){R.y=fl-R.y>1?lerp(R.y,fl,.4):fl;R.vy=Math.max(0,R.vy);R.air=0}else if(R.y>fl+.05)R.air+=dt;R.roll-=dt;R.ph+=dt*(10.2+sp*.17);
 const q=riv.root;q.visible=true;q.position.set(R.x,R.y,-R.g);q.rotation.set(0,PI-clamp((R.l*LW-R.x)*.3,-.5,.5),0);riv.sh.visible=R.y<fl+.1;riv.sh.position.set(R.x,fl+.03,-R.g);R.roll>0?riv.setRoll(1-R.roll/.6):R.y>fl+.08?riv.setJump(R.air):riv.setRun(R.ph,1)}
let hTok=0,hReady=Promise.resolve();function setHero(id){if(hero&&hero.id===id){charT=0;return hReady}const k=++hTok,c=CH.find(c=>c.id==id)||NPC.find(c=>c.id==id);$('cn')&&($('cd').dataset.l='1');return hReady=loadRig(c).then(r=>{if(k!==hTok)return;if(hero)scene.remove(hero.root);hero=makeChar(c,r);hero.id=id;scene.add(hero.root);charT=0}).catch(e=>{console.warn(e);toastM('…')})}
function toastM(s){$('cd').textContent=s}
function clearRun(){CHG=[];G.ch=null;obs.forEach(freeO);obs=[];coins=[];items.forEach(i=>world.remove(i.g));items=[]}
function reset(){clearRun();Object.assign(G,{d:0,sp:13,score:0,co:0,lane:0,x:0,y:0,vy:0,fl:0,roll:0,pow:{},inv:0,har:0,trip:0,t:0,let:0,rev:0,shake:0,z:0,fly:0,deadT:0,cy:0,run:{j:0},gr:true,tr:0,usedH:0,sh:0,tea:0,roofM:0,np:0,nr:0,nlt:0,b2:0,asked:0,lean:0,cb:0,cbT:0,cm:0,ls:-9,sprint:0,shT:0,qt:0,slow:0,rm:0,bt:0,gap:G.stg?.boss?16+G.stg.need*.15+G.stg.n*.42:0,hf:G.stg?.menu?0:pkOf('har'),lt:-9,pl:undefined,air:0});if(G.stg){G.rng=rngOf(({70:1070,85:1085})[G.stg.n]||G.stg.n);G.sp=G.stg.v}G.sh=G.stg?.menu?0:pkOf('fish');Object.assign(RV,{l:pick([-1,1]),y:0,vy:0,roll:0,g:Math.min(G.gap,30)+8});RV.x=RV.l*LW;cur=48;nextItem=G.stg?62:110;nextL=G.stg?.k=='letters'?50:120;fin.visible=!!G.stg;if(G.stg)fin.position.z=-G.stg.L;ship.root.scale.setScalar(G.stg?.boss?1.32:1);stepSegs(0);atmo(Z[zoneAt(0)],1);world.position.z=0;carp.visible=false}
async function start(n){audio();const sg=n?stageOf(n):null;const w=setHero(S.sel);if(!hero||hero.id!==S.sel)await w;if(!hero)return;{const p=sg?.boss?PRIZE[n]:null;await setRival(p==S.sel?(p=='skander'?'dali':'skander'):p).catch(()=>0)}sfx('baa');if(S.q=='auto'&&setLv.w&&RS<.8)setLv(lv+1);setLv.w=0;RS=1;size();G.stg=sg;VD=mob?(lv>1?96:lv?112:130):lv>3?120:172;scene.fog.far=VD+4;warm(sg?sg.z:0);if(riv)for(const m of riv.m.material)if(m.map){ren.initTexture(m.map);ren.initTexture(m.normalMap||m.map)}reset();$('hud').classList.toggle('stg',!!sg);$('har').hidden=$('bpause').hidden=false;$('map').hidden=true;hv=0;charT=0;G.st='run';show('hud');$('tip').textContent=S.seen<3?tr(mob?'tipt':'tipk'):'';S.seen++;setTimeout(()=>$('tip').textContent='',4200);hud(1);toast(sg?`${tr('stage')} ${n}`:Z[0].name);save()}
function toMenu(){G.st='menu';G.stg={z:CHAP[Math.min(9,(S.unl-1)/10|0)].z,L:1e9,v:13,n:1,menu:1,pat:[0]};$('map').hidden=true;warm(G.stg.z);reset();fin.visible=false;setHero(S.sel);G.st='menu';show('menu');menuUI()}
const top_=()=>G.pow.shoes>0?1.36:1;
function act(a){if(G.st=='qte'){if(a!='h')qteEnd(a==G.qa);return}if(G.st!='run')return;
 if(a=='l'||a=='r'){const n=clamp(G.lane+(a=='l'?-1:1),-1,1);if(n!=G.lane){G.lt=G.t;G.pl=G.lane;G.lane=n;sfx('lane')}}
 if(G.fly>0)return;
 if(a=='u'){if(G.gr||G.coy>0){G.vy=12.8*top_();G.gr=false;G.coy=0;G.roll=0;sfx('jump');track_('jumps',1);puff(G.x,G.y+.1,0,6,'#e9d9b8',1.6)}else G.buf=.14}
 if(a=='d'){if(!G.gr)G.vy=-24;G.roll=.62;sfx('roll');G.nr++;track_('rolls',1)}
 if(a=='h'&&S.har+G.hf>0&&G.har<=0){G.hf>0?G.hf--:S.har--;G.har=12;G.usedH=1;sfx('fire');track_('har',1);toast(tr('har'));hud(1);save()}}
const hud1={};function hud(f){const s=nf(G.score);if(s!=hud1.s)$('sc').textContent=hud1.s=s;if(G.co!=hud1.c||f){$('co').textContent=hud1.c=G.co;const m=mult()*(G.pow.x2>0?2:1);$('mul').textContent='x'+m;$('hn').textContent=S.har+(G.hf||0);$('lets').innerHTML=[...'TOUNES'].map((c,i)=>`<b class="${G.let&(1<<i)?'on':''}">${c}</b>`).join('')}}
let tt;function toast(s){const e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),1900)}
const PNM={get magnet(){return tr('magnet')},get x2(){return tr('x2')},get shoes(){return tr('shoes')},get carpet(){return tr('carpet')},get tea(){return tr('tea')},get fish(){return tr('fish')},get chest(){return tr('chest')},get coral(){return tr('coral')},get har(){return tr('har')}};
function powUI(){const L=[];for(const k of['magnet','x2','shoes'])if(G.pow[k]>0)L.push([PNM[k],G.pow[k]/G.pmax[k]]);if(G.fly>0)L.push([PNM.carpet,G.fly/G.fmax]);if(G.tea>0)L.push([PNM.tea,G.tea/6]);if(G.sh)L.push([PNM.fish,1]);if(G.har>0)L.push([PNM.har,G.har/12]);const e=$('pows');if(e.children.length!=L.length||L.some((l,i)=>e.children[i].dataset.n!=l[0]))e.innerHTML=L.map(l=>`<div class="pw" data-n="${l[0]}">${l[0]}<i></i></div>`).join('');L.forEach((l,i)=>e.children[i].lastChild.style.transform=`scaleX(${l[1]})`)}
const CRI=['Mriguel !','Barcha behi !','Ya m3allem !','Tayara !','Nar !','Sa77a lik !'];
function combo(){G.cb=(G.cbT>0?G.cb:0)+1;G.cbT=4.2;G.cm=Math.max(G.cm,G.cb);G.gap-=1.7;G.score+=30*G.cb*mult();if(G.cb%5==0){const r=5+G.cb;G.co+=r;track_('coins',r);sfx('win');cri(CRI[(G.cb/5-1)%CRI.length],'+'+r);puff(G.x,G.y+1.3,-.2,26,['#ffc21a','#fff','#e3172d'],4.5,{l:.8})}}
let crT;function cri(s,r=''){const e=$('cri');e.innerHTML=`${s}${r?`<small><i class="dt"></i>${r}</small>`:''}`;e.classList.remove('on');e.offsetWidth;e.classList.add('on');clearTimeout(crT);crT=setTimeout(()=>e.classList.remove('on'),1250)}
let cbS='';function comboUI(){const n=G.cbT>0&&G.cb>1?G.cb:0,k=n+'';if(k!=cbS){cbS=k;$('cmb').classList.toggle('on',n>0);if(n){$('cbn').textContent='x'+n;$('cmb').style.setProperty('--s',Math.min(1.5,1+n*.03));$('cbn').style.animation='none';$('cbn').offsetWidth;$('cbn').style.animation=''}}if(n)$('cbt').style.transform=`scaleX(${G.cbT/4.2})`}
function take(it){sfx('pow');puff(G.x,G.y+1,0,16,['#ffc21a','#fff','#0b5cc4'],3.4);
 if(it.t[0]=='L'){G.nlt++;G.let|=1<<+it.t[1];hud(1);if(G.let==63){G.let=0;G.co+=300;G.score+=2000*mult();toast('TOUNES ! +300');sfx('win');puff(G.x,G.y+1.4,0,60,['#e3172d','#fff'],6,{l:1.1});hud(1)}return}
 G.np++;track_('pows',1);toast(PNM[it.t]);if(it.t=='chest'){const r=pick(['c','c','h','fish','tea','magnet']);if(r=='c'){const n=20+(Math.random()*4|0)*10;G.co+=n;toast('+'+n);puff(G.x,G.y+1.2,0,40,['#ffc21a','#ffe27a'],5,{l:.9})}else if(r=='h'){S.har++;toast(PNM.har+' +1')}else{it.t=r;toast(PNM[r])}hud(1);if(r=='c'||r=='h')return}if(it.t=='coral'){G.co+=10;track_('coins',10);hud(1);return}if(it.t=='fish'){G.sh=1;G.shT=G.t;hud(1);return}if(it.t=='tea'){G.tea=6;return}G.pmax=G.pmax||{};if(it.t=='carpet'){G.fmax=G.fly=(5+S.up.carpet)*(1+pkOf('carpet')*.6);G.roll=0;const e=G.d+14;for(let i=0;i<G.fly*G.sp/2.2-6;i++){const l=Math.round(Math.sin(i/9)*1.3);coin(clamp(l,-1,1),e+i*2.2,13.2)}}else G.pow[it.t]=G.pmax[it.t]=(9+S.up[it.t]*2.5)*(1+pkOf(it.t));hud(1)}
const QA={l:180,r:0,u:-90,d:90};let qR=null;
function qteStart(r){G.qt=1;G.st='qte';G.qT=1.25;G.qa=pick(['l','r','u','d']);qR=r;$('qar').style.transform=`rotate(${QA[G.qa]}deg)`;$('qte').hidden=false;sfx('hit');sfx('baa');navigator.vibrate?.([40,60,40])}
function qteEnd(ok){$('qte').hidden=true;const r=qR;qR=null;if(ok){G.st='run';G.inv=1.7;G.shake=.3;G.slow=.35;if(r)dropO(r);cri(pick(CRI));sfx('win');puff(G.x,G.y+1,-.4,34,['#ffc21a','#fff','#e3172d'],6,{l:.8});G.score+=500*mult()}else{G.st='run';crash(r)}}
function crash(r){
 if(G.inv>0)return;if(!window.EJRI.stop&&!(G.sh||G.har>0)&&!G.qt&&G.d>(G.stg?G.stg.L*.25:400)&&G.st=='run')return qteStart(r);if(G.sh&&G.har<=0){G.sh=0;G.inv=1.5;G.shake=.4;sfx('hit');puff(G.x,G.y+1,-.3,30,['#bfe6ff','#fff','#e4b53d'],5);if(r)dropO(r);return}if(G.har>0){G.har=0;G.inv=1.6;G.shake=.5;sfx('hit');puff(G.x,G.y+1,-.5,40,['#ff5a1a','#ffc21a','#e3172d'],7);if(r)dropO(r);return}
 G.cb=G.cbT=0;G.st='dead';G.deadT=0;G.shake=.7;sfx('hit');G.vy=0;puff(G.x,G.y+1,-.4,26,['#fff','#ffc21a','#e9d9b8'],5);navigator.vibrate?.(120)}
function dropO(r){const i=obs.indexOf(r);if(i>=0){freeO(r);obs.splice(i,1)}}
function trip(){G.tr++;G.cb=0;G.cbT=0;G.shake=.3;sfx('bump');navigator.vibrate?.(40);if(G.har>0||G.inv>0)return;if(G.trip>0||G.stg?.boss){G.st='dead';G.deadT=0;sfx('hit');return}G.trip=5;sfx('baa')}
function frame(dt){const n=Math.max(1,Math.ceil(dt/.0185));for(let i=1;i<n;i++)step(dt/n,1);step(dt/n,0,dt)}
function step(dt,lite,full=dt){DT=full;
 G.t+=dt;SKYU.t.value+=dt;charT+=dt;windT.value=G.t%600;
 if(G.st=='run'){
  G.tea-=dt;G.cbT-=dt;if(G.stg?.boss&&G.bt&&!G.rm&&G.d>G.stg.L*.7){G.rm=1;G.bt=0;G.gap=6+G.stg.n*.07;RV.g=Math.max(-6,Math.min(RV.g,-3));riv&&cri(riv.n+' !');sfx('horn')}if(G.stg?.boss&&!G.bt){G.gap-=dt*G.sp*(.007+(G.har>0?.05:0));if(G.gap<=0&&G.d>60){G.bt=1;G.co+=50;cri(riv?riv.n+' ✓':'✓','+50');sfx('win')}}if(G.stg&&!G.sprint&&G.d>G.stg.L-150){G.sprint=1;cri('Yalla !','x2');sfx('win')}const boost=(G.har>0?1.22:1)*(G.tea>0?.7:1);G.sp=lerp(G.sp,G.sp0(G.d)*boost,.04);const v=(G.fly>0?1.25:1)*G.sp,od=G.d;G.d+=v*dt;const zi=Math.floor(G.d/ZL);
  G.score+=v*dt*mult()*(G.pow.x2>0?2:1)*1.5;if(!G.stg&&zi!=G.z){G.z=zi;toast(Z[zi%Z.length].name);track_('zones',1);sfx('win')}
  G.dacc=(G.dacc||0)+v*dt;if(G.dacc>10){track_('dist',Math.round(G.dacc));track_('score',Math.floor(G.score),1);G.dacc=0}
  for(const k in G.pow)if(G.pow[k]>0){G.pow[k]-=dt;if(G.pow[k]<=0)hud(1)}G.har-=dt;G.inv-=dt;G.trip-=dt;G.coy=(G.coy||0)-dt;G.buf=(G.buf||0)-dt;
  if(CHG.length&&CHG[0].d<G.d&&!G.ch){CHG.shift();G.ch={l:G.lane,t:0};sfx('baa');navigator.vibrate?.(60)}
  if(G.ch){const c=G.ch;c.t+=dt;if(c.t>.95){if(!c.go){c.go=1;c.z=7;sfx('fire')}const z0=c.z;c.z-=dt*46;if(!c.hit&&z0>-.6&&c.z<1.1&&Math.abs(G.x-c.l*LW)<1.05&&G.y<1.25&&G.fly<=0){c.hit=1;if(G.inv<=0)crash(null)}else if(!c.ok&&c.z<-1.2){c.ok=1;if(!c.hit){combo();G.co+=3}}if(c.z<-46)G.ch=null}}
  while(cur<G.d+175&&!(G.stg&&cur>G.stg.L-48))gen();if(G.stg&&G.d>=G.stg.L-1){stageWin();return}
  const ox=G.x,tx_=G.lane*LW,mvx=(LW/.15)*dt*Math.min(1.35,G.sp/16);G.x=Math.abs(tx_-G.x)<mvx?tx_:G.x+Math.sign(tx_-G.x)*mvx;G.lean=lerp(G.lean||0,(tx_-G.x)*.16,.3);
  if(G.fly>0){G.fly-=dt;G.y=lerp(G.y,12.2,1-Math.exp(-dt*5));G.vy=0;G.gr=false;if(G.fly<=0){G.inv=1.8;for(const r of[...obs])if(r.d<G.d+46&&r.z1>G.d-3)dropO(r)}}
  else{
   // sol sous les pieds
   let fl=0,hit=null,side=null;
   for(const r of obs){if(r.z0>G.d+4||r.z1<G.d-3)continue;const dx=Math.abs(G.x-r.x);if(dx>1.36)continue;const inz=r.z0<G.d+.34&&r.z1>G.d-.3;if(!inz)continue;
    let h=r.h;if(r.k.ramp){h=clamp((G.d-r.z0+.2)/r.l,0,1)*r.h;if(G.y>=h-.75){if(dx<1.25)fl=Math.max(fl,h);continue}}
    if(r.k.w&&G.y>=h-.55){if(dx<1.28)fl=Math.max(fl,h);continue}
    const ph=G.roll>0?.78:1.65;if(G.y>=h-.12||G.y+ph<=r.y0)continue;
    if(dx>.95||(r.in&&dx>.6))side=r;else hit=r}
   for(const r of obs){r.in=r.z0<G.d+.34&&r.z1>G.d-.3;if(!r.nm&&r.z0<G.d-.35){r.nm=1;const dx=Math.abs(G.x-r.x);if(!r.k.w&&dx<.95&&(!G.gr||G.roll>0))combo();else if(dx>=.95&&r.lane===G.pl&&G.t-G.lt<.42){combo();if(G.t-G.lt<.27&&G.t-(G.ls||-9)>7&&!RM){G.ls=G.t;G.slow=.42}}}}
   if(side&&!hit){if(G.lane*LW==side.x&&G.pl!==undefined){G.lane=G.pl;G.x=ox+(ox-side.x>0?.06:-.06);trip()}}
   if(G.st=='run'&&hit)crash(hit);
   const was=G.gr;if(G.y>fl+.02||G.vy>0){G.vy-=35.5*dt;G.y+=G.vy*dt;if(G.gr){G.gr=false;G.coy=.09}if(G.y<=fl&&G.vy<=0){G.y=fl;G.vy=0;G.gr=true;sfx('land');puff(G.x,G.y+.05,0,5,'#e9d9b8',1.4);if(G.buf>0)act('u')}}else{if(fl>0&&!was)G.gr=true;G.y=fl;G.vy=0;G.gr=true}
   if(fl>2.5&&G.gr)G.rf=(G.rf||0)+v*dt,G.roofM+=v*dt;if(G.rf>10){track_('roofs',10);G.rf-=10}
   if(G.roll>0)G.roll-=dt}
  // dinars
  const mag=G.pow.magnet>0;for(let i=coins.length-1;i>=0;i--){const c=coins[i],z=c.d-G.d;if(z<-4){coins.splice(i,1);continue}if(z<(mag?13:1.1)){const py=G.y+(G.roll>0?.45:.95);if(mag&&Math.abs(c.y-py)<3.4){c.g=Math.min(1,c.g+dt*5);c.x=lerp(c.x,G.x,c.g*.4);c.y=lerp(c.y,py,c.g*.4);c.d=lerp(c.d,G.d+.2,c.g*.35)}if(Math.abs(c.d-G.d)<.95&&Math.abs(c.x-G.x)<.95&&Math.abs(c.y-py)<1.15){coins.splice(i,1);G.co+=G.sprint?2:1;G.gap-=.13;G.score+=5*mult();sfx('coin');track_('coins',1);if(G.co%2)puff(G.x,G.y+1.1,-.3,3,['#ffe27a','#ffc21a'],2.2,{l:.35});hud()}}}
  for(let i=items.length-1;i>=0;i--){const t=items[i];if(t.d<G.d-5){world.remove(t.g);items.splice(i,1)}else if(Math.abs(t.d-G.d)<1&&Math.abs(t.x-G.x)<1.15&&Math.abs(t.y-G.y-.9)<1.6){world.remove(t.g);items.splice(i,1);take(t)}}
  if((S.stars[100]||0)&1&&Q&&G.gr)puff(G.x+rnd(-.15,.15),G.y+.15,.3,1,['#ffd34d','#ffb01a','#fff1b8'],.7,{l:.5,g:-.5,vz:3});if(G.har>0&&Q)puff(G.x+rnd(-.2,.2),G.y+.5,.4,1,['#ff4a1a','#ffb01a','#ffe27a'],1.4,{g:-3,l:.4,vz:5});
  if(!lite&&Q&&G.gr&&G.fly<=0&&G.y<.1&&G.roll<=0){const k=Math.floor(G.phase/PI);if(k!=G.sf){G.sf=k;const z=Z[G.stg?.z??zoneAt(G.d)],gz=geoOf(G.stg?.z??zoneAt(G.d));if(z.wet)puff(G.x+(k%2?.14:-.14),.05,.15,4,['#dfe9f2','#b9cad8'],1.5,{l:.3,up:1.3,vz:2});else if(gz>2)puff(G.x+(k%2?.14:-.14),.05,.2,3,z.tr.lc,.8,{l:.45,g:1.5,vz:2.5})}}if(!lite){if(G.t-(G.ht||0)>.09||G.t<(G.ht||0)){G.ht=G.t;hud();powUI();stageHud()}comboUI();{const dn=G.trip>0||(G.stg?.boss&&G.stg.L-G.d<220&&!G.bt)?1:0;if(dn!=G.dn){G.dn=dn;$('dng').classList.toggle('on',!!dn)}if(dn&&G.t-(G.hb||0)>.62){G.hb=G.t;sfx('heart')}}}}
 if(G.st=='win'){G.wt+=dt;const v=Math.max(0,G.sp*(1-G.wt/1.1));G.d+=v*dt;G.x=lerp(G.x,0,1-Math.exp(-dt*4));G.lean=0;G.y=Math.max(0,G.y-14*dt);G.gr=true;G.vv=v;if(Math.random()<.5)puff(G.x+rnd(-3.5,3.5),rnd(3,5.5),-rnd(-2,3),2,['#e3172d','#fff','#ffc21a','#0b5cc4','#1c8a62'],1.5,{l:2.4,g:2.2});if(G.wt>2.7){winUI()}}
 if(G.st=='dead'){G.deadT+=dt;let f=0;for(const r of obs)if(r.k.w&&!r.k.ramp&&Math.abs(G.x-r.x)<1&&r.z0<G.d-.2&&r.z1>G.d&&G.y>r.h-.3)f=r.h;G.y=Math.max(f,G.y-9*dt);if(G.deadT>.55&&!G.b2){G.b2=1;sfx('baa')}if(G.deadT>1.5&&!G.asked){G.asked=1;askRevive()}}
 // déplacement des objets
 for(let i=obs.length-1;i>=0;i--){const r=obs[i];if(r.fx!==undefined){const t=sm(46,17,r.d-G.d);r.x=lerp(r.fx,r.lane*LW,t);r.g.position.x=r.x;if(r.ty=='camel'){r.g.position.y=t<1?Math.abs(Math.sin(G.t*5))*.06:0;r.g.rotation.z=t<1?Math.sin(G.t*5)*.03:0}}if(r.k.roll)r.g.rotation.x=G.d*2.6;if(r.mv){const e=r.d-G.d,s=clamp(e,-99,70)*r.mv;r.z0=r.d+s;r.z1=r.z0+r.l;r.g.position.z=-(r.z0+r.l/2);if(e<48&&!r.hn){r.hn=1;sfx('horn')}}{const f=r.z0-G.d>(mob?48:85);if(r.g.userData.f!==f){r.g.userData.f=f;for(const m of r.g.children)if(m.userData.far)m.visible=!f}const c=r.z0-G.d<(mob?22:42);if(r.g.userData.c!==c){r.g.userData.c=c;for(const m of r.g.children)m.castShadow=c&&![MAT.glow,MAT.ao,MAT.clear,MAT.inner,MAT.decal,MAT.sign,MAT.veh].includes(m.material)}}if(r.z0>G.d+VD+2)r.g.visible=false;else if(r.z1>=G.d-1.1)r.g.visible=true;if(r.z1<G.d-1.1&&Math.abs(r.x-cam.position.x)<1.75&&r.g.visible)r.g.visible=false;if(r.z1<G.d-9){freeO(r);obs.splice(i,1)}}
 if(lite)return;dt=full;if(MAT.sea.normalMap)MAT.sea.normalMap.offset.set(G.t*.012,G.t*.02);stepWalkers(dt);
 stepSegs(G.d);world.position.z=G.d;atmo(Z[zoneAt(G.d+(G.st=='menu'?0:6))],1-Math.exp(-dt*2.2));
 if(G.st=='menu'&&!Z[zoneAt(0)].night){sun.position.set(-26,30,27);sun.intensity=Z[zoneAt(0)].si*.5}
 let n=0;const sp=G.t*4.2;for(const c of coins){if(n>=170)break;const z=c.d-G.d;if(z>110)continue;_e.set(0,sp-c.d*.22,0);_m.compose(_p.set(c.x,c.y+Math.sin(sp*.7+c.d)*.05,-z),_q.setFromEuler(_e),_s.set(1,1,1));for(const m of coinM)m.setMatrixAt(n,_m);n++}for(const m of coinM){m.count=n;m.instanceMatrix.needsUpdate=true}
 for(const t of items){t.g.rotation.y=G.t*2.4;t.g.position.y=t.y+Math.sin(G.t*4)*.12}
 // héros
 if(!hero)return;const H=hero,R=H.root;if(G.st=='menu'||G.st=='load'){R.position.set(0,0,0);R.rotation.set(0,G.spin||0,0);H.setIdle(charT)}
 else{R.position.set(G.x,G.y,0);R.rotation.set(0,PI-clamp((G.lean||0)*2.2,-.6,.6),0);R.rotation.z=(G.lean||0)*.55;G.phase+=dt*(10.4+G.sp*.17);
  if(G.st=='win'||(G.st=='over'&&G.wt>1)){if(G.vv>2.5)H.setRun(G.phase,1);else H.setCheer(G.t)}else if(G.st=='dead')H.setFall(G.deadT);else if(G.fly>0)H.setFly(G.t),R.position.y+=.06;else if(G.roll>0)H.setRoll(1-G.roll/.62);else if(!G.gr){G.air=(G.air||0)+dt;H.setJump(G.air)}else{G.air=0;H.trip=G.trip>4.5;H.setRun(G.phase,1)}
  R.visible=!(G.inv>0&&G.inv%.2<.07&&G.st=='run')}
 if(G.st=='menu')R.visible=true;
 stepRival(dt);
 carp.visible=G.fly>0;if(carp.visible){carp.position.set(G.x,G.y+.0+Math.sin(G.t*6)*.05,0);carp.rotation.set(Math.sin(G.t*5)*.05,0,(G.lean||0)*.9)}
 shield.visible=G.har>0||(G.sh>0&&G.st=='run'&&G.t-(G.shT||0)<1.4);if(shield.visible){const b=G.har<=0;shield.material.color.set(b?'#8fd0ff':'#ff5a1a');shield.material.emissive.set(b?'#1a6fb8':'#ff3a00');shield.position.set(G.x,G.y+.95,0);shield.scale.setScalar(1.25+Math.sin(G.t*9)*.04);shield.rotation.y=G.t*3;shield.material.opacity=G.har<=0?.07:G.har<2?.12+.1*Math.sin(G.t*18):.24}
 // le bélier
 const near=G.st=='win'?14:G.st=='qte'?1.5:G.st=='run'&&G.stg?.boss?2.9:G.st=='dead'?.5+Math.max(0,3-G.deadT*4.4):G.t<2.6||G.trip>0?3.1:9;G.cz=lerp(G.cz??3,near,1-Math.exp(-dt*(G.st=='dead'?9:2.6)));const sv=G.st=='run'||G.st=='dead'||G.st=='qte';blob.position.set(G.x,(G.st=='menu'?0:G.y)+.025,0);blob.visible=G.fly<=0&&(G.gr||G.st=='menu'||G.st=='win'||G.st=='over')&&R.visible;blob.scale.setScalar(G.st=='dead'||G.roll>0?1.35:1);blob2.position.set(ship.root.position.x,ship.root.position.y+.02,ship.root.position.z);blob2.rotation.y=ship.root.rotation.y;ship.root.visible=blob2.visible=G.st=='menu'||(sv&&G.cz<7.5&&(G.y<2.5||G.st=='dead'));
 if(G.st=='menu'){ship.root.position.set(1.05,0,-.75);ship.root.rotation.y=-.5;ship.run(Math.sin(G.t*.8)*.12,.12);ship.h.rotation.y=Math.sin(G.t*.9)*.3}else{G.sx=lerp(G.sx||0,G.x+(G.st=='dead'?1:.45),1-Math.exp(-dt*7));ship.root.position.set(G.sx,G.st=='dead'?G.y:0,G.cz);ship.root.rotation.y=PI+(G.st=='dead'&&G.cz<1.6?.7:0);ship.h.rotation.y=0;ship.run(G.st=='dead'&&G.cz<1.4?G.t*5:G.phase*1.1,G.st=='dead'&&G.cz<1.4?.18:1)}
 {const c=G.st=='run'||G.st=='qte'||G.st=='dead'?G.ch:null;chM.visible=!!c&&!c.go;if(chM.visible){chM.position.set(c.l*LW,.05,-14);chM.material.opacity=.28+.3*Math.abs(Math.sin(c.t*13))}if(c&&c.go){ship.root.visible=blob2.visible=true;ship.root.position.set(c.l*LW,0,c.z);ship.root.rotation.y=PI;blob2.position.set(c.l*LW,.03,c.z);ship.run(G.t*26,1.25);if(Q)puff(c.l*LW,.2,c.z+.8,2,['#cdbb98','#e9d9b8'],1.6,{l:.5,vz:4})}}
 stepP(dt);
 if(geoOf(zoneAt(G.d))==0&&Math.random()<.12)puff(G.x+rnd(-7,7),rnd(3,6),-rnd(4,24),1,['#f04a9c','#ff86c0','#fff'],.5,{l:3,g:.35});
 if(geoOf(zoneAt(G.d))==5&&Math.random()<.3)puff(G.x+rnd(-7,7),rnd(.2,2),-rnd(4,20),1,'#ffd9a0',.6,{l:1.6,g:-.1});
 // caméra
 const as=cam.aspect,port=as<.8;G.shake=Math.max(0,G.shake-dt);const sh=RM?0:G.shake*.35;bend.value.set(RM?0:Math.sin(G.d*.0032)*.00042,-.00088);
 if(G.st=='menu'||G.st=='load'){const L=as>1.1;cam.fov=port?44:36;cam.position.set(L?-.55:.42,1.5,port?5.7:4.4);cam.lookAt(L?.68:.38,port?.58:1,-.4);cam.updateProjectionMatrix();bend.value.set(0,-.00088)}
 else{const g=G.gr||G.fly>0||G.st=='dead'?G.y:Math.min(G.y,G.cy+.9);G.cy=lerp(G.cy,g,1-Math.exp(-dt*(G.fly>0?4:6)));const F=clamp((G.sp-13)/16,0,1)*7+(G.har>0?6:0)+(G.sprint?4:0);const f=(port?66:56)+F;if(Math.abs(cam.fov-f)>.05){cam.fov=lerp(cam.fov,f,.08);cam.updateProjectionMatrix()}
  cam.position.set(G.x*.78+rnd(-sh,sh),G.cy+(port?4.1:3.7)+rnd(-sh,sh),port?6.6:6.1);cam.lookAt(G.x*.84,G.cy+1.25,-6.5)}
 if(G.st=='win'||(G.st=='over'&&G.wt>1)){const a=sm(0,1.7,G.wt)*PI*.9,r=lerp(6.2,port?4.6:4.2,sm(0,1.7,G.wt));cam.position.set(G.x+Math.sin(a)*r,lerp(G.cy+3.8,1.55,sm(0,1.7,G.wt)),Math.cos(a)*r);cam.lookAt(G.x,lerp(1.25,port?.75:1.1,sm(0,1.7,G.wt)),0);cam.fov=lerp(cam.fov,port?50:42,.05);cam.updateProjectionMatrix();bend.value.x=0}
 {const s=G.stg,k=s&&!s.menu&&(s.k=='fast'&&s.n>=9||s.boss&&s.n>=40)&&G.st!='menu'?sm(.62,.74,G.d/s.L)*(1-sm(.965,.995,G.d/s.L)):0;G.storm=k;scene.fog.far=lerp(VD+4,70,k);scene.fog.near=lerp(scene.fog.near,6,k);if(k>.05&&Q&&Math.random()<k){const gz=geoOf(s.z);puff(G.x+rnd(-7,7),rnd(.3,4),-rnd(3,20),2,gz>2?['#e9c48c','#f3dcae']:['#dfe6ee','#fff'],1,{l:1.1,g:0,vz:9})}}
 weather(dt);sky.position.copy(cam.position)}

/* ---------- Interface ---------- */
function show(id){for(const s of['menu','hud'])$(s).hidden=s!=id;$('ov').hidden=true}
function card(h){$('card').innerHTML=h;$('ov').hidden=false;$('card').querySelector('button')?.focus({preventScroll:true})}
const day=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const prizeAt=id=>+Object.keys(PRIZE).find(k=>PRIZE[k]==id)||0;
const chips=c=>{const p=c.pk,L=[];if(p.all)L.push([`Bonus +${p.all*100|0} %`]);for(const k of['magnet','x2','shoes','carpet'])if(p[k])L.push([PNM[k]+` +${Math.round(p[k]*100)} %`]);if(p.co)L.push([`${tr('coins')} +${Math.round(p.co*100)} %`]);if(p.fish)L.push([PNM.fish]);if(p.har)L.push([PNM.har+' +1']);return L.map(x=>`<em>${x[0]}</em>`).join('')};
function teamUI(){card(`<h2>${S.own.length} / ${CH.length} &nbsp;<small class="tb">${tr('coins')} +${Math.round(team()*100)} %</small></h2><div class="tm">${CH.map((c,i)=>{const o=S.own.includes(c.id);return`<button data-a="pick:${i}" class="${o?'':'lk'} ${c.id==S.sel?'on':''}"><img src="${AU(`p_${c.id}.jpg`)}" alt="" loading="lazy"><i>${c.w}</i><b>${c.n}</b>${o?'':`<span>${prizeAt(c.id)?tr('stage')+' '+prizeAt(c.id):`<i class="dt"></i>${nf(c.p)}`}</span>`}</button>`}).join('')}</div><div class="acts"><button class="btn w" data-a="close">${tr('close')}</button></div>`)}
let vi=0;function menuUI(){$('mdt').textContent=nf(S.dt);$('mbest').textContent=tr('best')+' '+nf(S.best);const c=CH[vi];$('cn').textContent=c.n;const own=S.own.includes(c.id);$('cd').innerHTML=(LN=='fr'?`${c.d}<br>`:'')+`<span class="chs"><em class="pwr">${c.w}</em>${chips(c)}</span>`+(own?'':`<span class="prc"><i class="dt"></i>${nf(c.p)}${prizeAt(c.id)?` &nbsp; ${tr('stage')} ${prizeAt(c.id)}`:''}</span>`);$('tmn').textContent=S.own.length+'/'+CH.length;$('bfree').disabled=!own;$('mstar').textContent=totStars()+' ★';$('play').innerHTML=own?`<small>${CHAP[Math.min(9,(S.unl-1)/10|0)].n}</small>${tr('stage')} ${S.unl}`:S.dt>=c.p?tr('unlock'):tr('miss',nf(c.p-S.dt));$('play').disabled=!own&&S.dt<c.p;$('bgift').disabled=S.day==day();$('blg').textContent=LG[LN][0];$('bqt').textContent={auto:'Auto',0:'Eco',1:'HD',2:'Max'}[S.q];mutes()}
function langUI(){card(`<h2>${tr('lang')}</h2><div class="lgs">${Object.keys(LG).map(l=>`<button class="lg ${l==LN?'on':''}" data-a="lang:${l}">${LG[l][0]}</button>`).join('')}</div><div class="acts"><button class="btn w" data-a="close">${tr('close')}</button></div><p style="font-size:13px;margin-top:14px" dir="ltr">3D: Microsoft Rocketbox (MIT); Car Concept, © Eric Chadwick / DGG, Khronos glTF Sample Assets (CC BY 4.0, modified); Pot of Coals, © DGG (CC BY 4.0, modified); Poly Haven, Lantern, Barramundi Fish (CC0); three.js (MIT)</p>`)}
function mutes(){document.querySelectorAll('[data-mute]').forEach(b=>b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z" fill="currentColor" stroke-linejoin="round"/>${S.mute?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M16.500 9a4.500 4.500 0 010 6M19 6.500a8 8 0 010 11"/>'}</svg>`)}
function sel(k){vi=(k+CH.length)%CH.length;if(S.own.includes(CH[vi].id)){S.sel=CH[vi].id;save()}setHero(CH[vi].id);G.spin=0;sfx('ui');menuUI()}
function misUI(){const r=claimSet();const ms=missions();card(`<h2>${tr('mis')}</h2>${r?`<p><b>${tr('mdone')}</b> +${nf(r)}, x${mult()}</p>`:''}<p>${tr('mall')} (x${mult()+1})</p>${ms.map((m,i)=>{const p=Math.min(S.prog[i],m.n);return`<div class="li"><b>${MT[m.ty](m.n)}</b><span>${nf(p)} / ${nf(m.n)}</span><div class="pg"><i style="width:${p/m.n*100}%"></i></div></div>`}).join('')}<div class="acts"><button class="btn" data-a="close">${tr('close')}</button></div>`);if(G.st=='menu')menuUI()}
const UPD=['magnet','x2','shoes','carpet'];
function shopUI(){card(`<h2>${tr('shop')}</h2><p class="d" style="font-size:26px"><i class="dt"></i>${nf(S.dt)}</p><div class="li"><b>${tr('har')} (${S.har})</b><button class="btn" data-a="har" ${S.dt<200?'disabled':''}>200</button></div>${UPD.map(k=>{const l=S.up[k],p=300*2**l;return`<div class="li"><b>${PNM[k]}</b>${l>=5?`<span>${tr('max')}</span>`:`<button class="btn" data-a="up:${k}" ${S.dt<p?'disabled':''}>${nf(p)}</button>`}<div class="pg"><i style="width:${l*20}%"></i></div></div>`}).join('')}<div class="acts"><button class="btn w" data-a="close">${tr('close')}</button></div>`)}
let chP=null;const COF=o=>`<svg viewBox="0 0 64 56"><path d="M8 ${o?14:22}a14 14 0 0114-14h20a14 14 0 0114 14v${o?2:4}H8z" fill="#ffc531" stroke="#8a5200" stroke-width="2.500" ${o?'transform="rotate(-9 8 20)"':''}/><path d="M8 26h48v22a4 4 0 01-4 4H12a4 4 0 01-4-4z" fill="#c9780a" stroke="#8a5200" stroke-width="2.500"/><path d="M8 34h48" stroke="#8a5200" stroke-width="2.500"/><rect x="27" y="22" width="10" height="14" rx="2.500" fill="#fff3b0" stroke="#8a5200" stroke-width="2"/></svg>`;
function chestUI(n){const b=60+n*6;chP=[{d:b*8},{d:b*2},{h:2+(n/40|0)}].sort(()=>Math.random()-.5);return`<div class="cof">${[0,1,2].map(i=>`<button data-a="chest:${i}" aria-label="${tr('chest')} ${i+1}">${COF(0)}<b>?</b></button>`).join('')}</div>`}
function chestPick(i){if(!chP)return;const P=chP,w=P[i];chP=null;if(w.d)S.dt+=w.d;else S.har+=w.h;save();const B=[...document.querySelectorAll('.cof button')],sh=k=>{const p=P[k];B[k].innerHTML=COF(1)+`<b>${p.d?`<i class="dt"></i>${nf(p.d)}`:PNM.har+' +'+p.h}</b>`};B.forEach(b=>b.disabled=true);B[i].classList.add('shk');sfx('roll');setTimeout(()=>sfx('heart'),260);setTimeout(()=>{B[i].classList.remove('shk');B[i].classList.add('got');sh(i);sfx(w.d==Math.max(...P.map(p=>p.d||0))?'win':'pow')},900);setTimeout(()=>B.forEach((b,k)=>{if(k!=i){sh(k);b.classList.add('los')}}),1700)}
let rvT;function askRevive(){const p=100*2**G.rev;const can=S.dt+G.co>=p;if(!can||G.rev>3)return over();card(`<h2>${tr('ram')}</h2><div class="pg"><i id="rv" style="width:100%;transition:width 5s linear"></i></div><div class="acts"><button class="btn go" data-a="revive"><i class="dt"></i>${tr('cont',p)}</button><button class="btn w" data-a="over">${tr('end')}</button></div>`);requestAnimationFrame(()=>requestAnimationFrame(()=>$('rv')&&($('rv').style.width='0')));clearTimeout(rvT);rvT=setTimeout(over,5200)}
function revive(){clearTimeout(rvT);let p=100*2**G.rev;const u=Math.min(p,G.co);G.co-=u;S.dt-=p-u;G.rev++;for(const r of[...obs])if(r.z1>G.d-8&&r.z0<G.d+55)dropO(r);Object.assign(G,{st:'run',inv:2.5,trip:0,vy:0,b2:0,asked:0,roll:0,cz:4,sp:G.sp*.75});$('ov').hidden=true;hud(1);save()}
function over(){clearTimeout(rvT);if(G.st=='over')return;G.wt=0;if(G.stg)return failUI();const sc=Math.floor(G.score),nb=sc>S.best;track_('score',sc,1);S.best=Math.max(S.best,sc);S.dt+=G.co+bonusCo();G.st='over';$('dng').classList.remove('on');G.dn=0;G.b2=G.asked=0;const r=claimSet();save();if(nb)sfx('win');
 card(`<h2>${tr(nb?'newrec':'bravo')}</h2><div class="d big">${nf(sc)}</div><div class="st"><div><b>${nf(G.d)} m</b>${tr('dist')}</div><div><b>+${nf(G.co)}</b>${tr('coins')}</div><div><b>${Z[zoneAt(G.d)].name}</b></div></div>${r?`<p><b>${tr('mdone')}</b> +${nf(r)}, x${mult()}</p>`:''}<div class="acts"><button class="btn go" data-a="again">${tr('retry')}</button><button class="btn w" data-a="menu">${tr('menu')}</button></div>`)}
let cdT;function resume(){$('ov').hidden=true;let n=3;const e=$('cdn');clearTimeout(cdT);(function k(){if(G.st!='pause')return e.hidden=true;if(!n){e.hidden=true;G.st='run';last=performance.now();return}e.hidden=false;e.textContent=n--;e.style.animation='none';e.offsetWidth;e.style.animation='';sfx('ui');cdT=setTimeout(k,620)})()}
function pause(){if(G.st=='pause'){clearTimeout(cdT);$('cdn').hidden=true;return pauseUI()}if(G.st!='run')return;G.st='pause';pauseUI()}
function pauseUI(){card(`<h2>${tr('pause')}</h2><p style="font-size:14px" dir="ltr">${Math.round(1000/Math.max(ft,1))} FPS, ${['Eco','HD','Max'][Q]}${DS<1?' '+Math.round(DS*100)+'%':''}</p><div class="acts"><button class="btn go" data-a="resume">${tr('resume')}</button><button class="btn" data-a="mis">${tr('mis')}</button><button class="btn w" data-a="snd">${tr(S.mute?'son':'soff')}</button><button class="btn w" data-a="quit">${tr('end')}</button></div>`)}
function sound(){S.mute=!S.mute;if(master)master.gain.value=S.mute?0:.8;save();mutes()}
function ui(a){sfx('ui');if(a=='close'){if(G.st=='pause'){pauseUI();return}$('ov').hidden=true;menuUI()}
 if(a=='har'&&S.dt>=200){S.dt-=200;S.har++;save();shopUI()}if(a.startsWith('up:')){const k=a.slice(3),p=300*2**S.up[k];if(S.dt>=p&&S.up[k]<5){S.dt-=p;S.up[k]++;save();sfx('pow');shopUI()}}
 if(a.startsWith('pick:')){$('ov').hidden=true;sel(+a.slice(5))}if(a.startsWith('chest:'))chestPick(+a.slice(6));if(a=='revive')revive();if(a=='over')over();if(a.startsWith('lang:')){S.lang=a.slice(5);setLang(S.lang);save();menuUI();langUI()}if(a=='again')start();if(a.startsWith('stage:'))start(+a.slice(6));if(a.startsWith('intro:')){const n=+a.slice(6);introUI(n)}if(a=='map'){toMenu();mapUI()}if(a=='imap'){$('ov').hidden=true;if(G.st!='menu'){toMenu();mapUI()}}if(a=='menu')toMenu();if(a=='resume')resume();if(a=='mis')misUI();if(a=='snd'){sound();pauseUI()}if(a=='quit'){G.st='dead';over()}}
function gift(){if(S.day==day())return;const y=new Date;y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();S.streak=S.day==ys?S.streak+1:1;S.day=day();const n=100+50*Math.min(8,S.streak);S.dt+=n;S.har++;save();sfx('win');card(`<h2>${tr('gift')} ${S.streak}</h2><p class="d" style="font-size:30px"><i class="dt"></i>+${n}</p><p><b>${tr('har')} +1</b></p><p>${tr('daily')}</p><div class="acts"><button class="btn go" data-a="close">${tr('close')}</button></div>`);menuUI()}
function bindUI(){
 $('play').onclick=()=>{const c=CH[vi];audio();if(!S.own.includes(c.id)){if(S.dt>=c.p){S.dt-=c.p;S.own.push(c.id);S.sel=c.id;save();sfx('win');puff(0,1.6,.4,50,['#e3172d','#fff','#ffc21a'],4,{l:1.1});menuUI()}return}S.sel=c.id;introUI(S.unl)};
 $('bfree').onclick=()=>{const c=CH[vi];audio();if(S.own.includes(c.id)){S.sel=c.id;start()}};$('bmap').onclick=()=>{audio();mapUI()};$('mapx').onclick=()=>{$('map').hidden=true;$('menu').hidden=false;menuUI()};$('mapb').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b){sfx('ui');introUI(+b.dataset.n)}});
 $('prev').onclick=()=>{audio();sel(vi-1)};$('next').onclick=()=>{audio();sel(vi+1)};$('bteam').onclick=()=>{audio();teamUI()};$('bmis').onclick=()=>{audio();misUI()};$('bshop').onclick=()=>{audio();shopUI()};$('bgift').onclick=()=>{audio();gift()};$('bpause').onclick=pause;$('har').onclick=()=>act('h');
 $('blang').onclick=()=>{audio();langUI()};$('bq').onclick=()=>{S.q={auto:'0',0:'1',1:'2',2:'auto'}[S.q];save();setQ();menuUI()};document.querySelectorAll('[data-mute]').forEach(b=>b.onclick=()=>{audio();sound()});
 $('card').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)ui(b.dataset.a)});
 const KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',KeyA:'l',KeyQ:'l',KeyD:'r',KeyW:'u',KeyZ:'u',KeyS:'d',Space:'h'};
 addEventListener('keydown',e=>{if(e.code=='Escape'||e.code=='KeyP'){if(G.st=='run')pause();else if(G.st=='pause'&&!$('ov').hidden)ui('resume');return}if((G.st=='run'||G.st=='qte')&&KM[e.code]){e.preventDefault();if(!e.repeat)act(KM[e.code])}else if(G.st=='menu'&&$('ov').hidden){if(e.code=='ArrowLeft')$('prev').click();if(e.code=='ArrowRight')$('next').click()}});
 let sx,sy,on=0,lt=0,px,ld='',id=-1;const el=document;
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button,.card,#map'))return;sx=px=e.clientX;sy=e.clientY;on=1;ld='';id=e.pointerId});
 el.addEventListener('pointermove',e=>{if(!on||e.pointerId!=id)return;if(G.st=='menu'){G.spin=(G.spin||0)+(e.clientX-px)*.012;px=e.clientX;return}const dx=e.clientX-sx,dy=e.clientY-sy,T=ld?34:20;if(Math.max(Math.abs(dx),Math.abs(dy))<T)return;const a=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');sx=e.clientX;sy=e.clientY;if(a!=ld)act(a);ld=a});
 const up=e=>{if(on&&!ld&&G.st=='run'){const n=performance.now();if(n-lt<300){act('h');lt=0}else lt=n}on=0};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',()=>on=0);
 el.addEventListener('contextmenu',e=>e.preventDefault());el.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.st=='qte')qteEnd(0);pause();AC?.suspend()}else AC?.resume()})}

/* ---------- Démarrage ---------- */
let last=0,ft=16,fc=0;
/* Pas de temps lissé : le défilement reste régulier même si l'écran livre des images irrégulières */
let sdt=1/60,err=0;
function loop(t){requestAnimationFrame(loop);if(window.EJRI.stop)return;const raw=t-last;last=t;if(G.st=='pause'||document.hidden)return;
 const r=Math.min(.12,raw/1000||.016);if(raw>1500||r>sdt*2.6)sdt=r,err=0;else{sdt=lerp(sdt,r,.12);err=clamp(err+r-sdt,-.05,.05);}const c=err*.12;err-=c;let dt=Math.max(.004,sdt+c);
 G.slow=Math.max(0,(G.slow||0)-r);if(G.st=='run'&&G.slow>0)dt*=lerp(1,.32,Math.min(1,G.slow*7));if(G.st=='qte'){G.qT-=r;$('qr').style.transform=`scale(${1+Math.max(0,G.qT)*1.1})`;dt*=.08;if(G.qT<=0)qteEnd(0)}
 frame(dt);draw();if(G.st=='run'||G.st=='menu'&&G.t>1.2)adapt(raw)}
const tick=()=>new Promise(r=>setTimeout(r,0));
async function boot(){setLang(S.lang||guessLang());
 const pr=(p,m)=>{$('lbar').style.width=p+'%';if(m)$('lmsg').textContent=m;return tick()};
 await Promise.race([Promise.all([document.fonts.load('60px Lalezar','Ejri'),document.fonts.load('60px Lalezar','قابس')]).catch(()=>0),new Promise(r=>setTimeout(r,3500))]);
 await pr(8);makeSigns();initGL();initP();for(const c of[NPC[0],FAR])loadRig(c).catch(()=>0);let dn=0;const st=p=>p.then(r=>(pr(8+ ++dn*7),r));await pr(9,tr('load'));const[,,,sh,cm]=await Promise.all([st(loadMats()),st(loadAnims()),st(loadSkies()),st(loadRig({id:'sheep'})),st(js('camel')),st(loadRig(CH.find(c=>c.id==S.sel)||CH[0]))]);{const d=cm,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(un64(d.p,Float32Array),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(un64(d.n,Int8Array)).map(v=>v/127),3));g.setAttribute('uv',new THREE.BufferAttribute(un64(d.u,Float32Array),2));g.setAttribute('skinIndex',new THREE.BufferAttribute(un64(d.si,Uint8Array),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(un64(d.sw,Uint8Array),4,true));g.setIndex(new THREE.BufferAttribute(un64(d.i,Uint16Array),1));camelG=bakeStatic({d,g})}for(const[c,k,u]of[[NPC[0],'idle',.2],[FAR,'idle',.5],...(mob?[]:[[NPC[2],'idlef',.4],[NPC[4],'wave',.35]])])try{bakeMan(c,await loadRig(c),k,u)}catch(e){console.warn(e)}for(const c of[NPC[0],FAR])try{bakePose(c,await loadRig(c))}catch(e){console.warn(e)}await pr(52,tr('load'));props();await pr(58);
 for(let i=0;i<Z.length;i++){buildZone(i);await pr(60+i*3.4,Z[i].name+'…')}
 coinM=TPL.coin.map(([g,k])=>{const m=new THREE.InstancedMesh(g,MAT[k],170);m.frustumCulled=false;m.castShadow=false;scene.add(m);return m});
 carp=inst(TPL.carpet);scene.add(carp);ship=makeSheep(sh);fin=inst(finishB());world.add(fin);initRain();scene.add(ship.root);chM=new THREE.Mesh(new THREE.PlaneGeometry(2.3,42,1,12).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:'#ff1a2e',transparent:true,opacity:.4,depthWrite:false,map:chTex()}));chM.frustumCulled=false;chM.visible=false;chM.renderOrder=2;scene.add(chM);const bm=MAT.ao.clone();bm.opacity=.62;blob=new THREE.Mesh(new THREE.PlaneGeometry(1.05,1.05).rotateX(-PI/2),bm);blob2=new THREE.Mesh(new THREE.PlaneGeometry(1,1.9).rotateX(-PI/2),bm);blob.frustumCulled=blob2.frustumCulled=false;scene.add(blob,blob2);shield=new THREE.Mesh(new THREE.IcosahedronGeometry(1,3),new THREE.MeshStandardMaterial({color:'#ff5a1a',emissive:'#ff3a00',emissiveIntensity:1.2,transparent:true,opacity:.24,roughness:.1,depthWrite:false}));scene.add(shield);
 vi=Math.max(0,CH.findIndex(c=>c.id==S.sel));bindUI();await setHero(CH[vi].id);for(const k in T_){const t=await T_[k];if(t)ren.initTexture(t)}await pr(90);toMenu();await pr(95);
 // précompile les matériaux
 ren.compile(scene,cam);
 if('serviceWorker'in navigator&&/onrender\.com$|^localhost$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>0);
 loadWalkers();window.EJRI={ch:()=>G.ch,chestUI,qteStart,qteEnd,RV,riv:()=>riv,stageOf,CHAP,mapUI,introUI,winUI,cl:()=>coins.length,W:WALK,setHero,Z_:()=>hero,G,S,step,draw,act,start,gen,obs:()=>obs,Z,Q:q=>{Q=q;applyQ()},ZL,ren,over,ui,cri,combo,frame,setLv};
 await pr(100);requestAnimationFrame(loop);$('load').style.opacity=0;setTimeout(()=>$('load').remove(),500)}
boot().catch(e=>{console.error(e);$('lmsg').textContent='Ton navigateur n’a pas pu lancer la 3D. Essaie avec Chrome à jour.'});
</script></body></html>
