import { test, expect, type Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';

/**
 * Pauses the infinite decorative float-pulse animation on the Footer container
 * to isolate navigation behavior from the moving bounding box.
 */
async function pauseFooterDecoration(page: Page): Promise<void> {
  await page.addStyleTag({
    content: `
      .footer-wrapper .cta-card {
        animation-play-state: paused !important;
      }
    `,
  });

  await expect(
    page.locator('.footer-wrapper .cta-card')
  ).toHaveCSS('animation-play-state', 'paused');
}


test.describe('CTA Navigation & Hash Scroll Regression Suite', () => {
  test('Source code uses shared WHATSAPP_URL constant in Footer and HowWeWork', () => {
    const footerSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/layout/Footer.tsx'),
      'utf-8'
    );
    const howWeWorkSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/landing/HowWeWork.tsx'),
      'utf-8'
    );

    expect(footerSrc).toContain("import { WHATSAPP_URL } from '../../constants/contact';");
    expect(howWeWorkSrc).toContain("import { WHATSAPP_URL } from '../../constants/contact';");
  });

  test('Direct entry to /#work scrolls to #work target element', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/#work');

    const workSection = page.locator('#work');
    await expect(workSection).toBeVisible();
    await expect(workSection).toBeInViewport({ timeout: 5000 });

    const url = new URL(page.url());
    expect(url.pathname).toBe('/');
    expect(url.hash).toBe('#work');
    expect(consoleErrors).toHaveLength(0);
    expect(pageErrors).toHaveLength(0);
  });

  test('Footer "Explore our products" works on Home and smooth-scrolls to #work', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/');
    // Pause decorative animation to isolate navigation checks from moving container
    await pauseFooterDecoration(page);

    const footerBtn = page.locator('.footer-wrapper .btn-ghost', { hasText: 'Explore our products' });
    await expect(footerBtn).toBeVisible();

    // Use ordinary click for interaction check
    await footerBtn.click();

    const workSection = page.locator('#work');
    await expect(workSection).toBeInViewport({ timeout: 5000 });

    const url = new URL(page.url());
    expect(url.pathname).toBe('/');
    expect(consoleErrors).toHaveLength(0);
    expect(pageErrors).toHaveLength(0);
  });

  const productRoutes = ['/hr', '/kpi', '/ai-persona', '/com-tracker'];

  for (const route of productRoutes) {
    test(`Footer CTA works from ${route} with SPA navigation and scrolls to #work`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => {
        pageErrors.push(err.message);
      });

      await page.goto(route);

      // Document continuity marker to verify SPA navigation (no full page reload)
      await page.evaluate(() => {
        (window as unknown as { __spa_marker: boolean }).__spa_marker = true;
      });
      // Pause decorative animation to isolate navigation checks from moving container
      await pauseFooterDecoration(page);

      const footerBtn = page.locator('.footer-wrapper .btn-ghost', { hasText: 'Explore our products' });
      await expect(footerBtn).toBeVisible();

      const expectedUrl = new URL('/#work', page.url()).href;

      // Ordinary click without force: true
      await footerBtn.click();
      await expect(page).toHaveURL(expectedUrl);

      // Target element is rendered and in viewport
      const workSection = page.locator('#work');
      await expect(workSection).toBeInViewport({ timeout: 5000 });

      // Verify SPA continuity
      const isSpa = await page.evaluate(() => {
        return (window as unknown as { __spa_marker: boolean }).__spa_marker === true;
      });
      expect(isSpa).toBe(true);

      expect(consoleErrors).toHaveLength(0);
      expect(pageErrors).toHaveLength(0);
    });
  }

  test('Expertise "See what we build" button smooth-scrolls to #work', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/');

    const expertiseBtn = page.locator('.expertise-section .tax-action-btn', { hasText: 'See what we build' });
    await expect(expertiseBtn).toBeVisible();

    await expertiseBtn.click();

    const workSection = page.locator('#work');
    await expect(workSection).toBeInViewport({ timeout: 5000 });

    expect(consoleErrors).toHaveLength(0);
    expect(pageErrors).toHaveLength(0);
  });

  test('WhatsApp CTA buttons exist in Footer and HowWeWork with required link and target', async ({ page }) => {
    await page.goto('/');

    // 1. Footer WhatsApp CTA
    const footerWhatsApp = page.locator('.footer-wrapper a', { hasText: 'Start a conversation' });
    await expect(footerWhatsApp).toBeVisible();
    await expect(footerWhatsApp).toHaveAttribute('href', 'https://wa.me/94766343111');
    await expect(footerWhatsApp).toHaveAttribute('target', '_blank');

    // 2. HowWeWork WhatsApp CTA (actual label is 'Start your journey')
    const howWeWorkWhatsApp = page.locator('.how-we-work-section a', { hasText: 'Start your journey' });
    await expect(howWeWorkWhatsApp).toBeVisible();
    await expect(howWeWorkWhatsApp).toHaveAttribute('href', 'https://wa.me/94766343111');
    await expect(howWeWorkWhatsApp).toHaveAttribute('target', '_blank');
  });
});
