import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'EN', exact: true }).click();
});

async function openBurger(page) {
  await page.getByRole('link', { name: 'Burgers', exact: true }).click();
  await page.getByRole('link', { name: 'Classic Burger', exact: true }).click();
}

async function openCheckout(page) {
  await page.getByRole('button', { name: 'Add to cart', exact: true }).click();
  await page.getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: /^Cart/ }).click();
  await page.getByRole('link', { name: 'Go to checkout' }).click();
}

test('completes a customised order and starts a fresh checkout for the next order', async ({ page }) => {
  await openBurger(page);
  await page.getByRole('radio', { name: /Double/ }).check();
  await page.getByRole('checkbox', { name: /Onion/ }).uncheck();
  await page.getByRole('checkbox', { name: /Bacon/ }).check();
  await openCheckout(page);

  await page.getByRole('radio', { name: 'Card', exact: true }).check();
  await page.getByRole('radio', { name: 'Takeaway', exact: true }).check();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Order completed' })).toBeVisible();
  await expect(page.locator('.ticket-number')).toHaveText(/Order number:\s*\d{3}/);
  await expect(page.locator('.total-line')).toContainText('36.20');

  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await openBurger(page);
  await openCheckout(page);
  await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();
  await page.getByRole('radio', { name: 'Cash', exact: true }).check();
  await page.getByRole('radio', { name: 'Dine in', exact: true }).check();
  await page.getByRole('button', { name: 'Next', exact: true }).click();

  await expect(page.getByRole('heading', { name: 'Order completed' })).toBeVisible();
  await expect(page.locator('.summary-block')).toContainText('Cash');
  await expect(page.locator('.summary-block')).toContainText('Dine in');
  await expect(page.locator('.total-line')).toContainText('28.00');
});

test('clears the promo input after each successful code and keeps invalid input', async ({ page }) => {
  const field = page.getByRole('textbox', { name: 'Promo code' });
  const apply = page.getByRole('button', { name: 'Apply code' });

  await field.fill('UNLOCKTRUFFLE');
  await apply.click();
  await expect(page.getByText('Hidden truffle addon unlocked.', { exact: true })).toBeVisible();
  await expect(field).toHaveValue('');

  await field.fill('FIREPASS');
  await apply.click();
  await expect(page.getByText('Hidden fire sauce addon unlocked.', { exact: true })).toBeVisible();
  await expect(field).toHaveValue('');

  await field.fill('INVALID');
  await apply.click();
  await expect(page.getByText('Code does not exist.', { exact: true })).toBeVisible();
  await expect(field).toHaveValue('INVALID');
});
