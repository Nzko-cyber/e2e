import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { generateRandomString } from '@utils/index';
import { GroupPage } from '@apps/ontology/pages/Group';
import { group } from 'console';
import { groupName,updatedGroupName } from '@support/datas/test-data';

test('E2E::ONTOLOGY:: Managing groups in Ontology Management', async ({ page }) => {
  test.setTimeout(240000);

  const groupPage = new GroupPage(page);

  allure.epic('Ontology Management');
  allure.story('Managing and updating groups in Ontology Management');
  allure.description('This test case covegropName creating, updating, searching, and deleting groups in the Ontology Management page.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('group-page');
  await allure.step('Navigate to the Group page', async () => {
    await groupPage.navigateToGroups();

  });

  await allure.step('Verify header elements of the groups page', async () => {
    await groupPage.verifyGroupPageHeaderElements();
  });

  await allure.step('Create new group', async () => {
    await groupPage.createGroup(groupName);
  });

  await allure.step('Add content to group', async () => {
    await groupPage.addObjectTypeToGroup('qa');
  });

  await allure.step('Update group name', async () => {
    await groupPage.updateGroupName( updatedGroupName);  
   
  });

  await allure.step('Check local search and rename group', async () => {
  await groupPage.renameGroupNameAfterClearingSearch(updatedGroupName);
  });

  await allure.step('Check updated group name', async () => {
    await groupPage.verifyUpdatedGroupInSettings(updatedGroupName);
  });

  await allure.step('Delete group', async () => {
    await groupPage.deleteGroup(updatedGroupName);
  });
});
