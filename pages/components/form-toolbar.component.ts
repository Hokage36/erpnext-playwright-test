import { expect, Page } from '@playwright/test';

export class FormToolbarComponent {
  constructor(private readonly page: Page) {}

  get primaryActionButton() {
    return this.page
      .locator('button.primary-action:visible, .primary-action button:visible, .page-actions .btn-primary:visible')
      .first();
  }

  get confirmButton() {
    return this.page.locator('.modal-footer .btn-primary:visible').first();
  }

  get saveButton() {
    return this.primaryActionButton;
  }

  get submitButton() {
    return this.primaryActionButton;
  }

  async save() {
    await expect(this.saveButton).toBeEnabled();
    await this.saveButton.click();

    await this.page.waitForLoadState('networkidle').catch(() => undefined);
    await expect(this.page.locator('.freeze:visible, .freeze-ui:visible')).toHaveCount(0, { timeout: 15000 });
    await expect(this.page.locator('.modal.show')).toHaveCount(0);
    await expect(this.page.locator('.modal-backdrop')).toHaveCount(0);
    await expect(this.primaryActionButton).toBeEnabled({ timeout: 15000 });
  }

  async submit() {
    await expect(this.submitButton).toBeEnabled({ timeout: 15000 });
    await expect(this.page.locator('.modal.show')).toHaveCount(0);
    await expect(this.page.locator('.modal-backdrop')).toHaveCount(0);
    await this.submitButton.click();
    await expect(this.confirmButton).toBeVisible({ timeout: 15000 });
    await this.confirmButton.click();
  }
}
