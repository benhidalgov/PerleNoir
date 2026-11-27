import { test, expect } from '@playwright/test';

// Las intros cubren la página una vez por sesión; los smoke tests no las
// necesitan y esperar 1,8 s por test solo suma ruido. El test de reduced
// motion las limpia para comprobar que igualmente se omiten.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('perle-noire-entrada', '1');
    sessionStorage.setItem('perle-noire-amuleto-intro', '1');
  });
});

test.describe('routes', () => {
  test('home renders with default metadata', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Perle Noire | Diseño de Vestuario');
    await expect(page.locator('main#contenido')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /^https?:\/\/[^/]+\/$/
    );
    // Amuleto ya tiene cover: la tarjeta muestra la foto, no el nudo Pan Chang.
    await expect(page.locator('.project-card__knot')).toHaveCount(0);
    await expect(page.locator('.project-card__image')).toHaveCount(2);
  });

  test('collection page renders with its own metadata', async ({ page }) => {
    await page.goto('/coleccion/umbral-de-lucidez');

    await expect(page.getByRole('heading', { name: 'Umbral de Lucidez' })).toBeVisible();
    await expect(page).toHaveTitle('Perle Noire | Umbral de Lucidez');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/coleccion\/umbral-de-lucidez$/
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      'Perle Noire | Umbral de Lucidez'
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      'content',
      /\/coleccion\/umbral-de-lucidez$/
    );
    await expect(page.locator('.collection-gallery__open')).toHaveCount(9);
    await expect(page.locator('.collection-gallery__index')).toHaveCount(9);
  });

  test('amuleto renders its modular systems section', async ({ page }) => {
    await page.goto('/coleccion/amuleto');

    await expect(page.getByRole('heading', { name: 'Amuleto' })).toBeVisible();

    // Una tarjeta por sistema, con foto y copy.
    const items = page.locator('.collection-systems__item');
    await expect(items).toHaveCount(2);
    await expect(page.getByRole('heading', { name: 'Blusa con sistema de compresión oculto' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pantalón con sobrefalda modular' })).toBeVisible();
    await expect(page.locator('.collection-systems__text')).toHaveCount(4);

    // Las fotos de sistema resuelven srcset real desde el manifiesto.
    await expect(page.locator('.collection-systems__image img').first()).toHaveAttribute(
      'src',
      /collections\/amuleto\/optimized\//
    );

    // Carrusel de detalles: 4 fotos arriba de las tarjetas.
    const carousel = page.locator('.systems-carousel');
    await expect(carousel).toBeVisible();
    await expect(page.locator('.systems-carousel__item')).toHaveCount(4);
    await expect(page.locator('.systems-carousel__counter')).toHaveText('01 / 04');

    // Avanza y llega al final (el botón "siguiente" queda deshabilitado).
    await page.getByRole('button', { name: 'Detalle siguiente' }).click();
    await expect(page.locator('.systems-carousel__counter')).toHaveText('02 / 04');
    await page.getByRole('button', { name: 'Detalle siguiente' }).click();
    await page.getByRole('button', { name: 'Detalle siguiente' }).click();
    await expect(page.locator('.systems-carousel__counter')).toHaveText('04 / 04');
    await expect(page.getByRole('button', { name: 'Detalle siguiente' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Detalle anterior' })).toBeEnabled();

    // La galería de Amuleto queda en las 5 editoriales: los detalles se
    // movieron al carrusel.
    await expect(page.locator('.collection-gallery__open')).toHaveCount(5);
  });

  test('unknown route shows the 404 page', async ({ page }) => {
    await page.goto('/ruta-inexistente');

    await expect(page.getByRole('heading', { name: /Esta página se perdió/ })).toBeVisible();
    await expect(page).toHaveTitle('Perle Noire | Página no encontrada');
  });
});

test.describe('hash navigation', () => {
  test('deep link with hash scrolls to the section', async ({ page }) => {
    await page.goto('/#sobre-mi');

    await expect(page).toHaveURL(/#sobre-mi$/);
    await expect(page.locator('#sobre-mi')).toBeInViewport();
  });

  test('navbar link scrolls to a section', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Contacto', exact: true }).first().click();

    await expect(page.locator('#contacto')).toBeInViewport();
  });
});

test.describe('mobile navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('moves focus in, traps Tab, closes with Escape and restores focus', async ({ page }) => {
    await page.goto('/');

    const toggle = page.locator('.navbar__toggle');
    const menu = page.locator('#navbar-mobile-menu');
    const links = menu.getByRole('link');

    await toggle.click();
    await expect(menu).toHaveClass(/navbar__mobile-menu--open/);
    await expect(links.first()).toBeFocused();

    // Recorre los 4 enlaces y cae en el botón (primer elemento de la trampa).
    for (let i = 0; i < 4; i += 1) await page.keyboard.press('Tab');
    await expect(toggle).toBeFocused();

    // Desde el botón, Tab vuelve al primer enlace: no se escapa al fondo.
    await page.keyboard.press('Tab');
    await expect(links.first()).toBeFocused();

    // Shift+Tab desde el botón salta al último enlace.
    await toggle.focus();
    await page.keyboard.press('Shift+Tab');
    await expect(links.last()).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(menu).not.toHaveClass(/navbar__mobile-menu--open/);
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('lightbox', () => {
  test('opens on the close button, traps Tab, steps and restores focus', async ({ page }) => {
    await page.goto('/coleccion/umbral-de-lucidez');

    const thumbnail = page.locator('.collection-gallery__open').first();
    await thumbnail.click();

    const dialog = page.getByRole('dialog');
    const close = page.getByRole('button', { name: 'Cerrar visor' });
    const prev = page.getByRole('button', { name: 'Imagen anterior' });
    const next = page.getByRole('button', { name: 'Imagen siguiente' });
    const detailToggle = page.locator('.lightbox__detail-toggle');
    const image = page.locator('.lightbox__image');

    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-label', /Imagen 1 de 9/);
    await expect(close).toBeFocused();

    // Ficha del look con los datos técnicos de la colección.
    await expect(page.locator('.lightbox__look')).toHaveText(/Look 01\s*\/\s*09/);
    await expect(page.locator('.lightbox__caption')).toHaveText(
      'Corsé estructurado con encaje negro'
    );
    await expect(page.locator('.lightbox__specs')).toContainText('Técnica');
    await expect(page.locator('.lightbox__specs')).toContainText('Materiales');

    // Orden de foco: detalle, cerrar, anterior, siguiente (el detalle va en la ficha).
    await page.keyboard.press('Tab');
    await expect(prev).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(next).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(detailToggle).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(detailToggle).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(next).toBeFocused();

    // El detalle amplía la foto y se apaga al cambiar de look.
    await detailToggle.click();
    await expect(detailToggle).toHaveAttribute('aria-pressed', 'true');
    await expect(detailToggle).toHaveText('Vista completa');
    await expect(image).toHaveClass(/lightbox__image--detail/);

    await page.keyboard.press('ArrowRight');
    await expect(dialog).toHaveAttribute('aria-label', /Imagen 2 de 9/);
    await expect(image).not.toHaveClass(/lightbox__image--detail/);

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(thumbnail).toBeFocused();
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('skips decorative intros and leaves content interactive', async ({ page }) => {
    await page.addInitScript(() => sessionStorage.clear());

    await page.goto('/');
    await expect(page.locator('.entrance')).toHaveCount(0);
    await expect(page.locator('main#contenido')).toBeVisible();
    const hasInertAncestor = await page
      .locator('main#contenido')
      .evaluate((el) => Boolean(el.closest('[inert]')));
    expect(hasInertAncestor).toBe(false);

    await page.goto('/coleccion/amuleto');
    await expect(page.locator('.amuleto-intro')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Amuleto' })).toBeVisible();
  });
});
