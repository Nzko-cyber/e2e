import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { PropertyTypePage } from '@apps/ontology/pages/Properties';
import { ObjectTypePage } from '@apps/ontology/pages/ObjectType';
import * as envCache from '@support/datas/env-cache.json'
test('E2E::ONTOLOGY:: Testing property editor functionality in Ontology', async ({ page }) => {
  test.setTimeout(240000);

  const propertyPage = new PropertyTypePage(page);
  const objecttypepage = new ObjectTypePage(page)

  allure.epic('Ontology Management');
  allure.story('Testing property editor functionality in Ontology');
  allure.description('This test covers the functionality of the property editor in the Ontology Management page.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('properties-editor');
  await allure.step('Navigate to properties editor', async () => {
    await objecttypepage.gotoOntologyPage()
    await page.getByTestId('tabs-object-types').click();
    await objecttypepage.searchAndOpenObjectType(`${envCache.mainEnv.objectTypeName[2]}`)
    await propertyPage.navigateToPropertiesAfterClickingObjectType();
    await propertyPage.openEditorTab();
  });

  await allure.step('Verify initial editor state', async () => {
    await propertyPage.bulkChangeVisibilityAndStatus();
    await propertyPage.verifyInitialEditorState();
  });

  await allure.step('Test filter functionality', async () => {
    await propertyPage.applyAndClearFilters();
  });

  await allure.step('Verify editor UI elements', async () => {
    await propertyPage.verifyEditorUIElements();
  });
});
