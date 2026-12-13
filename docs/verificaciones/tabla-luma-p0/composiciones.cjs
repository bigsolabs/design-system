const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.argv[2] || 'http://127.0.0.1:44524';

async function testAt(browser, width) {
  const page = await browser.newPage({viewport: {width, height: 1000}});
  try {
    await page.goto(base + '/?demo=clients');
    const main = page.getByRole('main');
    const header = main.locator('bigso-page-header');
    const form = main.getByRole('form', {name: 'Filtros de colección'});
    const controls = main.getByRole('region', {name: 'Escenarios de demostración'});
    await form.getByRole('searchbox').waitFor();

    const stack = await form.getByRole('searchbox').evaluate(input => {
      const label = input.labels[0];
      return label.getBoundingClientRect().bottom <= input.getBoundingClientRect().top;
    });
    assert.ok(stack, 'LP01: etiqueta de búsqueda encima del campo');

    const [search, status] = await Promise.all([
      form.getByRole('searchbox').boundingBox(),
      form.getByRole('combobox').boundingBox(),
    ]);
    if (width === 1440) {
      assert.ok(search.width > status.width * 2 && status.x > search.x,
        'LP02: búsqueda flexible y selector de ancho natural');
    } else {
      assert.ok(search.width > 0 && status.width > 0 && status.x + status.width <= width,
        'LP02: controles conservados al estrechar el espacio');
    }

    const actions = await Promise.all((await controls.getByRole('button').all()).map(button => button.boundingBox()));
    const rows = new Set(actions.map(box => Math.round(box.y)));
    assert.ok(actions.every(box => box.x >= 0 && box.x + box.width <= width));
    assert.equal(rows.size > 1, width === 375, 'LP06: agrupación de acciones y salto en móvil');

    const frame = await main.boundingBox();
    assert.ok(frame.x >= 0 && frame.x + frame.width <= width, 'LP07: main dentro de la ventana');
    assert.ok(await main.evaluate(node => parseFloat(getComputedStyle(node).paddingInlineStart) > 0));
    await header.getByRole('heading', {name: 'Clientes', exact: true}).waitFor();
    const level = await header.getByRole('button', {name: 'Crear cliente'}).evaluate(node => {
      const block = node.closest('bigso-button').parentElement;
      const css = getComputedStyle(block);
      return { display: css.display, wrap: css.flexWrap };
    });
    assert.deepEqual(level, {display: 'flex', wrap: 'wrap'}, 'LP08: encabezado en fila con envoltura');
    await header.getByRole('button', {name: 'Crear cliente'}).click();
    const dialog = page.getByRole('dialog', {name: 'Crear cliente'});
    await dialog.waitFor();
    const grid = await dialog.locator('form').evaluate(node => {
      const css = getComputedStyle(node);
      return {display: css.display, rowGap: parseFloat(css.rowGap)};
    });
    assert.ok(grid.display === 'grid' && grid.rowGap > 0, 'LP03: formulario en grid de una columna');
    await page.keyboard.press('Escape');

    await page.goto(base + '/?demo=surfaces');
    const centered = page.getByRole('main');
    await page.getByRole('heading', {name: 'Tarjetas y feedback Luma'}).waitFor();
    const rect = await centered.boundingBox();
    assert.ok(rect.width <= width && Math.abs(rect.x - (width - rect.x - rect.width)) <= 1);
    assert.equal(rect.width < width, width === 1440, 'LP05: contenedor centrado con límite en escritorio');
    console.log(`${width}px: LP01 LP02 LP03 LP05 LP06 LP07 LP08 OK`);
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch(process.env.CHROME_BIN ? {executablePath: process.env.CHROME_BIN} : {});
  try {
    for (const width of [375, 1440]) await testAt(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
