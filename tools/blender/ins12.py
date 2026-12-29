import re
s=open('/home/claude/bl/skins_409.bak').read()
NW='Neon Snow Astro Diver Circus Magma Celeste Raptor Djinn Chef Rodeur Cheminot'.split();L=','.join("'%s'"%c for c in NW)
a="'Matmat','Forest')";assert s.count(a)>=1;s=s.replace(a,"'Matmat','Forest',"+L+")",1)
for c in NW:s,n=re.subn(r"^if cid=='%s':"%c,"if cid=='%s' and 0:"%c,s,flags=re.M);assert n>=1,c
cams=dict(Neon='0x141a28',Snow='0xe6ecf2',Astro='0xeef0f2',Diver='0x3a5a5c',Circus='0xf0ece2',Magma='0x241c1c',Celeste='0xf4f1ea',Raptor='0x6a5a3a',Djinn='0x5a68b0',Chef='0xf6f2ea',Rodeur='0x4a4638',Cheminot='0x1c2846')
for c,k in cams.items():
    v=int(k,16);f=lambda q:hex(int((v>>16&255)*q)<<16|int((v>>8&255)*q)<<8|int((v&255)*q))
    s,n=re.subn(r"(\n ?%s=dict\(cam=)\[[^\]]*\]"%c,lambda m:m.group(1)+'['+','.join(f(q) for q in(1,.96,.92,1,.88))+']',s);print(c,n)
    s=re.sub(r"(\n ?%s=dict\(.*?),glow=1\)"%c,r"\1)",s)
a="Forest=(.97,.86,.75))[cid]";assert a in s
s=s.replace(a,"Forest=(.97,.86,.75),Neon=(.97,.86,.76),Snow=(1,.90,.82),Astro=(.97,.85,.74),Diver=(.95,.83,.72),Circus=(1,.90,.80),Magma=(.92,.74,.60),Celeste=(1,.90,.78),Raptor=(.92,.78,.65),Djinn=(.62,.66,1.02),Chef=(.98,.86,.74),Rodeur=(.93,.80,.68),Cheminot=(.94,.81,.69))[cid]")
j=s.index("if cid=='Nomade' and 0:");B=open('/home/claude/bl/new12.py').read()
B=B.replace("PAR=[","if cid in TUN:\n  PAR=[",1) if 0 else B
s=s[:j]+B+s[j:];open('/home/claude/bl/skins.py','w').write(s)
for f in('herohd.py','hh_.py'):
    p='/home/claude/bl/'+f;h=open(p).read()
    if "'Forest','Neon'" not in h:h=h.replace("'Matmat','Forest')","'Matmat','Forest',"+L+")");open(p,'w').write(h)
