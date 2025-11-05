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
  const instabi = new InstaBiPage(page)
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
    await instabi.clickNewAnalysis()
    await projectpage.savingResource(analysisName)
   
  });

  

  await allure.step('Create new dashboard', async () => {
    await instabi.createNewDashboard(dashname,dashboardDescription)
  });
  await allure.step('Add Semantic Model', async()=>{
    await instabi.clickSemanticModelButton();
    await prpage.selectSemanticModel();
  })

  await allure.step('Add area chart controls (Category, Profit, Region)', async () => {
       await instabi.addAreaControl();
       await instabi.verifyControlEditor();
       await instabi.checkingControlEditor();
       await instabi.dragCategoryAndProfitToChart();
     });
     await allure.step('Add bar chart contols (Category, Profit,Region)', async () => {
       await instabi.addBarControl();
       await instabi.checkingControlEditor();
       await instabi.dragCategoryAndProfitToChart();
   
       // await instabi.openControlEditorByClickingChart()
     })
   await allure.step('Data Label adding value', async () => {
     await instabi.addDataLabelControl();
     await instabi.dragQuantityToChart()
 
   });
   await allure.step('Gauge adding value', async () => {
     await instabi.addGaugeControl();
     await instabi.dragQuantityToChart();
   });
   await allure.step('Pie Chart adding value', async () => {
     await instabi.addPieControl();
     await instabi.dragCategoryAndProfitToChart();
   });
   await allure.step('Line Chart adding value', async () => {
     await instabi.addLineControl();
     await instabi.dragCategoryAndProfitToChart();
   });
   await allure.step('Scatter Chart adding value', async () => {
     await instabi.addScatterControl();
     await instabi.dragValuesToScatter();
   });
   await allure.step('Gauage Chart adding value', async () => {
     await instabi.addGaugeControl();
     await instabi.dragQuantityToChart();
   });
   await allure.step('KeyMetrik Chart adding value', async () => {
     await instabi.addKeyMetricControl();
     await instabi.dragValuesToKeyMetric();
   });
   await allure.step('Funnel Chart adding value', async () => {
     await instabi.addFunnelControl();
     await instabi.dragCategoryAndProfitToChart();
   });
    await allure.step('TreeMap Chart adding value', async () => {
     await instabi.addTreemapControl();
     await instabi.dragCategoryAndProfitToChart();
   });
    await allure.step('Polar chart adding value', async () => {
     await instabi.addPolarControl();
     await instabi.dragCategoryAndProfitToChart()
     await instabi.dragAndDropToCluster('Region')
   });
      await allure.step('Point chart adding value', async () => {
     await instabi.addPointControl();
     await instabi.dragCategoryAndProfitToChart()
     await instabi.dragAndDropToCluster('Region')
   });
      await allure.step('Radar chart adding value', async () => {
     await instabi.addRadarControl();
     await instabi.dragCategoryAndProfitToChart()
     await instabi.dragAndDropToCluster('Region')
   });
      await allure.step('Table chart adding value', async () => {
     await instabi.addTableControl();
     await instabi.dragValuesToKeyMetric()
   });
      await allure.step('Waterfall chart adding value', async () => {
     await instabi.addWaterfallControl();
     await instabi.dragCategoryAndProfitToChart()
     await instabi.dragAndDropToCluster('Region')
   });

 
  await page.pause()

});