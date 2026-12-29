import sys,json,time
from playwright.sync_api import sync_playwright
def run(fn,w=430,h=860,mob=True,dsf=1):
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=dsf,has_touch=mob,is_mobile=mob);g=c.new_page()
    g.on('console',lambda m:print(m.type,m.text[:400]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'fonts.g' not in m.text else 0);g.on('pageerror',lambda e:print('PE',str(e)[:600],(e.stack or '')[:500]))
    g.goto('http://localhost:8123/dev.html');t=time.time();g.wait_for_function("window.B13?.ready",timeout=30000);print('boot',round(time.time()-t,1))
    fn(g);b.close()
