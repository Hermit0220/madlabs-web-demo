import { test, expect } from '@playwright/test';

const COMING_SOON_URL = 'http://localhost:5174';

test.describe('Coming soon gate (VITE_SHOW_FULL_SITE=false)', () => {
  test('shows the coming soon page on the home route', async ({ page }) => {
    await page.goto(`${COMING_SOON_URL}/`);
    await expect(page.locator('.coming-soon')).toBeVisible();
    await expect(page.locator('.hero-section')).toHaveCount(0);
    await expect(page.locator('.navbar-container')).toHaveCount(0);
  });

  test('shows the coming soon page on product routes too', async ({ page }) => {
    await page.goto(`${COMING_SOON_URL}/hr`);
    await expect(page.locator('.coming-soon')).toBeVisible();
  });

  test('keeps WhatsApp and email contact working', async ({ page }) => {
    await page.goto(`${COMING_SOON_URL}/`);
    await expect(page.locator('a[href="https://wa.me/94766343111"]')).toBeVisible();
    await expect(page.locator('a[href="mailto:hello@madlabs.lk"]')).toBeVisible();
  });

  test('tells search engines not to index it', async ({ page }) => {
    await page.goto(`${COMING_SOON_URL}/`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });

  test('shows the coming soon page on all remaining product routes', async ({ page }) => {
    for (const route of ['/kpi', '/ai-persona', '/com-tracker']) {
      await page.goto(`${COMING_SOON_URL}${route}`);
      await expect(page.locator('.coming-soon')).toBeVisible();
      await expect(page.locator('.hero-section')).toHaveCount(0);
      await expect(page.locator('.navbar-container')).toHaveCount(0);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    }
  });
});
