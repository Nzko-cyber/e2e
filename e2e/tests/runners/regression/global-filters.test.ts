import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { InstaBiPage } from '@apps/instabi/pages/DashboardPage';
import { analysisName,dashboardDescription,dashname } from '@support/datas/test-data';
import { BasePage} from '@apps/project-explorer/pages/BasePage';
import { ProjectPage } from '@apps/project-explorer/pages/Project';
test('E2E::INSTABI:: Apply filters using drag-and-drop and validate functionality', async ({ page }) => {
  test.setTimeout(240000);

  const categories = page.getByTestId('drop-zone-RowAxis');
  const values = page.getByTestId('drop-zone-ColumnAxis');
  const cluster = page.getByTestId('drop-zone-cluster');
  const category = page.getByTestId('tree-node-Category').locator('div');
  const filter = page.getByTestId('dashboard-filters-container').getByTestId('filters-scroll-area').locator('div').nth(3);
  await allure.historyId('global-filter');
  allure.epic('Insta Bi');
  allure.story('This test validates the functionality of applying filters using drag-and-drop in the Ontology');
  allure.description('This test case covers applying various filters by drag-and-drop actions and validating the changes.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');


  const dashboardPage = new InstaBiPage(page);
  const basePage = new BasePage(page);
  const projectpage = new ProjectPage(page)

  test.setTimeout(240000);

  allure.epic('Insta Bi');
  allure.story('This test validates the functionality of applying filters using drag-and-drop in the Ontology');
  allure.description('This test case covers applying various filters by drag-and-drop actions and validating the changes.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');

  await allure.step('Navigate to the dashboard page', async () => {
    
        await dashboardPage.openAnalysisPopover();
        await dashboardPage.checkingAnalysisPopover();
        await dashboardPage.clickNewAnalysis();
        await projectpage.savingResource(analysisName);
  });

  await allure.step('Open Control Editor', async () => {
       await dashboardPage.createNewDashboard(dashname, dashboardDescription);
       await dashboardPage.clickSemanticModelButton();
       await basePage.selectSemanticModel();
       
  });
 
  await allure.step('Add area chart controls (Category, Profit,Region)', async () => {
    await dashboardPage.addAreaControl();
    await dashboardPage.verifyControlEditor();
    await dashboardPage.checkingControlEditor();
    await dashboardPage.dragCategoryAndProfitToChart();
  });
  await allure.step('Bar  chart controls (Category, Profit,Region)', async () => {
    await dashboardPage.addBarControl();
    await dashboardPage.dragCategoryAndProfitToChart();
  });
  await allure.step('Add Gauage  chart controls (Category, Profit,Region)', async () => {
    await dashboardPage.addGaugeControl();
    await dashboardPage.dragQuantityToChart();
  });

  await allure.step('Drag and drop attribute to filter panel', async () => {
    await dashboardPage.openFilterPanel();
    await dashboardPage.dragAttributeToFilter();
  });

  await allure.step('Drag and drop multiple attributes to filter', async () => {
    await dashboardPage.dragMultipleAttributesToFilter();
  });

  await allure.step('Drag and drop measure to filter', async () => {
    await dashboardPage.dragMeasureToFilter();
  });

  await allure.step('Drag and drop date time to Filter panel', async () => {
    await dashboardPage.dragDateTimeToFilter();
  });

  await allure.step('Search attribute name in filter', async () => {
    await dashboardPage.searchAttribute('City');
});


  await test.step('Search attribute value in filter card', async () => {
    // **TODO: Implement this step**
  });

  await test.step('Lock a Filter card', async () => {
    // **TODO: Implement this step**
  });

  await test.step('Check bulk edit and click "Select All" button', async () => {
    // **TODO: Implement this step**
  });

  await test.step('Change Filter Type', async () => {
    // **TODO: Implement this step**
  });

  await test.step('Change date granularity to an already existing granularity', async () => {
    // **TODO: Implement this step**
  });

  await test.step('Remove attributes from Filter', async () => {
    // **TODO: Implement this step**
  });


});
