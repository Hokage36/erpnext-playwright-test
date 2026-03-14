import { expect, Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export type CustomerInput = {
  customerName: string;
  customerGroup: string;
  territory: string;
  salesPartner?: string;
};

export class CustomerPage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoPath('/app/customer/view/list');
    await this.toolbar.saveButton.click();

    const editFullFormButton = this.page.getByRole('button', { name: 'Edit Full Form' });
    if (await editFullFormButton.isVisible().catch(() => false)) {
      await editFullFormButton.click();
    }

    await this.page.locator('[data-fieldname="customer_name"]:visible').first().waitFor({ state: 'visible' });
  }

  async fillForm(data: CustomerInput) {
    await this.fillAutocompleteField('customer_name', data.customerName);
    await this.fillAutocompleteField('customer_group', data.customerGroup);
    await this.fillAutocompleteField('territory', data.territory);

    if (data.salesPartner) {
      const salesPartnerField = this.page.locator('[data-fieldname="sales_partner"]:visible').first();
      if (await salesPartnerField.isVisible().catch(() => false)) {
        await this.fillAutocompleteField('sales_partner', data.salesPartner);
      }
    }
  }

  async saveForm() {
    await expect(this.toolbar.saveButton).toBeEnabled();
    await this.toolbar.saveButton.click();
  }
}
