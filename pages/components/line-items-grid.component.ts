import { expect, Locator, Page } from '@playwright/test';

export class LineItemsGridComponent {
  constructor(private readonly page: Page) {}

  private get gridRows(): Locator {
    return this.page.locator('[data-fieldname="items"] .grid-body .grid-row');
  }

  private get itemCodeInput(): Locator {
    return this.page
      .locator('[data-fieldname="item_code"] input:visible, [data-fieldname="item_code"] [role="combobox"]:visible, [data-fieldname="item_code"] .input-with-feedback:visible')
      .first();
  }

  async fillItemCode(value: string) {
    let input = this.itemCodeInput;

    if (!(await input.isVisible().catch(() => false))) {
      const firstGridRow = this.gridRows.first();
      await expect(firstGridRow).toBeVisible();
      await firstGridRow.click();
      input = this.itemCodeInput;
    }

    await expect(input).toBeVisible();
    await input.click();
    await input.fill(value);
    await input.press('Enter');
    await expect(input).toHaveValue(value);
  }

  async openFirstRowDetails() {
    const openRowButton = this.page.locator('.btn-open-row > a, .btn-open-row').first();
    await expect(openRowButton).toBeVisible();
    await openRowButton.click();
  }

  async fillRowWarehouse(value: string) {
    const warehouseInput = this.page
      .locator('[data-fieldname="warehouse"] input:visible, [data-fieldname="warehouse"] [role="combobox"]:visible, [data-fieldname="warehouse"] .input-with-feedback:visible, [data-fieldname="warehouse_rejected"] input:visible, .form-layout .link-field .awesomplete .input-with-feedback:visible')
      .last();
    await expect(warehouseInput).toBeVisible();
    await warehouseInput.click();
    await warehouseInput.fill(value);
    await warehouseInput.press('Enter');
  }

  async closeRowDetails() {
    const closeButton = this.page.locator('.btn.btn-secondary.btn-sm.pull-right').first();
    await expect(closeButton).toBeVisible();
    await closeButton.click();
  }
}
