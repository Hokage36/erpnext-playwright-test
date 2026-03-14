import { warehousePomData } from '../../data/pom-documents';
import { test } from '../../fixtures/erpnext-pom.fixture';

test.use({
  storageState: 'auth/session.json',
});

test('Tạo kho hàng', async ({ warehousePage }) => {
  await warehousePage.openNew();
  await warehousePage.fillForm(warehousePomData);
  await warehousePage.saveForm();
});
