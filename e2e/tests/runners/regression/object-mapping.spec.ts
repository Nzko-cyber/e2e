import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { ObjectMappingPage } from '@apps/ontology/pages/Mapping';
import envCache from '@support/datas/env-cache.json'; 
import { ObjectTypePage } from '@apps/ontology/pages/ObjectType';
test('E2E::ONTOLOGY:: ObjectMapping: Testing property mapping functionality', async ({ page }) => {
  test.setTimeout(240000);
  const mappingPage = new ObjectMappingPage(page);
  const objectTypePage = new ObjectTypePage(page);

  allure.epic('Ontology Management');
  allure.story('Property Mapping Functionality');
  allure.description('This test verifies the functionality of property mapping in Object Mapping.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('object-mapping');
  await allure.step('Navigate and open Return object type', async () => {
    await objectTypePage.openObjectTypePage();
    await objectTypePage.searchAndOpenObjectType(envCache.mainEnv.objectTypeName[1]);
  });

  await allure.step('Go to Mapping page of object type', async () => {
    await mappingPage.clearGlobalSearch();
    await mappingPage.openMappingTab();
  });

  await allure.step('Verify base UI of Mapping Page', async () => {
  });

  await allure.step('Check property node content and highlight', async () => {
    await mappingPage.checkObjectPropertiesNode();
  });

  await allure.step('Check Preview Table visibility and content', async () => {
    await mappingPage.togglePreviewTable();
  });

  await allure.step('Interact with React Flow and Search', async () => {
    await mappingPage.interactWithReactFlow();
  });
});
