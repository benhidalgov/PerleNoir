import { chromium } from '@playwright/test';

const base = 'http://localhost:4173';

const browser = await chromium.launch();

for (const [name, width, height] of [
  ['desktop', 1280, 900],
  ['mobile', 390, 844],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(`${base}/coleccion/amuleto`, { waitUntil: 'networkidle' });
  await page.locator('.systems-carousel').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `scripts/shot-${name}.png` });

  // Avanza hasta el final para comprobar que el último ímite es alcanzable.
  const counter = page.locator('.systems-carousel__counter');
  const next = page.getByRole('button', { name: 'Detalle siguiente' });
  while (!(await next.isDisabled())) await next.click();
  console.log(`${name}: final = ${await counter.textContent()}`);

  await page.close();
}

await browser.close();
