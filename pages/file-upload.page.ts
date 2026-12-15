
import { Page } from '@playwright/test';

export const createFileUploadPage = (page: Page) => {
  const fileInput = page.locator('#file-upload');
  const uploadButton = page.locator('#file-submit');
  const uploadedFileName = page.locator('#uploaded-files');
  const successHeading = page.getByRole('heading', {
    name: 'File Uploaded!',
  });

  const navigateToUploadPage = async () => {
    await page.goto('https://the-internet.herokuapp.com/upload');
  };

  const uploadFile = async (filePath: string) => {
    await fileInput.setInputFiles(filePath);
    await uploadButton.click();
  };

  return {
    fileInput,
    uploadedFileName,
    successHeading,
    navigateToUploadPage,
    uploadFile,
  };
};
