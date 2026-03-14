import { expect, Locator, Page } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected fieldContainer(fieldname: string): Locator {
    return this.page.locator(`[data-fieldname="${fieldname}"]:visible`).first();
  }

  protected inputForField(fieldname: string): Locator {
    return this.fieldContainer(fieldname)
      .locator('input:visible, textarea:visible, [role="combobox"]:visible, .input-with-feedback:visible')
      .first();
  }

  protected async fillInput(fieldname: string, value: string) {
    const input = this.inputForField(fieldname);
    await expect(input).toBeVisible();
    await input.click();
    await input.fill(value);
  }

  protected async fillLinkField(fieldname: string, value: string) {
    const input = this.inputForField(fieldname);
    await expect(input).toBeVisible();
    await input.click();
    await input.fill(value);
    await input.press('Enter');
    await expect(input).toHaveValue(value);
  }

  protected async fillDateField(fieldname: string, value: string) {
    await this.fillLinkField(fieldname, value);
    await this.page.keyboard.press('Escape');
  }

  protected async clickPrimaryButtonByName(name: string) {
    const button = this.page.getByRole('button', { name });
    await expect(button).toBeVisible();
    await expect(button).toBeEnabled();
    await button.click();
  }
}
