import { test as base } from '@playwright/test';
import { AppShellPage } from '../pages/app/app-shell.page';
import { PurchaseOrderPage } from '../pages/modules/buying/purchase-order.page';
import { SalesOrderPage } from '../pages/modules/selling/sales-order.page';

type ErpNextFixtures = {
  app: AppShellPage;
  salesOrderPage: SalesOrderPage;
  purchaseOrderPage: PurchaseOrderPage;
};

export const test = base.extend<ErpNextFixtures>({
  app: async ({ page }, use) => {
    await use(new AppShellPage(page));
  },
  salesOrderPage: async ({ page, app }, use) => {
    await use(new SalesOrderPage(page, app));
  },
  purchaseOrderPage: async ({ page, app }, use) => {
    await use(new PurchaseOrderPage(page, app));
  },
});

export { expect } from '@playwright/test';
