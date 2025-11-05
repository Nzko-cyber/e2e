import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { InstaBiPage } from '@apps/instabi/pages/DashboardPage';
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import { analysisName, dashboardDescription, dashname } from '../../../support/datas/test-data';

test('E2E::Project-Explorer:: Creating and verifying an Analysis', async ({ page }) => {
  const instabi = new InstaBiPage(page);
  const prexplorer = new BasePage(page)
  test.setTimeout(240000);
  await allure.epic('Project Explorer');
  await allure.story('User creates a new analysis inside Retail Project');
  await allure.description('This test covers the end-to-end flow for creating analysis in Project Explorer.');
  await allure.severity('critical');
  await allure.label('owner', 'QA Team');
  await allure.historyId('project-explorer-analysis-creating');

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
    
    
});