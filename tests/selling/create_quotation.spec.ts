import { quotationPomData } from '../../data/pom-documents';
import { test } from '../../fixtures/erpnext-pom.fixture';

test.use({
  storageState: 'auth/session.json',
});

test('Tạo Báo giá', async ({ quotationPage }) => {
  await quotationPage.openNew();
  await quotationPage.fillForm(quotationPomData);
  await quotationPage.saveAndSubmit();
});
