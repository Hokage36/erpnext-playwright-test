import { expect } from '@playwright/test';
import { FormToolbarComponent } from '../components/form-toolbar.component';
import { LineItemsGridComponent } from '../components/line-items-grid.component';
import { BasePage } from './base.page';

export class ErpNextFormPage extends BasePage {
  readonly toolbar = new FormToolbarComponent(this.page);
  readonly itemsGrid = new LineItemsGridComponent(this.page);

  async fillAutocompleteField(fieldname: string, value: string) {
    await this.fillLinkField(fieldname, value);
  }

  async fillDate(fieldname: string, value: string) {
    await this.fillDateField(fieldname, value);
  }

  async save() {
    await this.toolbar.save();
  }

  async submit() {
    await this.toolbar.submit();
  }

  async saveAndSubmit() {
    await this.save();
    await this.submit();
  }

  async expectReadyToSubmit() {
    await expect(this.toolbar.submitButton).toBeEnabled({ timeout: 15000 });
  }
}
