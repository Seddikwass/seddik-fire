import struct,zlib,sys,pickle
import sys;data=open(sys.argv[1],'rb').read()
ver=struct.unpack_from('<I',data,23)[0]
big=ver>=7500
def rd_node(o):
    if big:
        end,np_,plen=struct.unpack_from('<QQQ',data,o);o+=24
    else:
        end,np_,plen=struct.unpack_from('<III',data,o);o+=12
    nl=data[o];o+=1
    if end==0:return None,o
    name=data[o:o+nl].decode('latin1');o+=nl
    props=[]
    for _ in range(np_):
        t=chr(data[o]);o+=1
        if t=='Y':props.append(struct.unpack_from('<h',data,o)[0]);o+=2
        elif t=='C':props.append(bool(data[o]));o+=1
        elif t=='I':props.append(struct.unpack_from('<i',data,o)[0]);o+=4
        elif t=='F':props.append(struct.unpack_from('<f',data,o)[0]);o+=4
        elif t=='D':props.append(struct.unpack_from('<d',data,o)[0]);o+=8
        elif t=='L':props.append(struct.unpack_from('<q',data,o)[0]);o+=8
        elif t in 'fdlib':
            n,enc,cl=struct.unpack_from('<III',data,o);o+=12;raw=data[o:o+cl];o+=cl
            if enc==1:raw=zlib.decompress(raw)
            fmt={'f':'f','d':'d','l':'q','i':'i','b':'b'}[t];import numpy as np
            props.append(np.frombuffer(raw,dtype={'f':'<f4','d':'<f8','l':'<i8','i':'<i4','b':'i1'}[t]).copy())
        elif t in 'SR':
            n=struct.unpack_from('<I',data,o)[0];o+=4;props.append(data[o:o+n] if t=='R' else data[o:o+n].decode('latin1','replace'));o+=n
        else:raise Exception('type '+t)
    kids=[]
    while o<end:
        k,o2=rd_node(o)
        if k is None:o=o2;break
        kids.append(k);o=o2
    return (name,props,kids),end
o=27;top=[]
while o<len(data)-200:
    n,o2=rd_node(o)
    if n is None:break
    top.append(n);o=o2
pickle.dump(top,open(sys.argv[2],'wb'))
