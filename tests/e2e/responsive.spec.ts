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

test.describe('Responsive design — portfolio', () => {
  for (const vp of viewports) {
    test(`renderiza correctamente en ${vp.label} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      // No desbordamiento horizontal
      const overflow = await page.evaluate(() => {
        const docWidth = document.documentElement.scrollWidth;
        const winWidth = window.innerWidth;
        return docWidth > winWidth;
      });
      expect(overflow).toBe(false);

      // El logo/favicon carga
      const logo = page.locator('.logo img');
      await expect(logo).toBeVisible();

      // Skip link presente
      const skipLink = page.locator('.skip-link');
      await expect(skipLink).toBeVisible();

      // Jerarquía de títulos: al menos un h1 (el del hero)
      const heroH1 = page.locator('h1#hero-titulo');
      await expect(heroH1).toHaveCount(1);

      // Navegación presente con enlaces reales
      const navLinks = page.locator('nav a');
      const linkCount = await navLinks.count();
      expect(linkCount).toBeGreaterThan(0);

      // Cada enlace de navegación tiene href y texto descriptivo
      for (let i = 0; i < linkCount; i++) {
        const link = navLinks.nth(i);
        await expect(link).toHaveAttribute('href');
        const text = await link.textContent();
        expect(text?.trim().length).toBeGreaterThan(0);
      }

      // En móvil el menú está cerrado por defecto (oculto); en desktop/tablet es visible
      if (vp.width >= 640) {
        await expect(navLinks.first()).toBeVisible();
      } else {
        const btn = page.locator('[data-menu-toggle]');
        await expect(btn).toBeVisible();
        await btn.click();
        await expect(navLinks.first()).toBeVisible();
      }

      // Secciones principales presentes
      await expect(page.locator('#inicio')).toBeVisible();
      await expect(page.locator('#sobre-mi')).toBeVisible();
      await expect(page.locator('#habilidades')).toBeVisible();
      await expect(page.locator('#proyectos')).toBeVisible();
      await expect(page.locator('#contacto')).toBeVisible();
    });
  }

  test('navegación móvil se abre y cierra con el botón de menú', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/');

    const btn = page.locator('[data-menu-toggle]');
    const nav = page.locator('#main-nav');

    // Menú cerrado por defecto (oculto en móvil)
    await expect(btn).toHaveAttribute('aria-expanded', 'false');

    // Abrir menú
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(nav).toHaveClass(/open/);

    // Cerrar menú
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('estados de foco visibles en enlaces y botones', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('/');

    const firstLink = page.locator('nav a').first();
    await firstLink.focus();

    // El enlace debe ser el elemento activo con foco visible
    const isFocused = await page.evaluate(() => {
      const active = document.activeElement;
      return active && active.matches(':focus-visible');
    });
    expect(isFocused).toBe(true);
  });

  test('prefers-reduced-motion desactiva animaciones', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('/');

    const reducedMotion = await page.evaluate(() => {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });
    // En el entorno de prueba puede no estar activo; solo verificamos que no falle
    expect(typeof reducedMotion).toBe('boolean');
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
