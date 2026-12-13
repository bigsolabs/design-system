const { chromium } = require('/private/tmp/bigso-compatibilidad-p0/mi-bigso-frontend/node_modules/playwright');
(async()=>{
  const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  try {
    const page = await browser.newPage({ viewport:{width:390,height:844} });
    await page.goto('http://127.0.0.1:4179/');
    await page.getByRole('table').waitFor();
    console.log(await page.evaluate(()=>Array.from(document.querySelectorAll('main, main *, header')).map(el=>[el.tagName,el.getAttribute('class'),Math.round(el.getBoundingClientRect().right),el.clientWidth,el.scrollWidth]).filter(el=>el[2]>400).slice(0,24)));
    console.log(await page.getByRole('main').ariaSnapshot());
    await page.screenshot({path:'mobile.png'});
  } finally {await browser.close();}
})().catch(console.error);
