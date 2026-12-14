#include <math.h>
#include <string.h>
/* tris: n*3 corners * 9 floats: sx sy z u v nx ny nz height ; mat per tri */
void render(int n,const float*C,const int*mat,const unsigned char*tex,int TS,int ntex,int W,int H,float*zb,float*out,float lx,float ly,float lz){
  for(int i=0;i<W*H;i++){zb[i]=-1e30f;out[i*4]=out[i*4+1]=out[i*4+2]=out[i*4+3]=0;}
  for(int t=0;t<n;t++){const float*a=C+t*27,*b=a+9,*c=a+18;int m=mat[t];if(m<0||m>=ntex)m=0;
    float minx=fminf(a[0],fminf(b[0],c[0])),maxx=fmaxf(a[0],fmaxf(b[0],c[0])),miny=fminf(a[1],fminf(b[1],c[1])),maxy=fmaxf(a[1],fmaxf(b[1],c[1]));
    int x0=(int)floorf(minx),x1=(int)ceilf(maxx),y0=(int)floorf(miny),y1=(int)ceilf(maxy);if(x0<0)x0=0;if(y0<0)y0=0;if(x1>W-1)x1=W-1;if(y1>H-1)y1=H-1;
    float den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(fabsf(den)<1e-12f)continue;
    for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float px=x+.5f,py=y+.5f;
      float w0=((b[1]-c[1])*(px-c[0])+(c[0]-b[0])*(py-c[1]))/den,w1=((c[1]-a[1])*(px-c[0])+(a[0]-c[0])*(py-c[1]))/den,w2=1-w0-w1;
      if(w0<0||w1<0||w2<0)continue;float z=w0*a[2]+w1*b[2]+w2*c[2];int id=y*W+x;if(z<=zb[id])continue;zb[id]=z;
      float u=w0*a[3]+w1*b[3]+w2*c[3],v=w0*a[4]+w1*b[4]+w2*c[4];u=u-floorf(u);v=v-floorf(v);int tx=(int)(u*TS),ty=(int)((1-v)*TS);if(tx>=TS)tx=TS-1;if(ty>=TS)ty=TS-1;
      const unsigned char*p=tex+((size_t)m*TS*TS+(size_t)ty*TS+tx)*3;
      float nx=w0*a[5]+w1*b[5]+w2*c[5],ny=w0*a[6]+w1*b[6]+w2*c[6],nz=w0*a[7]+w1*b[7]+w2*c[7];float L=sqrtf(nx*nx+ny*ny+nz*nz)+1e-6f;nx/=L;ny/=L;nz/=L;
      float d=nx*lx+ny*ly+nz*lz;if(d<0)d=0;float hgt=w0*a[8]+w1*b[8]+w2*c[8];
      float sh=(.42f+.78f*d)*(.72f+.28f*hgt)+.10f*(ny>0?ny:0);
      out[id*4]=p[0]/255.f*sh;out[id*4+1]=p[1]/255.f*sh;out[id*4+2]=p[2]/255.f*sh;out[id*4+3]=1;}
  }
}
