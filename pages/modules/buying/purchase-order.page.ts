import { Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export type PurchaseOrderInput = {
  supplier: string;
  scheduleDate: string;
  warehouse: string;
  itemCode: string;
};

export class PurchaseOrderPage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoPath('/app/purchase-order/view/list');
    await this.toolbar.saveButton.click();
    await this.page.waitForURL(/\/app\/purchase-order\/new-/);
    await this.page.locator('[data-fieldname="supplier"]:visible').first().waitFor({ state: 'visible' });
  }

  async fillForm(data: PurchaseOrderInput) {
    await this.fillAutocompleteField('supplier', data.supplier);
    await this.fillDate('schedule_date', data.scheduleDate);
    await this.fillAutocompleteField('set_warehouse', data.warehouse);
    await this.itemsGrid.fillItemCode(data.itemCode);
  }

  async fillFormAndSubmit(data: PurchaseOrderInput) {
    await this.fillForm(data);
    await this.saveAndSubmit();
  }
}
