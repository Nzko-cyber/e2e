// import { test, expect } from '@playwright/test';
// import * as allure from 'allure-js-commons';
// import { HomePage } from '@apps/home/HomePage'; 
// import * as envCache from '@support/datas/env-cache.json'; 

// test('E2E::HOME-PAGE:: Verify Home Page and AI Assistant Actions', async ({ page }) => {
//   const home = new HomePage(page);
//   test.setTimeout(80000);

//   allure.epic('Home Page');
//   allure.story('Verify Home Page elements and AI Assistant actions');
//   allure.description('This test verifies various actions on the home page, including interacting with AI Assistant and using Elastic Search.');
//   allure.severity('critical');
//   allure.label('owner', 'QA Team');

//   await allure.step('Verify home page elements are visible', async () => {
//     await home.goto();
//     await home.verifyHomePageElements();
//   });

//   await allure.step('Interact with Recent Files and Projects buttons', async () => {
//     await home.interactWithRecentButtons();
//   });

//   await allure.step('Interact with AI Assistant', async () => {
//     await home.useAIAssistant();
//   });

//   await allure.step('Navigate to Project Explorer from Recommended Apps', async () => {
//     await home.navigateToApp(0, 'https://phoenix-dev.datamicron.com/project-explorer/projects');
//   });

//   await allure.step('Navigate to Ontology Management from Recommended Apps', async () => {
//     await home.navigateToApp(1, 'https://phoenix-dev.datamicron.com/ontology');
//   });

//   await allure.step('Check Recently file count not 0', async () => {
//     const count = await home.recentFilesButton.count();
//     expect(count).toBeGreaterThan(0);
//   });

//   await allure.step('Test Elastic Search with multiple terms and results', async () => {
//     await home.testElasticSearch([`${envCache.mainEnv.objectTypeName[2]}`], 'ObjectTypes', `${envCache.mainEnv.objectTypeName[2]}`);
//   });

//   await allure.step('Return to homepage after search', async () => {
//     await home.goto();
//   });

//   await allure.step('Verify second search result: "dont delete this object type"', async () => {
//     await home.searchBox.click();
//     await home.verifySecondSearch(`${envCache.mainEnv.objectTypeName[1]}`.slice(0,4), `${envCache.mainEnv.objectTypeName[1]}`);
//   });

//   await allure.step('Clear Elastic Search and check for recent project', async () => {
//     await home.clearSearchAndCheckProject('ProjectProject For testing');
//   });
// });
