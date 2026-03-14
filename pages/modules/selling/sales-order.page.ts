import { Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export type SalesOrderInput = {
  customer: string;
  deliveryDate: string;
  warehouse: string;
  itemCode: string;
};

export class SalesOrderPage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoPath('/app/sales-order/view/list');
    await this.toolbar.saveButton.click();
    await this.page.waitForURL(/\/app\/sales-order\/new-/);
    await this.page.locator('[data-fieldname="customer"]:visible').first().waitFor({ state: 'visible' });
  }

  async fillForm(data: SalesOrderInput) {
    await this.fillAutocompleteField('customer', data.customer);
    await this.fillDate('delivery_date', data.deliveryDate);
    await this.fillAutocompleteField('set_warehouse', data.warehouse);
    await this.itemsGrid.fillItemCode(data.itemCode);
  }

  async fillFormAndSubmit(data: SalesOrderInput) {
    await this.fillForm(data);
    await this.saveAndSubmit();
  }
}
