import { test, expect } from '@playwright/test';

const viewports = [
  { width: 320, height: 568, label: 'smartphone 320' },
  { width: 360, height: 640, label: 'smartphone 360' },
  { width: 390, height: 844, label: 'smartphone 390' },
  { width: 430, height: 932, label: 'smartphone 430' },
  { width: 768, height: 1024, label: 'tablet 768' },
  { width: 820, height: 1180, label: 'tablet 820' },
  { width: 1024, height: 768, label: 'laptop 1024' },
  { width: 1280, height: 800, label: 'desktop 1280' },
  { width: 1440, height: 900, label: 'desktop 1440' },
  { width: 1920, height: 1080, label: 'desktop 1920' },
];

test.describe('Responsive design — Gemini portfolio', () => {
  for (const vp of viewports) {
    test(`renderiza correctamente en ${vp.label} (${vp.width}x${vp.height})`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          const text = msg.text();
          if (
            !text.includes('fonts.googleapis.com') &&
            !text.includes('fonts.gstatic.com') &&
            !text.includes('ERR_NAME_NOT_RESOLVED')
          ) {
            consoleErrors.push(text);
          }
        }
      });
      page.on('pageerror', (err) => {
        consoleErrors.push(String(err));
      });

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      await page.waitForLoadState('domcontentloaded');

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow).toBe(false);

      await expect(page.locator('.logo img')).toBeVisible();
      await expect(page.locator('.skip-link')).toHaveCount(1);
      await expect(page.locator('h1#hero-titulo')).toHaveCount(1);

      const navLinks = page.locator('nav a');
      const linkCount = await navLinks.count();
      expect(linkCount).toBeGreaterThan(0);

      for (let i = 0; i < linkCount; i++) {
        const link = navLinks.nth(i);
        await expect(link).toHaveAttribute('href');
        const text = await link.textContent();
        expect(text?.trim().length).toBeGreaterThan(0);
      }

      if (vp.width >= 640) {
        await expect(navLinks.first()).toBeVisible();
      } else {
        const btn = page.locator('[data-menu-toggle]');
        await expect(btn).toBeVisible();
        await btn.click();
        await expect(navLinks.first()).toBeVisible();
      }

      await expect(page.locator('#inicio')).toBeVisible();
      await expect(page.locator('#sobre-mi')).toBeVisible();
      await expect(page.locator('#habilidades')).toBeVisible();
      await expect(page.locator('#experiencia')).toBeVisible();
      await expect(page.locator('#proyectos')).toBeVisible();
      await expect(page.locator('#educacion')).toBeVisible();
      await expect(page.locator('#contacto')).toBeVisible();

      expect(consoleErrors).toEqual([]);
    });
  }

  test('navegación móvil se abre y cierra con botón y Escape', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/');

    const btn = page.locator('[data-menu-toggle]');
    const nav = page.locator('#main-nav');

    await expect(btn).toHaveAttribute('aria-expanded', 'false');

    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(nav).toHaveClass(/open/);

    await page.keyboard.press('Escape');
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await expect(nav).not.toHaveClass(/open/);
  });

  test('estados de foco visibles en enlaces de navegación', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('/');

    const firstLink = page.locator('nav a').first();
    await firstLink.focus();

    const isFocused = await page.evaluate(() => {
      const active = document.activeElement;
      return Boolean(active && active.matches(':focus-visible'));
    });
    expect(isFocused).toBe(true);
  });

  test('incluye metadatos estructurados JSON-LD válidos para ATS', async ({ page }) => {
    await page.goto('/');
    const raw = await page.locator('script[type="application/ld+json"]').textContent();
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw ?? '{}');
    expect(parsed['@type']).toBe('Person');
    expect(parsed.name).toBe('Juan Pérez');
    expect(parsed.knowsAbout).toContain('TypeScript');
  });

  test('desplegable de Sobre mí responde a hover, click y Escape', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const wrapper = page.locator('[data-about-expand]');
    const trigger = page.locator('[data-about-toggle]');
    const panel = page.locator('[data-about-panel]');

    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(wrapper).toHaveAttribute('data-open', 'false');

    // Abrir al pasar el ratón por encima
    await trigger.hover();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();

    // Plegar con click aunque el ratón siga encima
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    // Volver a desplegar con click
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');

    // Cerrar con Escape
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    // Reabrir con hover y cerrar al quitar el ratón
    await page.mouse.move(10, 10);
    await trigger.hover();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.mouse.move(10, 10);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('texto no se recorta en viewports estrechos', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/');

    const h1 = page.locator('h1').first();
    const box = await h1.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.width).toBeGreaterThan(0);
      expect(box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    }
  });
});
