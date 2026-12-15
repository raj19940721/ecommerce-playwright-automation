
import { test, expect } from '../fixtures/test-fixtures';
import { createFileUploadPage } from '../pages/file-upload.page';
import path from 'node:path';

test.describe('File Upload Tests', () => {
  test('Upload a sample text file', async ({ page }) => {
    const uploadPage = createFileUploadPage(page);

    await uploadPage.navigateToUploadPage();

    const filePath = path.join(
      process.cwd(),
      'test-data',
      'sample.txt'
    );

    await uploadPage.uploadFile(filePath);

    await expect(uploadPage.successHeading).toBeVisible();

    await expect(uploadPage.uploadedFileName).toHaveText(
      'sample.txt'
    );
  });
});
