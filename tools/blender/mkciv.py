s=open('skins.py').read()
a=s.index("if cid=='Kachab' and len(sys.argv)<3:");b=s.index("if cid=='Kerkni' and len(sys.argv)<3:")
s=s[:a]+s[b:]
B={'Safsari':'''if cid=='Safsari' and len(sys.argv)<3:
    so=tissu(0xd2c3a4,.34,ray=((256,16,0xb09a72),(256,4,0xefe6d0)),n=90);sb=solid(0xc2b08c,.25,60);dr=tissu(0x6a3040,.25,n=70)
    poil(chev,0x17120e,1.0);capuche(so,(sb,.7,.02),13.4,11.6,9.4,-18.5,4.6,.6,1.6)
    tour([(161.5,10.2,11.6,-3.0),(158.5,12.6,13.4,-3.6),(155.5,17.0,14.8,-3.9),(151.4,21.6,16.6,-3.6),(146,23.8,18.4,-2.6),(139,24.4,19.4,-1.8)],so,.06,9,K=50,N=130,wf=wcou,ep=1.1,tr=devant(8.5))
    tour([(y,rx*1.16,rz*1.14,dz) for y,rx,rz,dz in ROB2[1:]],so,.11,9,K=110,N=150,wf=wrobe,ep=1.2);manche(so,58,10.6,12.6,.06,ep=1.0)
''','Hijab':'''if cid=='Hijab' and len(sys.argv)<3:
    fo_=tissu(0xc87a72,.22,n=80);fb=solid(0xb86a62,.25,60);mt=tissu(0x2c5a66,.20,n=80);mm=tissu(0x2c5a66,.20,bas=((.94,.97,0xd8b46a),),n=80);le=solid(0x7a4a28,.4,60);lr=solid(0x9a6a40,.4,60);gd=solid(0xc89a3a,.35,60)
    poil(chev,0x17120e,.9);capuche(fo_,(fb,.7,.0),11.8,9.6,9.2,-14.8,2.6,.2,.9)
    echarpe(fo_,.07);tour([(y,rx*1.0,rz*1.0,dz) for y,rx,rz,dz in ROB2],mt,.07,8,K=110,N=150,wf=wrobe,ep=1.0);manche(mm,68,8.2,8.4,.04);besace(le,lr,gd)
'''}
for c,t in B.items():
    q=s.replace('Kachab',c);i=q.index("if cid=='Neon' and len(sys.argv)<3:");q=q[:i]+t+q[i:];open('skins_%s.py'%c,'w').write(q)
