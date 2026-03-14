import { salesOrderPomData } from '../../data/pom-documents';
import { test } from '../../fixtures/erpnext-pom.fixture';

test.use({
  storageState: 'auth/session.json',
});

test('Tạo Đơn đặt hàng', async ({ salesOrderPage }) => {
  await salesOrderPage.openNew();
  await salesOrderPage.fillFormAndSubmit(salesOrderPomData);
});
