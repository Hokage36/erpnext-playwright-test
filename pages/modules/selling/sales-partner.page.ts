import { expect, Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export type SalesPartnerInput = {
  partnerName: string;
  commissionRate: string;
  partnerType: string;
  territory: string;
};

export class SalesPartnerPage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoPath('/app/sales-partner/view/list');
    await this.toolbar.saveButton.click();
    await this.page.waitForURL(/\/app\/sales-partner\/new-/);
  }

  async fillForm(data: SalesPartnerInput) {
    const nameInput = this.page
      .locator('[data-fieldname="partner_name"]:visible input:visible, [data-fieldname="__newname"]:visible input:visible')
      .first();
    await expect(nameInput).toBeVisible();
    await nameInput.fill(data.partnerName);

    const commissionInput = this.page.locator('[data-fieldname="commission_rate"]:visible input:visible').first();
    await expect(commissionInput).toBeVisible();
    await commissionInput.fill(data.commissionRate);

    await this.fillAutocompleteField('partner_type', data.partnerType);
    await this.fillAutocompleteField('territory', data.territory);
  }

  async saveForm() {
    await this.toolbar.saveButton.click();
  }
}
