import { Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export type QuotationInput = {
  customer: string;
  itemCode: string;
  warehouse: string;
};

export class QuotationPage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoPath('/app/quotation/view/list');
    await this.toolbar.saveButton.click();
    await this.page.waitForURL(/\/app\/quotation\/new-/);
    await this.page.locator('[data-fieldname="party_name"]:visible, [data-fieldname="customer"]:visible').first().waitFor({ state: 'visible' });
  }

  async fillForm(data: QuotationInput) {
    await this.fillAutocompleteField('party_name', data.customer);
    await this.itemsGrid.fillItemCode(data.itemCode);
    await this.itemsGrid.openFirstRowDetails();
    await this.itemsGrid.fillRowWarehouse(data.warehouse);
    await this.itemsGrid.closeRowDetails();
  }
}
