import { test, expect } from '@playwright/test';
import envCache from '../../../support/datas/env-cache.json'
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import { InstaBiPage } from '@apps/instabi/pages/DashboardPage';
import { analysisName, dashname, dashboardDescription, analysisDescription } from '@support/datas/test-data';
import * as allure from 'allure-js-commons';
import { all } from 'axios';
import { ProjectPage } from '@apps/project-explorer/pages/Project';

test('test', async ({ page }) => {
  allure.parameter('Generated Analysis Name', analysisName);
  await allure.epic('Insta Bi');
  await allure.story('User creates and manages dashboards and analyses in Insta BI');
  await allure.description('This test covers the end-to-end workflow for creating, managing, and deleting dashboards and analyses in Insta BI.');
  await allure.severity('blocker');
  await allure.label('owner', 'QA Team');
  const prpage = new BasePage(page)
  const instabipage = new InstaBiPage(page)
  const projectpage = new ProjectPage(page)
  const categories = page.getByTestId('drop-zone-RowAxis');
  const values = page.getByTestId('drop-zone-ColumnAxis');
  const cluster = page.getByTestId('drop-zone-cluster');
  const dashboardPage = new InstaBiPage(page);
  const pebasepage = new BasePage(page);
await allure.historyId('test-view');
  await allure.step('Open app and navigate to analysis folder', async () => {
    await page.goto('/');
    await page.getByTestId('insta-bi-route-link').click();
    await instabipage.clickNewAnalysis()
    await projectpage.savingResource(analysisName)
   
  });

  

  await allure.step('Create new dashboard', async () => {
    await instabipage.createNewDashboard(dashname,dashboardDescription)
  });

  await allure.step('Add controls and drag fields', async () => {
    await instabipage.clickSemanticModelButton();
    await prpage.selectSemanticModel();
    await dashboardPage.addAreaControl();
    await dashboardPage.verifyControlEditor();
    await dashboardPage.checkingControlEditor();
    await dashboardPage.dragCategoryAndProfitToChart();
    await dashboardPage.addBarControl()
    await dashboardPage.dragCategoryAndProfitToChart();
  });

  await allure.step('Check Control Name section', async () => {
    await dashboardPage.checkControlNameSetting()
  });

  await allure.step('Check Properties Section', async () => {
   await dashboardPage.checkPropertiesSection()

    })
        await allure.step('Check effect section', async() =>{
          await dashboardPage.checkEffectSection()
 
  });
});