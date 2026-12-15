
import { test, expect } from '../fixtures/test-fixtures';
import { createFileDownloadPage } from '../pages/file-download.page';
import path from 'node:path';
import fs from 'node:fs';

test.describe('File Download Tests', () => {
  test('Download a file successfully', async ({ page }) => {
    const downloadPage = createFileDownloadPage(page);

    await downloadPage.navigateToDownloadPage();

    const download = await downloadPage.downloadFirstFile();

    const fileName = download.suggestedFilename();

    expect(fileName.length).toBeGreaterThan(0);

    const downloadPath = path.join(
      process.cwd(),
      'test-results',
      fileName
    );

    await download.saveAs(downloadPath);

    expect(fs.existsSync(downloadPath)).toBeTruthy();
  });
});
