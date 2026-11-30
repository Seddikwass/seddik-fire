import asyncio,base64,json,os,sys
from playwright.async_api import async_playwright
A=[('idle','pack/idle aiming.fbx',16,True,None,.62,False),
   ('run','pack/run forward.fbx',16,True,None,.76,False),
   ('fire','Firing_Rifle_1.fbx',12,True,None,.72,False),
   ('reload','Reload_1.fbx',24,False,None,.66,False),
   ('toss','Toss_Grenade_1.fbx',24,False,None,.8,False),
   ('dance','Hip_Hop_Dancing_1.fbx',24,True,(2.0,6.0),.85,False),
   ('death','pack/death from the front.fbx',20,False,None,1.4,True),
   ('runB','pack/run backward.fbx',12,True,None,.76,False),
   ('runL','pack/run left.fbx',12,True,None,.76,False),
   ('runR','pack/run right.fbx',12,True,None,.76,False),
   ('walk','pack/walk forward.fbx',12,True,None,.7,False),
   ('sprint','pack/sprint forward.fbx',12,True,None,.8,False),
   ('runFL','pack/run forward left.fbx',12,True,None,.78,False),
   ('runFR','pack/run forward right.fbx',12,True,None,.78,False),
   ('runBL','pack/run backward left.fbx',12,True,None,.78,False),
   ('runBR','pack/run backward right.fbx',12,True,None,.78,False),
   ('walkB','pack/walk backward.fbx',12,True,None,.72,False),
   ('deathBk','pack/death from the back.fbx',16,False,None,1.9,True),
   ('deathR','pack/death from right.fbx',16,False,None,1.45,True),
   ('deathHF','pack/death from front headshot.fbx',16,False,None,1.45,True),
   ('deathHB','pack/death from back headshot.fbx',16,False,None,1.9,True),
   ('swim','Swimming.fbx',16,True,(0.0,2.265),1.3,False),
   ('kick','new/Rifle_Turn_And_Kick.fbx',12,False,(1.05,1.95),.95,False),
   ('land','new/Jumping_Down.fbx',12,False,(1.45,2.45),.8,False),
   ('prone','new/Prone_Firing_Rifle.fbx',8,True,None,1.15,False),
   ('kneel','new/Pistol_Kneeling_Idle.fbx',16,True,None,.7,False),
   ('dying','new/Dying.fbx',20,False,None,1.7,True),
   ('deathR2','new/Death_From_Right.fbx',16,False,None,1.6,True),
   ('mBay','new/Bayonet_Stab.fbx',12,False,(0.6,1.65),1.05,False),
   ('mOver','new/Stabbing.fbx',12,False,(0.4,1.3),.95,False),
   ('mSlash','new/Stabbing_2.fbx',12,False,(0.15,1.1),.95,False),
   ('mKnife','new/Stabbing_1.fbx',12,False,(0.2,1.0),.9,False)]
only=sys.argv[1:] 
async def main():
    os.makedirs('frames',exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--js-flags=--max-old-space-size=4096'])
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('http://localhost:8767/mx.html?ch='+os.environ.get('CH','pack/Ch15_nonPBR.fbx'));await pg.wait_for_function('window.READY',timeout=300000)
        print('info',await pg.evaluate('INFO'))
        meta={}
        for name,url,n,loop,seg,span,keep in A:
            if only and name not in only: continue
            nm,dur=await pg.evaluate(f'load({json.dumps(url)},{json.dumps(keep)})')
            t0,t1=seg if seg else (0,dur*(1 if loop else .96))
            r=await pg.evaluate(f'frames({json.dumps(url)},{n},{t0},{t1},{json.dumps(loop)},{span})')
            for i,d in enumerate(r['out']): open(f'frames/{name}_{i:02d}.png','wb').write(base64.b64decode(d.split(',')[1]))
            meta[name]={'n':n,'loop':loop,'dur':round(t1-t0,3),'span':span,'hands':r['hands']}
            print(name,nm,round(dur,2),'ok',flush=True)
        old=json.load(open('meta.json')) if os.path.exists('meta.json') and only else {}
        old.update(meta);json.dump(old,open('meta.json','w'))
        print(errs[:5]);await b.close()
asyncio.run(main())
