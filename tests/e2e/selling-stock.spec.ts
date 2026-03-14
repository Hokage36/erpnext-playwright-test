import { test, expect } from '@playwright/test';
import { gotoAppHome } from '../../utils/erpnext-helpers';

test.use({
  storageState: 'auth/session.json'
});

test('Selling - Stock - Accounting', async ({ page }) => {
  await gotoAppHome(page);
  await page.getByRole('link', { name: 'Bán hàng', exact: true }).click();
  await page.getByRole('link', { name: 'Đơn đặt hàng' }).nth(1).click();
  await page.getByRole('button', { name: 'Thêm Đơn đặt hàng' }).click();
  await page.getByRole('combobox').nth(2).click();
  await page.getByRole('combobox').nth(2).fill('CongTyTnhhVivo');
  await page.getByRole('combobox').nth(2).press('Enter');
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('14-03-2026');
  await page.getByRole('textbox').nth(1).press('Enter');
  await page.locator('.col.grid-static-col.col-xs-3.bold.error').click();
  await page.getByRole('combobox', { name: 'Mã hàng' }).fill('AKS001');
  await page.getByRole('combobox', { name: 'Mã hàng' }).press('Enter');
  await page.locator('.data-row.row.editable-row > div:nth-child(8) > .btn-open-row > a').click();
  await page.locator('div:nth-child(11) > .section-body > div > form > div > .form-group > .control-input-wrapper > .control-input > .link-field > .awesomplete > .input-with-feedback').first().click();
  await page.locator('div:nth-child(11) > .section-body > div > form > div > .form-group > .control-input-wrapper > .control-input > .link-field > .awesomplete > .input-with-feedback').first().fill('KhoHangPhiaDong01 - AD');
  await page.locator('div:nth-child(11) > .section-body > div > form > div > .form-group > .control-input-wrapper > .control-input > .link-field > .awesomplete > .input-with-feedback').first().press('Enter');
  await page.locator('.btn.btn-secondary.btn-sm.pull-right').first().click();
  await page.getByRole('button', { name: 'Lưu' }).click();
  await page.getByRole('button', { name: 'Gửi' }).click();
  await page.getByRole('button', { name: 'Đồng ý' }).click();
  await page.getByRole('button', { name: 'Tạo' }).click();
  await page.getByRole('link', { name: 'Phiếu giao hàng' }).click();
  await page.getByRole('button', { name: 'Lưu' }).click();
  await page.getByRole('button', { name: 'Gửi' }).click();
  await page.getByRole('button', { name: 'Đồng ý' }).click();
  await page.getByRole('button', { name: 'Tạo' }).click();
  await page.getByRole('link', { name: 'Hóa đơn bán hàng' }).click();
  await page.getByRole('button', { name: 'Lưu' }).click();
  await page.getByRole('button', { name: 'Gửi' }).click();
  await page.getByRole('button', { name: 'Đồng ý' }).click();
  await page.getByRole('button', { name: 'Tạo' }).click();
  await page.getByRole('link', { name: 'Thanh toán', exact: true }).click();
  await page.locator('form').filter({ hasText: 'Séc / Reference No' }).getByRole('textbox').click();
  await page.locator('form').filter({ hasText: 'Séc / Reference No' }).getByRole('textbox').fill('123456');
  await page.getByRole('button', { name: 'Lưu' }).click();
  await page.getByRole('button', { name: 'Gửi' }).click();
  await page.getByRole('button', { name: 'Đồng ý' }).click();
});
