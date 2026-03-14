import { expect, Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export type WarehouseInput = {
  warehouseName: string;
};

export class WarehousePage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoPath('/app/warehouse/view/list');
    await this.toolbar.saveButton.click();
    await this.page.waitForURL(/\/app\/warehouse\/new-/);
  }

  async fillForm(data: WarehouseInput) {
    const input = this.page
      .locator('[data-fieldname="warehouse_name"]:visible input:visible, [data-fieldname="__newname"]:visible input:visible')
      .first();
    await expect(input).toBeVisible();
    await input.fill(data.warehouseName);
  }

  async saveForm() {
    await this.toolbar.saveButton.click();
  }
}
