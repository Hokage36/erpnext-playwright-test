import { customerPomData } from '../../data/pom-documents';
import { test } from '../../fixtures/erpnext-pom.fixture';

test.use({
  storageState: 'auth/session.json',
});

test('Tạo Khách Hàng', async ({ customerPage }) => {
  await customerPage.openNew();
  await customerPage.fillForm(customerPomData);
  await customerPage.saveForm();
});
