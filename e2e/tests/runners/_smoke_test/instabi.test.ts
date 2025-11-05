import { test, expect } from '@playwright/test';
import { generateRandomString } from '@utils/index';
import * as allure from 'allure-js-commons';
import { InstaBiPage } from '@apps/instabi/pages/DashboardPage';
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import { dashboardDescription, dashname, editDashName } from '@support/datas/test-data';
import { analysisName, analysisDescription } from '@support/datas/test-data';

test('E2E::INSTABI:: Full workflow from entering Insta BI to adding attributes to control', async ({ page }) => {
  const instabi = new InstaBiPage(page);
  const prexplorer = new BasePage(page)
  test.setTimeout(240000);

  allure.parameter('Generated Analysis Name', analysisName);
  await allure.epic('Insta Bi');
  await allure.story('User creates and manages dashboards and analyses in Insta BI');
  await allure.description('This test covers the end-to-end workflow for creating, managing, and deleting dashboards and analyses in Insta BI.');
  await allure.severity('blocker');
  await allure.label('owner', 'QA Team');
  await allure.historyId('instabi-crud');
  await allure.step('Navigate to the home page And open instaBi', async () => {
    await instabi.openAnalysisPopover();
  });

  await allure.step('Create a new analysis', async () => {
    await instabi.clickNewAnalysis();
    await prexplorer.savingResource(analysisName)
  });

  await allure.step('Create a new dashboard', async () => {
    await instabi.createNewDashboard(dashname,dashboardDescription)
  });

  await allure.step('Checking Semantic Model', async () => {
    await instabi.clickSemanticModelButton()
    await prexplorer.selectSemanticModel()
  });

  await allure.step('Adding Area Control', async () => {
    await instabi.addAreaControl();
  });

  await allure.step('Checking Control editor', async () => {
    await instabi.verifyControlEditor();
    await instabi.checkingControlEditor();
  });

  await allure.step('Perform drag-and-drop actions', async () => {
    await instabi.dragCategoryAndProfitToChart();
  });

  await allure.step('Apply and verify Global filters', async () => {
    await instabi.applyGlobalFilters();
  });

  await allure.step('Checking Dashboard Editor Settings UI', async () => {
    await instabi.editDashboardSettings(editDashName, 'edited description');
    await instabi.clickSaveButton()
  });

  await allure.step('Checking Ai Assistant UI', async () => {
    await instabi.openAndVerifyAiAssistant();
  });

  await allure.step('Create Second Dashboard and switch between them', async () => {
    await instabi.dashboardsExpandOrCollapse();
    await instabi.createNewDashboard(analysisName,analysisDescription);
  });

  await allure.step('Deleting Second Dashboard', async () => {
    // await instabi.();
  });

  await allure.step('Analysis delete action', async () => {
    // await instabi.deleteAnalysis(analysisName);
  });
});
