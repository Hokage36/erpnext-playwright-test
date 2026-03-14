import { expect, Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export type ItemInput = {
  itemCode: string;
  itemGroup: string;
};

export class ItemPage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoPath('/app/item/view/list');
    await this.toolbar.saveButton.click();

    const editFullFormButton = this.page.getByRole('button', { name: 'Edit Full Form' });
    if (await editFullFormButton.isVisible().catch(() => false)) {
      await editFullFormButton.click();
    }

    await this.page.locator('[data-fieldname="item_code"]:visible, [data-fieldname="item_name"]:visible').first().waitFor({ state: 'visible' });
  }

  async fillForm(data: ItemInput) {
    const itemCodeInput = this.page
      .locator('[data-fieldname="item_code"]:visible input:visible, [data-fieldname="item_name"]:visible input:visible')
      .first();
    await expect(itemCodeInput).toBeVisible();
    await itemCodeInput.fill(data.itemCode);

    await this.fillAutocompleteField('item_group', data.itemGroup);
  }

  async saveForm() {
    await this.toolbar.saveButton.click();
  }
}
