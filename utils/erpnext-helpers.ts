import { expect, Locator, Page } from '@playwright/test';

const APP_HOME_URL = 'http://localhost:8080/app/home';

function inputForField(page: Page, fieldname: string): Locator {
  return page.locator(`[data-fieldname="${fieldname}"] input:visible`).first();
}

export async function gotoAppHome(page: Page) {
  await page.goto(APP_HOME_URL);
  await expect(page).toHaveURL(/\/app\/home$/);
}

export async function fillAutocompleteField(page: Page, fieldname: string, value: string) {
  const input = inputForField(page, fieldname);
  await expect(input).toBeVisible();
  await input.click();
  await input.fill(value);
  await input.press('Enter');
  await expect(input).toHaveValue(value);
}

export async function fillDateField(page: Page, fieldname: string, value: string) {
  const input = inputForField(page, fieldname);
  await expect(input).toBeVisible();
  await input.click();
  await input.fill(value);
  await input.press('Enter');
  await expect(input).toHaveValue(value);
  await page.keyboard.press('Escape');
}

export async function fillGridItemCode(page: Page, value: string) {
  let itemCodeInput = page.getByRole('combobox', { name: 'Mã hàng' }).first();
  if (!(await itemCodeInput.isVisible().catch(() => false))) {
    const firstGridRow = page.locator('[data-fieldname="items"] .grid-body .grid-row').first();
    await expect(firstGridRow).toBeVisible();
    await firstGridRow.click();
    itemCodeInput = page.getByRole('combobox', { name: 'Mã hàng' }).first();
  }

  await expect(itemCodeInput).toBeVisible();
  await itemCodeInput.click();
  await itemCodeInput.fill(value);
  await itemCodeInput.press('Enter');
  await expect(itemCodeInput).toHaveValue(value);
}

export async function saveDocument(page: Page) {
  const saveButton = page.getByRole('button', { name: 'Lưu' });
  await expect(saveButton).toBeEnabled();
  await saveButton.click();

  const submitButton = page.getByRole('button', { name: 'Gửi' });
  await expect(submitButton).toBeEnabled({ timeout: 15000 });
}

export async function submitDocument(page: Page) {
  const submitButton = page.getByRole('button', { name: 'Gửi' });
  await expect(submitButton).toBeEnabled({ timeout: 15000 });
  await submitButton.click();
  await page.getByRole('button', { name: 'Đồng ý' }).click();
}
