# assemble les captures : segments utiles, sans doigts quand ils ne se voient pas
import json,base64,numpy as np
C=json.load(open('cand.json'));A=json.load(open('src3d/anims_v20.json'));A.pop('cheer')
def seg(src,a,b,fing=1,xz=0,step=1):
  c=C[src];n=c['n'];i=np.arange(int(round(a*(n-1))),int(round(b*(n-1)))+1,step);B=[];Q=[]
  for nm,q in zip(c['b'],c['q']):
    if not fing and 'Finger' in nm:continue
    v=np.frombuffer(base64.b64decode(q),'<i2').reshape(n,4)[i];B.append(nm);Q.append(base64.b64encode(v.astype('<i2').tobytes()).decode())
  o={'d':c['d']*(i[-1]-i[0])/(n-1),'n':len(i),'b':B,'q':Q,'pos':[c['pos'][k] for k in i]}
  if xz:o['xz']=1
  return o
A.update(win1=seg('m_cheer_02',.0,.54,1,1),win2=seg('m_cheer_04',.06,.62,1,1),win3=seg('m_cheer_05',.03,.93,1,1),winf1=seg('f_cheer_02',.0,.60,1,1),winf2=seg('f_cheer_05',.05,.80,1,1),
 clap=seg('m_claphands_01',.1,.66,0),clapf=seg('f_claphands_01',.05,.42,0),stop=seg('m_run_stop',0,1,0),stopf=seg('f_run_stop',0,1,0),hurt=seg('m_run_injured',0,1,0),hurtf=seg('f_run_injured',0,1,0),
 stroll=seg('m_walk_stroll_01',0,1,0),strollf=seg('f_walk_stroll_01',0,1,0))
A['run3']=seg('m_run_fast_02',0,1,1);A.pop('run2',0)
s=json.dumps(A,separators=(',',':'));open('assets/anims.json','w').write(s);print(len(s),{k:(v['n'],round(v['d'],2)) for k,v in A.items()})
