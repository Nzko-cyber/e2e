import { test } from '@playwright/test';
import { generateRandomString } from '@utils/index';
import * as allure from 'allure-js-commons';
import { ObjectTypePage } from '@apps/ontology/pages/ObjectType';
import { newObjectType } from '@support/datas/test-data';

test('E2E::ONTOLOGY:: Test for creating new object type model', async ({ page }) => {
  test.setTimeout(240000);


  const objectTypePage = new ObjectTypePage(page);

  allure.epic('Ontology Management');
  allure.story('Test creating a new object type model and deletion');
  allure.description('This test covers the process of creating, searching, and deleting an object type model.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('create-new-object-type');
  await allure.step('Checking Metadatasteps', async () => {
    await objectTypePage.gotoOntologyPage();
    await objectTypePage.clickTab('Object Types');
    await objectTypePage.createObjectType(newObjectType);
    await objectTypePage.validateMetadataStepElements();
  });

  await allure.step('Upload Backing dataset Process', async () => {
    await objectTypePage.uploadBackingDataset('product');
    await objectTypePage.clickNextButton();
  });

  await allure.step('Checking Properties, Permission, Actions Steps', async () => {
    await objectTypePage.fillPropertiesFlow();
    await objectTypePage.clickNextButton();
    await objectTypePage.clickNextButton();
    await objectTypePage.clickCreateButton();

    
  });

  await allure.step('Search Object type', async () => {
    // await objectTypePage.searchAndOpenObjectType(newObjectType);

  });

  await allure.step('Delete Object type', async () => {
  await objectTypePage.deleteObjectType(newObjectType);
  });
});
