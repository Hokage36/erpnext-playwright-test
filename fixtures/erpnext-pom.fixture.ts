import { test as base } from '@playwright/test';
import { AppShellPage } from '../pages/app/app-shell.page';
import { PurchaseOrderPage } from '../pages/modules/buying/purchase-order.page';
import { RequestForQuotationPage } from '../pages/modules/buying/request-for-quotation.page';
import { CustomerPage } from '../pages/modules/selling/customer.page';
import { QuotationPage } from '../pages/modules/selling/quotation.page';
import { SalesOrderPage } from '../pages/modules/selling/sales-order.page';
import { ItemPage } from '../pages/modules/stock/item.page';
import { WarehousePage } from '../pages/modules/stock/warehouse.page';

type ErpNextPomFixtures = {
  app: AppShellPage;
  customerPage: CustomerPage;
  itemPage: ItemPage;
  purchaseOrderPage: PurchaseOrderPage;
  quotationPage: QuotationPage;
  requestForQuotationPage: RequestForQuotationPage;
  salesOrderPage: SalesOrderPage;
  warehousePage: WarehousePage;
};

export const test = base.extend<ErpNextPomFixtures>({
  app: async ({ page }, use) => {
    await use(new AppShellPage(page));
  },
  customerPage: async ({ page, app }, use) => {
    await use(new CustomerPage(page, app));
  },
  itemPage: async ({ page, app }, use) => {
    await use(new ItemPage(page, app));
  },
  purchaseOrderPage: async ({ page, app }, use) => {
    await use(new PurchaseOrderPage(page, app));
  },
  quotationPage: async ({ page, app }, use) => {
    await use(new QuotationPage(page, app));
  },
  requestForQuotationPage: async ({ page, app }, use) => {
    await use(new RequestForQuotationPage(page, app));
  },
  salesOrderPage: async ({ page, app }, use) => {
    await use(new SalesOrderPage(page, app));
  },
  warehousePage: async ({ page, app }, use) => {
    await use(new WarehousePage(page, app));
  },
});

export { expect } from '@playwright/test';
