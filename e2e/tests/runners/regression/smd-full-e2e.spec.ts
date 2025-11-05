import { test, expect } from '@playwright/test';
import { generateRandomString } from '@utils/index';
import * as allure from 'allure-js-commons';
import * as envCache from '@support/datas/env-cache.json';
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import { smdName } from '@support/datas/test-data';

test('E2E::SMD:: This test describes the full end-to-end process of creating, updating, and deleting a semantic model', async ({ page }) => {

  const basePage = new BasePage(page);

  allure.epic('Semantic Model Designer');
  allure.story('Create, update, and delete a semantic model');
  allure.description('This test verifies the process of creating, updating, and deleting a semantic model in SMD.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('smd-e2e-full');
  await allure.step('Navigate to the home page and verify Semantic Model Designer link', async () => {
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

  await allure.step('Open modal for creating a new semantic model', async () => {
    await page.getByTestId('new-semantic-model-button-filled').click();
    await page.waitForSelector('[data-testid="search-input-cr-model-panel"]');
    await expect(page.getByTestId('search-input-cr-model-panel')).toBeVisible();
    await expect(page.getByTestId('default-layout-type-icon')).toBeVisible();
    await expect(page.getByTestId('domain-right-panel')).toBeVisible();
    await expect(page.getByTestId('subDomain-right-panel')).toBeVisible();
    await expect(page.getByTestId('objectives-right-panel')).toBeVisible();
  });

  await allure.step('Select "User" object type and fill in model details', async () => {
    await page.waitForSelector('[data-testid="search-input-cr-model-panel"]');
    // await page.getByTestId('search-input-cr-model-panel').click();
    // await page.getByTestId('search-input-cr-model-panel').fill('user');
    await page.getByLabel(`${envCache.mainEnv.objectTypeName[0]}`, { exact: true }).check();
    await page.getByLabel(`${envCache.mainEnv.objectTypeName[1]}`).check();
    await page.getByLabel(`${envCache.mainEnv.objectTypeName[2]}`).check();

    await page.waitForSelector('[data-testid="domain-right-panel"]');
    await page.getByTestId('domain-right-panel').click();
    await page.getByTestId('domain-right-panel').fill('Testing');
    await page.waitForSelector('[data-testid="subDomain-right-panel"]');
    await page.getByTestId('subDomain-right-panel').click();
    await page.getByTestId('subDomain-right-panel').fill('Testing');
    await page.waitForSelector('[data-testid="objectives-right-panel"]');
    await page.getByTestId('objectives-right-panel').click();
    await page.getByTestId('objectives-right-panel').fill('Testing testing');
    await page.waitForSelector('[data-testid="Next"]');
    await expect(page.getByTestId('Next')).toBeVisible();
    await page.getByTestId('Next').click();
    await page.waitForSelector('[data-testid="resource-name-input"]');
  });

  await allure.step('Enter resource name and save the model', async () => {
    await expect(page.getByTestId('resource-name-input')).toBeVisible();
    await expect(page.getByTestId('dialog-body-container')).toBeVisible();
    await expect(page.getByTestId('resource-name-clear-button')).toBeVisible();
    await expect(page.getByTestId('dialog-footer-cancel-button')).toBeVisible();
    await basePage.savingSmdResource(smdName);
  });

  await allure.step('Verify the model creation and layout options', async () => {
    await expect(page.getByTestId('add-table-button-toolbar')).toBeVisible();
    await expect(page.getByTestId('copy-button-toolbar')).toBeVisible();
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
  });

  await allure.step('Change layout types and verify', async () => {
    await page.waitForSelector('[data-testid="default-layout-type-icon"]');
    await page.getByTestId('default-layout-type-icon').click();
    await page.waitForSelector('[data-testid="vertical-layout-type"]');
    await page.getByTestId('vertical-layout-type').click();
    await page.getByTestId('default-layout-type-icon').click();
    await page.waitForSelector('[data-testid="circle-layout-type"]');
    await page.getByTestId('circle-layout-type').click();
    await page.getByTestId('default-layout-type-icon').click();
    await page.waitForSelector('[data-testid="force-directed-layout-type"]');
    await page.getByTestId('force-directed-layout-type').click();
    await page.getByTestId('default-layout-type-icon').click();
    await page.waitForSelector('[data-testid="horizontal-layout-type"]');
    await page.getByTestId('horizontal-layout-type').click();
  });

  await allure.step('Add new layout and rename it', async () => {
    await page.waitForSelector('[data-testid="add-tab"]');
    await page.getByTestId('add-tab').click();
    await page.waitForSelector('[data-testid="action-icon"]');
    await page.getByTestId('action-icon').click();

    await page.waitForSelector('[data-testid="edit-button"]');
    await page.getByTestId('edit-button').click();
    await page.waitForSelector('[data-testid="Layout 1-input"]');
    await page.getByTestId('Layout 1-input').fill('Rewritelayout');
    await page.getByTestId('Layout 1-input').press('Enter');
    await page.waitForSelector('[data-testid="save-button-toolbar"]');
    await expect(page.getByTestId('save-button-toolbar')).toBeVisible();

    const filter = page.getByTestId('drop-zone');

    const objectType = page.getByTestId(`${envCache.mainEnv.objectTypeName[1]}_table`);
    await objectType.dragTo(filter);

    const objectType2 = page.getByTestId(`${envCache.mainEnv.objectTypeName[2]}_table`);
    await objectType2.dragTo(filter);
  });

  await allure.step('Remove objects from the layout', async () => {
   
    await page.getByTestId(`${envCache.mainEnv.objectTypeName[1]}-node-menu`).click();
    await page.waitForSelector('role=menuitem[name="Remove from layout"]');
    await page.getByRole('menuitem', { name: 'Remove from layout' }).click();

    await page.getByTestId(`${envCache.mainEnv.objectTypeName[2]}-node-menu`).click();
    await page.waitForSelector('role=menuitem[name="Remove from layout"]');
    await page.getByRole('menuitem', { name: 'Remove from layout' }).click();

    await page.waitForSelector('[data-testid="action-icon"]');
    await page.getByTestId('action-icon').click();
    await page.waitForSelector('[data-testid="remove-button"]');
    await page.getByTestId('remove-button').click();
  });

  await allure.step('Verify model insights', async () => {
    await page.waitForSelector('[data-testid="Model-Insight-Tab"]');
    await page.getByTestId('Model-Insight-Tab').click();
    await page.waitForSelector('[data-testid="domain"]');
    await expect(page.getByTestId('domain')).toHaveValue('Testing');
    await page.waitForSelector('[data-testid="subDomain"]');
    await expect(page.getByTestId('subDomain')).toHaveValue('Testing');
    await page.waitForSelector('[data-testid="objectives"]');
    await expect(page.getByTestId('objectives')).toHaveValue('Testing testing');
  });

  await allure.step('Verify object types and sidebar', async () => {
    await page.waitForSelector('[data-testid="Object-Types-Tab"]');
    await page.getByTestId('Object-Types-Tab').click();
    await page.waitForSelector('[data-testid="search-input-smd-tree"]');
    await page.getByTestId('search-input-smd-tree').click();
    await page.getByTestId('open-sidebar-button').click();
    await page.getByTestId('search-input-smd-tree').fill(`${envCache.mainEnv.objectTypeName[1]}`);

    await expect(page.getByTestId('generic-sidebar')).toBeVisible();
    await expect(page.getByTestId('sidebar-title')).toBeVisible();

    await expect(page.getByTestId('close-sidebar-button')).toBeVisible();
    await page.getByTestId('close-sidebar-button').click();
  });

  await allure.step('Delete object types from model', async () => {
    await page.getByTestId(`${envCache.mainEnv.objectTypeName[1]}_table_more`).click();
    await page.waitForSelector('role=menuitem[name="Delete from model"]');
    await page.getByRole('menuitem', { name: 'Delete from model' }).click();
    await page.waitForSelector('[data-testid="delete-button-dialog"]');
    await page.getByTestId('delete-button-dialog').click();
    await page.waitForTimeout(2000)
    // await expect(page.getByTestId(`${envCache.mainEnv.objectTypeName[0]}-node`)).toHaveCount(0);

    await page.getByTestId(`${envCache.mainEnv.objectTypeName[2]}-node-menu`).click({force:true});
    await page.waitForSelector('role=menuitem[name="Delete from model"]');
    await page.getByRole('menuitem', { name: 'Delete from model' }).click();
    await page.waitForSelector('[data-testid="delete-button-dialog"]');
    await page.getByTestId('delete-button-dialog').click();

    // await expect(page.getByTestId(`${envCache.mainEnv.objectTypeName[2]}-node`)).toHaveCount(0);
  });

  await allure.step('Add the deleted tables to the model', async () => {
    await page.waitForSelector('[data-testid="add-table-button-toolbar"]');
    await page.getByTestId('add-table-button-toolbar').click();
    await page.waitForTimeout(3000)
 
    
    
    await page.locator('label').filter({ hasText: `${envCache.mainEnv.objectTypeName[2]}`}).getByRole('paragraph').click({force: true});
    await page.waitForSelector('[data-testid="Add"]');
    await page.getByTestId('Add').click();
  });
  await allure.step('Delete the object types from semantic model', async () => {
    await page.waitForTimeout(2000)
     await page.getByTestId(`${envCache.mainEnv.objectTypeName[0]}-node-menu`).click({force:true});
    await page.waitForSelector('role=menuitem[name="Delete from model"]');
    await page.getByRole('menuitem', { name: 'Delete from model' }).click();
    await page.waitForSelector('[data-testid="delete-button-dialog"]');
    await page.getByTestId('delete-button-dialog').click();
    await page.waitForTimeout(2000)

     await page.getByTestId(`${envCache.mainEnv.objectTypeName[2]}-node-menu`).click({force:true});
    await page.waitForSelector('role=menuitem[name="Delete from model"]');
    await page.getByRole('menuitem', { name: 'Delete from model' }).click();
    await page.waitForSelector('[data-testid="delete-button-dialog"]');
    await page.getByTestId('delete-button-dialog').click();

  })

  await allure.step('Delete the created semantic model', async () => {
    await page.waitForSelector('[data-testid="delete-button-toolbar"]');
    await page.getByTestId('delete-button-toolbar').click();
    await page.waitForSelector('[data-testid="delete-button-dialog"]');
    await page.getByTestId('delete-button-dialog').click();
    await page.waitForSelector('[data-testid="new-semantic-model-button-filled"]');
    await expect(page.getByTestId('new-semantic-model-button-filled')).toBeVisible();
    await page.waitForSelector('[data-testid="search-input-smd-main-page"]');
    await expect(page.getByTestId('search-input-smd-main-page')).toBeVisible();
    await page.waitForSelector('[data-testid="Semantic Models"]');
    await expect(page.getByTestId('Semantic Models')).toBeVisible();
    await page.waitForSelector('[data-testid="Object Types"]');
    await expect(page.getByTestId('Object Types')).toBeVisible();
  });
});