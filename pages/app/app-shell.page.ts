import { expect, Page } from '@playwright/test';
import { BasePage } from '../base/base.page';
import { SidebarComponent } from '../components/sidebar.component';

const DEFAULT_BASE_URL = process.env.ERPNEXT_BASE_URL ?? 'http://localhost:8080';

export class AppShellPage extends BasePage {
  readonly sidebar = new SidebarComponent(this.page);

  constructor(page: Page) {
    super(page);
  }

  get baseUrl() {
    return DEFAULT_BASE_URL;
  }

  async gotoHome() {
    await this.page.goto(`${DEFAULT_BASE_URL}/app/home`);
    await expect(this.page).toHaveURL(/\/app\/home$/);
  }

  async gotoPath(path: string) {
    await this.page.goto(`${DEFAULT_BASE_URL}${path}`);
    await expect(this.page).toHaveURL(new RegExp(`${path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
  }
}
