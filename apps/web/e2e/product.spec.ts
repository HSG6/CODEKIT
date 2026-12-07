import { expect, test } from '@playwright/test';

test('homepage loads with the CodeKit identity', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/en');
  await expect(page).toHaveTitle(/CodeKit/);
  await expect(page.getByRole('heading', { name: /Everything developers need/i })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore the toolkit' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('command palette finds and opens a tool', async ({ page }) => {
  await page.goto('/en');
  await expect(page.getByRole('heading', { name: /Everything developers need/i })).toBeVisible();
  await page.keyboard.press('Control+K');
  const dialog = page.getByRole('dialog', { name: 'Command palette' });
  await expect(dialog).toBeVisible();
  await dialog.getByPlaceholder(/Search all tools/i).fill('JSON Formatter');
  await dialog.getByRole('button', { name: /JSON Formatter/i }).click();
  await expect(page).toHaveURL(/\/en\/tools\/json-formatter$/);
  await expect(page.getByRole('heading', { name: 'JSON Formatter', level: 1 })).toBeVisible();
});

test('Arabic route is RTL and fully switches', async ({ page }) => {
  await page.goto('/ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('heading', { name: /كل ما يحتاجه المطورون/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /استكشف الأدوات/ })).toBeVisible();
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test('language switch updates the localized route and direction', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('button', { name: 'ع EN' }).click();
  await expect(page).toHaveURL(/\/ar$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('heading', { name: /كل ما يحتاجه المطورون/ })).toBeVisible();
});

test('JSON formatter produces real output', async ({ page }) => {
  await page.goto('/en/tools/json-formatter');
  const input = page.locator('textarea').first();
  await input.fill('{"name":"CodeKit","tools":120}');
  await page.getByRole('button', { name: 'Run' }).click();
  await expect(page.locator('.output-pre')).toContainText('"tools": 120');
});

test('mobile navigation opens and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile navigation only');
  await page.goto('/en');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await expect(page.locator('.sidebar')).toHaveClass(/sidebar-open/);
  await page.locator('.sidebar').getByRole('link', { name: 'Security', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/security$/);
});

test('favorites persist locally', async ({ page }) => {
  await page.goto('/en/tools');
  const favorite = page.getByRole('button', { name: 'Add to favorites' }).first();
  await favorite.click();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Remove from favorites' }).first()).toBeVisible();
});
