import { test, expect } from '@playwright/test';

test.describe('Landing Page E2E & Responsive Tests', () => {
  test('should load landing page with correct title and navbar', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/MADLABS/);

    // Navbar container should be present and visible
    const navbar = page.locator('.navbar-container');
    await expect(navbar).toBeVisible();

    // Primary hero CTA is a StarfieldButton, which renders no stable class of its own.
    const heroBtn = page.getByText('Explore our work').first();
    await expect(heroBtn).toBeVisible();
  });

  test('should display floating SideNav on scroll', async ({ page }) => {
    await page.goto('/');

    // Initially at top, SideNav is hidden
    const sideNav = page.locator('.sidenav-container');
    await expect(sideNav).not.toBeVisible();

    // Scroll down past 200px
    await page.evaluate(() => window.scrollTo(0, 300));
    await page.waitForTimeout(500);

    // SideNav should now appear
    await expect(sideNav).toBeVisible();
  });

  test('should render all core landing sections', async ({ page }) => {
    await page.goto('/');

    const sections = [
      '.hero-section',
      '.slider-section',
      '.pain-point-section',
      '.tax-advantage-section',
      '.expertise-section',
      '.products-section',
      '.how-we-work-section',
      '.stats-section',
      '.client-retention-section',
      '.tax-banner-section',
      '.footer',
    ];

    for (const selector of sections) {
      const section = page.locator(selector);
      await expect(section).toBeAttached();
    }
  });
});
