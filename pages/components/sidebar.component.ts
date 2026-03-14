import { expect, Page } from '@playwright/test';

export class SidebarComponent {
  constructor(private readonly page: Page) {}

  async openModule(moduleName: string) {
    const link = this.page.getByRole('link', { name: moduleName, exact: true }).first();
    await expect(link).toBeVisible();
    await link.click();
  }

  async openList(listName: string, index = 0) {
    const link = this.page.getByRole('link', { name: listName }).nth(index);
    await expect(link).toBeVisible();
    await link.click();
  }
}
