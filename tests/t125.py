# les 200 parcours sont les mêmes dans le navigateur et dans les tests
import subprocess,json
from t import run
X="[...Array(200)].map((_,i)=>[0,1].map(l=>{const C=makeCourse(i+1,l);return +(C.L+C.way.length*1000+C.obs.length*1e6).toFixed(3)}))"
N=json.loads(subprocess.run(['node','-e',"const f=new Function(require('fs').readFileSync('src/6course.js','utf8')+';return makeCourse')();const makeCourse=f;console.log(JSON.stringify("+X+"))"],capture_output=True,text=True).stdout)
def f(g):
  B=g.evaluate("()=>{const makeCourse=B13.makeCourse;return "+X+"}");d=[i+1 for i in range(200) if B[i]!=N[i]];print('parcours différents :',d)
run(f,412,860,True,1)
