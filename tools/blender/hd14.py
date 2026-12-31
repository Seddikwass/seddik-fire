# v4.14 — recalcule n'importe quel decor des scripts prestN avec des matieres propres (chaux, pierre, ombres douces). python3 hd14.py prestN.py noms spp [pourcent]
import sys,re,builtins,os,random,math
SRC,NMS,SP=sys.argv[1:4];PC=int(sys.argv[4]) if len(sys.argv)>4 else 120
os.makedirs('/tmp/pr14',exist_ok=True);import bpy,lib
_o=builtins.open;REC={}
def tr(s):
    for a,b in(("(.16,.12,.085,1)","(.46,.42,.39,1)"),("(.20,.17,.15,1)","(.46,.42,.39,1)"),("(.40,.33,.26,1)","(.84,.80,.75,1)"),("bpy.ops.render.render(write_still=True)","HD14()"),("(.42,h-.2,.10)","(.42,h+.03,.096)")):s=s.replace(a,b)
    return s
import io
_p=_o('prest20.py').read()
def cut(a,b):i=_p.index(a);return _p[i:_p.index(b,i)]
SV="\n_cw14=(c,w)\nimport numpy as np\nfrom PIL import Image\n";RS="\nc,w=_cw14\n"
def inj(p,s):
    if p=='prest17.py':
        k="fr=[mat('f14%d'%i,0xc4221c) for i in range(7)];_K14=(parab,citer,clim,acr);";e="\nparab,citer,clim,acr=_K14\ndef parasol(x,y,z,r,a,b,H=1.7):paras(x,y,z+H-1.72,r,a,b)\n"
        return s.replace("\ndef md(k):",SV+k+cut("G=np.random","# --- maisons :")+e+RS+"def md(k):",1)
    m={'prest10.py':'mz','prest11.py':'ej','prest12.py':'mt','prest13.py':'kr'}.get(p)
    if not m:return s
    b="rgm=TI\ncab=mat('cab14',0x1a1a1c,.7)\n"+cut("G=np.random","_COUR=cour")+cut("def toile(m,c)","for m,c in zip(toi")+cut("tl=[bpy","def fruit(")+cut("def linge(","def paras(")
    d14=_o('prest14.py').read();i=d14.index("def tuf(");tf=d14[i:d14.index("def tapis(",i)]
    b+=tf+"_TU=tuf\ndef tuf(x,y,z,r,m,n=60,s=.07):_TU(x,y,z,r,m,int(n*2.2),s*.64)\ndef orange(x,y,z,s=1):arbre(x,y,z,.95*s,ora)\ndef mosa(x0,y0,x1,y1,z,st=.34):box(((x0+x1)/2,(y0+y1)/2,z),(x1-x0,y1-y0,.04),mbr,bv=0);zellige(x0+.02,y0+.02,x1-.02,y1-.02,z+.03,zb)\ndef pots(x,y,z,n=3):[(cyl((x+i*.42,y,z),(x+i*.42,y,z+.3),.13,.17,tc,n=18),tuf(x+i*.42,y,z+.4,.24,alg,70,.07)) for i in range(n)]\n"
    N=r'(-?[\d.]+)';s=re.sub(r'box\(\(%s,%s,%s\),\(%s,%s,\.05\),TI\[(\d)\],None,\(0,0,%s\),0\);box\(\([^;]*?\),TI\[\d\],None,\(0,0,[-.\d]+\),0\)'%((N,)*6),lambda q:'tapis(%s,%s,%s-.02,%s,%s,%s,%s)'%(*q.group(1,2,3,4,5,7),int(q.group(6))%3),s)
    return s.replace("\ndef %s(k):"%m,SV+b+RS+"def %s(k):"%m,1)
def op(p,*a,**k):
    if isinstance(p,str) and p.endswith('.py') and not a:return io.StringIO(tr(inj(p,_o(p,encoding='utf-8').read())))
    return _o(p,*a,**k)
builtins.open=op
_mat=lib.mat
def rm(n,c,rough=.6,metal=0,emit=None,es=0,bump=0,bs=20,var=0,vs=4,c2=None,trans=0,coat=0):
    m=_mat(n,c,rough,metal,emit,es,bump,bs,var,vs,c2,trans,coat)
    if n not in REC and isinstance(c,int):REC[n]=(m,c,c2,rough,metal,emit,trans,coat,var)
    return m
lib.mat=rm
_x=_o('prest20.py').read();_x=_x[_x.index("def chaux("):];_x=_x[:_x.index("\nfor m,c,c2 in")];from lib import hexc
exec(_x);FAITS=set()
def HD14():
    sc=bpy.context.scene;builtins.open=_o
    for n,(m,c,c2,ro,me,em,tn,co_,va) in REC.items():
        if n in FAITS:continue
        FAITS.add(n);r,g,b=c>>16&255,c>>8&255,c&255;l=(.3*r+.59*g+.11*b)/255;sat=(max(r,g,b)-min(r,g,b))/max(1,max(r,g,b))
        if em is None and not tn and me<.3 and co_<.3 and ro>=.85 and va>=.2 and l>.52 and sat<.55:
            d=c2 if isinstance(c2,int) else int(r*.8)<<16|int(g*.78)<<8|int(b*.74);mix=lambda i:int((c>>i&255)*.55+(d>>i&255)*.45);chaux(m,c,mix(16)<<16|mix(8)<<8|mix(0),.5,.4)
    e=sc.view_settings.exposure;p=sc.render.filepath;sc.view_settings.exposure=e+.28;sc.render.resolution_percentage=PC;sc.render.filepath=p.replace('/tmp/pr/','/tmp/pr14/');bpy.ops.render.render(write_still=True);sc.view_settings.exposure=e;sc.render.filepath=p;builtins.open=op
builtins.HD14=HD14
sys.argv=[SRC,NMS,SP];exec(compile(op(SRC).read(),SRC,'exec'),{'__name__':'__main__','__file__':SRC})
print('OK14',SRC,NMS)
