import asyncio,base64,os
from playwright.async_api import async_playwright
async def main():
    os.makedirs('out',exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('http://localhost:8768/tree.html');await pg.wait_for_function('window.READY',timeout=120000)
        for k in ['olive','orange','pine','oak']:
            for v in range(6):
                d=await pg.evaluate(f'make("{k}",{v+1})');open(f'out/{k}_{v}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:3]);await b.close()
asyncio.run(main())
