import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { generateRandomString } from '@utils/index';
import * as envCache from '@support/datas/env-cache.json';
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import { analysisName,semanticModelName,smdName } from '@support/datas/test-data';
test('E2E::SMD:: This test describes the copy and deletion of a semantic model', async ({ page }) => {
  test.setTimeout(80000);
  const randomSmdName = generateRandomString(10);
  const basePage = new BasePage(page);
  allure.epic('Semantic Model Designer');
  allure.story('Testing copy and deletion of a semantic model');
  allure.description('This test verifies the process of copying and deleting a semantic model in the Semantic Model Designer.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('smd-reg-copy');
  await allure.step('Navigate to the "Home" page and switch to SMD and verify page rendered', async () => {
    await page.goto('/');
    await page.waitForSelector('a:has-text("Semantic Model Designer")');
    await expect(page.locator('a').filter({ hasText: 'Semantic Model Designer' })).toBeVisible();
    await page.locator('a').filter({ hasText: 'Semantic Model Designer' }).click();
    await page.waitForSelector('[data-testid="new-semantic-model-button-filled"]');
    await expect(page.getByTestId('new-semantic-model-button-filled')).toBeVisible();
    await expect(page.getByTestId('search-input-smd-main-page')).toBeVisible();
    await expect(page.getByTestId('Semantic Models')).toBeVisible();
    await expect(page.getByTestId('Object Types')).toBeVisible();
  });

  await allure.step('Select a specific group and open a semantic model card', async () => {
const groupSelector = `[data-testid="group_${envCache.mainEnv.ontologyGroupId}"]`;
const group = page.locator(groupSelector);
const nextbttn = page.getByRole('button', { name: 'Next' })

     if( await nextbttn.isEnabled())
    {
    nextbttn.click()
     page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }
    else{
    await page.getByTestId(`group_${envCache.mainEnv.ontologyGroupId}`).click();

    }

  await page.waitForTimeout(1000); 
    await page.getByText('3 Object Types').first().click({force:true})
    // await page.getByTestId(`card_${semanticModelName}`).first().click({force:true});
    await page.waitForSelector('[data-testid="add-table-button-toolbar"]');
    await expect(page.getByTestId('add-table-button-toolbar')).toBeVisible();
    await expect(page.getByTestId('delete-button-toolbar')).toBeVisible();
    await expect(page.getByTestId('back-to-home-button')).toBeVisible();
    await expect(page.getByTestId('All Tables')).toBeVisible();
    await expect(page.getByTestId('add-tab')).toBeVisible();
    await expect(page.getByLabel('zoom in')).toBeVisible();
    await expect(page.getByLabel('zoom out')).toBeVisible();
    await expect(page.getByLabel('fit view')).toBeVisible();
    await expect(page.getByLabel('toggle interactivity')).toBeVisible();
    await expect(page.getByTestId('dataset-views-box')).toBeVisible();
    await expect(page.getByTestId('chevron-up-button')).toBeVisible();
    await expect(page.getByTestId('copy-button-toolbar')).toBeVisible();
  });

  await allure.step('Copy the semantic model and fill in the required details', async () => {
    await page.waitForSelector('[data-testid="copy-button-toolbar"]');
    await page.getByTestId('copy-button-toolbar').click();
    await page.waitForSelector('role=banner');
    await expect(page.getByRole('banner')).toBeVisible();
    await page.waitForSelector('[data-testid="resource-name-input"]');
    await expect(page.getByTestId('resource-name-input')).toBeVisible();
    await basePage.savingSmdResource(smdName);
  });

  await allure.step('Delete the copied semantic model', async () => {
    await page.waitForTimeout(2000);
    await page.waitForSelector('[data-testid="delete-button-toolbar"]');
    await page.getByTestId('delete-button-toolbar').click();
    await page.waitForSelector('[data-testid="delete-button-dialog"]');
    await expect(page.getByTestId('delete-button-dialog')).toBeVisible();
    await page.waitForSelector('[data-testid="cancel-button-dialog"]');
    await expect(page.getByTestId('cancel-button-dialog')).toBeVisible();
    await page.getByTestId('delete-button-dialog').click();
  });
});
