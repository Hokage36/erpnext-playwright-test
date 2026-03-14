import { itemPomData } from '../../data/pom-documents';
import { test } from '../../fixtures/erpnext-pom.fixture';

test.use({
  storageState: 'auth/session.json',
});

test('Tạo hạng mục hàng mới', async ({ itemPage }) => {
  await itemPage.openNew();
  await itemPage.fillForm(itemPomData);
  await itemPage.saveForm();
});
