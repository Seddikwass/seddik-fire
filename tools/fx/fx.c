// explosions et fumees volumetriques : lancer de rayons dans un bruit fractal, eclairage solaire, corps noir
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
static float G[64][64][64];
static inline float sm(float t){return t*t*(3-2*t);}
static float vn(float x,float y,float z){int a=floorf(x),b=floorf(y),c=floorf(z);float u=sm(x-a),v=sm(y-b),w=sm(z-c);a&=63;b&=63;c&=63;int A=(a+1)&63,B=(b+1)&63,C=(c+1)&63;
#define L(p,q,t) ((p)+((q)-(p))*(t))
 return L(L(L(G[a][b][c],G[A][b][c],u),L(G[a][B][c],G[A][B][c],u),v),L(L(G[a][b][C],G[A][b][C],u),L(G[a][B][C],G[A][B][C],u),v),w);}
static float fbm(float x,float y,float z,int o){float s=0,a=.5,n=0;for(int i=0;i<o;i++){s+=a*vn(x,y,z);n+=a;a*=.52;x=x*2.03+7.1;y=y*2.01+3.7;z=z*2.05+1.9;}return s/n;}
static float cl(float v,float a,float b){return v<a?a:v>b?b:v;}
typedef struct{float R,seed,t,rise;int kind;}P;
static float field(P*p,float x,float y,float z,int o,float*n1){float r=sqrtf(x*x+y*y+z*z)+1e-4,e=.62f/p->R;float w=fbm(x*2.6*e+p->seed+x/r*.0,y*2.6*e+p->seed*1.7,z*2.6*e-p->t*p->rise,o);*n1=w;float amp=p->kind?1.15f:1.0f;return (p->R-r)/p->R*1.05f+(w-.5f)*2.2f*amp;}
static void ramp(float T,float*c){ // corps noir approximatif
 static const float K[6][3]={{.02,.004,0},{.55,.06,.008},{1.6,.26,.02},{2.9,.72,.07},{3.7,1.55,.28},{4.4,3.1,1.5}};T=cl(T,0,.999f)*5;int i=T;float f=T-i;for(int k=0;k<3;k++)c[k]=K[i][k]+(K[i+1>5?5:i+1][k]-K[i][k])*f;}
int main(int ac,char**av){ // fx kind(0 boom,1 smoke) N frames seed out
 int kind=atoi(av[1]),N=atoi(av[2]),F=atoi(av[3]);float seed=atof(av[4]);srand(12345);for(int i=0;i<64*64*64;i++)((float*)G)[i]=rand()/(float)RAND_MAX;
 unsigned char*o=malloc(N*N*4);FILE*f=fopen(av[5],"wb");float sx=-.52,sy=-.62,sz=.59;
 for(int k=0;k<F;k++){float t=kind?0:(k+.35f)/F;P p={kind?.74f:.26f+.56f*(1-expf(-t*6.0f)),seed+(kind?k*9.3f:0),t,1.1f,kind};
  float fire=kind?0:cl(1.25f-t*2.6f,0,1.2f),fade=kind?1:cl((1-t)*1.7f,0,1),er=kind?0:cl((t-.35f)*.85f,0,1);
  for(int j=0;j<N;j++)for(int i=0;i<N;i++){float x=(i+.5f)/N*2-1,y=(j+.5f)/N*2-1,T=1,c[3]={0,0,0};float jit=vn(i*1.7f+k*5,j*1.9f,3.3f);const int S=46;float dz=2.0f/S;
   for(int s=0;s<S&&T>.012f;s++){float z=1-(s+jit)*dz,n;if(x*x+y*y+z*z>1.02f)continue;float d=field(&p,x,y,z,5,&n)-er;if(d<=0)continue;d=cl(d*3.2f,0,1);float dens=d*(kind?9.5f:17.0f)*fade;
    float sh=0;for(int q=1;q<=5;q++){float m,l=q*.075f;float e=field(&p,x+sx*l,y+sy*l,z+sz*l,3,&m)-er;if(e>0)sh+=cl(e*3.2f,0,1)*.075f;}
    float li=expf(-sh*(kind?6.5f:10.f)),amb=.30f+.22f*(z*.5f+.5f);float al=kind?.62f:.055f+.13f*cl(t*1.3f,0,1);float C[3];
    C[0]=al*(li*2.0f*1.0f+amb*.86f);C[1]=al*(li*2.0f*.93f+amb*.95f);C[2]=al*(li*2.0f*.82f+amb*1.12f);
    if(fire>0){float r=sqrtf(x*x+y*y+z*z)/p.R;float h=fbm(x*4.1f+seed*3,y*4.1f,z*4.1f-t*4,4);float Q=fire*1.05f-(r*.42f)-(h-.45f)*1.5f*(.35f+t*1.6f)+.10f;float e[3];if(Q>0){ramp(Q,e);float g=cl(Q*3,0,1);for(int b=0;b<3;b++)C[b]=C[b]*(1-g)+e[b]*1.25f;}}
    float a=1-expf(-dens*dz);for(int b=0;b<3;b++)c[b]+=T*a*C[b];T*=1-a;}
   float A=1-T;float ed=cl((1.0f-sqrtf(x*x+y*y))*9,0,1);unsigned char*q=o+(j*N+i)*4;for(int b=0;b<3;b++){float v=A>1e-3f?c[b]/A:0;v=v*(2.51f*v+.03f)/(v*(2.43f*v+.59f)+.14f);q[b]=255*powf(cl(v,0,1),1/2.2f);}q[3]=255*cl(A*ed,0,1);}
  fwrite(o,1,N*N*4,f);}
 fclose(f);return 0;}
