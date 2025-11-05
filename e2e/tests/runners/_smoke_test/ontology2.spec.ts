import { test } from '@playwright/test';
import { generateRandomString } from '../../../utils';
import * as allure from 'allure-js-commons';
import { dismissNotificationIfPresent } from '@utils/index';
import { analysisName, updatedGroupName, property, editedObjectTypeName, linktypename, updatedlinkname, name, name2, groupname, editDashName, editedPropertyName } from '@support/datas/test-data';
import { ObjectTypePage } from '@apps/ontology/pages/ObjectType';
import { PropertyTypePage } from '@apps/ontology/pages/Properties';
import { LinkTypePage } from '@apps/ontology/pages/LinkTypes';
import { GroupPage } from '@apps/ontology/pages/Group';

test.afterAll(async () => {
   
});

test('E2E::ONTOLOGY:: CRUD operations in Ontology Management', async ({ page }) => {
  test.setTimeout(240000);

  allure.parameter('Generated Object Type Name', name);
  allure.parameter('Generated Second Object Type Name', name2);
  allure.parameter('Generated Group Name', groupname);
  await allure.epic('Ontology');
  await allure.story('User manages object types, properties, link types, and groups in Ontology');
  await allure.description('This test cover Crud for  Object Types, Properties, Link Types и Groups в модуле Ontology.');
  await allure.severity('blocker');
  await allure.label('owner', 'QA Team');
await allure.historyId('ontology-crud');
  const objectTypePage = new ObjectTypePage(page);
  const propertyPage = new PropertyTypePage(page);
  const linkTypePage = new LinkTypePage(page);
  const groupPage = new GroupPage(page);

  await allure.step('Create first Object Type', async () => {
    await objectTypePage.gotoOntologyPage();
    await objectTypePage.clickTab('Object Types');
    await objectTypePage.createObjectType(name);
    await objectTypePage.uploadBackingDataset('product');
    await objectTypePage.clickNextButton();
    await objectTypePage.clickNextButton();
    await objectTypePage.clickNextButton();
    await objectTypePage.clickCreateButton();
  });

  await allure.step('Create second Object Type', async () => {
    await objectTypePage.createObjectType(name2);
    await objectTypePage.uploadBackingDataset('transactions');
    await objectTypePage.clickNextButton();
    await objectTypePage.clickNextButton();
    await objectTypePage.clickNextButton();
    await objectTypePage.clickCreateButton();
  });

  await allure.step('Search and open first Object Type', async () => {
    await objectTypePage.searchAndOpenObjectType(name);
  });

  await allure.step('Delete default property and create new Property', async () => {
    await propertyPage.deletePredefinedProperty('Srp');
    await propertyPage.createProperty(property);
  });

  await allure.step('Edit Property', async () => {
    await propertyPage.openPropertyPanelByName(property);
    await propertyPage.editProperty(editedPropertyName, 'edited desc');
    await propertyPage.goToOverviewTab();
  });

  await allure.step('Create Link Type', async () => {
    await linkTypePage.createLinkType(linktypename, 'no desc', name, name2);
  });

  await allure.step('Edit Link Type', async () => {
    // await linkTypePage.editLinkType(linktypename, updatedlinkname, 'updated desc');
  });

  await allure.step('Delete Link Type', async () => {
    await objectTypePage.clearGlobalSearchButton2()
    await linkTypePage.searchAndClickLinkType(linktypename);
    await linkTypePage.deleteLinkType(updatedlinkname);
  });

  await allure.step('Create Group and add Object Type', async () => {
    await groupPage.navigateToGroups();
    await groupPage.createGroup(groupname);
    await dismissNotificationIfPresent(page);
    await groupPage.addObjectTypeToGroup(name);
  });

  await allure.step('Update Group', async () => {
    await groupPage.updateGroupName(updatedGroupName);
    await dismissNotificationIfPresent(page);
    await groupPage.searchUpdatedGroup(updatedGroupName);
  });

  await allure.step('Delete Group', async () => {
    await groupPage.deleteGroup(updatedGroupName);
  });

  await allure.step('Delete Object Types', async () => {
    await objectTypePage.clickTab('Object Types');
    await objectTypePage.deleteObjectType(name);
    await objectTypePage.searchAndOpenObjectType(name2);
    await objectTypePage.deleteObjectTypeDirect(name2);
  });
});
