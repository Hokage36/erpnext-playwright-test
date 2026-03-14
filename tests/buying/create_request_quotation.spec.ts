import { requestForQuotationPomData } from '../../data/pom-documents';
import { test } from '../../fixtures/erpnext-pom.fixture';

test.use({
  storageState: 'auth/session.json',
});

test('Tạo Yêu cầu báo giá', async ({ requestForQuotationPage }) => {
  await requestForQuotationPage.openNew();
  await requestForQuotationPage.fillForm(requestForQuotationPomData);
  await requestForQuotationPage.saveAndSubmit();
});
