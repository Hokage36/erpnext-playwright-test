import { Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export class StockEntryPage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoHome();
    await this.app.sidebar.openModule('Kho');
    await this.app.sidebar.openList('Bút toán kho');
    await this.clickPrimaryButtonByName('Thêm bút toán kho');
  }
}
