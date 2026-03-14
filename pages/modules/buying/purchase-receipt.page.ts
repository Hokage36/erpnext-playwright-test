import { Page } from '@playwright/test';
import { AppShellPage } from '../../app/app-shell.page';
import { ErpNextFormPage } from '../../base/erpnext-form.page';

export class PurchaseReceiptPage extends ErpNextFormPage {
  constructor(page: Page, private readonly app: AppShellPage) {
    super(page);
  }

  async openNew() {
    await this.app.gotoHome();
    await this.app.sidebar.openModule('Mua Hàng');
    await this.app.sidebar.openList('Phiếu nhận hàng');
    await this.clickPrimaryButtonByName('Thêm Phiếu nhận hàng');
  }
}
