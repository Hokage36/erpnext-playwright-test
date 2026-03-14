import { expect, Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export type RequestForQuotationInput = {
  supplier: string;
  itemCode: string;
  warehouse: string;
};

export class RequestForQuotationPage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoPath('/app/request-for-quotation/view/list');
    await this.toolbar.saveButton.click();
    await this.page.waitForURL(/\/app\/request-for-quotation\/new-/);
    await this.page.locator('[data-fieldname="suppliers"]:visible, [data-fieldname="items"]:visible').first().waitFor({ state: 'visible' });
  }

  async fillForm(data: RequestForQuotationInput) {
    const supplierCell = this.page.locator('.col.grid-static-col.col-xs-3.error, .col.grid-static-col.col-xs-3.bold.error').first();
    await expect(supplierCell).toBeVisible();
    await supplierCell.click();

    const supplierInput = this.page
      .locator('[data-fieldname="supplier"] input:visible, [data-fieldname="supplier"] [role="combobox"]:visible, [data-fieldname="supplier"] .input-with-feedback:visible')
      .first();
    await expect(supplierInput).toBeVisible();
    await supplierInput.fill(data.supplier);
    await supplierInput.press('Enter');

    await this.itemsGrid.fillItemCode(data.itemCode);

    const warehouseInput = this.page
      .locator('[data-fieldname="warehouse"] input:visible, [data-fieldname="warehouse"] [role="combobox"]:visible, [data-fieldname="warehouse"] .input-with-feedback:visible')
      .first();
    await expect(warehouseInput).toBeVisible();
    await warehouseInput.click();
    await warehouseInput.fill(data.warehouse);
    await warehouseInput.press('Enter');
  }
}
