import { test, expect } from '@playwright/test';

test.use({
  storageState: 'auth/session.json',
});

test('Tạo Báo giá của NCC', async ({ page }) => {
  const primaryActionButton = page
    .locator('button.primary-action:visible, .primary-action button:visible, .page-actions .btn-primary:visible')
    .first();
  const confirmButton = page.locator('.modal-footer .btn-primary:visible').first();

  await page.goto('http://localhost:8080/app/request-for-quotation/PUR-RFQ-2026-00009');
  await page.getByRole('link', { name: 'Mua hĂ ng' }).click();
  await page.getByRole('link', { name: 'BĂ¡o giĂ¡ cá»§a NCC' }).click();
  await page.getByRole('button', { name: 'ThĂªm BĂ¡o giĂ¡ cá»§a NCC' }).click();
  await page.getByRole('combobox').nth(2).click();
  await page.getByRole('combobox').nth(2).fill('NhaCungCap1');
  await page.getByRole('combobox').nth(2).press('Enter');
  await page.locator('.col.grid-static-col.col-xs-2.error').first().click();
  await page.getByRole('combobox', { name: 'MĂ£ hĂ ng' }).fill('AKS001');
  await page.getByRole('combobox', { name: 'MĂ£ hĂ ng' }).press('Enter');
  await page.locator('.data-row.row.editable-row > div:nth-child(8) > .btn-open-row > a').click();
  await page.locator('.form-area > .form-layout > .form-page > div:nth-child(8) > .section-body > div > form > div > .form-group > .control-input-wrapper > .control-input > .link-field > .awesomplete > .input-with-feedback').click();
  await page.locator('.form-area > .form-layout > .form-page > div:nth-child(8) > .section-body > div > form > div > .form-group > .control-input-wrapper > .control-input > .link-field > .awesomplete > .input-with-feedback').fill('KhoHangPhiaDong01 - AD');
  await page.locator('.form-area > .form-layout > .form-page > div:nth-child(8) > .section-body > div > form > div > .form-group > .control-input-wrapper > .control-input > .link-field > .awesomplete > .input-with-feedback').press('Enter');
  await page.locator('.form-area > .form-layout > .form-page > div').first().click();
  await page.locator('.btn.btn-secondary.btn-sm.pull-right').first().click();

  const currentUrl = page.url();
  await expect(primaryActionButton).toBeEnabled();
  await primaryActionButton.click();

  if (currentUrl.includes('/new-')) {
    await expect(page).not.toHaveURL(/\/new-[^/]+$/, { timeout: 15000 });
  }

  await expect(primaryActionButton).toBeEnabled({ timeout: 15000 });
  await expect(page.locator('.modal.show')).toHaveCount(0);
  await expect(page.locator('.modal-backdrop')).toHaveCount(0);
  await primaryActionButton.click();
  await expect(confirmButton).toBeVisible({ timeout: 15000 });
  await confirmButton.click();
});
