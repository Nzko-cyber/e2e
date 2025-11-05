import { test, expect } from '@playwright/test';
import { ObjectTypePage } from '../../apps/ontology/pages/ObjectType';
import * as allure from 'allure-js-commons';
import envCache from '@support/datas/env-cache.json';

test('E2E::ONTOLOGY:: Managing object types in Ontology', async ({ page }) => {
  test.setTimeout(240000);
  
  const cleanedValue = envCache.mainEnv.objectTypeName[0].slice(-2);

  const objectTypePage = new ObjectTypePage(page);

  allure.epic('Ontology Management');
  allure.story('Managing object types in Ontology');
  allure.description('This test covers the functionality of managing object types in the Ontology Management page');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('object-type-page');
  await allure.step('Navigate to the Object Types page', async () => {
    await objectTypePage.gotoOntologyPage();
    await page.getByTestId('tabs-object-types').click();
  });

  await allure.step('Check the display of table objects', async () => {
    await objectTypePage.verifyTableObjectsDisplay();
  });

  await allure.step('Test the navigation', async () => {
    // await objectTypePage.navigateToPageNumber();
  });

  

  await allure.step('Test object type selection and bulk actions', async () => {
    await objectTypePage.simpleSearch(cleanedValue)
    await objectTypePage.performBulkActions();
  });
  await allure.step('Test the search functionality', async () => {
    await objectTypePage.searchObjectType(envCache.mainEnv.objectTypeName[0]);
    await objectTypePage.clearGlobalSearchButton2();
    await page.waitForTimeout(3000);
    // await objectTypePage.navigateToPageNumber();
  });

  await allure.step('Search valid and invalid values', async () => {
    // await objectTypePage.searchAndValidate(`${envCache.mainEnv.objectTypeName[1]}`, 'sssss');
  });
});