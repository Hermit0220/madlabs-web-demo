import { test, expect } from '@playwright/test';

test.describe('Issue #75: Product Page Branding, Hero Copy, and CTA Navigation', () => {
  test('HR page (/hr) displays MAD HR branding, clarified hero copy, and WhatsApp CTA', async ({
    page,
  }) => {
    await page.goto('/hr');

    // Hero Badge
    const heroBadge = page.locator('.hr-hero .hr-pill-badge');
    await expect(heroBadge).toBeVisible({ timeout: 10000 });
    await expect(heroBadge).toHaveText('MAD HR');

    // Hero H1
    const heroH1 = page.locator('.hr-hero h1');
    await expect(heroH1).toBeVisible();
    await expect(heroH1).toContainText('Run payroll in minutes, not weekends.');

    // GET IN TOUCH button
    const ctaButton = page.locator('.hr-hero .hr-cta-group a', { hasText: 'GET IN TOUCH' });
    await expect(ctaButton).toBeVisible();
    await expect(ctaButton).toHaveAttribute('href', 'https://wa.me/94766343111');
    await expect(ctaButton).toHaveAttribute('target', '_blank');

    // Verify KPI-derived content is removed
    const pageContent = await page.content();
    expect(pageContent).not.toContain('KPI MONITORING PLATFORM');
    expect(pageContent).not.toContain('â€”');
  });

  test('KPI page (/kpi) displays MAD PULSE branding, clarified hero copy, and WhatsApp CTA', async ({
    page,
  }) => {
    await page.goto('/kpi');

    // Hero Badge
    const heroBadge = page.locator('.kpi-hero .kpi-pill-badge');
    await expect(heroBadge).toBeVisible({ timeout: 10000 });
    await expect(heroBadge).toHaveText('MAD PULSE');

    // Hero H1
    const heroH1 = page.locator('.kpi-hero h1');
    await expect(heroH1).toBeVisible();
    await expect(heroH1).toContainText(
      'Real-time performance intelligence for teams that move fast.',
    );

    // GET IN TOUCH button
    const ctaButton = page.locator('.kpi-hero .kpi-cta-group a', { hasText: 'GET IN TOUCH' });
    await expect(ctaButton).toBeVisible();
    await expect(ctaButton).toHaveAttribute('href', 'https://wa.me/94766343111');
    await expect(ctaButton).toHaveAttribute('target', '_blank');

    // Verify no corrupted mojibake characters
    const pageContent = await page.content();
    expect(pageContent).not.toContain('â€”');
  });

  test('VOX AI page (/ai-persona) displays VOX AI branding and WhatsApp CTA', async ({ page }) => {
    await page.goto('/ai-persona');

    // Hero Badge must be VOX AI
    const heroBadge = page.locator('.hr-hero .hr-pill-badge');
    await expect(heroBadge).toBeVisible({ timeout: 10000 });
    await expect(heroBadge).toHaveText('VOX AI');

    // GET IN TOUCH button
    const ctaButton = page.locator('.hr-hero .hr-cta-group a', { hasText: 'GET IN TOUCH' });
    await expect(ctaButton).toBeVisible();
    await expect(ctaButton).toHaveAttribute('href', 'https://wa.me/94766343111');
    await expect(ctaButton).toHaveAttribute('target', '_blank');

    // Verify no corrupted mojibake characters
    const pageContent = await page.content();
    expect(pageContent).not.toContain('â€”');
  });

  test('ACMS page (/com-tracker) displays ACMS branding and WhatsApp CTA', async ({ page }) => {
    await page.goto('/com-tracker');

    // Hero Badge must be ACMS
    const heroBadge = page.locator('.hr-hero .hr-pill-badge');
    await expect(heroBadge).toBeVisible({ timeout: 10000 });
    await expect(heroBadge).toHaveText('ACMS');

    // GET IN TOUCH button
    const ctaButton = page.locator('.hr-hero .hr-cta-group a', { hasText: 'GET IN TOUCH' });
    await expect(ctaButton).toBeVisible();
    await expect(ctaButton).toHaveAttribute('href', 'https://wa.me/94766343111');
    await expect(ctaButton).toHaveAttribute('target', '_blank');

    // Verify no corrupted mojibake characters
    const pageContent = await page.content();
    expect(pageContent).not.toContain('â€”');

    // Verify no legacy Simpala branding remains
    expect(pageContent).not.toContain('Simpala');
    await expect(page.locator('body')).not.toContainText(/Simpala/i);

    // Verify Discovery Explorer tab content when active
    const payrollSyncTab = page.locator('button.discovery-tab-pill', { hasText: 'Payroll sync' });
    if (await payrollSyncTab.isVisible()) {
      await payrollSyncTab.click();
      const tabContent = await page.content();
      expect(tabContent).not.toContain('Simpala');
    }
  });

  test('Homepage product section displays final product names MAD PULSE, VOX AI, MAD HR, and ACMS', async ({
    page,
  }) => {
    await page.goto('/#work');

    const productsSection = page.locator('#work');
    await expect(productsSection).toBeVisible();

    // Verify all four final names exist
    await expect(
      page.locator('.product-panel-title, .mobile-product-name', { hasText: 'MAD PULSE' }).first(),
    ).toBeAttached();
    await expect(
      page.locator('.product-panel-title, .mobile-product-name', { hasText: 'VOX AI' }).first(),
    ).toBeAttached();
    await expect(
      page.locator('.product-panel-title, .mobile-product-name', { hasText: 'MAD HR' }).first(),
    ).toBeAttached();
    await expect(
      page.locator('.product-panel-title, .mobile-product-name', { hasText: 'ACMS' }).first(),
    ).toBeAttached();
  });

  test('Homepage TaxAdvantage section displays corrected icons for VAT optimization and scaling', async ({
    page,
  }) => {
    await page.goto('/');

    const vatCard = page.locator('.tax-card', { hasText: '18% BETTER VAT OPTIMIZATION' }).first();
    await expect(vatCard).toBeVisible();
    await expect(vatCard.locator('svg.lucide-percent')).toBeVisible();
    await expect(vatCard.locator('svg.lucide-headset')).toHaveCount(0);

    const scalingCard = page.locator('.tax-card', { hasText: 'INFINITE SCALING' }).first();
    await expect(scalingCard).toBeVisible();
    await expect(scalingCard.locator('svg.lucide-trending-up')).toBeVisible();
    await expect(scalingCard.locator('svg.lucide-lock')).toHaveCount(0);
  });
});
