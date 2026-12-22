#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define PI 3.14159265f
typedef struct{float x,y,z;}V;
static float EX=1;static int W,H;static float U; /* pixels par unite */
static float *Z;static V *C,*N;static float *G,*T; /* gloss, translucidite */
static unsigned int sd=1;static float R(){sd=sd*1664525u+1013904223u;return ((sd>>8)&0xffff)/65535.f;}
static float RR(float a,float b){return a+(b-a)*R();}
static V v(float x,float y,float z){V r={x,y,z};return r;}
static V nrm(V a){float l=sqrtf(a.x*a.x+a.y*a.y+a.z*a.z)+1e-9f;return v(a.x/l,a.y/l,a.z/l);}
static V mix(V a,V b,float t){return v(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,a.z+(b.z-a.z)*t);}
static V mul(V a,float k){return v(a.x*k,a.y*k,a.z*k);}
static V hex(unsigned h){return v(powf(((h>>16)&255)/255.f,2.2f),powf(((h>>8)&255)/255.f,2.2f),powf((h&255)/255.f,2.2f));}
static float dotv(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static float cl(float a,float b,float c){return a<b?b:a>c?c:a;}
static float hsh(int x,int y){unsigned n=x*374761393u+y*668265263u;n=(n^(n>>13))*1274126177u;return ((n^(n>>16))&0xffff)/65535.f;}
static float ns(float x,float y){int i=floorf(x),j=floorf(y);float u=x-i,w=y-j;u=u*u*(3-2*u);w=w*w*(3-2*w);return (hsh(i,j)*(1-u)+hsh(i+1,j)*u)*(1-w)+(hsh(i,j+1)*(1-u)+hsh(i+1,j+1)*u)*w;}
static float fbm(float x,float y){return (ns(x,y)*.5f+ns(x*2.1f,y*2.1f)*.27f+ns(x*4.3f,y*4.3f)*.15f+ns(x*8.7f,y*8.7f)*.08f);}
static void init(int w,int h,float u){W=w;H=h;U=u;Z=realloc(Z,w*h*4);C=realloc(C,w*h*12);N=realloc(N,w*h*12);G=realloc(G,w*h*4);T=realloc(T,w*h*4);for(int i=0;i<w*h;i++){Z[i]=-1;C[i]=v(0,0,0);N[i]=v(0,0,1);G[i]=0;T[i]=0;}}
static inline void put(int px,int py,float z,V c,V n,float g,float t){if(px<0||py<0||px>=W||py>=H)return;int i=py*W+px;if(z>Z[i]){Z[i]=z;C[i]=c;N[i]=n;G[i]=g;T[i]=t;}}
#define PX(x) ((x)*U+W*.5f)
#define PY(y) ((y)*U+H*.5f)
/* feuille : centre, direction, pente, longueur, largeur; vn = normale de volume */
static void leaf(V p,float a,float tilt,float L,float w,V c,V vn,float bl,float tr){float ca=cosf(a),sa=sinf(a),ct=cosf(tilt);float r=(L+w)*U;int x0=PX(p.x)-r,x1=PX(p.x)+r,y0=PY(p.y)-r,y1=PY(p.y)+r;V ln=nrm(v(-ca*sinf(tilt),-sa*sinf(tilt),cosf(tilt)));
 for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float dx=(x-W*.5f)/U-p.x,dy=(y-H*.5f)/U-p.y;float s=(dx*ca+dy*sa)/(L*ct+1e-6f),q=(-dx*sa+dy*ca)/w;if(s<-1||s>1)continue;float pw=(1-s*s)*(1-.35f*s);if(fabsf(q)>pw)continue;float z=p.z+s*L*sinf(tilt)-fabsf(q)*w*.25f;
  V n=nrm(v(ln.x+vn.x*bl+(-sa)*q*.35f,ln.y+vn.y*bl+ca*q*.35f,ln.z+vn.z*bl));V cc=c;if(fabsf(q)<.13f)cc=mix(c,v(c.x*1.5f+.02f,c.y*1.4f+.02f,c.z*1.2f),.5f);put(x,y,z,cc,n,.12f,tr);}}
static void cyl(V a,V b,float r0,float r1,V c,float g){float L=sqrtf((b.x-a.x)*(b.x-a.x)+(b.y-a.y)*(b.y-a.y))+1e-6f,ux=(b.x-a.x)/L,uy=(b.y-a.y)/L,m=fmaxf(r0,r1);int x0=PX(fminf(a.x,b.x)-m),x1=PX(fmaxf(a.x,b.x)+m)+1,y0=PY(fminf(a.y,b.y)-m),y1=PY(fmaxf(a.y,b.y)+m)+1;
 for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float dx=(x-W*.5f)/U-a.x,dy=(y-H*.5f)/U-a.y,s=cl((dx*ux+dy*uy)/L,0,1),ex=dx-ux*s*L,ey=dy-uy*s*L,r=r0+(r1-r0)*s,d=sqrtf(ex*ex+ey*ey);if(d>r)continue;float h=sqrtf(r*r-d*d);put(x,y,a.z+(b.z-a.z)*s+h,c,nrm(v(ex,ey,h+.02f*r)),g,0);}}
/* ellipsoide oriente : e1,e2,e3 axes (longueur incluse) */
static void ell(V p,V e1,V e2,V e3,V c,float g,int mode){float l1=dotv(e1,e1),l2=dotv(e2,e2),l3=dotv(e3,e3);V a=mul(e1,1/l1),b=mul(e2,1/l2),d=mul(e3,1/l3);float r=sqrtf(l1+l2+l3);int x0=PX(p.x-r),x1=PX(p.x+r),y0=PY(p.y-r),y1=PY(p.y+r);float A=a.z*a.z+b.z*b.z+d.z*d.z;
 for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float X=(x-W*.5f)/U-p.x,Y=(y-H*.5f)/U-p.y,q1=a.x*X+a.y*Y,q2=b.x*X+b.y*Y,q3=d.x*X+d.y*Y,B=q1*a.z+q2*b.z+q3*d.z,D=B*B-A*(q1*q1+q2*q2+q3*q3-1);if(D<0)continue;float z=(-B+sqrtf(D))/A;float w1=q1+a.z*z,w2=q2+b.z*z,w3=q3+d.z*z;V n=nrm(v(a.x*w1+b.x*w2+d.x*w3,a.y*w1+b.y*w2+d.y*w3,a.z*w1+b.z*w2+d.z*w3));V cc=c;float gg=g;
  if(mode==1){/* raquette de figuier : points d'epines */float u=w1*7,t=w2*7;float ou=u-roundf(u),ot=t-roundf(t);float dd=ou*ou+ot*ot;if(dd<.022f&&w1*w1+w2*w2<.85f)cc=mix(c,hex(0xf3eccb),.85f);else if(dd<.05f)cc=mul(c,.72f);cc=mul(cc,.86f+.3f*ns(w1*4+p.x*9,w2*4));cc=mix(cc,hex(0xa9b56a),cl((w1*w1+w2*w2-.72f)*1.4f,0,.5f));}
  put(x,y,p.z+z,cc,n,gg,0);}}
/* boite arrondie : dessus a z1, biseau bv, bombe cr */
typedef V(*TEX)(float,float,V,float*,float*);
static float sdr(float x,float y,float hx,float hy,float r){float a=fabsf(x)-hx+r,b=fabsf(y)-hy+r;return sqrtf(fmaxf(a,0)*fmaxf(a,0)+fmaxf(b,0)*fmaxf(b,0))+fminf(fmaxf(a,b),0)-r;}
static void rbox(float cx,float cy,float hx,float hy,float r,float z1,float bv,float bh,float cr,V c,float g,TEX tx){int x0=PX(cx-hx)-1,x1=PX(cx+hx)+1,y0=PY(cy-hy)-1,y1=PY(cy+hy)+1;
 #define ZF(X,Y) ({float _d=-sdr(X,Y,hx,hy,r);float _t=cl(_d/bv,0,1);z1-bh*(1-_t)*(1-_t)-cr*((X)*(X)/(hx*hx)*.6f+(Y)*(Y)/(hy*hy)*.7f);})
 for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float X=(x-W*.5f)/U-cx,Y=(y-H*.5f)/U-cy;if(sdr(X,Y,hx,hy,r)>0)continue;float z=ZF(X,Y),e=.12f;V n=nrm(v(-(ZF(X+e,Y)-ZF(X-e,Y))/(2*e),-(ZF(X,Y+e)-ZF(X,Y-e))/(2*e),1));V cc=c;float gg=g,zz=z;if(tx)cc=tx(X/hx,Y/hy,c,&gg,&zz);put(x,y,zz,cc,n,gg,0);}}
/* tronc de pyramide : pente vitree + dessus */
static void frus(float x0,float x1,float yb,float tx0,float tx1,float yt,float z0,float z1,V side,V top,V pil,float crown){int a=PX(x0),b=PX(x1),c=PY(-yb),d=PY(yb);for(int y=c;y<=d;y++)for(int x=a;x<=b;x++){float X=(x-W*.5f)/U,Y=(y-H*.5f)/U;float ay=fabsf(Y);
  float s0=(X-x0)/(tx0-x0),s1=(x1-X)/(x1-tx1),s2=(yb-ay)/(yb-yt),s=fminf(fminf(s0,s1),s2);if(s<0)continue;float dz=z1-z0;if(s>=1){float u=(X-(tx0+tx1)*.5f)/((tx1-tx0)*.5f),w=Y/yt;float e=fminf(fminf((X-tx0),(tx1-X)),yt-ay);V n=nrm(v(u*crown*2/((tx1-tx0)*.5f),w*crown*2/yt,1));if(e<1.1f){float k=(1-e/1.1f)*.5f;n=nrm(v(n.x+(X-tx0<e+.01f?-k:tx1-X<e+.01f?k:0),n.y+(yt-ay<e+.01f?(Y>0?k:-k):0),1));}put(x,y,z1+crown*(1-u*u*.5f-w*w*.5f),top,n,1,0);continue;}
  V n;float o;if(s==s0){n=nrm(v(-dz/(tx0-x0),0,1));o=fminf(s1,s2);}else if(s==s1){n=nrm(v(dz/(x1-tx1),0,1));o=fminf(s0,s2);}else{n=nrm(v(0,(Y>0?1:-1)*dz/(yb-yt),1));o=fminf(s0,s1);}
  int pl=(s!=s2&&(s2-s)*(yb-yt)<1.15f)||(s==s2&&(o-s)*(tx0-x0)<1.2f)||s>.95f||s<.05f;if(s==s2){float m=(tx0+tx1)*.5f;if(fabsf(X-m)<.8f)pl=1;}
  put(x,y,z0+dz*s,pl?pil:side,n,pl?1:2,0);}}
/* ---------- eclairage ---------- */
static float zat(float x,float y){int i=x,j=y;if(i<0||j<0||i>=W||j>=H)return -1;return Z[j*W+i];}
static void shade(unsigned char*out,int OW,int ox,int oy,int SS,V L,int foliage){L=nrm(L);float lh=sqrtf(L.x*L.x+L.y*L.y),lx=L.x/lh,ly=L.y/lh,lz=L.z/lh;V*S=malloc(W*H*12);float mx=0;for(int i=0;i<W*H;i++)if(Z[i]>mx)mx=Z[i];
 #pragma omp parallel for
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){int i=y*W+x;if(Z[i]<0){S[i]=v(0,0,0);continue;}float z=Z[i],sh=1,st=1.4f;for(float t=2.5f;t<U*(mx-z)/lz+2;t+=st,st*=1.045f){float q=zat(x+lx*t,y+ly*t);float rz=z+t*lz/U;if(q>rz+.012f*mx){sh-=foliage?.2f:.5f;if(sh<=0){sh=0;break;}}}
  float ao=0;for(int k=0;k<12;k++){float a=k*PI/6+((x*7+y*13)&15)*.033f,ca=cosf(a),sa=sinf(a),m=0;for(float t=2;t<U*mx*.9f;t*=1.55f){float q=zat(x+ca*t,y+sa*t);if(q>0){float s=(q-z)*U/t;if(s>m)m=s;}}ao+=1-m/sqrtf(1+m*m);}ao/=12;
  V n=N[i],c=C[i];float g=G[i],d=dotv(n,L);float dif=fmaxf(d,0)*sh;V sky=v(.44f,.56f,.78f),sun=v(2.35f,2.1f,1.7f),bou=v(.2f,.16f,.1f);float up=n.z*.5f+.5f;V l=v(sun.x*dif+(sky.x*up+bou.x*(1-n.z))*ao,sun.y*dif+(sky.y*up+bou.y*(1-n.z))*ao,sun.z*dif+(sky.z*up+bou.z*(1-n.z))*ao);
  V o=v(c.x*l.x,c.y*l.y,c.z*l.z);if(T[i]>0){float t=T[i]*(.35f+.65f*sh)*(.4f+.6f*ao);o.x+=c.x*1.25f*t;o.y+=c.y*1.15f*t;o.z+=c.z*.35f*t;}
  if(g>0){V r=v(2*n.z*n.x,2*n.z*n.y,2*n.z*n.z-1);float f=.04f+.96f*powf(1-cl(n.z,0,1),4);float rl=dotv(r,L);if(g>=1){float az=r.x*.8f+r.y*.6f;float cloud=cl(fbm(r.x*2.2f+3,r.y*2.2f+1)*2.2f-.75f,0,1);V e=mix(v(.95f,.98f,1.05f),v(.16f,.34f,.75f),cl(r.z,0,1));e=mix(e,v(1.25f,1.25f,1.25f),cloud*.6f);if(r.z<.25f)e=mix(v(.2f,.16f,.11f),e,cl(r.z/.25f,0,1));float k=(g>=2?.26f:.09f)+f*.9f;(void)az;o=v(o.x+e.x*k*ao,o.y+e.y*k*ao,o.z+e.z*k*ao);float sp=(powf(fmaxf(rl,0),220)*7+powf(fmaxf(rl,0),24)*.35f)*sh;o.x+=sp;o.y+=sp*.95f;o.z+=sp*.85f;}else{float sp=powf(fmaxf(rl,0),14)*g*1.1f*sh;o.x+=sp;o.y+=sp;o.z+=sp*.8f;}}
  S[i]=o;}
 for(int y=0;y<H/SS;y++)for(int x=0;x<W/SS;x++){float a=0;V s=v(0,0,0);for(int j=0;j<SS;j++)for(int k=0;k<SS;k++){int i=(y*SS+j)*W+x*SS+k;if(Z[i]>=0){a++;V q=mul(S[i],EX);q.x=q.x/(1+q.x*.28f)*1.12f;q.y=q.y/(1+q.y*.28f)*1.12f;q.z=q.z/(1+q.z*.28f)*1.12f;s.x+=fminf(q.x,1);s.y+=fminf(q.y,1);s.z+=fminf(q.z,1);}}unsigned char*p=out+((oy+y)*OW+ox+x)*4;if(a>0){p[0]=255*powf(cl(s.x/a,0,1),1/2.2f);p[1]=255*powf(cl(s.y/a,0,1),1/2.2f);p[2]=255*powf(cl(s.z/a,0,1),1/2.2f);p[3]=255*a/(SS*SS);}else p[0]=p[1]=p[2]=p[3]=0;}
 free(S);}
static V SUN={-.52f,-.62f,.72f};
/* ---------- vegetation ---------- */
static V jit(V c,float a){float k=1+(R()-.5f)*a;return v(c.x*k*(1+(R()-.5f)*a*.5f),c.y*k,c.z*k*(1+(R()-.5f)*a*.6f));}
static void clump(V p,float r,int n,V*c,int nc,float L,float w,float tr,int needle,float flat){for(int i=0;i<n;i++){float u=R(),a=R()*2*PI,z=u*1.15f-.15f,q=sqrtf(fmaxf(0,1-z*z)),k=.72f+.32f*R();V d=v(cosf(a)*q,sinf(a)*q,z*flat);V o=v(p.x+d.x*r*k,p.y+d.y*r*k,p.z+d.z*r*k);V col=jit(c[(int)(R()*nc*.999f)],.35f);col=mul(col,.72f+.5f*cl(z,0,1));
  if(needle){int m=5;for(int j=0;j<m;j++)leaf(o,a+(j-m/2)*.5f+(R()-.5f)*.4f,RR(-.1f,.7f),L*RR(.7f,1.2f),w,col,d,.9f,tr);}else leaf(o,a+(R()-.5f)*2.2f,RR(-.7f,.5f),L*RR(.7f,1.25f),w*RR(.8f,1.2f),col,d,.95f,tr);}}
static void tree(int kind,int var){sd=kind*977+var*131+5;V br=hex(0x6b543c);
 if(kind<=4){int nc=kind==4?7:kind==2?13:12;float Rr=kind==4?RR(.44f,.6f):kind==2?.62f:.58f;V pal[4];float L,w,tr,fl=.8f;int n=420,needle=0;
  if(kind==0){pal[0]=hex(0x8a9a5c);pal[1]=hex(0x748548);pal[2]=hex(0xa3b07a);pal[3]=hex(0x5e7040);L=.045f;w=.013f;tr=.35f;n=620;}
  else if(kind==1){pal[0]=hex(0x4c8234);pal[1]=hex(0x3c6e2a);pal[2]=hex(0x649846);pal[3]=hex(0x335e26);L=.042f;w=.02f;tr=.5f;n=430;}
  else if(kind==2){pal[0]=hex(0x4a7440);pal[1]=hex(0x3b6236);pal[2]=hex(0x5f8a4a);pal[3]=hex(0x335530);L=.055f;w=.0055f;tr=.25f;needle=1;n=230;fl=.6f;}
  else if(kind==3){pal[0]=hex(0x587f38);pal[1]=hex(0x466c2e);pal[2]=hex(0x789a48);pal[3]=hex(0x375a28);L=.046f;w=.024f;tr=.5f;n=420;}
  else{pal[0]=hex(0x5f8a34);pal[1]=hex(0x4a7429);pal[2]=hex(0x7da447);pal[3]=hex(0x3a6020);L=.042f;w=.02f;tr=.5f;n=360;}
  float ph=R()*6,sx=RR(.86f,1.05f),sy=RR(.86f,1.05f);if(kind!=4)for(int i=0;i<6;i++){float a=i*1.05f+ph;cyl(v(0,0,.35f),v(cosf(a)*Rr*.95f,sinf(a)*Rr*.95f,.62f),.03f,.012f,br,0);}
  for(int i=0;i<nc;i++){float a=i*2.4f+ph+RR(-.3f,.3f),q=sqrtf((i+.3f)/nc);float d=Rr*q*RR(.86f,1.08f);float cr=(kind==4?.25f:.26f)*RR(.78f,1.2f)*(1-.12f*q);V p=v(cosf(a)*d*sx,sinf(a)*d*sy,(kind==4?.3f:.62f)+(1-q*q)*(kind==2?.2f:.34f)+RR(-.05f,.05f));clump(p,cr,n,pal,4,L,w,tr,needle,fl);
   if(kind==1)for(int k=0;k<7;k++){float aa=R()*2*PI,zz=RR(.25f,.95f),qq=sqrtf(1-zz*zz);float r=RR(.024f,.031f);V o=v(p.x+cosf(aa)*qq*cr*1.02f,p.y+sinf(aa)*qq*cr*1.02f,p.z+zz*cr*.86f);ell(o,v(r,0,0),v(0,r,0),v(0,0,r),jit(hex(0xff8a12),.2f),.3f,0);}
   if(kind==0)for(int k=0;k<8;k++){float aa=R()*2*PI,zz=RR(.2f,.9f),qq=sqrtf(1-zz*zz);V o=v(p.x+cosf(aa)*qq*cr,p.y+sinf(aa)*qq*cr,p.z+zz*cr*.85f);ell(o,v(.014f,0,0),v(0,.011f,0),v(0,0,.011f),hex(0x3c3a24),.4f,0);}
   if(kind==4&&var%3==1)for(int k=0;k<9;k++){float aa=R()*2*PI,zz=RR(.3f,.95f),qq=sqrtf(1-zz*zz);V o=v(p.x+cosf(aa)*qq*cr*1.03f,p.y+sinf(aa)*qq*cr*1.03f,p.z+zz*cr*.86f);for(int m=0;m<5;m++)leaf(v(o.x+cosf(m*1.256f)*.014f,o.y+sinf(m*1.256f)*.014f,o.z+.01f),m*1.256f,.2f,.014f,.011f,var==1?hex(0xf07ab8):hex(0xfff2e0),v(0,0,1),.5f,.3f);}}
 }else if(kind==5){int date=var>=3;int nf=30;float ph=R()*6;for(int i=0;i<nf;i++){float t=i/(float)nf;int dry=i<4;float a=i*2.39996f+ph+RR(-.12f,.12f),Ln=(dry?.72f:RR(.84f,.97f))*(1-.42f*t*t),e0=dry?-.15f:.12f+t*1.0f,z0=.95f;V px=v(cosf(a)*.03f,sinf(a)*.03f,z0+t*.05f);float el=e0;int ns_=46;V c0=dry?hex(0xa58546):mix(hex(0x4f7a34),hex(0x7f9f4c),R()*.6f+t*.4f);float cur=0,swa=RR(-.35f,.35f);
   for(int s=0;s<ns_;s++){float st=Ln*1.12f/ns_;cur=s/(float)ns_;el=e0-cur*cur*(dry?1.0f:1.15f+t*.3f);float aa=a+swa*cur*cur;V nx=v(px.x+cosf(aa)*cosf(el)*st,px.y+sinf(aa)*cosf(el)*st,px.z+sinf(el)*st);cyl(px,nx,.011f*(1-cur*.8f),.011f*(1-cur*.8f),dry?hex(0x9a7a45):hex(0xa9a75a),.2f);px=nx;
    if(s<3)continue;float ll=.2f*sinf(PI*cl(cur*.86f+.12f,0,1))*(dry?.8f:1)+.03f;for(int k=-1;k<=1;k+=2){float la=aa+k*(1.02f-cur*.52f)+RR(-.07f,.07f),tl=RR(-.45f,-.1f)-(dry?.3f:0);V o=v(px.x+cosf(la)*ll*.5f,px.y+sinf(la)*ll*.5f,px.z+.012f+sinf(tl)*ll*.5f);leaf(o,la,tl,ll*.52f,.0072f,jit(c0,.3f),v(k*-sinf(aa)*.5f,k*cosf(aa)*.5f,.8f),.5f,.4f);}}}
   for(int i=0;i<26;i++){float a=i*2.4f,q=sqrtf(i/26.f)*.075f;ell(v(cosf(a)*q,sinf(a)*q,1.0f-q),v(.02f,0,0),v(0,.02f,0),v(0,0,.03f),jit(hex(0x8a6a3c),.4f),0,0);}
   if(date)for(int b=0;b<6;b++){float a=b*1.05f+ph;for(int i=0;i<46;i++){float t=R();V o=v(cosf(a)*(.09f+t*.15f)+RR(-.035f,.035f),sinf(a)*(.09f+t*.15f)+RR(-.035f,.035f),1.07f-t*.1f+RR(0,.03f));ell(o,v(.0115f,0,0),v(0,.0115f,0),v(0,0,.013f),jit(var==4?hex(0xb5521c):hex(0xe09a28),.35f),.5f,0);}}
 }else{int n=5+var%3;float ph=R()*6;for(int i=0;i<n;i++){float a=ph+i*2*PI/n+RR(-.25f,.25f);V p=v(cosf(a)*.12f,sinf(a)*.12f,.16f);float sz=RR(.17f,.21f),aa=a;int m=3+(int)(R()*1.5f);for(int k=0;k<m;k++){float el=RR(.45f,1.0f)-(k*.12f);V d=v(cosf(aa)*cosf(el),sinf(aa)*cosf(el),sinf(el));float rl=RR(-.9f,.9f);V s=v(-sinf(aa),cosf(aa),0);V up=v(-cosf(aa)*sinf(el),-sinf(aa)*sinf(el),cosf(el));V s2=v(s.x*cosf(rl)+up.x*sinf(rl),s.y*cosf(rl)+up.y*sinf(rl),s.z*cosf(rl)+up.z*sinf(rl)),u2=v(up.x*cosf(rl)-s.x*sinf(rl),up.y*cosf(rl)-s.y*sinf(rl),up.z*cosf(rl)-s.z*sinf(rl));V c=v(p.x+d.x*sz*.9f,p.y+d.y*sz*.9f,p.z+d.z*sz*.9f);V col=jit(mix(hex(0x5f9440),hex(0x86b255),R()),.18f);ell(c,mul(d,sz),mul(s2,sz*.74f),mul(u2,sz*.2f),col,.25f,1);
    int fr=k==m-1||R()<.3f?3+(int)(R()*3):0;for(int f=0;f<fr;f++){float t=(f-(fr-1)*.5f)*.34f;V o=v(c.x+(d.x*cosf(t)+s2.x*sinf(t)*.78f)*sz*1.08f,c.y+(d.y*cosf(t)+s2.y*sinf(t)*.78f)*sz*1.08f,c.z+(d.z*cosf(t)+s2.z*sinf(t)*.78f)*sz*1.08f);int fl=R()<.25f;ell(o,mul(d,.05f),mul(s,.03f),mul(up,.03f),jit(fl?hex(0xffd23a):hex(0xe0432c),.25f),.4f,0);}
    p=v(c.x+d.x*sz*.7f,c.y+d.y*sz*.7f,c.z+d.z*sz*.7f);aa+=RR(-.55f,.55f);sz*=RR(.78f,.92f);}}}
}
/* ---------- vehicules (unites du jeu, avant = +x) ---------- */
static V BK={.012f,.013f,.015f},GL={.012f,.02f,.03f},CH={.55f,.57f,.6f};
static V txTire(float u,float w,V c,float*g,float*z){float s=u*9;float q=fabsf(s-roundf(s));*g=.15f;if(q<.17f||fabsf(w)<.08f||fabsf(fabsf(w)-.5f)<.05f){*z-=.35f;return mul(c,.45f);}return c;}
static V txWood(float u,float w,V c,float*g,float*z){float s=(w+1)*2.5f;float f=s-floorf(s);float t=fbm(u*3+floorf(s)*7,w*22);*g=.05f;if(f<.07f||f>.95f){*z-=.5f;return mul(c,.3f);}return mul(c,.6f+t*.85f);}
static V txDirt(float u,float w,V c,float*g,float*z){float t=fbm(u*4+3,w*4+1);return mix(mul(c,.85f+.3f*fbm(u*9,w*9)),hex(0x9a7f58),cl((t-.52f)*1.7f,0,.32f));}
static V txBed(float u,float w,V c,float*g,float*z){float s=w*8;if(fabsf(s-roundf(s))<.2f)*z-=.3f;*g=.2f;return mix(c,hex(0x8d7350),cl(fbm(u*4,w*4)-.45f,0,.4f));}
static V txCont(float u,float w,V c,float*g,float*z){float s=sinf(u*62);*z+=s*.5f;*g=.25f;float t=fbm(u*5+c.x*20,w*3);V r=mix(mul(c,.8f+.35f*(s*.5f+.5f)),hex(0x6e3c1e),cl((t-.56f)*3,0,.75f));return r;}
static void wheel(float x,float y,float hl,float hw,float z){rbox(x,y,hl,hw,hw*.45f,z,hl*.75f,z*.62f,0,mul(BK,1.6f),.15f,txTire);}
static void lineb(float x0,float y0,float x1,float y1,float w,V c){int a=PX(fminf(x0,x1)-w),b=PX(fmaxf(x0,x1)+w),d=PY(fminf(y0,y1)-w),e=PY(fmaxf(y0,y1)+w);float L=sqrtf((x1-x0)*(x1-x0)+(y1-y0)*(y1-y0))+1e-5f,ux=(x1-x0)/L,uy=(y1-y0)/L;for(int y=d;y<=e;y++)for(int x=a;x<=b;x++){if(x<0||y<0||x>=W||y>=H)continue;float X=(x-W*.5f)/U-x0,Y=(y-H*.5f)/U-y0,s=cl(X*ux+Y*uy,0,L);float q=hypotf(X-ux*s,Y-uy*s);if(q<w&&Z[y*W+x]>=0){C[y*W+x]=c;if(G[y*W+x]>=1)G[y*W+x]=.3f;}}}
static void lamp(float x,float y,float hx,float hy,float z,V c){rbox(x,y,hx,hy,fminf(hx,hy)*.8f,z,fminf(hx,hy),.5f,0,c,1,0);}
static void car(int model,V col,int extra){/* 0 berline 1 compacte 2 fourgon ; L=100 x W=42 */
 float hl=model==1?46:model==2?52:51,hw=model==2?21.5f:20.5f;V pil=mul(col,.9f);for(int s=-1;s<=1;s+=2){wheel(hl*.6f,s*(hw-1.6f),7.6f,2.6f,8);wheel(-hl*.6f,s*(hw-1.6f),7.6f,2.6f,8);}
 rbox(0,0,hl,hw-.4f,10,9,3,6,0,mul(BK,2),.3f,0);rbox(0,0,hl-.6f,hw-1,11,15,7,7.5f,1.6f,col,1,0);
 if(model<2){float a=model?-41:-34,b=model?22:21;frus(a,b,hw-3,a+(model?7:12),b-14,hw-6.6f,14,25.5f,GL,col,pil,.9f);
  V ln=mul(col,.22f);lineb(b+2,-hw+5,hl-4,-hw+7.5f,.28f,ln);lineb(b+2,hw-5,hl-4,hw-7.5f,.28f,ln);lineb(b+2.5f,-hw+5,b+3.6f,0,.3f,ln);lineb(b+3.6f,0,b+2.5f,hw-5,.3f,ln);lineb(hl-3.6f,-hw+7,hl-3.6f,hw-7,.28f,ln);lineb(b+6,-6,hl-6,-5,.35f,mul(col,.6f));lineb(b+6,6,hl-6,5,.35f,mul(col,.6f));if(!model){lineb(a-1.5f,-hw+5,a-1.5f,hw-5,.28f,ln);lineb(-hl+3,-hw+6,-hl+3,hw-6,.28f,ln);}
  lineb(b-1.2f,-9,b-3.4f,3,.35f,BK);lineb(b-1.2f,3,b-3.4f,14,.35f,BK);
 }else{rbox(-8,0,40,hw-2.4f,6,31,4,5,1.2f,col,1,0);frus(20,42,hw-2.6f,20.5f,33,hw-4.6f,15,30,GL,col,pil,.3f);for(int i=0;i<5;i++)lineb(-44+i*14,-hw+5,-44+i*14,hw-5,.35f,mul(col,.6f));}
 for(int s=-1;s<=1;s+=2){lamp(hl-3.6f,s*(hw-6),2.4f,3.6f,13.4f,v(.95f,.95f,.9f));lamp(-hl+2.4f,s*(hw-5.4f),1.5f,3.8f,13.6f,v(.55f,.01f,.01f));rbox(model==2?33:(model?13:12),s*(hw+1.2f),1.9f,2.1f,1.2f,17,1.4f,1.6f,0,col,1,0);}
 rbox(hl-1.1f,0,.8f,7,.5f,10,.6f,.6f,0,BK,.3f,0);
 if(extra==1){rbox(-8,0,3.4f,7.5f,1.4f,30.5f,1.4f,1.5f,0,hex(0xfff3c4),.6f,0);lineb(-8,-5,-8,5,.9f,BK);}
 if(extra==2){for(int k=0;k<2;k++)lineb(-46,(k?1:-1)*(hw-5.2f),30,(k?1:-1)*(hw-5.2f),1.7f,hex(0xd6202a));rbox(-14,0,28,hw-6,2,33.2f,.8f,.6f,0,mul(CH,.5f),.5f,txBed);for(int i=0;i<4;i++){V c[4]={hex(0x8e2f2f),hex(0x2f5f8e),hex(0xb58a3a),hex(0x4f6b3a)};rbox(-34+i*13,(i&1)?5:-4,5.4f,7,2,38+i%2,2,2.5f,.8f,c[i],.1f,txDirt);}}}
static void crew(int t){V bk=mul(BK,1.8f);
 if(t==0){/* tout-terrain */V c=hex(0x66794a);for(int s=-1;s<=1;s+=2){wheel(19.5f,s*15.6f,7,2.9f,10);wheel(-18,s*15.6f,7,2.9f,10);}rbox(0,0,29.5f,14.8f,4,9,1.5f,4,0,bk,.2f,0);rbox(1,0,28.5f,14.2f,4,14,3.4f,4.5f,.8f,c,.55f,txDirt);for(int s=-1;s<=1;s+=2){rbox(19.5f,s*14.6f,9,3,2.4f,13.4f,1.6f,2.4f,0,mul(c,.8f),.4f,txDirt);rbox(-18,s*14.6f,9,3,2.4f,13.4f,1.6f,2.4f,0,mul(c,.8f),.4f,txDirt);}
  frus(-26,14,13.2f,-24,7.5f,11.8f,13,24,GL,c,mul(c,.8f),.4f);for(int i=0;i<6;i++)cyl(v(-21+i*5,-10.6f,26),v(-21+i*5,10.6f,26),.45f,.45f,BK,.4f);for(int s=-1;s<=1;s+=2)cyl(v(-23,s*10.6f,26.2f),v(6,s*10.6f,26.2f),.55f,.55f,BK,.4f);rbox(-16,-3,5,6,1.4f,29.5f,1.6f,2,0,hex(0x7a6a45),.1f,txDirt);rbox(-4,4,5.4f,4.4f,1,29,1,1.2f,0,hex(0x4a5a34),.3f,0);cyl(v(-20,6.5f,28),v(-10,6.5f,28),1.9f,1.9f,hex(0xa33a26),.4f);
  ell(v(-30.5f,0,15),v(1.9f,0,0),v(0,6.6f,0),v(0,0,6.6f),bk,.2f,0);lineb(15,-9,28,-9.5f,.3f,mul(c,.35f));lineb(15,9,28,9.5f,.3f,mul(c,.35f));lineb(15,0,28,0,.4f,mul(c,.6f));cyl(v(31,-13,11),v(31,13,11),1.1f,1.1f,bk,.4f);for(int s=-1;s<=1;s+=2)lamp(29.2f,s*9.6f,1.4f,2.2f,13.4f,v(1,.97f,.85f));cyl(v(11,-13.8f,16),v(11,-13.8f,25),.9f,.9f,bk,.3f);for(int i=-1;i<=1;i++)lamp(7.4f,i*5.5f,1.1f,2,26.6f,v(1,.97f,.85f));}
 if(t==1){V c=hex(0xe08a24);for(int s=-1;s<=1;s+=2){wheel(16,s*13.6f,7.4f,3.6f,13);wheel(-15.5f,s*14,8.2f,4.2f,15);cyl(v(16,s*3,8),v(16,s*11,8),.8f,.8f,CH,.6f);cyl(v(-15,s*3,9),v(-15,s*11,9),.9f,.9f,CH,.6f);cyl(v(10,s*4,10),v(17,s*10,12),1.2f,.9f,hex(0xc9271f),.6f);}
  rbox(0,0,24,8.6f,4,8,2,3,0,bk,.3f,0);rbox(16,0,8.6f,6.8f,4,13,3.4f,4.5f,1,c,1,0);lineb(8,0,24,0,1.1f,hex(0xf6f1e4));for(int s=-1;s<=1;s+=2){rbox(0,s*8.2f,9,1.8f,1.4f,11.5f,1.2f,1.8f,0,c,1,0);rbox(-1.5f,s*3.6f,4,2.9f,1.4f,11,1.6f,2,0,hex(0x26262a),.2f,0);rbox(-5.6f,s*3.6f,1.4f,2.9f,1,17,1,1,0,hex(0x2c2c31),.2f,0);}
  rbox(-15,0,7,5.6f,1.6f,13,1,1.6f,0,hex(0x3b3d42),.6f,txBed);for(int i=0;i<4;i++)cyl(v(-19+i*2.6f,-4.2f,14),v(-19+i*2.6f,4.2f,14),.8f,.8f,CH,1);cyl(v(-22,-3,12),v(-26,-3,14),1.2f,1.2f,CH,1);cyl(v(-22,3,12),v(-26,3,14),1.2f,1.2f,CH,1);
  V k=hex(0x1d1e22);float z=25;for(int s=-1;s<=1;s+=2){cyl(v(6.5f,s*7,11),v(3,s*6.6f,z),.85f,.85f,k,1);cyl(v(3,s*6.6f,z),v(-8,s*6.6f,z),.85f,.85f,k,1);cyl(v(-8,s*6.6f,z),v(-20,s*5,13),.85f,.85f,k,1);lamp(23,s*4.6f,1.4f,1.8f,12.5f,v(1,.97f,.85f));}cyl(v(3,-6.6f,z),v(3,6.6f,z),.85f,.85f,k,1);cyl(v(-8,-6.6f,z),v(-8,6.6f,z),.85f,.85f,k,1);cyl(v(3,-6.6f,z),v(-8,6.6f,z),.6f,.6f,k,1);cyl(v(6.4f,3.6f,13),v(4.4f,3.6f,14),2.2f,2.2f,k,.3f);}
 if(t==2){V c=hex(0xc8281e);rbox(15.5f,0,7.2f,1.9f,1.5f,12,5,8,0,bk,.2f,txTire);rbox(-15,0,7.2f,2.3f,1.7f,12,5,8,0,bk,.2f,txTire);cyl(v(15,-2.2f,8),v(9,-2.2f,17),.7f,.7f,CH,1);cyl(v(15,2.2f,8),v(9,2.2f,17),.7f,.7f,CH,1);rbox(1,0,6,4.2f,1.6f,10,1.4f,2,0,CH,1,txBed);for(int i=0;i<3;i++)cyl(v(-1+i*2,-4.6f,9),v(-1+i*2,4.6f,9),.7f,.7f,CH,1);
  rbox(4,0,6.6f,3.8f,3.4f,18.5f,3,4.5f,1,c,1,0);lineb(-2,0,10,0,.6f,hex(0xf4efe2));lamp(5,0,1,1,19.6f,CH);rbox(-6.5f,0,7,3,2.2f,16.5f,2,2.6f,-.6f,hex(0x1b1b1e),.3f,0);for(int i=0;i<4;i++)lineb(-11+i*2.6f,-2.6f,-11+i*2.6f,2.6f,.18f,hex(0x3a3a40));rbox(-15.5f,0,5,2.4f,2,16.8f,1.8f,3,0,c,1,0);lamp(-20.2f,0,.9f,1.6f,15.5f,v(.7f,.02f,.02f));rbox(14.5f,0,3.6f,2.4f,1.8f,15.5f,1.6f,2.4f,0,c,1,0);
  cyl(v(9.4f,-8.6f,19),v(11,0,19),.75f,.75f,bk,.4f);cyl(v(11,0,19),v(9.4f,8.6f,19),.75f,.75f,bk,.4f);for(int s=-1;s<=1;s+=2){cyl(v(9.4f,s*8.4f,19),v(8.9f,s*6,19.1f),1.1f,1.1f,bk,.1f);ell(v(12.2f,s*6.6f,21),v(1,0,0),v(0,1.7f,0),v(0,0,.8f),CH,1,0);}ell(v(13.4f,0,17.4f),v(2.2f,0,0),v(0,2.8f,0),v(0,0,1.8f),v(1,.97f,.85f),1,0);cyl(v(-3,3.8f,8),v(-19,4.4f,11),1.05f,1.35f,CH,1);}
 if(t==3){V c=hex(0x7c8450);for(int s=-1;s<=1;s+=2){wheel(22,s*17.2f,7.6f,3,10.5f);wheel(-22,s*17.2f,7.6f,3,10.5f);}rbox(0,0,34.5f,16.8f,4,9,1.5f,4,0,bk,.2f,0);rbox(17,0,17.5f,16.2f,4.5f,15,4,5,1,c,.55f,txDirt);rbox(-17,0,17.4f,16.2f,2.4f,16.5f,1,2,0,c,.5f,txDirt);
  /* benne */for(int y=PY(-13.6f);y<PY(13.6f);y++)for(int x=PX(-32.4f);x<PX(-3.6f);x++){int i=y*W+x;Z[i]=8.5f;float g=0,z=0;C[i]=txBed((x-W*.5f)/U/16+1,(y-H*.5f)/U/13.6f,hex(0x3a3d33),&g,&z);N[i]=v(0,0,1);G[i]=.15f;}
  frus(-3,17,14.2f,-1.6f,9,12.4f,14.5f,26,GL,c,mul(c,.8f),.6f);lineb(19,-10,33,-10.5f,.3f,mul(c,.35f));lineb(19,10,33,10.5f,.3f,mul(c,.35f));for(int i=-2;i<=2;i++)lineb(23,i*2.4f,28,i*2.4f,.45f,mul(c,.25f));
  rbox(-27,-8.5f,4,4,1,14.5f,1,1,0,hex(0x55663a),.3f,0);lineb(-27,-12,-27,-5,.4f,hex(0xd8c24a));rbox(-27,8.4f,4,4,.6f,14,.6f,.6f,0,hex(0xb07a3e),.05f,txWood);for(int i=0;i<3;i++)rbox(-19+i*.6f,-9.5f+i*3.4f,3.4f,1.7f,1.4f,11.5f,1.3f,2,0,hex(0xa08a5c),.05f,txDirt);
  cyl(v(-14,0,9),v(-14,0,20),2,1.5f,bk,.5f);rbox(-14,0,3.6f,1.8f,.8f,23.5f,.8f,1,0,hex(0x2b2d30),.6f,0);cyl(v(-11,0,23),v(3,0,24.5f),.85f,.6f,hex(0x24262a),.8f);cyl(v(1,0,24.4f),v(3.6f,0,24.6f),1.05f,1.05f,hex(0x1b1c1f),.6f);rbox(-13.4f,-3.6f,2.4f,2,.4f,23.6f,.5f,.6f,0,hex(0x55663a),.3f,0);rbox(-10.6f,0,.5f,5,.4f,27.5f,.4f,.5f,0,hex(0x565f3c),.4f,0);
  cyl(v(36,-14,12),v(36,14,12),1.2f,1.2f,bk,.4f);for(int s=-1;s<=1;s+=2){cyl(v(33,s*7,14),v(36.4f,s*7,14),.9f,.9f,bk,.4f);lamp(33.4f,s*12.2f,1.5f,2.6f,14.6f,v(1,.97f,.85f));lamp(-34,s*13,.8f,2.4f,14,v(.6f,.01f,.01f));rbox(12,s*17.6f,1.6f,1.7f,1,18,1,1,0,bk,.4f,0);}for(int i=-1;i<=1;i++)lamp(8.6f,i*6,1.1f,2,28,v(1,.97f,.85f));}
 if(t==4){V c=hex(0x66737a);for(int s=-1;s<=1;s+=2){wheel(21,s*18.2f,8.2f,3.4f,12);wheel(-20,s*18.2f,8.2f,3.4f,12);}rbox(0,0,33,17.6f,3.4f,10,1.5f,4,0,bk,.2f,0);rbox(0,0,32,17,3,17,3,3.4f,.4f,c,.55f,txDirt);
  frus(-27,20,15.6f,-23,10,11.6f,16.5f,29,mul(c,.86f),c,c,.2f);/* vitres blindees */for(int s=-1;s<=1;s+=2){lineb(16.2f,s*2,16.2f,s*10,2.5f,GL);for(int i=0;i<2;i++)lineb(-14+i*13,s*13.7f,-6+i*13,s*13.7f,1.15f,GL);}for(int y=PY(-11);y<PY(11);y++)for(int x=PX(13);x<PX(19.4f);x++){int i=y*W+x;if(C[i].z<.04f&&C[i].x<.02f)G[i]=2;}
  for(int i=0;i<7;i++)for(int s=-1;s<=1;s+=2){ell(v(-25+i*7.6f,s*16,16.6f),v(.55f,0,0),v(0,.55f,0),v(0,0,.5f),mul(c,1.2f),.5f,0);}lineb(20.4f,-11,31,-11,.3f,mul(c,.3f));lineb(20.4f,11,31,11,.3f,mul(c,.3f));for(int i=-3;i<=3;i++)lineb(23,i*2,29,i*2,.5f,mul(c,.2f));
  ell(v(-7,0,29),v(7,0,0),v(0,7,0),v(0,0,3),mul(c,.85f),.5f,0);rbox(-7,0,5,5,4.8f,33.5f,1.5f,2,0,mul(c,.95f),.5f,0);rbox(-7,0,3,3,2.8f,34.6f,.8f,.8f,0,mul(c,.7f),.5f,0);rbox(-3,0,3.8f,1.8f,.6f,36,.7f,.8f,0,hex(0x26282b),.6f,0);cyl(v(0,0,35),v(15,0,35.5f),1,.7f,hex(0x24262a),.9f);rbox(-22,8,3.8f,3.4f,1,30.5f,1,1.2f,0,hex(0x6f6748),.1f,txDirt);rbox(-22,-7,3.8f,4,1,30.8f,1,1.2f,0,hex(0x4c5a3c),.2f,txDirt);
  cyl(v(34,-15,13),v(34,15,13),1.3f,1.3f,bk,.4f);for(int s=-1;s<=1;s+=2){lamp(31.6f,s*13.4f,1.5f,2.4f,16.8f,v(1,.97f,.85f));lamp(-32,s*14,.8f,2.4f,15.6f,v(.6f,.01f,.01f));rbox(13,s*18.6f,1.7f,1.8f,1,21,1,1,0,bk,.4f,0);}cyl(v(-24,-12.5f,29),v(-24.6f,-13,44),.35f,.2f,BK,.2f);}
}
static void rock(int ci,int k){V cs[3]={hex(0xa39a8a),hex(0x928a7c),hex(0xb0a390)};V c=cs[ci];sd=ci*31+k*7+3;float ox=R()*50,oy=R()*50,ex=RR(.72f,.98f),ey=RR(.72f,.98f);float *zz=malloc(W*H*4);for(int y=0;y<H;y++)for(int x=0;x<W;x++){float X=(x-W*.5f)/U,Y=(y-H*.5f)/U,a=atan2f(Y,X),r=hypotf(X/ex,Y/ey)*(1.02f+.42f*(fbm(cosf(a)*1.3f+ox,sinf(a)*1.3f+oy)-.5f));float d=1-r*r/.72f;zz[y*W+x]=d<=0?-1:powf(d,.42f)*.62f+(fabsf(ns(X*1.9f+ox,Y*1.9f+oy)-.5f)*-.34f+fabsf(ns(X*3.7f+oy,Y*3.1f+ox)-.5f)*-.13f+fbm(X*6,Y*6+ox)*.05f)*fminf(1,d*4);}
 for(int y=1;y<H-1;y++)for(int x=1;x<W-1;x++){float z=zz[y*W+x];if(z<0)continue;float a=zz[y*W+x-1],b=zz[y*W+x+1],e=zz[(y-1)*W+x],f=zz[(y+1)*W+x];if(a<0)a=z-.02f;if(b<0)b=z-.02f;if(e<0)e=z-.02f;if(f<0)f=z-.02f;V n=nrm(v(-(b-a)*U*.5f*.8f,-(f-e)*U*.5f*.8f,1));float X=(x-W*.5f)/U,Y=(y-H*.5f)/U,t=fbm(X*6+ox,Y*6);V q=mul(c,.72f+.5f*t);q=mix(q,hex(0x7d8a4a),cl((fbm(X*3+9,Y*3+ox)-.58f)*3,0,.5f));q=mix(q,hex(0xc98f3a),cl((fbm(X*7+19,Y*7+oy)-.66f)*5,0,.5f));put(x,y,z+.05f,q,n,.04f,0);}free(zz);}
static void crate(int mil,int k){sd=mil*9+k+1;V c=mil?hex(0x5e6b3c):hex(0xb9823f);rbox(0,0,50,50,1,40,1.5f,2,0,c,.05f,mil?txDirt:txWood);if(!mil){V d=hex(0xa06c30);for(int s=-1;s<=1;s+=2){rbox(0,s*42,50,7.5f,1,46,1.6f,2,0,d,.05f,0);rbox(s*42,0,7.5f,50,1,45,1.6f,2,0,mul(d,1.1f),.05f,0);}for(int i=-34;i<=34;i++){float t=i;rbox(k==1?-t:t,t,5.5f,3,1,43.5f,1,1,0,mul(d,1.05f),.05f,0);}for(int sx=-1;sx<=1;sx+=2)for(int sy=-1;sy<=1;sy+=2){rbox(sx*42,sy*42,7.6f,7.6f,1.4f,48,1.2f,1.6f,0,hex(0x6f7478),.6f,0);ell(v(sx*42,sy*42,48),v(1.8f,0,0),v(0,1.8f,0),v(0,0,1.2f),hex(0xb5babd),.9f,0);}
   for(int i=0;i<W*H;i++)if(Z[i]>0&&G[i]<.1f){float x=(i%W)/U,y=(i/W)/U;C[i]=mul(C[i],.72f+.55f*fbm(x*.05f+k*5,y*.32f));}}
 else{for(int s=-1;s<=1;s+=2){rbox(0,s*43,50,6,1,45,1.4f,2,0,mul(c,.85f),.2f,0);rbox(s*43,0,6,50,1,44.5f,1.4f,2,0,mul(c,.85f),.2f,0);rbox(s*22,0,3,50,.8f,43,1,1.2f,0,mul(c,.75f),.2f,0);rbox(s*22,44,4.6f,4.4f,1,48,1,1.2f,0,hex(0x8b8f86),.7f,0);}V y=hex(0xe3c640);lineb(-13,-12,13,-12,1.6f,y);lineb(-13,12,13,12,1.6f,y);for(int i=-2;i<=2;i++){lineb(i*5,-6,i*5,5,1.5f,y);lineb(i*5,-6,i*5+0,-7.5f,.9f,y);}}}
static void cont(V c){rbox(0,0,126,50,2,60,1.5f,2,0,c,.3f,txCont);for(int s=-1;s<=1;s+=2){rbox(0,s*47.5f,126,3,1,63,1.2f,2,0,mul(c,.8f),.4f,0);rbox(s*123.5f,0,3,50,1,63,1.2f,2,0,mul(c,.8f),.4f,0);for(int q=-1;q<=1;q+=2)rbox(s*122,q*46,4.5f,4.5f,1,65,1,1.5f,0,mul(c,.55f),.4f,0);}}
static void save(const char*f,unsigned char*o,int w,int h){FILE*q=fopen(f,"wb");fwrite(o,1,w*h*4,q);fclose(q);printf("%s %d %d\n",f,w,h);}
int main(int ac,char**av){int SS=3;
 if(strchr(av[1],'t')){int S=288,ow=S*6,oh=S*7;unsigned char*o=calloc(ow*oh,4);for(int k=0;k<7;k++)for(int j=0;j<6;j++){init(S*SS,S*SS,S*SS*.5f/(k==5?1.03f:k==6?1.36f:1.0f));tree(k,j);EX=k==5?.5f:k==6?.62f:k==0?.62f:k==2?.8f:.6f;shade(o,ow,j*S,k*S,SS,SUN,1);}save("trees.raw",o,ow,oh);free(o);}
 if(strchr(av[1],'v')){int m[5][4]={{0,0,308,185},{310,0,258,174},{570,0,198,168},{770,0,357,207},{1129,0,337,218}};int K=2,ow=1468*K,oh=218*K;unsigned char*o=calloc(ow*oh,4);for(int t=0;t<5;t++){init(m[t][2]*K*SS,m[t][3]*K*SS,4*K*SS);crew(t);EX=.56f;shade(o,ow,m[t][0]*K,m[t][1]*K,SS,v(-.3f,-.38f,.87f),0);}save("veh.raw",o,ow,oh);free(o);}
 if(strchr(av[1],'p')){int K=2,ow=1536*K,oh=584*K;unsigned char*o=calloc(ow*oh,4);for(int c=0;c<3;c++)for(int k=0;k<4;k++){init(128*K*SS,128*K*SS,64*K*SS);rock(c,k);EX=.72f;shade(o,ow,(c*4+k)*128*K,0,SS,SUN,0);}
  for(int m=0;m<2;m++)for(int k=0;k<3;k++){init(128*K*SS,128*K*SS,1.08f*K*SS);crate(m,k);EX=.62f;shade(o,ow,(m*3+k)*128*K,128*K,SS,v(-.3f,-.4f,.86f),0);}
  unsigned cc[9]={0xc9301f,0x2f6fc0,0xeeece6,0x202226,0x9aa3a8,0xe2ad1c,0x2c7d4c,0x8a2222,0x55687a};int md[9]={0,1,0,1,1,0,1,0,2};for(int i=0;i<11;i++){init(224*K*SS,96*K*SS,2.02f*K*SS);car(i==10?2:i==9?0:md[i],hex(i==9?0xf2c21a:i==10?0xf1efe8:cc[i]),i==9?1:i==10?2:0);unsigned char*t=calloc(224*K*96*K,4);EX=.6f;shade(t,224*K,0,0,SS,v(-.3f,-.38f,.87f),0);/* avant vers le haut */for(int y=0;y<224*K;y++)for(int x=0;x<96*K;x++)memcpy(o+((256*K+y)*ow+i*96*K+x)*4,t+((x)*224*K+(224*K-1-y))*4,4);free(t);}
  unsigned ct[5]={0xa8502e,0x2f6596,0x44774c,0xcf9f2c,0x86323f};for(int i=0;i<5;i++){init(256*K*SS,104*K*SS,1*K*SS);sd=i;cont(hex(ct[i]));EX=.6f;shade(o,ow,i*256*K,480*K,SS,v(-.3f,-.4f,.86f),0);}
  save("props.raw",o,ow,oh);free(o);}
}
