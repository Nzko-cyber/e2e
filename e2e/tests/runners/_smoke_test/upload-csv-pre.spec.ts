import { test, expect } from '@playwright/test';
import path from 'path';
import envCache from '@support/datas/env-cache.json';
import * as allure from "allure-js-commons";

test('E2E::Project-Explorer:: Upload and delete a CSV file in Project Explorer', async ({ page }) => {
  test.setTimeout(240000);

  const filePath = path.resolve(__dirname, '../../../utils/resources/transactions.csv');

  await allure.epic('Project Explorer');
  await allure.story('User uploads and deletes a CSV file in Project Explorer');
  await allure.description('This test verifies the workflow for uploading and deleting a CSV file in the Project Explorer.');
  await allure.severity('critical');
  await allure.label('owner', 'QA Team');
  allure.parameter('Uploaded File Path', filePath);
  await allure.historyId('file-uploading');
  await allure.step('Navigate to Project Explorer', async () => {
    await page.goto('/');
    await page.waitForSelector('a:has-text("Project Explorer")');
    await page.locator('a').filter({ hasText: 'Project Explorer' }).click();
    await page.waitForSelector(`text=${envCache.mainEnv.projectId}`,{timeout:10000});
    await page.getByText(`${envCache.mainEnv.projectId}`).click();
  });

  await allure.step('Open upload file modal', async () => {
    await page.waitForSelector('[data-testid="menu-button-menu"]');
    await page.getByTestId('menu-button-menu').click();
    await page.waitForSelector('[data-testid="menu-item-Upload file"]');
    await page.getByTestId('menu-item-Upload file').click();
  });

  await allure.step('Upload a CSV file', async () => {
    await page.waitForSelector('[data-testid="files-dropzone"]');
    const fileInput = page.locator('[data-testid="files-dropzone"] input[type="file"]');
    await fileInput.setInputFiles(filePath);

    await expect(page.getByTestId('upload-option-title-DataSet'))
      .toContainText('Upload as structured data sets (recommended)');

    await page.getByTestId('upload-option-title-Raw').click();
    await expect(page.getByTestId('upload-option-title-Raw'))
      .toContainText('Upload as raw files without modifying the extensions');

    await page.getByTestId('upload-option-DataSet').check();
  });

  await allure.step('Start file upload and verify completion', async () => {
    await page.waitForSelector('[data-testid="dialog-footer-upload-button"]');
    await page.getByTestId('dialog-footer-upload-button').click();
    
    await page.waitForSelector('[data-testid="uploading-end-status"]', { timeout: 80000 });
    await expect(page.getByTestId('uploading-end-status'))
      .toContainText('Successfully created 1 resources');

    await page.getByTestId('dialog-footer-done-button').click();
  });

  await allure.step('Verify file exists and delete it', async () => {
    await page.waitForSelector('tbody >> tr:last-child');
    const lastRow = page.locator('tbody >> tr').last();
    await lastRow.click();

    await page.getByTestId('remove-popover').click();
    await page.waitForSelector('button:has-text("Delete")');
    await page.getByRole('button', { name: 'Delete' }).click();
  });
});
