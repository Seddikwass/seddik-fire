import asyncio,base64
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8769/roof.html');await pg.wait_for_function('window.READY',timeout=120000)
        for n,js in [('tankW','tank(true)'),('tankB','tank(false)'),('dish','dish()'),('solar','solar()'),('ac','ac()')]:
            d=await pg.evaluate(js);open(f'out/r_{n}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:3]);await b.close()
asyncio.run(main())
