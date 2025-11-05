import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { ObjectTypePage } from '@apps/ontology/pages/ObjectType';
import { PropertyTypePage } from '@apps/ontology/pages/Properties';
import envCache from '@support/datas/env-cache.json';
import {editedObjectTypeName} from '@support/datas/test-data';
test('E2E::ONTOLOGY:: Object Type Overview & Properties UI validation', async ({ page }) => {
  test.setTimeout(240000);
  const objectTypePage = new ObjectTypePage(page);
  const propertiesPage = new PropertyTypePage(page);

  allure.epic('Ontology Management');
  allure.story('Object Type UI verification');
  allure.description('Checks status, visibility, and property key restrictions');
  allure.severity('critical');
await allure.historyId('object-overview');
  await allure.step('Navigate to Object type and open overview', async () => {
    await objectTypePage.openObjectTypePage();
    await objectTypePage.verifyObjectTypesPageElement();  

    await objectTypePage.searchAndOpenObjectType(envCache.mainEnv.objectTypeName[2]);
  });

  

  await allure.step('Verify and update object status and visibility', async () => {
    await objectTypePage.clearGlobalSearchButton2();
    await objectTypePage.verifyObjectTypePageElements();
    
  });

  await allure.step('Edit object type groups', async () => {
    await objectTypePage.editObjectTypeGroup(editedObjectTypeName);
  });
  await allure.step('Check UI of Properties page', async () => {
    await objectTypePage.checkPropertiesPageUI();
    await propertiesPage.bulkChangeVisibilityAndStatus();
  });
  await allure.step('Boolean, Float, Double, Decimal, Date, TimeStamp Cant be primary key', async () => {
     await propertiesPage.validatePrimaryKeyRestrictions();
  });

});
