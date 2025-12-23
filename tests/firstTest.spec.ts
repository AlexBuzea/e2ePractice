import { test, expect } from '@playwright/test';

test('has title and goes to second page', async ({ page }) => {
  await page.goto('https://www.gov.uk/calculate-your-holiday-entitlement');

  const title = page.locator('.govuk-heading-xl');
  await expect(title).toHaveText(/Calculate holiday entitlement/);

  await page.getByRole('button', { name: 'Start now' }).click();

  await expect(page.getByRole('heading', { name: 'Does the employee work irregular hours or for part of the year?' })).toBeVisible();
});
