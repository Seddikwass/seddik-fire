import asyncio,base64,os,json
from playwright.async_api import async_playwright
ROCK=['#9a9082','#8c8476','#a69b8a'];CARC=['#c0392b','#2f6fb5','#e8e6e0','#1d1f22','#7f8c8d','#d4a72c','#2e7d4f','#8e2a2a','#5a6a7a'];CONT=['#9b4a2c','#2f5f8a','#3f6e45','#c49a2c','#7a2f3a']
async def main():
    os.makedirs('out',exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8769/props.html');await pg.wait_for_function('window.READY',timeout=120000)
        async def save(name,js):
            d=await pg.evaluate(js);open(f'out/{name}.png','wb').write(base64.b64decode(d.split(',')[1]))
        for ci,c in enumerate(ROCK):
            for v in range(4): await save(f'rock_{ci}_{v}',f'rock({ci*10+v+1},"{c}")')
        for v in range(3): await save(f'crate_0_{v}',f'crate({v+1},false)');await save(f'crate_1_{v}',f'crate({v+1},true)')
        for i,c in enumerate(CARC): await save(f'car_{i}',f'car({i+1},"{c}")')
        for i,c in enumerate(CONT): await save(f'cont_{i}',f'cont({i+1},"{c}")')
        print(errs[:3]);await b.close()
asyncio.run(main())
