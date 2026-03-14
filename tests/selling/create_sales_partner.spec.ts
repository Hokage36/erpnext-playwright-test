import { AppShellPage } from '../../pages/app/app-shell.page';
import { SalesPartnerPage } from '../../pages/modules/selling/sales-partner.page';
import { test } from '@playwright/test';

test.use({
  storageState: 'auth/session.json',
});

test('Tạo đại lý bán hàng', async ({ page }) => {
  const app = new AppShellPage(page);
  const salesPartnerPage = new SalesPartnerPage(page, app);

  await salesPartnerPage.openNew();
  await salesPartnerPage.fillForm({
    partnerName: 'Dai ly cap 1',
    commissionRate: '12',
    partnerType: 'Nha phan phoi',
    territory: 'Vietnam',
  });
  await salesPartnerPage.saveForm();
});
