import { test, expect } from '@playwright/test';

const baseUrl = process.env.ERPNEXT_BASE_URL ?? 'http://localhost:8080';
const username = process.env.ERPNEXT_USERNAME ?? 'Administrator';
const password = process.env.ERPNEXT_PASSWORD ?? 'admin';

test('save session', async ({ page }) => {
  await page.goto(`${baseUrl}/#login`);

  await page.getByRole('textbox', { name: 'Email' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);

  await Promise.all([
    page.waitForURL('**/app/home'),
    page.getByRole('button', { name: 'Login' }).click(),
  ]);

  await expect(page).toHaveURL(`${baseUrl}/app/home`);

  await page.context().storageState({
    path: 'auth/session.json',
  });
});
