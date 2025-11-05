import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { InstaBiPage } from '@apps/instabi/pages/DashboardPage';
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import { analysisName, dashboardDescription, dashname } from '@support/datas/test-data'; 

test('E2E::INSTABI:: UI & Functionality of Instabi Navigation Panel', async ({ page }) => {
  const instabi = new InstaBiPage(page);
  const pebasepage = new BasePage(page);
  test.setTimeout(240000);

  allure.epic('Insta Bi');
  allure.story('User checks UI and functionality of Instabi Navigation Panel');
  allure.description('Test covers uploading charts, control editor, and analyze navigation.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('bi-navigation');
  await allure.step('Open analysis popover', async () => {

    await instabi.openAnalysisPopover();
    await instabi.checkingAnalysisPopover();
    await instabi.clickNewAnalysis();
    await pebasepage.savingResource(analysisName);
  });

  await allure.step('Create new dashboard and verify control editor UI', async () => {
    await instabi.createNewDashboard(dashname, dashboardDescription);
    await instabi.clickSemanticModelButton();
    await pebasepage.selectSemanticModel();
  });

  await allure.step('Add area chart controls (Category, Profit)', async () => {
    await instabi.addAreaControl();
    await instabi.verifyControlEditor();
    await instabi.checkingControlEditor();
    await instabi.dragCategoryAndProfitToChart();
  });

  await allure.step('Expand/collapse dashboards view if needed', async () => {
    await instabi.clickSaveButton();
    await instabi.checkingLink()
    await instabi.dashboardsExpandOrCollapse();
  });

  await allure.step('Create a New Tab and Edit', async () => {
    await instabi.createNewTab('Tab 1');
    // await instabi.editTab('Tab 1', 'Updated Tab 1');
   
  });

  await allure.step('Edit control settings (title)', async () => {
    await instabi.editControlSettings('Updated chart title');
  });

  await allure.step('Preview dashboard and check updated title', async () => {
    await instabi.togglePreviewMode();
    await instabi.verifyControlTitle('Updated chart title');
    await instabi.toggleEditMode();
  });

  await allure.step('Uncheck title visibility and re-preview', async () => {
    await instabi.editControlSettings('Updated chart title');
    await instabi.uncheckShowTitle();
    await instabi.togglePreviewMode();
    // await instabi.verifyControlTitle('Updated title');
    await instabi.toggleEditMode();
  });

});
