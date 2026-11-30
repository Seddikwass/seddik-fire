import asyncio,base64,sys
from playwright.async_api import async_playwright
TS=['m9','m1911','pm','uzi','mp5','m870','spas','ak','m4','m16','sks','kar','m24','mirage','awm','aigle']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text))
        await pg.goto('http://localhost:8771/guns.html');await pg.wait_for_function('window.READY',timeout=120000)
        for t in TS:
            d=await pg.evaluate(f'gun("{t}")');open(f'out/{t}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:5]);await b.close()
asyncio.run(main())
