import { purchaseOrderPomData } from '../../data/pom-documents';
import { test } from '../../fixtures/erpnext-pom.fixture';

test.use({
  storageState: 'auth/session.json',
});

test('Tạo đơn mua hàng', async ({ purchaseOrderPage }) => {
  await purchaseOrderPage.openNew();
  await purchaseOrderPage.fillFormAndSubmit(purchaseOrderPomData);
});
