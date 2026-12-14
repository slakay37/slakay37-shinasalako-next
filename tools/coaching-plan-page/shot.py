import asyncio,sys
from playwright.async_api import async_playwright
F='<style>.js .rv{opacity:1!important;transform:none!important}header{min-height:760px!important}.js .dr{stroke-dashoffset:0!important}.js .fa{opacity:1!important}.js .lane .to{opacity:1!important;transform:none!important}.js .alloc-row .seg{flex-basis:var(--w)!important}*{animation:none!important;transition:none!important}</style>'
async def main(path,w,out):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        pg=await b.new_page(viewport={"width":w,"height":900})
        await pg.goto("file://"+path); await pg.add_style_tag(content=F[7:-8]); await pg.wait_for_timeout(2500)
        await pg.screenshot(path=out,full_page=True); await b.close()
asyncio.run(main(sys.argv[1],int(sys.argv[2]),sys.argv[3]))
