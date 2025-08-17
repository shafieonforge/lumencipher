import { test, expect } from '@playwright/test';

test('landing renders end-to-end and theme toggles', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.waitForLoadState('domcontentloaded');

  const sections = ['Hero', 'ApiModulesHighlights', 'Deployment', 'ComplianceSection', 'CaseStudyTeasers', 'BlogTeasers', 'Contact'];
  for (const id of sections) {
    await page.locator(`[data-section="${id}"]`).first().scrollIntoViewIfNeeded();
    await expect(page.locator(`[data-section="${id}"]`)).toBeVisible();
  }

  const before = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  await page.click('text=Toggle theme');
  const after = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  expect(after).not.toBe(before);
});

test('route pages render without duplicate JSON-LD', async ({ page }) => {
  await page.goto('http://localhost:3000/api-modules');
  const ldCount = await page.locator('script[type="application/ld+json"]').count();
  expect(ldCount).toBeGreaterThan(0);
  await page.reload();
  const ldCount2 = await page.locator('script[type="application/ld+json"]').count();
  expect(ldCount2).toBe(ldCount);
});
