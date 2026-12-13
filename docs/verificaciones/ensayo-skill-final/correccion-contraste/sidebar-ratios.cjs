const { chromium } = require('/private/tmp/bigso-compatibilidad-p0/mi-bigso-frontend/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', colorScheme: 'light' });
    await page.goto('http://127.0.0.1:4179');
    const ratios = await page.evaluate(() => {
      const ctx = document.createElement('canvas').getContext('2d');
      const rgb = (css) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = css;
        ctx.fillRect(0, 0, 1, 1);
        return Array.from(ctx.getImageData(0, 0, 1, 1).data).slice(0, 3);
      };
      const luminance = (color) => rgb(color).map(channel => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      }).reduce((sum, value, i) => sum + value * [0.2126, 0.7152, 0.0722][i], 0);
      return ['strong', '.h-8'].map(selector => {
        const text = document.querySelector(selector);
        let surface = text;
        while (getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)') surface = surface.parentElement;
        const foreground = getComputedStyle(text).color;
        const background = getComputedStyle(surface).backgroundColor;
        const [high, low] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
        return { selector, name: text.textContent.trim(), foreground, background, ratio: (high + 0.05) / (low + 0.05) };
      });
    });
    console.log(JSON.stringify(ratios, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
