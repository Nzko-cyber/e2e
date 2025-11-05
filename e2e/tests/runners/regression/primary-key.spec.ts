import { test, expect } from '@playwright/test';
import * as allure from "allure-js-commons";
import { PropertyTypePage } from '../../apps/ontology/pages/Properties';
import { ObjectTypePage } from '../../apps/ontology/pages/ObjectType';
import {ObjectMappingPage} from '@apps/ontology/pages/Mapping';
import envCache from '@support/datas/env-cache.json';

test('E2E::ONTOLOGY:: Managing object types and properties', async ({ page }) => {
  test.setTimeout(120000);
  const propertyTypePage = new PropertyTypePage(page);
  const objectTypePage = new ObjectTypePage(page);
  const objectMappingPage = new ObjectMappingPage(page);

  await allure.epic('Ontology Management');
  await allure.story('Chek for valid as primary key');
  await allure.description('This test covers the workflow of managing object types and their properties in Ontology Management.');
  await allure.severity('critical');
  await allure.label('owner', 'QA Team');
await allure.historyId('primary-key');
  await allure.step('Navigate to Ontology Management', async () => {
    await objectTypePage.openObjectTypePage();
  });

  await allure.step('Search and select Orders object type', async () => {
    await objectTypePage.searchAndOpenObjectType(`${envCache.mainEnv.objectTypeName[2]}`);
    await propertyTypePage.clickToTabPropertiesButton();


  });
await allure.step('Try to change primary key status to date property ', async () => {
  await propertyTypePage.changePropertyPrimarykeyStatus('the year','Date');
});
await allure.step('Try to change primary key status to Float property ', async () => {
  await propertyTypePage.changePropertyPrimarykeyStatus('unit Sales','Float');
});

await allure.step('Check Primary key visibility', async () => {
});



await allure.step('Verify that user can change property format Type', async () => {
  await propertyTypePage.changePropertyType('the year', 'Date');
  await objectTypePage.clickSaveButton()
 
});
await allure.step('Verify that after reload Primary key value changes not Saved',async()=>{
     await expect(page.getByRole('cell', { name: 'Product Id Primary Key' })).toBeVisible()
})
});